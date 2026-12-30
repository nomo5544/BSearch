const CACHE_NAME = 'biblers-v2.30.17';
const DATA_CACHE_NAME = 'biblers-data-v1';
const STATE_CACHE_NAME = 'bible-searcher-user-state';

const CORE_ASSETS = [
  './',
  'index.html',
  'shared.css',
  'shared.js',
  'reader.html',
  'reader.js',
  'search.html',
  'search.js',
  'state-store.js',
  'cloud-sync.js',
  'manifest.webmanifest',
  'icon192.png',
  'icon512.png'
];

const DATA_ASSETS = [
  'bibleTextUK.json',
  'bibleTextRU.json',
  'bibleTextEN.json',
  'bibleTextES.json',
  'bibleTextPL.json',
  'vendor/pdf-lib.min.js',
  'vendor/fontkit.umd.min.js',
  'fonts/DejaVuSans.ttf',
  'fonts/DejaVuSans-Bold.ttf'
];

const MATCH_OPTIONS = { ignoreSearch: true, ignoreVary: true };

function isDataAsset(pathname) {
  return DATA_ASSETS.some((asset) => pathname.endsWith('/' + asset) || pathname === asset);
}

function getAssetUrl(asset) {
  const base = (self.registration && self.registration.scope) || self.location.href;
  return new URL(asset, base).href;
}

async function migrateDataAssetsFromOldCaches() {
  try {
    const cacheNames = await caches.keys();
    const oldCacheNames = cacheNames.filter(
      (name) => name !== CACHE_NAME && name !== DATA_CACHE_NAME && name !== STATE_CACHE_NAME
    );
    if (oldCacheNames.length === 0) return;

    const dataCache = await caches.open(DATA_CACHE_NAME);
    for (const asset of DATA_ASSETS) {
      const assetUrl = getAssetUrl(asset);
      const alreadyInDataCache = await dataCache.match(assetUrl, MATCH_OPTIONS);
      if (alreadyInDataCache) continue;

      for (const oldName of oldCacheNames) {
        try {
          const oldCache = await caches.open(oldName);
          const found = await oldCache.match(assetUrl, MATCH_OPTIONS);
          if (found) {
            await dataCache.put(assetUrl, found.clone());
            break;
          }
        } catch (e) {}
      }
    }
  } catch (e) {}
}

let dataCachingPromise = null;

function ensureDataAssetsCached() {
  if (dataCachingPromise) return dataCachingPromise;
  dataCachingPromise = (async () => {
    try {
      const cache = await caches.open(DATA_CACHE_NAME);
      for (const asset of DATA_ASSETS) {
        const assetUrl = getAssetUrl(asset);
        const found = await cache.match(assetUrl, MATCH_OPTIONS);
        if (!found) {
          try {
            const response = await fetch(assetUrl, { cache: 'no-cache' });
            if (response && response.ok) {
              await cache.put(assetUrl, response);
            }
          } catch (e) {}
        }
      }
    } catch (e) {}
  })().finally(() => {
    dataCachingPromise = null;
  });
  return dataCachingPromise;
}

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) =>
        Promise.all(
          CORE_ASSETS.map((asset) =>
            fetch(asset, { cache: 'no-cache' }).then((res) => {
              if (!res || !res.ok) throw new Error(`Failed to cache ${asset}`);
              return cache.put(asset, res);
            })
          )
        )
      )
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    migrateDataAssetsFromOldCaches()
      .then(() => caches.keys())
      .then((cacheNames) =>
        Promise.all(
          cacheNames.map((cache) => {
            if (cache !== CACHE_NAME && cache !== DATA_CACHE_NAME && cache !== STATE_CACHE_NAME) {
              return caches.delete(cache);
            }
          })
        )
      )
      .then(() => self.clients.claim())
      .then(() => ensureDataAssetsCached())
  );
});

self.addEventListener('fetch', (event) => {
  if (!event.request.url.startsWith('http') || event.request.method !== 'GET') {
    return;
  }

  const url = new URL(event.request.url);
  if (
    url.origin !== self.location.origin ||
    url.pathname.endsWith('/sw.js') ||
    url.pathname.startsWith('/api/') ||
    url.pathname.startsWith('/_aistudio-') ||
    url.pathname.startsWith('/__')
  ) {
    return;
  }

  const isCodeOrPage =
    event.request.mode === 'navigate' ||
    url.pathname.endsWith('.html') ||
    url.pathname.endsWith('.css') ||
    url.pathname.endsWith('.js');

  if (isCodeOrPage && !isDataAsset(url.pathname)) {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE_NAME);
      const cached = await cache.match(event.request, MATCH_OPTIONS);
      const fallback = cached || (event.request.mode === 'navigate' ? await cache.match('reader.html', MATCH_OPTIONS) : null);

      const cacheKey = (url.pathname.endsWith('.html') || url.pathname.endsWith('/'))
        ? (url.origin + url.pathname)
        : event.request;

      const revalidate = () => {
        if (self.navigator && self.navigator.onLine === false) {
          return Promise.resolve(null);
        }
        return fetch(event.request, { cache: 'no-cache' })
          .then((networkResponse) => {
            if (networkResponse && networkResponse.ok) {
              cache.put(cacheKey, networkResponse.clone());
              return networkResponse;
            }
            return null;
          })
          .catch(() => null);
      };

      if (fallback) {
        event.waitUntil(revalidate());
        return fallback;
      }

      const netRes = await revalidate();
      if (netRes) return netRes;
      return new Response('', { status: 503, statusText: 'Offline' });
    })());
    return;
  }

  if (isDataAsset(url.pathname)) {
    event.respondWith((async () => {
      const dataCache = await caches.open(DATA_CACHE_NAME);
      const cachedResponse = await dataCache.match(event.request, MATCH_OPTIONS);
      if (cachedResponse) return cachedResponse;

      const legacyMatch = await caches.match(event.request, MATCH_OPTIONS);
      if (legacyMatch) {
        dataCache.put(url.origin + url.pathname, legacyMatch.clone()).catch(() => {});
        return legacyMatch;
      }

      try {
        const networkResponse = await fetch(event.request);
        if (networkResponse && networkResponse.ok) {
          dataCache.put(url.origin + url.pathname, networkResponse.clone());
          return networkResponse;
        }
      } catch (e) {}

      if (url.pathname.endsWith('.json')) {
        return new Response('{}', { status: 200, headers: { 'Content-Type': 'application/json' } });
      }
      return new Response('', { status: 503, statusText: 'Offline' });
    })());
    return;
  }

  event.respondWith(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.match(event.request, MATCH_OPTIONS).then((cachedResponse) => {
        const fetchPromise = fetch(event.request).then((networkResponse) => {
          if (networkResponse && networkResponse.ok) {
            cache.put(url.origin + url.pathname, networkResponse.clone());
          }
          return networkResponse;
        }).catch(() => cachedResponse || new Response('', { status: 503, statusText: 'Offline' }));

        return cachedResponse || fetchPromise;
      });
    })
  );
});

self.addEventListener('message', (event) => {
  if (!event.data) return;
  if (event.data.action === 'getVersion' && event.source) {
    event.source.postMessage({
      version: CACHE_NAME
    });
  } else if (event.data.action === 'ensureOfflineCache') {
    event.waitUntil(ensureDataAssetsCached());
  }
});
