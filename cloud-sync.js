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
    initializeFirestore,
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
const VALID_TOOLBAR_MODES = new Set(['simple', 'detailed']);

const SECTION_TS_KEY = 'bsCloudSectionTs';
const CAT_TS_KEY = 'bsCloudCatTs';
const DIRTY_CATS_KEY = 'bsCloudDirtyCats';
const LAST_HASHES_KEY = 'bsCloudLastHashes';
const LAST_UID_KEY = 'bsCloudLastUid';
const SYNC_PREFS_KEY = 'bsCloudSyncPrefs';
const DEVICE_ID_KEY = 'bsDeviceId';
const PROFILE_CACHE_KEY = 'bsCloudProfileCache';
const CONN_TESTED_SESSION_KEY = 'bsCloudConnTested';
const PROFILE_CACHE_TTL_MS = 24 * 60 * 60 * 1000;
const MAX_LOCAL_HISTORY = 40;
const MAX_OTHER_HISTORY = 40;
const MAX_TOTAL_HISTORY = 80;
const DEBOUNCE_MS = 1200;
const READING_DEBOUNCE_MS = 4000;
const HISTORY_DEBOUNCE_MS = 12000;

const SYNC_CATEGORIES = Object.freeze([
    'reading',
    'bookmarks',
    'notes',
    'highlights',
    'history',
    'plans',
    'readingLang',
    'parallel',
    'uiLang',
    'theme',
    'fontSize',
    'toolbarMode',
    'searchSettings'
]);

const DEFAULT_SYNC_PREFS = Object.freeze({
    reading: true,
    bookmarks: true,
    notes: true,
    highlights: true,
    history: true,
    plans: true,
    readingLang: true,
    parallel: true,
    uiLang: true,
    theme: true,
    fontSize: true,
    toolbarMode: false,
    searchSettings: true
});

const CATEGORY_KEYS = {
    reading: ['lastBibleRef', 'parallelRef'],
    bookmarks: ['bibleBookmarks', 'bibleBookmarkRef', 'bibleBookmarkLang'],
    notes: ['bibleNotes'],
    highlights: ['bibleVerseColors'],
    history: ['recentBibleViews'],
    plans: ['bibleReadingPlans', 'activeReadingPlan'],
    readingLang: ['lastBibleLang', 'parallelLang'],
    parallel: ['parallelMode', 'syncParallel'],
    uiLang: ['uiLang'],
    theme: ['nightMode'],
    fontSize: ['readerFontSize'],
    toolbarMode: ['toolbarMode'],
    searchSettings: ['selectedLang', 'searchRangeBooks', 'lastSearchExact']
};

const SECTION_CATEGORIES = {
    preferences: ['uiLang', 'fontSize', 'theme', 'searchSettings', 'parallel', 'readingLang', 'toolbarMode'],
    reading: ['reading', 'readingLang'],
    bookmarks: ['bookmarks'],
    notes: ['notes'],
    highlights: ['highlights'],
    history: ['history'],
    plans: ['plans']
};

const SECTION_CATEGORY_FIELDS = {
    preferences: {
        uiLang: ['uiLang'],
        fontSize: ['readerFontSize'],
        theme: ['nightMode'],
        searchSettings: ['selectedLang', 'searchRangeBooks', 'lastSearchExact'],
        parallel: ['parallelMode', 'syncParallel'],
        readingLang: ['parallelLang'],
        toolbarMode: ['toolbarMode']
    },
    reading: {
        reading: ['lastBibleRef', 'parallelRef'],
        readingLang: ['lastBibleLang']
    },
    bookmarks: {
        bookmarks: ['items']
    },
    notes: {
        notes: ['items']
    },
    highlights: {
        highlights: ['colors']
    },
    history: {
        history: ['items']
    },
    plans: {
        plans: ['plans', 'activePlan']
    }
};

const SECTION_KEYS = {
    preferences: ['uiLang', 'readerFontSize', 'nightMode', 'selectedLang', 'parallelMode', 'syncParallel', 'parallelLang', 'toolbarMode', 'searchRangeBooks', 'lastSearchExact'],
    reading: ['lastBibleRef', 'lastBibleLang', 'parallelRef'],
    bookmarks: ['bibleBookmarks', 'bibleBookmarkRef', 'bibleBookmarkLang'],
    notes: ['bibleNotes'],
    highlights: ['bibleVerseColors'],
    history: ['recentBibleViews'],
    plans: ['bibleReadingPlans', 'activeReadingPlan']
};

const KEY_TO_CATEGORY = {};
Object.keys(CATEGORY_KEYS).forEach((cat) => {
    CATEGORY_KEYS[cat].forEach((k) => {
        KEY_TO_CATEGORY[k] = cat;
    });
});

const KEY_TO_SECTIONS = {};
Object.keys(SECTION_KEYS).forEach((sec) => {
    SECTION_KEYS[sec].forEach((k) => {
        if (!KEY_TO_SECTIONS[k]) KEY_TO_SECTIONS[k] = [];
        KEY_TO_SECTIONS[k].push(sec);
    });
});

const CATEGORY_TO_SECTIONS = {};
Object.keys(SECTION_CATEGORIES).forEach((sec) => {
    SECTION_CATEGORIES[sec].forEach((cat) => {
        if (!CATEGORY_TO_SECTIONS[cat]) CATEGORY_TO_SECTIONS[cat] = [];
        CATEGORY_TO_SECTIONS[cat].push(sec);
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
let pushTimerTargetAt = 0;
let flushInFlight = false;
let flushInFlightPromise = null;
let consecutiveTransientErrors = 0;
let syncPrefs = loadSyncPrefs();

const dirtySections = new Set();
const inFlightSections = new Set();
const existingRemoteDocs = new Set();
const lastRemoteDocs = {};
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
        if (val === null || val === undefined) {
            localStorage.removeItem(key);
        } else {
            localStorage.setItem(key, val);
        }
    } catch (e) {}
}

function loadSyncPrefs() {
    const out = Object.assign({}, DEFAULT_SYNC_PREFS);
    try {
        const raw = safeLSGet(SYNC_PREFS_KEY);
        if (!raw) return out;
        const parsed = JSON.parse(raw);
        if (!parsed || typeof parsed !== 'object') return out;
        SYNC_CATEGORIES.forEach((cat) => {
            if (typeof parsed[cat] === 'boolean') {
                out[cat] = parsed[cat];
            }
        });
    } catch (e) {}
    return out;
}

function saveSyncPrefs(next) {
    const clean = Object.assign({}, DEFAULT_SYNC_PREFS);
    SYNC_CATEGORIES.forEach((cat) => {
        clean[cat] = Boolean(next[cat]);
    });
    syncPrefs = clean;
    safeLSSet(SYNC_PREFS_KEY, JSON.stringify(clean));
    return Object.assign({}, clean);
}

function getSyncPrefs() {
    return Object.assign({}, syncPrefs);
}

function isCategoryEnabled(cat) {
    return Boolean(syncPrefs[cat]);
}

function readJsonMap(storageKey) {
    try {
        const raw = safeLSGet(storageKey);
        const parsed = raw ? JSON.parse(raw) : {};
        return (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) ? parsed : {};
    } catch (e) {
        return {};
    }
}

function writeJsonMap(storageKey, map) {
    safeLSSet(storageKey, JSON.stringify(map || {}));
}

function writeLocalSectionTs(section, tsMs) {
    const map = readJsonMap(SECTION_TS_KEY);
    const num = Math.max(0, Math.min(9999999999999, Math.round(Number(tsMs) || 0)));
    map[section] = num;
    writeJsonMap(SECTION_TS_KEY, map);
}

function writeLocalCatTs(cat, tsMs) {
    const map = readJsonMap(CAT_TS_KEY);
    const num = Math.max(0, Math.min(9999999999999, Math.round(Number(tsMs) || 0)));
    map[cat] = num;
    writeJsonMap(CAT_TS_KEY, map);
}

function getDirtyCatsMap() {
    return readJsonMap(DIRTY_CATS_KEY);
}

function markCategoryDirty(cat, tsMs) {
    if (!cat) return;
    const map = getDirtyCatsMap();
    const num = Math.max(1, Math.min(9999999999999, Math.round(Number(tsMs) || Date.now())));
    map[cat] = Math.max(Number(map[cat]) || 0, num);
    writeJsonMap(DIRTY_CATS_KEY, map);
}

function clearDirtyCategories(cats) {
    if (!Array.isArray(cats) || cats.length === 0) return;
    const map = getDirtyCatsMap();
    let changed = false;
    cats.forEach((cat) => {
        if (Object.prototype.hasOwnProperty.call(map, cat)) {
            delete map[cat];
            changed = true;
        }
    });
    if (changed) writeJsonMap(DIRTY_CATS_KEY, map);
}

function getLastSyncedCatHashes() {
    return readJsonMap(LAST_HASHES_KEY);
}

function setLastSyncedCatHashes(updates) {
    if (!updates || typeof updates !== 'object') return;
    const map = getLastSyncedCatHashes();
    let changed = false;
    Object.keys(updates).forEach((cat) => {
        const val = String(updates[cat] || '');
        if (map[cat] !== val) {
            map[cat] = val;
            changed = true;
        }
    });
    if (changed) writeJsonMap(LAST_HASHES_KEY, map);
}

function ensureLastHashesUid(uid) {
    const prevUid = safeLSGet(LAST_UID_KEY) || '';
    if (prevUid !== uid) {
        if (prevUid) {
            writeJsonMap(LAST_HASHES_KEY, {});
        }
        safeLSSet(LAST_UID_KEY, uid);
    }
}

function getExplicitLocalDeletionTs(cat) {
    if (!window.AppStateStore || typeof window.AppStateStore.getDeletedMap !== 'function') return 0;
    const delMap = window.AppStateStore.getDeletedMap();
    const keys = CATEGORY_KEYS[cat] || [];
    let best = 0;
    for (let i = 0; i < keys.length; i++) {
        const k = keys[i];
        if (safeLSGet(k) === null) {
            const dt = Number(delMap[k]) || 0;
            if (dt > best) best = dt;
        }
    }
    return best;
}

function getEffectiveLocalCatTs(cat) {
    const catMap = readJsonMap(CAT_TS_KEY);
    const dirtyMap = getDirtyCatsMap();
    let best = Math.max(Number(catMap[cat]) || 0, Number(dirtyMap[cat]) || 0);
    const secMap = readJsonMap(SECTION_TS_KEY);
    const secs = CATEGORY_TO_SECTIONS[cat] || [];
    for (let i = 0; i < secs.length; i++) {
        const s = secs[i];
        if (!catMap[cat]) {
            const st = Number(secMap[s]) || 0;
            if (st > best) best = st;
        }
    }
    if (window.AppStateStore && typeof window.AppStateStore.getKeyTsMap === 'function') {
        const keyTs = window.AppStateStore.getKeyTsMap();
        const keys = CATEGORY_KEYS[cat] || [];
        for (let i = 0; i < keys.length; i++) {
            const t = Number(keyTs[keys[i]]) || 0;
            if (t > best) best = t;
        }
    }
    const delTs = getExplicitLocalDeletionTs(cat);
    if (delTs > best) best = delTs;
    return best;
}

function normLang(raw) {
    return VALID_LANGS.has(raw) ? raw : 'ukr';
}

function normNightMode(raw) {
    return VALID_NIGHT_MODES.has(raw) ? raw : 'light';
}

function normToolbarMode(raw) {
    return VALID_TOOLBAR_MODES.has(raw) ? raw : undefined;
}

function clampFontSize(raw) {
    const n = Math.round(Number(raw));
    if (!Number.isFinite(n)) return 22;
    return Math.max(14, Math.min(40, n));
}

function sanitizeRefStr(raw) {
    return typeof raw === 'string' ? raw.trim().slice(0, 120) : '';
}

function sanitizeRangeBooks(rawJson) {
    if (rawJson === null || rawJson === undefined) return undefined;
    try {
        const parsed = typeof rawJson === 'string' ? JSON.parse(rawJson) : rawJson;
        if (!Array.isArray(parsed)) return undefined;
        const set = new Set();
        for (let i = 0; i < parsed.length; i++) {
            const n = parsed[i];
            if (Number.isInteger(n) && n >= 0 && n < 66) set.add(n);
        }
        return Array.from(set).sort((a, b) => a - b);
    } catch (e) {
        return undefined;
    }
}

function sanitizeDeviceId(raw) {
    if (typeof raw !== 'string') return '';
    return raw.trim().replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 40);
}

function getOrCreateDeviceId() {
    let id = sanitizeDeviceId(safeLSGet(DEVICE_ID_KEY) || '');
    if (id) return id;
    const rand = (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function')
        ? crypto.randomUUID().replace(/-/g, '').slice(0, 12)
        : (Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4));
    id = sanitizeDeviceId('d_' + rand);
    safeLSSet(DEVICE_ID_KEY, id);
    return id;
}

function sanitizeListEntries(rawJson, maxItems, includeDeviceId) {
    try {
        const arr = typeof rawJson === 'string' ? (rawJson ? JSON.parse(rawJson) : []) : (Array.isArray(rawJson) ? rawJson : []);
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
            const entry = { ref, lang, ts };
            if (includeDeviceId) {
                const dev = sanitizeDeviceId(item.deviceId || '');
                if (dev) entry.deviceId = dev;
            }
            out.push(entry);
        }
        return out;
    } catch (e) {
        return [];
    }
}

function mergeHistoryItems(localRaw, remoteRaw, myDeviceId) {
    const devId = sanitizeDeviceId(myDeviceId || getOrCreateDeviceId());
    const localArr = sanitizeListEntries(localRaw, MAX_TOTAL_HISTORY, true);
    const remoteArr = sanitizeListEntries(remoteRaw, MAX_TOTAL_HISTORY, true);

    const myItems = [];
    for (let i = 0; i < localArr.length; i++) {
        const item = localArr[i];
        const itemDev = sanitizeDeviceId(item.deviceId || '');
        if (!itemDev || itemDev === devId) {
            myItems.push({ ref: item.ref, lang: item.lang, ts: item.ts, deviceId: devId });
        }
    }
    myItems.sort((a, b) => (Number(b.ts) || 0) - (Number(a.ts) || 0));

    const otherItems = [];
    for (let i = 0; i < remoteArr.length; i++) {
        const item = remoteArr[i];
        const itemDev = sanitizeDeviceId(item.deviceId || '');
        if (itemDev && itemDev !== devId) {
            otherItems.push({ ref: item.ref, lang: item.lang, ts: item.ts, deviceId: itemDev });
        } else if (!itemDev && myItems.length === 0) {
            otherItems.push({ ref: item.ref, lang: item.lang, ts: item.ts, deviceId: 'legacy' });
        }
    }
    otherItems.sort((a, b) => (Number(b.ts) || 0) - (Number(a.ts) || 0));

    return myItems.slice(0, MAX_LOCAL_HISTORY).concat(otherItems.slice(0, MAX_OTHER_HISTORY)).slice(0, MAX_TOTAL_HISTORY);
}

function extractOwnHistoryItems(items, myDeviceId) {
    const devId = sanitizeDeviceId(myDeviceId || getOrCreateDeviceId());
    const norm = sanitizeListEntries(items, MAX_TOTAL_HISTORY, true);
    return norm
        .filter((it) => (sanitizeDeviceId(it.deviceId || '') === devId))
        .sort((a, b) => (Number(b.ts) || 0) - (Number(a.ts) || 0))
        .slice(0, MAX_LOCAL_HISTORY);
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

function sanitizeNotesList(rawJson) {
    try {
        const arr = typeof rawJson === 'string' ? (rawJson ? JSON.parse(rawJson) : []) : (Array.isArray(rawJson) ? rawJson : []);
        if (!Array.isArray(arr)) return [];
        const seen = new Set();
        const out = [];
        for (let i = 0; i < arr.length && out.length < 200; i++) {
            const item = arr[i];
            if (!item || typeof item !== 'object') continue;
            const key = typeof item.key === 'string' ? item.key.trim().slice(0, 32) : '';
            const ref = typeof item.ref === 'string' ? item.ref.trim().slice(0, 120) : '';
            const text = typeof item.text === 'string' ? item.text.trim().slice(0, 2000) : '';
            if (!key || !ref || !text || seen.has(key)) continue;
            seen.add(key);
            const lang = normLang(item.lang);
            const tsNum = Number(item.ts);
            const ts = Number.isFinite(tsNum) && tsNum >= 0 ? Math.round(tsNum) : 0;
            out.push({ key, ref, lang, text, ts });
        }
        out.sort((a, b) => (Number(b.ts) || 0) - (Number(a.ts) || 0));
        return out;
    } catch (e) {
        return [];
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
        if (Number.isInteger(p.bannerPart) && p.bannerPart >= 1) ap.bannerPart = Math.min(50, p.bannerPart);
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

function hasLocalCategoryData(cat) {
    const keys = CATEGORY_KEYS[cat] || [];
    for (let i = 0; i < keys.length; i++) {
        if (safeLSGet(keys[i]) !== null) return true;
    }
    return getExplicitLocalDeletionTs(cat) > 0;
}

function hasMeaningfulLocalCategory(cat) {
    if (cat === 'reading') return Boolean(safeLSGet('lastBibleRef'));
    if (cat === 'bookmarks') return sanitizeListEntries(safeLSGet('bibleBookmarks'), 100).length > 0;
    if (cat === 'notes') return sanitizeNotesList(safeLSGet('bibleNotes')).length > 0;
    if (cat === 'highlights') return Object.keys(sanitizeColorsMap(safeLSGet('bibleVerseColors'))).length > 0;
    if (cat === 'history') return sanitizeListEntries(safeLSGet('recentBibleViews'), MAX_TOTAL_HISTORY, true).length > 0;
    if (cat === 'plans') return sanitizePlansList(safeLSGet('bibleReadingPlans')).length > 0 || sanitizeActivePlan(safeLSGet('activeReadingPlan')) !== null;
    if (cat === 'readingLang') return safeLSGet('lastBibleLang') !== null || safeLSGet('parallelLang') !== null;
    if (cat === 'parallel') return safeLSGet('parallelMode') !== null || safeLSGet('syncParallel') !== null;
    if (cat === 'uiLang') return safeLSGet('uiLang') !== null;
    if (cat === 'theme') return safeLSGet('nightMode') !== null;
    if (cat === 'fontSize') return safeLSGet('readerFontSize') !== null;
    if (cat === 'toolbarMode') return VALID_TOOLBAR_MODES.has(safeLSGet('toolbarMode'));
    if (cat === 'searchSettings') return safeLSGet('selectedLang') !== null || safeLSGet('searchRangeBooks') !== null || safeLSGet('lastSearchExact') !== null;
    return false;
}

function hasMeaningfulEnabledLocalSection(section) {
    const cats = (SECTION_CATEGORIES[section] || []).filter(isCategoryEnabled);
    const dirtyMap = getDirtyCatsMap();
    return cats.some((cat) => hasMeaningfulLocalCategory(cat) || Boolean(dirtyMap[cat]));
}

function buildLocalSectionFields(section, fillDefaults) {
    if (section === 'preferences') {
        const out = {};
        const rawUi = safeLSGet('uiLang');
        if (rawUi !== null || fillDefaults) out.uiLang = normLang(rawUi || 'ukr');

        const rawFs = safeLSGet('readerFontSize');
        if (rawFs !== null || fillDefaults) out.readerFontSize = clampFontSize(rawFs || 22);

        const rawNm = safeLSGet('nightMode');
        if (rawNm !== null || fillDefaults) out.nightMode = normNightMode(rawNm || 'light');

        const rawSl = safeLSGet('selectedLang');
        const rawLbp = safeLSGet('lastBibleLang');
        if (rawSl !== null || fillDefaults) out.selectedLang = normLang(rawSl || rawLbp || 'ukr');

        const rawPm = safeLSGet('parallelMode');
        if (rawPm !== null || fillDefaults) out.parallelMode = rawPm === '1';

        const rawSp = safeLSGet('syncParallel');
        if (rawSp !== null || fillDefaults) out.syncParallel = rawSp !== '0';

        const rawPl = safeLSGet('parallelLang');
        if (rawPl !== null || fillDefaults) out.parallelLang = normLang(rawPl || 'en');

        const tb = normToolbarMode(safeLSGet('toolbarMode'));
        if (tb !== undefined) out.toolbarMode = tb;

        const range = sanitizeRangeBooks(safeLSGet('searchRangeBooks'));
        if (range !== undefined) out.searchRangeBooks = range;

        const rawExact = safeLSGet('lastSearchExact');
        if (rawExact === '1' || rawExact === '0') out.lastSearchExact = rawExact === '1';
        return out;
    }
    if (section === 'reading') {
        const out = {};
        const rawRef = safeLSGet('lastBibleRef');
        if (rawRef !== null || fillDefaults) out.lastBibleRef = sanitizeRefStr(rawRef || '');

        const rawLang = safeLSGet('lastBibleLang');
        const rawSl = safeLSGet('selectedLang');
        if (rawLang !== null || fillDefaults) out.lastBibleLang = normLang(rawLang || rawSl || 'ukr');

        const rawPr = safeLSGet('parallelRef');
        if (rawPr !== null || fillDefaults) out.parallelRef = sanitizeRefStr(rawPr || '');

        const rawPane = safeLSGet('activeParallelPane');
        if (rawPane !== null || fillDefaults) out.activeParallelPane = rawPane === 'pane2' ? 'pane2' : 'pane1';
        return out;
    }
    if (section === 'bookmarks') {
        return { items: sanitizeListEntries(safeLSGet('bibleBookmarks'), 100) };
    }
    if (section === 'notes') {
        return { items: sanitizeNotesList(safeLSGet('bibleNotes')) };
    }
    if (section === 'highlights') {
        return { colors: sanitizeColorsMap(safeLSGet('bibleVerseColors')) };
    }
    if (section === 'history') {
        const remoteItems = (lastRemoteDocs.history && Array.isArray(lastRemoteDocs.history.items)) ? lastRemoteDocs.history.items : [];
        return { items: mergeHistoryItems(safeLSGet('recentBibleViews'), remoteItems, getOrCreateDeviceId()) };
    }
    if (section === 'plans') {
        return {
            plans: sanitizePlansList(safeLSGet('bibleReadingPlans')),
            activePlan: sanitizeActivePlan(safeLSGet('activeReadingPlan'))
        };
    }
    return null;
}

function getSafeDefaultSectionFields(section) {
    if (section === 'preferences') {
        return {
            uiLang: 'ukr',
            readerFontSize: 22,
            nightMode: 'light',
            selectedLang: 'ukr',
            parallelMode: false,
            syncParallel: true,
            parallelLang: 'en'
        };
    }
    if (section === 'reading') {
        return {
            lastBibleRef: '',
            lastBibleLang: 'ukr',
            parallelRef: '',
            activeParallelPane: 'pane1'
        };
    }
    if (section === 'bookmarks') return { items: [] };
    if (section === 'notes') return { items: [] };
    if (section === 'highlights') return { colors: {} };
    if (section === 'history') return { items: [] };
    if (section === 'plans') return { plans: [], activePlan: null };
    return {};
}

function buildSectionCreatePayload(section, uid, updatedAtMs) {
    const safeTs = Math.max(0, Math.min(9999999999999, Math.round(Number(updatedAtMs) || Date.now())));
    const localFields = buildLocalSectionFields(section, false);
    if (!localFields) return null;
    const defaults = getSafeDefaultSectionFields(section);
    const fieldMap = SECTION_CATEGORY_FIELDS[section] || {};
    const payload = Object.assign({ ownerId: uid, updatedAtMs: safeTs }, defaults);

    Object.keys(fieldMap).forEach((cat) => {
        if (!isCategoryEnabled(cat)) return;
        const fields = fieldMap[cat];
        fields.forEach((f) => {
            if (Object.prototype.hasOwnProperty.call(localFields, f) && localFields[f] !== undefined) {
                payload[f] = localFields[f];
            }
        });
    });
    return payload;
}

function buildSectionUpdatePayload(section, remoteDoc, updatedAtMs, explicitCatsSet) {
    const safeTs = Math.max(0, Math.min(9999999999999, Math.round(Number(updatedAtMs) || Date.now())));
    const localFields = buildLocalSectionFields(section, false);
    if (!localFields) return null;
    const defaults = getSafeDefaultSectionFields(section);
    const fieldMap = SECTION_CATEGORY_FIELDS[section] || {};
    const dirtyMap = getDirtyCatsMap();
    const updatePayload = {};
    const pushedCats = [];
    let changed = false;

    Object.keys(fieldMap).forEach((cat) => {
        if (!isCategoryEnabled(cat)) return;
        const hasMissingRemoteField = fieldMap[cat].some((f) => {
            if (!Object.prototype.hasOwnProperty.call(defaults, f)) return false;
            return !remoteDoc || remoteDoc[f] === undefined;
        });
        const isAllowed = Boolean(dirtyMap[cat]) ||
            (explicitCatsSet && explicitCatsSet.has(cat)) ||
            hasMissingRemoteField ||
            section === 'history';
        if (!isAllowed) return;

        let catChanged = false;
        fieldMap[cat].forEach((f) => {
            let nextVal = Object.prototype.hasOwnProperty.call(localFields, f) ? localFields[f] : undefined;
            if (nextVal === undefined && hasMissingRemoteField && Object.prototype.hasOwnProperty.call(defaults, f)) {
                nextVal = defaults[f];
            }
            if (nextVal === undefined) return;
            const prevVal = remoteDoc ? remoteDoc[f] : undefined;
            if (JSON.stringify(prevVal) !== JSON.stringify(nextVal)) {
                updatePayload[f] = nextVal;
                changed = true;
                catChanged = true;
            }
        });
        if (catChanged || dirtyMap[cat]) {
            pushedCats.push(cat);
        }
    });

    if (!changed) return { payload: null, pushedCats };
    updatePayload.updatedAtMs = safeTs;
    return { payload: updatePayload, pushedCats };
}

function pickEnabledFields(section, data, onlyCats) {
    if (!data || typeof data !== 'object') return {};
    const fieldMap = SECTION_CATEGORY_FIELDS[section] || {};
    const cats = Array.isArray(onlyCats) ? onlyCats : Object.keys(fieldMap).filter(isCategoryEnabled);
    const out = {};
    cats.forEach((cat) => {
        const fields = fieldMap[cat] || [];
        fields.forEach((f) => {
            if (Object.prototype.hasOwnProperty.call(data, f) && data[f] !== undefined) {
                out[f] = data[f];
            }
        });
    });
    return out;
}

function stableHashForCats(section, data, onlyCats) {
    return JSON.stringify(pickEnabledFields(section, data, onlyCats));
}

function remoteToLocalUpdates(section, data, onlyCats) {
    if (!data || typeof data !== 'object') return {};
    const allow = (cat) => (Array.isArray(onlyCats) ? onlyCats.includes(cat) : isCategoryEnabled(cat));
    const out = {};

    if (section === 'preferences') {
        if (allow('uiLang') && VALID_LANGS.has(data.uiLang)) out.uiLang = data.uiLang;
        if (allow('fontSize') && typeof data.readerFontSize === 'number') out.readerFontSize = String(clampFontSize(data.readerFontSize));
        if (allow('theme') && VALID_NIGHT_MODES.has(data.nightMode)) out.nightMode = data.nightMode;
        if (allow('parallel')) {
            if (typeof data.parallelMode === 'boolean') out.parallelMode = data.parallelMode ? '1' : '0';
            if (typeof data.syncParallel === 'boolean') out.syncParallel = data.syncParallel ? '1' : '0';
        }
        if (allow('readingLang') && VALID_LANGS.has(data.parallelLang)) out.parallelLang = data.parallelLang;
        if (allow('toolbarMode') && VALID_TOOLBAR_MODES.has(data.toolbarMode)) out.toolbarMode = data.toolbarMode;
        if (allow('searchSettings')) {
            if (VALID_LANGS.has(data.selectedLang)) out.selectedLang = data.selectedLang;
            if (Array.isArray(data.searchRangeBooks)) {
                const range = sanitizeRangeBooks(data.searchRangeBooks);
                if (range !== undefined) out.searchRangeBooks = JSON.stringify(range);
            }
            if (typeof data.lastSearchExact === 'boolean') out.lastSearchExact = data.lastSearchExact ? '1' : '0';
        }
        return out;
    }
    if (section === 'reading') {
        if (allow('reading')) {
            if (typeof data.lastBibleRef === 'string' && data.lastBibleRef.trim()) out.lastBibleRef = data.lastBibleRef.trim();
            if (typeof data.parallelRef === 'string' && data.parallelRef.trim()) out.parallelRef = data.parallelRef.trim();
        }
        if (allow('readingLang') && VALID_LANGS.has(data.lastBibleLang)) out.lastBibleLang = data.lastBibleLang;
        return out;
    }
    if (section === 'bookmarks' && allow('bookmarks')) {
        const items = sanitizeListEntries(Array.isArray(data.items) ? data.items : [], 100);
        out.bibleBookmarks = JSON.stringify(items);
        if (items.length > 0 && items[0] && items[0].ref) {
            out.bibleBookmarkRef = String(items[0].ref);
            out.bibleBookmarkLang = normLang(items[0].lang);
        } else {
            out.bibleBookmarkRef = null;
            out.bibleBookmarkLang = null;
        }
        return out;
    }
    if (section === 'notes' && allow('notes')) {
        const items = sanitizeNotesList(Array.isArray(data.items) ? data.items : []);
        out.bibleNotes = items.length > 0 ? JSON.stringify(items) : null;
        return out;
    }
    if (section === 'highlights' && allow('highlights')) {
        const colors = (data.colors && typeof data.colors === 'object' && !Array.isArray(data.colors)) ? data.colors : {};
        out.bibleVerseColors = Object.keys(colors).length > 0 ? JSON.stringify(colors) : null;
        return out;
    }
    if (section === 'history' && allow('history')) {
        const merged = mergeHistoryItems(safeLSGet('recentBibleViews'), Array.isArray(data.items) ? data.items : [], getOrCreateDeviceId());
        out.recentBibleViews = JSON.stringify(merged);
        return out;
    }
    if (section === 'plans' && allow('plans')) {
        const plans = Array.isArray(data.plans) ? data.plans.slice(0, 30) : [];
        const ap = (data.activePlan && typeof data.activePlan === 'object' && data.activePlan.planId) ? data.activePlan : null;
        out.bibleReadingPlans = JSON.stringify(plans);
        out.activeReadingPlan = ap ? JSON.stringify(ap) : null;
        return out;
    }
    return out;
}

function isNonTransientFirestoreError(error) {
    const code = error && error.code ? String(error.code) : '';
    const msg = error && error.message ? String(error.message).toLowerCase() : '';
    return code === 'permission-denied' ||
        code === 'invalid-argument' ||
        code === 'failed-precondition' ||
        code === 'resource-exhausted' ||
        msg.includes('quota exceeded') ||
        msg.includes('missing or insufficient permissions');
}

function handleFirestoreError(error, operationType, path) {
    const errInfo = {
        error: error instanceof Error ? error.message : String(error),
        code: error && error.code ? String(error.code) : '',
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
    const wrapped = new Error(JSON.stringify(errInfo));
    wrapped.isNonTransient = isNonTransientFirestoreError(error);
    throw wrapped;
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
        errorCode: syncErrorCode,
        syncPrefs: getSyncPrefs()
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
        if (typeof sessionStorage !== 'undefined' && sessionStorage.getItem(CONN_TESTED_SESSION_KEY) === '1') {
            return;
        }
    } catch (e) {}
    if (typeof navigator !== 'undefined' && navigator.onLine === false) {
        if (syncStatus !== 'synced') {
            setSyncState('offline', 'offline');
        }
        return;
    }
    try {
        await getDocFromServer(doc(db, 'test', 'connection'));
        try {
            if (typeof sessionStorage !== 'undefined') sessionStorage.setItem(CONN_TESTED_SESSION_KEY, '1');
        } catch (e) {}
    } catch (error) {
        const code = error && error.code ? String(error.code) : '';
        const msg = error instanceof Error ? error.message : String(error || '');
        if (msg.includes('the client is offline')) {
            console.error('Please check your Firebase configuration.');
            if (syncStatus !== 'synced') {
                setSyncState('offline', 'offline');
            }
        } else if (code === 'unavailable' && syncStatus !== 'synced') {
            setSyncState('offline', 'offline');
        } else {
            try {
                if (typeof sessionStorage !== 'undefined') sessionStorage.setItem(CONN_TESTED_SESSION_KEY, '1');
            } catch (e) {}
        }
    }
}

async function ensureUserProfile(user) {
    if (!db || !user || !user.uid) return;
    const safeEmail = String(user.email || '').slice(0, 254);
    const safeName = String(user.displayName || '').slice(0, 120);
    try {
        const cachedRaw = safeLSGet(PROFILE_CACHE_KEY);
        if (cachedRaw) {
            const cached = JSON.parse(cachedRaw);
            if (
                cached &&
                cached.uid === user.uid &&
                cached.email === safeEmail &&
                cached.displayName === safeName &&
                (Date.now() - (Number(cached.ts) || 0)) < PROFILE_CACHE_TTL_MS
            ) {
                return;
            }
        }
    } catch (e) {}

    const path = `users/${user.uid}/private/profile`;
    const ref = doc(db, 'users', user.uid, 'private', 'profile');
    try {
        const snap = await getDoc(ref);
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
        safeLSSet(PROFILE_CACHE_KEY, JSON.stringify({
            uid: user.uid,
            email: safeEmail,
            displayName: safeName,
            ts: Date.now()
        }));
    } catch (error) {
        handleFirestoreError(error, OperationType.WRITE, path);
    }
}

async function pushSection(section, explicitCatsSet) {
    if (!db || !currentUser || !currentUser.uid) return;
    const enabledCats = (SECTION_CATEGORIES[section] || []).filter(isCategoryEnabled);
    if (enabledCats.length === 0) return;

    const uid = currentUser.uid;
    const prevRemoteTs = Number(lastRemoteDocs[section] && lastRemoteDocs[section].updatedAtMs) || 0;
    const tsMs = Math.max(Date.now(), prevRemoteTs + 1);
    const path = `users/${uid}/sync/${section}`;
    const ref = doc(db, 'users', uid, 'sync', section);

    try {
        let pushedCats = [];
        if (existingRemoteDocs.has(section)) {
            const res = buildSectionUpdatePayload(section, lastRemoteDocs[section], tsMs, explicitCatsSet);
            if (!res) return;
            pushedCats = res.pushedCats || [];
            if (!res.payload) {
                if (pushedCats.length > 0) {
                    const hashUpdates = {};
                    pushedCats.forEach((cat) => {
                        hashUpdates[cat] = stableHashForCats(section, lastRemoteDocs[section] || {}, [cat]);
                    });
                    setLastSyncedCatHashes(hashUpdates);
                    clearDirtyCategories(pushedCats);
                }
                return;
            }
            try {
                await updateDoc(ref, Object.assign({}, res.payload, {
                    updatedAt: serverTimestamp()
                }));
                lastRemoteDocs[section] = Object.assign({}, lastRemoteDocs[section] || {}, res.payload);
            } catch (err) {
                if (err && (err.code === 'not-found' || String(err.message || '').includes('No document to update'))) {
                    const createPayload = buildSectionCreatePayload(section, uid, tsMs);
                    if (!createPayload) return;
                    await setDoc(ref, Object.assign({}, createPayload, {
                        createdAt: serverTimestamp(),
                        updatedAt: serverTimestamp()
                    }));
                    lastRemoteDocs[section] = createPayload;
                    pushedCats = enabledCats.slice();
                } else {
                    throw err;
                }
            }
        } else {
            const createPayload = buildSectionCreatePayload(section, uid, tsMs);
            if (!createPayload) return;
            await setDoc(ref, Object.assign({}, createPayload, {
                createdAt: serverTimestamp(),
                updatedAt: serverTimestamp()
            }));
            lastRemoteDocs[section] = createPayload;
            pushedCats = enabledCats.slice();
        }
        existingRemoteDocs.add(section);
        lastSyncedHashes[section] = stableHashForCats(section, lastRemoteDocs[section]);
        lastAppliedRemoteTs[section] = Math.max(Number(lastAppliedRemoteTs[section]) || 0, tsMs);
        writeLocalSectionTs(section, tsMs);
        const hashUpdates = {};
        pushedCats.forEach((cat) => {
            writeLocalCatTs(cat, tsMs);
            hashUpdates[cat] = stableHashForCats(section, lastRemoteDocs[section], [cat]);
        });
        if (!dirtySections.has(section)) {
            setLastSyncedCatHashes(hashUpdates);
            clearDirtyCategories(pushedCats);
        }
    } catch (error) {
        handleFirestoreError(error, OperationType.WRITE, path);
    }
}

async function flushDirtySections() {
    if (!db || !currentUser || dirtySections.size === 0) return;
    if (flushInFlight) return flushInFlightPromise || Promise.resolve();
    if (typeof navigator !== 'undefined' && navigator.onLine === false) {
        setSyncState('offline', 'offline');
        return;
    }
    flushInFlight = true;
    const toPush = Array.from(dirtySections);
    dirtySections.clear();
    toPush.forEach((sec) => inFlightSections.add(sec));
    setSyncState('syncing');

    flushInFlightPromise = (async () => {
        let hadTransientError = false;
        try {
            for (let i = 0; i < toPush.length; i++) {
                const sec = toPush[i];
                try {
                    await pushSection(sec);
                } catch (err) {
                    if (err && err.isNonTransient) {
                        // Do not re-queue schema/permission rejections into an infinite loop
                    } else {
                        dirtySections.add(sec);
                        hadTransientError = true;
                    }
                } finally {
                    inFlightSections.delete(sec);
                }
            }
            if (hadTransientError) {
                consecutiveTransientErrors = Math.min(5, consecutiveTransientErrors + 1);
            } else {
                consecutiveTransientErrors = 0;
                if (syncStatus === 'syncing') {
                    setSyncState('synced');
                }
            }
        } finally {
            flushInFlight = false;
            flushInFlightPromise = null;
            if (dirtySections.size > 0 && currentUser) {
                const backoff = hadTransientError
                    ? Math.min(30000, 1500 * Math.pow(2, consecutiveTransientErrors))
                    : 150;
                schedulePush(backoff);
            }
        }
    })();

    return flushInFlightPromise;
}

function getAdaptiveDebounceMs() {
    if (dirtySections.size === 0) return DEBOUNCE_MS;
    if (dirtySections.size === 1 && dirtySections.has('history')) {
        return HISTORY_DEBOUNCE_MS;
    }
    let onlyReadingOrHistory = true;
    dirtySections.forEach((sec) => {
        if (sec !== 'reading' && sec !== 'history') {
            onlyReadingOrHistory = false;
        }
    });
    return onlyReadingOrHistory ? READING_DEBOUNCE_MS : DEBOUNCE_MS;
}

function schedulePush(delayMs) {
    if (!currentUser || !firebaseReady || !initialSnapshotDone) return;
    if (syncStatus === 'error' && syncErrorCode === 'quota_exceeded') return;
    const effectiveDelay = typeof delayMs === 'number' ? delayMs : getAdaptiveDebounceMs();
    const now = Date.now();
    const targetAt = now + effectiveDelay;
    if (pushTimer && pushTimerTargetAt > now && pushTimerTargetAt <= targetAt && effectiveDelay > DEBOUNCE_MS) {
        return;
    }
    if (pushTimer) clearTimeout(pushTimer);
    pushTimerTargetAt = targetAt;
    pushTimer = setTimeout(() => {
        pushTimer = null;
        pushTimerTargetAt = 0;
        flushDirtySections();
    }, effectiveDelay);
}

async function flushNow() {
    if (pushTimer) {
        clearTimeout(pushTimer);
        pushTimer = null;
        pushTimerTargetAt = 0;
    }
    if (!db || !currentUser || !initialSnapshotDone) return;
    if (syncStatus === 'error' && syncErrorCode === 'quota_exceeded') return;
    if (flushInFlight) return flushInFlightPromise || Promise.resolve();
    if (dirtySections.size === 0) return;
    return flushDirtySections();
}

function notifyLocalChanges(changedKeys, stampMs) {
    if (!Array.isArray(changedKeys) || changedKeys.length === 0) return;
    let touchedEnabled = false;
    const now = Number(stampMs) || Date.now();
    for (let i = 0; i < changedKeys.length; i++) {
        const key = changedKeys[i];
        const cat = KEY_TO_CATEGORY[key];
        if (cat) {
            writeLocalCatTs(cat, now);
            markCategoryDirty(cat, now);
            if (!isCategoryEnabled(cat)) continue;
        }
        const secs = KEY_TO_SECTIONS[key] || [];
        secs.forEach((sec) => {
            if (!cat || isCategoryEnabled(cat)) {
                writeLocalSectionTs(sec, now);
                dirtySections.add(sec);
                touchedEnabled = true;
            }
        });
    }
    if (touchedEnabled && currentUser && initialSnapshotDone) {
        schedulePush();
    }
}

function decideCategoryDirection(section, cat, remoteData, localFieldsWithDefaults, dirtyMap, lastHashesMap) {
    const rCatHash = stableHashForCats(section, remoteData, [cat]);
    const lCatHash = stableHashForCats(section, localFieldsWithDefaults, [cat]);
    if (rCatHash === lCatHash) {
        return { action: 'equal', rCatHash };
    }

    const remoteTs = Number(remoteData.updatedAtMs) || 0;
    const isLocallyDirty = Boolean(dirtyMap[cat]);
    const hasPrevSync = Object.prototype.hasOwnProperty.call(lastHashesMap, cat);
    const localChangedSinceSync = hasPrevSync ? (lCatHash !== lastHashesMap[cat]) : hasLocalCategoryData(cat);
    const remoteChangedSinceSync = hasPrevSync ? (rCatHash !== lastHashesMap[cat]) : true;

    if (!hasLocalCategoryData(cat) && !isLocallyDirty) {
        return { action: 'pull', rCatHash };
    }
    if (hasPrevSync && !isLocallyDirty && !localChangedSinceSync && remoteChangedSinceSync) {
        return { action: 'pull', rCatHash };
    }
    if (hasPrevSync && (isLocallyDirty || localChangedSinceSync) && !remoteChangedSinceSync) {
        return { action: 'push', rCatHash };
    }

    const catTs = getEffectiveLocalCatTs(cat);
    const delTs = getExplicitLocalDeletionTs(cat);
    if (isLocallyDirty) {
        return (remoteTs === 0 || catTs >= remoteTs)
            ? { action: 'push', rCatHash }
            : { action: 'pull', rCatHash };
    }
    if (delTs > 0 && (remoteTs === 0 || delTs > remoteTs)) {
        return { action: 'push', rCatHash };
    }
    // Upgrading from older builds without bsCloudDirtyCats: push only if meaningfully edited locally more recently
    if (!hasPrevSync && hasMeaningfulLocalCategory(cat) && catTs > remoteTs && remoteTs > 0) {
        return { action: 'push', rCatHash };
    }
    return { action: 'pull', rCatHash };
}

function reconcileNewlyEnabledCategories(cats) {
    if (!currentUser || !initialSnapshotDone || !Array.isArray(cats) || cats.length === 0) return;
    const localUpdates = {};
    const sectionsToPush = new Set();
    const dirtyMap = getDirtyCatsMap();
    const lastHashesMap = getLastSyncedCatHashes();
    const hashUpdates = {};
    const catsToClearDirty = [];
    let maxStamp = 0;

    cats.forEach((cat) => {
        if (!isCategoryEnabled(cat)) return;
        const secs = CATEGORY_TO_SECTIONS[cat] || [];
        secs.forEach((section) => {
            const remoteData = lastRemoteDocs[section];
            if (existingRemoteDocs.has(section) && remoteData) {
                const remoteTs = Number(remoteData.updatedAtMs) || 0;
                if (section === 'history') {
                    const devId = getOrCreateDeviceId();
                    const merged = mergeHistoryItems(safeLSGet('recentBibleViews'), remoteData.items, devId);
                    const localClean = sanitizeListEntries(safeLSGet('recentBibleViews'), MAX_TOTAL_HISTORY, true);
                    if (JSON.stringify(merged) !== JSON.stringify(localClean)) {
                        localUpdates.recentBibleViews = JSON.stringify(merged);
                        writeLocalCatTs('history', remoteTs || Date.now());
                        if (remoteTs > maxStamp) maxStamp = remoteTs;
                    }
                    const remoteOwn = extractOwnHistoryItems(remoteData.items, devId);
                    const mergedOwn = extractOwnHistoryItems(merged, devId);
                    if (JSON.stringify(mergedOwn) !== JSON.stringify(remoteOwn)) {
                        markCategoryDirty('history', Date.now());
                        sectionsToPush.add('history');
                    } else {
                        catsToClearDirty.push('history');
                        hashUpdates.history = stableHashForCats('history', remoteData, ['history']);
                    }
                    return;
                }
                const localFields = buildLocalSectionFields(section, true) || {};
                const decision = decideCategoryDirection(section, cat, remoteData, localFields, dirtyMap, lastHashesMap);
                if (decision.action === 'equal') {
                    catsToClearDirty.push(cat);
                    hashUpdates[cat] = decision.rCatHash;
                } else if (decision.action === 'push') {
                    markCategoryDirty(cat, getEffectiveLocalCatTs(cat) || Date.now());
                    sectionsToPush.add(section);
                } else {
                    const updates = remoteToLocalUpdates(section, remoteData, [cat]);
                    if (Object.keys(updates).length > 0) {
                        Object.assign(localUpdates, updates);
                        writeLocalCatTs(cat, remoteTs || Date.now());
                        if (remoteTs > maxStamp) maxStamp = remoteTs;
                        catsToClearDirty.push(cat);
                        hashUpdates[cat] = decision.rCatHash;
                    } else if (hasMeaningfulLocalCategory(cat)) {
                        markCategoryDirty(cat, getEffectiveLocalCatTs(cat) || Date.now());
                        sectionsToPush.add(section);
                    }
                }
            } else if (hasMeaningfulLocalCategory(cat) || dirtyMap[cat]) {
                sectionsToPush.add(section);
            }
        });
    });

    if (Object.keys(hashUpdates).length > 0) setLastSyncedCatHashes(hashUpdates);
    if (catsToClearDirty.length > 0) clearDirtyCategories(catsToClearDirty);

    if (Object.keys(localUpdates).length > 0 && window.AppStateStore && typeof window.AppStateStore.applyExternalChanges === 'function') {
        window.AppStateStore.applyExternalChanges(localUpdates, maxStamp || Date.now());
    }

    if (sectionsToPush.size > 0) {
        sectionsToPush.forEach((sec) => dirtySections.add(sec));
        schedulePush(100);
    }
}

function setSyncPrefs(nextPrefs) {
    if (!nextPrefs || typeof nextPrefs !== 'object') return getSyncPrefs();
    const prev = getSyncPrefs();
    const merged = Object.assign({}, prev);
    const newlyEnabled = [];
    SYNC_CATEGORIES.forEach((cat) => {
        if (Object.prototype.hasOwnProperty.call(nextPrefs, cat)) {
            const val = Boolean(nextPrefs[cat]);
            if (val && !prev[cat]) newlyEnabled.push(cat);
            merged[cat] = val;
        }
    });
    const saved = saveSyncPrefs(merged);
    emitState();
    if (newlyEnabled.length > 0) {
        reconcileNewlyEnabledCategories(newlyEnabled);
    }
    return saved;
}

function setSyncCategory(cat, enabled) {
    if (!SYNC_CATEGORIES.includes(cat)) return getSyncPrefs();
    return setSyncPrefs({ [cat]: Boolean(enabled) });
}

function attachSyncListener(user) {
    detachSyncListener();
    initialSnapshotDone = false;
    existingRemoteDocs.clear();
    Object.keys(lastRemoteDocs).forEach((k) => delete lastRemoteDocs[k]);
    Object.keys(lastSyncedHashes).forEach((k) => delete lastSyncedHashes[k]);
    Object.keys(lastAppliedRemoteTs).forEach((k) => delete lastAppliedRemoteTs[k]);

    const uid = user.uid;
    ensureLastHashesUid(uid);

    const syncColPath = `users/${uid}/sync`;
    const q = query(
        collection(db, syncColPath),
        where('ownerId', '==', uid),
        limit(10)
    );

    setSyncState('syncing');
    unsubscribeSync = onSnapshot(q, (snapshot) => {
        const sectionsToPushLater = [];
        const localUpdates = {};
        const remoteSeen = new Set();
        const dirtyMap = getDirtyCatsMap();
        const lastHashesMap = getLastSyncedCatHashes();
        const hashUpdates = {};
        const catsToClearDirty = [];
        const devId = getOrCreateDeviceId();
        let maxStamp = 0;

        snapshot.docs.forEach((docSnap) => {
            const section = docSnap.id;
            if (!SECTION_KEYS[section]) return;
            const hasPending = Boolean(docSnap.metadata && docSnap.metadata.hasPendingWrites);
            const data = docSnap.data() || {};
            remoteSeen.add(section);
            existingRemoteDocs.add(section);
            if (!inFlightSections.has(section)) {
                lastRemoteDocs[section] = data;
            }

            if (initialSnapshotDone && (hasPending || inFlightSections.has(section))) {
                return;
            }

            const enabledCats = (SECTION_CATEGORIES[section] || []).filter(isCategoryEnabled);
            if (enabledCats.length === 0) return;

            const remoteTs = Number(data.updatedAtMs) || 0;
            const remoteHash = stableHashForCats(section, data, enabledCats);

            if (!initialSnapshotDone) {
                const localFields = buildLocalSectionFields(section, true) || {};
                let pushedAny = false;

                enabledCats.forEach((cat) => {
                    if (section === 'history') {
                        const merged = mergeHistoryItems(safeLSGet('recentBibleViews'), data.items, devId);
                        const localClean = sanitizeListEntries(safeLSGet('recentBibleViews'), MAX_TOTAL_HISTORY, true);
                        if (JSON.stringify(merged) !== JSON.stringify(localClean)) {
                            localUpdates.recentBibleViews = JSON.stringify(merged);
                            writeLocalCatTs('history', remoteTs || Date.now());
                            if (remoteTs > maxStamp) maxStamp = remoteTs;
                        }
                        const remoteOwn = extractOwnHistoryItems(data.items, devId);
                        const mergedOwn = extractOwnHistoryItems(merged, devId);
                        if (JSON.stringify(mergedOwn) !== JSON.stringify(remoteOwn)) {
                            markCategoryDirty('history', Date.now());
                            pushedAny = true;
                        } else {
                            catsToClearDirty.push('history');
                            hashUpdates.history = stableHashForCats('history', data, ['history']);
                        }
                        return;
                    }

                    const decision = decideCategoryDirection(section, cat, data, localFields, dirtyMap, lastHashesMap);
                    if (decision.action === 'equal') {
                        catsToClearDirty.push(cat);
                        hashUpdates[cat] = decision.rCatHash;
                        const localTs = getEffectiveLocalCatTs(cat);
                        if (remoteTs > localTs) writeLocalCatTs(cat, remoteTs);
                    } else if (decision.action === 'push') {
                        markCategoryDirty(cat, getEffectiveLocalCatTs(cat) || Date.now());
                        pushedAny = true;
                    } else {
                        const catUpdates = remoteToLocalUpdates(section, data, [cat]);
                        if (Object.keys(catUpdates).length > 0) {
                            Object.assign(localUpdates, catUpdates);
                            writeLocalCatTs(cat, remoteTs || Date.now());
                            if (remoteTs > maxStamp) maxStamp = remoteTs;
                            catsToClearDirty.push(cat);
                            hashUpdates[cat] = decision.rCatHash;
                        } else if (hasMeaningfulLocalCategory(cat) || dirtyMap[cat]) {
                            markCategoryDirty(cat, getEffectiveLocalCatTs(cat) || Date.now());
                            pushedAny = true;
                        } else {
                            catsToClearDirty.push(cat);
                            hashUpdates[cat] = decision.rCatHash;
                        }
                    }
                });

                if (pushedAny) {
                    sectionsToPushLater.push(section);
                } else {
                    lastSyncedHashes[section] = remoteHash;
                    lastAppliedRemoteTs[section] = remoteTs;
                    writeLocalSectionTs(section, remoteTs || Date.now());
                }
            } else {
                const localFields = buildLocalSectionFields(section, true) || {};
                if (section === 'history') {
                    if (lastSyncedHashes.history === remoteHash && !dirtySections.has('history')) {
                        return;
                    }
                    const merged = mergeHistoryItems(safeLSGet('recentBibleViews'), data.items, devId);
                    const localClean = sanitizeListEntries(safeLSGet('recentBibleViews'), MAX_TOTAL_HISTORY, true);
                    if (JSON.stringify(merged) !== JSON.stringify(localClean)) {
                        localUpdates.recentBibleViews = JSON.stringify(merged);
                        writeLocalCatTs('history', remoteTs || Date.now());
                        if (remoteTs > maxStamp) maxStamp = remoteTs;
                    }
                    const remoteOwn = extractOwnHistoryItems(data.items, devId);
                    const mergedOwn = extractOwnHistoryItems(merged, devId);
                    if (JSON.stringify(mergedOwn) !== JSON.stringify(remoteOwn)) {
                        markCategoryDirty('history', Date.now());
                        sectionsToPushLater.push('history');
                    } else {
                        catsToClearDirty.push('history');
                        hashUpdates.history = remoteHash;
                        lastSyncedHashes.history = remoteHash;
                        lastAppliedRemoteTs.history = Math.max(Number(lastAppliedRemoteTs.history) || 0, remoteTs);
                        writeLocalSectionTs('history', remoteTs || Date.now());
                    }
                    return;
                }

                if (lastSyncedHashes[section] === remoteHash && !dirtySections.has(section)) {
                    return;
                }

                let sectionStillPendingLocalPush = false;
                enabledCats.forEach((cat) => {
                    if (inFlightSections.has(section)) {
                        sectionStillPendingLocalPush = true;
                        return;
                    }
                    if (dirtyMap[cat]) {
                        const localDirtyTs = Math.max(Number(dirtyMap[cat]) || 0, getEffectiveLocalCatTs(cat));
                        if (dirtySections.has(section) || remoteTs === 0 || localDirtyTs >= remoteTs) {
                            sectionStillPendingLocalPush = true;
                            if (!sectionsToPushLater.includes(section)) {
                                sectionsToPushLater.push(section);
                            }
                            return;
                        }
                    }
                    const rCatHash = stableHashForCats(section, data, [cat]);
                    const lCatHash = stableHashForCats(section, localFields, [cat]);
                    if (rCatHash !== lCatHash) {
                        const catUpdates = remoteToLocalUpdates(section, data, [cat]);
                        if (Object.keys(catUpdates).length > 0) {
                            Object.assign(localUpdates, catUpdates);
                            writeLocalCatTs(cat, remoteTs || Date.now());
                            if (remoteTs > maxStamp) maxStamp = remoteTs;
                        }
                    }
                    catsToClearDirty.push(cat);
                    hashUpdates[cat] = rCatHash;
                });

                if (!sectionStillPendingLocalPush) {
                    lastSyncedHashes[section] = remoteHash;
                    lastAppliedRemoteTs[section] = Math.max(Number(lastAppliedRemoteTs[section]) || 0, remoteTs);
                    writeLocalSectionTs(section, remoteTs || Date.now());
                }
            }
        });

        if (!initialSnapshotDone) {
            Object.keys(SECTION_KEYS).forEach((section) => {
                if (!remoteSeen.has(section) && hasMeaningfulEnabledLocalSection(section)) {
                    const enabledCats = (SECTION_CATEGORIES[section] || []).filter(isCategoryEnabled);
                    enabledCats.forEach((cat) => {
                        if (hasLocalCategoryData(cat) || dirtyMap[cat]) {
                            markCategoryDirty(cat, getEffectiveLocalCatTs(cat) || Date.now());
                        }
                    });
                    sectionsToPushLater.push(section);
                }
            });
            // Re-queue any persisted dirty categories whose remote doc doesn't exist yet or wasn't cleared
            Object.keys(SECTION_KEYS).forEach((section) => {
                const enabledCats = (SECTION_CATEGORIES[section] || []).filter(isCategoryEnabled);
                if (enabledCats.some((cat) => Boolean(dirtyMap[cat]) && !catsToClearDirty.includes(cat))) {
                    if (!sectionsToPushLater.includes(section)) {
                        sectionsToPushLater.push(section);
                    }
                }
            });
            initialSnapshotDone = true;
        }

        if (Object.keys(hashUpdates).length > 0) setLastSyncedCatHashes(hashUpdates);
        if (catsToClearDirty.length > 0) clearDirtyCategories(catsToClearDirty);

        if (Object.keys(localUpdates).length > 0 && window.AppStateStore && typeof window.AppStateStore.applyExternalChanges === 'function') {
            window.AppStateStore.applyExternalChanges(localUpdates, maxStamp || Date.now());
        }

        if (sectionsToPushLater.length > 0) {
            sectionsToPushLater.forEach((sec) => dirtySections.add(sec));
        }

        if (dirtySections.size > 0) {
            schedulePush(50);
        } else if (inFlightSections.size === 0) {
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
        pushTimerTargetAt = 0;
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
    await flushNow().catch(() => {});
    detachSyncListener();
    try {
        await firebaseSignOut(auth);
    } catch (e) {}
    setSyncState('idle');
}

async function syncNow() {
    if (!currentUser) return;
    if (syncErrorCode === 'quota_exceeded') {
        syncErrorCode = '';
    }
    Object.keys(SECTION_KEYS).forEach((sec) => {
        if (hasMeaningfulEnabledLocalSection(sec)) dirtySections.add(sec);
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
        try {
            db = initializeFirestore(app, { experimentalAutoDetectLongPolling: true }, cfg.firestoreDatabaseId);
        } catch (err) {
            db = getFirestore(app, cfg.firestoreDatabaseId);
        }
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
    if (firebaseReady && syncStatus === 'offline') {
        testConnection();
    }
    if (currentUser && initialSnapshotDone && dirtySections.size > 0) {
        schedulePush(200);
    }
});

const flushSyncOnHide = () => {
    flushNow().catch(() => {});
};
window.addEventListener('pagehide', flushSyncOnHide);
window.addEventListener('beforeunload', flushSyncOnHide);
if (typeof document !== 'undefined') {
    document.addEventListener('freeze', flushSyncOnHide);
    document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'hidden') {
            flushSyncOnHide();
        }
    });
}

window.BibleCloudSync = {
    initPromise,
    signIn,
    signOut,
    syncNow,
    flushNow,
    notifyLocalChanges,
    getState: getPublicState,
    onStateChange,
    getSyncPrefs,
    setSyncPrefs,
    setSyncCategory,
    getDeviceId: getOrCreateDeviceId,
    SYNC_CATEGORIES
};

if (window.AppStateStore && typeof window.AppStateStore.consumePendingCloudChanges === 'function') {
    const earlyChanges = window.AppStateStore.consumePendingCloudChanges();
    for (let i = 0; i < earlyChanges.length; i++) {
        const entry = earlyChanges[i];
        if (entry && Array.isArray(entry.keys) && entry.keys.length > 0) {
            notifyLocalChanges(entry.keys, entry.ts);
        }
    }
}
