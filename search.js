// Логіка сторінки пошуку (search.html)
(function() {
    const searchInput = document.getElementById('searchInput');
    const resultsDiv = document.getElementById('results');
    const countDisplay = document.getElementById('resultCount');
    const langToggle = document.getElementById('langToggle');
    const langMenu = document.getElementById('langMenu');
    const exactMatch = document.getElementById('exactMatch');
    const copyRefsBtn = document.getElementById('copyRefsBtn');
    const assistantBtn = document.getElementById('assistantBtn');
    const assistantModal = document.getElementById('assistantModal');
    const assistantModalTitle = document.getElementById('assistantModalTitle');
    const assistantCloseBtn = document.getElementById('assistantCloseBtn');
    const assistantForm = document.getElementById('assistantForm');
    const assistantNotice = document.getElementById('assistantNotice');
    const assistantInput = document.getElementById('assistantInput');
    const assistantCancelBtn = document.getElementById('assistantCancelBtn');
    const assistantSubmitBtn = document.getElementById('assistantSubmitBtn');
    const rangeBtn = document.getElementById('rangeBtn');
    const openReaderBtn = document.getElementById('openReaderBtn');
    const searchRangeModal = document.getElementById('searchRangeModal');
    const rangeModalTitle = document.getElementById('rangeModalTitle');
    const rangeModalBody = document.getElementById('rangeModalBody');
    const rangeBooksGridContainer = document.getElementById('rangeBooksGridContainer');
    const rangeBooksSectionLabel = document.getElementById('rangeBooksSectionLabel');
    const rangeCloseBtn = document.getElementById('rangeCloseBtn');
    const searchInputWrap = document.getElementById('searchInputWrap');
    const searchClearBtn = document.getElementById('searchClearBtn');
    const simpleResultText = document.getElementById('simpleResultText');
    const simpleResultTextLabel = document.getElementById('simpleResultTextLabel');
    const simpleRangeBtn = document.getElementById('simpleRangeBtn');
    const simpleRangeBtnLabel = document.getElementById('simpleRangeBtnLabel');
    const simpleExactCheckbox = document.getElementById('simpleExactCheckbox');
    const simpleExactLabel = document.getElementById('simpleExactLabel');
    const simpleSearchLangLabel = document.getElementById('simpleSearchLangLabel');
    const simpleSearchLangRow = document.getElementById('simpleSearchLangRow');
    const simpleCopyRefsBtn = document.getElementById('simpleCopyRefsBtn');
    const simpleCopyRefsLabel = document.getElementById('simpleCopyRefsLabel');
    const simpleCopyRefsSub = document.getElementById('simpleCopyRefsSub');
    const simpleSheetBackdrop = document.getElementById('simpleSheetBackdrop');
    const simpleFavoritesSheet = document.getElementById('simpleFavoritesSheet');
    const simpleFavoritesTitle = document.getElementById('simpleFavoritesTitle');
    const simpleFavoritesCloseBtn = document.getElementById('simpleFavoritesCloseBtn');
    const simpleReadTodayBtn = document.getElementById('simpleReadTodayBtn');
    const simpleReadTodayLabel = document.getElementById('simpleReadTodayLabel');
    const simpleReadTodaySub = document.getElementById('simpleReadTodaySub');
    const simpleBookmarksBtn = document.getElementById('simpleBookmarksBtn');
    const simpleBookmarksLabel = document.getElementById('simpleBookmarksLabel');
    const simpleNotesBtn = document.getElementById('simpleNotesBtn');
    const simpleNotesLabel = document.getElementById('simpleNotesLabel');
    const simpleHistoryBtn = document.getElementById('simpleHistoryBtn');
    const simpleHistoryLabel = document.getElementById('simpleHistoryLabel');
    const simplePlanGroupLabel = document.getElementById('simplePlanGroupLabel');
    const simplePlanProgressBtn = document.getElementById('simplePlanProgressBtn');
    const simpleOpenPlanBtn = document.getElementById('simpleOpenPlanBtn');
    const simpleCreatePlanBtn = document.getElementById('simpleCreatePlanBtn');
    const simpleAppearanceSheet = document.getElementById('simpleAppearanceSheet');
    const simpleAppearanceTitle = document.getElementById('simpleAppearanceTitle');
    const simpleAppearanceCloseBtn = document.getElementById('simpleAppearanceCloseBtn');
    const simpleParallelCheckbox = document.getElementById('simpleParallelCheckbox');
    const simpleParallelLabel = document.getElementById('simpleParallelLabel');
    const simpleParallelSub = document.getElementById('simpleParallelSub');
    const simpleSyncParallelCheckbox = document.getElementById('simpleSyncParallelCheckbox');
    const simpleSyncParallelLabel = document.getElementById('simpleSyncParallelLabel');
    const simpleLang2Label = document.getElementById('simpleLang2Label');
    const simpleLang2Row = document.getElementById('simpleLang2Row');
    const simpleSwapLangsBtn = document.getElementById('simpleSwapLangsBtn');
    const simpleTextLangLabel = document.getElementById('simpleTextLangLabel');
    const simpleTextLangRow = document.getElementById('simpleTextLangRow');
    const simpleFontLabel = document.getElementById('simpleFontLabel');
    const simpleFontSizeRange = document.getElementById('simpleFontSizeRange');
    const simpleFontSizeVal = document.getElementById('simpleFontSizeVal');
    const simpleThemeLabel = document.getElementById('simpleThemeLabel');
    const simpleThemeRow = document.getElementById('simpleThemeRow');
    const simpleUiLangLabel = document.getElementById('simpleUiLangLabel');
    const simpleUiLangRow = document.getElementById('simpleUiLangRow');
    const simpleToolbarModeLabel = document.getElementById('simpleToolbarModeLabel');
    const simpleToolbarModeRow = document.getElementById('simpleToolbarModeRow');
    const simpleQuickAccessLabel = document.getElementById('simpleQuickAccessLabel');
    const simpleQuickAccessHint = document.getElementById('simpleQuickAccessHint');
    const simpleQuickReadCheck = document.getElementById('simpleQuickReadCheck');
    const simpleQuickReadLabel = document.getElementById('simpleQuickReadLabel');
    const simpleQuickSearchCheck = document.getElementById('simpleQuickSearchCheck');
    const simpleQuickSearchLabel = document.getElementById('simpleQuickSearchLabel');
    const simpleQuickViewCheck = document.getElementById('simpleQuickViewCheck');
    const simpleQuickViewLabel = document.getElementById('simpleQuickViewLabel');
    const simpleQuickSavedCheck = document.getElementById('simpleQuickSavedCheck');
    const simpleQuickSavedSub = document.getElementById('simpleQuickSavedSub');
    const simpleQuickSavedLabel = document.getElementById('simpleQuickSavedLabel');
    const simpleQuickSavedRow = document.getElementById('simpleQuickSavedRow');
    const simpleAboutBtn = document.getElementById('simpleAboutBtn');
    const simpleAboutLabel = document.getElementById('simpleAboutLabel');
    const simpleBottomNav = document.getElementById('simpleBottomNav');
    const simpleNavReadBtn = document.getElementById('simpleNavReadBtn');
    const simpleNavReadLabel = document.getElementById('simpleNavReadLabel');
    const simpleNavSearchBtn = document.getElementById('simpleNavSearchBtn');
    const simpleNavSearchLabel = document.getElementById('simpleNavSearchLabel');
    const simpleNavSavedBtn = document.getElementById('simpleNavSavedBtn');
    const simpleNavSavedLabel = document.getElementById('simpleNavSavedLabel');
    const simpleNavAssistantBtn = document.getElementById('simpleNavAssistantBtn');
    const simpleNavAssistantLabel = document.getElementById('simpleNavAssistantLabel');
    const simpleNavViewBtn = document.getElementById('simpleNavViewBtn');
    const simpleNavViewLabel = document.getElementById('simpleNavViewLabel');
    const titleHeading = document.querySelector('.main-container h1');

    const LANG_CONFIG = {
        ukr: {
            label: 'UA',
            htmlLang: 'uk',
            appTitle: 'Bible: Read & Search',
            file: 'bibleTextUK.json',
            placeholder: 'Введи слово чи посилання...',
            copyTitle: 'Копіювати посилання до всіх знайдених віршів',
            copiedTitle: 'Посилання скопійовано!',
            clearTitle: 'Очистити результати пошуку',
            langTitle: 'Змінити мову пошуку',
            exactTitle: 'Точний пошук',
            readerBtnTitle: 'Перейти до текстів Біблії',
            rangeTitle: 'Діапазон пошуку',
            allBibleLabel: 'Уся Біблія',
            otLabel: 'Старий Завіт',
            ntLabel: 'Новий Завіт',
            testamentTitle: 'Вибрати всі книги завіту',
            allBtn: 'Всі',
            noneBtn: 'Жодної',
            closeLabel: 'Закрити',
            emptyFilePrefix: 'Файл перекладу',
            emptyFileSuffix: 'порожній або відсутній.',
            assistantLabel: 'асистент',
            assistantTitle: 'ШІ-асистент пошуку',
            assistantBtnTitle: 'ШІ-асистент пошуку віршів',
            assistantPlaceholder: 'Асистент відповідає тільки віршами із Біблії. Постав питання чи опиши тему.',
            assistantSubmit: 'Знайти',
            assistantLoading: 'Пошук...',
            assistantCancel: 'Скасувати',
            assistantOfflineNotice: 'Немає підключення до інтернету: робота ШІ-асистента обмежена. Звичайний пошук по тексту Біблії працює офлайн.',
            assistantUnavailableNotice: 'ШІ-асистент тимчасово недоступний у цьому режимі (потрібен активний сервер і доступ до сервісу ШІ). Звичайний пошук працює без обмежень.',
            assistantErrorNotice: 'Не вдалося отримати відповідь від асистента. Спробуй ще раз пізніше.',
            assistantRateLimitNotice: 'Перевищено ліміт запитів. Спробуй ще раз трохи згодом.',
            assistantTooShortNotice: 'Введи щонайменше 2 символи для запиту.',
            assistantNoResultsNotice: 'За цим запитом не знайдено відповідних віршів у поточному перекладі.',
            simpleResultText: 'Знайдено: {n}',
            simpleRangeBtnText: 'Діапазон пошуку',
            simpleSearchLangLabel: 'Мова пошуку',
            simpleCopyRefsLabel: 'Копіювати посилання',
            simpleBooksSectionLabel: 'Вибір книги',
            simpleNavRead: 'Читати',
            simpleNavSearch: 'Пошук',
            simpleNavSaved: 'Вибране',
            simpleNavAssistant: 'Асистент',
            simpleNavView: 'Вигляд',
            simpleNavAriaLabel: 'Панель керування',
            readTodayText: 'Читати сьогодні',
            bookmarksBtnText: 'Закладки',
            notesBtnText: 'Нотатки',
            recentHistoryText: 'Історія',
            readingPlanText: 'План читання',
            planProgressText: 'Прогрес',
            openPlanText: 'Відкрити план',
            createPlanText: 'Створити план',
            parallelTitle: 'Паралельне читання',
            syncParallelText: 'Синхронізувати тексти',
            simpleLang2Label: 'Другий переклад',
            simpleTextLangLabel: 'Мова тексту',
            fontSizeLabel: 'Розмір шрифту',
            nightModeBtnText: 'Тема',
            nightModeLight: 'Світла',
            nightModePaper: 'Папір',
            nightModeDark: 'Темна',
            nightModeAuto: 'Автоматично',
            nightModeSystem: 'Як у пристрої',
            simpleUiLangLabel: 'Мова меню',
            simpleQuickAccessLabel: 'Швидкий доступ',
            simpleQuickAccessHint: 'Подвійний натиск на панелі',
            simpleQuickReadLabel: 'Читати — вибір книг',
            simpleQuickSearchLabel: 'Пошук — діапазон пошуку',
            simpleQuickViewLabel: 'Вигляд — роздільне читання',
            simpleQuickSavedLabel: 'Вибране',
            quickParallelOn: 'Паралельне читання: увімкнено',
            quickParallelOff: 'Паралельне читання: вимкнено',
            toolbarModeBtnText: 'Вигляд панелі',
            toolbarModeSimple: 'Проста',
            toolbarModeDetailed: 'Розширена',
            aboutBtnText: 'Про програму',
            copied: 'Текст скопійовано!',
            shareTitle: 'Біблія',
            verseActionCopy: 'Копіювати',
            verseActionSelect: 'Вибрати',
            verseActionBookmark: 'Закладка',
            verseActionPaint: 'Колір',
            verseActionShare: 'Надіслати',
            verseActionClearColor: 'Прибрати колір',
            verseSelectionAriaLabel: 'Вибрані вірші',
            verseSelectionCountLabel: 'Вибрано: {n}',
            verseSelectionCancelTitle: 'Скасувати вибір',
            bookmarkAdded: 'Закладку додано!',
            noteActionLabel: 'Нотатка',
            noteEditLabel: 'Редагувати',
            noteEditorPlaceholder: 'Напишіть нотатку до цього вірша...',
            noteSaveText: 'Зберегти',
            noteCancelText: 'Скасувати',
            noteDeleteText: 'Видалити',
            noteSavedNotice: 'Нотатку збережено!',
            noteDeletedNotice: 'Нотатку видалено!',
            noteDeleteConfirmText: 'Видалити цю нотатку?',
            planDayOf: 'День {d}/{n}',
            presetPlans: {
                bible_365: { shortName: 'Біблія 365', days: 365 },
                nt_ps_90: { shortName: 'НЗ + Пс 90', days: 90 },
                nt_90: { shortName: 'НЗ 90', days: 90 },
                ps_30: { shortName: 'Псалми 30', days: 30 },
                ot_nt_365: { shortName: 'СЗ + НЗ 365', days: 365 },
                chrono_365: { shortName: 'Хронологія 365', days: 365 }
            }
        },
        ru: {
            label: 'RU',
            htmlLang: 'ru',
            appTitle: 'Bible: Read & Search',
            file: 'bibleTextRU.json',
            placeholder: 'Введите слово или ссылку...',
            copyTitle: 'Копировать ссылки на все найденные стихи',
            copiedTitle: 'Ссылки скопированы!',
            clearTitle: 'Очистить результаты поиска',
            langTitle: 'Сменить язык поиска',
            exactTitle: 'Точный поиск',
            readerBtnTitle: 'Перейти к текстам Библии',
            rangeTitle: 'Диапазон поиска',
            allBibleLabel: 'Вся Библия',
            otLabel: 'Ветхий Завет',
            ntLabel: 'Новый Завет',
            testamentTitle: 'Выбрать все книги завета',
            allBtn: 'Все',
            noneBtn: 'Ни одной',
            closeLabel: 'Закрыть',
            emptyFilePrefix: 'Файл перевода',
            emptyFileSuffix: 'пуст или отсутствует.',
            assistantLabel: 'ассистент',
            assistantTitle: 'ИИ-ассистент поиска',
            assistantBtnTitle: 'ИИ-ассистент поиска стихов',
            assistantPlaceholder: 'Ассистент отвечает только стихами из Библии. Задайте вопрос или опишите тему.',
            assistantSubmit: 'Найти',
            assistantLoading: 'Поиск...',
            assistantCancel: 'Отмена',
            assistantOfflineNotice: 'Нет подключения к интернету: работа ИИ-ассистента ограничена. Обычный поиск по тексту Библии работает офлайн.',
            assistantUnavailableNotice: 'ИИ-ассистент временно недоступен в этом режиме (нужен активный сервер и доступ к сервису ИИ). Обычный поиск работает без ограничений.',
            assistantErrorNotice: 'Не удалось получить ответ от ассистента. Попробуйте ещё раз позже.',
            assistantRateLimitNotice: 'Превышен лимит запросов. Попробуйте снова чуть позже.',
            assistantTooShortNotice: 'Введите не менее 2 символов для запроса.',
            assistantNoResultsNotice: 'По этому запросу не найдено подходящих стихов в текущем переводе.',
            simpleResultText: 'Найдено: {n}',
            simpleRangeBtnText: 'Диапазон поиска',
            simpleSearchLangLabel: 'Язык поиска',
            simpleCopyRefsLabel: 'Копировать ссылки',
            simpleBooksSectionLabel: 'Выбор книги',
            simpleNavRead: 'Читать',
            simpleNavSearch: 'Поиск',
            simpleNavSaved: 'Избранное',
            simpleNavAssistant: 'Ассистент',
            simpleNavView: 'Вид',
            simpleNavAriaLabel: 'Панель управления',
            readTodayText: 'Читать сегодня',
            bookmarksBtnText: 'Закладки',
            notesBtnText: 'Заметки',
            recentHistoryText: 'История',
            readingPlanText: 'План чтения',
            planProgressText: 'Прогресс',
            openPlanText: 'Открыть план',
            createPlanText: 'Создать план',
            parallelTitle: 'Параллельное чтение',
            syncParallelText: 'Синхронизировать тексты',
            simpleLang2Label: 'Второй перевод',
            simpleTextLangLabel: 'Язык текста',
            fontSizeLabel: 'Размер шрифта',
            nightModeBtnText: 'Тема',
            nightModeLight: 'Светлая',
            nightModePaper: 'Бумага',
            nightModeDark: 'Тёмная',
            nightModeAuto: 'Автоматически',
            nightModeSystem: 'Как в устройстве',
            simpleUiLangLabel: 'Язык меню',
            simpleQuickAccessLabel: 'Быстрый доступ',
            simpleQuickAccessHint: 'Двойное нажатие на панели',
            simpleQuickReadLabel: 'Читать — выбор книг',
            simpleQuickSearchLabel: 'Поиск — диапазон поиска',
            simpleQuickViewLabel: 'Вид — раздельное чтение',
            simpleQuickSavedLabel: 'Избранное',
            quickParallelOn: 'Параллельное чтение: включено',
            quickParallelOff: 'Параллельное чтение: выключено',
            toolbarModeBtnText: 'Вид панели',
            toolbarModeSimple: 'Простая',
            toolbarModeDetailed: 'Расширенная',
            aboutBtnText: 'О программе',
            copied: 'Текст скопирован!',
            shareTitle: 'Библия',
            verseActionCopy: 'Копировать',
            verseActionSelect: 'Выбрать',
            verseActionBookmark: 'Закладка',
            verseActionPaint: 'Цвет',
            verseActionShare: 'Отправить',
            verseActionClearColor: 'Убрать цвет',
            verseSelectionAriaLabel: 'Выбранные стихи',
            verseSelectionCountLabel: 'Выбрано: {n}',
            verseSelectionCancelTitle: 'Отменить выбор',
            bookmarkAdded: 'Закладка добавлена!',
            noteActionLabel: 'Заметка',
            noteEditLabel: 'Редактировать',
            noteEditorPlaceholder: 'Напишите заметку к этому стиху...',
            noteSaveText: 'Сохранить',
            noteCancelText: 'Отмена',
            noteDeleteText: 'Удалить',
            noteSavedNotice: 'Заметка сохранена!',
            noteDeletedNotice: 'Заметка удалена!',
            noteDeleteConfirmText: 'Удалить эту заметку?',
            planDayOf: 'День {d}/{n}',
            presetPlans: {
                bible_365: { shortName: 'Библия 365', days: 365 },
                nt_ps_90: { shortName: 'НЗ + Пс 90', days: 90 },
                nt_90: { shortName: 'НЗ 90', days: 90 },
                ps_30: { shortName: 'Псалтирь 30', days: 30 },
                ot_nt_365: { shortName: 'ВЗ + НЗ 365', days: 365 },
                chrono_365: { shortName: 'Хронология 365', days: 365 }
            }
        },
        en: {
            label: 'EN',
            htmlLang: 'en',
            appTitle: 'Bible: Read & Search',
            file: 'bibleTextEN.json',
            placeholder: 'Enter a word or reference...',
            copyTitle: 'Copy references to all found verses',
            copiedTitle: 'References copied!',
            clearTitle: 'Clear search results',
            langTitle: 'Change search language',
            exactTitle: 'Exact match',
            readerBtnTitle: 'Open Bible texts',
            rangeTitle: 'Search range',
            allBibleLabel: 'Whole Bible',
            otLabel: 'Old Testament',
            ntLabel: 'New Testament',
            testamentTitle: 'Select all books of the testament',
            allBtn: 'All',
            noneBtn: 'None',
            closeLabel: 'Close',
            emptyFilePrefix: 'Translation file',
            emptyFileSuffix: 'is empty or missing.',
            assistantLabel: 'assistant',
            assistantTitle: 'AI Search Assistant',
            assistantBtnTitle: 'AI verse search assistant',
            assistantPlaceholder: 'The assistant responds only with Bible verses. Ask a question or describe a topic.',
            assistantSubmit: 'Find',
            assistantLoading: 'Searching...',
            assistantCancel: 'Cancel',
            assistantOfflineNotice: 'No internet connection: AI assistant functionality is limited. Regular Bible text search still works offline.',
            assistantUnavailableNotice: 'AI assistant is currently unavailable in this mode (requires an active server and AI service access). Regular search works without limits.',
            assistantErrorNotice: 'Could not get a response from the assistant. Please try again later.',
            assistantRateLimitNotice: 'Rate limit reached. Please try again shortly.',
            assistantTooShortNotice: 'Please enter at least 2 characters.',
            assistantNoResultsNotice: 'No matching verses were found in the current translation.',
            simpleResultText: 'Found: {n}',
            simpleRangeBtnText: 'Search range',
            simpleSearchLangLabel: 'Search language',
            simpleCopyRefsLabel: 'Copy references',
            simpleBooksSectionLabel: 'Select books',
            simpleNavRead: 'Read',
            simpleNavSearch: 'Search',
            simpleNavSaved: 'Saved',
            simpleNavAssistant: 'Assistant',
            simpleNavView: 'Appearance',
            simpleNavAriaLabel: 'Control bar',
            readTodayText: 'Read today',
            bookmarksBtnText: 'Bookmarks',
            notesBtnText: 'Notes',
            recentHistoryText: 'History',
            readingPlanText: 'Reading plan',
            planProgressText: 'Progress',
            openPlanText: 'Open plan',
            createPlanText: 'Create plan',
            parallelTitle: 'Parallel reading',
            syncParallelText: 'Sync parallel texts',
            simpleLang2Label: 'Second translation',
            simpleTextLangLabel: 'Text language',
            fontSizeLabel: 'Font size',
            nightModeBtnText: 'Theme',
            nightModeLight: 'Light',
            nightModePaper: 'Paper',
            nightModeDark: 'Dark',
            nightModeAuto: 'Automatic',
            nightModeSystem: 'Device setting',
            simpleUiLangLabel: 'Menu language',
            simpleQuickAccessLabel: 'Quick access',
            simpleQuickAccessHint: 'Double tap on control bar',
            simpleQuickReadLabel: 'Read — book menu',
            simpleQuickSearchLabel: 'Search — search range',
            simpleQuickViewLabel: 'Appearance — split reading',
            simpleQuickSavedLabel: 'Saved',
            quickParallelOn: 'Parallel reading: on',
            quickParallelOff: 'Parallel reading: off',
            toolbarModeBtnText: 'Toolbar layout',
            toolbarModeSimple: 'Simple',
            toolbarModeDetailed: 'Extended',
            aboutBtnText: 'About',
            copied: 'Text copied!',
            shareTitle: 'Bible',
            verseActionCopy: 'Copy',
            verseActionSelect: 'Select',
            verseActionBookmark: 'Bookmark',
            verseActionPaint: 'Color',
            verseActionShare: 'Share',
            verseActionClearColor: 'Remove color',
            verseSelectionAriaLabel: 'Selected verses',
            verseSelectionCountLabel: 'Selected: {n}',
            verseSelectionCancelTitle: 'Cancel selection',
            bookmarkAdded: 'Bookmark added!',
            noteActionLabel: 'Note',
            noteEditLabel: 'Edit',
            noteEditorPlaceholder: 'Write a note for this verse...',
            noteSaveText: 'Save',
            noteCancelText: 'Cancel',
            noteDeleteText: 'Delete',
            noteSavedNotice: 'Note saved!',
            noteDeletedNotice: 'Note deleted!',
            noteDeleteConfirmText: 'Delete this note?',
            planDayOf: 'Day {d}/{n}',
            presetPlans: {
                bible_365: { shortName: 'Bible 365', days: 365 },
                nt_ps_90: { shortName: 'NT + Ps 90', days: 90 },
                nt_90: { shortName: 'NT 90', days: 90 },
                ps_30: { shortName: 'Psalms 30', days: 30 },
                ot_nt_365: { shortName: 'OT + NT 365', days: 365 },
                chrono_365: { shortName: 'Chrono 365', days: 365 }
            }
        },
        es: {
            label: 'ES',
            htmlLang: 'es',
            appTitle: 'Bible: Read & Search',
            file: 'bibleTextES.json',
            placeholder: 'Introduce una palabra o referencia...',
            copyTitle: 'Copiar referencias de todos los versículos encontrados',
            copiedTitle: '¡Referencias copiadas!',
            clearTitle: 'Limpiar resultados de búsqueda',
            langTitle: 'Cambiar idioma de búsqueda',
            exactTitle: 'Búsqueda exacta',
            readerBtnTitle: 'Ir a los textos de la Biblia',
            rangeTitle: 'Rango de búsqueda',
            allBibleLabel: 'Toda la Biblia',
            otLabel: 'Antiguo Testamento',
            ntLabel: 'Nuevo Testamento',
            testamentTitle: 'Seleccionar todos los libros del testamento',
            allBtn: 'Todos',
            noneBtn: 'Ninguno',
            closeLabel: 'Cerrar',
            emptyFilePrefix: 'El archivo de traducción',
            emptyFileSuffix: 'está vacío o falta.',
            assistantLabel: 'asistente',
            assistantTitle: 'Asistente de búsqueda con IA',
            assistantBtnTitle: 'Asistente de IA para buscar versículos',
            assistantPlaceholder: 'El asistente responde solo con versículos de la Biblia. Haz una pregunta o describe un tema.',
            assistantSubmit: 'Buscar',
            assistantLoading: 'Buscando...',
            assistantCancel: 'Cancelar',
            assistantOfflineNotice: 'Sin conexión a internet: la función del asistente de IA está limitada. La búsqueda normal en la Biblia sigue funcionando sin conexión.',
            assistantUnavailableNotice: 'El asistente de IA no está disponible en este modo (requiere un servidor activo y acceso al servicio de IA). La búsqueda normal funciona sin límites.',
            assistantErrorNotice: 'No se pudo obtener respuesta del asistente. Inténtalo de nuevo más tarde.',
            assistantRateLimitNotice: 'Se alcanzó el límite de solicitudes. Inténtalo de nuevo en un momento.',
            assistantTooShortNotice: 'Introduce al menos 2 caracteres.',
            assistantNoResultsNotice: 'No se encontraron versículos coincidentes en la traducción actual.',
            simpleResultText: 'Encontrados: {n}',
            simpleRangeBtnText: 'Rango de búsqueda',
            simpleSearchLangLabel: 'Idioma de búsqueda',
            simpleCopyRefsLabel: 'Copiar referencias',
            simpleBooksSectionLabel: 'Elegir libros',
            simpleNavRead: 'Leer',
            simpleNavSearch: 'Buscar',
            simpleNavSaved: 'Favoritos',
            simpleNavAssistant: 'Asistente',
            simpleNavView: 'Aspecto',
            simpleNavAriaLabel: 'Barra de control',
            readTodayText: 'Leer hoy',
            bookmarksBtnText: 'Marcadores',
            notesBtnText: 'Notas',
            recentHistoryText: 'Historial',
            readingPlanText: 'Plan de lectura',
            planProgressText: 'Progreso',
            openPlanText: 'Abrir plan',
            createPlanText: 'Crear plan',
            parallelTitle: 'Lectura paralela',
            syncParallelText: 'Sincronizar textos',
            simpleLang2Label: 'Segundo texto',
            simpleTextLangLabel: 'Idioma del texto',
            fontSizeLabel: 'Tamaño de fuente',
            nightModeBtnText: 'Tema',
            nightModeLight: 'Claro',
            nightModePaper: 'Papel',
            nightModeDark: 'Oscuro',
            nightModeAuto: 'Automático',
            nightModeSystem: 'Como el dispositivo',
            simpleUiLangLabel: 'Idioma del menú',
            simpleQuickAccessLabel: 'Acceso rápido',
            simpleQuickAccessHint: 'Doble toque en la barra',
            simpleQuickReadLabel: 'Leer — menú de libros',
            simpleQuickSearchLabel: 'Buscar — rango de búsqueda',
            simpleQuickViewLabel: 'Aspecto — lectura dividida',
            simpleQuickSavedLabel: 'Favoritos',
            quickParallelOn: 'Lectura paralela: activada',
            quickParallelOff: 'Lectura paralela: desactivada',
            toolbarModeBtnText: 'Vista del panel',
            toolbarModeSimple: 'Simple',
            toolbarModeDetailed: 'Extendida',
            aboutBtnText: 'Acerca de',
            copied: '¡Texto copiado!',
            shareTitle: 'Biblia',
            verseActionCopy: 'Copiar',
            verseActionSelect: 'Elegir',
            verseActionBookmark: 'Marcador',
            verseActionPaint: 'Color',
            verseActionShare: 'Enviar',
            verseActionClearColor: 'Quitar color',
            verseSelectionAriaLabel: 'Versículos seleccionados',
            verseSelectionCountLabel: 'Elegidos: {n}',
            verseSelectionCancelTitle: 'Cancelar selección',
            bookmarkAdded: '¡Marcador añadido!',
            noteActionLabel: 'Nota',
            noteEditLabel: 'Editar',
            noteEditorPlaceholder: 'Escribe una nota para este versículo...',
            noteSaveText: 'Guardar',
            noteCancelText: 'Cancelar',
            noteDeleteText: 'Eliminar',
            noteSavedNotice: '¡Nota guardada!',
            noteDeletedNotice: '¡Nota eliminada!',
            noteDeleteConfirmText: '¿Eliminar esta nota?',
            planDayOf: 'Día {d}/{n}',
            presetPlans: {
                bible_365: { shortName: 'Biblia 365', days: 365 },
                nt_ps_90: { shortName: 'NT + Sal 90', days: 90 },
                nt_90: { shortName: 'NT 90', days: 90 },
                ps_30: { shortName: 'Salmos 30', days: 30 },
                ot_nt_365: { shortName: 'AT + NT 365', days: 365 },
                chrono_365: { shortName: 'Cronología 365', days: 365 }
            }
        },
        pl: {
            label: 'PL',
            htmlLang: 'pl',
            appTitle: 'Bible: Read & Search',
            file: 'bibleTextPL.json',
            placeholder: 'Wpisz słowo lub odnośnik...',
            copyTitle: 'Kopiuj odnośniki do wszystkich znalezionych wersetów',
            copiedTitle: 'Odnośniki skopiowane!',
            clearTitle: 'Wyczyść wyniki wyszukiwania',
            langTitle: 'Zmień język wyszukiwania',
            exactTitle: 'Dokładne wyszukiwanie',
            readerBtnTitle: 'Przejdź do tekstów Biblii',
            rangeTitle: 'Zakres wyszukiwania',
            allBibleLabel: 'Cała Biblia',
            otLabel: 'Stary Testament',
            ntLabel: 'Nowy Testament',
            testamentTitle: 'Wybierz wszystkie księgi testamentu',
            allBtn: 'Wszystkie',
            noneBtn: 'Żadnej',
            closeLabel: 'Zamknij',
            emptyFilePrefix: 'Plik tłumaczenia',
            emptyFileSuffix: 'jest pusty lub go brakuje.',
            assistantLabel: 'asystent',
            assistantTitle: 'Asystent wyszukiwania AI',
            assistantBtnTitle: 'Asystent AI do wyszukiwania wersetów',
            assistantPlaceholder: 'Asystent odpowiada tylko wersetami z Biblii. Zadaj pytanie lub opisz temat.',
            assistantSubmit: 'Szukaj',
            assistantLoading: 'Szukanie...',
            assistantCancel: 'Anuluj',
            assistantOfflineNotice: 'Brak połączenia z internetem: działanie asystenta AI jest ograniczone. Zwykłe wyszukiwanie w tekście Biblii działa offline.',
            assistantUnavailableNotice: 'Asystent AI jest chwilowo niedostępny w tym trybie (wymagany aktywny serwer i dostęp do usługi AI). Zwykłe wyszukiwanie działa bez ograniczeń.',
            assistantErrorNotice: 'Nie udało się uzyskać odpowiedzi od asystenta. Spróbuj ponownie później.',
            assistantRateLimitNotice: 'Przekroczono limit zapytań. Spróbuj ponownie za chwilę.',
            assistantTooShortNotice: 'Wpisz co najmniej 2 znaki.',
            assistantNoResultsNotice: 'Nie znaleziono pasujących wersetów w bieżącym tłumaczeniu.',
            simpleResultText: 'Znaleziono: {n}',
            simpleRangeBtnText: 'Zakres wyszukiwania',
            simpleSearchLangLabel: 'Język wyszukiwania',
            simpleCopyRefsLabel: 'Kopiuj odnośniki',
            simpleBooksSectionLabel: 'Wybierz księgi',
            simpleNavRead: 'Czytaj',
            simpleNavSearch: 'Szukaj',
            simpleNavSaved: 'Ulubione',
            simpleNavAssistant: 'Asystent',
            simpleNavView: 'Wygląd',
            simpleNavAriaLabel: 'Pasek sterowania',
            readTodayText: 'Czytaj dzisiaj',
            bookmarksBtnText: 'Zakładki',
            notesBtnText: 'Notatki',
            recentHistoryText: 'Historia',
            readingPlanText: 'Plan czytania',
            planProgressText: 'Postęp',
            openPlanText: 'Otwórz plan',
            createPlanText: 'Utwórz plan',
            parallelTitle: 'Czytanie równoległe',
            syncParallelText: 'Synchronizuj teksty',
            simpleLang2Label: 'Drugi przekład',
            simpleTextLangLabel: 'Język tekstu',
            fontSizeLabel: 'Rozmiar czcionki',
            nightModeBtnText: 'Motyw',
            nightModeLight: 'Jasny',
            nightModePaper: 'Papier',
            nightModeDark: 'Ciemny',
            nightModeAuto: 'Automatycznie',
            nightModeSystem: 'Jak w urządzeniu',
            simpleUiLangLabel: 'Język menu',
            simpleQuickAccessLabel: 'Szybki dostęp',
            simpleQuickAccessHint: 'Podwójne stuknięcie na pasku',
            simpleQuickReadLabel: 'Czytaj — wybór ksiąg',
            simpleQuickSearchLabel: 'Szukaj — zakres wyszukiwania',
            simpleQuickViewLabel: 'Wygląd — czytanie dzielone',
            simpleQuickSavedLabel: 'Ulubione',
            quickParallelOn: 'Czytanie równoległe: włączone',
            quickParallelOff: 'Czytanie równoległe: wyłączone',
            toolbarModeBtnText: 'Widok panelu',
            toolbarModeSimple: 'Prosty',
            toolbarModeDetailed: 'Rozszerzony',
            aboutBtnText: 'O programie',
            copied: 'Tekst skopiowany!',
            shareTitle: 'Biblia',
            verseActionCopy: 'Kopiuj',
            verseActionSelect: 'Wybierz',
            verseActionBookmark: 'Zakładka',
            verseActionPaint: 'Kolor',
            verseActionShare: 'Wyślij',
            verseActionClearColor: 'Usuń kolor',
            verseSelectionAriaLabel: 'Wybrane wersety',
            verseSelectionCountLabel: 'Wybrano: {n}',
            verseSelectionCancelTitle: 'Anuluj wybór',
            bookmarkAdded: 'Zakładka dodana!',
            noteActionLabel: 'Notatka',
            noteEditLabel: 'Edytuj',
            noteEditorPlaceholder: 'Napisz notatkę do tego wersetu...',
            noteSaveText: 'Zapisz',
            noteCancelText: 'Anuluj',
            noteDeleteText: 'Usuń',
            noteSavedNotice: 'Notatka zapisana!',
            noteDeletedNotice: 'Notatka usunięta!',
            noteDeleteConfirmText: 'Usunąć tę notatkę?',
            planDayOf: 'Dzień {d}/{n}',
            presetPlans: {
                bible_365: { shortName: 'Biblia 365', days: 365 },
                nt_ps_90: { shortName: 'NT + Ps 90', days: 90 },
                nt_90: { shortName: 'NT 90', days: 90 },
                ps_30: { shortName: 'Psalmy 30', days: 30 },
                ot_nt_365: { shortName: 'ST + NT 365', days: 365 },
                chrono_365: { shortName: 'Chronologia 365', days: 365 }
            }
        }
    };

    function normalizeLang(lang) {
        if (lang === 'rus') return 'ru';
        if (LANG_CONFIG[lang]) return lang;
        return 'ukr';
    }

    function normalizeAscii(str) {
        return str
            .toLowerCase()
            .replace(/ł/g, 'l')
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
            .replace(/\./g, '')
            .replace(/[–—]/g, '-')
            .replace(/\s+/g, ' ')
            .trim();
    }

    let searchDebounceTimer = null;
    let saveStateTimer = null;

    function clearSavedSearch() {
        clearTimeout(saveStateTimer);
        saveStateTimer = null;
        localStorage.removeItem('lastSearchResults');
        localStorage.removeItem('lastSearchQuery');
        localStorage.removeItem('lastResultCount');
        localStorage.removeItem('lastSearchLang');
        localStorage.removeItem('lastSearchExact');
        localStorage.removeItem('lastSearchScroll');
        if (window.AppStateStore) window.AppStateStore.persistNow();
    }

    function saveScrollPosition(flushAll) {
        if (window.AppStateStore && !window.AppStateStore.isHydrated() && (!resultsDiv || resultsDiv.innerHTML === '')) {
            return;
        }
        if (resultsDiv && resultsDiv.style.visibility === 'hidden') {
            return;
        }
        const y = Math.round(window.scrollY || window.pageYOffset || document.documentElement.scrollTop || 0);
        localStorage.setItem('lastSearchScroll', String(y));
        if (window.AppStateStore) {
            if (flushAll) {
                window.AppStateStore.persistNow();
            } else {
                window.AppStateStore.schedulePersist(200);
            }
        }
    }

    function restoreScrollPosition(scrollY) {
        if (!(scrollY > 0)) return;
        if ('scrollRestoration' in history) {
            history.scrollRestoration = 'manual';
        }
        if (document.activeElement === searchInput) {
            searchInput.blur();
        }
        window.scrollTo(0, scrollY);
        requestAnimationFrame(() => window.scrollTo(0, scrollY));
    }

    function resetSearchAndFocus() {
        clearTimeout(searchDebounceTimer);
        searchDebounceTimer = null;
        if (searchInput) searchInput.value = '';
        if (resultsDiv) resultsDiv.textContent = '';
        window.updateCounterUI(0);
        document.body.classList.remove('has-results');
        clearSavedSearch();
        if (window.scrollY > 0) window.scrollTo(0, 0);
        if (searchInput) searchInput.focus();
    }

    let lastDisplayedCount = 0;

    function syncSearchClearBtn() {
        if (!searchInputWrap) return;
        const hasText = Boolean(searchInput && searchInput.value.length > 0);
        const hasResults = lastDisplayedCount > 0 || document.body.classList.contains('has-results');
        searchInputWrap.classList.toggle('has-clear', hasText || hasResults);
    }

    if (searchClearBtn) {
        searchClearBtn.onclick = (e) => {
            e.stopPropagation();
            resetSearchAndFocus();
        };
    }

    function syncSimpleCounterAndCopyUI(count) {
        const numericCount = Number.isFinite(count) ? Math.max(0, Math.round(count)) : 0;
        lastDisplayedCount = numericCount;
        const uiCfg = LANG_CONFIG[normalizeLang(window.currentUILang)] || LANG_CONFIG.ukr;
        if (simpleResultTextLabel) {
            simpleResultTextLabel.textContent = (uiCfg.simpleResultText || 'Знайдено: {n}').replace('{n}', String(numericCount));
        }
        if (simpleResultText) {
            simpleResultText.classList.toggle('active', numericCount > 0);
        }
        if (simpleCopyRefsBtn) {
            const hasRefs = numericCount > 0 && Boolean(resultsDiv && resultsDiv.querySelector('.ref'));
            simpleCopyRefsBtn.disabled = !hasRefs;
        }
        if (simpleCopyRefsSub) {
            simpleCopyRefsSub.textContent = numericCount > 0 ? String(numericCount) : '';
        }
        syncSearchClearBtn();
    }

    window.updateCounterUI = (count) => {
        if (countDisplay) {
            countDisplay.textContent = count;
            if (count > 0) {
                countDisplay.classList.add('active');
            } else {
                countDisplay.classList.remove('active');
            }
        }
        syncSimpleCounterAndCopyUI(count);
    };

    const savedSearchLang = localStorage.getItem('lastSearchLang');
    const savedSearchQuery = localStorage.getItem('lastSearchQuery') || '';
    const hasSavedSearch = Boolean(localStorage.getItem('lastSearchResults') || savedSearchQuery.trim().length >= 2);
    window.currentLang = normalizeLang(
        (hasSavedSearch && savedSearchLang)
            ? savedSearchLang
            : (localStorage.getItem('selectedLang') || localStorage.getItem('lastBibleLang') || 'ukr')
    );
    window.currentUILang = normalizeLang(localStorage.getItem('uiLang') || 'ukr');
    window.currentEmptyFile = null;
    window.currentLangData = {};
    const dataCacheByLang = {};
    const searchIndexByLang = {};

    function getSearchIndex(lang, data) {
        if (searchIndexByLang[lang]) return searchIndexByLang[lang];
        const refs = Object.keys(data);
        const len = refs.length;
        const texts = new Array(len);
        const lowerTexts = new Array(len);
        const bookNames = new Array(len);
        for (let i = 0; i < len; i++) {
            const r = refs[i];
            const t = data[r];
            texts[i] = t;
            lowerTexts[i] = t.toLowerCase();
            const colonIdx = r.lastIndexOf(':');
            const spaceIdx = colonIdx !== -1 ? r.lastIndexOf(' ', colonIdx) : r.lastIndexOf(' ');
            bookNames[i] = spaceIdx !== -1 ? r.slice(0, spaceIdx) : '';
        }
        const index = { refs, texts, lowerTexts, bookNames };
        searchIndexByLang[lang] = index;
        return index;
    }

    const maps = {
        ukr: {
            "бут": "Буття", "буття": "Буття",
            "вих": "Вихід", "вихід": "Вихід",
            "лев": "Левит", "левит": "Левит",
            "чис": "Числа", "числа": "Числа",
            "повт": "Повторення Закону", "повторення": "Повторення Закону", "втор": "Повторення Закону",
            "існ": "Ісус Навин", "нав": "Ісус Навин", "ісус навин": "Ісус Навин",
            "суд": "Судді", "суддів": "Судді", "судді": "Судді",
            "рут": "Рут", "рути": "Рут",
            "1сам": "1 Самуїлова", "1самуїлова": "1 Самуїлова", "1 сам": "1 Самуїлова",
            "2сам": "2 Самуїлова", "2самуїлова": "2 Самуїлова", "2 сам": "2 Самуїлова",
            "1цар": "1 Царів", "1царів": "1 Царів", "1 цар": "1 Царів",
            "2цар": "2 Царів", "2царів": "2 Царів", "2 цар": "2 Царів",
            "1хр": "1 Хронік", "1хронік": "1 Хронік", "1 хр": "1 Хронік",
            "2хр": "2 Хронік", "2хронік": "2 Хронік", "2 хр": "2 Хронік",
            "езд": "Ездра", "ездри": "Ездра", "ездра": "Ездра",
            "неем": "Неемія", "неемії": "Неемія", "неемія": "Неемія",
            "ест": "Естер", "естер": "Естер",
            "йов": "Йов", "йова": "Йов",
            "пс": "Псалми", "псалом": "Псалми", "псалми": "Псалми",
            "прип": "Приповісті", "приповістей": "Приповісті", "приповісті": "Приповісті",
            "еккл": "Екклезіяст", "екклезіяст": "Екклезіяст", "екк": "Екклезіяст", "ек": "Екклезіяст", "екл": "Екклезіяст",
            "пісн": "Пісня Над Піснями", "пісня": "Пісня Над Піснями", "пісня пісень": "Пісня Над Піснями", "пісня над піснями": "Пісня Над Піснями",
            "іс": "Ісая", "ісаї": "Ісая", "ісая": "Ісая",
            "єр": "Єремія", "єремії": "Єремія", "єремія": "Єремія",
            "плач": "Плач Єремії", "плач єремії": "Плач Єремії",
            "єзк": "Єзекіїль", "єзек": "Єзекіїль", "єзекіїля": "Єзекіїль", "єзекіїль": "Єзекіїль",
            "дан": "Даниїл", "даниїла": "Даниїл", "даниїл": "Даниїл",
            "ос": "Осія", "осії": "Осія", "осія": "Осія",
            "йоіл": "Йоїл", "йоїл": "Йоїл", "йоіла": "Йоїл", "йоїла": "Йоїл",
            "ам": "Амос", "амоса": "Амос", "амос": "Амос",
            "ов": "Овадія", "овд": "Овадія", "овдій": "Овадія", "овадія": "Овадія", "овадії": "Овадія",
            "йона": "Йона", "йони": "Йона",
            "мих": "Михей", "михея": "Михей", "михей": "Михей",
            "наум": "Наум", "наума": "Наум",
            "авк": "Авакум", "авакума": "Авакум", "авакум": "Авакум",
            "соф": "Софонія", "софонії": "Софонія", "софонія": "Софонія",
            "ог": "Огій", "огія": "Огій", "огій": "Огій",
            "зах": "Захарія", "захарії": "Захарія", "захарія": "Захарія",
            "мал": "Малахія", "малахії": "Малахія", "малахія": "Малахія",
            "мат": "Від Матвія", "матвія": "Від Матвія", "від матвія": "Від Матвія", "мт": "Від Матвія", "мф": "Від Матвія",
            "мар": "Від Марка", "марка": "Від Марка", "від марка": "Від Марка", "мр": "Від Марка", "марк": "Від Марка", "мк": "Від Марка",
            "лук": "Від Луки", "луки": "Від Луки", "від луки": "Від Луки", "лк": "Від Луки",
            "ів": "Від Івана", "івана": "Від Івана", "від івана": "Від Івана",
            "дії": "Дії Апостолів", "дії апостолів": "Дії Апостолів",
            "рим": "До Римлян", "римлянам": "До Римлян", "до римлян": "До Римлян",
            "1кор": "1 до Коринтян", "1коринтянам": "1 до Коринтян", "1 коринтянам": "1 до Коринтян", "1 кор": "1 до Коринтян", "1 до коринтян": "1 до Коринтян",
            "2кор": "2 до Коринтян", "2коринтянам": "2 до Коринтян", "2 коринтянам": "2 до Коринтян", "2 кор": "2 до Коринтян", "2 до коринтян": "2 до Коринтян",
            "гал": "До Галатів", "галатів": "До Галатів", "до галатів": "До Галатів",
            "еф": "До Ефесян", "ефесянам": "До Ефесян", "до ефесян": "До Ефесян",
            "фил": "До Филип'ян", "филип'янам": "До Филип'ян", "до филип'ян": "До Филип'ян", "флп": "До Филип'ян",
            "кол": "До Колосян", "колосянам": "До Колосян", "колосян": "До Колосян", "до колосян": "До Колосян",
            "1сол": "1 до Солунян", "1солунянам": "1 до Солунян", "1 солунянам": "1 до Солунян", "1 сол": "1 до Солунян", "1 до солунян": "1 до Солунян",
            "2сол": "2 до Солунян", "2солунянам": "2 до Солунян", "2 сол": "2 до Солунян", "2 до солунян": "2 до Солунян",
            "1тим": "1 до Тимофія", "1тимофію": "1 до Тимофія", "1 тимофію": "1 до Тимофія", "1 тим": "1 до Тимофія", "1 до тимофія": "1 до Тимофія",
            "2тим": "2 до Тимофія", "2тимофію": "2 до Тимофія", "2 тим": "2 до Тимофія", "2 до тимофія": "2 до Тимофія",
            "тит": "До Тита", "титу": "До Тита", "до тита": "До Тита",
            "флм": "До Филимона", "филимону": "До Филимона", "до филимона": "До Филимона",
            "євр": "До Євреїв", "євреям": "До Євреїв", "до євреїв": "До Євреїв",
            "як": "Якова", "якова": "Якова",
            "1пет": "1 Петра", "1петра": "1 Петра", "1 петра": "1 Петра", "1 пет": "1 Петра",
            "2пет": "2 Петра", "2петра": "2 Петра", "2 петра": "2 Петра", "2 пет": "2 Петра",
            "1ів": "1 Івана", "1івана": "1 Івана", "1 івана": "1 Івана", "1 ів": "1 Івана",
            "2ів": "2 Івана", "2івана": "2 Івана", "2 івана": "2 Івана", "2 ів": "2 Івана",
            "3ів": "3 Івана", "3івана": "3 Івана", "3 івана": "3 Івана", "3 ів": "3 Івана",
            "юди": "Юди", "юд": "Юди",
            "об": "Об'явлення", "об'яв": "Об'явлення", "об'явл": "Об'явлення", "одкр": "Об'явлення", "об'явлення": "Об'явлення"
        },
        ru: {
            "быт": "Бытие", "бытие": "Бытие",
            "исх": "Исход", "исход": "Исход",
            "лев": "Левит", "левит": "Левит",
            "чис": "Числа", "числа": "Числа",
            "втор": "Второзаконие", "второзаконие": "Второзаконие",
            "нав": "Иисус Навин", "иисн": "Иисус Навин", "иисус навин": "Иисус Навин",
            "суд": "Судьи", "судьи": "Судьи",
            "руф": "Руфь", "руфь": "Руфь",
            "1цар": "1 Царств", "1 цар": "1 Царств", "1 царств": "1 Царств",
            "2цар": "2 Царств", "2 цар": "2 Царств", "2 царств": "2 Царств",
            "3цар": "3 Царств", "3 цар": "3 Царств", "3 царств": "3 Царств",
            "4цар": "4 Царств", "4 цар": "4 Царств", "4 царств": "4 Царств",
            "1пар": "1 Паралипоменон", "1 пар": "1 Паралипоменон", "1 паралипоменон": "1 Паралипоменон", "1хр": "1 Паралипоменон",
            "2пар": "2 Паралипоменон", "2 пар": "2 Паралипоменон", "2 паралипоменон": "2 Паралипоменон", "2хр": "2 Паралипоменон",
            "езд": "Ездра", "ездры": "Ездра", "ездра": "Ездра",
            "неем": "Неемия", "неемии": "Неемия", "неемия": "Неемия",
            "есф": "Есфирь", "есфири": "Есфирь", "есфирь": "Есфирь",
            "иов": "Иов", "иова": "Иов",
            "пс": "Псалтирь", "псал": "Псалтирь", "псалтирь": "Псалтирь", "псалом": "Псалтирь",
            "прит": "Притчи", "притчи": "Притчи", "притчей": "Притчи",
            "еккл": "Екклезиаст", "екклезиаст": "Екклезиаст", "екк": "Екклезиаст",
            "песн": "Песнь Песней", "песня": "Песнь Песней", "песнь песней": "Песнь Песней",
            "ис": "Исаия", "исаия": "Исаия", "исаии": "Исаия",
            "иер": "Иеремия", "иеремии": "Иеремия", "иеремия": "Иеремия",
            "плач": "Плач Иеремии", "плач иеремии": "Плач Иеремии",
            "иез": "Иезекииль", "иезекииль": "Иезекииль",
            "дан": "Даниил", "даниила": "Даниил", "даниил": "Даниил",
            "ос": "Осия", "осии": "Осия", "осия": "Осия",
            "иоил": "Иоиль", "иоиля": "Иоиль", "иоиль": "Иоиль",
            "ам": "Амос", "амоса": "Амос", "амос": "Амос",
            "авд": "Авдий", "авдия": "Авдий", "авдий": "Авдий",
            "ион": "Иона", "ионы": "Иона", "иона": "Иона",
            "мих": "Михей", "михея": "Михей", "михей": "Михей",
            "наум": "Наум", "наума": "Наум",
            "авв": "Авакум", "аввакума": "Авакум", "аввакум": "Авакум",
            "соф": "Софония", "софонии": "Софония", "софония": "Софония",
            "агг": "Аггей", "аггея": "Аггей", "аггей": "Аггей",
            "зах": "Захария", "захарии": "Захария", "захария": "Захария",
            "мал": "Малахия", "малахии": "Малахия", "малахия": "Малахия",
            "мф": "Матфея", "матф": "Матфея", "матфея": "Матфея", "мат": "Матфея",
            "мк": "Марка", "марк": "Марка", "марка": "Марка", "мр": "Марка",
            "лк": "Луки", "лук": "Луки", "луки": "Луки",
            "ин": "Иоанна", "иоан": "Иоанна", "иоанна": "Иоанна",
            "деян": "Деяния", "деяния": "Деяния",
            "иак": "Иакова", "иакова": "Иакова", "як": "Иакова",
            "1пет": "1 Петра", "1 пет": "1 Петра", "1 петра": "1 Петра",
            "2пет": "2 Петра", "2 пет": "2 Петра", "2 петра": "2 Петра",
            "1иоан": "1 Иоанна", "1 ин": "1 Иоанна", "1 иоанна": "1 Иоанна",
            "2иоан": "2 Иоанна", "2 ин": "2 Иоанна", "2 иоанна": "2 Иоанна",
            "3иоан": "3 Иоанна", "3 ин": "3 Иоанна", "3 иоанна": "3 Иоанна",
            "иуд": "Иуды", "иуды": "Иуды",
            "рим": "Римлянам", "римлянам": "Римлянам",
            "1кор": "1 Коринфянам", "1 кор": "1 Коринфянам", "1 коринфянам": "1 Коринфянам",
            "2кор": "2 Коринфянам", "2 кор": "2 Коринфянам", "2 коринфянам": "2 Коринфянам",
            "гал": "Галатам", "галатам": "Галатам",
            "еф": "Ефесянам", "ефесянам": "Ефесянам",
            "фил": "Филиппийцам", "филиппийцам": "Филиппийцам", "флп": "Филиппийцам",
            "кол": "Колоссянам", "колоссянам": "Колоссянам",
            "1фес": "1 Фессалоникийцам", "1 фес": "1 Фессалоникийцам", "1 фессалоникийцам": "1 Фессалоникийцам",
            "2фес": "2 Фессалоникийцам", "2 фес": "2 Фессалоникийцам", "2 фессалоникийцам": "2 Фессалоникийцам",
            "1тим": "1 Тимофею", "1 тим": "1 Тимофею", "1 тимофею": "1 Тимофею",
            "2тим": "2 Тимофею", "2 тим": "2 Тимофею", "2 тимофею": "2 Тимофею",
            "тит": "Титу", "титу": "Титу",
            "флм": "Филимону", "филимону": "Филимону",
            "евр": "Евреям", "евреям": "Евреям",
            "откр": "Откровение", "откровение": "Откровение", "отк": "Откровение"
        },
        en: {
            "gen": "Genesis", "ge": "Genesis", "gn": "Genesis", "genesis": "Genesis",
            "ex": "Exodus", "exod": "Exodus", "exo": "Exodus", "exodus": "Exodus",
            "lev": "Leviticus", "le": "Leviticus", "lv": "Leviticus", "leviticus": "Leviticus",
            "num": "Numbers", "nu": "Numbers", "nm": "Numbers", "nb": "Numbers", "numbers": "Numbers",
            "deut": "Deuteronomy", "deu": "Deuteronomy", "dt": "Deuteronomy", "deuteronomy": "Deuteronomy",
            "josh": "Joshua", "jos": "Joshua", "jsh": "Joshua", "joshua": "Joshua",
            "judg": "Judges", "jdg": "Judges", "jg": "Judges", "jdgs": "Judges", "judges": "Judges",
            "ruth": "Ruth", "ru": "Ruth", "rth": "Ruth",
            "1 sam": "1 Samuel", "1sam": "1 Samuel", "1sa": "1 Samuel", "1 samuel": "1 Samuel", "1samuel": "1 Samuel",
            "2 sam": "2 Samuel", "2sam": "2 Samuel", "2sa": "2 Samuel", "2 samuel": "2 Samuel", "2samuel": "2 Samuel",
            "1 kgs": "1 Kings", "1kgs": "1 Kings", "1ki": "1 Kings", "1 kings": "1 Kings", "1kings": "1 Kings",
            "2 kgs": "2 Kings", "2kgs": "2 Kings", "2ki": "2 Kings", "2 kings": "2 Kings", "2kings": "2 Kings",
            "1 chr": "1 Chronicles", "1chr": "1 Chronicles", "1ch": "1 Chronicles", "1 chron": "1 Chronicles", "1 chronicles": "1 Chronicles", "1chronicles": "1 Chronicles",
            "2 chr": "2 Chronicles", "2chr": "2 Chronicles", "2ch": "2 Chronicles", "2 chron": "2 Chronicles", "2 chronicles": "2 Chronicles", "2chronicles": "2 Chronicles",
            "ezra": "Ezra", "ezr": "Ezra",
            "neh": "Nehemiah", "ne": "Nehemiah", "nehemiah": "Nehemiah",
            "esth": "Esther", "est": "Esther", "es": "Esther", "esther": "Esther",
            "job": "Job", "jb": "Job",
            "ps": "Psalms", "psa": "Psalms", "psm": "Psalms", "pss": "Psalms", "psalm": "Psalms", "psalms": "Psalms",
            "prov": "Proverbs", "pro": "Proverbs", "prv": "Proverbs", "pr": "Proverbs", "proverbs": "Proverbs",
            "eccl": "Ecclesiastes", "ecc": "Ecclesiastes", "ec": "Ecclesiastes", "ecclesiastes": "Ecclesiastes",
            "song": "Song of Solomon", "sos": "Song of Solomon", "so": "Song of Solomon", "canticles": "Song of Solomon", "song of solomon": "Song of Solomon", "song of songs": "Song of Solomon",
            "isa": "Isaiah", "is": "Isaiah", "isaiah": "Isaiah",
            "jer": "Jeremiah", "je": "Jeremiah", "jr": "Jeremiah", "jeremiah": "Jeremiah",
            "lam": "Lamentations", "la": "Lamentations", "lamentations": "Lamentations",
            "ezek": "Ezekiel", "eze": "Ezekiel", "ezk": "Ezekiel", "ezekiel": "Ezekiel",
            "dan": "Daniel", "da": "Daniel", "dn": "Daniel", "daniel": "Daniel",
            "hos": "Hosea", "ho": "Hosea", "hosea": "Hosea",
            "joel": "Joel", "joe": "Joel", "jl": "Joel",
            "amos": "Amos", "am": "Amos",
            "obad": "Obadiah", "ob": "Obadiah", "obadiah": "Obadiah",
            "jonah": "Jonah", "jon": "Jonah", "jnh": "Jonah",
            "mic": "Micah", "mc": "Micah", "micah": "Micah",
            "nah": "Nahum", "na": "Nahum", "nahum": "Nahum",
            "hab": "Habakkuk", "hb": "Habakkuk", "habakkuk": "Habakkuk",
            "zeph": "Zephaniah", "zep": "Zephaniah", "zp": "Zephaniah", "zephaniah": "Zephaniah",
            "hag": "Haggai", "hg": "Haggai", "haggai": "Haggai",
            "zech": "Zechariah", "zec": "Zechariah", "zc": "Zechariah", "zechariah": "Zechariah",
            "mal": "Malachi", "ml": "Malachi", "malachi": "Malachi",
            "matt": "Matthew", "mat": "Matthew", "mt": "Matthew", "matthew": "Matthew",
            "mark": "Mark", "mrk": "Mark", "mk": "Mark", "mr": "Mark",
            "luke": "Luke", "luk": "Luke", "lk": "Luke",
            "john": "John", "jn": "John", "jhn": "John",
            "acts": "Acts", "act": "Acts", "ac": "Acts",
            "rom": "Romans", "ro": "Romans", "rm": "Romans", "romans": "Romans",
            "1 cor": "1 Corinthians", "1cor": "1 Corinthians", "1co": "1 Corinthians", "1 corinthians": "1 Corinthians", "1corinthians": "1 Corinthians",
            "2 cor": "2 Corinthians", "2cor": "2 Corinthians", "2co": "2 Corinthians", "2 corinthians": "2 Corinthians", "2corinthians": "2 Corinthians",
            "gal": "Galatians", "ga": "Galatians", "galatians": "Galatians",
            "eph": "Ephesians", "ephes": "Ephesians", "ephesians": "Ephesians",
            "phil": "Philippians", "php": "Philippians", "pp": "Philippians", "philippians": "Philippians",
            "col": "Colossians", "co": "Colossians", "colossians": "Colossians",
            "1 thess": "1 Thessalonians", "1thess": "1 Thessalonians", "1th": "1 Thessalonians", "1 thes": "1 Thessalonians", "1thessalonians": "1 Thessalonians", "1 thessalonians": "1 Thessalonians",
            "2 thess": "2 Thessalonians", "2thess": "2 Thessalonians", "2th": "2 Thessalonians", "2 thes": "2 Thessalonians", "2thessalonians": "2 Thessalonians", "2 thessalonians": "2 Thessalonians",
            "1 tim": "1 Timothy", "1tim": "1 Timothy", "1ti": "1 Timothy", "1 timothy": "1 Timothy", "1timothy": "1 Timothy",
            "2 tim": "2 Timothy", "2tim": "2 Timothy", "2ti": "2 Timothy", "2 timothy": "2 Timothy", "2timothy": "2 Timothy",
            "titus": "Titus", "tit": "Titus", "ti": "Titus",
            "phlm": "Philemon", "phm": "Philemon", "pm": "Philemon", "philemon": "Philemon",
            "heb": "Hebrews", "hebrews": "Hebrews",
            "jas": "James", "jam": "James", "jm": "James", "james": "James",
            "1 pet": "1 Peter", "1pet": "1 Peter", "1pe": "1 Peter", "1pt": "1 Peter", "1 peter": "1 Peter", "1peter": "1 Peter",
            "2 pet": "2 Peter", "2pet": "2 Peter", "2pe": "2 Peter", "2pt": "2 Peter", "2 peter": "2 Peter", "2peter": "2 Peter",
            "1 john": "1 John", "1john": "1 John", "1jn": "1 John", "1jo": "1 John", "1 jn": "1 John",
            "2 john": "2 John", "2john": "2 John", "2jn": "2 John", "2jo": "2 John", "2 jn": "2 John",
            "3 john": "3 John", "3john": "3 John", "3jn": "3 John", "3jo": "3 John", "3 jn": "3 John",
            "jude": "Jude", "jud": "Jude", "jd": "Jude",
            "rev": "Revelation", "re": "Revelation", "apoc": "Revelation", "revelation": "Revelation"
        },
        es: {
            "gen": "Génesis", "gn": "Génesis", "gén": "Génesis", "génesis": "Génesis", "genesis": "Génesis",
            "ex": "Éxodo", "éx": "Éxodo", "exo": "Éxodo", "exod": "Éxodo", "éxodo": "Éxodo", "exodo": "Éxodo",
            "lev": "Levítico", "lv": "Levítico", "levítico": "Levítico", "levitico": "Levítico",
            "num": "Números", "nm": "Números", "núm": "Números", "números": "Números", "numeros": "Números",
            "deut": "Deuteronomio", "dt": "Deuteronomio", "deuteronomio": "Deuteronomio",
            "jos": "Josué", "josué": "Josué", "josue": "Josué",
            "jue": "Jueces", "jueces": "Jueces", "jc": "Jueces",
            "rut": "Rut", "rt": "Rut",
            "1 sam": "1 Samuel", "1sam": "1 Samuel", "1s": "1 Samuel", "1 s": "1 Samuel", "1 samuel": "1 Samuel", "1samuel": "1 Samuel",
            "2 sam": "2 Samuel", "2sam": "2 Samuel", "2s": "2 Samuel", "2 s": "2 Samuel", "2 samuel": "2 Samuel", "2samuel": "2 Samuel",
            "1 rey": "1 Reyes", "1rey": "1 Reyes", "1r": "1 Reyes", "1 r": "1 Reyes", "1 reyes": "1 Reyes", "1reyes": "1 Reyes",
            "2 rey": "2 Reyes", "2rey": "2 Reyes", "2r": "2 Reyes", "2 r": "2 Reyes", "2 reyes": "2 Reyes", "2reyes": "2 Reyes",
            "1 cr": "1 Crónicas", "1cr": "1 Crónicas", "1 cro": "1 Crónicas", "1crónicas": "1 Crónicas", "1 crónicas": "1 Crónicas", "1 cronicas": "1 Crónicas", "1cronicas": "1 Crónicas",
            "2 cr": "2 Crónicas", "2cr": "2 Crónicas", "2 cro": "2 Crónicas", "2crónicas": "2 Crónicas", "2 crónicas": "2 Crónicas", "2 cronicas": "2 Crónicas", "2cronicas": "2 Crónicas",
            "esd": "Esdras", "esdras": "Esdras",
            "neh": "Nehemías", "ne": "Nehemías", "nehemías": "Nehemías", "nehemias": "Nehemías",
            "est": "Esther", "ester": "Esther", "esther": "Esther",
            "job": "Job", "jb": "Job",
            "sal": "Salmos", "sl": "Salmos", "salmo": "Salmos", "salmos": "Salmos",
            "prov": "Proverbios", "pr": "Proverbios", "pro": "Proverbios", "proverbios": "Proverbios",
            "ecl": "Ecclesiastés", "ec": "Ecclesiastés", "eclesiastés": "Ecclesiastés", "eclesiastes": "Ecclesiastés", "ecclesiastés": "Ecclesiastés", "ecclesiastes": "Ecclesiastés",
            "cant": "Canción de canciones", "cnt": "Canción de canciones", "cantar": "Canción de canciones", "cantares": "Canción de canciones", "canción de canciones": "Canción de canciones", "cancion de canciones": "Canción de canciones",
            "is": "Isaías", "isa": "Isaías", "isaías": "Isaías", "isaias": "Isaías",
            "jer": "Jeremías", "jr": "Jeremías", "jeremías": "Jeremías", "jeremias": "Jeremías",
            "lam": "Lamentaciones", "lm": "Lamentaciones", "lamentaciones": "Lamentaciones",
            "ez": "Ezequiel", "eze": "Ezequiel", "ezeq": "Ezequiel", "ezequiel": "Ezequiel",
            "dan": "Daniel", "dn": "Daniel", "daniel": "Daniel",
            "os": "Oseas", "oseas": "Oseas",
            "joel": "Joel", "jl": "Joel",
            "am": "Amós", "amós": "Amós", "amos": "Amós",
            "abd": "Abdías", "abdías": "Abdías", "abdias": "Abdías",
            "jon": "Jonás", "jonás": "Jonás", "jonas": "Jonás",
            "miq": "Miqueas", "mi": "Miqueas", "miqueas": "Miqueas",
            "nah": "Nahum", "na": "Nahum", "nahum": "Nahum", "nahúm": "Nahum",
            "hab": "Habacuc", "habacuc": "Habacuc",
            "sof": "Sofonías", "sofonías": "Sofonías", "sofonias": "Sofonías",
            "hag": "Haggeo", "ag": "Haggeo", "ageo": "Haggeo", "hageo": "Haggeo", "haggeo": "Haggeo",
            "zac": "Zacarías", "zc": "Zacarías", "zacarías": "Zacarías", "zacarias": "Zacarías",
            "mal": "Malaquías", "ml": "Malaquías", "malaquías": "Malaquías", "malaquias": "Malaquías",
            "mat": "Mateo", "mt": "Mateo", "mateo": "Mateo",
            "mar": "Marcos", "mc": "Marcos", "mr": "Marcos", "marcos": "Marcos",
            "luc": "Lucas", "lc": "Lucas", "lucas": "Lucas",
            "juan": "Juan", "jn": "Juan",
            "hch": "Hechos", "hech": "Hechos", "hechos": "Hechos",
            "rom": "Romanos", "ro": "Romanos", "rm": "Romanos", "romanos": "Romanos",
            "1 cor": "1 Corintios", "1cor": "1 Corintios", "1co": "1 Corintios", "1 corintios": "1 Corintios", "1corintios": "1 Corintios",
            "2 cor": "2 Corintios", "2cor": "2 Corintios", "2co": "2 Corintios", "2 corintios": "2 Corintios", "2corintios": "2 Corintios",
            "gal": "Gálatas", "gál": "Gálatas", "gálatas": "Gálatas", "galatas": "Gálatas",
            "ef": "Efesios", "efesios": "Efesios",
            "fil": "Filipenses", "flp": "Filipenses", "filipenses": "Filipenses",
            "col": "Colosenses", "colosenses": "Colosenses",
            "1 tes": "1 Tesalonicenses", "1tes": "1 Tesalonicenses", "1ts": "1 Tesalonicenses", "1 tesalonicenses": "1 Tesalonicenses", "1tesalonicenses": "1 Tesalonicenses",
            "2 tes": "2 Tesalonicenses", "2tes": "2 Tesalonicenses", "2ts": "2 Tesalonicenses", "2 tesalonicenses": "2 Tesalonicenses", "2tesalonicenses": "2 Tesalonicenses",
            "1 tim": "1 Timoteo", "1tim": "1 Timoteo", "1ti": "1 Timoteo", "1 timoteo": "1 Timoteo", "1timoteo": "1 Timoteo",
            "2 tim": "2 Timoteo", "2tim": "2 Timoteo", "2ti": "2 Timoteo", "2 timoteo": "2 Timoteo", "2timoteo": "2 Timoteo",
            "tit": "Tito", "tito": "Tito",
            "flm": "Filemón", "filemón": "Filemón", "filemon": "Filemón",
            "heb": "Hebreos", "hebreos": "Hebreos",
            "sant": "Santiago", "stg": "Santiago", "santiago": "Santiago",
            "1 ped": "1 Pedro", "1ped": "1 Pedro", "1p": "1 Pedro", "1 p": "1 Pedro", "1 pedro": "1 Pedro", "1pedro": "1 Pedro",
            "2 ped": "2 Pedro", "2ped": "2 Pedro", "2p": "2 Pedro", "2 p": "2 Pedro", "2 pedro": "2 Pedro", "2pedro": "2 Pedro",
            "1 jn": "1 Juan", "1jn": "1 Juan", "1 juan": "1 Juan", "1juan": "1 Juan",
            "2 jn": "2 Juan", "2jn": "2 Juan", "2 juan": "2 Juan", "2juan": "2 Juan",
            "3 jn": "3 Juan", "3jn": "3 Juan", "3 juan": "3 Juan", "3juan": "3 Juan",
            "jud": "Judas", "judas": "Judas",
            "ap": "Revelación", "apoc": "Revelación", "apocalipsis": "Revelación", "rev": "Revelación", "revelación": "Revelación", "revelacion": "Revelación"
        },
        pl: {
            "rdz": "1 Mojżeszowa – Rodzaju", "rodzaju": "1 Mojżeszowa – Rodzaju", "1 moj": "1 Mojżeszowa – Rodzaju", "1moj": "1 Mojżeszowa – Rodzaju", "1 mojzeszowa": "1 Mojżeszowa – Rodzaju", "1 mojżeszowa": "1 Mojżeszowa – Rodzaju", "1 mojzeszowa - rodzaju": "1 Mojżeszowa – Rodzaju", "1 mojżeszowa – rodzaju": "1 Mojżeszowa – Rodzaju",
            "wyj": "2 Mojżeszowa - Wyjścia", "wj": "2 Mojżeszowa - Wyjścia", "wyjscia": "2 Mojżeszowa - Wyjścia", "wyjścia": "2 Mojżeszowa - Wyjścia", "2 moj": "2 Mojżeszowa - Wyjścia", "2moj": "2 Mojżeszowa - Wyjścia", "2 mojzeszowa": "2 Mojżeszowa - Wyjścia", "2 mojżeszowa": "2 Mojżeszowa - Wyjścia", "2 mojzeszowa - wyjscia": "2 Mojżeszowa - Wyjścia", "2 mojżeszowa - wyjścia": "2 Mojżeszowa - Wyjścia",
            "kpl": "3 Mojżeszowa - Kapłańska", "kpł": "3 Mojżeszowa - Kapłańska", "kaplanska": "3 Mojżeszowa - Kapłańska", "kapłańska": "3 Mojżeszowa - Kapłańska", "3 moj": "3 Mojżeszowa - Kapłańska", "3moj": "3 Mojżeszowa - Kapłańska", "3 mojzeszowa": "3 Mojżeszowa - Kapłańska", "3 mojżeszowa": "3 Mojżeszowa - Kapłańska", "3 mojzeszowa - kaplanska": "3 Mojżeszowa - Kapłańska", "3 mojżeszowa - kapłańska": "3 Mojżeszowa - Kapłańska",
            "lb": "4 Mojżeszowa - Liczb", "liczb": "4 Mojżeszowa - Liczb", "4 moj": "4 Mojżeszowa - Liczb", "4moj": "4 Mojżeszowa - Liczb", "4 mojzeszowa": "4 Mojżeszowa - Liczb", "4 mojżeszowa": "4 Mojżeszowa - Liczb", "4 mojzeszowa - liczb": "4 Mojżeszowa - Liczb", "4 mojżeszowa - liczb": "4 Mojżeszowa - Liczb",
            "pwt": "5 Mojżeszowa - Powtórzonego Prawa", "powtorzonego prawa": "5 Mojżeszowa - Powtórzonego Prawa", "powtórzonego prawa": "5 Mojżeszowa - Powtórzonego Prawa", "5 moj": "5 Mojżeszowa - Powtórzonego Prawa", "5moj": "5 Mojżeszowa - Powtórzonego Prawa", "5 mojzeszowa": "5 Mojżeszowa - Powtórzonego Prawa", "5 mojżeszowa": "5 Mojżeszowa - Powtórzonego Prawa", "5 mojzeszowa - powtorzonego prawa": "5 Mojżeszowa - Powtórzonego Prawa", "5 mojżeszowa - powtórzonego prawa": "5 Mojżeszowa - Powtórzonego Prawa",
            "joz": "Jozuego", "jozuego": "Jozuego",
            "sdz": "Sędziów", "sedz": "Sędziów", "sędz": "Sędziów", "sedziow": "Sędziów", "sędziów": "Sędziów",
            "rut": "Ruty", "rt": "Ruty", "ruty": "Ruty",
            "1 sm": "1. Samuelowa", "1sm": "1. Samuelowa", "1 sam": "1. Samuelowa", "1sam": "1. Samuelowa", "1 samuelowa": "1. Samuelowa", "1. samuelowa": "1. Samuelowa", "1samuelowa": "1. Samuelowa",
            "2 sm": "2. Samuelowa", "2sm": "2. Samuelowa", "2 sam": "2. Samuelowa", "2sam": "2. Samuelowa", "2 samuelowa": "2. Samuelowa", "2. samuelowa": "2. Samuelowa", "2samuelowa": "2. Samuelowa",
            "1 krl": "1. Królewska", "1krl": "1. Królewska", "1 krol": "1. Królewska", "1 król": "1. Królewska", "1 krolewska": "1. Królewska", "1 królewska": "1. Królewska", "1. królewska": "1. Królewska",
            "2 krl": "2. Królewska", "2krl": "2. Królewska", "2 krol": "2. Królewska", "2 król": "2. Królewska", "2 krolewska": "2. Królewska", "2 królewska": "2. Królewska", "2. królewska": "2. Królewska",
            "1 krn": "1. Kronik", "1krn": "1. Kronik", "1 kron": "1. Kronik", "1 kronik": "1. Kronik", "1. kronik": "1. Kronik", "1kronik": "1. Kronik",
            "2 krn": "2. Kronik", "2krn": "2. Kronik", "2 kron": "2. Kronik", "2 kronik": "2. Kronik", "2. kronik": "2. Kronik", "2kronik": "2. Kronik",
            "ezd": "Ezdraszowa", "ezdr": "Ezdraszowa", "ezdrasza": "Ezdraszowa", "ezdraszowa": "Ezdraszowa",
            "ne": "Nehemijaszowa", "neh": "Nehemijaszowa", "nehemiasza": "Nehemijaszowa", "nehemijaszowa": "Nehemijaszowa",
            "est": "Estery", "estery": "Estery",
            "hi": "Ijobowa", "hioba": "Ijobowa", "ijob": "Ijobowa", "ijobowa": "Ijobowa", "job": "Ijobowa",
            "ps": "Psalmów", "psalm": "Psalmów", "psalmy": "Psalmów", "psalmow": "Psalmów", "psalmów": "Psalmów",
            "prz": "Przypowieści Salomonowych", "przyp": "Przypowieści Salomonowych", "przypowiesci": "Przypowieści Salomonowych", "przypowieści": "Przypowieści Salomonowych", "przypowiesci salomonowych": "Przypowieści Salomonowych", "przypowieści salomonowych": "Przypowieści Salomonowych",
            "kzn": "Kaznodziei Salomona", "kazn": "Kaznodziei Salomona", "kaznodziei": "Kaznodziei Salomona", "kaznodziei salomona": "Kaznodziei Salomona", "koh": "Kaznodziei Salomona",
            "pnp": "Pieśń Salomona", "piesn": "Pieśń Salomona", "pieśń": "Pieśń Salomona", "piesn salomona": "Pieśń Salomona", "pieśń salomona": "Pieśń Salomona",
            "iz": "Izajasz", "izajasza": "Izajasz", "izajasz": "Izajasz",
            "jr": "Jeremijasz", "jer": "Jeremijasz", "jeremiasza": "Jeremijasz", "jeremijasz": "Jeremijasz",
            "lm": "Treny Jeremijaszowe", "treny": "Treny Jeremijaszowe", "treny jeremijaszowe": "Treny Jeremijaszowe",
            "ez": "Ezechyjel", "ezech": "Ezechyjel", "ezechiela": "Ezechyjel", "ezechyjel": "Ezechyjel",
            "dn": "Danijel", "dan": "Danijel", "daniela": "Danijel", "danijel": "Danijel",
            "oz": "Ozeasza", "ozeasza": "Ozeasza",
            "jl": "Joel", "joela": "Joel", "joel": "Joel",
            "am": "Amos", "amosa": "Amos", "amos": "Amos",
            "ab": "Abdyjasz", "abd": "Abdyjasz", "abdiasza": "Abdyjasz", "abdyjasz": "Abdyjasz",
            "jon": "Jonasz", "jonasza": "Jonasz", "jonasz": "Jonasz",
            "mi": "Micheasz", "mich": "Micheasz", "micheasza": "Micheasz", "micheasz": "Micheasz",
            "na": "Nahum", "nah": "Nahum", "nahuma": "Nahum", "nahum": "Nahum",
            "ha": "Abakuk", "hab": "Abakuk", "abakuka": "Abakuk", "abakuk": "Abakuk", "habakuk": "Abakuk",
            "so": "Sofonijasz", "sof": "Sofonijasz", "sofoniasza": "Sofonijasz", "sofonijasz": "Sofonijasz",
            "ag": "Aggieusz", "agg": "Aggieusz", "aggeusza": "Aggieusz", "aggieusz": "Aggieusz",
            "za": "Zacharyjasz", "zach": "Zacharyjasz", "zachariasza": "Zacharyjasz", "zacharyjasz": "Zacharyjasz",
            "ml": "Malachyjasz", "mal": "Malachyjasz", "malachiasza": "Malachyjasz", "malachyjasz": "Malachyjasz",
            "mt": "Mateusza", "mat": "Mateusza", "mateusza": "Mateusza",
            "mk": "Marka", "mar": "Marka", "marka": "Marka",
            "lk": "Łukasza", "łk": "Łukasza", "luk": "Łukasza", "łuk": "Łukasza", "lukasza": "Łukasza", "łukasza": "Łukasza",
            "j": "Jana", "jn": "Jana", "jana": "Jana",
            "dz": "Dzieje Apostolskie", "dzieje": "Dzieje Apostolskie", "dzieje apostolskie": "Dzieje Apostolskie",
            "rz": "Rzymian", "rzym": "Rzymian", "rzymian": "Rzymian",
            "1 kor": "1. Koryntów", "1kor": "1. Koryntów", "1 koryntow": "1. Koryntów", "1 koryntów": "1. Koryntów", "1. koryntów": "1. Koryntów",
            "2 kor": "2. Koryntów", "2kor": "2. Koryntów", "2 koryntow": "2. Koryntów", "2 koryntów": "2. Koryntów", "2. koryntów": "2. Koryntów",
            "ga": "Galatów", "gal": "Galatów", "galatow": "Galatów", "galatów": "Galatów",
            "ef": "Efezów", "efezow": "Efezów", "efezów": "Efezów", "efezjan": "Efezów",
            "flp": "Filipensów", "fil": "Filipensów", "filipensow": "Filipensów", "filipensów": "Filipensów", "filipian": "Filipensów",
            "kol": "Kolosensów", "kolosensow": "Kolosensów", "kolosensów": "Kolosensów", "kolosan": "Kolosensów",
            "1 tes": "1. Tesalonicensów", "1tes": "1. Tesalonicensów", "1 tesalonicensow": "1. Tesalonicensów", "1 tesalonicensów": "1. Tesalonicensów", "1. tesalonicensów": "1. Tesalonicensów",
            "2 tes": "2. Tesalonicensów", "2tes": "2. Tesalonicensów", "2 tesalonicensow": "2. Tesalonicensów", "2 tesalonicensów": "2. Tesalonicensów", "2. tesalonicensów": "2. Tesalonicensów",
            "1 tm": "1. Tymoteusza", "1tm": "1. Tymoteusza", "1 tym": "1. Tymoteusza", "1tym": "1. Tymoteusza", "1 tymoteusza": "1. Tymoteusza", "1. tymoteusza": "1. Tymoteusza",
            "2 tm": "2. Tymoteusza", "2tm": "2. Tymoteusza", "2 tym": "2. Tymoteusza", "2tym": "2. Tymoteusza", "2 tymoteusza": "2. Tymoteusza", "2. tymoteusza": "2. Tymoteusza",
            "tt": "Tytusa", "tyt": "Tytusa", "tytusa": "Tytusa",
            "flm": "Filemona", "filemona": "Filemona",
            "hbr": "Żydów", "hebr": "Żydów", "zydow": "Żydów", "żydów": "Żydów",
            "jk": "Jakóba", "jak": "Jakóba", "jakuba": "Jakóba", "jakoba": "Jakóba", "jakóba": "Jakóba",
            "1 p": "1. Piotra", "1p": "1. Piotra", "1 pt": "1. Piotra", "1pt": "1. Piotra", "1 piotra": "1. Piotra", "1. piotra": "1. Piotra",
            "2 p": "2. Piotra", "2p": "2. Piotra", "2 pt": "2. Piotra", "2pt": "2. Piotra", "2 piotra": "2. Piotra", "2. piotra": "2. Piotra",
            "1 j": "1. Jana", "1j": "1. Jana", "1 jn": "1. Jana", "1jn": "1. Jana", "1 jana": "1. Jana", "1. jana": "1. Jana",
            "2 j": "2. Jana", "2j": "2. Jana", "2 jn": "2. Jana", "2jn": "2. Jana", "2 jana": "2. Jana", "2. jana": "2. Jana",
            "jud": "Judasa", "judy": "Judasa", "judasa": "Judasa",
            "ap": "Objawienie Jana", "obj": "Objawienie Jana", "objawienie": "Objawienie Jana", "objawienie jana": "Objawienie Jana"
        }
    };

    const normalizedMaps = {};
    for (const [lang, mapObj] of Object.entries(maps)) {
        normalizedMaps[lang] = {};
        for (const [k, v] of Object.entries(mapObj)) {
            normalizedMaps[lang][k] = v;
            normalizedMaps[lang][normalizeAscii(k)] = v;
        }
    }

    function lookupBook(rawBook, lang) {
        const directKey = rawBook.trim().toLowerCase().replace(/\.$/, '').replace(/\s+/g, ' ');
        const langMap = maps[lang];
        if (langMap && langMap[directKey]) return langMap[directKey];
        const normKey = normalizeAscii(rawBook);
        const normMap = normalizedMaps[lang];
        return normMap ? normMap[normKey] || null : null;
    }

    const BOOKS = [
        { ukr: "Буття", ru: "Бытие", en: "Genesis", es: "Génesis", pl: "1 Mojżeszowa – Rodzaju" },
        { ukr: "Вихід", ru: "Исход", en: "Exodus", es: "Éxodo", pl: "2 Mojżeszowa - Wyjścia" },
        { ukr: "Левит", ru: "Левит", en: "Leviticus", es: "Levítico", pl: "3 Mojżeszowa - Kapłańska" },
        { ukr: "Числа", ru: "Числа", en: "Numbers", es: "Números", pl: "4 Mojżeszowa - Liczb" },
        { ukr: "Повторення Закону", ru: "Второзаконие", en: "Deuteronomy", es: "Deuteronomio", pl: "5 Mojżeszowa - Powtórzonego Prawa" },
        { ukr: "Ісус Навин", ru: "Иисус Навин", en: "Joshua", es: "Josué", pl: "Jozuego" },
        { ukr: "Судді", ru: "Судьи", en: "Judges", es: "Jueces", pl: "Sędziów" },
        { ukr: "Рут", ru: "Руфь", en: "Ruth", es: "Rut", pl: "Ruty" },
        { ukr: "1 Самуїлова", ru: "1 Царств", en: "1 Samuel", es: "1 Samuel", pl: "1. Samuelowa" },
        { ukr: "2 Самуїлова", ru: "2 Царств", en: "2 Samuel", es: "2 Samuel", pl: "2. Samuelowa" },
        { ukr: "1 Царів", ru: "3 Царств", en: "1 Kings", es: "1 Reyes", pl: "1. Królewska" },
        { ukr: "2 Царів", ru: "4 Царств", en: "2 Kings", es: "2 Reyes", pl: "2. Królewska" },
        { ukr: "1 Хронік", ru: "1 Паралипоменон", en: "1 Chronicles", es: "1 Crónicas", pl: "1. Kronik" },
        { ukr: "2 Хронік", ru: "2 Паралипоменон", en: "2 Chronicles", es: "2 Crónicas", pl: "2. Kronik" },
        { ukr: "Ездра", ru: "Ездра", en: "Ezra", es: "Esdras", pl: "Ezdraszowa" },
        { ukr: "Неемія", ru: "Неемия", en: "Nehemiah", es: "Nehemías", pl: "Nehemijaszowa" },
        { ukr: "Естер", ru: "Есфирь", en: "Esther", es: "Esther", pl: "Estery" },
        { ukr: "Йов", ru: "Иов", en: "Job", es: "Job", pl: "Ijobowa" },
        { ukr: "Псалми", ru: "Псалтирь", en: "Psalms", es: "Salmos", pl: "Psalmów" },
        { ukr: "Приповісті", ru: "Притчи", en: "Proverbs", es: "Proverbios", pl: "Przypowieści Salomonowych" },
        { ukr: "Екклезіяст", ru: "Екклезиаст", en: "Ecclesiastes", es: "Ecclesiastés", pl: "Kaznodziei Salomona" },
        { ukr: "Пісня Над Піснями", ru: "Песнь Песней", en: "Song of Solomon", es: "Canción de canciones", pl: "Pieśń Salomona" },
        { ukr: "Ісая", ru: "Исаия", en: "Isaiah", es: "Isaías", pl: "Izajasz" },
        { ukr: "Єремія", ru: "Иеремия", en: "Jeremiah", es: "Jeremías", pl: "Jeremijasz" },
        { ukr: "Плач Єремії", ru: "Плач Иеремии", en: "Lamentations", es: "Lamentaciones", pl: "Treny Jeremijaszowe" },
        { ukr: "Єзекіїль", ru: "Иезекииль", en: "Ezekiel", es: "Ezequiel", pl: "Ezechyjel" },
        { ukr: "Даниїл", ru: "Даниил", en: "Daniel", es: "Daniel", pl: "Danijel" },
        { ukr: "Осія", ru: "Осия", en: "Hosea", es: "Oseas", pl: "Ozeasza" },
        { ukr: "Йоїл", ru: "Иоиль", en: "Joel", es: "Joel", pl: "Joel" },
        { ukr: "Амос", ru: "Амос", en: "Amos", es: "Amós", pl: "Amos" },
        { ukr: "Овадія", ru: "Авдий", en: "Obadiah", es: "Abdías", pl: "Abdyjasz" },
        { ukr: "Йона", ru: "Ион", en: "Jonah", es: "Jonás", pl: "Jonasz" },
        { ukr: "Михей", ru: "Михей", en: "Micah", es: "Miqueas", pl: "Micheasz" },
        { ukr: "Наум", ru: "Наум", en: "Nahum", es: "Nahum", pl: "Nahum" },
        { ukr: "Авакум", ru: "Аввакум", en: "Habakkuk", es: "Habacuc", pl: "Abakuk" },
        { ukr: "Софонія", ru: "Софония", en: "Zephaniah", es: "Sofonías", pl: "Sofonijasz" },
        { ukr: "Огій", ru: "Аггей", en: "Haggai", es: "Haggeo", pl: "Aggieusz" },
        { ukr: "Захарія", ru: "Захария", en: "Zechariah", es: "Zacarías", pl: "Zacharyjasz" },
        { ukr: "Малахія", ru: "Малахия", en: "Malachi", es: "Malaquías", pl: "Malachyjasz" },
        { ukr: "Від Матвія", ru: "Матфея", en: "Matthew", es: "Mateo", pl: "Mateusza" },
        { ukr: "Від Марка", ru: "Марка", en: "Mark", es: "Marcos", pl: "Marka" },
        { ukr: "Від Луки", ru: "Луки", en: "Luke", es: "Lucas", pl: "Łukasza" },
        { ukr: "Від Івана", ru: "Иоанна", en: "John", es: "Juan", pl: "Jana" },
        { ukr: "Дії Апостолів", ru: "Деяния", en: "Acts", es: "Hechos", pl: "Dzieje Apostolskie" },
        { ukr: "До Римлян", ru: "Римлянам", en: "Romans", es: "Romanos", pl: "Rzymian" },
        { ukr: "1 до Коринтян", ru: "1 Коринфянам", en: "1 Corinthians", es: "1 Corintios", pl: "1. Koryntów" },
        { ukr: "2 до Коринтян", ru: "2 Коринфянам", en: "2 Corinthians", es: "2 Corintios", pl: "2. Koryntów" },
        { ukr: "До Галатів", ru: "Галатам", en: "Galatians", es: "Gálatas", pl: "Galatów" },
        { ukr: "До Ефесян", ru: "Ефесянам", en: "Ephesians", es: "Efesios", pl: "Efezów" },
        { ukr: "До Филип'ян", ru: "Филиппийцам", en: "Philippians", es: "Filipenses", pl: "Filipensów" },
        { ukr: "До Колосян", ru: "Колоссянам", en: "Colossians", es: "Colosenses", pl: "Kolosensów" },
        { ukr: "1 до Солунян", ru: "1 Фессалоникийцам", en: "1 Thessalonians", es: "1 Tesalonicenses", pl: "1. Tesalonicensów" },
        { ukr: "2 до Солунян", ru: "2 Фессалоникийцам", en: "2 Thessalonians", es: "2 Tesalonicenses", pl: "2. Tesalonicensów" },
        { ukr: "1 до Тимофія", ru: "1 Тимофею", en: "1 Timothy", es: "1 Timoteo", pl: "1. Tymoteusza" },
        { ukr: "2 до Тимофія", ru: "2 Тимофею", en: "2 Timothy", es: "2 Timoteo", pl: "2. Tymoteusza" },
        { ukr: "До Тита", ru: "Титу", en: "Titus", es: "Tito", pl: "Tytusa" },
        { ukr: "До Филимона", ru: "Филимону", en: "Philemon", es: "Filemón", pl: "Filemona" },
        { ukr: "До Євреїв", ru: "Евреям", en: "Hebrews", es: "Hebreos", pl: "Żydów" },
        { ukr: "Якова", ru: "Иакова", en: "James", es: "Santiago", pl: "Jakóba" },
        { ukr: "1 Петра", ru: "1 Петра", en: "1 Peter", es: "1 Pedro", pl: "1. Piotra" },
        { ukr: "2 Петра", ru: "2 Петра", en: "2 Peter", es: "2 Pedro", pl: "2. Piotra" },
        { ukr: "1 Івана", ru: "1 Иоанна", en: "1 John", es: "1 Juan", pl: "1. Jana" },
        { ukr: "2 Івана", ru: "2 Иоанна", en: "2 John", es: "2 Juan", pl: "2. Jana" },
        { ukr: "3 Івана", ru: "3 Иоанна", en: "3 John", es: "3 Juan", pl: "3. Jana" },
        { ukr: "Юди", ru: "Иуды", en: "Jude", es: "Judas", pl: "Judasa" },
        { ukr: "Об'явлення", ru: "Откровение", en: "Revelation", es: "Revelación", pl: "Objawienie Jana" }
    ];

    const BOOK_ABBR = [
        { ukr: "Бут", ru: "Быт", en: "Gen", es: "Gén", pl: "Rdz" },
        { ukr: "Вих", ru: "Исх", en: "Exod", es: "Éxo", pl: "Wj" },
        { ukr: "Лев", ru: "Лев", en: "Lev", es: "Lev", pl: "Kpł" },
        { ukr: "Чис", ru: "Чис", en: "Num", es: "Núm", pl: "Lb" },
        { ukr: "Повт", ru: "Втор", en: "Deut", es: "Deut", pl: "Pwt" },
        { ukr: "Іс.Н", ru: "Нав", en: "Josh", es: "Jos", pl: "Joz" },
        { ukr: "Суд", ru: "Суд", en: "Judg", es: "Jue", pl: "Sdz" },
        { ukr: "Рут", ru: "Руф", en: "Ruth", es: "Rut", pl: "Rt" },
        { ukr: "1Сам", ru: "1Цар", en: "1Sam", es: "1Sam", pl: "1Sm" },
        { ukr: "2Сам", ru: "2Цар", en: "2Sam", es: "2Sam", pl: "2Sm" },
        { ukr: "1Цар", ru: "3Цар", en: "1Kgs", es: "1Rey", pl: "1Krl" },
        { ukr: "2Цар", ru: "4Цар", en: "2Kgs", es: "2Rey", pl: "2Krl" },
        { ukr: "1Хр", ru: "1Пар", en: "1Chr", es: "1Cr", pl: "1Krn" },
        { ukr: "2Хр", ru: "2Пар", en: "2Chr", es: "2Cr", pl: "2Krn" },
        { ukr: "Езд", ru: "Езд", en: "Ezra", es: "Esd", pl: "Ezd" },
        { ukr: "Неєм", ru: "Неем", en: "Neh", es: "Neh", pl: "Ne" },
        { ukr: "Ест", ru: "Есф", en: "Esth", es: "Est", pl: "Est" },
        { ukr: "Йов", ru: "Иов", en: "Job", es: "Job", pl: "Hi" },
        { ukr: "Пс", ru: "Пс", en: "Ps", es: "Sal", pl: "Ps" },
        { ukr: "Прип", ru: "Прит", en: "Prov", es: "Prov", pl: "Prz" },
        { ukr: "Еккл", ru: "Еккл", en: "Eccl", es: "Ecl", pl: "Kzn" },
        { ukr: "Пісн", ru: "Песн", en: "Song", es: "Cant", pl: "Pnp" },
        { ukr: "Іс", ru: "Ис", en: "Isa", es: "Isa", pl: "Iz" },
        { ukr: "Єр", ru: "Иер", en: "Jer", es: "Jer", pl: "Jr" },
        { ukr: "Плач", ru: "Плач", en: "Lam", es: "Lam", pl: "Lm" },
        { ukr: "Єзк", ru: "Иез", en: "Ezek", es: "Ez", pl: "Ez" },
        { ukr: "Дан", ru: "Дан", en: "Dan", es: "Dan", pl: "Dn" },
        { ukr: "Ос", ru: "Ос", en: "Hos", es: "Os", pl: "Oz" },
        { ukr: "Йоїл", ru: "Иоил", en: "Joel", es: "Joel", pl: "Jl" },
        { ukr: "Ам", ru: "Ам", en: "Amos", es: "Am", pl: "Am" },
        { ukr: "Овд", ru: "Авд", en: "Obad", es: "Abd", pl: "Ab" },
        { ukr: "Йона", ru: "Ион", en: "Jonah", es: "Jon", pl: "Jon" },
        { ukr: "Мих", ru: "Мих", en: "Mic", es: "Miq", pl: "Mi" },
        { ukr: "Наум", ru: "Наум", en: "Nah", es: "Nah", pl: "Na" },
        { ukr: "Авк", ru: "Авв", en: "Hab", es: "Hab", pl: "Ha" },
        { ukr: "Соф", ru: "Соф", en: "Zeph", es: "Sof", pl: "So" },
        { ukr: "Ог", ru: "Агг", en: "Hag", es: "Hag", pl: "Ag" },
        { ukr: "Зах", ru: "Зах", en: "Zech", es: "Zac", pl: "Za" },
        { ukr: "Мал", ru: "Мал", en: "Mal", es: "Mal", pl: "Ml" },
        { ukr: "Мт", ru: "Мф", en: "Matt", es: "Mat", pl: "Mt" },
        { ukr: "Мр", ru: "Мк", en: "Mark", es: "Mar", pl: "Mk" },
        { ukr: "Лк", ru: "Лк", en: "Luke", es: "Luc", pl: "Łk" },
        { ukr: "Ів", ru: "Ин", en: "John", es: "Juan", pl: "J" },
        { ukr: "Дії", ru: "Деян", en: "Acts", es: "Hch", pl: "Dz" },
        { ukr: "Рим", ru: "Рим", en: "Rom", es: "Rom", pl: "Rz" },
        { ukr: "1Кор", ru: "1Кор", en: "1Cor", es: "1Cor", pl: "1Kor" },
        { ukr: "2Кор", ru: "2Кор", en: "2Cor", es: "2Cor", pl: "2Kor" },
        { ukr: "Гал", ru: "Гал", en: "Gal", es: "Gál", pl: "Ga" },
        { ukr: "Еф", ru: "Еф", en: "Eph", es: "Ef", pl: "Ef" },
        { ukr: "Фил", ru: "Флп", en: "Phil", es: "Fil", pl: "Flp" },
        { ukr: "Кол", ru: "Кол", en: "Col", es: "Col", pl: "Kol" },
        { ukr: "1Сол", ru: "1Фес", en: "1Thes", es: "1Tes", pl: "1Tes" },
        { ukr: "2Сол", ru: "2Фес", en: "2Thes", es: "2Tes", pl: "2Tes" },
        { ukr: "1Тим", ru: "1Тим", en: "1Tim", es: "1Tim", pl: "1Tm" },
        { ukr: "2Тим", ru: "2Тим", en: "2Tim", es: "2Tim", pl: "2Tm" },
        { ukr: "Тит", ru: "Тит", en: "Titus", es: "Tit", pl: "Tt" },
        { ukr: "Флм", ru: "Флм", en: "Phlm", es: "Flm", pl: "Flm" },
        { ukr: "Євр", ru: "Евр", en: "Heb", es: "Heb", pl: "Hbr" },
        { ukr: "Як", ru: "Иак", en: "Jas", es: "Sant", pl: "Jk" },
        { ukr: "1Пет", ru: "1Пет", en: "1Pet", es: "1Ped", pl: "1P" },
        { ukr: "2Пет", ru: "2Пет", en: "2Pet", es: "2Ped", pl: "2P" },
        { ukr: "1Ів", ru: "1Ин", en: "1John", es: "1Jn", pl: "1J" },
        { ukr: "2Ів", ru: "2Ин", en: "2John", es: "2Jn", pl: "2J" },
        { ukr: "3Ів", ru: "3Ин", en: "3John", es: "3Jn", pl: "3J" },
        { ukr: "Юди", ru: "Иуд", en: "Jude", es: "Jud", pl: "Jud" },
        { ukr: "Об'яв", ru: "Откр", en: "Rev", es: "Apoc", pl: "Ap" }
    ];

    const OT_COUNT = 39;
    function loadSelectedRange() {
        try {
            const raw = localStorage.getItem('searchRangeBooks');
            if (raw !== null) {
                const parsed = JSON.parse(raw);
                if (Array.isArray(parsed)) {
                    return new Set(parsed.filter(i => Number.isInteger(i) && i >= 0 && i < BOOKS.length));
                }
            }
        } catch (e) {}
        return new Set(BOOKS.map((_, idx) => idx));
    }
    let selectedRangeBooks = loadSelectedRange();

    function saveSelectedRange() {
        try {
            localStorage.setItem('searchRangeBooks', JSON.stringify(Array.from(selectedRangeBooks).sort((a, b) => a - b)));
        } catch (e) {}
        if (window.AppStateStore) window.AppStateStore.persistNow();
    }

    function updateRangeBtnState() {
        const isRangeFiltered = selectedRangeBooks.size < BOOKS.length;
        const isExact = Boolean(exactMatch && exactMatch.checked);
        const rangeOpen = isRangeModalOpen();
        if (rangeBtn) {
            rangeBtn.classList.toggle('active', isRangeFiltered || rangeOpen);
        }
        if (simpleRangeBtn) {
            simpleRangeBtn.classList.toggle('active', isRangeFiltered || isExact || rangeOpen);
        }
    }

    function getAllowedBookSet(langCode) {
        const set = new Set();
        for (const idx of selectedRangeBooks) {
            if (BOOKS[idx] && BOOKS[idx][langCode]) {
                set.add(BOOKS[idx][langCode]);
            }
        }
        return set;
    }

    function isRangeModalOpen() {
        return Boolean(searchRangeModal && searchRangeModal.classList.contains('open'));
    }

    function closeRangeModal() {
        if (!searchRangeModal) return;
        searchRangeModal.classList.remove('open');
        document.body.style.overflow = '';
        if (rangeBtn) rangeBtn.setAttribute('aria-expanded', 'false');
        if (simpleRangeBtn) simpleRangeBtn.setAttribute('aria-expanded', 'false');
        updateRangeBtnState();
    }

    function onRangeChanged() {
        saveSelectedRange();
        updateRangeBtnState();
        renderRangeModal();
        if (searchInput && searchInput.value.trim().length >= 2) {
            clearTimeout(searchDebounceTimer);
            searchDebounceTimer = null;
            window.performSearch();
        }
    }

    function areRangeIndicesAllSelected(startIdx, endIdx) {
        for (let i = startIdx; i < endIdx; i++) {
            if (!selectedRangeBooks.has(i)) return false;
        }
        return true;
    }

    function renderRangeModal() {
        const booksTarget = rangeBooksGridContainer || rangeModalBody;
        if (!searchRangeModal || !booksTarget || !rangeModalTitle) return;
        const uiLang = normalizeLang(window.currentUILang);
        const uiCfg = LANG_CONFIG[uiLang] || LANG_CONFIG.ukr;
        rangeModalTitle.innerText = uiCfg.rangeTitle;
        if (rangeCloseBtn) {
            rangeCloseBtn.title = uiCfg.closeLabel;
            rangeCloseBtn.setAttribute('aria-label', uiCfg.closeLabel);
        }
        if (simpleExactLabel) simpleExactLabel.textContent = uiCfg.exactTitle;
        if (simpleExactCheckbox && exactMatch) {
            simpleExactCheckbox.checked = Boolean(exactMatch.checked);
        }
        if (simpleSearchLangLabel) simpleSearchLangLabel.textContent = uiCfg.simpleSearchLangLabel;
        if (simpleCopyRefsLabel && !simpleCopyRefsBtn?.classList.contains('copied')) {
            simpleCopyRefsLabel.textContent = uiCfg.simpleCopyRefsLabel;
        }
        if (rangeBooksSectionLabel) rangeBooksSectionLabel.textContent = uiCfg.simpleBooksSectionLabel;
        applySearchLangIndicator(window.currentLang);
        syncSimpleCounterAndCopyUI(lastDisplayedCount);

        booksTarget.innerHTML = '';

        const buildTestamentBtn = (labelText, startIdx, endIdx) => {
            const allSelected = areRangeIndicesAllSelected(startIdx, endIdx);
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = allSelected ? 'nav-grid-btn nav-testament-btn active' : 'nav-grid-btn nav-testament-btn';
            btn.innerText = labelText;
            btn.title = uiCfg.testamentTitle || labelText;
            btn.onclick = () => {
                if (areRangeIndicesAllSelected(startIdx, endIdx)) {
                    for (let i = startIdx; i < endIdx; i++) {
                        selectedRangeBooks.delete(i);
                    }
                } else {
                    for (let i = startIdx; i < endIdx; i++) {
                        selectedRangeBooks.add(i);
                    }
                }
                onRangeChanged();
            };
            return btn;
        };

        const buildBooksGrid = (startIdx, endIdx, testamentLabel) => {
            const grid = document.createElement('div');
            grid.className = 'nav-books-grid';
            if (testamentLabel) {
                grid.appendChild(buildTestamentBtn(testamentLabel, startIdx, endIdx));
            }
            for (let i = startIdx; i < endIdx; i++) {
                const uiBookName = BOOKS[i][uiLang] || BOOKS[i].ukr;
                const abbr = (BOOK_ABBR[i] && BOOK_ABBR[i][uiLang]) || uiBookName;
                const btn = document.createElement('button');
                btn.type = 'button';
                btn.className = selectedRangeBooks.has(i) ? 'nav-grid-btn active' : 'nav-grid-btn';
                btn.innerText = abbr;
                btn.title = uiBookName;
                btn.onclick = () => {
                    if (selectedRangeBooks.has(i)) {
                        selectedRangeBooks.delete(i);
                    } else {
                        selectedRangeBooks.add(i);
                    }
                    onRangeChanged();
                };
                grid.appendChild(btn);
            }
            return grid;
        };

        booksTarget.appendChild(buildBooksGrid(0, OT_COUNT, uiCfg.otLabel));
        booksTarget.appendChild(buildBooksGrid(OT_COUNT, BOOKS.length, uiCfg.ntLabel));
    }

    function openRangeModal() {
        if (!searchRangeModal) return;
        closeLangMenu();
        closeSimpleSheets();
        renderRangeModal();
        if (rangeModalBody) rangeModalBody.scrollTop = 0;
        searchRangeModal.classList.add('open');
        document.body.style.overflow = 'hidden';
        if (rangeBtn) rangeBtn.setAttribute('aria-expanded', 'true');
        if (simpleRangeBtn) simpleRangeBtn.setAttribute('aria-expanded', 'true');
        updateRangeBtnState();
    }

    if (rangeBtn) {
        rangeBtn.onclick = (e) => {
            e.stopPropagation();
            if (isRangeModalOpen()) {
                closeRangeModal();
            } else {
                openRangeModal();
            }
        };
    }
    if (simpleRangeBtn) {
        simpleRangeBtn.onclick = (e) => {
            e.stopPropagation();
            if (isRangeModalOpen()) {
                closeRangeModal();
            } else {
                openRangeModal();
            }
        };
    }
    if (rangeCloseBtn) {
        rangeCloseBtn.onclick = closeRangeModal;
    }
    if (searchRangeModal) {
        searchRangeModal.addEventListener('click', (e) => {
            if (e.target === searchRangeModal) closeRangeModal();
        });
    }

    const refRegex = /^(.+?)(?:\s*[\s.:]\s*|(?<=[^\d\s.:]))(\d+)(?:[\s:.\-]+(\d+)(?:-(\d+))?)?$/;

    function getClickedRefs() {
        try {
            const parsed = JSON.parse(localStorage.getItem('clickedRefs') || '[]');
            if (!Array.isArray(parsed)) return [];
            const cleaned = parsed.filter(r => typeof r === 'string' && r.trim() !== '');
            if (cleaned.length !== parsed.length) {
                localStorage.setItem('clickedRefs', JSON.stringify(cleaned));
            }
            return cleaned;
        } catch (e) {
            return [];
        }
    }

    function handleRefClick(el, ref) {
        const cleanRef = (ref || '').replace('● ', '').trim();
        if (!cleanRef) return;
        const clickedRefs = getClickedRefs();
        if (!clickedRefs.includes(cleanRef)) {
            clickedRefs.push(cleanRef);
            localStorage.setItem('clickedRefs', JSON.stringify(clickedRefs));
        }
        el.classList.add('clicked');
        saveScrollPosition(false);
        const targetUrl = `reader.html?ref=${encodeURIComponent(cleanRef)}&lang=${window.currentLang}`;
        flushSaveStateAndNavigate(targetUrl);
    }

    function renderDirectResult(ref, text) {
        if (!resultsDiv) return;
        const clickedRefs = getClickedRefs();
        const isClicked = clickedRefs.includes(ref) ? ' clicked' : '';
        resultsDiv.innerHTML = `<div class="verse"><span class="ref${isClicked}">${ref}</span> ${text}</div>`;
        applyVerseMetaToDOM();
    }

    // --- Меню вірша, закладки, нотатки, кольорові виділення та мульти-вибір ---
    const BOOKMARKS_KEY = 'bibleBookmarks';
    const MAX_BOOKMARKS = 20;
    const VERSE_COLORS_KEY = 'bibleVerseColors';
    const VERSE_COLOR_KEYS = ['yellow', 'green', 'blue', 'pink', 'lavender'];
    const NOTES_KEY = 'bibleNotes';
    const MAX_NOTES = 200;
    const MAX_NOTE_TEXT_LEN = 2000;

    const searchToastEl = document.getElementById('searchToast');
    const verseActionModal = document.getElementById('verseActionModal');
    const verseActionRefEl = document.getElementById('verseActionRef');
    const verseActionCloseBtn = document.getElementById('verseActionCloseBtn');
    const verseActionCopyBtn = document.getElementById('verseActionCopyBtn');
    const verseActionSelectBtn = document.getElementById('verseActionSelectBtn');
    const verseActionSelectLabel = document.getElementById('verseActionSelectLabel');
    const verseActionBookmarkBtn = document.getElementById('verseActionBookmarkBtn');
    const verseActionBookmarkLabel = document.getElementById('verseActionBookmarkLabel');
    const verseActionNoteBtn = document.getElementById('verseActionNoteBtn');
    const verseActionNoteLabel = document.getElementById('verseActionNoteLabel');
    const verseNoteDotPreview = document.getElementById('verseNoteDotPreview');
    const verseActionPaintBtn = document.getElementById('verseActionPaintBtn');
    const verseActionPaintLabel = document.getElementById('verseActionPaintLabel');
    const verseColorDotPreview = document.getElementById('verseColorDotPreview');
    const verseColorRow = document.getElementById('verseColorRow');
    const verseColorClearBtn = document.getElementById('verseColorClearBtn');
    const verseActionShareBtn = document.getElementById('verseActionShareBtn');
    const verseActionShareLabel = document.getElementById('verseActionShareLabel');
    const verseColorSwatches = verseActionModal ? Array.from(verseActionModal.querySelectorAll('.verse-color-swatch')) : [];

    const verseSelectionBar = document.getElementById('verseSelectionBar');
    const verseSelectionCountEl = document.getElementById('verseSelectionCount');
    const verseSelectionCopyBtn = document.getElementById('verseSelectionCopyBtn');
    const verseSelectionCopyLabel = document.getElementById('verseSelectionCopyLabel');
    const verseSelectionShareBtn = document.getElementById('verseSelectionShareBtn');
    const verseSelectionShareLabel = document.getElementById('verseSelectionShareLabel');
    const verseSelectionCancelBtn = document.getElementById('verseSelectionCancelBtn');

    const noteEditorModal = document.getElementById('noteEditorModal');
    const noteEditorTitle = document.getElementById('noteEditorTitle');
    const noteEditorCloseBtn = document.getElementById('noteEditorCloseBtn');
    const noteEditorViewText = document.getElementById('noteEditorViewText');
    const noteEditorInput = document.getElementById('noteEditorInput');
    const noteEditorMeta = document.getElementById('noteEditorMeta');
    const noteEditorCounter = document.getElementById('noteEditorCounter');
    const noteEditorDeleteConfirm = document.getElementById('noteEditorDeleteConfirm');
    const noteEditorDeleteConfirmText = document.getElementById('noteEditorDeleteConfirmText');
    const noteEditorDeleteCancelBtn = document.getElementById('noteEditorDeleteCancelBtn');
    const noteEditorDeleteConfirmBtn = document.getElementById('noteEditorDeleteConfirmBtn');
    const noteEditorEditBtn = document.getElementById('noteEditorEditBtn');
    const noteEditorCopyBtn = document.getElementById('noteEditorCopyBtn');
    const noteEditorDeleteBtn = document.getElementById('noteEditorDeleteBtn');
    const noteEditorCancelBtn = document.getElementById('noteEditorCancelBtn');
    const noteEditorSaveBtn = document.getElementById('noteEditorSaveBtn');

    let bookmarksList = [];
    let verseColorsMap = {};
    let notesList = [];
    let notesByKeyMap = {};
    let activeVerseAction = null;
    let activeNoteEditor = null;
    let verseSelectionMode = false;
    const selectedVerseRefs = new Set();
    const sharedFlashTimers = new WeakMap();
    let searchToastTimer = null;
    let suppressNextResultClick = false;
    let suppressClickResetTimer = null;

    function getActiveUIConfig() {
        return LANG_CONFIG[normalizeLang(window.currentUILang)] || LANG_CONFIG.ukr;
    }

    function showSearchNotice(message) {
        if (!searchToastEl || !message) return;
        clearTimeout(searchToastTimer);
        searchToastEl.textContent = message;
        searchToastEl.classList.add('visible');
        searchToastEl.setAttribute('aria-hidden', 'false');
        searchToastTimer = setTimeout(() => {
            searchToastTimer = null;
            searchToastEl.classList.remove('visible');
            searchToastEl.setAttribute('aria-hidden', 'true');
        }, 1600);
    }

    function setSuppressNextClick(ms) {
        suppressNextResultClick = true;
        clearTimeout(suppressClickResetTimer);
        suppressClickResetTimer = setTimeout(() => {
            suppressClickResetTimer = null;
            suppressNextResultClick = false;
        }, ms || 550);
    }

    function getBookIndexByName(rawName) {
        if (!rawName) return -1;
        const trimmed = String(rawName).trim();
        const lower = trimmed.toLowerCase();
        const norm = normalizeAscii(trimmed);
        for (let i = 0; i < BOOKS.length; i++) {
            const entry = BOOKS[i];
            for (const langKey of ['ukr', 'ru', 'en', 'es', 'pl']) {
                const candidate = entry[langKey];
                if (!candidate) continue;
                if (candidate === trimmed || candidate.toLowerCase() === lower || normalizeAscii(candidate) === norm) {
                    return i;
                }
            }
        }
        for (const langKey of ['ukr', 'ru', 'en', 'es', 'pl']) {
            const looked = lookupBook(trimmed, langKey);
            if (looked) {
                const idx = BOOKS.findIndex(b => b[langKey] === looked);
                if (idx >= 0) return idx;
            }
        }
        return -1;
    }

    function getTranslatedBookName(rawName, targetLang) {
        const idx = getBookIndexByName(rawName);
        if (idx < 0 || !BOOKS[idx]) return rawName;
        const lang = normalizeLang(targetLang);
        return BOOKS[idx][lang] || rawName;
    }

    function parseVerseRefString(refStr) {
        const clean = (refStr || '').replace('● ', '').trim();
        if (!clean) return { bookName: '', chapterNum: null, vStart: null, vEnd: null, bookIdx: -1, ref: '' };
        const m = clean.match(/^(.+?)\s+(\d+)(?::(\d+)(?:\s*[-–]\s*(\d+))?)?$/);
        if (!m) return { bookName: '', chapterNum: null, vStart: null, vEnd: null, bookIdx: -1, ref: clean };
        const rawBook = m[1].trim();
        const bookIdx = getBookIndexByName(rawBook);
        const chapterNum = parseInt(m[2], 10);
        const vStart = m[3] !== undefined ? parseInt(m[3], 10) : null;
        const vEnd = m[4] !== undefined ? parseInt(m[4], 10) : vStart;
        return {
            bookName: bookIdx >= 0 ? (BOOKS[bookIdx][normalizeLang(window.currentLang)] || rawBook) : rawBook,
            rawBookName: rawBook,
            chapterNum: Number.isFinite(chapterNum) ? chapterNum : null,
            vStart: Number.isFinite(vStart) ? vStart : null,
            vEnd: Number.isFinite(vEnd) ? vEnd : (Number.isFinite(vStart) ? vStart : null),
            bookIdx,
            ref: clean
        };
    }

    function getCanonicalVerseKey(bookIdx, chap, vnum) {
        const b = parseInt(bookIdx, 10);
        const c = parseInt(chap, 10);
        const v = parseInt(vnum, 10);
        if (!Number.isInteger(b) || b < 0 || b >= BOOKS.length) return '';
        if (!Number.isFinite(c) || !Number.isFinite(v)) return '';
        return `${b}:${c}:${v}`;
    }

    function getRecentViewKeyFromParsed(parsed, lang) {
        if (!parsed || parsed.bookIdx < 0 || parsed.chapterNum === null) return '';
        const l = normalizeLang(lang || window.currentLang);
        return `${l}|${parsed.bookIdx}|${parsed.chapterNum}|${parsed.vStart !== null ? parsed.vStart : ''}|${parsed.vEnd !== null ? parsed.vEnd : ''}`;
    }

    function extractVerseInfoFromElement(verseEl) {
        if (!verseEl) return null;
        const refEl = verseEl.querySelector('.ref');
        if (!refEl) return null;
        const rawRef = (refEl.textContent || '').replace('● ', '').trim();
        if (!rawRef) return null;
        const parsed = parseVerseRefString(rawRef);
        const lang = normalizeLang(window.currentLang);
        const bookIdx = parsed.bookIdx >= 0 ? parsed.bookIdx : getBookIndexByName(parsed.rawBookName || parsed.bookName);
        const bookName = bookIdx >= 0 ? (BOOKS[bookIdx][lang] || parsed.rawBookName || parsed.bookName) : (parsed.rawBookName || parsed.bookName);
        const vNum = parsed.vStart !== null ? parsed.vStart : 1;
        const isRange = parsed.vStart !== null && parsed.vEnd !== null && parsed.vEnd !== parsed.vStart;
        const canonicalKey = getCanonicalVerseKey(bookIdx, parsed.chapterNum, vNum);

        let text = '';
        if (!isRange && window.currentLangData) {
            const direct = window.currentLangData[rawRef];
            if (typeof direct === 'string' && direct.trim()) {
                text = direct.trim();
            }
        }
        if (!text) {
            const clone = verseEl.cloneNode(true);
            const cloneRef = clone.querySelector('.ref');
            if (cloneRef) cloneRef.remove();
            text = (clone.textContent || '').replace(/\s+/g, ' ').trim();
        }

        return {
            el: verseEl,
            refEl,
            ref: rawRef,
            lang,
            bookIdx,
            book: bookName,
            chap: parsed.chapterNum,
            vnum: vNum,
            vEnd: parsed.vEnd !== null ? parsed.vEnd : vNum,
            isRange,
            key: canonicalKey,
            text
        };
    }

    // --- Bookmarks (shared key with reader.js) ---
    function syncPrimaryBookmarkFromList(writeLegacyKeys) {
        const latest = bookmarksList[0] || null;
        if (writeLegacyKeys) {
            try {
                if (latest) {
                    localStorage.setItem('bibleBookmarkRef', latest.ref);
                    localStorage.setItem('bibleBookmarkLang', normalizeLang(latest.lang || window.currentLang));
                } else {
                    localStorage.removeItem('bibleBookmarkRef');
                    localStorage.removeItem('bibleBookmarkLang');
                }
            } catch (e) {}
        }
    }

    function loadBookmarksState() {
        try {
            const raw = localStorage.getItem(BOOKMARKS_KEY);
            if (raw) {
                const parsed = JSON.parse(raw);
                if (Array.isArray(parsed)) {
                    const seen = new Set();
                    const cleaned = [];
                    for (const item of parsed) {
                        if (!item || typeof item !== 'object' || typeof item.ref !== 'string') continue;
                        const refParsed = parseVerseRefString(item.ref);
                        if (refParsed.bookIdx < 0 || refParsed.chapterNum === null) continue;
                        const lang = normalizeLang(item.lang || 'ukr');
                        const alignedBook = BOOKS[refParsed.bookIdx][lang] || refParsed.rawBookName || refParsed.bookName;
                        const vPart = refParsed.vStart !== null
                            ? `:${refParsed.vStart}${refParsed.vEnd !== refParsed.vStart ? '-' + refParsed.vEnd : ''}`
                            : '';
                        const canonicalRef = `${alignedBook} ${refParsed.chapterNum}${vPart}`;
                        const canonicalParsed = parseVerseRefString(canonicalRef);
                        const key = getRecentViewKeyFromParsed(canonicalParsed, lang);
                        if (!key || seen.has(key)) continue;
                        seen.add(key);
                        cleaned.push({ ref: canonicalRef, lang, ts: Number(item.ts) || 0 });
                        if (cleaned.length >= MAX_BOOKMARKS) break;
                    }
                    bookmarksList = cleaned;
                    return;
                }
            }
        } catch (e) {}

        const legacyRef = localStorage.getItem('bibleBookmarkRef') || '';
        const legacyParsed = parseVerseRefString(legacyRef);
        if (legacyRef && legacyParsed.bookIdx >= 0 && legacyParsed.chapterNum !== null) {
            const lang = normalizeLang(localStorage.getItem('bibleBookmarkLang') || window.currentLang);
            const alignedBook = BOOKS[legacyParsed.bookIdx][lang] || legacyParsed.rawBookName || legacyParsed.bookName;
            const vPart = legacyParsed.vStart !== null
                ? `:${legacyParsed.vStart}${legacyParsed.vEnd !== legacyParsed.vStart ? '-' + legacyParsed.vEnd : ''}`
                : '';
            bookmarksList = [{ ref: `${alignedBook} ${legacyParsed.chapterNum}${vPart}`, lang, ts: 0 }];
        } else {
            bookmarksList = [];
        }
    }

    function saveBookmarksState() {
        try {
            localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(bookmarksList));
            syncPrimaryBookmarkFromList(true);
            if (window.AppStateStore && typeof window.AppStateStore.persistNow === 'function') {
                window.AppStateStore.persistNow();
            }
        } catch (e) {}
    }

    function addBookmarkEntry(refStr, langCode) {
        if (!refStr) return false;
        const parsed = parseVerseRefString(refStr);
        if (parsed.bookIdx < 0 || parsed.chapterNum === null) return false;
        const lang = normalizeLang(langCode || window.currentLang);
        const alignedBook = BOOKS[parsed.bookIdx][lang] || parsed.rawBookName || parsed.bookName;
        const vPart = parsed.vStart !== null
            ? `:${parsed.vStart}${parsed.vEnd !== parsed.vStart ? '-' + parsed.vEnd : ''}`
            : '';
        const canonicalRef = `${alignedBook} ${parsed.chapterNum}${vPart}`;
        const canonicalParsed = parseVerseRefString(canonicalRef);
        const targetKey = getRecentViewKeyFromParsed(canonicalParsed, lang);
        if (!targetKey) return false;

        const filtered = bookmarksList.filter(item => {
            const p = parseVerseRefString(item.ref);
            return getRecentViewKeyFromParsed(p, item.lang) !== targetKey;
        });
        filtered.unshift({ ref: canonicalRef, lang, ts: Date.now() });
        bookmarksList = filtered.slice(0, MAX_BOOKMARKS);
        saveBookmarksState();
        return true;
    }

    // --- Verse Highlight Colors (shared key with reader.js) ---
    function loadVerseColorsState() {
        try {
            const raw = localStorage.getItem(VERSE_COLORS_KEY);
            if (!raw) {
                verseColorsMap = {};
                return;
            }
            const parsed = JSON.parse(raw);
            if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
                verseColorsMap = {};
                return;
            }
            const clean = {};
            for (const [k, v] of Object.entries(parsed)) {
                if (typeof k === 'string' && VERSE_COLOR_KEYS.includes(v)) {
                    clean[k] = v;
                }
            }
            verseColorsMap = clean;
        } catch (e) {
            verseColorsMap = {};
        }
    }

    function saveVerseColorsState() {
        try {
            if (Object.keys(verseColorsMap).length === 0) {
                localStorage.removeItem(VERSE_COLORS_KEY);
            } else {
                localStorage.setItem(VERSE_COLORS_KEY, JSON.stringify(verseColorsMap));
            }
        } catch (e) {}
        if (window.AppStateStore && typeof window.AppStateStore.persistNow === 'function') {
            try { window.AppStateStore.persistNow(); } catch (e) {}
        }
    }

    function setVerseHighlightColorByKey(key, color) {
        if (!key) return;
        if (color && VERSE_COLOR_KEYS.includes(color)) {
            verseColorsMap[key] = color;
        } else {
            delete verseColorsMap[key];
        }
        saveVerseColorsState();
        applyVerseMetaToDOM();
    }

    // --- Notes (shared key with reader.js) ---
    function rebuildNotesByKeyMap() {
        const map = {};
        for (let i = 0; i < notesList.length; i++) {
            const item = notesList[i];
            if (item && item.key) map[item.key] = item;
        }
        notesByKeyMap = map;
    }

    function getNoteSortCoords(item) {
        if (item && typeof item.key === 'string') {
            const parts = item.key.split(':');
            if (parts.length === 3) {
                const b = parseInt(parts[0], 10);
                const c = parseInt(parts[1], 10);
                const v = parseInt(parts[2], 10);
                if (Number.isFinite(b) && Number.isFinite(c) && Number.isFinite(v)) {
                    return [b, c, v];
                }
            }
        }
        if (item && typeof item.ref === 'string') {
            const parsed = parseVerseRefString(item.ref);
            if (parsed.bookIdx >= 0 && parsed.chapterNum !== null) {
                return [parsed.bookIdx, parsed.chapterNum, parsed.vStart !== null ? parsed.vStart : 0];
            }
        }
        return [999999, 999999, 999999];
    }

    function compareNotesByBibleOrder(a, b) {
        const [ab, ac, av] = getNoteSortCoords(a);
        const [bb, bc, bv] = getNoteSortCoords(b);
        if (ab !== bb) return ab - bb;
        if (ac !== bc) return ac - bc;
        if (av !== bv) return av - bv;
        return String((a && a.ref) || '').localeCompare(String((b && b.ref) || ''));
    }

    function loadNotesState() {
        try {
            const raw = localStorage.getItem(NOTES_KEY);
            if (!raw) {
                notesList = [];
                notesByKeyMap = {};
                return;
            }
            const parsed = JSON.parse(raw);
            if (!Array.isArray(parsed)) {
                notesList = [];
                notesByKeyMap = {};
                return;
            }
            const seen = new Set();
            const clean = [];
            for (let i = 0; i < parsed.length && clean.length < MAX_NOTES; i++) {
                const item = parsed[i];
                if (!item || typeof item !== 'object') continue;
                const key = typeof item.key === 'string' ? item.key.trim().slice(0, 32) : '';
                const ref = typeof item.ref === 'string' ? item.ref.trim().slice(0, 120) : '';
                const text = typeof item.text === 'string' ? item.text.trim().slice(0, MAX_NOTE_TEXT_LEN) : '';
                if (!key || !ref || !text || seen.has(key)) continue;
                seen.add(key);
                const lang = normalizeLang(item.lang || 'ukr');
                const tsNum = Number(item.ts);
                const ts = Number.isFinite(tsNum) && tsNum >= 0 ? Math.round(tsNum) : 0;
                clean.push({ key, ref, lang, text, ts });
            }
            clean.sort(compareNotesByBibleOrder);
            notesList = clean;
            rebuildNotesByKeyMap();
        } catch (e) {
            notesList = [];
            notesByKeyMap = {};
        }
    }

    function saveNotesState() {
        try {
            if (!notesList || notesList.length === 0) {
                localStorage.removeItem(NOTES_KEY);
            } else {
                localStorage.setItem(NOTES_KEY, JSON.stringify(notesList));
            }
        } catch (e) {}
        if (window.AppStateStore && typeof window.AppStateStore.persistNow === 'function') {
            try { window.AppStateStore.persistNow(); } catch (e) {}
        }
    }

    function deleteNoteByKey(key) {
        const prevLen = notesList.length;
        notesList = notesList.filter((item) => item.key !== key);
        if (notesList.length === prevLen) return false;
        rebuildNotesByKeyMap();
        saveNotesState();
        applyVerseMetaToDOM();
        return true;
    }

    function upsertNoteByKey(key, ref, langCode, rawText) {
        const cleanKey = (typeof key === 'string' ? key.trim() : '').slice(0, 32);
        if (!cleanKey) return false;
        const text = typeof rawText === 'string' ? rawText.trim().slice(0, MAX_NOTE_TEXT_LEN) : '';
        if (!text) return deleteNoteByKey(cleanKey);
        const cleanRef = (typeof ref === 'string' ? ref.trim() : '').slice(0, 120);
        if (!cleanRef) return false;
        const lang = normalizeLang(langCode || window.currentLang);
        const ts = Date.now();
        notesList = notesList.filter((item) => item.key !== cleanKey);
        notesList.unshift({ key: cleanKey, ref: cleanRef, lang, text, ts });
        if (notesList.length > MAX_NOTES) {
            notesList = notesList.slice(0, MAX_NOTES);
        }
        notesList.sort(compareNotesByBibleOrder);
        rebuildNotesByKeyMap();
        saveNotesState();
        applyVerseMetaToDOM();
        return true;
    }

    function applyVerseMetaToDOM() {
        if (!resultsDiv) return;
        const verses = resultsDiv.querySelectorAll('.verse');
        verses.forEach((el) => {
            const refEl = el.querySelector('.ref');
            const rawRef = refEl ? (refEl.textContent || '').replace('● ', '').trim() : '';
            const parsed = parseVerseRefString(rawRef);
            const canonicalKey = getCanonicalVerseKey(parsed.bookIdx, parsed.chapterNum, parsed.vStart !== null ? parsed.vStart : 1);
            const color = canonicalKey ? (verseColorsMap[canonicalKey] || '') : '';
            for (const c of VERSE_COLOR_KEYS) {
                el.classList.remove(`vc-${c}`);
            }
            if (color && VERSE_COLOR_KEYS.includes(color)) {
                el.classList.add(`vc-${color}`);
            }
            el.classList.toggle('has-note', Boolean(canonicalKey && notesByKeyMap[canonicalKey]));
            el.classList.toggle('verse-selected', Boolean(verseSelectionMode && rawRef && selectedVerseRefs.has(rawRef)));
        });
    }

    function getCleanResultsHTML() {
        if (!resultsDiv) return '';
        const hasTransient = Boolean(resultsDiv.querySelector('.verse.pressing, .verse.shared-flash, .verse.verse-selected'));
        if (!hasTransient) return resultsDiv.innerHTML;
        const clone = resultsDiv.cloneNode(true);
        clone.querySelectorAll('.verse').forEach((el) => {
            el.classList.remove('pressing', 'shared-flash', 'verse-selected');
        });
        return clone.innerHTML;
    }

    async function copyTextToClipboard(text) {
        if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
            try {
                await navigator.clipboard.writeText(text);
                return true;
            } catch (err) {}
        }
        try {
            const ta = document.createElement('textarea');
            ta.value = text;
            ta.setAttribute('readonly', '');
            ta.style.position = 'fixed';
            ta.style.top = '-9999px';
            ta.style.left = '-9999px';
            ta.style.opacity = '0';
            document.body.appendChild(ta);
            ta.select();
            ta.setSelectionRange(0, text.length);
            const ok = document.execCommand('copy');
            document.body.removeChild(ta);
            return Boolean(ok);
        } catch (err) {
            return false;
        }
    }

    async function shareVerseText(text, ref) {
        const uiCfg = getActiveUIConfig();
        const shareText = `«${text}» (${ref})\n\n`;
        if (navigator.share) {
            try {
                await navigator.share({ title: uiCfg.shareTitle, text: shareText });
                return 'shared';
            } catch (err) {
                return err && err.name === 'AbortError' ? 'cancelled' : 'error';
            }
        }
        const ok = await copyTextToClipboard(shareText);
        if (ok) {
            showSearchNotice(uiCfg.copied);
            return 'copied';
        }
        return 'error';
    }

    function clearSharedFlashTimer(el) {
        if (!el) return;
        const timerId = sharedFlashTimers.get(el);
        if (timerId) {
            clearTimeout(timerId);
            sharedFlashTimers.delete(el);
        }
    }

    function scheduleSharedFlashFade(el, delayMs) {
        if (!el) return;
        clearSharedFlashTimer(el);
        const timerId = setTimeout(() => {
            sharedFlashTimers.delete(el);
            el.classList.remove('shared-flash');
        }, delayMs);
        sharedFlashTimers.set(el, timerId);
    }

    function isVerseActionModalOpen() {
        return Boolean(verseActionModal && verseActionModal.style.display === 'flex');
    }

    function isNoteEditorModalOpen() {
        return Boolean(noteEditorModal && noteEditorModal.style.display === 'flex');
    }

    function syncVerseActionLabels() {
        const uiCfg = getActiveUIConfig();
        if (verseActionCopyBtn) {
            verseActionCopyBtn.setAttribute('aria-label', uiCfg.verseActionCopy);
            verseActionCopyBtn.title = uiCfg.verseActionCopy;
        }
        if (verseActionSelectLabel) verseActionSelectLabel.textContent = uiCfg.verseActionSelect;
        if (verseActionBookmarkLabel) verseActionBookmarkLabel.textContent = uiCfg.verseActionBookmark;
        if (verseActionNoteLabel) verseActionNoteLabel.textContent = uiCfg.noteActionLabel;
        if (verseActionPaintLabel) verseActionPaintLabel.textContent = uiCfg.verseActionPaint;
        if (verseActionShareLabel) verseActionShareLabel.textContent = uiCfg.verseActionShare;
        if (verseActionCloseBtn) verseActionCloseBtn.setAttribute('aria-label', uiCfg.closeLabel);
        if (verseColorClearBtn) {
            verseColorClearBtn.setAttribute('aria-label', uiCfg.verseActionClearColor);
            verseColorClearBtn.title = uiCfg.verseActionClearColor;
        }
    }

    function syncVerseActionColorUI(activeColor) {
        let previewSwatch = null;
        verseColorSwatches.forEach((swatch) => {
            const isActive = Boolean(activeColor && swatch.dataset.color === activeColor);
            swatch.classList.toggle('active', isActive);
            swatch.setAttribute('aria-pressed', isActive ? 'true' : 'false');
            if (isActive) previewSwatch = swatch;
        });
        if (verseColorDotPreview) {
            if (previewSwatch) {
                verseColorDotPreview.style.backgroundColor = getComputedStyle(previewSwatch).backgroundColor;
                verseColorDotPreview.classList.add('visible');
            } else {
                verseColorDotPreview.style.backgroundColor = '';
                verseColorDotPreview.classList.remove('visible');
            }
        }
    }

    function closeVerseActionModal(fadeDelayMs = 280) {
        if (!verseActionModal) return;
        const prevEl = activeVerseAction ? activeVerseAction.el : null;
        verseActionModal.style.display = 'none';
        if (verseColorRow) verseColorRow.classList.remove('open');
        if (verseActionPaintBtn) verseActionPaintBtn.setAttribute('aria-expanded', 'false');
        activeVerseAction = null;
        if (prevEl && fadeDelayMs !== null) {
            scheduleSharedFlashFade(prevEl, fadeDelayMs);
        }
    }

    function openVerseActionModal(verseEl) {
        if (!verseActionModal || !verseEl) return;
        const info = extractVerseInfoFromElement(verseEl);
        if (!info || !info.ref) return;

        if (activeVerseAction && activeVerseAction.el && activeVerseAction.el !== verseEl) {
            scheduleSharedFlashFade(activeVerseAction.el, 120);
        }
        closeSimpleSheets();
        syncVerseActionLabels();
        try {
            const sel = window.getSelection();
            if (sel) sel.removeAllRanges();
        } catch (err) {}

        clearSharedFlashTimer(verseEl);
        verseEl.classList.remove('pressing');
        verseEl.classList.add('shared-flash');

        const uiBook = getTranslatedBookName(info.book, window.currentUILang) || info.book;
        if (verseActionRefEl) {
            if (info.chap !== null) {
                const vPart = info.isRange ? `:${info.vnum}-${info.vEnd}` : `:${info.vnum}`;
                verseActionRefEl.textContent = `${uiBook} ${info.chap}${vPart}`;
            } else {
                verseActionRefEl.textContent = info.ref;
            }
        }

        if (verseColorRow) verseColorRow.classList.remove('open');
        if (verseActionPaintBtn) verseActionPaintBtn.setAttribute('aria-expanded', 'false');

        activeVerseAction = info;
        const currentColor = info.key ? (verseColorsMap[info.key] || '') : '';
        const hasNote = Boolean(info.key && notesByKeyMap[info.key]);
        if (verseNoteDotPreview) {
            verseNoteDotPreview.classList.toggle('visible', hasNote);
        }
        verseActionModal.style.display = 'flex';
        syncVerseActionColorUI(currentColor);
    }

    // --- Selection Mode ---
    function syncVerseSelectionDOM() {
        if (!resultsDiv) return;
        resultsDiv.querySelectorAll('.verse').forEach((el) => {
            const refEl = el.querySelector('.ref');
            const rawRef = refEl ? (refEl.textContent || '').replace('● ', '').trim() : '';
            el.classList.toggle('verse-selected', Boolean(verseSelectionMode && rawRef && selectedVerseRefs.has(rawRef)));
        });
    }

    function syncVerseSelectionUI() {
        const uiCfg = getActiveUIConfig();
        const count = selectedVerseRefs.size;
        if (verseSelectionBar) {
            verseSelectionBar.setAttribute('aria-label', uiCfg.verseSelectionAriaLabel);
            verseSelectionBar.style.display = verseSelectionMode ? 'flex' : 'none';
        }
        if (verseSelectionCountEl) {
            verseSelectionCountEl.textContent = uiCfg.verseSelectionCountLabel.replace('{n}', String(count));
        }
        if (verseSelectionCopyLabel) verseSelectionCopyLabel.textContent = uiCfg.verseActionCopy;
        if (verseSelectionShareLabel) verseSelectionShareLabel.textContent = uiCfg.verseActionShare;
        if (verseSelectionCancelBtn) {
            verseSelectionCancelBtn.setAttribute('aria-label', uiCfg.verseSelectionCancelTitle);
            verseSelectionCancelBtn.title = uiCfg.verseSelectionCancelTitle;
        }
        if (verseSelectionCopyBtn) verseSelectionCopyBtn.disabled = count === 0;
        if (verseSelectionShareBtn) verseSelectionShareBtn.disabled = count === 0;
    }

    function enterVerseSelectionMode(refStr) {
        if (!refStr) return;
        verseSelectionMode = true;
        selectedVerseRefs.clear();
        selectedVerseRefs.add(refStr);
        document.body.classList.add('verse-selecting');
        try {
            const sel = window.getSelection();
            if (sel) sel.removeAllRanges();
        } catch (err) {}
        syncVerseSelectionDOM();
        syncVerseSelectionUI();
    }

    function exitVerseSelectionMode() {
        if (!verseSelectionMode && selectedVerseRefs.size === 0) return;
        verseSelectionMode = false;
        selectedVerseRefs.clear();
        document.body.classList.remove('verse-selecting');
        syncVerseSelectionDOM();
        syncVerseSelectionUI();
    }

    function toggleVerseSelectionFromElement(verseEl) {
        if (!verseSelectionMode || !verseEl) return;
        const refEl = verseEl.querySelector('.ref');
        const rawRef = refEl ? (refEl.textContent || '').replace('● ', '').trim() : '';
        if (!rawRef) return;
        if (selectedVerseRefs.has(rawRef)) {
            selectedVerseRefs.delete(rawRef);
        } else {
            selectedVerseRefs.add(rawRef);
        }
        syncVerseSelectionDOM();
        syncVerseSelectionUI();
    }

    function buildSelectedSearchVersesText() {
        if (!resultsDiv || selectedVerseRefs.size === 0) return '';
        const selectedItems = [];
        resultsDiv.querySelectorAll('.verse').forEach((el) => {
            const info = extractVerseInfoFromElement(el);
            if (info && info.ref && selectedVerseRefs.has(info.ref)) {
                selectedItems.push(info);
            }
        });
        if (selectedItems.length === 0) return '';

        const groups = [];
        for (const item of selectedItems) {
            const last = groups[groups.length - 1];
            const canMerge = last
                && !item.isRange
                && !last.isRange
                && item.bookIdx >= 0
                && last.bookIdx === item.bookIdx
                && item.chap !== null
                && last.chap === item.chap
                && item.vnum === last.end + 1;
            if (canMerge) {
                last.end = item.vnum;
                last.verses.push({ vnum: item.vnum, text: item.text });
            } else {
                groups.push({
                    isRange: item.isRange,
                    book: item.book,
                    bookIdx: item.bookIdx,
                    chap: item.chap,
                    start: item.vnum,
                    end: item.vEnd,
                    ref: item.ref,
                    verses: [{ vnum: item.vnum, text: item.text }]
                });
            }
        }
        return groups.map((g) => {
            if (g.verses.length === 1) {
                return `${g.ref}\n${g.verses[0].text}`;
            }
            const header = `${g.book} ${g.chap}:${g.start}–${g.end}`;
            return `${header}\n${g.verses.map(v => `${v.vnum}. ${v.text}`).join('\n')}`;
        }).join('\n\n');
    }

    // --- Note Editor Modal (shared schema with reader.js) ---
    function formatLocalizedNoteRef(refStr) {
        if (!refStr) return '';
        const parsed = parseVerseRefString(refStr);
        if (parsed.bookIdx < 0 || parsed.chapterNum === null) return refStr;
        const uiBook = BOOKS[parsed.bookIdx][normalizeLang(window.currentUILang)] || parsed.rawBookName || parsed.bookName;
        const vPart = parsed.vStart !== null
            ? `:${parsed.vStart}${parsed.vEnd !== parsed.vStart ? '-' + parsed.vEnd : ''}`
            : '';
        return `${uiBook} ${parsed.chapterNum}${vPart}`;
    }

    function syncNoteEditorCounter() {
        if (!noteEditorCounter || !noteEditorInput) return;
        noteEditorCounter.textContent = `${noteEditorInput.value.length} / ${MAX_NOTE_TEXT_LEN}`;
    }

    function closeNoteEditorModal() {
        if (!noteEditorModal) return;
        noteEditorModal.style.display = 'none';
        activeNoteEditor = null;
        if (!isRangeModalOpen() && !isAssistantModalOpen()) {
            document.body.style.overflow = '';
        }
    }

    function syncNoteEditorUI() {
        if (!activeNoteEditor || !noteEditorModal) return;
        const uiCfg = getActiveUIConfig();
        const existing = notesByKeyMap[activeNoteEditor.key] || null;
        const isView = activeNoteEditor.mode === 'view' && Boolean(existing);
        const confirming = Boolean(activeNoteEditor.confirmDelete && existing);
        const displayRef = formatLocalizedNoteRef(activeNoteEditor.ref);

        if (noteEditorTitle) {
            noteEditorTitle.textContent = displayRef || uiCfg.noteActionLabel;
            noteEditorTitle.disabled = !isView;
            if (isView && displayRef) {
                noteEditorTitle.title = displayRef;
            } else {
                noteEditorTitle.removeAttribute('title');
            }
        }
        if (noteEditorViewText) {
            if (isView) {
                noteEditorViewText.textContent = existing.text;
                noteEditorViewText.style.display = '';
            } else {
                noteEditorViewText.style.display = 'none';
            }
        }
        if (noteEditorInput) {
            noteEditorInput.style.display = isView ? 'none' : '';
            noteEditorInput.placeholder = uiCfg.noteEditorPlaceholder;
        }
        if (noteEditorMeta) noteEditorMeta.style.display = isView ? 'none' : '';
        if (noteEditorDeleteConfirm) noteEditorDeleteConfirm.style.display = confirming ? '' : 'none';
        if (noteEditorDeleteConfirmText) noteEditorDeleteConfirmText.textContent = uiCfg.noteDeleteConfirmText;
        if (noteEditorDeleteCancelBtn) noteEditorDeleteCancelBtn.textContent = uiCfg.noteCancelText;
        if (noteEditorDeleteConfirmBtn) noteEditorDeleteConfirmBtn.textContent = uiCfg.noteDeleteText;
        if (noteEditorDeleteBtn) {
            noteEditorDeleteBtn.textContent = uiCfg.noteDeleteText;
            noteEditorDeleteBtn.style.display = (existing && !confirming) ? '' : 'none';
        }
        if (noteEditorEditBtn) {
            noteEditorEditBtn.textContent = uiCfg.noteEditLabel;
            noteEditorEditBtn.style.display = (isView && !confirming) ? '' : 'none';
        }
        if (noteEditorCopyBtn) {
            noteEditorCopyBtn.textContent = uiCfg.verseActionCopy;
            noteEditorCopyBtn.style.display = (isView && !confirming) ? '' : 'none';
        }
        if (noteEditorCancelBtn) {
            noteEditorCancelBtn.textContent = uiCfg.noteCancelText;
            noteEditorCancelBtn.style.display = (!isView && !confirming) ? '' : 'none';
        }
        if (noteEditorSaveBtn) {
            noteEditorSaveBtn.textContent = uiCfg.noteSaveText;
            noteEditorSaveBtn.style.display = (!isView && !confirming) ? '' : 'none';
        }
        if (noteEditorCloseBtn) {
            noteEditorCloseBtn.setAttribute('aria-label', uiCfg.closeLabel);
            noteEditorCloseBtn.title = uiCfg.closeLabel;
        }
        if (!isView) {
            syncNoteEditorCounter();
            setTimeout(() => {
                try {
                    if (noteEditorInput && activeNoteEditor && activeNoteEditor.mode === 'edit') {
                        noteEditorInput.focus();
                        noteEditorInput.setSelectionRange(noteEditorInput.value.length, noteEditorInput.value.length);
                    }
                } catch (e) {}
            }, 20);
        }
    }

    function openNoteEditorModal(info) {
        if (!noteEditorModal || !noteEditorInput || !info || !info.key) return;
        const existing = notesByKeyMap[info.key] || null;
        const refStr = info.ref || (existing ? existing.ref : '');
        const langCode = normalizeLang(info.lang || (existing ? existing.lang : window.currentLang));
        const mode = (info.mode === 'view' && existing) ? 'view' : 'edit';
        const origin = info.origin || (existing ? 'verseView' : 'new');

        activeNoteEditor = { key: info.key, ref: refStr, lang: langCode, mode, origin, confirmDelete: false };
        noteEditorInput.value = existing ? existing.text : '';
        noteEditorModal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
        syncNoteEditorUI();
    }

    function saveActiveNoteEditor() {
        if (!activeNoteEditor || !noteEditorInput) return;
        const uiCfg = getActiveUIConfig();
        const { key, ref, lang, origin } = activeNoteEditor;
        const trimmed = (noteEditorInput.value || '').trim();
        const hadNote = Boolean(notesByKeyMap[key]);
        if (!trimmed) {
            if (hadNote) {
                activeNoteEditor.confirmDelete = true;
                syncNoteEditorUI();
                return;
            }
            closeNoteEditorModal();
            return;
        }
        upsertNoteByKey(key, ref, lang, trimmed);
        showSearchNotice(uiCfg.noteSavedNotice);
        if (origin !== 'new') {
            activeNoteEditor.mode = 'view';
            activeNoteEditor.confirmDelete = false;
            syncNoteEditorUI();
        } else {
            closeNoteEditorModal();
        }
    }

    function deleteActiveNoteEditor() {
        if (!activeNoteEditor) return;
        const uiCfg = getActiveUIConfig();
        deleteNoteByKey(activeNoteEditor.key);
        showSearchNotice(uiCfg.noteDeletedNotice);
        closeNoteEditorModal();
    }

    loadBookmarksState();
    loadVerseColorsState();
    loadNotesState();

    // Wire Verse Action Modal buttons
    if (verseActionModal) {
        verseActionModal.addEventListener('click', (e) => {
            if (e.target === verseActionModal) closeVerseActionModal(280);
        });
    }
    if (verseActionCloseBtn) {
        verseActionCloseBtn.addEventListener('click', () => closeVerseActionModal(280));
    }
    if (verseActionCopyBtn) {
        verseActionCopyBtn.addEventListener('click', async () => {
            if (!activeVerseAction) return;
            const { text, ref } = activeVerseAction;
            const uiCfg = getActiveUIConfig();
            const copyStr = text ? `«${text}» (${ref})\n\n` : `${ref}`;
            const ok = await copyTextToClipboard(copyStr);
            if (ok) showSearchNotice(uiCfg.copied);
            closeVerseActionModal(450);
        });
    }
    if (verseActionSelectBtn) {
        verseActionSelectBtn.addEventListener('click', () => {
            if (!activeVerseAction) return;
            const selectedRef = activeVerseAction.ref;
            const prevEl = activeVerseAction.el;
            closeVerseActionModal(null);
            if (prevEl) {
                clearSharedFlashTimer(prevEl);
                prevEl.classList.remove('shared-flash');
            }
            enterVerseSelectionMode(selectedRef);
        });
    }
    if (verseActionBookmarkBtn) {
        verseActionBookmarkBtn.addEventListener('click', () => {
            if (!activeVerseAction) return;
            const { ref, lang } = activeVerseAction;
            const uiCfg = getActiveUIConfig();
            if (addBookmarkEntry(ref, lang)) {
                showSearchNotice(uiCfg.bookmarkAdded);
            }
            closeVerseActionModal(450);
        });
    }
    if (verseActionNoteBtn) {
        verseActionNoteBtn.addEventListener('click', () => {
            if (!activeVerseAction || !activeVerseAction.key) return;
            const key = activeVerseAction.key;
            const existing = notesByKeyMap[key] || null;
            const noteRef = activeVerseAction.isRange && activeVerseAction.chap !== null
                ? `${activeVerseAction.book} ${activeVerseAction.chap}:${activeVerseAction.vnum}`
                : activeVerseAction.ref;
            const snapshot = {
                key,
                ref: noteRef,
                lang: activeVerseAction.lang,
                mode: existing ? 'view' : 'edit',
                origin: existing ? 'verseView' : 'new'
            };
            const prevEl = activeVerseAction.el;
            closeVerseActionModal(null);
            if (prevEl) {
                clearSharedFlashTimer(prevEl);
                prevEl.classList.remove('shared-flash');
            }
            openNoteEditorModal(snapshot);
        });
    }
    if (verseActionPaintBtn && verseColorRow) {
        verseActionPaintBtn.addEventListener('click', () => {
            const willOpen = !verseColorRow.classList.contains('open');
            verseColorRow.classList.toggle('open', willOpen);
            verseActionPaintBtn.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
        });
    }
    verseColorSwatches.forEach((swatch) => {
        swatch.addEventListener('click', () => {
            if (!activeVerseAction || !activeVerseAction.key) return;
            const color = swatch.dataset.color || '';
            setVerseHighlightColorByKey(activeVerseAction.key, color);
            syncVerseActionColorUI(color);
            closeVerseActionModal(180);
        });
    });
    if (verseColorClearBtn) {
        verseColorClearBtn.addEventListener('click', () => {
            if (!activeVerseAction || !activeVerseAction.key) return;
            setVerseHighlightColorByKey(activeVerseAction.key, '');
            syncVerseActionColorUI('');
            closeVerseActionModal(180);
        });
    }
    if (verseActionShareBtn) {
        verseActionShareBtn.addEventListener('click', async () => {
            if (!activeVerseAction) return;
            const { el, text, ref } = activeVerseAction;
            closeVerseActionModal(null);
            if (text) {
                const outcome = await shareVerseText(text, ref);
                scheduleSharedFlashFade(el, outcome === 'copied' ? 450 : 280);
            } else {
                scheduleSharedFlashFade(el, 280);
            }
        });
    }

    // Wire Selection Bar buttons
    if (verseSelectionCopyBtn) {
        verseSelectionCopyBtn.addEventListener('click', async () => {
            const formatted = buildSelectedSearchVersesText();
            if (!formatted) return;
            const uiCfg = getActiveUIConfig();
            const ok = await copyTextToClipboard(formatted);
            if (ok) {
                showSearchNotice(uiCfg.copied);
                exitVerseSelectionMode();
            }
        });
    }
    if (verseSelectionShareBtn) {
        verseSelectionShareBtn.addEventListener('click', async () => {
            const formatted = buildSelectedSearchVersesText();
            if (!formatted) return;
            const uiCfg = getActiveUIConfig();
            if (navigator.share) {
                try {
                    await navigator.share({ title: uiCfg.shareTitle, text: formatted });
                    exitVerseSelectionMode();
                } catch (err) {
                    if (!err || err.name !== 'AbortError') {
                        const ok = await copyTextToClipboard(formatted);
                        if (ok) {
                            showSearchNotice(uiCfg.copied);
                            exitVerseSelectionMode();
                        }
                    }
                }
            } else {
                const ok = await copyTextToClipboard(formatted);
                if (ok) {
                    showSearchNotice(uiCfg.copied);
                    exitVerseSelectionMode();
                }
            }
        });
    }
    if (verseSelectionCancelBtn) {
        verseSelectionCancelBtn.addEventListener('click', () => exitVerseSelectionMode());
    }

    // Wire Note Editor Modal buttons
    if (noteEditorCloseBtn) noteEditorCloseBtn.onclick = closeNoteEditorModal;
    if (noteEditorModal) {
        noteEditorModal.addEventListener('click', (e) => {
            if (e.target === noteEditorModal) closeNoteEditorModal();
        });
    }
    if (noteEditorTitle) {
        noteEditorTitle.addEventListener('click', () => {
            if (!activeNoteEditor || !activeNoteEditor.ref || activeNoteEditor.mode !== 'view') return;
            const targetRef = activeNoteEditor.ref;
            const targetLang = normalizeLang(activeNoteEditor.lang || window.currentLang);
            closeNoteEditorModal();
            saveScrollPosition(false);
            flushSaveStateAndNavigate(`reader.html?ref=${encodeURIComponent(targetRef)}&lang=${targetLang}`);
        });
    }
    if (noteEditorEditBtn) {
        noteEditorEditBtn.addEventListener('click', () => {
            if (!activeNoteEditor) return;
            activeNoteEditor.confirmDelete = false;
            activeNoteEditor.mode = 'edit';
            syncNoteEditorUI();
        });
    }
    if (noteEditorCopyBtn) {
        noteEditorCopyBtn.addEventListener('click', async () => {
            if (!activeNoteEditor) return;
            const existing = notesByKeyMap[activeNoteEditor.key] || null;
            if (!existing || !existing.text) return;
            const uiCfg = getActiveUIConfig();
            const ok = await copyTextToClipboard(existing.text);
            if (ok) showSearchNotice(uiCfg.copied);
        });
    }
    if (noteEditorCancelBtn) {
        noteEditorCancelBtn.onclick = () => {
            if (activeNoteEditor && activeNoteEditor.mode === 'edit' && notesByKeyMap[activeNoteEditor.key] && activeNoteEditor.origin !== 'new') {
                activeNoteEditor.confirmDelete = false;
                activeNoteEditor.mode = 'view';
                syncNoteEditorUI();
            } else {
                closeNoteEditorModal();
            }
        };
    }
    if (noteEditorInput) {
        noteEditorInput.addEventListener('input', syncNoteEditorCounter);
        noteEditorInput.addEventListener('keydown', (e) => {
            if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
                e.preventDefault();
                saveActiveNoteEditor();
            }
        });
    }
    if (noteEditorSaveBtn) noteEditorSaveBtn.addEventListener('click', saveActiveNoteEditor);
    if (noteEditorDeleteBtn) {
        noteEditorDeleteBtn.addEventListener('click', () => {
            if (!activeNoteEditor || !notesByKeyMap[activeNoteEditor.key]) return;
            activeNoteEditor.confirmDelete = true;
            syncNoteEditorUI();
        });
    }
    if (noteEditorDeleteCancelBtn) {
        noteEditorDeleteCancelBtn.addEventListener('click', () => {
            if (!activeNoteEditor) return;
            activeNoteEditor.confirmDelete = false;
            syncNoteEditorUI();
        });
    }
    if (noteEditorDeleteConfirmBtn) {
        noteEditorDeleteConfirmBtn.addEventListener('click', deleteActiveNoteEditor);
    }

    // Wire resultsDiv interactions: click anywhere on .verse navigates; long-press / two-finger / right-click opens verse action menu
    if (resultsDiv) {
        let pressTimer = null;
        let pressVisualTimer = null;
        let activePressEl = null;
        let pressStartX = 0;
        let pressStartY = 0;
        let twoFingerStart = null;
        let mouseDownX = 0;
        let mouseDownY = 0;

        const cancelVersePress = () => {
            if (pressTimer) {
                clearTimeout(pressTimer);
                pressTimer = null;
            }
            if (pressVisualTimer) {
                clearTimeout(pressVisualTimer);
                pressVisualTimer = null;
            }
            if (activePressEl) {
                activePressEl.classList.remove('pressing');
                activePressEl = null;
            }
        };

        const startVersePress = (e) => {
            if (e.type === 'mousedown' && e.button !== 0) return;
            if (verseSelectionMode) return;
            if (isVerseActionModalOpen() || isNoteEditorModalOpen() || isRangeModalOpen() || isAssistantModalOpen() || isAnySimpleSheetOpen()) return;
            const item = e.target.closest('.verse');
            if (!item || !resultsDiv.contains(item)) return;
            cancelVersePress();
            activePressEl = item;
            if (e.touches && e.touches[0]) {
                pressStartX = e.touches[0].clientX;
                pressStartY = e.touches[0].clientY;
            } else if (e.type === 'mousedown') {
                pressStartX = e.clientX;
                pressStartY = e.clientY;
                mouseDownX = e.clientX;
                mouseDownY = e.clientY;
            }
            pressVisualTimer = setTimeout(() => {
                pressVisualTimer = null;
                if (activePressEl === item) {
                    item.classList.add('pressing');
                }
            }, 110);
            pressTimer = setTimeout(() => {
                pressTimer = null;
                if (pressVisualTimer) {
                    clearTimeout(pressVisualTimer);
                    pressVisualTimer = null;
                }
                setSuppressNextClick(750);
                if (navigator.vibrate) {
                    try { navigator.vibrate(40); } catch (err) {}
                }
                activePressEl = null;
                openVerseActionModal(item);
            }, 700);
        };

        resultsDiv.addEventListener('touchstart', (e) => {
            if (e.touches && e.touches.length === 2) {
                cancelVersePress();
                const t0 = e.touches[0];
                const t1 = e.touches[1];
                const targetItem = (t0.target && t0.target.closest ? t0.target.closest('.verse') : null)
                    || (e.target && e.target.closest ? e.target.closest('.verse') : null);
                twoFingerStart = {
                    time: Date.now(),
                    x0: t0.clientX,
                    y0: t0.clientY,
                    x1: t1.clientX,
                    y1: t1.clientY,
                    moved: false,
                    item: (targetItem && resultsDiv.contains(targetItem)) ? targetItem : null
                };
                return;
            }
            if (e.touches && e.touches.length > 2) {
                twoFingerStart = null;
                cancelVersePress();
                return;
            }
            twoFingerStart = null;
            startVersePress(e);
        }, { passive: true });

        resultsDiv.addEventListener('touchmove', (e) => {
            if (twoFingerStart && e.touches && e.touches.length >= 2) {
                const t0 = e.touches[0];
                const t1 = e.touches[1];
                if (Math.hypot(t0.clientX - twoFingerStart.x0, t0.clientY - twoFingerStart.y0) > 16
                    || Math.hypot(t1.clientX - twoFingerStart.x1, t1.clientY - twoFingerStart.y1) > 16) {
                    twoFingerStart.moved = true;
                }
            }
            if (!activePressEl || !e.touches || !e.touches[0]) return;
            if (Math.abs(e.touches[0].clientX - pressStartX) > 10 || Math.abs(e.touches[0].clientY - pressStartY) > 10) {
                cancelVersePress();
            }
        }, { passive: true });

        resultsDiv.addEventListener('touchend', (e) => {
            cancelVersePress();
            if (twoFingerStart && e.touches && e.touches.length === 0) {
                const gesture = twoFingerStart;
                twoFingerStart = null;
                const elapsed = Date.now() - gesture.time;
                if (!gesture.moved && elapsed <= 450 && gesture.item && !verseSelectionMode
                    && !isVerseActionModalOpen() && !isNoteEditorModalOpen() && !isRangeModalOpen() && !isAssistantModalOpen() && !isAnySimpleSheetOpen()) {
                    setSuppressNextClick(750);
                    openVerseActionModal(gesture.item);
                }
            }
        }, { passive: true });

        resultsDiv.addEventListener('touchcancel', () => {
            twoFingerStart = null;
            cancelVersePress();
        }, { passive: true });

        resultsDiv.addEventListener('mousedown', startVersePress);
        resultsDiv.addEventListener('mousemove', (e) => {
            if (!activePressEl) return;
            if (Math.abs(e.clientX - mouseDownX) > 6 || Math.abs(e.clientY - mouseDownY) > 6) {
                cancelVersePress();
            }
        });
        resultsDiv.addEventListener('mouseup', cancelVersePress);
        resultsDiv.addEventListener('mouseleave', cancelVersePress);

        resultsDiv.addEventListener('contextmenu', (e) => {
            const item = e.target.closest('.verse');
            if (!item || !resultsDiv.contains(item)) return;
            e.preventDefault();
            if (verseSelectionMode) return;
            if (isVerseActionModalOpen() || isNoteEditorModalOpen() || isRangeModalOpen() || isAssistantModalOpen() || isAnySimpleSheetOpen()) return;
            cancelVersePress();
            setSuppressNextClick(500);
            openVerseActionModal(item);
        });

        resultsDiv.onclick = function(e) {
            if (suppressNextResultClick) {
                suppressNextResultClick = false;
                clearTimeout(suppressClickResetTimer);
                suppressClickResetTimer = null;
                e.preventDefault();
                return;
            }
            const verseEl = e.target.closest('.verse');
            if (!verseEl || !resultsDiv.contains(verseEl)) return;
            if (verseSelectionMode) {
                e.preventDefault();
                toggleVerseSelectionFromElement(verseEl);
                return;
            }
            try {
                const sel = window.getSelection();
                if (sel && sel.toString().trim().length > 0) return;
            } catch (err) {}
            const refEl = verseEl.querySelector('.ref');
            if (!refEl) return;
            e.preventDefault();
            const ref = (refEl.textContent || '').replace('● ', '').trim();
            handleRefClick(refEl, ref);
        };
    }

    window.performSearch = function(preserveScroll) {
        const isRestoring = preserveScroll === true;
        const query = searchInput.value.trim();
        if (!resultsDiv) return;
        if (!isRestoring) {
            localStorage.setItem('lastSearchScroll', '0');
            if (window.scrollY > 0) window.scrollTo(0, 0);
        }
        if (query.length < 2) {
            if (resultsDiv.firstChild) resultsDiv.textContent = '';
            document.body.classList.remove('has-results');
            window.updateCounterUI(0);
            clearSavedSearch();
            return;
        }
        document.body.classList.add('has-results');
        syncSearchClearBtn();

        const allBooksSelected = selectedRangeBooks.size === BOOKS.length;
        const allowedBookSet = allBooksSelected ? null : getAllowedBookSet(window.currentLang);

        const match = query.match(refRegex);
        if (match && /\p{L}/u.test(match[1])) {
            const fullBookName = lookupBook(match[1], window.currentLang);
            const chapter = match[2];
            const vStart = parseInt(match[3] || '1', 10);
            const vEnd = match[4] ? parseInt(match[4], 10) : vStart;

            if (fullBookName && (!allowedBookSet || allowedBookSet.has(fullBookName))) {
                let combinedText = '';
                let foundAny = false;
                for (let v = vStart; v <= vEnd; v++) {
                    const ref = `${fullBookName} ${chapter}:${v}`;
                    const refPadded = `${fullBookName} ${chapter}:${String(v).padStart(2, '0')}`;
                    const text = window.currentLangData[ref] || window.currentLangData[refPadded];
                    if (text) {
                        combinedText += `<b style="color: #888; font-size: 0.8em; margin-left: 5px;">${v}</b> ${text} `;
                        foundAny = true;
                    }
                }
                if (foundAny) {
                    let displayRef = `${fullBookName} ${chapter}:${vStart}`;
                    if (match[4]) displayRef += `-${vEnd}`;
                    renderDirectResult(displayRef, combinedText);
                    if (countDisplay) window.updateCounterUI(1);
                    scheduleSaveState();
                    return;
                }
            }
        }

        const index = getSearchIndex(window.currentLang, window.currentLangData);
        const refs = index.refs;
        const texts = index.texts;
        const lowerTexts = index.lowerTexts;
        const bookNames = index.bookNames;
        const total = refs.length;
        const clickedSet = new Set(getClickedRefs());
        const htmlParts = [];
        let count = 0;
        const isExact = exactMatch ? exactMatch.checked : false;

        if (isExact) {
            let testRegex;
            let highlightRegex;
            try {
                const escapedQuery = query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
                testRegex = new RegExp(`(?<![\\p{L}\\p{N}])${escapedQuery}(?![\\p{L}\\p{N}])`, 'iu');
                highlightRegex = new RegExp(`(?<![\\p{L}\\p{N}])${escapedQuery}(?![\\p{L}\\p{N}])`, 'giu');
            } catch (e) { return; }
            for (let i = 0; i < total; i++) {
                if (allowedBookSet && !allowedBookSet.has(bookNames[i])) continue;
                const text = texts[i];
                if (testRegex.test(text)) {
                    count++;
                    const ref = refs[i];
                    const cls = clickedSet.has(ref) ? 'ref clicked' : 'ref';
                    htmlParts.push(`<div class="verse"><span class="${cls}">${ref}</span> ${text.replace(highlightRegex, '<mark>$&</mark>')}</div>`);
                    if (count >= 999) break;
                }
            }
        } else {
            const searchWords = Array.from(new Set(query.toLowerCase().split(/\s+/).filter(w => w.length > 1)));
            const wordCount = searchWords.length;
            if (wordCount === 0) {
                if (resultsDiv.firstChild) resultsDiv.textContent = '';
                if (countDisplay) window.updateCounterUI(0);
                return;
            }
            const sortedWords = searchWords.slice().sort((a, b) => b.length - a.length);
            const pattern = sortedWords.map(w => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|');
            const highlightRegex = new RegExp(`(${pattern})`, 'gi');

            for (let i = 0; i < total; i++) {
                if (allowedBookSet && !allowedBookSet.has(bookNames[i])) continue;
                const textLower = lowerTexts[i];
                let matched = true;
                for (let w = 0; w < wordCount; w++) {
                    if (textLower.indexOf(searchWords[w]) === -1) {
                        matched = false;
                        break;
                    }
                }
                if (matched) {
                    count++;
                    const ref = refs[i];
                    const cls = clickedSet.has(ref) ? 'ref clicked' : 'ref';
                    htmlParts.push(`<div class="verse"><span class="${cls}">${ref}</span> ${texts[i].replace(highlightRegex, '<mark>$1</mark>')}</div>`);
                    if (count >= 999) break;
                }
            }
        }

        resultsDiv.innerHTML = htmlParts.join('');
        applyVerseMetaToDOM();
        if (countDisplay) window.updateCounterUI(count);
        scheduleSaveState();
    };

    function saveState() {
        try {
            localStorage.setItem('lastSearchResults', getCleanResultsHTML());
        } catch (e) {
            localStorage.removeItem('lastSearchResults');
        }
        localStorage.setItem('lastSearchQuery', searchInput.value);
        localStorage.setItem('lastResultCount', countDisplay ? countDisplay.textContent : '0');
        localStorage.setItem('lastSearchLang', window.currentLang);
        localStorage.setItem('lastSearchExact', exactMatch && exactMatch.checked ? '1' : '0');
        if (window.AppStateStore) window.AppStateStore.persistNow();
    }

    function scheduleSaveState() {
        // Одразу фіксуємо метадані пошуку в cookie + localStorage, а повний HTML — з невеликою затримкою
        localStorage.setItem('lastSearchQuery', searchInput.value);
        localStorage.setItem('lastResultCount', countDisplay ? countDisplay.textContent : '0');
        localStorage.setItem('lastSearchLang', window.currentLang);
        localStorage.setItem('lastSearchExact', exactMatch && exactMatch.checked ? '1' : '0');
        if (window.AppStateStore) window.AppStateStore.schedulePersist(250);
        clearTimeout(saveStateTimer);
        saveStateTimer = setTimeout(() => {
            saveStateTimer = null;
            if (searchInput && searchInput.value.trim().length >= 2) {
                saveState();
            }
        }, 250);
    }

    function flushSaveState() {
        if (saveStateTimer) {
            clearTimeout(saveStateTimer);
            saveStateTimer = null;
        }
        if (searchInput && searchInput.value.trim().length >= 2) {
            saveState();
        } else if (window.AppStateStore) {
            window.AppStateStore.persistNow();
        }
    }

    function flushSaveStateAndNavigate(url) {
        if (saveStateTimer) {
            clearTimeout(saveStateTimer);
            saveStateTimer = null;
        }
        if (searchInput && searchInput.value.trim().length >= 2 && resultsDiv && resultsDiv.innerHTML !== '') {
            const nextHtml = getCleanResultsHTML();
            if (localStorage.getItem('lastSearchResults') !== nextHtml) {
                try {
                    localStorage.setItem('lastSearchResults', nextHtml);
                } catch (e) {
                    localStorage.removeItem('lastSearchResults');
                }
            }
            if (localStorage.getItem('lastSearchQuery') !== searchInput.value) {
                localStorage.setItem('lastSearchQuery', searchInput.value);
            }
            const nextCount = countDisplay ? countDisplay.textContent : '0';
            if (localStorage.getItem('lastResultCount') !== nextCount) {
                localStorage.setItem('lastResultCount', nextCount);
            }
            if (localStorage.getItem('lastSearchLang') !== window.currentLang) {
                localStorage.setItem('lastSearchLang', window.currentLang);
            }
            const nextExact = exactMatch && exactMatch.checked ? '1' : '0';
            if (localStorage.getItem('lastSearchExact') !== nextExact) {
                localStorage.setItem('lastSearchExact', nextExact);
            }
        }
        if (window.AppStateStore && typeof window.AppStateStore.flushAndNavigate === 'function') {
            window.AppStateStore.flushAndNavigate(url);
        } else {
            if (window.AppStateStore) window.AppStateStore.persistNow();
            window.location.href = url;
        }
    }

    function syncResultRefLinks() {
        if (!resultsDiv) return;
        const clickedSet = new Set(getClickedRefs());
        resultsDiv.querySelectorAll('.ref').forEach(el => {
            const ref = (el.textContent || '').replace('● ', '').trim();
            el.classList.toggle('clicked', Boolean(ref && clickedSet.has(ref)));
        });
        applyVerseMetaToDOM();
    }

    function applySearchLangIndicator(langCode) {
        const cfg = LANG_CONFIG[langCode] || LANG_CONFIG.ukr;
        if (langToggle) {
            langToggle.innerText = cfg.label;
        }
        if (langMenu) {
            langMenu.querySelectorAll('.lang-option').forEach(btn => {
                btn.classList.toggle('active', btn.dataset.lang === langCode);
            });
        }
        if (simpleSearchLangRow) {
            simpleSearchLangRow.querySelectorAll('.simple-seg-btn[data-searchlang]').forEach(btn => {
                btn.classList.toggle('active', btn.dataset.searchlang === langCode);
            });
        }
        if (simpleTextLangRow) {
            const readerLang = normalizeLang(localStorage.getItem('lastBibleLang') || langCode);
            simpleTextLangRow.querySelectorAll('.simple-seg-btn[data-lang]').forEach(btn => {
                btn.classList.toggle('active', btn.dataset.lang === readerLang);
            });
        }
    }

    function updateEmptyFileHeading() {
        if (!titleHeading) return;
        if (!window.currentEmptyFile) {
            titleHeading.textContent = '';
            return;
        }
        const uiCfg = LANG_CONFIG[window.currentUILang] || LANG_CONFIG.ukr;
        titleHeading.textContent = `${uiCfg.emptyFilePrefix} ${window.currentEmptyFile} ${uiCfg.emptyFileSuffix}`;
    }

    window.applyUILanguage = function(uiLangCode) {
        const normalizedUI = normalizeLang(uiLangCode);
        window.currentUILang = normalizedUI;
        const cfg = LANG_CONFIG[normalizedUI] || LANG_CONFIG.ukr;

        document.documentElement.lang = cfg.htmlLang;
        document.title = cfg.appTitle;
        if (langToggle) langToggle.title = cfg.langTitle;
        if (searchInput) searchInput.placeholder = cfg.placeholder;
        if (copyRefsBtn) {
            copyRefsBtn.title = cfg.copyTitle;
            copyRefsBtn.setAttribute('aria-label', cfg.copyTitle);
        }
        if (rangeBtn) {
            rangeBtn.title = cfg.rangeTitle;
            rangeBtn.setAttribute('aria-label', cfg.rangeTitle);
        }
        if (searchClearBtn) {
            searchClearBtn.title = cfg.clearTitle;
            searchClearBtn.setAttribute('aria-label', cfg.clearTitle);
        }
        const exactLabel = document.querySelector('.toggle-label');
        if (exactLabel) exactLabel.title = cfg.exactTitle;
        if (openReaderBtn) {
            openReaderBtn.title = cfg.readerBtnTitle;
            openReaderBtn.setAttribute('aria-label', cfg.readerBtnTitle);
        }
        if (assistantBtn) {
            assistantBtn.textContent = cfg.assistantLabel;
            assistantBtn.title = cfg.assistantBtnTitle;
            assistantBtn.setAttribute('aria-label', cfg.assistantLabel);
        }
        if (assistantModalTitle) assistantModalTitle.textContent = cfg.assistantTitle;
        if (assistantCloseBtn) assistantCloseBtn.setAttribute('aria-label', cfg.closeLabel);
        if (assistantInput) assistantInput.placeholder = cfg.assistantPlaceholder;
        if (assistantCancelBtn) assistantCancelBtn.textContent = cfg.assistantCancel;
        if (assistantSubmitBtn) {
            assistantSubmitBtn.textContent = assistantBusy ? cfg.assistantLoading : cfg.assistantSubmit;
        }
        syncAssistantConnectivityUI();
        syncSimpleCounterAndCopyUI(lastDisplayedCount);
        syncSimpleUILabels();

        updateRangeBtnState();
        if (isRangeModalOpen()) {
            renderRangeModal();
        }
        updateEmptyFileHeading();

        if (typeof window.updateInstallUI === 'function') {
            window.updateInstallUI(normalizedUI);
        }
    };

    const TOOLBAR_MODE_KEY = 'toolbarMode';
    const MOBILE_DEFAULT_TOOLBAR_QUERY = '(max-width: 767px), (max-height: 500px) and (hover: none) and (pointer: coarse)';
    const mobileToolbarMQ = window.matchMedia ? window.matchMedia(MOBILE_DEFAULT_TOOLBAR_QUERY) : null;
    function getDefaultToolbarMode() {
        return (mobileToolbarMQ && mobileToolbarMQ.matches) ? 'simple' : 'detailed';
    }
    function getToolbarMode() {
        const raw = localStorage.getItem(TOOLBAR_MODE_KEY);
        if (raw === 'simple' || raw === 'detailed') return raw;
        return getDefaultToolbarMode();
    }
    if (mobileToolbarMQ && typeof mobileToolbarMQ.addEventListener === 'function') {
        mobileToolbarMQ.addEventListener('change', () => {
            const stored = localStorage.getItem(TOOLBAR_MODE_KEY);
            if (stored !== 'simple' && stored !== 'detailed') {
                applyToolbarMode(getDefaultToolbarMode());
            }
        });
    }

    function applyToolbarMode(mode) {
        const valid = mode === 'simple' ? 'simple' : 'detailed';
        document.documentElement.dataset.toolbarMode = valid;
        if (valid !== 'simple') {
            closeSimpleSheets();
        }
        if (simpleToolbarModeRow) {
            simpleToolbarModeRow.querySelectorAll('.simple-seg-btn[data-toolbarmode]').forEach(btn => {
                btn.classList.toggle('active', btn.dataset.toolbarmode === valid);
            });
        }
        syncSimpleBottomNavState();
        if (isAssistantModalOpen()) syncAssistantModalOffset();
    }

    function isAnySimpleSheetOpen() {
        return Boolean(
            (simpleFavoritesSheet && simpleFavoritesSheet.classList.contains('open')) ||
            (simpleAppearanceSheet && simpleAppearanceSheet.classList.contains('open'))
        );
    }

    function syncSimpleBottomNavState() {
        const savedOpen = Boolean(simpleFavoritesSheet && simpleFavoritesSheet.classList.contains('open'));
        const viewOpen = Boolean(simpleAppearanceSheet && simpleAppearanceSheet.classList.contains('open'));
        const assistantOpen = isAssistantModalOpen();
        if (simpleNavSavedBtn) {
            simpleNavSavedBtn.classList.toggle('active', savedOpen);
            simpleNavSavedBtn.setAttribute('aria-expanded', savedOpen ? 'true' : 'false');
        }
        if (simpleNavViewBtn) {
            simpleNavViewBtn.classList.toggle('active', viewOpen);
            simpleNavViewBtn.setAttribute('aria-expanded', viewOpen ? 'true' : 'false');
        }
        if (simpleNavAssistantBtn) {
            simpleNavAssistantBtn.classList.toggle('active', assistantOpen);
            simpleNavAssistantBtn.setAttribute('aria-expanded', assistantOpen ? 'true' : 'false');
        }
        if (simpleNavSearchBtn) {
            simpleNavSearchBtn.classList.toggle('active', !savedOpen && !viewOpen && !assistantOpen);
        }
    }

    function closeSimpleSheets() {
        if (simpleFavoritesSheet) simpleFavoritesSheet.classList.remove('open');
        if (simpleAppearanceSheet) simpleAppearanceSheet.classList.remove('open');
        if (simpleSheetBackdrop) simpleSheetBackdrop.classList.remove('open');
        syncSimpleBottomNavState();
    }

    function syncSimpleFavoritesState() {
        let hasActivePlan = false;
        let isBannerVisible = false;
        let subText = '';
        try {
            const raw = localStorage.getItem('activeReadingPlan');
            const parsed = raw ? JSON.parse(raw) : null;
            if (parsed && parsed.planId) {
                const uiLang = normalizeLang(window.currentUILang || 'ukr');
                const uiCfg = LANG_CONFIG[uiLang] || LANG_CONFIG.ukr;
                const planId = String(parsed.planId);
                let shortName = '';
                let totalDays = 0;

                if (uiCfg.presetPlans && uiCfg.presetPlans[planId]) {
                    shortName = uiCfg.presetPlans[planId].shortName || '';
                    totalDays = uiCfg.presetPlans[planId].days || 1;
                } else {
                    const rawPlans = localStorage.getItem('bibleReadingPlans');
                    const customPlans = rawPlans ? JSON.parse(rawPlans) : [];
                    if (Array.isArray(customPlans)) {
                        const found = customPlans.find(p => p && String(p.id) === planId);
                        if (found) {
                            shortName = found.shortName || found.fullName || uiCfg.readingPlanText || '';
                            totalDays = Math.max(
                                1,
                                parseInt(found.days, 10) || (Array.isArray(found.customSchedule) ? found.customSchedule.length : 1)
                            );
                        }
                    }
                }

                hasActivePlan = Boolean(shortName || totalDays > 0);
                if (hasActivePlan) {
                    isBannerVisible = parsed.bannerVisible !== false;
                    const parsedBannerDay = parseInt(parsed.bannerDay, 10);
                    let dayNum = 1;
                    if (Number.isInteger(parsedBannerDay) && parsedBannerDay >= 1 && parsedBannerDay <= totalDays) {
                        dayNum = parsedBannerDay;
                    } else if (typeof parsed.startDate === 'string' && parsed.startDate.trim()) {
                        const m = parsed.startDate.trim().match(/^(\d{4})-(\d{2})-(\d{2})$/);
                        if (m) {
                            const now = new Date();
                            const utc1 = Date.UTC(parseInt(m[1], 10), parseInt(m[2], 10) - 1, parseInt(m[3], 10));
                            const utc2 = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
                            const diff = Math.floor((utc2 - utc1) / 86400000);
                            dayNum = Math.min(Math.max(1, totalDays), Math.max(1, diff + 1));
                        }
                    }
                    const dayStr = (uiCfg.planDayOf || 'День {d}/{n}')
                        .replace('{d}', String(dayNum))
                        .replace('{n}', String(totalDays));
                    subText = shortName ? `${shortName} • ${dayStr}` : dayStr;
                }
            }
        } catch (e) {}
        if (simpleReadTodayBtn) {
            simpleReadTodayBtn.disabled = !hasActivePlan;
            simpleReadTodayBtn.setAttribute('aria-disabled', hasActivePlan ? 'false' : 'true');
            simpleReadTodayBtn.classList.toggle('active', hasActivePlan && isBannerVisible);
        }
        if (simplePlanProgressBtn) {
            simplePlanProgressBtn.disabled = !hasActivePlan;
            simplePlanProgressBtn.setAttribute('aria-disabled', hasActivePlan ? 'false' : 'true');
        }
        if (simpleReadTodaySub) simpleReadTodaySub.textContent = subText;
    }

    function syncSimpleAppearanceState() {
        const isParallel = localStorage.getItem('parallelMode') === '1';
        const isSync = localStorage.getItem('syncParallel') !== '0';
        const pLang = normalizeLang(localStorage.getItem('parallelLang') || 'en');
        const mainLang = normalizeLang(localStorage.getItem('lastBibleLang') || window.currentLang || 'ukr');

        if (simpleParallelCheckbox) simpleParallelCheckbox.checked = isParallel;
        if (simpleParallelSub) simpleParallelSub.classList.toggle('hidden', !isParallel);
        if (simpleSyncParallelCheckbox) simpleSyncParallelCheckbox.checked = isSync;

        if (simpleLang2Row) {
            simpleLang2Row.querySelectorAll('.simple-seg-btn[data-lang2]').forEach(btn => {
                btn.classList.toggle('active', btn.dataset.lang2 === pLang);
            });
        }
        if (simpleTextLangRow) {
            simpleTextLangRow.querySelectorAll('.simple-seg-btn[data-lang]').forEach(btn => {
                btn.classList.toggle('active', btn.dataset.lang === mainLang);
            });
        }
        const activeTheme = window.BibleTheme ? window.BibleTheme.getMode() : (localStorage.getItem('nightMode') || 'light');
        if (simpleThemeRow) {
            simpleThemeRow.querySelectorAll('.simple-seg-btn[data-nightmode]').forEach(btn => {
                btn.classList.toggle('active', btn.dataset.nightmode === activeTheme);
            });
        }
        const normalizedUI = normalizeLang(window.currentUILang);
        if (simpleUiLangRow) {
            simpleUiLangRow.querySelectorAll('.simple-seg-btn[data-uilang]').forEach(btn => {
                btn.classList.toggle('active', btn.dataset.uilang === normalizedUI);
            });
        }
        const activeMode = getToolbarMode();
        if (simpleToolbarModeRow) {
            simpleToolbarModeRow.querySelectorAll('.simple-seg-btn[data-toolbarmode]').forEach(btn => {
                btn.classList.toggle('active', btn.dataset.toolbarmode === activeMode);
            });
        }
        syncSimpleQuickAccessUI();
    }

    function openSimpleSheet(sheetEl) {
        if (!sheetEl) return;
        const alreadyOpen = sheetEl.classList.contains('open');
        closeLangMenu();
        if (isRangeModalOpen()) closeRangeModal();
        if (isAssistantModalOpen()) closeAssistantModal();
        closeSimpleSheets();
        if (alreadyOpen) return;
        if (sheetEl === simpleFavoritesSheet) syncSimpleFavoritesState();
        if (sheetEl === simpleAppearanceSheet) syncSimpleAppearanceState();
        sheetEl.classList.add('open');
        if (simpleSheetBackdrop) simpleSheetBackdrop.classList.add('open');
        syncSimpleBottomNavState();
    }

    function syncSimpleUILabels() {
        const normalizedUI = normalizeLang(window.currentUILang);
        const cfg = LANG_CONFIG[normalizedUI] || LANG_CONFIG.ukr;
        if (simpleBottomNav) simpleBottomNav.setAttribute('aria-label', cfg.simpleNavAriaLabel);
        if (simpleNavReadLabel) simpleNavReadLabel.innerText = cfg.simpleNavRead;
        if (simpleNavSearchLabel) simpleNavSearchLabel.innerText = cfg.simpleNavSearch;
        if (simpleNavSavedLabel) simpleNavSavedLabel.innerText = cfg.simpleNavSaved;
        if (simpleNavAssistantLabel) simpleNavAssistantLabel.innerText = cfg.simpleNavAssistant;
        if (simpleNavViewLabel) simpleNavViewLabel.innerText = cfg.simpleNavView;
        if (simpleRangeBtnLabel) simpleRangeBtnLabel.innerText = cfg.simpleRangeBtnText;
        if (simpleRangeBtn) {
            simpleRangeBtn.title = cfg.rangeTitle;
            simpleRangeBtn.setAttribute('aria-label', cfg.rangeTitle);
        }
        if (simpleExactLabel) simpleExactLabel.innerText = cfg.exactTitle;
        if (simpleSearchLangLabel) simpleSearchLangLabel.innerText = cfg.simpleSearchLangLabel;
        if (simpleCopyRefsLabel && !simpleCopyRefsBtn?.classList.contains('copied')) {
            simpleCopyRefsLabel.innerText = cfg.simpleCopyRefsLabel;
        }
        if (rangeBooksSectionLabel) rangeBooksSectionLabel.innerText = cfg.simpleBooksSectionLabel;

        if (simpleFavoritesTitle) simpleFavoritesTitle.innerText = cfg.simpleNavSaved;
        if (simpleFavoritesCloseBtn) {
            simpleFavoritesCloseBtn.title = cfg.closeLabel;
            simpleFavoritesCloseBtn.setAttribute('aria-label', cfg.closeLabel);
        }
        if (simpleReadTodayLabel) simpleReadTodayLabel.innerText = cfg.readTodayText;
        if (simpleBookmarksLabel) simpleBookmarksLabel.innerText = cfg.bookmarksBtnText;
        if (simpleNotesLabel) simpleNotesLabel.innerText = cfg.notesBtnText;
        if (simpleHistoryLabel) simpleHistoryLabel.innerText = cfg.recentHistoryText;
        if (simplePlanGroupLabel) simplePlanGroupLabel.innerText = cfg.readingPlanText;
        if (simplePlanProgressBtn) simplePlanProgressBtn.innerText = cfg.planProgressText;
        if (simpleOpenPlanBtn) simpleOpenPlanBtn.innerText = cfg.openPlanText;
        if (simpleCreatePlanBtn) simpleCreatePlanBtn.innerText = cfg.createPlanText;

        if (simpleAppearanceTitle) simpleAppearanceTitle.innerText = cfg.simpleNavView;
        if (simpleAppearanceCloseBtn) {
            simpleAppearanceCloseBtn.title = cfg.closeLabel;
            simpleAppearanceCloseBtn.setAttribute('aria-label', cfg.closeLabel);
        }
        if (simpleParallelLabel) simpleParallelLabel.innerText = cfg.parallelTitle;
        if (simpleSyncParallelLabel) simpleSyncParallelLabel.innerText = cfg.syncParallelText;
        if (simpleLang2Label) simpleLang2Label.innerText = cfg.simpleLang2Label;
        if (simpleTextLangLabel) simpleTextLangLabel.innerText = cfg.simpleTextLangLabel;
        if (simpleFontLabel) simpleFontLabel.innerText = cfg.fontSizeLabel;
        if (simpleThemeLabel) simpleThemeLabel.innerText = cfg.nightModeBtnText;
        if (simpleThemeRow) {
            const themeLabels = {
                dark: cfg.nightModeDark,
                paper: cfg.nightModePaper,
                light: cfg.nightModeLight,
                auto: cfg.nightModeAuto,
                system: cfg.nightModeSystem
            };
            simpleThemeRow.querySelectorAll('.simple-seg-btn[data-nightmode]').forEach(btn => {
                const m = btn.dataset.nightmode;
                if (themeLabels[m]) btn.innerText = themeLabels[m];
            });
        }
        if (simpleUiLangLabel) simpleUiLangLabel.innerText = cfg.simpleUiLangLabel;
        if (typeof syncVerseActionLabels === 'function') syncVerseActionLabels();
        if (typeof syncVerseSelectionUI === 'function') syncVerseSelectionUI();
        if (typeof isNoteEditorModalOpen === 'function' && isNoteEditorModalOpen()) syncNoteEditorUI();
        if (simpleToolbarModeLabel) simpleToolbarModeLabel.innerText = cfg.toolbarModeBtnText;
        if (simpleToolbarModeRow) {
            const modeLabels = {
                simple: cfg.toolbarModeSimple,
                detailed: cfg.toolbarModeDetailed
            };
            simpleToolbarModeRow.querySelectorAll('.simple-seg-btn[data-toolbarmode]').forEach(btn => {
                const m = btn.dataset.toolbarmode;
                if (modeLabels[m]) btn.innerText = modeLabels[m];
            });
        }
        if (simpleAboutLabel) simpleAboutLabel.innerText = cfg.aboutBtnText;
        syncSimpleAppearanceState();
        syncSimpleFavoritesState();
    }

    function closeLangMenu() {
        if (langMenu) langMenu.classList.remove('open');
        if (langToggle) langToggle.setAttribute('aria-expanded', 'false');
    }

    window.loadLanguage = function(langCode) {
        const normalized = normalizeLang(langCode);
        window.currentLang = normalized;
        const cfg = LANG_CONFIG[normalized];
        applySearchLangIndicator(normalized);

        const preSavedHTML = localStorage.getItem('lastSearchResults');
        const preSavedLang = localStorage.getItem('lastSearchLang');
        const preSavedQuery = localStorage.getItem('lastSearchQuery') || '';
        const preSavedExact = localStorage.getItem('lastSearchExact') === '1';
        const preSavedScroll = parseInt(localStorage.getItem('lastSearchScroll') || '0', 10);

        let restoredSynchronously = false;
        if (preSavedHTML && preSavedLang === normalized && resultsDiv) {
            if (resultsDiv.innerHTML === '') {
                if (preSavedScroll > 0) resultsDiv.style.visibility = 'hidden';
                resultsDiv.innerHTML = preSavedHTML;
                document.body.classList.add('has-results');
                if (searchInput) searchInput.value = preSavedQuery;
                if (exactMatch) exactMatch.checked = preSavedExact;
                if (simpleExactCheckbox) simpleExactCheckbox.checked = preSavedExact;
                updateRangeBtnState();
                const restoredCount = parseInt(localStorage.getItem('lastResultCount') || '0', 10);
                window.updateCounterUI(restoredCount);
                restoreScrollPosition(preSavedScroll);
                resultsDiv.style.visibility = 'visible';
                syncResultRefLinks();
                restoredSynchronously = true;
            } else if (resultsDiv.innerHTML === preSavedHTML && (!searchInput || searchInput.value === preSavedQuery)) {
                restoredSynchronously = true;
            }
        }

        const scheduleWarmSearchIndex = (lang, data) => {
            if (searchIndexByLang[lang] || !data || Object.keys(data).length === 0) return;
            const run = () => {
                if (window.currentLang === lang && !searchIndexByLang[lang]) {
                    getSearchIndex(lang, data);
                }
            };
            if (typeof window.requestIdleCallback === 'function') {
                window.requestIdleCallback(run, { timeout: 600 });
            } else {
                setTimeout(run, 80);
            }
        };

        const applyLoadedData = (data) => {
            if (window.currentLang !== normalized) return;
            window.currentLangData = data;

            window.currentEmptyFile = Object.keys(data).length === 0 ? cfg.file : null;
            updateEmptyFileHeading();

            if (restoredSynchronously) {
                if (searchInput && searchInput.value !== preSavedQuery && searchInput.value.trim().length >= 2) {
                    window.performSearch();
                } else {
                    scheduleWarmSearchIndex(normalized, data);
                }
                return;
            }

            const savedHTML = localStorage.getItem('lastSearchResults');
            const savedLang = localStorage.getItem('lastSearchLang');
            const savedQuery = localStorage.getItem('lastSearchQuery') || '';
            const savedExact = localStorage.getItem('lastSearchExact') === '1';
            const savedScroll = parseInt(localStorage.getItem('lastSearchScroll') || '0', 10);

            if (savedHTML && savedLang === normalized && resultsDiv.innerHTML === '') {
                if (savedScroll > 0) resultsDiv.style.visibility = 'hidden';
                resultsDiv.innerHTML = savedHTML;
                document.body.classList.add('has-results');
                searchInput.value = savedQuery;
                if (exactMatch) exactMatch.checked = savedExact;
                if (simpleExactCheckbox) simpleExactCheckbox.checked = savedExact;
                updateRangeBtnState();
                const savedCount = parseInt(localStorage.getItem('lastResultCount') || '0', 10);
                window.updateCounterUI(savedCount);
                restoreScrollPosition(savedScroll);
                resultsDiv.style.visibility = 'visible';
                syncResultRefLinks();
            } else if (resultsDiv.innerHTML === '' && savedQuery.trim().length >= 2) {
                if (savedScroll > 0) resultsDiv.style.visibility = 'hidden';
                searchInput.value = savedQuery;
                if (exactMatch) exactMatch.checked = savedExact;
                if (simpleExactCheckbox) simpleExactCheckbox.checked = savedExact;
                updateRangeBtnState();
                window.performSearch(true);
                restoreScrollPosition(savedScroll);
                resultsDiv.style.visibility = 'visible';
            } else if (searchInput.value.trim().length >= 2) {
                window.performSearch();
            } else {
                if (resultsDiv.firstChild) resultsDiv.textContent = '';
                document.body.classList.remove('has-results');
                if (countDisplay) window.updateCounterUI(0);
            }
            scheduleWarmSearchIndex(normalized, data);
        };

        if (dataCacheByLang[normalized]) {
            applyLoadedData(dataCacheByLang[normalized]);
            return;
        }

        const startFetch = () => {
            if (window.currentLang !== normalized || dataCacheByLang[normalized]) return;
            fetch(cfg.file)
                .then(res => {
                    if (res.status === 404 || res.headers.get('content-length') === '0') return {};
                    if (!res.ok) throw new Error(`HTTP ${res.status}`);
                    return res.json().catch(() => ({}));
                })
                .then(parsed => {
                    const data = (parsed && typeof parsed === 'object') ? parsed : {};
                    dataCacheByLang[normalized] = data;
                    applyLoadedData(data);
                })
                .catch((err) => {
                    if (err && err.name === 'TypeError' && String(err.message || '').includes('Failed to fetch')) return;
                    console.warn(err);
                });
        };

        if (restoredSynchronously) {
            setTimeout(startFetch, 80);
        } else {
            startFetch();
        }
    };

    if (langToggle && langMenu) {
        langToggle.onclick = (e) => {
            e.stopPropagation();
            const isOpen = langMenu.classList.toggle('open');
            langToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
        };

        langMenu.querySelectorAll('.lang-option').forEach(btn => {
            btn.onclick = (e) => {
                e.stopPropagation();
                const nextLang = normalizeLang(btn.dataset.lang);
                closeLangMenu();
                if (nextLang !== window.currentLang) {
                    window.currentLang = nextLang;
                    localStorage.setItem('selectedLang', nextLang);
                    if (window.AppStateStore) window.AppStateStore.persistNow();
                    window.loadLanguage(nextLang);
                }
            };
        });
    }

    if (openReaderBtn) {
        openReaderBtn.onclick = () => {
            if (resultsDiv && resultsDiv.innerHTML !== '') {
                saveScrollPosition(false);
            }
            flushSaveStateAndNavigate('reader.html');
        };
    }

    document.addEventListener('click', (e) => {
        if (langMenu && !langMenu.contains(e.target) && e.target !== langToggle) {
            closeLangMenu();
        }
    });

    let assistantBusy = false;
    let assistantAbortController = null;

    function isAssistantModalOpen() {
        return Boolean(assistantModal && assistantModal.classList.contains('open'));
    }

    function setAssistantNotice(message, isError) {
        if (!assistantNotice) return;
        if (!message) {
            assistantNotice.textContent = '';
            assistantNotice.classList.remove('visible', 'error');
            return;
        }
        assistantNotice.textContent = message;
        assistantNotice.classList.add('visible');
        assistantNotice.classList.toggle('error', Boolean(isError));
    }

    function syncAssistantConnectivityUI() {
        const offline = navigator.onLine === false;
        const cfg = LANG_CONFIG[window.currentUILang] || LANG_CONFIG.ukr;
        if (assistantBtn) {
            assistantBtn.classList.toggle('offline', offline);
        }
        if (assistantInput) {
            assistantInput.disabled = offline || assistantBusy;
        }
        if (assistantSubmitBtn) {
            assistantSubmitBtn.disabled = offline || assistantBusy;
        }
        if (offline) {
            setAssistantNotice(cfg.assistantOfflineNotice, false);
        } else if (assistantNotice && assistantNotice.textContent === cfg.assistantOfflineNotice) {
            setAssistantNotice('', false);
        }
    }

    function syncAssistantModalOffset() {
        if (!assistantModal) return;
        const isSimple = document.documentElement.dataset.toolbarMode === 'simple';
        const refEl = document.querySelector(isSimple ? '.top-bar' : '.header');
        if (!refEl) return;
        const bottom = Math.max(0, Math.round(refEl.getBoundingClientRect().bottom));
        const offset = bottom + 20;
        assistantModal.style.setProperty('--assistant-top-offset', `${offset}px`);
        assistantModal.style.paddingTop = `${offset}px`;
        assistantModal.style.alignItems = 'flex-start';
    }

    window.addEventListener('resize', () => {
        if (isAssistantModalOpen()) syncAssistantModalOffset();
    });

    function openAssistantModal() {
        if (!assistantModal) return;
        closeLangMenu();
        closeSimpleSheets();
        if (isRangeModalOpen()) closeRangeModal();
        const cfg = LANG_CONFIG[window.currentUILang] || LANG_CONFIG.ukr;
        setAssistantNotice('', false);
        syncAssistantConnectivityUI();
        if (assistantSubmitBtn) {
            assistantSubmitBtn.textContent = assistantBusy ? cfg.assistantLoading : cfg.assistantSubmit;
        }
        syncAssistantModalOffset();
        assistantModal.classList.add('open');
        document.body.style.overflow = 'hidden';
        if (assistantBtn) assistantBtn.setAttribute('aria-expanded', 'true');
        syncSimpleBottomNavState();
        if (assistantInput && navigator.onLine !== false && !assistantBusy) {
            requestAnimationFrame(() => assistantInput.focus());
        }
    }

    function closeAssistantModal() {
        if (!assistantModal) return;
        if (assistantAbortController) {
            assistantAbortController.abort();
            assistantAbortController = null;
        }
        assistantBusy = false;
        const cfg = LANG_CONFIG[window.currentUILang] || LANG_CONFIG.ukr;
        if (assistantSubmitBtn) assistantSubmitBtn.textContent = cfg.assistantSubmit;
        syncAssistantConnectivityUI();
        assistantModal.classList.remove('open');
        document.body.style.overflow = '';
        if (assistantBtn) assistantBtn.setAttribute('aria-expanded', 'false');
        syncSimpleBottomNavState();
    }

    function appendHighlightedText(parent, text, words) {
        const cleanWords = Array.from(new Set(
            (Array.isArray(words) ? words : [])
                .filter(w => typeof w === 'string')
                .map(w => w.trim())
                .filter(w => w.length >= 2)
        )).sort((a, b) => b.length - a.length);

        if (cleanWords.length === 0) {
            parent.appendChild(document.createTextNode(text));
            return;
        }

        const pattern = cleanWords.map(w => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|');
        let regex;
        try {
            regex = new RegExp(`(${pattern})`, 'giu');
        } catch (e) {
            parent.appendChild(document.createTextNode(text));
            return;
        }

        let lastIndex = 0;
        let match;
        while ((match = regex.exec(text)) !== null) {
            if (match[0].length === 0) {
                regex.lastIndex++;
                continue;
            }
            if (match.index > lastIndex) {
                parent.appendChild(document.createTextNode(text.slice(lastIndex, match.index)));
            }
            const mark = document.createElement('mark');
            mark.textContent = match[0];
            parent.appendChild(mark);
            lastIndex = match.index + match[0].length;
        }
        if (lastIndex < text.length) {
            parent.appendChild(document.createTextNode(text.slice(lastIndex)));
        }
    }

    function resolveAssistantVerses(items) {
        const data = window.currentLangData || {};
        const lang = window.currentLang;
        const resolved = [];
        const seenRefs = new Set();

        for (const item of (Array.isArray(items) ? items : [])) {
            if (!item || typeof item !== 'object') continue;
            const bookIndex = Number(item.bookIndex);
            const chapter = Number(item.chapter);
            const verseStart = Number(item.verseStart);
            const rawEnd = item.verseEnd !== undefined && item.verseEnd !== null ? Number(item.verseEnd) : verseStart;

            if (!Number.isInteger(bookIndex) || bookIndex < 0 || bookIndex >= BOOKS.length) continue;
            if (!selectedRangeBooks.has(bookIndex)) continue;
            if (!Number.isInteger(chapter) || chapter < 1) continue;
            if (!Number.isInteger(verseStart) || verseStart < 1) continue;
            const verseEnd = Number.isInteger(rawEnd) && rawEnd >= verseStart ? Math.min(rawEnd, verseStart + 10) : verseStart;

            const bookName = BOOKS[bookIndex][lang];
            if (!bookName) continue;

            for (let v = verseStart; v <= verseEnd; v++) {
                const ref = `${bookName} ${chapter}:${v}`;
                if (seenRefs.has(ref)) continue;
                const text = data[ref];
                if (typeof text !== 'string' || !text) continue;
                seenRefs.add(ref);
                resolved.push({
                    ref,
                    text,
                    highlightWords: Array.isArray(item.highlightWords) ? item.highlightWords : []
                });
            }
        }
        return resolved;
    }

    function renderAssistantResults(entries) {
        if (!resultsDiv) return;
        const clickedSet = new Set(getClickedRefs());
        const fragment = document.createDocumentFragment();

        for (const entry of entries) {
            const div = document.createElement('div');
            div.className = 'verse';

            const refSpan = document.createElement('span');
            refSpan.className = clickedSet.has(entry.ref) ? 'ref clicked' : 'ref';
            refSpan.textContent = entry.ref;

            div.appendChild(refSpan);
            div.appendChild(document.createTextNode(' '));
            appendHighlightedText(div, entry.text, entry.highlightWords);
            fragment.appendChild(div);
        }

        clearTimeout(searchDebounceTimer);
        searchDebounceTimer = null;
        clearTimeout(saveStateTimer);
        saveStateTimer = null;

        if (searchInput) searchInput.value = '';
        resultsDiv.textContent = '';
        resultsDiv.appendChild(fragment);
        applyVerseMetaToDOM();
        document.body.classList.add('has-results');
        if (countDisplay) window.updateCounterUI(entries.length);
        localStorage.setItem('lastSearchScroll', '0');
        try {
            localStorage.setItem('lastSearchResults', getCleanResultsHTML());
        } catch (e) {
            localStorage.removeItem('lastSearchResults');
        }
        localStorage.setItem('lastSearchQuery', '');
        localStorage.setItem('lastResultCount', String(entries.length));
        localStorage.setItem('lastSearchLang', window.currentLang);
        localStorage.setItem('lastSearchExact', exactMatch && exactMatch.checked ? '1' : '0');
        if (window.AppStateStore) window.AppStateStore.persistNow();
        if (window.scrollY > 0) window.scrollTo(0, 0);
    }

    if (assistantBtn) {
        assistantBtn.onclick = (e) => {
            e.stopPropagation();
            if (isAssistantModalOpen()) {
                closeAssistantModal();
            } else {
                openAssistantModal();
            }
        };
    }
    if (assistantCloseBtn) assistantCloseBtn.onclick = closeAssistantModal;
    if (assistantCancelBtn) assistantCancelBtn.onclick = closeAssistantModal;
    if (assistantModal) {
        assistantModal.addEventListener('click', (e) => {
            if (e.target === assistantModal) closeAssistantModal();
        });
    }
    if (assistantInput) {
        assistantInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                if (assistantForm && typeof assistantForm.requestSubmit === 'function') {
                    assistantForm.requestSubmit();
                } else if (assistantForm) {
                    assistantForm.dispatchEvent(new Event('submit', { cancelable: true }));
                }
            }
        });
    }
    if (assistantForm) {
        assistantForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            if (assistantBusy) return;

            const cfg = LANG_CONFIG[window.currentUILang] || LANG_CONFIG.ukr;
            if (navigator.onLine === false) {
                syncAssistantConnectivityUI();
                return;
            }

            const query = assistantInput ? assistantInput.value.trim() : '';
            if (query.length < 2) {
                setAssistantNotice(cfg.assistantTooShortNotice, true);
                if (assistantInput) assistantInput.focus();
                return;
            }

            assistantBusy = true;
            setAssistantNotice('', false);
            if (assistantSubmitBtn) assistantSubmitBtn.textContent = cfg.assistantLoading;
            syncAssistantConnectivityUI();

            const controller = new AbortController();
            assistantAbortController = controller;
            const timeoutId = setTimeout(() => controller.abort(), 45000);

            try {
                const allowedBooks = selectedRangeBooks.size < BOOKS.length
                    ? Array.from(selectedRangeBooks).sort((a, b) => a - b)
                    : null;

                const response = await fetch('/api/assistant', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        query,
                        lang: window.currentLang,
                        allowedBooks
                    }),
                    signal: controller.signal
                });

                clearTimeout(timeoutId);

                if (response.status === 401 || response.status === 403 || response.status === 404 || response.status === 405 || response.status === 503) {
                    setAssistantNotice(cfg.assistantUnavailableNotice, true);
                    return;
                }
                if (response.status === 429) {
                    setAssistantNotice(cfg.assistantRateLimitNotice, true);
                    return;
                }

                const payload = await response.json().catch(() => null);
                if (!response.ok || !payload || !Array.isArray(payload.results)) {
                    setAssistantNotice(cfg.assistantErrorNotice, true);
                    return;
                }

                if (!window.currentLangData || Object.keys(window.currentLangData).length === 0) {
                    const langCfg = LANG_CONFIG[window.currentLang] || LANG_CONFIG.ukr;
                    const dataRes = await fetch(langCfg.file);
                    if (dataRes.ok) {
                        const parsedData = await dataRes.json().catch(() => ({}));
                        if (parsedData && typeof parsedData === 'object') {
                            dataCacheByLang[window.currentLang] = parsedData;
                            window.currentLangData = parsedData;
                        }
                    }
                }

                const entries = resolveAssistantVerses(payload.results);
                if (entries.length === 0) {
                    setAssistantNotice(cfg.assistantNoResultsNotice, false);
                    return;
                }

                renderAssistantResults(entries);
                if (assistantInput) assistantInput.value = '';
                closeAssistantModal();
            } catch (err) {
                clearTimeout(timeoutId);
                if (err && err.name === 'AbortError') {
                    if (isAssistantModalOpen()) {
                        setAssistantNotice(cfg.assistantErrorNotice, true);
                    }
                } else if (navigator.onLine === false) {
                    setAssistantNotice(cfg.assistantOfflineNotice, false);
                } else {
                    setAssistantNotice(cfg.assistantUnavailableNotice, true);
                }
            } finally {
                clearTimeout(timeoutId);
                if (assistantAbortController === controller) {
                    assistantAbortController = null;
                }
                assistantBusy = false;
                const activeCfg = LANG_CONFIG[window.currentUILang] || LANG_CONFIG.ukr;
                if (assistantSubmitBtn) assistantSubmitBtn.textContent = activeCfg.assistantSubmit;
                syncAssistantConnectivityUI();
            }
        });
    }

    window.addEventListener('online', syncAssistantConnectivityUI);
    window.addEventListener('offline', syncAssistantConnectivityUI);

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            if (isNoteEditorModalOpen()) {
                closeNoteEditorModal();
                return;
            }
            if (isVerseActionModalOpen()) {
                closeVerseActionModal(280);
                return;
            }
            if (verseSelectionMode) {
                exitVerseSelectionMode();
                return;
            }
            if (isAssistantModalOpen()) {
                closeAssistantModal();
                return;
            }
            if (isRangeModalOpen()) {
                closeRangeModal();
                return;
            }
            if (isAnySimpleSheetOpen()) {
                closeSimpleSheets();
                return;
            }
            if (langMenu && langMenu.classList.contains('open')) {
                closeLangMenu();
                return;
            }
            e.preventDefault();
            resetSearchAndFocus();
        }
    });

    if (searchInput) {
        searchInput.oninput = () => {
            syncSearchClearBtn();
            clearTimeout(searchDebounceTimer);
            const q = searchInput.value.trim();
            if (q.length < 2) {
                window.performSearch();
                return;
            }
            searchDebounceTimer = setTimeout(() => {
                searchDebounceTimer = null;
                window.performSearch();
            }, 70);
        };
        searchInput.onkeydown = (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                clearTimeout(searchDebounceTimer);
                searchDebounceTimer = null;
                const query = searchInput.value.trim();
                const match = query.match(refRegex);
                if (match && /\p{L}/u.test(match[1])) {
                    const book = lookupBook(match[1], window.currentLang);
                    if (book) {
                        let r = `${book} ${match[2]}:${match[3] || '1'}`;
                        if (match[4]) r += `-${match[4]}`;
                        saveScrollPosition(false);
                        flushSaveStateAndNavigate(`reader.html?ref=${encodeURIComponent(r)}&lang=${window.currentLang}`);
                        return;
                    }
                }
                window.performSearch();
            }
        };
    }

    if (exactMatch) {
        exactMatch.onchange = () => {
            if (simpleExactCheckbox) simpleExactCheckbox.checked = Boolean(exactMatch.checked);
            updateRangeBtnState();
            clearTimeout(searchDebounceTimer);
            searchDebounceTimer = null;
            window.performSearch();
        };
    }
    if (simpleExactCheckbox) {
        simpleExactCheckbox.onchange = () => {
            if (exactMatch) exactMatch.checked = Boolean(simpleExactCheckbox.checked);
            updateRangeBtnState();
            clearTimeout(searchDebounceTimer);
            searchDebounceTimer = null;
            window.performSearch();
        };
    }
    if (simpleSearchLangRow) {
        simpleSearchLangRow.querySelectorAll('.simple-seg-btn[data-searchlang]').forEach(btn => {
            btn.onclick = () => {
                const nextLang = normalizeLang(btn.dataset.searchlang);
                if (nextLang === window.currentLang) return;
                window.currentLang = nextLang;
                localStorage.setItem('selectedLang', nextLang);
                if (window.AppStateStore) window.AppStateStore.persistNow();
                window.loadLanguage(nextLang);
            };
        });
    }

    function syncSearchFontSize(rawVal) {
        const defaultSize = window.innerWidth <= 768 ? 19 : 22;
        const parsed = parseInt(rawVal || localStorage.getItem('readerFontSize') || localStorage.getItem('searchFontSize') || defaultSize, 10);
        const clamped = Math.min(40, Math.max(14, isNaN(parsed) ? defaultSize : parsed));
        if (resultsDiv) {
            const hasSaved = Boolean(rawVal || localStorage.getItem('readerFontSize') || localStorage.getItem('searchFontSize'));
            resultsDiv.style.fontSize = hasSaved ? (clamped + 'px') : '';
        }
        if (simpleFontSizeRange) {
            simpleFontSizeRange.value = String(clamped);
            const pct = ((clamped - 14) / (40 - 14)) * 100;
            simpleFontSizeRange.style.setProperty('--range-pct', pct.toFixed(2) + '%');
        }
        if (simpleFontSizeVal) {
            simpleFontSizeVal.textContent = String(clamped);
        }
    }
    syncSearchFontSize();

    if (copyRefsBtn) {
        let copyFeedbackTimer = null;
        copyRefsBtn.onclick = () => {
            const refs = Array.from(resultsDiv.querySelectorAll('.ref')).map(el => (el.textContent || '').replace('● ', '').trim()).filter(Boolean).join(', ');
            if (!refs) return;
            navigator.clipboard.writeText(refs).then(() => {
                const cfg = LANG_CONFIG[window.currentUILang] || LANG_CONFIG.ukr;
                copyRefsBtn.classList.add('copied');
                copyRefsBtn.title = cfg.copiedTitle;
                clearTimeout(copyFeedbackTimer);
                copyFeedbackTimer = setTimeout(() => {
                    const activeCfg = LANG_CONFIG[window.currentUILang] || LANG_CONFIG.ukr;
                    copyRefsBtn.classList.remove('copied');
                    copyRefsBtn.title = activeCfg.copyTitle;
                }, 1500);
            }).catch(() => {});
        };
    }

    if (simpleCopyRefsBtn) {
        let simpleCopyTimer = null;
        simpleCopyRefsBtn.onclick = () => {
            const refs = Array.from(resultsDiv.querySelectorAll('.ref')).map(el => (el.textContent || '').replace('● ', '').trim()).filter(Boolean).join(', ');
            if (!refs) return;
            navigator.clipboard.writeText(refs).then(() => {
                const cfg = LANG_CONFIG[window.currentUILang] || LANG_CONFIG.ukr;
                simpleCopyRefsBtn.classList.add('copied');
                if (simpleCopyRefsLabel) simpleCopyRefsLabel.textContent = cfg.copiedTitle;
                clearTimeout(simpleCopyTimer);
                simpleCopyTimer = setTimeout(() => {
                    const activeCfg = LANG_CONFIG[window.currentUILang] || LANG_CONFIG.ukr;
                    simpleCopyRefsBtn.classList.remove('copied');
                    if (simpleCopyRefsLabel) simpleCopyRefsLabel.textContent = activeCfg.simpleCopyRefsLabel;
                }, 1500);
            }).catch(() => {});
        };
    }

    if (simpleSheetBackdrop) {
        simpleSheetBackdrop.onclick = closeSimpleSheets;
    }
    if (simpleFavoritesCloseBtn) {
        simpleFavoritesCloseBtn.onclick = closeSimpleSheets;
    }
    if (simpleAppearanceCloseBtn) {
        simpleAppearanceCloseBtn.onclick = closeSimpleSheets;
    }
    const QUICK_READ_ENABLED_KEY = 'simpleQuickReadEnabled';
    const QUICK_SEARCH_ENABLED_KEY = 'simpleQuickSearchEnabled';
    const QUICK_SAVED_ENABLED_KEY = 'simpleQuickSavedEnabled';
    const QUICK_VIEW_ENABLED_KEY = 'simpleQuickViewEnabled';
    const QUICK_SAVED_TARGET_KEY = 'simpleQuickSavedTarget';
    const QUICK_SAVED_TARGETS = new Set(['bookmarks', 'notes', 'history', 'planProgress']);
    const QUICK_ACCESS_TAP_MS = 280;

    function isQuickReadEnabled() {
        return localStorage.getItem(QUICK_READ_ENABLED_KEY) !== '0';
    }
    function isQuickSearchEnabled() {
        return localStorage.getItem(QUICK_SEARCH_ENABLED_KEY) !== '0';
    }
    function isQuickViewEnabled() {
        return localStorage.getItem(QUICK_VIEW_ENABLED_KEY) !== '0';
    }
    function getSimpleQuickSavedTarget() {
        const raw = localStorage.getItem(QUICK_SAVED_TARGET_KEY);
        return QUICK_SAVED_TARGETS.has(raw) ? raw : 'bookmarks';
    }
    function isQuickSavedEnabled() {
        const stored = localStorage.getItem(QUICK_SAVED_ENABLED_KEY);
        if (stored === '0') return false;
        if (stored === '1') return true;
        return localStorage.getItem(QUICK_SAVED_TARGET_KEY) !== 'off';
    }
    function hasAnyQuickAccessKey(keys) {
        return (
            keys.has(QUICK_READ_ENABLED_KEY) ||
            keys.has(QUICK_SEARCH_ENABLED_KEY) ||
            keys.has(QUICK_SAVED_ENABLED_KEY) ||
            keys.has(QUICK_VIEW_ENABLED_KEY) ||
            keys.has(QUICK_SAVED_TARGET_KEY)
        );
    }
    function syncSimpleQuickAccessUI() {
        const cfg = getActiveUIConfig();
        const savedEnabled = isQuickSavedEnabled();
        const target = getSimpleQuickSavedTarget();
        const labels = {
            bookmarks: cfg.bookmarksBtnText,
            notes: cfg.notesBtnText,
            history: cfg.recentHistoryText,
            planProgress: cfg.planProgressText
        };
        if (simpleQuickAccessLabel) simpleQuickAccessLabel.innerText = cfg.simpleQuickAccessLabel;
        if (simpleQuickAccessHint) simpleQuickAccessHint.innerText = cfg.simpleQuickAccessHint;
        if (simpleQuickReadCheck) simpleQuickReadCheck.checked = isQuickReadEnabled();
        if (simpleQuickReadLabel) simpleQuickReadLabel.innerText = cfg.simpleQuickReadLabel;
        if (simpleQuickSearchCheck) simpleQuickSearchCheck.checked = isQuickSearchEnabled();
        if (simpleQuickSearchLabel) simpleQuickSearchLabel.innerText = cfg.simpleQuickSearchLabel;
        if (simpleQuickSavedCheck) simpleQuickSavedCheck.checked = savedEnabled;
        if (simpleQuickSavedSub) simpleQuickSavedSub.classList.toggle('hidden', !savedEnabled);
        if (simpleQuickSavedLabel) {
            simpleQuickSavedLabel.innerText = `${cfg.simpleQuickSavedLabel} — ${labels[target] || cfg.bookmarksBtnText}`;
        }
        if (simpleQuickViewCheck) simpleQuickViewCheck.checked = isQuickViewEnabled();
        if (simpleQuickViewLabel) simpleQuickViewLabel.innerText = cfg.simpleQuickViewLabel;
        if (simpleQuickSavedRow) {
            simpleQuickSavedRow.querySelectorAll('.simple-seg-btn[data-quicksaved]').forEach(btn => {
                const k = btn.dataset.quicksaved;
                if (labels[k]) btn.innerText = labels[k];
                btn.classList.toggle('active', k === target);
            });
        }
    }
    function bindSimpleQuickAccess(btn, isEnabledFn, onSingle, onDouble) {
        if (!btn) return;
        let tapTimer = null;
        let lastTapAt = 0;
        btn.addEventListener('click', (e) => {
            if (e && e.detail > 0) btn.blur();
            if (!e || e.detail === 0 || !isEnabledFn()) {
                clearTimeout(tapTimer);
                tapTimer = null;
                lastTapAt = 0;
                onSingle(e);
                return;
            }
            e.stopPropagation();
            const now = Date.now();
            if (tapTimer && (now - lastTapAt) <= QUICK_ACCESS_TAP_MS) {
                clearTimeout(tapTimer);
                tapTimer = null;
                lastTapAt = 0;
                btn.classList.remove('quick-pulse');
                void btn.offsetWidth;
                btn.classList.add('quick-pulse');
                setTimeout(() => btn.classList.remove('quick-pulse'), 320);
                onDouble(e);
                return;
            }
            lastTapAt = now;
            clearTimeout(tapTimer);
            tapTimer = setTimeout(() => {
                tapTimer = null;
                lastTapAt = 0;
                onSingle(e);
            }, QUICK_ACCESS_TAP_MS);
        });
    }

    const openReaderDeepLink = (modalName) => {
        closeSimpleSheets();
        if (resultsDiv && resultsDiv.innerHTML !== '') {
            saveScrollPosition(false);
        }
        flushSaveStateAndNavigate(`reader.html?openModal=${encodeURIComponent(modalName)}`);
    };

    bindSimpleQuickAccess(
        simpleNavReadBtn,
        isQuickReadEnabled,
        () => {
            closeSimpleSheets();
            if (resultsDiv && resultsDiv.innerHTML !== '') {
                saveScrollPosition(false);
            }
            flushSaveStateAndNavigate('reader.html');
        },
        () => openReaderDeepLink('nav')
    );
    bindSimpleQuickAccess(
        simpleNavSearchBtn,
        isQuickSearchEnabled,
        () => {
            closeSimpleSheets();
            if (isRangeModalOpen()) closeRangeModal();
            if (isAssistantModalOpen()) closeAssistantModal();
            if (searchInput) searchInput.focus();
        },
        () => {
            closeSimpleSheets();
            if (isAssistantModalOpen()) closeAssistantModal();
            openRangeModal();
        }
    );
    bindSimpleQuickAccess(
        simpleNavSavedBtn,
        isQuickSavedEnabled,
        () => openSimpleSheet(simpleFavoritesSheet),
        () => {
            const target = getSimpleQuickSavedTarget();
            if (target === 'planProgress') {
                syncSimpleFavoritesState();
                if (!simplePlanProgressBtn || simplePlanProgressBtn.disabled) {
                    openSimpleSheet(simpleFavoritesSheet);
                    return;
                }
            }
            openReaderDeepLink(target);
        }
    );
    if (simpleNavAssistantBtn) {
        simpleNavAssistantBtn.onclick = (e) => {
            e.stopPropagation();
            if (isAssistantModalOpen()) {
                closeAssistantModal();
            } else {
                openAssistantModal();
            }
            if (e.detail > 0) simpleNavAssistantBtn.blur();
        };
    }
    bindSimpleQuickAccess(
        simpleNavViewBtn,
        isQuickViewEnabled,
        () => openSimpleSheet(simpleAppearanceSheet),
        () => {
            closeSimpleSheets();
            const nextParallel = localStorage.getItem('parallelMode') !== '1';
            localStorage.setItem('parallelMode', nextParallel ? '1' : '0');
            if (window.AppStateStore) window.AppStateStore.persistNow();
            syncSimpleAppearanceState();
            const cfg = getActiveUIConfig();
            showSearchNotice(nextParallel ? cfg.quickParallelOn : cfg.quickParallelOff);
        }
    );

    if (simpleReadTodayBtn) {
        simpleReadTodayBtn.onclick = () => {
            if (!simpleReadTodayBtn.disabled) openReaderDeepLink('today');
        };
    }
    if (simpleBookmarksBtn) {
        simpleBookmarksBtn.onclick = () => openReaderDeepLink('bookmarks');
    }
    if (simpleNotesBtn) {
        simpleNotesBtn.onclick = () => openReaderDeepLink('notes');
    }
    if (simpleHistoryBtn) {
        simpleHistoryBtn.onclick = () => openReaderDeepLink('history');
    }
    if (simplePlanProgressBtn) {
        simplePlanProgressBtn.onclick = () => {
            if (!simplePlanProgressBtn.disabled) openReaderDeepLink('planProgress');
        };
    }
    if (simpleOpenPlanBtn) {
        simpleOpenPlanBtn.onclick = () => openReaderDeepLink('openPlan');
    }
    if (simpleCreatePlanBtn) {
        simpleCreatePlanBtn.onclick = () => openReaderDeepLink('createPlan');
    }
    if (simpleAboutBtn) {
        simpleAboutBtn.onclick = () => openReaderDeepLink('about');
    }

    if (simpleParallelCheckbox) {
        simpleParallelCheckbox.onchange = () => {
            localStorage.setItem('parallelMode', simpleParallelCheckbox.checked ? '1' : '0');
            if (window.AppStateStore) window.AppStateStore.persistNow();
            syncSimpleAppearanceState();
        };
    }
    if (simpleSyncParallelCheckbox) {
        simpleSyncParallelCheckbox.onchange = () => {
            localStorage.setItem('syncParallel', simpleSyncParallelCheckbox.checked ? '1' : '0');
            if (window.AppStateStore) window.AppStateStore.persistNow();
            syncSimpleAppearanceState();
        };
    }
    if (simpleLang2Row) {
        simpleLang2Row.querySelectorAll('.simple-seg-btn[data-lang2]').forEach(btn => {
            btn.onclick = () => {
                if (localStorage.getItem('parallelMode') !== '1') return;
                const nextLang2 = normalizeLang(btn.dataset.lang2);
                localStorage.setItem('parallelLang', nextLang2);
                if (window.AppStateStore) window.AppStateStore.persistNow();
                syncSimpleAppearanceState();
            };
        });
    }
    if (simpleSwapLangsBtn) {
        simpleSwapLangsBtn.onclick = () => {
            const lang1 = normalizeLang(localStorage.getItem('lastBibleLang') || window.currentLang || 'ukr');
            const lang2 = normalizeLang(localStorage.getItem('parallelLang') || 'en');
            if (lang1 === lang2) return;
            localStorage.setItem('lastBibleLang', lang2);
            localStorage.setItem('selectedLang', lang2);
            localStorage.setItem('parallelLang', lang1);
            if (window.AppStateStore) window.AppStateStore.persistNow();
            window.loadLanguage(lang2);
            syncSimpleAppearanceState();
        };
    }
    if (simpleTextLangRow) {
        simpleTextLangRow.querySelectorAll('.simple-seg-btn[data-lang]').forEach(btn => {
            btn.onclick = () => {
                const nextLang = normalizeLang(btn.dataset.lang);
                localStorage.setItem('lastBibleLang', nextLang);
                localStorage.setItem('selectedLang', nextLang);
                if (window.AppStateStore) window.AppStateStore.persistNow();
                if (nextLang !== window.currentLang) {
                    window.loadLanguage(nextLang);
                }
                syncSimpleAppearanceState();
            };
        });
    }
    if (simpleFontSizeRange) {
        simpleFontSizeRange.oninput = () => {
            localStorage.setItem('readerFontSize', simpleFontSizeRange.value);
            syncSearchFontSize(simpleFontSizeRange.value);
            if (window.AppStateStore) window.AppStateStore.schedulePersist(150);
        };
        simpleFontSizeRange.onchange = () => {
            localStorage.setItem('readerFontSize', simpleFontSizeRange.value);
            syncSearchFontSize(simpleFontSizeRange.value);
            if (window.AppStateStore) window.AppStateStore.persistNow();
        };
    }
    if (simpleThemeRow) {
        simpleThemeRow.querySelectorAll('.simple-seg-btn[data-nightmode]').forEach(btn => {
            btn.onclick = () => {
                const mode = btn.dataset.nightmode || 'light';
                if (window.BibleTheme) {
                    window.BibleTheme.setMode(mode);
                } else {
                    localStorage.setItem('nightMode', mode);
                    if (window.AppStateStore) window.AppStateStore.persistNow();
                }
                syncSimpleAppearanceState();
            };
        });
    }
    if (simpleUiLangRow) {
        simpleUiLangRow.querySelectorAll('.simple-seg-btn[data-uilang]').forEach(btn => {
            btn.onclick = () => {
                const nextUILang = normalizeLang(btn.dataset.uilang);
                localStorage.setItem('uiLang', nextUILang);
                if (window.AppStateStore) window.AppStateStore.persistNow();
                window.applyUILanguage(nextUILang);
            };
        });
    }
    if (simpleToolbarModeRow) {
        simpleToolbarModeRow.querySelectorAll('.simple-seg-btn[data-toolbarmode]').forEach(btn => {
            btn.onclick = () => {
                const mode = btn.dataset.toolbarmode === 'simple' ? 'simple' : 'detailed';
                localStorage.setItem(TOOLBAR_MODE_KEY, mode);
                if (window.AppStateStore) window.AppStateStore.persistNow();
                applyToolbarMode(mode);
            };
        });
    }
    if (simpleQuickReadCheck) {
        simpleQuickReadCheck.onchange = () => {
            localStorage.setItem(QUICK_READ_ENABLED_KEY, simpleQuickReadCheck.checked ? '1' : '0');
            if (window.AppStateStore) window.AppStateStore.persistNow();
        };
    }
    if (simpleQuickSearchCheck) {
        simpleQuickSearchCheck.onchange = () => {
            localStorage.setItem(QUICK_SEARCH_ENABLED_KEY, simpleQuickSearchCheck.checked ? '1' : '0');
            if (window.AppStateStore) window.AppStateStore.persistNow();
        };
    }
    if (simpleQuickSavedCheck) {
        simpleQuickSavedCheck.onchange = () => {
            localStorage.setItem(QUICK_SAVED_ENABLED_KEY, simpleQuickSavedCheck.checked ? '1' : '0');
            if (window.AppStateStore) window.AppStateStore.persistNow();
            syncSimpleQuickAccessUI();
        };
    }
    if (simpleQuickViewCheck) {
        simpleQuickViewCheck.onchange = () => {
            localStorage.setItem(QUICK_VIEW_ENABLED_KEY, simpleQuickViewCheck.checked ? '1' : '0');
            if (window.AppStateStore) window.AppStateStore.persistNow();
        };
    }
    if (simpleQuickSavedRow) {
        simpleQuickSavedRow.querySelectorAll('.simple-seg-btn[data-quicksaved]').forEach(btn => {
            btn.onclick = () => {
                const target = btn.dataset.quicksaved;
                if (!QUICK_SAVED_TARGETS.has(target)) return;
                localStorage.setItem(QUICK_SAVED_TARGET_KEY, target);
                if (window.AppStateStore) window.AppStateStore.persistNow();
                syncSimpleQuickAccessUI();
            };
        });
    }

    let scrollSaveTimer = null;
    window.addEventListener('scroll', () => {
        if (!resultsDiv || resultsDiv.innerHTML === '') return;
        clearTimeout(scrollSaveTimer);
        scrollSaveTimer = setTimeout(() => saveScrollPosition(false), 200);
    }, { passive: true });

    const flushSearchOnLifecycle = () => {
        if (window.AppStateStore && !window.AppStateStore.isHydrated() && (!resultsDiv || resultsDiv.innerHTML === '')) {
            return;
        }
        if (resultsDiv && resultsDiv.innerHTML !== '') {
            saveScrollPosition(false);
        }
        flushSaveState();
    };
    window.addEventListener('pagehide', flushSearchOnLifecycle);
    window.addEventListener('beforeunload', flushSearchOnLifecycle);
    document.addEventListener('freeze', flushSearchOnLifecycle);
    document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'hidden') {
            flushSearchOnLifecycle();
        }
    });

    window.addEventListener('pageshow', (e) => {
        if (e.persisted) {
            syncResultRefLinks();
            if (resultsDiv && resultsDiv.innerHTML !== '') {
                const savedScroll = parseInt(localStorage.getItem('lastSearchScroll') || '0', 10);
                if (savedScroll > 0 && Math.abs(window.scrollY - savedScroll) > 5) {
                    restoreScrollPosition(savedScroll);
                }
            }
        }
    });

    applyToolbarMode(getToolbarMode());
    window.applyUILanguage(window.currentUILang);
    window.loadLanguage(window.currentLang);

    (function handleDeepLinkedModal() {
        const p = new URLSearchParams(window.location.search);
        const openModal = p.get('openModal');
        if (!openModal) return;
        if (window.history && typeof window.history.replaceState === 'function') {
            p.delete('openModal');
            const nextSearch = p.toString();
            window.history.replaceState(null, '', window.location.pathname + (nextSearch ? '?' + nextSearch : ''));
        }
        requestAnimationFrame(() => {
            if (openModal === 'range') openRangeModal();
        });
    })();

    if (window.AppStateStore && typeof window.AppStateStore.hydrate === 'function') {
        window.AppStateStore.hydrate().then((res) => {
            if (!res || !res.restored) return;
            const keys = new Set(res.changedKeys || []);

            if (keys.has('toolbarMode')) {
                applyToolbarMode(getToolbarMode());
            }
            if (hasAnyQuickAccessKey(keys)) {
                syncSimpleQuickAccessUI();
            }
            if (keys.has('readerFontSize')) {
                syncSearchFontSize();
            }
            if (keys.has('searchRangeBooks')) {
                selectedRangeBooks = loadSelectedRange();
                updateRangeBtnState();
                if (isRangeModalOpen()) renderRangeModal();
            }
            if (keys.has('uiLang')) {
                window.applyUILanguage(localStorage.getItem('uiLang') || 'ukr');
            }
            if (keys.has('nightMode')) {
                if (window.BibleTheme) window.BibleTheme.refresh();
                syncSimpleAppearanceState();
            }
            if (keys.has('parallelMode') || keys.has('syncParallel') || keys.has('parallelLang') || keys.has('lastBibleLang')) {
                syncSimpleAppearanceState();
            }
            if (keys.has('activeReadingPlan') || keys.has('bibleReadingPlans')) {
                syncSimpleFavoritesState();
            }
            if (keys.has('clickedRefs')) {
                syncResultRefLinks();
            }
            if (keys.has(BOOKMARKS_KEY) || keys.has('bibleBookmarkRef') || keys.has('bibleBookmarkLang')) {
                loadBookmarksState();
            }
            if (keys.has(VERSE_COLORS_KEY)) {
                loadVerseColorsState();
                applyVerseMetaToDOM();
            }
            if (keys.has(NOTES_KEY)) {
                loadNotesState();
                applyVerseMetaToDOM();
            }

            if (keys.has('lastSearchQuery') || keys.has('lastSearchResults') || keys.has('lastSearchLang') || keys.has('lastSearchExact')) {
                const recoveredQuery = localStorage.getItem('lastSearchQuery') || '';
                const recoveredLang = normalizeLang(
                    localStorage.getItem('lastSearchLang') ||
                    localStorage.getItem('selectedLang') ||
                    localStorage.getItem('lastBibleLang') ||
                    window.currentLang
                );
                const recoveredExact = localStorage.getItem('lastSearchExact') === '1';
                const prevExact = Boolean(exactMatch && exactMatch.checked);
                if (exactMatch) exactMatch.checked = recoveredExact;
                if (simpleExactCheckbox) simpleExactCheckbox.checked = recoveredExact;
                updateRangeBtnState();
                const recoveredResults = localStorage.getItem('lastSearchResults') || '';
                const alreadyMatching =
                    Boolean(resultsDiv && recoveredResults && resultsDiv.innerHTML === recoveredResults) &&
                    recoveredLang === window.currentLang &&
                    recoveredExact === prevExact &&
                    (!searchInput || searchInput.value === recoveredQuery);

                if (alreadyMatching) {
                    if (keys.has('lastSearchScroll')) {
                        const savedScroll = parseInt(localStorage.getItem('lastSearchScroll') || '0', 10);
                        if (savedScroll > 0 && Math.abs(window.scrollY - savedScroll) > 8) restoreScrollPosition(savedScroll);
                    }
                } else if (searchInput && recoveredQuery.trim().length >= 2) {
                    searchInput.value = recoveredQuery;
                    if (resultsDiv) resultsDiv.textContent = '';
                    window.loadLanguage(recoveredLang);
                } else if (recoveredResults) {
                    if (searchInput) searchInput.value = '';
                    if (resultsDiv) resultsDiv.textContent = '';
                    window.loadLanguage(recoveredLang);
                } else if (keys.has('lastSearchQuery') && recoveredQuery.trim().length < 2) {
                    if (searchInput) searchInput.value = '';
                    if (resultsDiv) resultsDiv.textContent = '';
                    document.body.classList.remove('has-results');
                    if (countDisplay) window.updateCounterUI(0);
                }
            } else if (keys.has('lastSearchScroll') && resultsDiv && resultsDiv.innerHTML !== '') {
                const savedScroll = parseInt(localStorage.getItem('lastSearchScroll') || '0', 10);
                if (savedScroll > 0) restoreScrollPosition(savedScroll);
            } else if (keys.has('selectedLang') || keys.has('lastBibleLang')) {
                const restoredLang = normalizeLang(localStorage.getItem('selectedLang') || localStorage.getItem('lastBibleLang') || window.currentLang);
                if (restoredLang !== window.currentLang) {
                    window.loadLanguage(restoredLang);
                }
            }
        });
    }

    (function initCloudSyncUI() {
        const SYNC_UI_TEXT = {
            ukr: {
                label: 'Синхронізація пристроїв', signIn: 'Увійти через Google', signOut: 'Вийти',
                quota: 'Перевищено денний ліміт хмари', authErr: 'Не вдалося увійти в акаунт', offline: 'Немає з’єднання з мережею',
                prefsBtn: 'Вибрати', prefsTitle: 'Що синхронізувати', all: 'Усе', none: 'Нічого', done: 'Готово',
                groupData: 'Читання', groupSettings: 'Налаштування',
                note: 'Кеш результатів пошуку, відкриті посилання та позиція прокручування завжди залишаються локально. Цей вибір діє окремо для кожного пристрою.',
                cats: {
                    reading: 'Відкрите місце', bookmarks: 'Закладки', notes: 'Нотатки', highlights: 'Колір віршів',
                    history: 'Історія', plans: 'Плани читання', readingLang: 'Мови читання',
                    parallel: 'Паралельне читання', uiLang: 'Мова інтерфейсу', theme: 'Тема',
                    fontSize: 'Розмір шрифту', toolbarMode: 'Вигляд панелі', searchSettings: 'Фільтри пошуку'
                }
            },
            ru: {
                label: 'Синхронизация устройств', signIn: 'Войти через Google', signOut: 'Выйти',
                quota: 'Превышен дневной лимит облака', authErr: 'Не удалось войти в аккаунт', offline: 'Нет соединения с сетью',
                prefsBtn: 'Выбрать', prefsTitle: 'Что синхронизировать', all: 'Всё', none: 'Ничего', done: 'Готово',
                groupData: 'Чтение', groupSettings: 'Настройки',
                note: 'Кеш результатов поиска, открытые ссылки и позиция прокрутки всегда остаются локально. Этот выбор задаётся отдельно для каждого устройства.',
                cats: {
                    reading: 'Открытое место', bookmarks: 'Закладки', notes: 'Заметки', highlights: 'Цвет стихов',
                    history: 'История', plans: 'Планы чтения', readingLang: 'Языки чтения',
                    parallel: 'Параллельное чтение', uiLang: 'Язык интерфейса', theme: 'Тема',
                    fontSize: 'Размер шрифта', toolbarMode: 'Вид панели', searchSettings: 'Фильтры поиска'
                }
            },
            en: {
                label: 'Device sync', signIn: 'Sign in with Google', signOut: 'Sign out',
                quota: 'Daily cloud limit exceeded', authErr: 'Could not sign in', offline: 'No network connection',
                prefsBtn: 'Choose', prefsTitle: 'What to sync', all: 'All', none: 'None', done: 'Done',
                groupData: 'Reading', groupSettings: 'Settings',
                note: 'Search results cache, opened links, and scroll position always stay local. This selection applies per device.',
                cats: {
                    reading: 'Reading position', bookmarks: 'Bookmarks', notes: 'Notes', highlights: 'Verse color',
                    history: 'History', plans: 'Reading plans', readingLang: 'Reading languages',
                    parallel: 'Parallel reading', uiLang: 'UI language', theme: 'Theme',
                    fontSize: 'Font size', toolbarMode: 'Toolbar layout', searchSettings: 'Search filters'
                }
            },
            es: {
                label: 'Sincronización de dispositivos', signIn: 'Iniciar sesión con Google', signOut: 'Salir',
                quota: 'Límite diario superado', authErr: 'No se pudo iniciar sesión', offline: 'Sin conexión a internet',
                prefsBtn: 'Elegir', prefsTitle: 'Qué sincronizar', all: 'Todo', none: 'Nada', done: 'Listo',
                groupData: 'Lectura', groupSettings: 'Ajustes',
                note: 'La caché de búsqueda, los enlaces abiertos y el desplazamiento siempre quedan locales. Esta selección se aplica por dispositivo.',
                cats: {
                    reading: 'Posición de lectura', bookmarks: 'Marcadores', notes: 'Notas', highlights: 'Color de versículos',
                    history: 'Historial', plans: 'Planes de lectura', readingLang: 'Idiomas de lectura',
                    parallel: 'Lectura paralela', uiLang: 'Idioma de interfaz', theme: 'Tema',
                    fontSize: 'Tamaño de fuente', toolbarMode: 'Vista de barra', searchSettings: 'Filtros de búsqueda'
                }
            },
            pl: {
                label: 'Synchronizacja urządzeń', signIn: 'Zaloguj się przez Google', signOut: 'Wyloguj',
                quota: 'Przekroczono dzienny limit chmury', authErr: 'Nie udało się zalogować', offline: 'Brak połączenia z siecią',
                prefsBtn: 'Wybierz', prefsTitle: 'Co synchronizować', all: 'Wszystko', none: 'Nic', done: 'Gotowe',
                groupData: 'Czytanie', groupSettings: 'Ustawienia',
                note: 'Pamięć podręczna wyszukiwania, otwarte odnośniki i przewijanie zawsze pozostają lokalne. Ten wybór działa osobno na każdym urządzeniu.',
                cats: {
                    reading: 'Ostatnia pozycja', bookmarks: 'Zakładki', notes: 'Notatki', highlights: 'Kolor wersetów',
                    history: 'Historia', plans: 'Plany czytania', readingLang: 'Języki czytania',
                    parallel: 'Czytanie równoległe', uiLang: 'Język interfejsu', theme: 'Motyw',
                    fontSize: 'Rozmiar czcionki', toolbarMode: 'Widok panelu', searchSettings: 'Filtry wyszukiwania'
                }
            }
        };

        const simpleSyncLabel = document.getElementById('simpleSyncLabel');
        const simpleSyncSignedOut = document.getElementById('simpleSyncSignedOut');
        const simpleSyncSignedIn = document.getElementById('simpleSyncSignedIn');
        const simpleSyncSignInBtn = document.getElementById('simpleSyncSignInBtn');
        const simpleSyncSignOutBtn = document.getElementById('simpleSyncSignOutBtn');
        const simpleSyncEmail = document.getElementById('simpleSyncEmail');
        const simpleSyncHint = document.getElementById('simpleSyncHint');
        const simpleSyncPrefsBtn = document.getElementById('simpleSyncPrefsBtn');

        const syncPrefsModal = document.getElementById('syncPrefsModal');
        const syncPrefsTitle = document.getElementById('syncPrefsTitle');
        const syncPrefsAllBtn = document.getElementById('syncPrefsAllBtn');
        const syncPrefsNoneBtn = document.getElementById('syncPrefsNoneBtn');
        const syncPrefsGroupData = document.getElementById('syncPrefsGroupData');
        const syncPrefsGroupSettings = document.getElementById('syncPrefsGroupSettings');
        const syncPrefsNote = document.getElementById('syncPrefsNote');
        const syncPrefsCloseBtn = document.getElementById('syncPrefsCloseBtn');
        const syncPrefInputs = syncPrefsModal ? Array.from(syncPrefsModal.querySelectorAll('input[data-sync-cat]')) : [];

        let latestState = { ready: false, user: null, status: 'idle', errorCode: '', syncPrefs: null };

        function getText() {
            const lang = normalizeLang(window.currentUILang || localStorage.getItem('uiLang') || 'ukr');
            return SYNC_UI_TEXT[lang] || SYNC_UI_TEXT.ukr;
        }

        function readCurrentPrefs() {
            if (latestState && latestState.syncPrefs) return latestState.syncPrefs;
            if (window.BibleCloudSync && typeof window.BibleCloudSync.getSyncPrefs === 'function') {
                return window.BibleCloudSync.getSyncPrefs();
            }
            return {};
        }

        function openSyncPrefsModal() {
            if (!syncPrefsModal) return;
            if (typeof closeSimpleSheets === 'function') closeSimpleSheets();
            renderSyncUI();
            syncPrefsModal.classList.add('open');
        }

        function closeSyncPrefsModal() {
            if (!syncPrefsModal) return;
            syncPrefsModal.classList.remove('open');
        }

        function renderSyncUI(state) {
            if (state) latestState = state;
            const t = getText();
            const user = latestState.user;
            const emailText = user ? (user.email || user.displayName || '') : '';
            let hint = '';
            if (latestState.errorCode === 'quota_exceeded') hint = t.quota;
            else if (latestState.status === 'error' && latestState.errorCode && latestState.errorCode !== 'init_failed') hint = t.authErr;
            else if (latestState.status === 'offline' && user) hint = t.offline;

            if (simpleSyncLabel) simpleSyncLabel.textContent = t.label;
            if (simpleSyncSignInBtn) simpleSyncSignInBtn.textContent = t.signIn;
            if (simpleSyncSignOutBtn) simpleSyncSignOutBtn.textContent = t.signOut;
            if (simpleSyncPrefsBtn) simpleSyncPrefsBtn.textContent = t.prefsBtn;
            if (simpleSyncEmail) {
                simpleSyncEmail.textContent = emailText;
                simpleSyncEmail.title = emailText;
                simpleSyncEmail.classList.toggle('hidden', !user);
            }
            if (simpleSyncSignedOut) simpleSyncSignedOut.classList.toggle('hidden', Boolean(user));
            if (simpleSyncSignedIn) simpleSyncSignedIn.classList.toggle('hidden', !user);
            if (simpleSyncHint) {
                simpleSyncHint.textContent = hint;
                simpleSyncHint.classList.toggle('hidden', !hint);
            }

            if (syncPrefsModal) {
                if (syncPrefsTitle) syncPrefsTitle.textContent = t.prefsTitle;
                if (syncPrefsAllBtn) syncPrefsAllBtn.textContent = t.all;
                if (syncPrefsNoneBtn) syncPrefsNoneBtn.textContent = t.none;
                if (syncPrefsGroupData) syncPrefsGroupData.textContent = t.groupData;
                if (syncPrefsGroupSettings) syncPrefsGroupSettings.textContent = t.groupSettings;
                if (syncPrefsNote) syncPrefsNote.textContent = t.note;
                if (syncPrefsCloseBtn) syncPrefsCloseBtn.textContent = t.done;
                const prefs = readCurrentPrefs();
                syncPrefInputs.forEach((input) => {
                    const cat = input.getAttribute('data-sync-cat');
                    if (cat && Object.prototype.hasOwnProperty.call(prefs, cat)) {
                        input.checked = Boolean(prefs[cat]);
                    }
                    const labelEl = syncPrefsModal.querySelector(`[data-sync-label="${cat}"]`);
                    if (labelEl && t.cats && t.cats[cat]) {
                        labelEl.textContent = t.cats[cat];
                    }
                });
            }
        }

        if (simpleSyncSignInBtn) {
            simpleSyncSignInBtn.onclick = () => {
                if (window.BibleCloudSync && typeof window.BibleCloudSync.signIn === 'function') {
                    window.BibleCloudSync.signIn();
                }
            };
        }
        if (simpleSyncSignOutBtn) {
            simpleSyncSignOutBtn.onclick = () => {
                if (window.BibleCloudSync && typeof window.BibleCloudSync.signOut === 'function') {
                    window.BibleCloudSync.signOut();
                }
            };
        }
        if (simpleSyncPrefsBtn) {
            simpleSyncPrefsBtn.onclick = openSyncPrefsModal;
        }
        if (syncPrefsCloseBtn) {
            syncPrefsCloseBtn.onclick = closeSyncPrefsModal;
        }
        if (syncPrefsModal) {
            syncPrefsModal.addEventListener('click', (e) => {
                if (e.target === syncPrefsModal) closeSyncPrefsModal();
            });
        }
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && syncPrefsModal && syncPrefsModal.classList.contains('open')) {
                closeSyncPrefsModal();
            }
        });
        syncPrefInputs.forEach((input) => {
            input.addEventListener('change', () => {
                const cat = input.getAttribute('data-sync-cat');
                if (cat && window.BibleCloudSync && typeof window.BibleCloudSync.setSyncCategory === 'function') {
                    window.BibleCloudSync.setSyncCategory(cat, input.checked);
                }
            });
        });
        if (syncPrefsAllBtn) {
            syncPrefsAllBtn.onclick = () => {
                if (!window.BibleCloudSync || typeof window.BibleCloudSync.setSyncPrefs !== 'function') return;
                const next = {};
                syncPrefInputs.forEach((input) => {
                    const cat = input.getAttribute('data-sync-cat');
                    if (cat) next[cat] = true;
                });
                window.BibleCloudSync.setSyncPrefs(next);
            };
        }
        if (syncPrefsNoneBtn) {
            syncPrefsNoneBtn.onclick = () => {
                if (!window.BibleCloudSync || typeof window.BibleCloudSync.setSyncPrefs !== 'function') return;
                const next = {};
                syncPrefInputs.forEach((input) => {
                    const cat = input.getAttribute('data-sync-cat');
                    if (cat) next[cat] = false;
                });
                window.BibleCloudSync.setSyncPrefs(next);
            };
        }

        window.addEventListener('bible-sync-state', (e) => {
            if (e && e.detail) renderSyncUI(e.detail);
        });

        const uiLangObserver = new MutationObserver(() => renderSyncUI());
        if (document.documentElement) {
            uiLangObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
        }

        window.addEventListener('bible-cloud-sync-applied', (e) => {
            const changedKeys = (e && e.detail && Array.isArray(e.detail.changedKeys)) ? e.detail.changedKeys : [];
            if (changedKeys.length === 0) return;
            const keys = new Set(changedKeys);
            if (keys.has('toolbarMode')) {
                applyToolbarMode(getToolbarMode());
            }
            if (hasAnyQuickAccessKey(keys)) {
                syncSimpleQuickAccessUI();
            }
            if (keys.has('readerFontSize')) syncSearchFontSize();
            if (keys.has('nightMode')) {
                if (window.BibleTheme) window.BibleTheme.refresh();
                syncSimpleAppearanceState();
            }
            if (keys.has('uiLang')) {
                window.currentUILang = normalizeLang(localStorage.getItem('uiLang') || 'ukr');
                window.applyUILanguage(window.currentUILang);
            }
            if (keys.has('searchRangeBooks')) {
                selectedRangeBooks = loadSelectedRange();
                updateRangeBtnState();
                if (isRangeModalOpen()) renderRangeModal();
            }
            if (keys.has('lastSearchExact')) {
                const isExact = localStorage.getItem('lastSearchExact') === '1';
                if (exactMatch) exactMatch.checked = isExact;
                if (simpleExactCheckbox) simpleExactCheckbox.checked = isExact;
            }
            if (keys.has('selectedLang') || keys.has('lastBibleLang')) {
                const nextLang = normalizeLang(localStorage.getItem('selectedLang') || localStorage.getItem('lastBibleLang') || window.currentLang);
                if (nextLang !== window.currentLang) window.loadLanguage(nextLang);
            }
            if (keys.has('parallelMode') || keys.has('syncParallel') || keys.has('parallelLang') || keys.has('activeReadingPlan') || keys.has('bibleReadingPlans')) {
                syncSimpleAppearanceState();
                if (typeof syncSimpleFavoritesState === 'function') syncSimpleFavoritesState();
            }
            if (keys.has(BOOKMARKS_KEY) || keys.has('bibleBookmarkRef') || keys.has('bibleBookmarkLang')) {
                loadBookmarksState();
            }
            if (keys.has(VERSE_COLORS_KEY)) {
                loadVerseColorsState();
                applyVerseMetaToDOM();
            }
            if (keys.has(NOTES_KEY)) {
                loadNotesState();
                applyVerseMetaToDOM();
                if (isNoteEditorModalOpen()) syncNoteEditorUI();
            }
            renderSyncUI();
        });

        if (window.BibleCloudSync && typeof window.BibleCloudSync.getState === 'function') {
            renderSyncUI(window.BibleCloudSync.getState());
        } else {
            renderSyncUI();
        }
    })();
})();
