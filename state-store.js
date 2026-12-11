// Багаторівневе тривале збереження стану застосунку (localStorage + Cookie + IndexedDB + CacheStorage + Persistent Storage)
(function (global) {
    'use strict';

    const COOKIE_NAME = 'bs_state';
    const IDB_NAME = 'bible-searcher-state';
    const IDB_VERSION = 1;
    const IDB_STORE = 'kv';
    const IDB_KEY = 'app_state';
    const CACHE_BUCKET = 'bible-searcher-user-state';
    const CACHE_STATE_URL = '/__bible_searcher_state.json';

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
        'nightMode'
    ];

    const ALL_KEYS = SMALL_KEYS.concat([
        'lastSearchResults',
        'clickedRefs',
        'appVersionText',
        'bibleReadingPlans',
        'activeReadingPlan'
    ]);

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
            const rawCookie = document.cookie || '';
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
            const buildStr = (payload) => encodeURIComponent(JSON.stringify(payload));
            const clone = Object.assign({}, obj);
            let encoded = buildStr(clone);
            if (encoded.length > 3500 && clone.sq && clone.sq.length > 200) {
                clone.sq = clone.sq.slice(0, 200);
                encoded = buildStr(clone);
            }
            if (encoded.length > 3500) {
                delete clone.pr;
                encoded = buildStr(clone);
            }
            if (encoded.length > 3500) {
                delete clone.sq;
                encoded = buildStr(clone);
            }
            if (encoded.length > 3800) return;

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

            document.cookie = `${COOKIE_NAME}=${encoded}; path=/; max-age=31536000; ${sameSite}`;
        } catch (e) {}
    }

    function cookieObjToSnapshot(c) {
        if (!c || typeof c !== 'object') return null;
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
        return {
            ts: Number(c.ts) || 0,
            data
        };
    }

    function buildCookieObjFromLocal(ts) {
        const obj = { ts: ts || Date.now() };
        const r = safeLSGet('lastBibleRef');
        const l = safeLSGet('lastBibleLang');
        const s = safeLSGet('lastBibleScroll');
        const pm = safeLSGet('parallelMode');
        const sp = safeLSGet('syncParallel');
        const pl = safeLSGet('parallelLang');
        const pr = safeLSGet('parallelRef');
        const sq = safeLSGet('lastSearchQuery');
        const sl = safeLSGet('lastSearchLang');
        const se = safeLSGet('lastSearchExact');
        const ss = safeLSGet('lastSearchScroll');
        const sc = safeLSGet('lastResultCount');
        const sr = encodeRangeHex(safeLSGet('searchRangeBooks'));
        const ui = safeLSGet('uiLang');
        const fs = safeLSGet('readerFontSize');
        const xl = safeLSGet('selectedLang');
        const bm = safeLSGet('bibleBookmarkRef');
        const bl = safeLSGet('bibleBookmarkLang');
        const nm = safeLSGet('nightMode');

        if (r) obj.r = r;
        if (l) obj.l = l;
        if (s !== null) obj.s = s;
        if (pm !== null) obj.pm = pm === '1' ? 1 : 0;
        if (sp !== null) obj.sp = sp !== '0' ? 1 : 0;
        if (pl) obj.pl = pl;
        if (pr) obj.pr = pr;
        if (sq !== null) obj.sq = sq;
        if (sl) obj.sl = sl;
        if (se !== null) obj.se = se === '1' ? 1 : 0;
        if (ss !== null) obj.ss = ss;
        if (sc !== null) obj.sc = sc;
        if (sr) obj.sr = sr;
        if (ui) obj.ui = ui;
        if (fs) obj.fs = fs;
        if (xl) obj.xl = xl;
        if (bm) obj.bm = bm;
        if (bl) obj.bl = bl;
        if (nm) obj.nm = nm;
        return obj;
    }

    function buildFullSnapshotFromLocal(ts) {
        const data = {};
        for (let i = 0; i < ALL_KEYS.length; i++) {
            const k = ALL_KEYS[i];
            const v = safeLSGet(k);
            if (v !== null) {
                data[k] = v;
            }
        }
        return {
            ts: ts || Number(safeLSGet('bsStateUpdatedAt')) || Date.now(),
            data
        };
    }

    function applySnapshotToLocalStorage(snapshot, overwriteExisting) {
        if (!snapshot || !snapshot.data) return [];
        const changed = [];
        const data = snapshot.data;
        const keys = Object.keys(data);
        for (let i = 0; i < keys.length; i++) {
            const k = keys[i];
            const val = data[k];
            if (val === undefined || val === null) continue;
            const current = safeLSGet(k);
            if (overwriteExisting || current === null) {
                if (current !== String(val)) {
                    safeLSSet(k, String(val));
                    changed.push(k);
                }
            }
        }
        // Якщо запис новіший і в ньому пошук, закладку або план очищено, видаляємо старі значення
        if (overwriteExisting) {
            ['lastSearchResults', 'lastSearchQuery', 'lastResultCount', 'lastSearchLang', 'lastSearchExact', 'lastSearchScroll', 'bibleBookmarkRef', 'bibleBookmarkLang', 'activeReadingPlan'].forEach(sk => {
                if (!(sk in data) && safeLSGet(sk) !== null) {
                    safeLSSet(sk, null);
                    changed.push(sk);
                }
            });
        }
        if (snapshot.ts) {
            const curTs = Number(safeLSGet('bsStateUpdatedAt')) || 0;
            if (overwriteExisting || snapshot.ts > curTs) {
                safeLSSet('bsStateUpdatedAt', String(snapshot.ts));
            }
        }
        return changed;
    }

    // 1. Синхронне відновлення з cookie ще до ініціалізації скриптів сторінки
    function syncRestoreToLocalStorage() {
        const cookieRaw = readCookieObj();
        const cookieSnap = cookieObjToSnapshot(cookieRaw);
        if (!cookieSnap) return [];

        const localTs = Number(safeLSGet('bsStateUpdatedAt')) || 0;
        const hasLocalCore = Boolean(safeLSGet('lastBibleRef') || safeLSGet('lastSearchQuery'));

        if (cookieSnap.ts > localTs && (localTs > 0 || !hasLocalCore)) {
            return applySnapshotToLocalStorage(cookieSnap, true);
        }
        return applySnapshotToLocalStorage(cookieSnap, false);
    }

    syncRestoreToLocalStorage();

    // 2. IndexedDB (кешуємо відкрите з'єднання, щоб не відкривати/закривати БД на кожен клік)
    let idbOpenPromise = null;
    function openIDB() {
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
                db.onversionchange = () => {
                    try { db.close(); } catch (e) {}
                    idbOpenPromise = null;
                };
                db.onclose = () => {
                    idbOpenPromise = null;
                };
                resolve(db);
            };
            req.onerror = () => {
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
            idbOpenPromise = null;
            return null;
        }
    }

    async function writeToIDB(snapshot) {
        try {
            const db = await openIDB();
            await new Promise((resolve) => {
                const tx = db.transaction(IDB_STORE, 'readwrite');
                const store = tx.objectStore(IDB_STORE);
                store.put(snapshot, IDB_KEY);
                tx.oncomplete = () => resolve();
                tx.onerror = () => resolve();
            });
        } catch (e) {
            idbOpenPromise = null;
        }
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

    async function writeToCacheStorage(snapshot) {
        try {
            if (!('caches' in global)) return;
            const cache = await global.caches.open(CACHE_BUCKET);
            const response = new Response(JSON.stringify(snapshot), {
                headers: { 'Content-Type': 'application/json; charset=utf-8' }
            });
            await cache.put(CACHE_STATE_URL, response);
        } catch (e) {}
    }

    // 4. Запит Persistent Storage у ChromeOS / Chromium, щоб ОС не очищала дані після довгої паузи
    let persistRequested = false;
    async function requestPersistentStorage() {
        if (persistRequested) return;
        persistRequested = true;
        try {
            if (navigator.storage && navigator.storage.persisted) {
                const already = await navigator.storage.persisted();
                if (!already && navigator.storage.persist) {
                    await navigator.storage.persist();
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

    let asyncWriteTimer = null;
    let pendingAsyncTs = 0;
    let hydratePromise = null;
    let hydrationDone = false;

    function persistSyncLayers(ts) {
        const stamp = ts || Date.now();
        safeLSSet('bsStateUpdatedAt', String(stamp));
        writeCookieObj(buildCookieObjFromLocal(stamp));
        return stamp;
    }

    function persistAsyncLayers(ts) {
        pendingAsyncTs = 0;
        const snap = buildFullSnapshotFromLocal(ts);
        return Promise.all([
            writeToIDB(snap),
            writeToCacheStorage(snap)
        ]);
    }

    function flushPendingAsyncOnHide() {
        if (!asyncWriteTimer && !pendingAsyncTs) return;
        const ts = pendingAsyncTs || Date.now();
        clearTimeout(asyncWriteTimer);
        asyncWriteTimer = null;
        persistAsyncLayers(ts);
    }

    global.addEventListener('pagehide', flushPendingAsyncOnHide);
    document.addEventListener('freeze', flushPendingAsyncOnHide);
    document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'hidden') {
            flushPendingAsyncOnHide();
        }
    });

    function persistNow() {
        clearTimeout(asyncWriteTimer);
        asyncWriteTimer = null;
        const ts = persistSyncLayers(Date.now());
        pendingAsyncTs = ts;
        // Відкладаємо важку серіалізацію в IDB/CacheStorage за межі кліку, щоб не блокувати UI або перехід між сторінками
        return new Promise((resolve) => {
            asyncWriteTimer = setTimeout(() => {
                asyncWriteTimer = null;
                persistAsyncLayers(ts).then(resolve, resolve);
            }, 35);
        });
    }

    function schedulePersist(delayMs) {
        const ts = persistSyncLayers(Date.now());
        pendingAsyncTs = ts;
        clearTimeout(asyncWriteTimer);
        asyncWriteTimer = setTimeout(() => {
            asyncWriteTimer = null;
            persistAsyncLayers(ts);
        }, typeof delayMs === 'number' ? delayMs : 150);
    }

    function hydrate() {
        if (hydratePromise) return hydratePromise;
        hydratePromise = (async () => {
            const [idbSnap, cacheSnap] = await Promise.all([
                readFromIDB(),
                readFromCacheStorage()
            ]);

            const candidates = [idbSnap, cacheSnap].filter(Boolean);
            if (candidates.length === 0) {
                hydrationDone = true;
                if (safeLSGet('lastBibleRef') || safeLSGet('lastSearchQuery')) {
                    const existingTs = Number(safeLSGet('bsStateUpdatedAt')) || Date.now();
                    safeLSSet('bsStateUpdatedAt', String(existingTs));
                    writeCookieObj(buildCookieObjFromLocal(existingTs));
                    await persistAsyncLayers(existingTs);
                }
                return { restored: false, changedKeys: [] };
            }

            candidates.sort((a, b) => (Number(b.ts) || 0) - (Number(a.ts) || 0));
            const best = candidates[0];
            const bestTs = Number(best.ts) || 0;
            const localTs = Number(safeLSGet('bsStateUpdatedAt')) || 0;
            const hasLocalCore = Boolean(safeLSGet('lastBibleRef') || safeLSGet('lastSearchQuery'));

            let changedKeys = [];
            if (bestTs > localTs && (localTs > 0 || !hasLocalCore)) {
                changedKeys = applySnapshotToLocalStorage(best, true);
                writeCookieObj(buildCookieObjFromLocal(bestTs));
            } else {
                // Заповнюємо лише відсутні ключі (наприклад, large lastSearchResults / clickedRefs),
                // якщо вони належать тому ж запиту пошуку або ще відсутні в localStorage
                const filteredData = Object.assign({}, best.data);
                const localQuery = safeLSGet('lastSearchQuery');
                if (localQuery !== null && filteredData.lastSearchQuery !== localQuery) {
                    delete filteredData.lastSearchResults;
                    delete filteredData.lastSearchQuery;
                    delete filteredData.lastResultCount;
                    delete filteredData.lastSearchLang;
                    delete filteredData.lastSearchExact;
                    delete filteredData.lastSearchScroll;
                }
                changedKeys = applySnapshotToLocalStorage({ ts: bestTs, data: filteredData }, false);
                if (hasLocalCore && localTs >= bestTs) {
                    const syncTs = localTs || Date.now();
                    safeLSSet('bsStateUpdatedAt', String(syncTs));
                    writeCookieObj(buildCookieObjFromLocal(syncTs));
                    await persistAsyncLayers(syncTs);
                }
            }

            hydrationDone = true;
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
        schedulePersist
    };

    // Менеджер нічного режиму (light | dark | auto | system)
    const VALID_NIGHT_MODES = { light: true, dark: true, auto: true, system: true };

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

    function resolveIsDark(mode) {
        const m = normalizeNightMode(mode);
        if (m === 'dark') return true;
        if (m === 'auto') return isAutoNightHours();
        if (m === 'system') return isSystemDark();
        return false;
    }

    let lastAppliedThemeKey = '';
    function applyNightTheme() {
        const mode = normalizeNightMode(safeLSGet('nightMode'));
        const isDark = resolveIsDark(mode);
        const themeKey = `${mode}:${isDark ? '1' : '0'}`;
        if (themeKey === lastAppliedThemeKey) {
            return { mode, isDark };
        }
        lastAppliedThemeKey = themeKey;
        const root = document.documentElement;
        if (root) {
            root.classList.toggle('dark-theme', isDark);
            root.style.colorScheme = isDark ? 'dark' : 'light';
        }
        const metaTheme = document.querySelector('meta[name="theme-color"]');
        if (metaTheme) {
            metaTheme.setAttribute('content', isDark ? '#1a1d22' : '#696969');
        }
        const metaApple = document.querySelector('meta[name="apple-mobile-web-app-status-bar-style"]');
        if (metaApple) {
            metaApple.setAttribute('content', isDark ? 'black' : 'default');
        }
        try {
            global.dispatchEvent(new CustomEvent('bible-theme-change', { detail: { mode, isDark } }));
        } catch (e) {}
        return { mode, isDark };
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

    document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'visible') {
            applyNightTheme();
        }
    });
    global.addEventListener('focus', applyNightTheme);

    applyNightTheme();
    ensureThemeWatchers();

    global.BibleTheme = {
        getMode: () => normalizeNightMode(safeLSGet('nightMode')),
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
