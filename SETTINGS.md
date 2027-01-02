# Конфігурація та налаштування — BibleRS

Версія: **2.30.29** · Повний довідник серверних параметрів, маніфесту PWA, Service Worker, сховищ і ключів стану. Загальний огляд проєкту — у [README.md](./README.md), користувацькі сценарії — у [FEATURES.md](./FEATURES.md).

---

## Збереження стану (`state-store.js`)

Змінні середовища сервера наведені в `.env.example` (`GEMINI_API_KEY` для опційного ШІ-асистента, `PORT`). Користувацький стан дзеркалиться між шістьма сховищами браузера (`window.AppStateStore`):

1. **`localStorage`** — основне швидке читання та запис.
2. **Cookie (`bs_state`)** — компактна резервна копія лише для `SMALL_KEYS`.
3. **IndexedDB** — база `bible-searcher-state` (версія `1`, сховище `kv`, ключ `app_state`).
4. **CacheStorage** — окремий бакет `bible-searcher-user-state`, віртуальний запис `/__bible_searcher_state.json`.
5. **OPFS** — файл `bible_searcher_state.json` (де підтримується).
6. **Persistent Storage API** — запит на постійну квоту зберігання.

Менеджер теми (`window.BibleTheme`) синхронізує класи `dark-theme` та `paper-theme` на `<html>` у `reader.html` та `search.html`.

---

## Сервер (`server.js`)

| Параметр | Значення | Призначення |
| :--- | :--- | :--- |
| `PORT` (`process.env.PORT`) | `3000` | Порт HTTP-сервера Express. |
| `HOST` | `'0.0.0.0'` | Інтерфейс прослуховування. |
| `Cache-Control` (`.webmanifest`, `.html`, `.css`, `.js`) | `no-cache` | Перевірка актуальності коду, стилів та маніфесту при кожному зверненні. |
| `Cache-Control` (`.json`, `.jpg`, `.png`) | `public, max-age=86400` | Доба кешування текстів Біблії та графіки. |
| `Content-Type` (`.webmanifest`) | `application/manifest+json; charset=utf-8` | Коректний MIME-тип маніфесту. |
| `GEMINI_API_KEY` | Змінна оточення | Серверний ключ для маршруту `POST /api/assistant` (у браузер не передається). |

---

## PWA-маніфест (`manifest.webmanifest`)

| Поле | Значення |
| :--- | :--- |
| `id` | `"./"` (відносний ідентифікатор для ізоляції від інших PWA на тому самому домені) |
| `name` / `short_name` | `"Bible: Read & Search"` / `"BibleRS"` |
| `start_url` / `scope` | `"./reader.html"` / `"./"` |
| `display` | `"standalone"` |
| `background_color` / `theme_color` | `"#ffffff"` / `"#efefef"` |
| `icons` | `icon192.png`, `icon512.png` (`purpose: "any"`) |

---

## Service Worker (`sw.js`)

| Константа | Значення |
| :--- | :--- |
| `CACHE_NAME` | `'biblers-v2.30.28'` (при зміні видаляє лише старі кеші коду під час `activate`) |
| `DATA_CACHE_NAME` | `'biblers-data-v1'` (постійний кеш текстів Біблії, `vendor/*` і шрифтів; зберігається та переноситься між оновленнями коду) |
| `STATE_CACHE_NAME` | `'bible-searcher-user-state'` (зберігається при оновленнях) |
| `CORE_ASSETS` | `./`, `index.html`, `shared.css`, `shared.js`, `reader.html`, `reader.js`, `search.html`, `search.js`, `state-store.js`, `cloud-sync.js`, `manifest.webmanifest`, `icon192.png`, `icon512.png` |
| `DATA_ASSETS` | `bibleTextUK.json`, `bibleTextRU.json`, `bibleTextEN.json`, `bibleTextES.json`, `bibleTextPL.json`, `vendor/pdf-lib.min.js`, `vendor/fontkit.umd.min.js`, `fonts/DejaVuSans.ttf`, `fonts/DejaVuSans-Bold.ttf` |

Стратегії запитів:
- Сторонні origin (Firebase Auth/Firestore/CDN), `/sw.js` та `/api/*` не перехоплюються кешем.
- Навігація, `.html`, `.css`, `.js` (окрім `DATA_ASSETS`) — **stale-while-revalidate** у `CACHE_NAME`.
- `DATA_ASSETS` — **cache-first** у `DATA_CACHE_NAME` (міграція зі старих кешів при `activate`, фонове довантаження відсутніх файлів через `ensureOfflineCache`).

---

## Ключі локального стану

### Малі ключі (`SMALL_KEYS`, дублюються у cookie `bs_state`)
| Ключ | Допустимі значення / формат | Опис |
| :--- | :--- | :--- |
| `lastBibleRef` | Рядок (напр. `"Буття 1"`) | Поточний уривок основної панелі. |
| `lastBibleLang` / `selectedLang` | `ukr`, `ru`, `en`, `es`, `pl` | Мова основної панелі / вибрана мова пошуку. |
| `lastBibleScroll` | Число (`px`) | Позиція прокручування основної панелі. |
| `parallelMode` | `'1'` / `'0'` | Стан паралельного режиму. |
| `syncParallel` | `'1'` / `'0'` (типово `'1'`) | Синхронізація прокручування й переходів обох панелей. |
| `parallelLang` / `parallelRef` | Код мови / рядок | Мова й уривок другої панелі. |
| `activeParallelPane` | `'pane1'` / `'pane2'` | Активна панель у незалежному режимі. |
| `lastSearchQuery`, `lastSearchLang`, `lastSearchExact`, `lastSearchScroll`, `lastResultCount` | Рядок / код / `'1'`/`'0'` / число | Параметри й позиція останнього пошуку. |
| `searchRangeBooks` | JSON-масив індексів `0..65` | Фільтр книг (у cookie стискається через `encodeRangeHex` у 3×24-бітний hex або `'all'`). |
| `uiLang` | `ukr`, `ru`, `en`, `es`, `pl` (типово `'ukr'`) | Мова інтерфейсу. |
| `readerFontSize` | `14`..`40` (типово `22`) | Єдиний розмір шрифту читання та пошуку. |
| `nightMode` | `light`, `paper`, `dark`, `auto`, `system` (типово `'light'`) | Тема; `paper` вмикає теплу паперову тему, `auto` — темну тему з **20:00 до 07:00**. |
| `toolbarMode` | `detailed`, `simple` (типово `'simple'` на мобільному, `'detailed'` на десктопі/планшеті) | Вигляд панелі керування («Нижня» для `'simple'` або «Верхня» для `'detailed'`). |
| `navSelectVerse` | `'1'` / `'0'` (типово `'1'`) | Показувати крок вибору вірша після вибору розділу. |
| `navHighlightVerse` | `'1'` / `'0'` (типово `'1'`) | Підсвічувати вибраний вірш лише при переході через меню вибору книг (не впливає на переходи з пошуку). |
| `bibleBookmarkRef`, `bibleBookmarkLang` | Рядок / код мови | Застарілі ключі одиночної закладки. |

### Великі ключі (`LARGE_KEYS`, без cookie)
- `lastSearchResults` — HTML останніх результатів пошуку.
- `clickedRefs` — переглянуті посилання з пошуку.
- `appVersionText` — кешований рядок версії для «Про програму».
- `bibleReadingPlans` — власні та імпортовані плани читання.
- `activeReadingPlan` — об’єкт активного плану (`planId`, `startDate`, `bannerVisible`, `bannerDay`, `bannerPart`, `completedDays`, `companionEnabled`, `lastCompanionDate`).
- `searchFontSize` — резервний ключ розміру шрифту пошуку.
- `recentBibleViews` — історія переглядів.
- `bibleBookmarks` — масив закладок.
- `bibleNotes` — масив нотаток до віршів (`{ key, ref, lang, text, ts }`, до `200` записів, текст до `2000` символів; у читалці сортуються в порядку книг Біблії).
- `bibleVerseColors` — кольорові підсвітки віршів за канонічним ключем `індекс_книги:розділ:вірш` (`yellow`, `green`, `blue`, `pink`, `lavender`).
- `bsCloudSectionTs` — локальні мітки часу секцій для хмарної синхронізації через `cloud-sync.js` (`preferences`, `reading`, `bookmarks`, `notes`, `highlights`, `history`, `plans`).
- `bsCloudCatTs` — локальні мітки часу окремих категорій вибіркової синхронізації.
- `bsCloudDirtyCats`, `bsCloudLastHashes`, `bsCloudLastUid` — локальні позначки невідправлених змін категорій, останні синхронізовані хеші та UID акаунта для тристороннього узгодження без перетирання хмари стандартними налаштуваннями чи розбіжністю годинників.
- `bsCloudLastPullAt`, `bsCloudLastPullUid`, `bsCloudRemoteDocsCache` — мітка часу останньої перевірки хмари (пауза `5 хв` між автоматичними читаннями при переходах і поверненні в застосунок) та кеш останніх документів секцій для точного визначення змін перед записом на закритті.
- `bsCloudSyncPrefs` — локальний для пристрою вибір 13 категорій синхронізації (`reading`, `bookmarks`, `notes`, `highlights`, `history`, `plans`, `readingLang`, `parallel`, `uiLang`, `theme`, `fontSize`, `toolbarMode`, `searchSettings`).
- `bsDeviceId` — локальний ідентифікатор пристрою для розділення історії на вкладки «Цей пристрій» і «Інші пристрої».

---

## URL-параметри та версіонування

- **`reader.html?ref=<посилання>&lang=<код_мови>`** — відкриває вказаний уривок в активній панелі (або в першій при увімкненій синхронізації).
- **Версія програми**: оновлюється одночасно в `sw.js` (`CACHE_NAME = 'biblers-vX.Y.Z'`) та `package.json` (`"version": "X.Y.Z"`). `displayVersion()` у `reader.html` через `1500` мс після завантаження робить `fetch('sw.js?_=' + Date.now(), { cache: 'no-store' })` і дістає числову частину регулярним виразом `/biblers-v(\d+\.\d+(?:\.\d+)?)/i` (без префікса `v`).

---

## Відомі обмеження та «граблі»

- **Оновлення `CACHE_NAME`**: зміна HTML/JS або ресурсів без зміни `CACHE_NAME` у `sw.js` може лишати у клієнтів старий кеш до фонової ревалідації або примусового оновлення.
- **Квота `localStorage`**: дуже великий HTML у `lastSearchResults` може перевищити ліміт квоти — запис тихо ігнорується (`try/catch`).
- **Порожній JSON в офлайні**: якщо `DATA_ASSETS` ще не закешовано й немає мережі, `sw.js` повертає `{}` зі статусом `200`, щоб не зламати запуск.
- **Затримка показу нової версії**: у «Про програму» спершу показується кешоване `appVersionText` (із прибиранням ведучого `v`), а свіже значення зчитується через `1500` мс.
- **Видалення `LEGACY_DELETABLE_KEYS`**: при видаленні пошуку, закладок чи активного плану ключ треба чистити через API `state-store.js`, інакше резервні сховища відновлять старе значення.
- **Підтримка OPFS / Persistent Storage**: залежить від браузера та iframe-контексту; за відсутності підтримки `state-store.js` деградує до доступних сховищ.
