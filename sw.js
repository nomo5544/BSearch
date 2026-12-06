const CACHE_NAME = 'bible-searcher-v1.0205'; // версія

const CORE_ASSETS = [
  './',
  'index.html',
  'reader.html',
  'reader.js',
  'script.js',
  'app.webmanifest.json',
  'icon192.png',
  'icon512.png',
  'bg.jpg'
];

const DATA_ASSETS = [
  'bibleTextUA.json',
  'bibleTextRU.json',
  'bibleTextEN.json',
  'bibleTextES.json',
  'bibleTextPL.json'
];

const MATCH_OPTIONS = { ignoreSearch: true, ignoreVary: true };

function isDataAsset(pathname) {
  return DATA_ASSETS.some((asset) => pathname.endsWith('/' + asset) || pathname === asset);
}

let dataCachingPromise = null;

function ensureDataAssetsCached() {
  if (dataCachingPromise) return dataCachingPromise;
  dataCachingPromise = (async () => {
    try {
      const cache = await caches.open(CACHE_NAME);
      for (const asset of DATA_ASSETS) {
        const found = await cache.match(asset, MATCH_OPTIONS);
        if (!found) {
          try {
            const response = await fetch(asset, { cache: 'no-cache' });
            if (response && response.ok) {
              await cache.put(asset, response);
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

// 1. Встановлення — кешуємо оболонку, щоб SW швидко встановився й одразу активувався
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

// 2. Активація (очищення старих версій, захоплення клієнтів і послідовне кешування всіх текстів у межах waitUntil)
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((cacheNames) =>
        Promise.all(
          cacheNames.map((cache) => {
            if (cache !== CACHE_NAME) {
              return caches.delete(cache);
            }
          })
        )
      )
      .then(() => self.clients.claim())
      .then(() => ensureDataAssetsCached())
  );
});

// 3. Стратегія кешування
self.addEventListener('fetch', (event) => {
  if (!event.request.url.startsWith('http') || event.request.method !== 'GET') {
    return;
  }

  const url = new URL(event.request.url);
  // Ніколи не перехоплюємо сам sw.js, щоб версія завжди перевірялась напряму
  if (url.pathname.endsWith('/sw.js')) {
    return;
  }

  const isCodeOrPage =
    event.request.mode === 'navigate' ||
    url.pathname.endsWith('.html') ||
    url.pathname.endsWith('.js');

  if (isCodeOrPage) {
    // Network-First із миттєвим fallback без мережі та таймаутом 3с для повільної мережі
    event.respondWith((async () => {
      const cache = await caches.open(CACHE_NAME);
      const cached = await cache.match(event.request, MATCH_OPTIONS);
      const fallback = cached || (event.request.mode === 'navigate' ? await cache.match('index.html', MATCH_OPTIONS) : null);

      if (fallback && self.navigator && self.navigator.onLine === false) {
        return fallback;
      }

      const cacheKey = (url.pathname.endsWith('.html') || url.pathname.endsWith('/'))
        ? (url.origin + url.pathname)
        : event.request;

      const networkPromise = fetch(event.request, { cache: 'no-cache' })
        .then((networkResponse) => {
          if (networkResponse && networkResponse.ok) {
            cache.put(cacheKey, networkResponse.clone());
            return networkResponse;
          }
          if (fallback) {
            throw new Error(`HTTP ${networkResponse ? networkResponse.status : 'error'}`);
          }
          return networkResponse;
        });

      if (!fallback) {
        return networkPromise;
      }

      let timerId;
      const timeoutPromise = new Promise((resolve) => {
        timerId = setTimeout(() => resolve(fallback), 3000);
      });

      const safeNetworkPromise = networkPromise.catch(() => fallback);
      const res = await Promise.race([safeNetworkPromise, timeoutPromise]);
      clearTimeout(timerId);
      return res || fallback;
    })());
    return;
  }

  // Cache-First для великих JSON-файлів перекладів (оновлюються при зміні CACHE_NAME)
  if (isDataAsset(url.pathname)) {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE_NAME);
      const cachedResponse = await cache.match(event.request, MATCH_OPTIONS);
      if (cachedResponse) return cachedResponse;

      const networkResponse = await fetch(event.request);
      if (networkResponse && networkResponse.ok) {
        cache.put(url.origin + url.pathname, networkResponse.clone());
      }
      return networkResponse;
    })());
    return;
  }

  // Stale-While-Revalidate для легких статичних ресурсів (іконки, фон, маніфест)
  event.respondWith(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.match(event.request, MATCH_OPTIONS).then((cachedResponse) => {
        const fetchPromise = fetch(event.request).then((networkResponse) => {
          if (networkResponse && networkResponse.ok) {
            cache.put(url.origin + url.pathname, networkResponse.clone());
          }
          return networkResponse;
        }).catch(() => cachedResponse);

        return cachedResponse || fetchPromise;
      });
    })
  );
});

// 4. Події повідомлень (отримання версії та докешування текстів у фоні)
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
