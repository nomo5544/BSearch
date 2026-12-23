// Автоматична хмарна синхронізація BibleRS через Firebase Auth (Google) та Firestore
import { initializeApp, getApps, getApp } from 'https://www.gstatic.com/firebasejs/11.4.0/firebase-app.js';
import {
    getAuth,
    GoogleAuthProvider,
    onAuthStateChanged,
    signInWithPopup,
    signOut as firebaseSignOut
} from 'https://www.gstatic.com/firebasejs/11.4.0/firebase-auth.js';
import {
    getFirestore,
    collection,
    doc,
    getDoc,
    getDocFromServer,
    setDoc,
    updateDoc,
    query,
    where,
    limit,
    onSnapshot,
    serverTimestamp
} from 'https://www.gstatic.com/firebasejs/11.4.0/firebase-firestore.js';

const OperationType = Object.freeze({
    CREATE: 'create',
    UPDATE: 'update',
    DELETE: 'delete',
    LIST: 'list',
    GET: 'get',
    WRITE: 'write'
});

const VALID_LANGS = new Set(['ukr', 'ru', 'en', 'es', 'pl']);
const VALID_NIGHT_MODES = new Set(['light', 'paper', 'dark', 'auto', 'system']);
const SECTION_TS_KEY = 'bsCloudSectionTs';
const DEBOUNCE_MS = 1500;

const SECTION_KEYS = {
    preferences: ['uiLang', 'readerFontSize', 'nightMode', 'selectedLang', 'parallelMode', 'syncParallel', 'parallelLang'],
    reading: ['lastBibleRef', 'lastBibleLang', 'parallelRef', 'activeParallelPane'],
    bookmarks: ['bibleBookmarks', 'bibleBookmarkRef', 'bibleBookmarkLang'],
    highlights: ['bibleVerseColors'],
    history: ['recentBibleViews'],
    plans: ['bibleReadingPlans', 'activeReadingPlan']
};

const KEY_TO_SECTION = {};
Object.keys(SECTION_KEYS).forEach((sec) => {
    SECTION_KEYS[sec].forEach((k) => {
        KEY_TO_SECTION[k] = sec;
    });
});

let app = null;
let auth = null;
let db = null;
let googleProvider = null;
let firebaseReady = false;
let currentUser = null;
let syncStatus = 'idle'; // 'idle' | 'syncing' | 'synced' | 'offline' | 'error'
let syncErrorCode = '';
let unsubscribeSync = null;
let initialSnapshotDone = false;
let pushTimer = null;
let flushInFlight = false;
const dirtySections = new Set();
const existingRemoteDocs = new Set();
const lastSyncedHashes = {};
const lastAppliedRemoteTs = {};
const listeners = new Set();

function safeLSGet(key) {
    try {
        return localStorage.getItem(key);
    } catch (e) {
        return null;
    }
}

function safeLSSet(key, val) {
    try {
        localStorage.setItem(key, val);
    } catch (e) {}
}

function readLocalSectionTs() {
    try {
        const raw = safeLSGet(SECTION_TS_KEY);
        const parsed = raw ? JSON.parse(raw) : {};
        return (parsed && typeof parsed === 'object') ? parsed : {};
    } catch (e) {
        return {};
    }
}

function writeLocalSectionTs(section, tsMs) {
    const map = readLocalSectionTs();
    const num = Math.max(0, Math.min(9999999999999, Math.round(Number(tsMs) || 0)));
    map[section] = num;
    safeLSSet(SECTION_TS_KEY, JSON.stringify(map));
}

function getEffectiveLocalSectionTs(section) {
    const savedMap = readLocalSectionTs();
    let best = Number(savedMap[section]) || 0;
    if (window.AppStateStore && typeof window.AppStateStore.getKeyTsMap === 'function') {
        const keyTs = window.AppStateStore.getKeyTsMap();
        const keys = SECTION_KEYS[section] || [];
        for (let i = 0; i < keys.length; i++) {
            const t = Number(keyTs[keys[i]]) || 0;
            if (t > best) best = t;
        }
    }
    return best;
}

function normLang(raw) {
    return VALID_LANGS.has(raw) ? raw : 'ukr';
}

function normNightMode(raw) {
    return VALID_NIGHT_MODES.has(raw) ? raw : 'light';
}

function clampFontSize(raw) {
    const n = Math.round(Number(raw));
    if (!Number.isFinite(n)) return 22;
    return Math.max(14, Math.min(40, n));
}

function sanitizeRefStr(raw) {
    return typeof raw === 'string' ? raw.trim().slice(0, 120) : '';
}

function sanitizeListEntries(rawJson, maxItems) {
    try {
        const arr = rawJson ? JSON.parse(rawJson) : [];
        if (!Array.isArray(arr)) return [];
        const out = [];
        for (let i = 0; i < arr.length && out.length < maxItems; i++) {
            const item = arr[i];
            if (!item || typeof item !== 'object' || typeof item.ref !== 'string') continue;
            const ref = item.ref.trim().slice(0, 120);
            if (!ref) continue;
            const lang = normLang(item.lang);
            const tsNum = Number(item.ts);
            const ts = Number.isFinite(tsNum) && tsNum >= 0 ? Math.round(tsNum) : 0;
            out.push({ ref, lang, ts });
        }
        return out;
    } catch (e) {
        return [];
    }
}

function sanitizeColorsMap(rawJson) {
    try {
        const obj = rawJson ? JSON.parse(rawJson) : {};
        if (!obj || typeof obj !== 'object' || Array.isArray(obj)) return {};
        const out = {};
        const keys = Object.keys(obj);
        for (let i = 0; i < keys.length && Object.keys(out).length < 500; i++) {
            const k = keys[i];
            const v = obj[k];
            if (typeof k === 'string' && k.length > 0 && k.length <= 32 && typeof v === 'string' && v.length > 0 && v.length <= 24) {
                out[k] = v;
            }
        }
        return out;
    } catch (e) {
        return {};
    }
}

function sanitizePlansList(rawJson) {
    try {
        const arr = rawJson ? JSON.parse(rawJson) : [];
        if (!Array.isArray(arr)) return [];
        const out = [];
        for (let i = 0; i < arr.length && out.length < 30; i++) {
            const p = arr[i];
            if (!p || typeof p !== 'object' || !p.id) continue;
            out.push(JSON.parse(JSON.stringify(p)));
        }
        return out;
    } catch (e) {
        return [];
    }
}

function sanitizeActivePlan(rawJson) {
    try {
        const p = rawJson ? JSON.parse(rawJson) : null;
        if (!p || typeof p !== 'object' || typeof p.planId !== 'string' || !p.planId.trim()) return null;
        const ap = {
            planId: p.planId.trim().slice(0, 120)
        };
        if (typeof p.startDate === 'string') ap.startDate = p.startDate.trim().slice(0, 20);
        if (typeof p.bannerVisible === 'boolean') ap.bannerVisible = p.bannerVisible;
        if (p.bannerDay === null) {
            ap.bannerDay = null;
        } else if (Number.isInteger(p.bannerDay) && p.bannerDay >= 1 && p.bannerDay <= 2000) {
            ap.bannerDay = p.bannerDay;
        }
        if (p.bannerPart === 1 || p.bannerPart === 2) ap.bannerPart = p.bannerPart;
        if (Array.isArray(p.completedDays)) {
            ap.completedDays = p.completedDays
                .filter((d) => Number.isInteger(d) && d >= 1 && d <= 2000)
                .slice(0, 1095);
        }
        if (typeof p.companionEnabled === 'boolean') ap.companionEnabled = p.companionEnabled;
        if (typeof p.lastCompanionDate === 'string') ap.lastCompanionDate = p.lastCompanionDate.trim().slice(0, 20);
        return ap;
    } catch (e) {
        return null;
    }
}

function hasMeaningfulLocalSection(section) {
    if (section === 'preferences') {
        return safeLSGet('uiLang') !== null || safeLSGet('readerFontSize') !== null || safeLSGet('nightMode') !== null;
    }
    if (section === 'reading') {
        return Boolean(safeLSGet('lastBibleRef'));
    }
    if (section === 'bookmarks') {
        return sanitizeListEntries(safeLSGet('bibleBookmarks'), 100).length > 0;
    }
    if (section === 'highlights') {
        return Object.keys(sanitizeColorsMap(safeLSGet('bibleVerseColors'))).length > 0;
    }
    if (section === 'history') {
        return sanitizeListEntries(safeLSGet('recentBibleViews'), 180).length > 0;
    }
    if (section === 'plans') {
        return sanitizePlansList(safeLSGet('bibleReadingPlans')).length > 0 || sanitizeActivePlan(safeLSGet('activeReadingPlan')) !== null;
    }
    return false;
}

function buildSectionPayload(section, uid, updatedAtMs) {
    const safeTs = Math.max(0, Math.min(9999999999999, Math.round(Number(updatedAtMs) || Date.now())));
    if (section === 'preferences') {
        return {
            ownerId: uid,
            uiLang: normLang(safeLSGet('uiLang') || 'ukr'),
            readerFontSize: clampFontSize(safeLSGet('readerFontSize') || 22),
            nightMode: normNightMode(safeLSGet('nightMode') || 'light'),
            selectedLang: normLang(safeLSGet('selectedLang') || safeLSGet('lastBibleLang') || 'ukr'),
            parallelMode: safeLSGet('parallelMode') === '1',
            syncParallel: safeLSGet('syncParallel') !== '0',
            parallelLang: normLang(safeLSGet('parallelLang') || 'en'),
            updatedAtMs: safeTs
        };
    }
    if (section === 'reading') {
        return {
            ownerId: uid,
            lastBibleRef: sanitizeRefStr(safeLSGet('lastBibleRef') || ''),
            lastBibleLang: normLang(safeLSGet('lastBibleLang') || safeLSGet('selectedLang') || 'ukr'),
            parallelRef: sanitizeRefStr(safeLSGet('parallelRef') || ''),
            activeParallelPane: safeLSGet('activeParallelPane') === 'pane2' ? 'pane2' : 'pane1',
            updatedAtMs: safeTs
        };
    }
    if (section === 'bookmarks') {
        return {
            ownerId: uid,
            items: sanitizeListEntries(safeLSGet('bibleBookmarks'), 100),
            updatedAtMs: safeTs
        };
    }
    if (section === 'highlights') {
        return {
            ownerId: uid,
            colors: sanitizeColorsMap(safeLSGet('bibleVerseColors')),
            updatedAtMs: safeTs
        };
    }
    if (section === 'history') {
        return {
            ownerId: uid,
            items: sanitizeListEntries(safeLSGet('recentBibleViews'), 180),
            updatedAtMs: safeTs
        };
    }
    if (section === 'plans') {
        return {
            ownerId: uid,
            plans: sanitizePlansList(safeLSGet('bibleReadingPlans')),
            activePlan: sanitizeActivePlan(safeLSGet('activeReadingPlan')),
            updatedAtMs: safeTs
        };
    }
    return null;
}

function stableDataHash(section, payload) {
    if (!payload || typeof payload !== 'object') return '';
    const clone = Object.assign({}, payload);
    delete clone.ownerId;
    delete clone.updatedAtMs;
    delete clone.createdAt;
    delete clone.updatedAt;
    return JSON.stringify(clone);
}

function remoteToLocalUpdates(section, data) {
    if (!data || typeof data !== 'object') return {};
    if (section === 'preferences') {
        const out = {};
        if (VALID_LANGS.has(data.uiLang)) out.uiLang = data.uiLang;
        if (typeof data.readerFontSize === 'number') out.readerFontSize = String(clampFontSize(data.readerFontSize));
        if (VALID_NIGHT_MODES.has(data.nightMode)) out.nightMode = data.nightMode;
        if (VALID_LANGS.has(data.selectedLang)) out.selectedLang = data.selectedLang;
        if (typeof data.parallelMode === 'boolean') out.parallelMode = data.parallelMode ? '1' : '0';
        if (typeof data.syncParallel === 'boolean') out.syncParallel = data.syncParallel ? '1' : '0';
        if (VALID_LANGS.has(data.parallelLang)) out.parallelLang = data.parallelLang;
        return out;
    }
    if (section === 'reading') {
        const out = {};
        if (typeof data.lastBibleRef === 'string' && data.lastBibleRef.trim()) out.lastBibleRef = data.lastBibleRef.trim();
        if (VALID_LANGS.has(data.lastBibleLang)) out.lastBibleLang = data.lastBibleLang;
        if (typeof data.parallelRef === 'string' && data.parallelRef.trim()) out.parallelRef = data.parallelRef.trim();
        if (data.activeParallelPane === 'pane1' || data.activeParallelPane === 'pane2') out.activeParallelPane = data.activeParallelPane;
        return out;
    }
    if (section === 'bookmarks') {
        const items = Array.isArray(data.items) ? data.items.slice(0, 100) : [];
        const out = { bibleBookmarks: JSON.stringify(items) };
        if (items.length > 0 && items[0] && items[0].ref) {
            out.bibleBookmarkRef = String(items[0].ref);
            out.bibleBookmarkLang = normLang(items[0].lang);
        } else {
            out.bibleBookmarkRef = null;
            out.bibleBookmarkLang = null;
        }
        return out;
    }
    if (section === 'highlights') {
        const colors = (data.colors && typeof data.colors === 'object' && !Array.isArray(data.colors)) ? data.colors : {};
        return {
            bibleVerseColors: Object.keys(colors).length > 0 ? JSON.stringify(colors) : null
        };
    }
    if (section === 'history') {
        const items = Array.isArray(data.items) ? data.items.slice(0, 180) : [];
        return {
            recentBibleViews: JSON.stringify(items)
        };
    }
    if (section === 'plans') {
        const plans = Array.isArray(data.plans) ? data.plans.slice(0, 30) : [];
        const ap = (data.activePlan && typeof data.activePlan === 'object' && data.activePlan.planId) ? data.activePlan : null;
        return {
            bibleReadingPlans: JSON.stringify(plans),
            activeReadingPlan: ap ? JSON.stringify(ap) : null
        };
    }
    return {};
}

function handleFirestoreError(error, operationType, path) {
    const errInfo = {
        error: error instanceof Error ? error.message : String(error),
        authInfo: {
            userId: auth && auth.currentUser ? auth.currentUser.uid : null,
            email: auth && auth.currentUser ? auth.currentUser.email : null,
            emailVerified: auth && auth.currentUser ? auth.currentUser.emailVerified : null,
            isAnonymous: auth && auth.currentUser ? auth.currentUser.isAnonymous : null,
            tenantId: auth && auth.currentUser ? auth.currentUser.tenantId : null,
            providerInfo: auth && auth.currentUser && auth.currentUser.providerData
                ? auth.currentUser.providerData.map((p) => ({
                    providerId: p.providerId,
                    email: p.email
                }))
                : []
        },
        operationType,
        path
    };
    const msg = String(errInfo.error || '');
    if (msg.toLowerCase().includes('quota exceeded')) {
        setSyncState('error', 'quota_exceeded');
    } else if (msg.toLowerCase().includes('offline') || (typeof navigator !== 'undefined' && navigator.onLine === false)) {
        setSyncState('offline', 'offline');
    } else {
        setSyncState('error', 'firestore_error');
    }
    console.error('Firestore Error: ', JSON.stringify(errInfo));
    throw new Error(JSON.stringify(errInfo));
}

function getPublicState() {
    return {
        ready: firebaseReady,
        user: currentUser ? {
            uid: currentUser.uid,
            email: currentUser.email || '',
            displayName: currentUser.displayName || ''
        } : null,
        status: syncStatus,
        errorCode: syncErrorCode
    };
}

function emitState() {
    const state = getPublicState();
    listeners.forEach((cb) => {
        try {
            cb(state);
        } catch (e) {}
    });
    try {
        window.dispatchEvent(new CustomEvent('bible-sync-state', { detail: state }));
    } catch (e) {}
}

function setSyncState(nextStatus, errorCode) {
    syncStatus = nextStatus;
    syncErrorCode = errorCode || '';
    emitState();
}

async function testConnection() {
    if (!db) return;
    try {
        await getDocFromServer(doc(db, 'test', 'connection'));
    } catch (error) {
        if (error instanceof Error && error.message.includes('the client is offline')) {
            console.error('Please check your Firebase configuration.');
            setSyncState('offline', 'offline');
        }
    }
}

async function ensureUserProfile(user) {
    if (!db || !user || !user.uid) return;
    const path = `users/${user.uid}/private/profile`;
    const ref = doc(db, 'users', user.uid, 'private', 'profile');
    try {
        const snap = await getDoc(ref);
        const safeEmail = String(user.email || '').slice(0, 254);
        const safeName = String(user.displayName || '').slice(0, 120);
        if (!snap.exists()) {
            await setDoc(ref, {
                uid: user.uid,
                email: safeEmail,
                displayName: safeName,
                createdAt: serverTimestamp(),
                updatedAt: serverTimestamp()
            });
        } else {
            const d = snap.data() || {};
            if (d.email !== safeEmail || d.displayName !== safeName) {
                await updateDoc(ref, {
                    email: safeEmail,
                    displayName: safeName,
                    updatedAt: serverTimestamp()
                });
            }
        }
    } catch (error) {
        handleFirestoreError(error, OperationType.WRITE, path);
    }
}

async function pushSection(section) {
    if (!db || !currentUser || !currentUser.uid) return;
    const uid = currentUser.uid;
    const tsMs = Date.now();
    const payload = buildSectionPayload(section, uid, tsMs);
    if (!payload) return;

    const hash = stableDataHash(section, payload);
    if (existingRemoteDocs.has(section) && lastSyncedHashes[section] === hash) {
        return;
    }

    const path = `users/${uid}/sync/${section}`;
    const ref = doc(db, 'users', uid, 'sync', section);
    try {
        if (existingRemoteDocs.has(section)) {
            const updatePayload = Object.assign({}, payload);
            delete updatePayload.ownerId;
            updatePayload.updatedAt = serverTimestamp();
            try {
                await updateDoc(ref, updatePayload);
            } catch (err) {
                if (err && (err.code === 'not-found' || String(err.message || '').includes('No document to update'))) {
                    await setDoc(ref, Object.assign({}, payload, {
                        createdAt: serverTimestamp(),
                        updatedAt: serverTimestamp()
                    }));
                } else {
                    throw err;
                }
            }
        } else {
            await setDoc(ref, Object.assign({}, payload, {
                createdAt: serverTimestamp(),
                updatedAt: serverTimestamp()
            }));
        }
        existingRemoteDocs.add(section);
        lastSyncedHashes[section] = hash;
        lastAppliedRemoteTs[section] = tsMs;
        writeLocalSectionTs(section, tsMs);
    } catch (error) {
        handleFirestoreError(error, OperationType.WRITE, path);
    }
}

async function flushDirtySections() {
    if (!db || !currentUser || flushInFlight || dirtySections.size === 0) return;
    if (typeof navigator !== 'undefined' && navigator.onLine === false) {
        setSyncState('offline', 'offline');
        return;
    }
    flushInFlight = true;
    const toPush = Array.from(dirtySections);
    dirtySections.clear();
    setSyncState('syncing');
    try {
        for (let i = 0; i < toPush.length; i++) {
            await pushSection(toPush[i]);
        }
        setSyncState('synced');
    } catch (e) {
        toPush.forEach((sec) => dirtySections.add(sec));
    } finally {
        flushInFlight = false;
        if (dirtySections.size > 0 && currentUser) {
            schedulePush();
        }
    }
}

function schedulePush(delayMs) {
    if (!currentUser || !firebaseReady) return;
    if (pushTimer) clearTimeout(pushTimer);
    pushTimer = setTimeout(() => {
        pushTimer = null;
        flushDirtySections();
    }, typeof delayMs === 'number' ? delayMs : DEBOUNCE_MS);
}

function notifyLocalChanges(changedKeys, stampMs) {
    if (!Array.isArray(changedKeys) || changedKeys.length === 0) return;
    let touchedAny = false;
    const now = Number(stampMs) || Date.now();
    for (let i = 0; i < changedKeys.length; i++) {
        const sec = KEY_TO_SECTION[changedKeys[i]];
        if (sec) {
            writeLocalSectionTs(sec, now);
            dirtySections.add(sec);
            touchedAny = true;
        }
    }
    if (touchedAny && currentUser && initialSnapshotDone) {
        schedulePush();
    }
}

function attachSyncListener(user) {
    detachSyncListener();
    initialSnapshotDone = false;
    existingRemoteDocs.clear();
    Object.keys(lastSyncedHashes).forEach((k) => delete lastSyncedHashes[k]);
    Object.keys(lastAppliedRemoteTs).forEach((k) => delete lastAppliedRemoteTs[k]);

    const uid = user.uid;
    const syncColPath = `users/${uid}/sync`;
    const q = query(
        collection(db, syncColPath),
        where('ownerId', '==', uid),
        limit(10)
    );

    setSyncState('syncing');
    unsubscribeSync = onSnapshot(q, (snapshot) => {
        if (snapshot.metadata && snapshot.metadata.hasPendingWrites) {
            return;
        }

        const sectionsToPushLater = [];
        const localUpdates = {};
        let maxStamp = 0;
        const remoteSeen = new Set();

        snapshot.docs.forEach((docSnap) => {
            const section = docSnap.id;
            if (!SECTION_KEYS[section]) return;
            remoteSeen.add(section);
            existingRemoteDocs.add(section);
            const data = docSnap.data() || {};
            const remoteTs = Number(data.updatedAtMs) || 0;
            const remoteHash = stableDataHash(section, data);

            if (!initialSnapshotDone) {
                const localTs = getEffectiveLocalSectionTs(section);
                const localPayload = buildSectionPayload(section, uid, localTs);
                const localHash = stableDataHash(section, localPayload);
                if (remoteHash === localHash) {
                    lastSyncedHashes[section] = remoteHash;
                    lastAppliedRemoteTs[section] = Math.max(remoteTs, localTs);
                    if (remoteTs > localTs) writeLocalSectionTs(section, remoteTs);
                } else if (hasMeaningfulLocalSection(section) && localTs > remoteTs && remoteTs > 0) {
                    sectionsToPushLater.push(section);
                } else {
                    const updates = remoteToLocalUpdates(section, data);
                    Object.assign(localUpdates, updates);
                    lastSyncedHashes[section] = remoteHash;
                    lastAppliedRemoteTs[section] = remoteTs;
                    writeLocalSectionTs(section, remoteTs || Date.now());
                    if (remoteTs > maxStamp) maxStamp = remoteTs;
                }
            } else {
                const prevTs = Number(lastAppliedRemoteTs[section]) || 0;
                if (remoteTs <= prevTs && lastSyncedHashes[section] === remoteHash) {
                    return;
                }
                if (lastSyncedHashes[section] !== remoteHash && remoteTs >= prevTs) {
                    const updates = remoteToLocalUpdates(section, data);
                    Object.assign(localUpdates, updates);
                    lastSyncedHashes[section] = remoteHash;
                    lastAppliedRemoteTs[section] = remoteTs;
                    writeLocalSectionTs(section, remoteTs || Date.now());
                    if (remoteTs > maxStamp) maxStamp = remoteTs;
                }
            }
        });

        if (!initialSnapshotDone) {
            Object.keys(SECTION_KEYS).forEach((section) => {
                if (!remoteSeen.has(section) && hasMeaningfulLocalSection(section)) {
                    sectionsToPushLater.push(section);
                }
            });
            initialSnapshotDone = true;
        }

        if (Object.keys(localUpdates).length > 0 && window.AppStateStore && typeof window.AppStateStore.applyExternalChanges === 'function') {
            window.AppStateStore.applyExternalChanges(localUpdates, maxStamp || Date.now());
        }

        if (sectionsToPushLater.length > 0) {
            sectionsToPushLater.forEach((sec) => dirtySections.add(sec));
            setTimeout(() => schedulePush(50), 50);
        } else if (dirtySections.size === 0) {
            setSyncState('synced');
        }
    }, (error) => {
        try {
            handleFirestoreError(error, OperationType.LIST, syncColPath);
        } catch (e) {}
    });
}

function detachSyncListener() {
    if (unsubscribeSync) {
        try {
            unsubscribeSync();
        } catch (e) {}
        unsubscribeSync = null;
    }
    if (pushTimer) {
        clearTimeout(pushTimer);
        pushTimer = null;
    }
    initialSnapshotDone = false;
    dirtySections.clear();
}

async function signIn() {
    if (!firebaseReady || !auth || !googleProvider) {
        setSyncState('error', 'not_ready');
        return null;
    }
    try {
        const res = await signInWithPopup(auth, googleProvider);
        return res.user;
    } catch (error) {
        const code = error && error.code ? String(error.code) : 'auth_failed';
        if (code !== 'auth/popup-closed-by-user' && code !== 'auth/cancelled-popup-request') {
            setSyncState('error', code);
        }
        return null;
    }
}

async function signOut() {
    if (!auth) return;
    detachSyncListener();
    try {
        await firebaseSignOut(auth);
    } catch (e) {}
    setSyncState('idle');
}

async function syncNow() {
    if (!currentUser) return;
    Object.keys(SECTION_KEYS).forEach((sec) => {
        if (hasMeaningfulLocalSection(sec)) dirtySections.add(sec);
    });
    await flushDirtySections();
}

function onStateChange(cb) {
    if (typeof cb !== 'function') return () => {};
    listeners.add(cb);
    cb(getPublicState());
    return () => listeners.delete(cb);
}

const initPromise = (async () => {
    try {
        const cfg = await fetch('/firebase-applet-config.json', { cache: 'no-cache' }).then((r) => {
            if (!r.ok) throw new Error('Firebase config unavailable');
            return r.json();
        });
        app = getApps().length ? getApp() : initializeApp(cfg);
        auth = getAuth(app);
        db = getFirestore(app, cfg.firestoreDatabaseId);
        googleProvider = new GoogleAuthProvider();
        firebaseReady = true;

        testConnection();

        onAuthStateChanged(auth, (user) => {
            currentUser = user || null;
            if (currentUser) {
                emitState();
                ensureUserProfile(currentUser).catch(() => {});
                attachSyncListener(currentUser);
            } else {
                detachSyncListener();
                setSyncState('idle');
            }
        });
    } catch (e) {
        firebaseReady = false;
        setSyncState('offline', 'init_failed');
    }
})();

window.addEventListener('online', () => {
    if (currentUser && dirtySections.size > 0) {
        schedulePush(300);
    }
});

window.BibleCloudSync = {
    initPromise,
    signIn,
    signOut,
    syncNow,
    notifyLocalChanges,
    getState: getPublicState,
    onStateChange
};
