// Багаторівневе тривале збереження стану застосунку
// (localStorage + Cookie + IndexedDB + CacheStorage + OPFS + Persistent Storage)
(function (global) {
    'use strict';

    const STORE_VERSION = 2;
    const COOKIE_NAME = 'bs_state';
    const META_KEY = 'bsStateMeta';
    const UPDATED_AT_KEY = 'bsStateUpdatedAt';
    const IDB_NAME = 'bible-searcher-state';
    const IDB_VERSION = 1;
    const IDB_STORE = 'kv';
    const IDB_KEY = 'app_state';
    const CACHE_BUCKET = 'bible-searcher-user-state';
    const CACHE_STATE_URL = '/__bible_searcher_state.json';
    const OPFS_FILE = 'bible_searcher_state.json';

    const SMALL_KEYS = [
        'lastBibleRef',
        'lastBibleLang',
        'lastBibleScroll',
        'parallelMode',
        'syncParallel',
        'parallelLang',
        'parallelRef',
        'lastSearchQuery',
        'lastSearchLang',
        'lastSearchExact',
        'lastSearchScroll',
        'lastResultCount',
        'searchRangeBooks',
        'uiLang',
        'readerFontSize',
        'selectedLang',
        'bibleBookmarkRef',
        'bibleBookmarkLang',
        'nightMode',
        'activeParallelPane',
        'toolbarMode',
        'navSelectVerse',
        'navHighlightVerse'
    ];

    const LARGE_KEYS = [
        'lastSearchResults',
        'clickedRefs',
        'appVersionText',
        'bibleReadingPlans',
        'activeReadingPlan',
        'searchFontSize',
        'recentBibleViews',
        'bibleBookmarks',
        'bibleVerseColors',
        'bibleNotes'
    ];

    const ALL_KEYS = SMALL_KEYS.concat(LARGE_KEYS);

    const LEGACY_DELETABLE_KEYS = new Set([
        'lastSearchResults',
        'lastSearchQuery',
        'lastResultCount',
        'lastSearchLang',
        'lastSearchExact',
        'lastSearchScroll',
        'bibleBookmarkRef',
        'bibleBookmarkLang',
        'activeReadingPlan'
    ]);

    const SEARCH_GROUP_KEYS = [
        'lastSearchResults',
        'lastSearchQuery',
        'lastResultCount',
        'lastSearchLang',
        'lastSearchExact',
        'lastSearchScroll'
    ];

    function safeLSGet(key) {
        try {
            return global.localStorage ? global.localStorage.getItem(key) : null;
        } catch (e) {
            return null;
        }
    }

    function safeLSSet(key, val) {
        try {
            if (!global.localStorage) return;
            if (val === null || val === undefined) {
                global.localStorage.removeItem(key);
            } else {
                global.localStorage.setItem(key, String(val));
            }
        } catch (e) {}
    }

    function encodeRangeHex(rawJson) {
        if (!rawJson) return null;
        try {
            const arr = JSON.parse(rawJson);
            if (!Array.isArray(arr)) return null;
            if (arr.length === 66) return 'all';
            const words = [0, 0, 0];
            for (let i = 0; i < arr.length; i++) {
                const idx = arr[i];
                if (Number.isInteger(idx) && idx >= 0 && idx < 66) {
                    const w = Math.floor(idx / 24);
                    const b = idx % 24;
                    words[w] |= (1 << b);
                }
            }
            return words.map(w => w.toString(16).padStart(6, '0')).join('');
        } catch (e) {
            return null;
        }
    }

    function decodeRangeHex(hex) {
        if (!hex) return null;
        if (hex === 'all') {
            const all = [];
            for (let i = 0; i < 66; i++) all.push(i);
            return JSON.stringify(all);
        }
        if (typeof hex !== 'string' || hex.length !== 18) return null;
        const arr = [];
        for (let w = 0; w < 3; w++) {
            const val = parseInt(hex.slice(w * 6, (w + 1) * 6), 16);
            if (isNaN(val)) return null;
            for (let b = 0; b < 24; b++) {
                const idx = w * 24 + b;
                if (idx < 66 && (val & (1 << b))) {
                    arr.push(idx);
                }
            }
        }
        return JSON.stringify(arr);
    }

    function readCookieObj() {
        try {
            const rawCookie = (global.document && global.document.cookie) || '';
            if (!rawCookie) return null;
            const parts = rawCookie.split(';');
            const prefix = COOKIE_NAME + '=';
            for (let i = 0; i < parts.length; i++) {
                const part = parts[i].trim();
                if (part.indexOf(prefix) === 0) {
                    const encoded = part.slice(prefix.length);
                    if (!encoded) return null;
                    const parsed = JSON.parse(decodeURIComponent(encoded));
                    return parsed && typeof parsed === 'object' ? parsed : null;
                }
            }
        } catch (e) {}
        return null;
    }

    function writeCookieObj(obj) {
        try {
            if (!global.document) return;
            const buildPair = (payload) => COOKIE_NAME + '=' + encodeURIComponent(JSON.stringify(payload));
            const clone = Object.assign({}, obj);
            let pair = buildPair(clone);

            if (pair.length > 3600 && clone.sq && clone.sq.length > 120) {
                clone.sq = clone.sq.slice(0, 120);
                pair = buildPair(clone);
            }
            if (pair.length > 3600) {
                delete clone.pr;
                pair = buildPair(clone);
            }
            if (pair.length > 3600) {
                delete clone.sq;
                delete clone.sl;
                delete clone.se;
                delete clone.ss;
                delete clone.sc;
                pair = buildPair(clone);
            }
            if (pair.length > 3600) {
                delete clone.s;
                pair = buildPair(clone);
            }
            if (pair.length > 3950) return;

            const isHttps = global.location && global.location.protocol === 'https:';
            let inIframe = false;
            try {
                inIframe = global.self !== global.top;
            } catch (e) {
                inIframe = true;
            }
            const sameSite = (isHttps && inIframe)
                ? 'SameSite=None; Secure'
                : (isHttps ? 'SameSite=Lax; Secure' : 'SameSite=Lax');

            global.document.cookie = `${pair}; path=/; max-age=31536000; ${sameSite}`;
        } catch (e) {}
    }

    function cookieObjToSnapshot(c) {
        if (!c || typeof c !== 'object') return null;
        const ts = Number(c.ts) || 0;
        const data = {};
        if (typeof c.r === 'string' && c.r) data.lastBibleRef = c.r;
        if (typeof c.l === 'string' && c.l) data.lastBibleLang = c.l;
        if (c.s !== undefined && c.s !== null) data.lastBibleScroll = String(c.s);
        if (c.pm !== undefined) data.parallelMode = c.pm ? '1' : '0';
        if (c.sp !== undefined) data.syncParallel = c.sp ? '1' : '0';
        if (typeof c.pl === 'string' && c.pl) data.parallelLang = c.pl;
        if (typeof c.pr === 'string' && c.pr) data.parallelRef = c.pr;
        if (typeof c.sq === 'string') data.lastSearchQuery = c.sq;
        if (typeof c.sl === 'string' && c.sl) data.lastSearchLang = c.sl;
        if (c.se !== undefined) data.lastSearchExact = c.se ? '1' : '0';
        if (c.ss !== undefined && c.ss !== null) data.lastSearchScroll = String(c.ss);
        if (c.sc !== undefined && c.sc !== null) data.lastResultCount = String(c.sc);
        if (typeof c.sr === 'string') {
            const decodedRange = decodeRangeHex(c.sr);
            if (decodedRange !== null) data.searchRangeBooks = decodedRange;
        }
        if (typeof c.ui === 'string' && c.ui) data.uiLang = c.ui;
        if (c.fs !== undefined && c.fs !== null) data.readerFontSize = String(c.fs);
        if (typeof c.xl === 'string' && c.xl) data.selectedLang = c.xl;
        if (typeof c.bm === 'string' && c.bm) data.bibleBookmarkRef = c.bm;
        if (typeof c.bl === 'string' && c.bl) data.bibleBookmarkLang = c.bl;
        if (typeof c.nm === 'string' && c.nm) data.nightMode = c.nm;
        if (c.apn === '1' || c.apn === '2') data.activeParallelPane = c.apn === '2' ? 'pane2' : 'pane1';

        const keyTs = {};
        const dataKeys = Object.keys(data);
        for (let i = 0; i < dataKeys.length; i++) {
            keyTs[dataKeys[i]] = ts;
        }

        const deleted = {};
        if (typeof c.del === 'string' && c.del) {
            const codes = c.del.split(',');
            for (let i = 0; i < codes.length; i++) {
                const code = codes[i].trim();
                if (code === 'bm') {
                    if (!('bibleBookmarkRef' in data)) deleted.bibleBookmarkRef = ts;
                    if (!('bibleBookmarkLang' in data)) deleted.bibleBookmarkLang = ts;
                } else if (code === 'sq') {
                    for (let j = 0; j < SEARCH_GROUP_KEYS.length; j++) {
                        const sk = SEARCH_GROUP_KEYS[j];
                        if (!(sk in data)) deleted[sk] = ts;
                    }
                } else if (code === 'ap') {
                    deleted.activeReadingPlan = ts;
                } else if (code === 'pr') {
                    if (!('parallelRef' in data)) deleted.parallelRef = ts;
                }
            }
        }

        return {
            version: 2,
            source: 'cookie',
            ts,
            data,
            keyTs,
            deleted
        };
    }

    function buildCookieObjFromState(state) {
        const d = (state && state.data) || {};
        const delMap = (state && state.deleted) || {};
        const obj = { ts: (state && state.ts) || Date.now() };

        if (d.lastBibleRef) obj.r = d.lastBibleRef;
        if (d.lastBibleLang) obj.l = d.lastBibleLang;
        if (d.lastBibleScroll !== undefined) obj.s = d.lastBibleScroll;
        if (d.parallelMode !== undefined) obj.pm = d.parallelMode === '1' ? 1 : 0;
        if (d.syncParallel !== undefined) obj.sp = d.syncParallel !== '0' ? 1 : 0;
        if (d.parallelLang) obj.pl = d.parallelLang;
        if (d.parallelRef) obj.pr = d.parallelRef;
        if (d.lastSearchQuery !== undefined) obj.sq = d.lastSearchQuery;
        if (d.lastSearchLang) obj.sl = d.lastSearchLang;
        if (d.lastSearchExact !== undefined) obj.se = d.lastSearchExact === '1' ? 1 : 0;
        if (d.lastSearchScroll !== undefined) obj.ss = d.lastSearchScroll;
        if (d.lastResultCount !== undefined) obj.sc = d.lastResultCount;
        const sr = encodeRangeHex(d.searchRangeBooks);
        if (sr) obj.sr = sr;
        if (d.uiLang) obj.ui = d.uiLang;
        if (d.readerFontSize) obj.fs = d.readerFontSize;
        if (d.selectedLang) obj.xl = d.selectedLang;
        if (d.bibleBookmarkRef) obj.bm = d.bibleBookmarkRef;
        if (d.bibleBookmarkLang) obj.bl = d.bibleBookmarkLang;
        if (d.nightMode) obj.nm = d.nightMode;
        if (d.activeParallelPane === 'pane1' || d.activeParallelPane === 'pane2') {
            obj.apn = d.activeParallelPane === 'pane2' ? '2' : '1';
        }

        const delCodes = [];
        if (delMap.bibleBookmarkRef && !d.bibleBookmarkRef) delCodes.push('bm');
        if (delMap.lastSearchQuery && !d.lastSearchQuery) delCodes.push('sq');
        if (delMap.activeReadingPlan && !d.activeReadingPlan) delCodes.push('ap');
        if (delMap.parallelRef && !d.parallelRef) delCodes.push('pr');
        if (delCodes.length > 0) {
            obj.del = delCodes.join(',');
        }
        return obj;
    }

    function readLocalMeta() {
        const legacyTs = Number(safeLSGet(UPDATED_AT_KEY)) || 0;
        try {
            const raw = safeLSGet(META_KEY);
            if (raw) {
                const parsed = JSON.parse(raw);
                if (parsed && typeof parsed === 'object') {
                    return {
                        ts: Number(parsed.ts) || legacyTs,
                        keyTs: parsed.keyTs && typeof parsed.keyTs === 'object' ? Object.assign({}, parsed.keyTs) : {},
                        deleted: parsed.deleted && typeof parsed.deleted === 'object' ? Object.assign({}, parsed.deleted) : {},
                        hasExplicitMeta: true
                    };
                }
            }
        } catch (e) {}
        return {
            ts: legacyTs,
            keyTs: {},
            deleted: {},
            hasExplicitMeta: false
        };
    }

    function writeLocalMeta(state) {
        try {
            const payload = {
                ts: state.ts || 0,
                keyTs: state.keyTs || {},
                deleted: state.deleted || {}
            };
            safeLSSet(META_KEY, JSON.stringify(payload));
            if (payload.ts > 0) {
                safeLSSet(UPDATED_AT_KEY, String(payload.ts));
            }
        } catch (e) {}
    }

    function initStateFromLocalStorage() {
        const meta = readLocalMeta();
        const data = {};
        const keyTs = Object.assign({}, meta.keyTs);
        const deleted = Object.assign({}, meta.deleted);

        for (let i = 0; i < ALL_KEYS.length; i++) {
            const k = ALL_KEYS[i];
            const val = safeLSGet(k);
            if (val !== null) {
                data[k] = val;
                if (keyTs[k] === undefined) {
                    keyTs[k] = meta.ts || 0;
                }
                delete deleted[k];
            } else {
                delete keyTs[k];
            }
        }

        // Очищаємо застарілі записи видалення для невідомих ключів
        Object.keys(deleted).forEach((k) => {
            if (ALL_KEYS.indexOf(k) === -1) delete deleted[k];
        });

        return {
            version: STORE_VERSION,
            ts: meta.ts || 0,
            data,
            keyTs,
            deleted
        };
    }

    let lastSyncedState = initStateFromLocalStorage();
    let lastCookieSnapshot = null;
    const preHydrateDirtyKeys = new Set();
    const preHydrateDeletedKeys = new Set();
    let pendingPostHydratePersist = false;
    let hydrationDone = false;
    let hydratePromise = null;

    // 1. Синхронне відновлення з cookie ще до ініціалізації скриптів сторінки.
    // Cookie відновлює лише SMALL_KEYS та явно зафіксовані видалення (c.del),
    // не затираючи великі ключі (плани читання, результати пошуку), які в cookie не зберігаються.
    function syncRestoreToLocalStorage() {
        const cookieRaw = readCookieObj();
        const cookieSnap = cookieObjToSnapshot(cookieRaw);
        lastCookieSnapshot = cookieSnap;
        if (!cookieSnap) return [];

        const changed = [];
        const cookieKeys = Object.keys(cookieSnap.data);
        for (let i = 0; i < cookieKeys.length; i++) {
            const k = cookieKeys[i];
            const val = cookieSnap.data[k];
            if (val === undefined || val === null) continue;
            const localVal = lastSyncedState.data[k];
            const localKeyTs = Number(lastSyncedState.keyTs[k]) || 0;
            const localDelTs = Number(lastSyncedState.deleted[k]) || 0;
            const cookieTs = cookieSnap.ts;

            const shouldApply =
                (localVal === undefined && localDelTs === 0) ||
                (cookieTs > Math.max(localKeyTs, localDelTs));

            if (shouldApply) {
                if (safeLSGet(k) !== String(val)) {
                    safeLSSet(k, String(val));
                    changed.push(k);
                }
                lastSyncedState.data[k] = String(val);
                lastSyncedState.keyTs[k] = cookieTs;
                delete lastSyncedState.deleted[k];
            }
        }

        const delKeys = Object.keys(cookieSnap.deleted);
        for (let i = 0; i < delKeys.length; i++) {
            const k = delKeys[i];
            const cookieDelTs = Number(cookieSnap.deleted[k]) || 0;
            const localKeyTs = Number(lastSyncedState.keyTs[k]) || 0;
            const localDelTs = Number(lastSyncedState.deleted[k]) || 0;

            if (cookieDelTs > Math.max(localKeyTs, localDelTs)) {
                if (safeLSGet(k) !== null) {
                    safeLSSet(k, null);
                    changed.push(k);
                }
                delete lastSyncedState.data[k];
                delete lastSyncedState.keyTs[k];
                lastSyncedState.deleted[k] = cookieDelTs;
            }
        }

        if (cookieSnap.ts > (lastSyncedState.ts || 0)) {
            lastSyncedState.ts = cookieSnap.ts;
        }
        if (changed.length > 0) {
            writeLocalMeta(lastSyncedState);
        }
        return changed;
    }

    syncRestoreToLocalStorage();

    // 2. IndexedDB (кешуємо відкрите з'єднання, щоб під час pagehide транзакція могла стартувати синхронно)
    let idbOpenPromise = null;
    let cachedIdbDb = null;

    function openIDB() {
        if (cachedIdbDb) return Promise.resolve(cachedIdbDb);
        if (idbOpenPromise) return idbOpenPromise;
        idbOpenPromise = new Promise((resolve, reject) => {
            if (!global.indexedDB) {
                reject(new Error('No IndexedDB'));
                return;
            }
            const req = global.indexedDB.open(IDB_NAME, IDB_VERSION);
            req.onupgradeneeded = () => {
                const db = req.result;
                if (!db.objectStoreNames.contains(IDB_STORE)) {
                    db.createObjectStore(IDB_STORE);
                }
            };
            req.onsuccess = () => {
                const db = req.result;
                cachedIdbDb = db;
                db.onversionchange = () => {
                    try { db.close(); } catch (e) {}
                    cachedIdbDb = null;
                    idbOpenPromise = null;
                };
                db.onclose = () => {
                    cachedIdbDb = null;
                    idbOpenPromise = null;
                };
                resolve(db);
            };
            req.onerror = () => {
                cachedIdbDb = null;
                idbOpenPromise = null;
                reject(req.error || new Error('IDB open error'));
            };
        });
        return idbOpenPromise;
    }

    async function readFromIDB() {
        try {
            const db = await openIDB();
            return await new Promise((resolve) => {
                const tx = db.transaction(IDB_STORE, 'readonly');
                const store = tx.objectStore(IDB_STORE);
                const req = store.get(IDB_KEY);
                req.onsuccess = () => {
                    const res = req.result;
                    resolve(res && typeof res === 'object' && res.data ? res : null);
                };
                req.onerror = () => resolve(null);
            });
        } catch (e) {
            cachedIdbDb = null;
            idbOpenPromise = null;
            return null;
        }
    }

    function writeToIDBSyncOrAsync(snapshot) {
        if (cachedIdbDb) {
            try {
                return new Promise((resolve) => {
                    const tx = cachedIdbDb.transaction(IDB_STORE, 'readwrite');
                    const store = tx.objectStore(IDB_STORE);
                    store.put(snapshot, IDB_KEY);
                    tx.oncomplete = () => resolve();
                    tx.onerror = () => resolve();
                    tx.onabort = () => resolve();
                });
            } catch (e) {
                cachedIdbDb = null;
                idbOpenPromise = null;
            }
        }
        return openIDB()
            .then((db) => new Promise((resolve) => {
                const tx = db.transaction(IDB_STORE, 'readwrite');
                const store = tx.objectStore(IDB_STORE);
                store.put(snapshot, IDB_KEY);
                tx.oncomplete = () => resolve();
                tx.onerror = () => resolve();
                tx.onabort = () => resolve();
            }))
            .catch(() => {});
    }

    // 3. Cache Storage (окремий кеш, який sw.js не видаляє при оновленні версії)
    async function readFromCacheStorage() {
        try {
            if (!('caches' in global)) return null;
            const cache = await global.caches.open(CACHE_BUCKET);
            const res = await cache.match(CACHE_STATE_URL);
            if (!res) return null;
            const parsed = await res.json();
            return parsed && typeof parsed === 'object' && parsed.data ? parsed : null;
        } catch (e) {
            return null;
        }
    }

    function writeToCacheStorage(snapshot) {
        try {
            if (!('caches' in global)) return Promise.resolve();
            const payload = JSON.stringify(snapshot);
            return global.caches.open(CACHE_BUCKET)
                .then((cache) => {
                    const response = new Response(payload, {
                        headers: { 'Content-Type': 'application/json; charset=utf-8' }
                    });
                    return cache.put(CACHE_STATE_URL, response);
                })
                .catch(() => {});
        } catch (e) {
            return Promise.resolve();
        }
    }

    // 4. Origin Private File System (додатковий резервний рівень у Chromium / Safari)
    async function readFromOPFS() {
        try {
            if (!global.navigator || !global.navigator.storage || typeof global.navigator.storage.getDirectory !== 'function') {
                return null;
            }
            const root = await global.navigator.storage.getDirectory();
            const handle = await root.getFileHandle(OPFS_FILE);
            const file = await handle.getFile();
            const text = await file.text();
            if (!text) return null;
            const parsed = JSON.parse(text);
            return parsed && typeof parsed === 'object' && parsed.data ? parsed : null;
        } catch (e) {
            return null;
        }
    }

    async function writeToOPFS(snapshot) {
        try {
            if (!global.navigator || !global.navigator.storage || typeof global.navigator.storage.getDirectory !== 'function') {
                return;
            }
            const root = await global.navigator.storage.getDirectory();
            const handle = await root.getFileHandle(OPFS_FILE, { create: true });
            if (typeof handle.createWritable !== 'function') return;
            const writable = await handle.createWritable();
            await writable.write(JSON.stringify(snapshot));
            await writable.close();
        } catch (e) {}
    }

    // 5. Запит Persistent Storage у ChromeOS / Chromium / Android
    let persistRequested = false;
    async function requestPersistentStorage() {
        if (persistRequested) return;
        persistRequested = true;
        try {
            if (global.navigator && global.navigator.storage && global.navigator.storage.persisted) {
                const already = await global.navigator.storage.persisted();
                if (!already && global.navigator.storage.persist) {
                    await global.navigator.storage.persist();
                }
            }
        } catch (e) {}
    }
    requestPersistentStorage();
    const retryPersistOnGesture = () => {
        persistRequested = false;
        requestPersistentStorage();
    };
    global.addEventListener('pointerdown', retryPersistOnGesture, { once: true, passive: true });
    global.addEventListener('keydown', retryPersistOnGesture, { once: true, passive: true });

    function cloneSnapshotForPersist(state) {
        return {
            version: STORE_VERSION,
            ts: state.ts || Date.now(),
            data: Object.assign({}, state.data),
            keyTs: Object.assign({}, state.keyTs),
            deleted: Object.assign({}, state.deleted)
        };
    }

    function normalizeRemoteSnapshot(raw) {
        if (!raw || typeof raw !== 'object' || !raw.data || typeof raw.data !== 'object') return null;
        const ts = Number(raw.ts) || 0;
        const data = {};
        const rawKeys = Object.keys(raw.data);
        for (let i = 0; i < rawKeys.length; i++) {
            const k = rawKeys[i];
            if (ALL_KEYS.indexOf(k) !== -1 && raw.data[k] !== null && raw.data[k] !== undefined) {
                data[k] = String(raw.data[k]);
            }
        }

        if (Number(raw.version) >= 2 && raw.keyTs && typeof raw.keyTs === 'object') {
            const keyTs = {};
            const deleted = {};
            Object.keys(data).forEach((k) => {
                keyTs[k] = Number(raw.keyTs[k]) || ts;
            });
            if (raw.deleted && typeof raw.deleted === 'object') {
                Object.keys(raw.deleted).forEach((k) => {
                    if (ALL_KEYS.indexOf(k) !== -1 && !(k in data)) {
                        const dTs = Number(raw.deleted[k]) || 0;
                        if (dTs > 0) deleted[k] = dTs;
                    }
                });
            }
            return { version: Number(raw.version), ts, data, keyTs, deleted };
        }

        // Сумісність зі знімками v1 (без keyTs / deleted)
        const keyTs = {};
        Object.keys(data).forEach((k) => {
            keyTs[k] = ts;
        });
        const deleted = {};
        const looksComplete = Boolean(data.lastBibleRef || data.lastSearchQuery || data.uiLang || data.nightMode);
        if (looksComplete && ts > 0) {
            LEGACY_DELETABLE_KEYS.forEach((dk) => {
                if (!(dk in data)) {
                    deleted[dk] = ts;
                }
            });
        }
        return { version: 1, ts, data, keyTs, deleted };
    }

    let asyncWriteTimer = null;
    let pendingAsyncDirty = false;
    let asyncWriteQueue = Promise.resolve();

    function enqueueAsyncWrite(snapshot) {
        pendingAsyncDirty = false;
        asyncWriteQueue = asyncWriteQueue
            .then(() => Promise.all([
                writeToIDBSyncOrAsync(snapshot),
                writeToCacheStorage(snapshot),
                writeToOPFS(snapshot)
            ]))
            .catch(() => {});
        return asyncWriteQueue;
    }

    let suppressCloudNotify = false;
    const pendingCloudChanges = [];

    function captureLocalChanges() {
        const prevTs = lastSyncedState.ts || 0;
        const stamp = Math.max(Date.now(), prevTs + 1);
        let anyChange = false;
        const changedKeys = [];

        for (let i = 0; i < ALL_KEYS.length; i++) {
            const k = ALL_KEYS[i];
            const curVal = safeLSGet(k);
            const prevVal = (k in lastSyncedState.data) ? lastSyncedState.data[k] : null;

            if (curVal !== prevVal) {
                anyChange = true;
                changedKeys.push(k);
                if (curVal === null) {
                    delete lastSyncedState.data[k];
                    delete lastSyncedState.keyTs[k];
                    lastSyncedState.deleted[k] = stamp;
                    if (!hydrationDone) {
                        preHydrateDeletedKeys.add(k);
                        preHydrateDirtyKeys.delete(k);
                    }
                } else {
                    lastSyncedState.data[k] = curVal;
                    lastSyncedState.keyTs[k] = stamp;
                    delete lastSyncedState.deleted[k];
                    if (!hydrationDone) {
                        preHydrateDirtyKeys.add(k);
                        preHydrateDeletedKeys.delete(k);
                    }
                }
            }
        }

        if (anyChange) {
            lastSyncedState.ts = stamp;
            writeLocalMeta(lastSyncedState);
            writeCookieObj(buildCookieObjFromState(lastSyncedState));
            if (!suppressCloudNotify) {
                if (global.BibleCloudSync && typeof global.BibleCloudSync.notifyLocalChanges === 'function') {
                    try {
                        global.BibleCloudSync.notifyLocalChanges(changedKeys, stamp);
                    } catch (e) {}
                } else {
                    pendingCloudChanges.push({ keys: changedKeys.slice(), ts: stamp });
                }
            }
        }
        return anyChange;
    }

    function consumePendingCloudChanges() {
        if (pendingCloudChanges.length === 0) return [];
        const out = pendingCloudChanges.slice();
        pendingCloudChanges.length = 0;
        return out;
    }

    function applyExternalChanges(updatesMap, stampMs) {
        if (!updatesMap || typeof updatesMap !== 'object') return [];
        const keys = Object.keys(updatesMap);
        if (keys.length === 0) return [];
        const prevTs = lastSyncedState.ts || 0;
        const remoteStamp = Math.max(1, Number(stampMs) || Date.now());
        const snapshotStamp = Math.max(remoteStamp, prevTs + 1);
        const changedKeys = [];

        suppressCloudNotify = true;
        try {
            for (let i = 0; i < keys.length; i++) {
                const k = keys[i];
                if (ALL_KEYS.indexOf(k) === -1) continue;
                const nextRaw = updatesMap[k];
                const nextVal = (nextRaw === null || nextRaw === undefined) ? null : String(nextRaw);
                const curVal = safeLSGet(k);
                if (curVal !== nextVal) {
                    safeLSSet(k, nextVal);
                    changedKeys.push(k);
                }
                if (nextVal === null) {
                    delete lastSyncedState.data[k];
                    delete lastSyncedState.keyTs[k];
                    lastSyncedState.deleted[k] = Math.max(remoteStamp, Number(lastSyncedState.deleted[k]) || 0);
                } else {
                    lastSyncedState.data[k] = nextVal;
                    lastSyncedState.keyTs[k] = Math.max(remoteStamp, Number(lastSyncedState.keyTs[k]) || 0);
                    delete lastSyncedState.deleted[k];
                }
            }
            if (changedKeys.length > 0) {
                lastSyncedState.ts = snapshotStamp;
                writeLocalMeta(lastSyncedState);
                writeCookieObj(buildCookieObjFromState(lastSyncedState));
                if (hydrationDone) {
                    enqueueAsyncWrite(cloneSnapshotForPersist(lastSyncedState));
                }
            }
        } finally {
            suppressCloudNotify = false;
        }

        if (changedKeys.length > 0) {
            try {
                global.dispatchEvent(new CustomEvent('bible-cloud-sync-applied', { detail: { changedKeys } }));
            } catch (e) {}
        }
        return changedKeys;
    }

    function getKeyTsMap() {
        return Object.assign({}, lastSyncedState.keyTs);
    }

    function getDeletedMap() {
        return Object.assign({}, lastSyncedState.deleted);
    }

    function persistNow() {
        clearTimeout(asyncWriteTimer);
        asyncWriteTimer = null;
        const changed = captureLocalChanges();

        if (!hydrationDone) {
            if (changed) {
                pendingPostHydratePersist = true;
            }
            return hydrate().then(() => asyncWriteQueue);
        }

        if (!changed && !pendingAsyncDirty) {
            return asyncWriteQueue;
        }
        return enqueueAsyncWrite(cloneSnapshotForPersist(lastSyncedState));
    }

    function schedulePersist(delayMs) {
        const changed = captureLocalChanges();

        if (!hydrationDone) {
            if (changed) {
                pendingPostHydratePersist = true;
            }
            hydrate();
            return;
        }

        if (changed) {
            pendingAsyncDirty = true;
        }
        if (!pendingAsyncDirty) return;

        clearTimeout(asyncWriteTimer);
        asyncWriteTimer = setTimeout(() => {
            asyncWriteTimer = null;
            if (pendingAsyncDirty && hydrationDone) {
                enqueueAsyncWrite(cloneSnapshotForPersist(lastSyncedState));
            }
        }, typeof delayMs === 'number' ? delayMs : 150);
    }

    function flushPendingAsyncOnHide() {
        const changed = captureLocalChanges();
        if (!hydrationDone) {
            if (changed) {
                pendingPostHydratePersist = true;
            }
            return;
        }
        if (asyncWriteTimer) {
            clearTimeout(asyncWriteTimer);
            asyncWriteTimer = null;
        }
        if (changed || pendingAsyncDirty) {
            enqueueAsyncWrite(cloneSnapshotForPersist(lastSyncedState));
        }
    }

    function flushAndNavigate(url) {
        if (!url) return;
        let isSameOrigin = true;
        try {
            const baseHref = (global.location && global.location.href) ? global.location.href : undefined;
            const targetOrigin = new URL(url, baseHref).origin;
            if (global.location && global.location.origin) {
                isSameOrigin = targetOrigin === global.location.origin;
            }
        } catch (e) {}

        if (isSameOrigin && global.BibleCloudSync && typeof global.BibleCloudSync.markInternalNavigation === 'function') {
            try {
                global.BibleCloudSync.markInternalNavigation(4000);
            } catch (e) {}
        }

        const persistPromise = persistNow();
        const cloudFlushPromise = (!isSameOrigin && global.BibleCloudSync && typeof global.BibleCloudSync.flushNow === 'function')
            ? Promise.resolve(global.BibleCloudSync.flushNow()).catch(() => {})
            : Promise.resolve();
        let navigated = false;
        const go = () => {
            if (navigated) return;
            navigated = true;
            global.location.href = url;
        };
        const waitMs = isSameOrigin ? 40 : 280;
        const timer = setTimeout(go, waitMs);
        Promise.all([
            Promise.resolve(persistPromise).catch(() => {}),
            cloudFlushPromise
        ]).then(() => {
            clearTimeout(timer);
            go();
        }, () => {
            clearTimeout(timer);
            go();
        });
    }

    global.addEventListener('pagehide', flushPendingAsyncOnHide);
    if (global.document) {
        global.document.addEventListener('freeze', flushPendingAsyncOnHide);
        global.document.addEventListener('visibilitychange', () => {
            if (global.document.visibilityState === 'hidden') {
                flushPendingAsyncOnHide();
            }
        });
    }

    function hydrate() {
        if (hydratePromise) return hydratePromise;
        hydratePromise = (async () => {
            const [rawIdb, rawCache, rawOpfs] = await Promise.all([
                readFromIDB(),
                readFromCacheStorage(),
                readFromOPFS()
            ]);

            const remoteCandidates = [rawIdb, rawCache, rawOpfs]
                .map(normalizeRemoteSnapshot)
                .filter(Boolean);

            // Додаємо any synchronous local changes that happened without calling persistNow before hydrate finished
            captureLocalChanges();

            if (remoteCandidates.length === 0) {
                hydrationDone = true;
                const hasAnyLocal = Object.keys(lastSyncedState.data).length > 0;
                if (hasAnyLocal) {
                    if (!lastSyncedState.ts) {
                        const fallbackTs = 1;
                        lastSyncedState.ts = fallbackTs;
                        Object.keys(lastSyncedState.data).forEach((k) => {
                            if (!lastSyncedState.keyTs[k]) lastSyncedState.keyTs[k] = fallbackTs;
                        });
                        writeLocalMeta(lastSyncedState);
                        writeCookieObj(buildCookieObjFromState(lastSyncedState));
                    }
                    await enqueueAsyncWrite(cloneSnapshotForPersist(lastSyncedState));
                }
                pendingPostHydratePersist = false;
                return { restored: false, changedKeys: [] };
            }

            const sources = [lastSyncedState].concat(remoteCandidates);
            if (lastCookieSnapshot) {
                sources.push(lastCookieSnapshot);
            }

            const mergedData = {};
            const mergedKeyTs = {};
            const mergedDeleted = {};
            const changedKeys = [];

            // Спочатку визначаємо переможця для lastSearchQuery, щоб не відновити HTML від іншого запиту
            let queryWinnerVal = (lastSyncedState.data.lastSearchQuery !== undefined) ? lastSyncedState.data.lastSearchQuery : null;
            let queryWinnerTs = Math.max(Number(lastSyncedState.keyTs.lastSearchQuery) || 0, Number(lastSyncedState.deleted.lastSearchQuery) || 0);
            let queryWinnerDeleted = Boolean(lastSyncedState.deleted.lastSearchQuery && !(lastSyncedState.data.lastSearchQuery !== undefined));

            for (let s = 1; s < sources.length; s++) {
                const src = sources[s];
                const vTs = ('lastSearchQuery' in src.data) ? (Number(src.keyTs.lastSearchQuery) || src.ts || 0) : -1;
                const dTs = (src.deleted && src.deleted.lastSearchQuery) ? Number(src.deleted.lastSearchQuery) : -1;
                const bestSrcTs = Math.max(vTs, dTs);
                if (bestSrcTs > queryWinnerTs) {
                    queryWinnerTs = bestSrcTs;
                    if (dTs > vTs) {
                        queryWinnerDeleted = true;
                        queryWinnerVal = null;
                    } else {
                        queryWinnerDeleted = false;
                        queryWinnerVal = src.data.lastSearchQuery;
                    }
                }
            }

            for (let i = 0; i < ALL_KEYS.length; i++) {
                const k = ALL_KEYS[i];
                let bestAction = 'none'; // 'value' | 'delete'
                let bestTs = -1;
                let bestVal = null;

                // Якщо користувач явно змінив/видалив ключ до завершення гідратації, локальна зміна має пріоритет
                const localVal = safeLSGet(k);
                const localHasVal = localVal !== null;
                const localValTs = localHasVal ? (Number(lastSyncedState.keyTs[k]) || lastSyncedState.ts || 0) : -1;
                const localDelTs = (!localHasVal && lastSyncedState.deleted[k]) ? Number(lastSyncedState.deleted[k]) : -1;

                if (preHydrateDirtyKeys.has(k) && localHasVal) {
                    bestAction = 'value';
                    bestTs = Math.max(localValTs, 1);
                    bestVal = localVal;
                } else if (preHydrateDeletedKeys.has(k)) {
                    bestAction = 'delete';
                    bestTs = Math.max(localDelTs, 1);
                } else {
                    if (localHasVal) {
                        bestAction = 'value';
                        bestTs = localValTs;
                        bestVal = localVal;
                    } else if (localDelTs > 0) {
                        bestAction = 'delete';
                        bestTs = localDelTs;
                    }

                    for (let s = 1; s < sources.length; s++) {
                        const src = sources[s];
                        const hasVal = (k in src.data) && src.data[k] !== undefined && src.data[k] !== null;
                        const vTs = hasVal ? (Number(src.keyTs[k]) || src.ts || 0) : -1;
                        const dTs = (src.deleted && src.deleted[k]) ? Number(src.deleted[k]) : -1;

                        // Не підтягуємо lastSearchResults від іншого запиту пошуку
                        if (k === 'lastSearchResults' && hasVal) {
                            if (queryWinnerDeleted) continue;
                            if (queryWinnerVal !== null && src.data.lastSearchQuery !== queryWinnerVal) continue;
                        }

                        if (vTs >= dTs && vTs > -1) {
                            // Віддаємо перевагу значенню при рівному timestamp, якщо локально значення відсутнє
                            if (vTs > bestTs || (vTs === bestTs && bestAction !== 'value')) {
                                bestAction = 'value';
                                bestTs = vTs;
                                bestVal = String(src.data[k]);
                            }
                        } else if (dTs > vTs && dTs > bestTs) {
                            bestAction = 'delete';
                            bestTs = dTs;
                            bestVal = null;
                        }
                    }
                }

                if (bestAction === 'value' && bestVal !== null) {
                    mergedData[k] = bestVal;
                    mergedKeyTs[k] = bestTs > 0 ? bestTs : Date.now();
                    if (localVal !== bestVal) {
                        safeLSSet(k, bestVal);
                        changedKeys.push(k);
                    }
                } else if (bestAction === 'delete') {
                    mergedDeleted[k] = bestTs > 0 ? bestTs : Date.now();
                    if (localHasVal) {
                        safeLSSet(k, null);
                        changedKeys.push(k);
                    }
                }
            }

            let maxMergedTs = lastSyncedState.ts || 0;
            Object.keys(mergedKeyTs).forEach((k) => {
                if (mergedKeyTs[k] > maxMergedTs) maxMergedTs = mergedKeyTs[k];
            });
            Object.keys(mergedDeleted).forEach((k) => {
                if (mergedDeleted[k] > maxMergedTs) maxMergedTs = mergedDeleted[k];
            });

            lastSyncedState = {
                version: STORE_VERSION,
                ts: maxMergedTs,
                data: mergedData,
                keyTs: mergedKeyTs,
                deleted: mergedDeleted
            };

            hydrationDone = true;

            const needsAsyncSync =
                pendingPostHydratePersist ||
                changedKeys.length > 0 ||
                !rawIdb ||
                !rawCache ||
                !rawOpfs ||
                Number(rawIdb.version || 0) < STORE_VERSION ||
                Number(rawCache.version || 0) < STORE_VERSION ||
                (Number(rawIdb.ts || 0) < maxMergedTs) ||
                (Number(rawCache.ts || 0) < maxMergedTs);

            pendingPostHydratePersist = false;
            preHydrateDirtyKeys.clear();
            preHydrateDeletedKeys.clear();

            if (Object.keys(mergedData).length > 0 || Object.keys(mergedDeleted).length > 0) {
                writeLocalMeta(lastSyncedState);
                writeCookieObj(buildCookieObjFromState(lastSyncedState));
                if (needsAsyncSync) {
                    await enqueueAsyncWrite(cloneSnapshotForPersist(lastSyncedState));
                }
            }

            return {
                restored: changedKeys.length > 0,
                changedKeys
            };
        })();
        return hydratePromise;
    }

    global.AppStateStore = {
        syncRestoreToLocalStorage,
        hydrate,
        isHydrated: () => hydrationDone,
        persistNow,
        schedulePersist,
        flushAndNavigate,
        applyExternalChanges,
        consumePendingCloudChanges,
        getKeyTsMap,
        getDeletedMap
    };

    // Менеджер теми (light | paper | dark | auto | system)
    const VALID_NIGHT_MODES = { light: true, paper: true, dark: true, auto: true, system: true };

    function normalizeNightMode(mode) {
        return VALID_NIGHT_MODES[mode] ? mode : 'light';
    }

    function isAutoNightHours() {
        const h = new Date().getHours();
        return h >= 20 || h < 7;
    }

    function isSystemDark() {
        try {
            return Boolean(global.matchMedia && global.matchMedia('(prefers-color-scheme: dark)').matches);
        } catch (e) {
            return false;
        }
    }

    function resolveTheme(mode) {
        const m = normalizeNightMode(mode);
        if (m === 'dark') return 'dark';
        if (m === 'paper') return 'paper';
        if (m === 'auto') return isAutoNightHours() ? 'dark' : 'light';
        if (m === 'system') return isSystemDark() ? 'dark' : 'light';
        return 'light';
    }

    function resolveIsDark(mode) {
        return resolveTheme(mode) === 'dark';
    }

    let lastAppliedThemeKey = '';
    function applyNightTheme() {
        const mode = normalizeNightMode(safeLSGet('nightMode'));
        const theme = resolveTheme(mode);
        const isDark = theme === 'dark';
        const isPaper = theme === 'paper';
        const themeKey = `${mode}:${theme}`;
        if (themeKey === lastAppliedThemeKey) {
            return { mode, isDark, theme };
        }
        lastAppliedThemeKey = themeKey;
        const root = global.document && global.document.documentElement;
        if (root) {
            root.classList.toggle('dark-theme', isDark);
            root.classList.toggle('paper-theme', isPaper);
            root.style.colorScheme = isDark ? 'dark' : 'light';
        }
        if (global.document) {
            const metaTheme = global.document.querySelector('meta[name="theme-color"]');
            if (metaTheme) {
                metaTheme.setAttribute('content', isDark ? '#1f242c' : (isPaper ? '#ececd6' : '#efefef'));
            }
            const metaApple = global.document.querySelector('meta[name="apple-mobile-web-app-status-bar-style"]');
            if (metaApple) {
                metaApple.setAttribute('content', isDark ? 'black' : 'default');
            }
        }
        try {
            global.dispatchEvent(new CustomEvent('bible-theme-change', { detail: { mode, isDark, theme } }));
        } catch (e) {}
        return { mode, isDark, theme };
    }

    let autoCheckTimer = null;
    function ensureThemeWatchers() {
        if (autoCheckTimer === null) {
            autoCheckTimer = global.setInterval(() => {
                if (normalizeNightMode(safeLSGet('nightMode')) === 'auto') {
                    applyNightTheme();
                }
            }, 60000);
        }
    }

    try {
        if (global.matchMedia) {
            const mq = global.matchMedia('(prefers-color-scheme: dark)');
            const onSystemChange = () => {
                if (normalizeNightMode(safeLSGet('nightMode')) === 'system') {
                    applyNightTheme();
                }
            };
            if (typeof mq.addEventListener === 'function') {
                mq.addEventListener('change', onSystemChange);
            } else if (typeof mq.addListener === 'function') {
                mq.addListener(onSystemChange);
            }
        }
    } catch (e) {}

    if (global.document) {
        global.document.addEventListener('visibilitychange', () => {
            if (global.document.visibilityState === 'visible') {
                applyNightTheme();
            }
        });
    }
    global.addEventListener('focus', applyNightTheme);

    applyNightTheme();
    ensureThemeWatchers();

    global.BibleTheme = {
        getMode: () => normalizeNightMode(safeLSGet('nightMode')),
        getTheme: () => resolveTheme(safeLSGet('nightMode')),
        isDark: () => resolveIsDark(safeLSGet('nightMode')),
        setMode: (nextMode) => {
            const normalized = normalizeNightMode(nextMode);
            safeLSSet('nightMode', normalized);
            persistNow();
            return applyNightTheme();
        },
        refresh: applyNightTheme
    };
})(window);
