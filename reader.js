// 1. КОНФІГУРАЦІЯ МОВ ТА ЛОКАЛІЗАЦІЇ
const LANG_CONFIG = {
    ukr: {
        label: 'UA',
        htmlLang: 'uk',
        readerTitle: 'Bible: Read & Search',
        file: 'bibleTextUK.json',
        firstChapterRef: 'Буття 1',
        notFound: 'Розділ не знайдено.',
        emptyFile: 'Файл перекладу порожній або відсутній.',
        loadError: 'Помилка завантаження тексту.',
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
        prevTitle: 'Попередній розділ',
        nextTitle: 'Наступний розділ',
        searchTitle: 'Перейти до пошуку',
        bibleLangTitle: 'Змінити мову тексту',
        parallelTitle: 'Паралельне читання',
        menuTitle: 'Меню',
        fontSizeLabel: 'Розмір шрифту',
        uiLangBtnText: 'Мова інтерфейсу',
        uiLangTitle: 'Вибрати мову інтерфейсу',
        nightModeBtnText: 'Тема',
        nightModeTitle: 'Вибрати тему',
        nightModeDark: 'Темна',
        nightModePaper: 'Папір',
        nightModeLight: 'Світла',
        nightModeAuto: 'Автоматично',
        nightModeSystem: 'Як у пристрої',
        simpleNavAriaLabel: 'Панель керування',
        toolbarModeBtnText: 'Вигляд панелі',
        toolbarModeTitle: 'Вигляд панелі керування',
        toolbarModeSimple: 'Проста',
        toolbarModeDetailed: 'Розширена',
        simpleNavRead: 'Читати',
        simpleNavSearch: 'Пошук',
        simpleNavSaved: 'Вибране',
        simpleNavAssistant: 'Асистент',
        simpleNavView: 'Вигляд',
        simpleTextLangLabel: 'Мова тексту',
        simpleLang2Label: 'Другий переклад',
        simpleUiLangLabel: 'Мова меню',
        simpleQuickAccessLabel: 'Швидкий доступ',
        simpleQuickAccessHint: 'Подвійний натиск на панелі',
        simpleQuickReadLabel: 'Читати — вибір книг',
        simpleQuickSearchLabel: 'Пошук — діапазон пошуку',
        simpleQuickViewLabel: 'Вигляд — роздільне читання',
        simpleQuickSavedLabel: 'Вибране',
        quickParallelOn: 'Паралельне читання: увімкнено',
        quickParallelOff: 'Паралельне читання: вимкнено',
        assistantTitle: 'ШІ-асистент пошуку',
        assistantPlaceholder: 'Асистент відповідає тільки віршами із Біблії. Постав питання чи опиши тему.',
        assistantSubmit: 'Знайти',
        assistantLoading: 'Пошук...',
        assistantCancel: 'Скасувати',
        assistantOfflineNotice: 'Немає підключення до інтернету: робота ШІ-асистента обмежена. Звичайний пошук по тексту Біблії працює офлайн.',
        assistantUnavailableNotice: 'ШІ-асистент тимчасово недоступний у цьому режимі (потрібен активний сервер і доступ до сервісу ШІ).',
        assistantErrorNotice: 'Не вдалося отримати відповідь від асистента. Спробуй ще раз пізніше.',
        assistantRateLimitNotice: 'Перевищено ліміт запитів. Спробуй ще раз трохи згодом.',
        assistantTooShortNotice: 'Введи щонайменше 2 символи для запиту.',
        assistantNoResultsNotice: 'За цим запитом не знайдено відповідних віршів у поточному перекладі.',
        syncParallelText: 'Синхронізувати тексти',
        syncParallelTitle: 'Синхронізувати тексти для паралельного читання',
        aboutBtnText: 'Про програму',
        backLabel: 'Назад',
        closeLabel: 'Закрити',
        navHint: 'Вибрати книгу, розділ і вірш',
        navTitle: 'Книги Біблії',
        navSelectVerseLabel: 'Вибрати вірш',
        navHighlightVerseLabel: 'Підсвітити вірш',
        otLabel: 'Старий Завіт',
        ntLabel: 'Новий Завіт',
        bookmarkTitle: 'Закладка',
        bookmarkQuestion: 'Додати закладку?',
        bookmarkYes: 'Так',
        bookmarkNo: 'Ні',
        bookmarkReset: 'Скинути',
        readTodayText: 'Читати сьогодні',
        recentHistoryText: 'Історія',
        historyTabLocal: 'Цей пристрій',
        historyTabOthers: 'Інші пристрої',
        historyTabToday: 'Сьогодні',
        historyTabEarlier: 'Раніше',
        historyEmptyLocal: 'На цьому пристрої ще немає переглядів',
        historyEmptyOthers: 'На інших пристроях ще немає переглядів',
        historyEmptyOthersSignIn: 'Історія з інших пристроїв відображається лише при увімкненій синхронізації пристроїв',
        historyEmptyOthersSyncOff: 'Історія з інших пристроїв відображається лише при увімкненій синхронізації історії',
        historyEmptyToday: 'Сьогодні ще немає переглянутих уривків',
        historyEmptyEarlier: 'Немає раніших переглядів',
        bookmarksBtnText: 'Закладки',
        bookmarksEmpty: 'Поки немає закладок',
        notesBtnText: 'Нотатки',
        notesEmpty: 'Поки немає нотаток',
        noteActionLabel: 'Нотатка',
        noteEditLabel: 'Редагувати',
        noteEditorPlaceholder: 'Напишіть нотатку до цього вірша...',
        noteSaveText: 'Зберегти',
        noteCancelText: 'Скасувати',
        noteDeleteText: 'Видалити',
        noteSavedNotice: 'Нотатку збережено!',
        noteDeletedNotice: 'Нотатку видалено!',
        noteDeleteConfirmText: 'Видалити цю нотатку?',
        readingPlanText: 'План читання',
        openPlanText: 'Відкрити план',
        openPlanModalTitleText: 'Плани доступні для читання',
        planSectionGeneral: 'Загальні',
        planSectionMine: 'Мої плани',
        planSectionUploaded: 'Завантажені',
        planSectionEmptyMine: 'Поки немає створених планів',
        planSectionEmptyUploaded: 'Поки немає завантажених планів',
        createPlanText: 'Створити план',
        planProgressText: 'Прогрес',
        planProgressEmpty: 'Немає активного плану',
        planProgressDayRead: 'Прочитано',
        planProgressDayMissed: 'Пропущено',
        planProgressTodayTag: 'Сьогодні',
        planCompanionLabel: 'Супровід',
        planCompanionHint: 'Відкривати уривок на сьогодні при першому відкритті програми',
        startPlanText: 'Почати план',
        startPlanQuestion: 'Почати вибраний план?',
        startPlanWarning: 'Ця дія скине уже діючі плани і почне вибраний план з початку.',
        startPlanConfirm: 'Почати',
        resetPlanText: 'Завершити план',
        finishPlanQuestion: 'Завершити активний план?',
        finishPlanConfirm: 'Завершити',
        deletePlanText: 'Видалити план',
        deletePlanQuestion: 'Видалити цей план?',
        deletePlanConfirm: 'Видалити',
        savePlanText: 'Зберегти',
        cancelPlanText: 'Скасувати',
        planShortNameLabel: 'Коротка назва',
        planShortNamePh: 'Напр. НЗ 90',
        planFullNameLabel: 'Повна назва плану',
        planFullNamePh: 'Напр. Новий Завіт за 90 днів',
        planDaysInlineLabel: 'Вибери потрібну кількість днів',
        planAnnualBtn: 'Річний план',
        planStartDateBtn: 'Дата початку',
        planNoDateBtn: 'Без дати',
        planTrack1Label: 'Книги для читання',
        planTrack2Label: 'Книги для паралельного читання',
        planParallelLabel: 'Паралельне читання (окремі книги або НЗ + Псалми)',
        planAllBible: 'Вся Біблія',
        planPsalms: 'Псалми',
        planClear: 'Очистити',
        planDayOf: 'День {d}/{n}',
        planActiveTag: 'Активний',
        planTodayLabel: 'Сьогодні:',
        planDaysWord: 'дн.',
        planBooksWord: 'кн.',
        planParallelTag: 'паралельно',
        planHoverEstimate: 'На читання цього плану потрібно приблизно {m} хв. в день. Ви читатимете орієнтовно {c} {w} за день.',
        planErrorNoBooks: 'Оберіть хоча б одну книгу для читання.',
        planErrorNoBooks2: 'Оберіть книги для паралельного читання.',
        planErrorDays: 'Вкажіть кількість днів від 1 до 1095.',
        planPopupHint: 'Натисніть, щоб відмітити прочитаним і приховати',
        planPopupNextHint: 'Натисніть, щоб відкрити другу частину читання',
        exportPlanTitle: 'Вивантажити план',
        exportJsonBtn: 'Формат програми (JSON)',
        exportPdfBtn: 'PDF-розклад (.pdf)',
        exportGenerating: 'Формування PDF...',
        exportErrorText: 'Не вдалося сформувати файл плану.',
        importSectionLabel: 'Завантажити план з файлу',
        importManualDivider: 'або створити вручну',
        importJsonBtn: 'Завантажити',
        importErrorFormat: 'Не вдалося розпізнати формат плану у файлі (.json).',
        pdfDayCol: 'День',
        pdfPassageCol: 'Уривок',
        pdfYearLabel: 'Рік {y}',
        pdfMonthNumLabel: 'Місяць {m}',
        monthNames: ['Січень', 'Лютий', 'Березень', 'Квітень', 'Травень', 'Червень', 'Липень', 'Серпень', 'Вересень', 'Жовтень', 'Листопад', 'Грудень'],
        presetPlans: {
            bible_365: { shortName: 'Біблія 365', fullName: 'Вся Біблія за 1 рік (365 днів)' },
            nt_ps_90: { shortName: 'НЗ + Пс 90', fullName: 'Новий Завіт і Псалми (90 днів)' },
            nt_90: { shortName: 'НЗ 90', fullName: 'Новий Завіт за 90 днів' },
            ps_30: { shortName: 'Псалми 30', fullName: 'Книга Псалмів за 30 днів' },
            ot_nt_365: { shortName: 'СЗ + НЗ 365', fullName: 'Старий і Новий Завіт паралельно (365 днів)' },
            chrono_365: { shortName: 'Хронологія 365', fullName: 'Вся Біблія у хронологічному порядку (365 днів)' }
        }
    },
    ru: {
        label: 'RU',
        htmlLang: 'ru',
        readerTitle: 'Bible: Read & Search',
        file: 'bibleTextRU.json',
        firstChapterRef: 'Бытие 1',
        notFound: 'Глава не найдена.',
        emptyFile: 'Файл перевода пуст или отсутствует.',
        loadError: 'Ошибка загрузки текста.',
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
        prevTitle: 'Предыдущая глава',
        nextTitle: 'Следующая глава',
        searchTitle: 'Перейти к поиску',
        bibleLangTitle: 'Сменить язык текста',
        parallelTitle: 'Параллельное чтение',
        menuTitle: 'Меню',
        fontSizeLabel: 'Размер шрифта',
        uiLangBtnText: 'Язык интерфейса',
        uiLangTitle: 'Выбрать язык интерфейса',
        nightModeBtnText: 'Тема',
        nightModeTitle: 'Выбрать тему',
        nightModeDark: 'Тёмная',
        nightModePaper: 'Бумага',
        nightModeLight: 'Светлая',
        nightModeAuto: 'Автоматически',
        nightModeSystem: 'Как в устройстве',
        simpleNavAriaLabel: 'Панель управления',
        toolbarModeBtnText: 'Вид панели',
        toolbarModeTitle: 'Вид панели управления',
        toolbarModeSimple: 'Простая',
        toolbarModeDetailed: 'Расширенная',
        simpleNavRead: 'Читать',
        simpleNavSearch: 'Поиск',
        simpleNavSaved: 'Избранное',
        simpleNavAssistant: 'Ассистент',
        simpleNavView: 'Вид',
        simpleTextLangLabel: 'Язык текста',
        simpleLang2Label: 'Второй перевод',
        simpleUiLangLabel: 'Язык меню',
        simpleQuickAccessLabel: 'Быстрый доступ',
        simpleQuickAccessHint: 'Двойное нажатие на панели',
        simpleQuickReadLabel: 'Читать — выбор книг',
        simpleQuickSearchLabel: 'Поиск — диапазон поиска',
        simpleQuickViewLabel: 'Вид — раздельное чтение',
        simpleQuickSavedLabel: 'Избранное',
        quickParallelOn: 'Параллельное чтение: включено',
        quickParallelOff: 'Параллельное чтение: выключено',
        assistantTitle: 'ИИ-ассистент поиска',
        assistantPlaceholder: 'Ассистент отвечает только стихами из Библии. Задайте вопрос или опишите тему.',
        assistantSubmit: 'Найти',
        assistantLoading: 'Поиск...',
        assistantCancel: 'Отмена',
        assistantOfflineNotice: 'Нет подключения к интернету: работа ИИ-ассистента ограничена. Обычный поиск по тексту Библии работает офлайн.',
        assistantUnavailableNotice: 'ИИ-ассистент временно недоступен в этом режиме (нужен активный сервер и доступ к сервису ИИ).',
        assistantErrorNotice: 'Не удалось получить ответ от ассистента. Попробуйте ещё раз позже.',
        assistantRateLimitNotice: 'Превышен лимит запросов. Попробуйте снова чуть позже.',
        assistantTooShortNotice: 'Введите не менее 2 символов для запроса.',
        assistantNoResultsNotice: 'По этому запросу не найдено подходящих стихов в текущем переводе.',
        syncParallelText: 'Синхронизировать тексты',
        syncParallelTitle: 'Синхронизировать тексты для параллельного чтения',
        aboutBtnText: 'О программе',
        backLabel: 'Назад',
        closeLabel: 'Закрыть',
        navHint: 'Выбрать книгу, главу и стих',
        navTitle: 'Книги Библии',
        navSelectVerseLabel: 'Выбрать стих',
        navHighlightVerseLabel: 'Подсветить стих',
        otLabel: 'Ветхий Завет',
        ntLabel: 'Новый Завет',
        bookmarkTitle: 'Закладка',
        bookmarkQuestion: 'Добавить закладку?',
        bookmarkYes: 'Да',
        bookmarkNo: 'Нет',
        bookmarkReset: 'Сбросить',
        readTodayText: 'Читать сегодня',
        recentHistoryText: 'История',
        historyTabLocal: 'Это устройство',
        historyTabOthers: 'Другие устройства',
        historyTabToday: 'Сегодня',
        historyTabEarlier: 'Ранее',
        historyEmptyLocal: 'На этом устройстве ещё нет просмотров',
        historyEmptyOthers: 'На других устройствах ещё нет просмотров',
        historyEmptyOthersSignIn: 'История с других устройств отображается только при включённой синхронизации устройств',
        historyEmptyOthersSyncOff: 'История с других устройств отображается только при включённой синхронизации истории',
        historyEmptyToday: 'Сегодня ещё нет просмотренных отрывков',
        historyEmptyEarlier: 'Нет более ранних просмотров',
        bookmarksBtnText: 'Закладки',
        bookmarksEmpty: 'Пока нет закладок',
        notesBtnText: 'Заметки',
        notesEmpty: 'Пока нет заметок',
        noteActionLabel: 'Заметка',
        noteEditLabel: 'Редактировать',
        noteEditorPlaceholder: 'Напишите заметку к этому стиху...',
        noteSaveText: 'Сохранить',
        noteCancelText: 'Отмена',
        noteDeleteText: 'Удалить',
        noteSavedNotice: 'Заметка сохранена!',
        noteDeletedNotice: 'Заметка удалена!',
        noteDeleteConfirmText: 'Удалить эту заметку?',
        readingPlanText: 'План чтения',
        openPlanText: 'Открыть план',
        openPlanModalTitleText: 'Планы, доступные для чтения',
        planSectionGeneral: 'Общие',
        planSectionMine: 'Мои планы',
        planSectionUploaded: 'Загруженные',
        planSectionEmptyMine: 'Пока нет созданных планов',
        planSectionEmptyUploaded: 'Пока нет загруженных планов',
        createPlanText: 'Создать план',
        planProgressText: 'Прогресс',
        planProgressEmpty: 'Нет активного плана',
        planProgressDayRead: 'Прочитано',
        planProgressDayMissed: 'Пропущено',
        planProgressTodayTag: 'Сегодня',
        planCompanionLabel: 'Сопровождение',
        planCompanionHint: 'Открывать отрывок на сегодня при первом открытии программы',
        startPlanText: 'Начать план',
        startPlanQuestion: 'Начать выбранный план?',
        startPlanWarning: 'Это действие сбросит уже действующие планы и начнёт выбранный план с начала.',
        startPlanConfirm: 'Начать',
        resetPlanText: 'Завершить план',
        finishPlanQuestion: 'Завершить активный план?',
        finishPlanConfirm: 'Завершить',
        deletePlanText: 'Удалить план',
        deletePlanQuestion: 'Удалить этот план?',
        deletePlanConfirm: 'Удалить',
        savePlanText: 'Сохранить',
        cancelPlanText: 'Отмена',
        planShortNameLabel: 'Короткое название',
        planShortNamePh: 'Напр. НЗ 90',
        planFullNameLabel: 'Полное название плана',
        planFullNamePh: 'Напр. Новый Завет за 90 дней',
        planDaysInlineLabel: 'Выбери нужное количество дней',
        planAnnualBtn: 'Годовой план',
        planStartDateBtn: 'Дата начала',
        planNoDateBtn: 'Без даты',
        planTrack1Label: 'Книги для чтения',
        planTrack2Label: 'Книги для параллельного чтения',
        planParallelLabel: 'Параллельное чтение (отдельные книги или НЗ + Псалтирь)',
        planAllBible: 'Вся Библия',
        planPsalms: 'Псалтирь',
        planClear: 'Очистить',
        planDayOf: 'День {d}/{n}',
        planActiveTag: 'Активен',
        planTodayLabel: 'Сегодня:',
        planDaysWord: 'дн.',
        planBooksWord: 'кн.',
        planParallelTag: 'параллельно',
        planHoverEstimate: 'На чтение этого плана нужно примерно {m} мин. в день. Вы будете читать ориентировочно {c} {w} за день.',
        planErrorNoBooks: 'Выберите хотя бы одну книгу для чтения.',
        planErrorNoBooks2: 'Выберите книги для параллельного чтения.',
        planErrorDays: 'Укажите количество дней от 1 до 1095.',
        planPopupHint: 'Нажмите, чтобы отметить прочитанным и скрыть',
        planPopupNextHint: 'Нажмите, чтобы открыть вторую часть чтения',
        exportPlanTitle: 'Выгрузить план',
        exportJsonBtn: 'Формат программы (JSON)',
        exportPdfBtn: 'PDF-расписание (.pdf)',
        exportGenerating: 'Создание PDF...',
        exportErrorText: 'Не удалось сформировать файл плана.',
        importSectionLabel: 'Загрузить план из файла',
        importManualDivider: 'или создать вручную',
        importJsonBtn: 'Загрузить',
        importErrorFormat: 'Не удалось распознать формат плана в файле (.json).',
        pdfDayCol: 'День',
        pdfPassageCol: 'Отрывок',
        pdfYearLabel: 'Год {y}',
        pdfMonthNumLabel: 'Месяц {m}',
        monthNames: ['Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь', 'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'],
        presetPlans: {
            bible_365: { shortName: 'Библия 365', fullName: 'Вся Библия за 1 год (365 дней)' },
            nt_ps_90: { shortName: 'НЗ + Пс 90', fullName: 'Новый Завет и Псалтирь (90 дней)' },
            nt_90: { shortName: 'НЗ 90', fullName: 'Новый Завет за 90 дней' },
            ps_30: { shortName: 'Псалтирь 30', fullName: 'Псалтирь за 30 дней' },
            ot_nt_365: { shortName: 'ВЗ + НЗ 365', fullName: 'Ветхий и Новый Завет параллельно (365 дней)' },
            chrono_365: { shortName: 'Хронология 365', fullName: 'Вся Библия в хронологическом порядке (365 дней)' }
        }
    },
    en: {
        label: 'EN',
        htmlLang: 'en',
        readerTitle: 'Bible: Read & Search',
        file: 'bibleTextEN.json',
        firstChapterRef: 'Genesis 1',
        notFound: 'Chapter not found.',
        emptyFile: 'Translation file is empty.',
        loadError: 'Error loading text.',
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
        prevTitle: 'Previous chapter',
        nextTitle: 'Next chapter',
        searchTitle: 'Go to search',
        bibleLangTitle: 'Change Bible language',
        parallelTitle: 'Parallel reading',
        menuTitle: 'Menu',
        fontSizeLabel: 'Font size',
        uiLangBtnText: 'Interface language',
        uiLangTitle: 'Select interface language',
        nightModeBtnText: 'Theme',
        nightModeTitle: 'Choose theme',
        nightModeDark: 'Dark',
        nightModePaper: 'Paper',
        nightModeLight: 'Light',
        nightModeAuto: 'Automatic',
        nightModeSystem: 'Device setting',
        simpleNavAriaLabel: 'Control bar',
        toolbarModeBtnText: 'Toolbar layout',
        toolbarModeTitle: 'Toolbar layout mode',
        toolbarModeSimple: 'Simple',
        toolbarModeDetailed: 'Extended',
        simpleNavRead: 'Read',
        simpleNavSearch: 'Search',
        simpleNavSaved: 'Saved',
        simpleNavAssistant: 'Assistant',
        simpleNavView: 'Appearance',
        simpleTextLangLabel: 'Text language',
        simpleLang2Label: 'Second translation',
        simpleUiLangLabel: 'Menu language',
        simpleQuickAccessLabel: 'Quick access',
        simpleQuickAccessHint: 'Double tap on control bar',
        simpleQuickReadLabel: 'Read — book menu',
        simpleQuickSearchLabel: 'Search — search range',
        simpleQuickViewLabel: 'Appearance — split reading',
        simpleQuickSavedLabel: 'Saved',
        quickParallelOn: 'Parallel reading: on',
        quickParallelOff: 'Parallel reading: off',
        assistantTitle: 'AI Search Assistant',
        assistantPlaceholder: 'The assistant responds only with Bible verses. Ask a question or describe a topic.',
        assistantSubmit: 'Find',
        assistantLoading: 'Searching...',
        assistantCancel: 'Cancel',
        assistantOfflineNotice: 'No internet connection: AI assistant functionality is limited. Regular Bible search still works offline.',
        assistantUnavailableNotice: 'AI assistant is currently unavailable in this mode (requires an active server and AI service access).',
        assistantErrorNotice: 'Could not get a response from the assistant. Please try again later.',
        assistantRateLimitNotice: 'Rate limit reached. Please try again shortly.',
        assistantTooShortNotice: 'Please enter at least 2 characters.',
        assistantNoResultsNotice: 'No matching verses were found in the current translation.',
        syncParallelText: 'Sync parallel texts',
        syncParallelTitle: 'Synchronize texts for parallel reading',
        aboutBtnText: 'About',
        backLabel: 'Back',
        closeLabel: 'Close',
        navHint: 'Select book, chapter, and verse',
        navTitle: 'Bible Books',
        navSelectVerseLabel: 'Select verse',
        navHighlightVerseLabel: 'Highlight verse',
        otLabel: 'Old Testament',
        ntLabel: 'New Testament',
        bookmarkTitle: 'Bookmark',
        bookmarkQuestion: 'Add bookmark?',
        bookmarkYes: 'Yes',
        bookmarkNo: 'No',
        bookmarkReset: 'Reset',
        readTodayText: 'Read today',
        recentHistoryText: 'History',
        historyTabLocal: 'This device',
        historyTabOthers: 'Other devices',
        historyTabToday: 'Today',
        historyTabEarlier: 'Earlier',
        historyEmptyLocal: 'No history on this device yet',
        historyEmptyOthers: 'No history from other devices yet',
        historyEmptyOthersSignIn: 'History from other devices is shown only when device sync is enabled',
        historyEmptyOthersSyncOff: 'History from other devices is shown only when history sync is enabled',
        historyEmptyToday: 'No passages viewed today yet',
        historyEmptyEarlier: 'No earlier history yet',
        bookmarksBtnText: 'Bookmarks',
        bookmarksEmpty: 'No bookmarks yet',
        notesBtnText: 'Notes',
        notesEmpty: 'No notes yet',
        noteActionLabel: 'Note',
        noteEditLabel: 'Edit',
        noteEditorPlaceholder: 'Write a note for this verse...',
        noteSaveText: 'Save',
        noteCancelText: 'Cancel',
        noteDeleteText: 'Delete',
        noteSavedNotice: 'Note saved!',
        noteDeletedNotice: 'Note deleted!',
        noteDeleteConfirmText: 'Delete this note?',
        readingPlanText: 'Reading plan',
        openPlanText: 'Open plan',
        openPlanModalTitleText: 'Available Reading Plans',
        planSectionGeneral: 'General',
        planSectionMine: 'My Plans',
        planSectionUploaded: 'Imported',
        planSectionEmptyMine: 'No custom plans yet',
        planSectionEmptyUploaded: 'No imported plans yet',
        createPlanText: 'Create plan',
        planProgressText: 'Progress',
        planProgressEmpty: 'No active plan',
        planProgressDayRead: 'Read',
        planProgressDayMissed: 'Missed',
        planProgressTodayTag: 'Today',
        planCompanionLabel: 'Companion',
        planCompanionHint: 'Open today’s passage on the first app launch of the day',
        startPlanText: 'Start plan',
        startPlanQuestion: 'Start the selected plan?',
        startPlanWarning: 'This action will reset any active plans and start the selected plan from the beginning.',
        startPlanConfirm: 'Start',
        resetPlanText: 'Finish plan',
        finishPlanQuestion: 'Finish the active plan?',
        finishPlanConfirm: 'Finish',
        deletePlanText: 'Delete plan',
        deletePlanQuestion: 'Delete this plan?',
        deletePlanConfirm: 'Delete',
        savePlanText: 'Save',
        cancelPlanText: 'Cancel',
        planShortNameLabel: 'Short name',
        planShortNamePh: 'e.g. NT 90',
        planFullNameLabel: 'Full plan name',
        planFullNamePh: 'e.g. New Testament in 90 days',
        planDaysInlineLabel: 'Choose the number of days',
        planAnnualBtn: 'Yearly plan',
        planStartDateBtn: 'Start date',
        planNoDateBtn: 'No date',
        planTrack1Label: 'Books to read',
        planTrack2Label: 'Books for parallel reading',
        planParallelLabel: 'Parallel reading (selected books or NT + Psalms)',
        planAllBible: 'All Bible',
        planPsalms: 'Psalms',
        planClear: 'Clear',
        planDayOf: 'Day {d}/{n}',
        planActiveTag: 'Active',
        planTodayLabel: 'Today:',
        planDaysWord: 'd.',
        planBooksWord: 'bks',
        planParallelTag: 'parallel',
        planHoverEstimate: 'This plan takes approximately {m} min. per day. You will read about {c} {w} per day.',
        planErrorNoBooks: 'Select at least one book to read.',
        planErrorNoBooks2: 'Select books for parallel reading.',
        planErrorDays: 'Enter a number of days between 1 and 1095.',
        planPopupHint: 'Tap to mark as read and hide',
        planPopupNextHint: 'Tap to open the second part',
        exportPlanTitle: 'Export plan',
        exportJsonBtn: 'App format (JSON)',
        exportPdfBtn: 'PDF schedule (.pdf)',
        exportGenerating: 'Generating PDF...',
        exportErrorText: 'Could not generate the plan file.',
        importSectionLabel: 'Load plan from file',
        importManualDivider: 'or create manually',
        importJsonBtn: 'Upload',
        importErrorFormat: 'Could not recognize a valid reading plan in this file (.json).',
        pdfDayCol: 'Day',
        pdfPassageCol: 'Passage',
        pdfYearLabel: 'Year {y}',
        pdfMonthNumLabel: 'Month {m}',
        monthNames: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
        presetPlans: {
            bible_365: { shortName: 'Bible 365', fullName: 'Whole Bible in 1 Year (365 days)' },
            nt_ps_90: { shortName: 'NT + Ps 90', fullName: 'New Testament & Psalms (90 days)' },
            nt_90: { shortName: 'NT 90', fullName: 'New Testament in 90 days' },
            ps_30: { shortName: 'Psalms 30', fullName: 'Psalms in 30 days' },
            ot_nt_365: { shortName: 'OT + NT 365', fullName: 'Old & New Testament Parallel (365 days)' },
            chrono_365: { shortName: 'Chrono 365', fullName: 'Whole Bible in Chronological Order (365 days)' }
        }
    },
    es: {
        label: 'ES',
        htmlLang: 'es',
        readerTitle: 'Bible: Read & Search',
        file: 'bibleTextES.json',
        firstChapterRef: 'Génesis 1',
        notFound: 'Capítulo no encontrado.',
        emptyFile: 'El archivo de traducción está vacío.',
        loadError: 'Error al cargar el texto.',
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
        prevTitle: 'Capítulo anterior',
        nextTitle: 'Capítulo siguiente',
        searchTitle: 'Ir a la búsqueda',
        bibleLangTitle: 'Cambiar idioma del texto',
        parallelTitle: 'Lectura paralela',
        menuTitle: 'Menú',
        fontSizeLabel: 'Tamaño de fuente',
        uiLangBtnText: 'Idioma de interfaz',
        uiLangTitle: 'Seleccionar idioma de interfaz',
        nightModeBtnText: 'Tema',
        nightModeTitle: 'Elegir tema',
        nightModeDark: 'Oscuro',
        nightModePaper: 'Papel',
        nightModeLight: 'Claro',
        nightModeAuto: 'Automático',
        nightModeSystem: 'Como el dispositivo',
        simpleNavAriaLabel: 'Barra de control',
        toolbarModeBtnText: 'Vista del panel',
        toolbarModeTitle: 'Modo de la barra de control',
        toolbarModeSimple: 'Simple',
        toolbarModeDetailed: 'Extendida',
        simpleNavRead: 'Leer',
        simpleNavSearch: 'Buscar',
        simpleNavSaved: 'Favoritos',
        simpleNavAssistant: 'Asistente',
        simpleNavView: 'Aspecto',
        simpleTextLangLabel: 'Idioma del texto',
        simpleLang2Label: 'Segundo texto',
        simpleUiLangLabel: 'Idioma del menú',
        simpleQuickAccessLabel: 'Acceso rápido',
        simpleQuickAccessHint: 'Doble toque en la barra',
        simpleQuickReadLabel: 'Leer — menú de libros',
        simpleQuickSearchLabel: 'Buscar — rango de búsqueda',
        simpleQuickViewLabel: 'Aspecto — lectura dividida',
        simpleQuickSavedLabel: 'Favoritos',
        quickParallelOn: 'Lectura paralela: activada',
        quickParallelOff: 'Lectura paralela: desactivada',
        assistantTitle: 'Asistente de búsqueda con IA',
        assistantPlaceholder: 'El asistente responde solo con versículos de la Biblia. Haz una pregunta o describe un tema.',
        assistantSubmit: 'Buscar',
        assistantLoading: 'Buscando...',
        assistantCancel: 'Cancelar',
        assistantOfflineNotice: 'Sin conexión a internet: la función del asistente de IA está limitada. La búsqueda normal sigue funcionando sin conexión.',
        assistantUnavailableNotice: 'El asistente de IA no está disponible en este modo (requiere un servidor activo y acceso al servicio de IA).',
        assistantErrorNotice: 'No se pudo obtener respuesta del asistente. Inténtalo de nuevo más tarde.',
        assistantRateLimitNotice: 'Se alcanzó el límite de solicitudes. Inténtalo de nuevo en un momento.',
        assistantTooShortNotice: 'Introduce al menos 2 caracteres.',
        assistantNoResultsNotice: 'No se encontraron versículos coincidentes en la traducción actual.',
        syncParallelText: 'Sincronizar textos',
        syncParallelTitle: 'Sincronizar textos para lectura paralela',
        aboutBtnText: 'Acerca de',
        backLabel: 'Atrás',
        closeLabel: 'Cerrar',
        navHint: 'Elegir libro, capítulo y versículo',
        navTitle: 'Libros de la Biblia',
        navSelectVerseLabel: 'Elegir versículo',
        navHighlightVerseLabel: 'Resaltar versículo',
        otLabel: 'Antiguo Testamento',
        ntLabel: 'Nuevo Testamento',
        bookmarkTitle: 'Marcador',
        bookmarkQuestion: '¿Añadir marcador?',
        bookmarkYes: 'Sí',
        bookmarkNo: 'No',
        bookmarkReset: 'Borrar',
        readTodayText: 'Leer hoy',
        recentHistoryText: 'Historial',
        historyTabLocal: 'Este dispositivo',
        historyTabOthers: 'Otros dispositivos',
        historyTabToday: 'Hoy',
        historyTabEarlier: 'Antes',
        historyEmptyLocal: 'Aún no hay historial en este dispositivo',
        historyEmptyOthers: 'Aún no hay historial de otros dispositivos',
        historyEmptyOthersSignIn: 'El historial de otros dispositivos se muestra solo cuando la sincronización de dispositivos está activada',
        historyEmptyOthersSyncOff: 'El historial de otros dispositivos se muestra solo cuando la sincronización del historial está activada',
        historyEmptyToday: 'Aún no hay pasajes vistos hoy',
        historyEmptyEarlier: 'No hay historial anterior',
        bookmarksBtnText: 'Marcadores',
        bookmarksEmpty: 'Aún no hay marcadores',
        notesBtnText: 'Notas',
        notesEmpty: 'Aún no hay notas',
        noteActionLabel: 'Nota',
        noteEditLabel: 'Editar',
        noteEditorPlaceholder: 'Escribe una nota para este versículo...',
        noteSaveText: 'Guardar',
        noteCancelText: 'Cancelar',
        noteDeleteText: 'Eliminar',
        noteSavedNotice: '¡Nota guardada!',
        noteDeletedNotice: '¡Nota eliminada!',
        noteDeleteConfirmText: '¿Eliminar esta nota?',
        readingPlanText: 'Plan de lectura',
        openPlanText: 'Abrir plan',
        openPlanModalTitleText: 'Planes de lectura disponibles',
        planSectionGeneral: 'Generales',
        planSectionMine: 'Mis planes',
        planSectionUploaded: 'Importados',
        planSectionEmptyMine: 'Aún no hay planes propios',
        planSectionEmptyUploaded: 'Aún no hay planes importados',
        createPlanText: 'Crear plan',
        planProgressText: 'Progreso',
        planProgressEmpty: 'No hay plan activo',
        planProgressDayRead: 'Leído',
        planProgressDayMissed: 'Pendiente',
        planProgressTodayTag: 'Hoy',
        planCompanionLabel: 'Acompañamiento',
        planCompanionHint: 'Abrir el pasaje de hoy al abrir la app por primera vez en el día',
        startPlanText: 'Iniciar plan',
        startPlanQuestion: '¿Iniciar el plan seleccionado?',
        startPlanWarning: 'Esta acción restablecerá los planes activos e iniciará el plan seleccionado desde el principio.',
        startPlanConfirm: 'Iniciar',
        resetPlanText: 'Finalizar plan',
        finishPlanQuestion: '¿Finalizar el plan activo?',
        finishPlanConfirm: 'Finalizar',
        deletePlanText: 'Eliminar plan',
        deletePlanQuestion: '¿Eliminar este plan?',
        deletePlanConfirm: 'Eliminar',
        savePlanText: 'Guardar',
        cancelPlanText: 'Cancelar',
        planShortNameLabel: 'Nombre corto',
        planShortNamePh: 'Ej. NT 90',
        planFullNameLabel: 'Nombre completo del plan',
        planFullNamePh: 'Ej. Nuevo Testamento en 90 días',
        planDaysInlineLabel: 'Elige la cantidad de días',
        planAnnualBtn: 'Plan anual',
        planStartDateBtn: 'Fecha de inicio',
        planNoDateBtn: 'Sin fecha',
        planTrack1Label: 'Libros para leer',
        planTrack2Label: 'Libros para lectura paralela',
        planParallelLabel: 'Lectura paralela (libros o NT + Salmos)',
        planAllBible: 'Toda la Biblia',
        planPsalms: 'Salmos',
        planClear: 'Limpiar',
        planDayOf: 'Día {d}/{n}',
        planActiveTag: 'Activo',
        planTodayLabel: 'Hoy:',
        planDaysWord: 'd.',
        planBooksWord: 'lib.',
        planParallelTag: 'paralelo',
        planHoverEstimate: 'Este plan requiere aproximadamente {m} min. al día. Leerás unos {c} {w} por día.',
        planErrorNoBooks: 'Selecciona al menos un libro.',
        planErrorNoBooks2: 'Selecciona libros para lectura paralela.',
        planErrorDays: 'Indica entre 1 y 1095 días.',
        planPopupHint: 'Toca para marcar como leído y ocultar',
        planPopupNextHint: 'Toca para abrir la segunda parte',
        exportPlanTitle: 'Exportar plan',
        exportJsonBtn: 'Formato de la app (JSON)',
        exportPdfBtn: 'Horario en PDF (.pdf)',
        exportGenerating: 'Generando PDF...',
        exportErrorText: 'No se pudo generar el archivo del plan.',
        importSectionLabel: 'Cargar plan desde archivo',
        importManualDivider: 'o crear manualmente',
        importJsonBtn: 'Cargar',
        importErrorFormat: 'No se pudo reconocer un plan válido en el archivo (.json).',
        pdfDayCol: 'Día',
        pdfPassageCol: 'Pasaje',
        pdfYearLabel: 'Año {y}',
        pdfMonthNumLabel: 'Mes {m}',
        monthNames: ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'],
        presetPlans: {
            bible_365: { shortName: 'Biblia 365', fullName: 'Toda la Biblia en 1 año (365 días)' },
            nt_ps_90: { shortName: 'NT + Sal 90', fullName: 'Nuevo Testamento y Salmos (90 días)' },
            nt_90: { shortName: 'NT 90', fullName: 'Nuevo Testamento en 90 días' },
            ps_30: { shortName: 'Salmos 30', fullName: 'Salmos en 30 días' },
            ot_nt_365: { shortName: 'AT + NT 365', fullName: 'AT y NT en paralelo (365 días)' },
            chrono_365: { shortName: 'Cronología 365', fullName: 'Toda la Biblia en orden cronológico (365 días)' }
        }
    },
    pl: {
        label: 'PL',
        htmlLang: 'pl',
        readerTitle: 'Bible: Read & Search',
        file: 'bibleTextPL.json',
        firstChapterRef: '1 Mojżeszowa – Rodzaju 1',
        notFound: 'Nie znaleziono rozdziału.',
        emptyFile: 'Plik tłumaczenia jest pusty.',
        loadError: 'Błąd ładowania tekstu.',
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
        prevTitle: 'Poprzedni rozdział',
        nextTitle: 'Następny rozdział',
        searchTitle: 'Przejdź do wyszukiwania',
        bibleLangTitle: 'Zmień język tekstu',
        parallelTitle: 'Czytanie równoległe',
        menuTitle: 'Menu',
        fontSizeLabel: 'Rozmiar czcionki',
        uiLangBtnText: 'Język interfejsu',
        uiLangTitle: 'Wybierz język interfejsu',
        nightModeBtnText: 'Motyw',
        nightModeTitle: 'Wybierz motyw',
        nightModeDark: 'Ciemny',
        nightModePaper: 'Papier',
        nightModeLight: 'Jasny',
        nightModeAuto: 'Automatycznie',
        nightModeSystem: 'Jak w urządzeniu',
        simpleNavAriaLabel: 'Pasek sterowania',
        toolbarModeBtnText: 'Widok panelu',
        toolbarModeTitle: 'Tryb paska sterowania',
        toolbarModeSimple: 'Prosty',
        toolbarModeDetailed: 'Rozszerzony',
        simpleNavRead: 'Czytaj',
        simpleNavSearch: 'Szukaj',
        simpleNavSaved: 'Ulubione',
        simpleNavAssistant: 'Asystent',
        simpleNavView: 'Wygląd',
        simpleTextLangLabel: 'Język tekstu',
        simpleLang2Label: 'Drugi przekład',
        simpleUiLangLabel: 'Język menu',
        simpleQuickAccessLabel: 'Szybki dostęp',
        simpleQuickAccessHint: 'Podwójne stuknięcie na pasku',
        simpleQuickReadLabel: 'Czytaj — wybór ksiąg',
        simpleQuickSearchLabel: 'Szukaj — zakres wyszukiwania',
        simpleQuickViewLabel: 'Wygląd — czytanie dzielone',
        simpleQuickSavedLabel: 'Ulubione',
        quickParallelOn: 'Czytanie równoległe: włączone',
        quickParallelOff: 'Czytanie równoległe: wyłączone',
        assistantTitle: 'Asystent wyszukiwania AI',
        assistantPlaceholder: 'Asystent odpowiada tylko wersetami z Biblii. Zadaj pytanie lub opisz temat.',
        assistantSubmit: 'Szukaj',
        assistantLoading: 'Szukanie...',
        assistantCancel: 'Anuluj',
        assistantOfflineNotice: 'Brak połączenia z internetem: działanie asystenta AI jest ograniczone. Zwykłe wyszukiwanie działa offline.',
        assistantUnavailableNotice: 'Asystent AI jest chwilowo niedostępny w tym trybie (wymagany aktywny serwer i dostęp do usługi AI).',
        assistantErrorNotice: 'Nie udało się uzyskać odpowiedzi od asystenta. Spróbuj ponownie później.',
        assistantRateLimitNotice: 'Przekroczono limit zapytań. Spróbuj ponownie za chwilę.',
        assistantTooShortNotice: 'Wpisz co najmniej 2 znaki.',
        assistantNoResultsNotice: 'Nie znaleziono pasujących wersetów w bieżącym tłumaczeniu.',
        syncParallelText: 'Synchronizuj teksty',
        syncParallelTitle: 'Synchronizuj teksty do czytania równoległego',
        aboutBtnText: 'O programie',
        backLabel: 'Wstecz',
        closeLabel: 'Zamknij',
        navHint: 'Wybierz księgę, rozdział i werset',
        navTitle: 'Księgi Biblii',
        navSelectVerseLabel: 'Wybierz werset',
        navHighlightVerseLabel: 'Podświetl werset',
        otLabel: 'Stary Testament',
        ntLabel: 'Nowy Testament',
        bookmarkTitle: 'Zakładka',
        bookmarkQuestion: 'Dodać zakładkę?',
        bookmarkYes: 'Tak',
        bookmarkNo: 'Nie',
        bookmarkReset: 'Resetuj',
        readTodayText: 'Czytaj dzisiaj',
        recentHistoryText: 'Historia',
        historyTabLocal: 'To urządzenie',
        historyTabOthers: 'Inne urządzenia',
        historyTabToday: 'Dzisiaj',
        historyTabEarlier: 'Wcześniej',
        historyEmptyLocal: 'Brak historii na tym urządzeniu',
        historyEmptyOthers: 'Brak historii z innych urządzeń',
        historyEmptyOthersSignIn: 'Historia z innych urządzeń jest wyświetlana tylko przy włączonej synchronizacji urządzeń',
        historyEmptyOthersSyncOff: 'Historia z innych urządzeń jest wyświetlana tylko przy włączonej synchronizacji historii',
        historyEmptyToday: 'Brak fragmentów otwartych dzisiaj',
        historyEmptyEarlier: 'Brak wcześniejszej historii',
        bookmarksBtnText: 'Zakładki',
        bookmarksEmpty: 'Brak zakładek',
        notesBtnText: 'Notatki',
        notesEmpty: 'Brak notatek',
        noteActionLabel: 'Notatka',
        noteEditLabel: 'Edytuj',
        noteEditorPlaceholder: 'Napisz notatkę do tego wersetu...',
        noteSaveText: 'Zapisz',
        noteCancelText: 'Anuluj',
        noteDeleteText: 'Usuń',
        noteSavedNotice: 'Notatka zapisana!',
        noteDeletedNotice: 'Notatka usunięta!',
        noteDeleteConfirmText: 'Usunąć tę notatkę?',
        readingPlanText: 'Plan czytania',
        openPlanText: 'Otwórz plan',
        openPlanModalTitleText: 'Dostępne plany czytania',
        planSectionGeneral: 'Ogólne',
        planSectionMine: 'Moje plany',
        planSectionUploaded: 'Wczytane',
        planSectionEmptyMine: 'Brak własnych planów',
        planSectionEmptyUploaded: 'Brak wczytanych planów',
        createPlanText: 'Utwórz plan',
        planProgressText: 'Postęp',
        planProgressEmpty: 'Brak aktywnego planu',
        planProgressDayRead: 'Przeczytano',
        planProgressDayMissed: 'Pominięto',
        planProgressTodayTag: 'Dzisiaj',
        planCompanionLabel: 'Towarzyszenie',
        planCompanionHint: 'Otwieraj dzisiejszy fragment przy pierwszym uruchomieniu aplikacji w dniu',
        startPlanText: 'Rozpocznij plan',
        startPlanQuestion: 'Rozpocząć wybrany plan?',
        startPlanWarning: 'Ta czynność zresetuje już aktywne plany i rozpocznie wybrany plan od początku.',
        startPlanConfirm: 'Rozpocznij',
        resetPlanText: 'Zakończ plan',
        finishPlanQuestion: 'Zakończyć aktywny plan?',
        finishPlanConfirm: 'Zakończ',
        deletePlanText: 'Usuń plan',
        deletePlanQuestion: 'Usunąć ten plan?',
        deletePlanConfirm: 'Usuń',
        savePlanText: 'Zapisz',
        cancelPlanText: 'Anuluj',
        planShortNameLabel: 'Krótka nazwa',
        planShortNamePh: 'Np. NT 90',
        planFullNameLabel: 'Pełna nazwa planu',
        planFullNamePh: 'Np. Nowy Testament w 90 dni',
        planDaysInlineLabel: 'Wybierz liczbę dni',
        planAnnualBtn: 'Plan roczny',
        planStartDateBtn: 'Data rozpoczęcia',
        planNoDateBtn: 'Bez daty',
        planTrack1Label: 'Księgi do czytania',
        planTrack2Label: 'Księgi do czytania równoległego',
        planParallelLabel: 'Czytanie równoległe (wybrane księgi lub NT + Psalmy)',
        planAllBible: 'Cała Biblia',
        planPsalms: 'Psalmy',
        planClear: 'Wyczyść',
        planDayOf: 'Dzień {d}/{n}',
        planActiveTag: 'Aktywny',
        planTodayLabel: 'Dzisiaj:',
        planDaysWord: 'dni',
        planBooksWord: 'ks.',
        planParallelTag: 'równolegle',
        planHoverEstimate: 'Czytanie tego planu zajmuje około {m} min. dziennie. Będziesz czytać orientacyjnie {c} {w} dziennie.',
        planErrorNoBooks: 'Wybierz co najmniej jedną księgę.',
        planErrorNoBooks2: 'Wybierz księgi do czytania równoległego.',
        planErrorDays: 'Podaj liczbę dni od 1 do 1095.',
        planPopupHint: 'Dotknij, aby oznaczyć jako przeczytane i ukryć',
        planPopupNextHint: 'Dotknij, aby otworzyć drugą część',
        exportPlanTitle: 'Eksportuj plan',
        exportJsonBtn: 'Format aplikacji (JSON)',
        exportPdfBtn: 'Harmonogram PDF (.pdf)',
        exportGenerating: 'Tworzenie PDF...',
        exportErrorText: 'Nie udało się utworzyć pliku planu.',
        importSectionLabel: 'Wczytaj plan z pliku',
        importManualDivider: 'lub utwórz ręcznie',
        importJsonBtn: 'Wczytaj',
        importErrorFormat: 'Nie udało się rozpoznać formatu planu w pliku (.json).',
        pdfDayCol: 'Dzień',
        pdfPassageCol: 'Fragment',
        pdfYearLabel: 'Rok {y}',
        pdfMonthNumLabel: 'Miesiąc {m}',
        monthNames: ['Styczeń', 'Luty', 'Marzec', 'Kwiecień', 'Maj', 'Czerwiec', 'Lipiec', 'Sierpień', 'Wrzesień', 'Październik', 'Listopad', 'Grudzień'],
        presetPlans: {
            bible_365: { shortName: 'Biblia 365', fullName: 'Cała Biblia w 1 rok (365 dni)' },
            nt_ps_90: { shortName: 'NT + Ps 90', fullName: 'Nowy Testament i Psalmy (90 dni)' },
            nt_90: { shortName: 'NT 90', fullName: 'Nowy Testament w 90 dni' },
            ps_30: { shortName: 'Psalmy 30', fullName: 'Psalmy w 30 dni' },
            ot_nt_365: { shortName: 'ST + NT 365', fullName: 'Stary i Nowy Testament równolegle (365 dni)' },
            chrono_365: { shortName: 'Chronologia 365', fullName: 'Cała Biblia w porządku chronologicznym (365 dni)' }
        }
    }
};

function normalizeLang(lang) {
    if (lang === 'rus') return 'ru';
    if (LANG_CONFIG[lang]) return lang;
    return 'ukr';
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
    { ukr: "Йона", ru: "Иона", en: "Jonah", es: "Jonás", pl: "Jonasz" },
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

function getTranslatedBookName(name, toLang) {
    const clean = (name || '').trim();
    const entry = BOOKS.find(b =>
        Object.values(b).some(val => val.toLowerCase() === clean.toLowerCase()) ||
        (clean === "1 до Тімофія" && b.en === "1 Timothy") ||
        (clean === "2 до Тімофія" && b.en === "2 Timothy")
    );
    return (entry && entry[toLang]) ? entry[toLang] : name;
}

function parseRefString(refStr) {
    const clean = (refStr || '').trim();
    const match = clean.match(/^(.+?)\s+(\d+)(?::(\d+)(?:-(\d+))?)?$/);
    if (!match) {
        return { fullRef: clean, bookName: '', chapterNum: '1', vStart: null, vEnd: null };
    }
    const vStart = match[3] ? parseInt(match[3], 10) : null;
    const vEnd = match[4] ? parseInt(match[4], 10) : vStart;
    return {
        fullRef: clean,
        bookName: match[1],
        chapterNum: match[2],
        vStart,
        vEnd
    };
}

// 2. СТАН ДОДАТКА ТА ЗБЕРЕЖЕННЯ ПОЗИЦІЇ
const urlParams = new URLSearchParams(window.location.search);
const hasUrlRef = urlParams.has('ref') && urlParams.get('ref').trim() !== '';
const rawUrlRef = hasUrlRef ? decodeURIComponent(urlParams.get('ref')).replace(/\+/g, ' ').trim() : '';

let parallelMode = localStorage.getItem('parallelMode') === '1';
let syncParallel = localStorage.getItem('syncParallel') !== '0';
let activeParallelPane = (parallelMode && !syncParallel && localStorage.getItem('activeParallelPane') === 'pane2')
    ? 'pane2'
    : 'pane1';
const urlTargetsPane2 = Boolean(hasUrlRef && activeParallelPane === 'pane2');
const urlTargetsPane1 = Boolean(hasUrlRef && !urlTargetsPane2);
if (urlTargetsPane1) {
    try { localStorage.removeItem('navMenuRef1'); } catch (e) {}
}
if (urlTargetsPane2) {
    try { localStorage.removeItem('navMenuRef2'); } catch (e) {}
}

let currentLang = normalizeLang(
    (urlTargetsPane1 && urlParams.get('lang')) ||
    localStorage.getItem('lastBibleLang') ||
    localStorage.getItem('selectedLang') ||
    'ukr'
);
window.currentUILang = normalizeLang(localStorage.getItem('uiLang') || 'ukr');

let parallelLang = normalizeLang(
    (urlTargetsPane2 && urlParams.get('lang')) ||
    localStorage.getItem('parallelLang') ||
    (currentLang === 'ukr' ? 'en' : 'ukr')
);

const hadSavedBibleRefAtStart = Boolean(localStorage.getItem('lastBibleRef'));
let fullRef = (urlTargetsPane1 ? rawUrlRef : '') || localStorage.getItem('lastBibleRef') || LANG_CONFIG[currentLang].firstChapterRef;
let parsedMain = parseRefString(fullRef);
if (!parsedMain.bookName) {
    fullRef = LANG_CONFIG[currentLang].firstChapterRef;
    parsedMain = parseRefString(fullRef);
}

// Переконуємося, що книга відповідає мові перекладу
const alignedBook1 = getTranslatedBookName(parsedMain.bookName, currentLang);
if (alignedBook1 && alignedBook1 !== parsedMain.bookName) {
    const vPart = parsedMain.vStart !== null
        ? `:${parsedMain.vStart}${parsedMain.vEnd !== parsedMain.vStart ? '-' + parsedMain.vEnd : ''}`
        : '';
    fullRef = `${alignedBook1} ${parsedMain.chapterNum}${vPart}`;
    parsedMain = parseRefString(fullRef);
}

let bookName = parsedMain.bookName;
let chapterNum = parsedMain.chapterNum;
let vStart = parsedMain.vStart;
let vEnd = parsedMain.vEnd;

if (urlTargetsPane1) {
    localStorage.setItem('lastBibleRef', fullRef);
    localStorage.setItem('lastBibleLang', currentLang);
    localStorage.setItem('lastBibleScroll', '0');
    if (window.AppStateStore) window.AppStateStore.persistNow();
} else if (hadSavedBibleRefAtStart) {
    if (localStorage.getItem('lastBibleRef') !== fullRef) {
        localStorage.setItem('lastBibleRef', fullRef);
    }
    if (localStorage.getItem('lastBibleLang') !== currentLang) {
        localStorage.setItem('lastBibleLang', currentLang);
    }
}

let parallelRef = (urlTargetsPane2 ? rawUrlRef : '') || localStorage.getItem('parallelRef') || '';
if (!parallelRef || !parseRefString(parallelRef).bookName) {
    parallelRef = `${getTranslatedBookName(bookName, parallelLang)} ${chapterNum}`;
} else {
    const p2Parsed = parseRefString(parallelRef);
    const p2Aligned = getTranslatedBookName(p2Parsed.bookName, parallelLang);
    if (p2Aligned && p2Aligned !== p2Parsed.bookName) {
        const p2VPart = p2Parsed.vStart !== null
            ? `:${p2Parsed.vStart}${p2Parsed.vEnd !== p2Parsed.vStart ? '-' + p2Parsed.vEnd : ''}`
            : '';
        parallelRef = `${p2Aligned} ${p2Parsed.chapterNum}${p2VPart}`;
        if (!urlTargetsPane2) {
            localStorage.setItem('parallelRef', parallelRef);
        }
    }
}
if (urlTargetsPane2) {
    localStorage.setItem('parallelRef', parallelRef);
    localStorage.setItem('parallelLang', parallelLang);
    localStorage.setItem('activeParallelPane', 'pane2');
    if (window.AppStateStore) window.AppStateStore.persistNow();
}

const bibleDataCache = {};
const bibleIndexCache = {};
const bibleLoadPromises = {};

// 3. ЕЛЕМЕНТИ DOM
const readerLayoutEl = document.getElementById('reader-layout');
const refHeaderEl = document.getElementById('refHeader');
const menuBtn = document.getElementById('menuBtn');
const appMenu = document.getElementById('appMenu');
const readTodayBtn = document.getElementById('readTodayBtn');
const recentHistoryBtn = document.getElementById('recentHistoryBtn');
const bookmarksMenuBtn = document.getElementById('bookmarksMenuBtn');
const notesMenuBtn = document.getElementById('notesMenuBtn');
const fontSizeItem = document.getElementById('fontSizeItem');
const fontSizeRange = document.getElementById('fontSizeRange');
const fontSizeVal = document.getElementById('fontSizeVal');
const readingPlanBtn = document.getElementById('readingPlanBtn');
const readingPlanSublist = document.getElementById('readingPlanSublist');
const openPlanBtn = document.getElementById('openPlanBtn');
const createPlanBtn = document.getElementById('createPlanBtn');
const planProgressBtn = document.getElementById('planProgressBtn');
const uiLangBtn = document.getElementById('uiLangBtn');
const uiLangList = document.getElementById('uiLangList');
const nightModeBtn = document.getElementById('nightModeBtn');
const nightModeSublist = document.getElementById('nightModeSublist');
const toolbarModeBtn = document.getElementById('toolbarModeBtn');
const toolbarModeSublist = document.getElementById('toolbarModeSublist');
const syncParallelLabel = document.getElementById('syncParallelLabel');
const syncParallelText = document.getElementById('syncParallelText');
const syncParallelCheckbox = document.getElementById('syncParallelCheckbox');
const aboutBtn = document.getElementById('aboutBtn');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const searchBackBtn = document.getElementById('searchBackBtn');
const bookmarkBtn = document.getElementById('bookmarkBtn');
const langBtn = document.getElementById('langBtn');
const langMenu = document.getElementById('langMenu');
const parallelBtn = document.getElementById('parallelBtn');
const lang2Btn = document.getElementById('lang2Btn');
const lang2Menu = document.getElementById('lang2Menu');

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

const readerAssistantModal = document.getElementById('readerAssistantModal');
const readerAssistantTitle = document.getElementById('readerAssistantTitle');
const readerAssistantCloseBtn = document.getElementById('readerAssistantCloseBtn');
const readerAssistantForm = document.getElementById('readerAssistantForm');
const readerAssistantNotice = document.getElementById('readerAssistantNotice');
const readerAssistantInput = document.getElementById('readerAssistantInput');
const readerAssistantCancelBtn = document.getElementById('readerAssistantCancelBtn');
const readerAssistantSubmitBtn = document.getElementById('readerAssistantSubmitBtn');

const todayReadingPopup = document.getElementById('todayReadingPopup');
const todayReadingMeta = document.getElementById('todayReadingMeta');
const todayReadingText = document.getElementById('todayReadingText');

const bookmarkModal = document.getElementById('bookmarkModal');
const bookmarkModalQuestion = document.getElementById('bookmarkModalQuestion');
const bookmarkModalRef = document.getElementById('bookmarkModalRef');
const bookmarkYesBtn = document.getElementById('bookmarkYesBtn');
const bookmarkNoBtn = document.getElementById('bookmarkNoBtn');

const recentHistoryModal = document.getElementById('recentHistoryModal');
const recentHistoryModalTitle = document.getElementById('recentHistoryModalTitle');
const recentHistoryModalBody = document.getElementById('recentHistoryModalBody');
const recentHistoryCloseBtn = document.getElementById('recentHistoryCloseBtn');
const historyTabLocalBtn = document.getElementById('historyTabLocalBtn');
const historyTabOthersBtn = document.getElementById('historyTabOthersBtn');

const bookmarksModal = document.getElementById('bookmarksModal');
const bookmarksModalTitle = document.getElementById('bookmarksModalTitle');
const bookmarksModalBody = document.getElementById('bookmarksModalBody');
const bookmarksCloseBtn = document.getElementById('bookmarksCloseBtn');

const notesModal = document.getElementById('notesModal');
const notesModalTitle = document.getElementById('notesModalTitle');
const notesModalBody = document.getElementById('notesModalBody');
const notesCloseBtn = document.getElementById('notesCloseBtn');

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
const noteEditorDeleteBtn = document.getElementById('noteEditorDeleteBtn');
const noteEditorEditBtn = document.getElementById('noteEditorEditBtn');
const noteEditorCopyBtn = document.getElementById('noteEditorCopyBtn');
const noteEditorCancelBtn = document.getElementById('noteEditorCancelBtn');
const noteEditorSaveBtn = document.getElementById('noteEditorSaveBtn');

const RECENT_VIEWS_KEY = 'recentBibleViews';
const DEVICE_ID_KEY = 'bsDeviceId';
const MAX_HISTORY_TODAY = 50;
const MAX_HISTORY_EARLIER = 100;
const MAX_HISTORY_OTHERS = 150;
let historyTodayList = [];
let historyEarlierList = [];
let historyOthersList = [];
let activeHistoryTab = 'local';

function getOrCreateReaderDeviceId() {
    if (window.BibleCloudSync && typeof window.BibleCloudSync.getDeviceId === 'function') {
        return window.BibleCloudSync.getDeviceId();
    }
    try {
        let id = (localStorage.getItem(DEVICE_ID_KEY) || '').trim().replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 40);
        if (id) return id;
        const rand = (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function')
            ? crypto.randomUUID().replace(/-/g, '').slice(0, 12)
            : (Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4));
        id = ('d_' + rand).slice(0, 40);
        localStorage.setItem(DEVICE_ID_KEY, id);
        return id;
    } catch (e) {
        return 'd_local';
    }
}

const BOOKMARKS_KEY = 'bibleBookmarks';
const MAX_BOOKMARKS = 20;
let bookmarksList = [];

const NOTES_KEY = 'bibleNotes';
const MAX_NOTES = 200;
const MAX_NOTE_TEXT_LEN = 2000;
let notesList = [];
let notesByKeyMap = {};
let activeNoteEditor = null;

const openPlanModal = document.getElementById('openPlanModal');
const openPlanModalTitle = document.getElementById('openPlanModalTitle');
const openPlanCloseBtn = document.getElementById('openPlanCloseBtn');
const openPlanPreviewBox = document.getElementById('openPlanPreviewBox');
const openPlanModalBody = document.getElementById('openPlanModalBody');
const startPlanBtn = document.getElementById('startPlanBtn');
const resetPlanBtn = document.getElementById('resetPlanBtn');

const createPlanModal = document.getElementById('createPlanModal');
const createPlanModalTitle = document.getElementById('createPlanModalTitle');
const createPlanCloseBtn = document.getElementById('createPlanCloseBtn');
const planShortNameLabel = document.getElementById('planShortNameLabel');
const planShortNameInput = document.getElementById('planShortNameInput');
const planAnnualBtn = document.getElementById('planAnnualBtn');
const planStartDateBtn = document.getElementById('planStartDateBtn');
const planStartDateInput = document.getElementById('planStartDateInput');
const planNoDateBtn = document.getElementById('planNoDateBtn');
const planDaysInlineLabel = document.getElementById('planDaysInlineLabel');
const planDaysInput = document.getElementById('planDaysInput');
const planFullNameLabel = document.getElementById('planFullNameLabel');
const planFullNameInput = document.getElementById('planFullNameInput');
const planTrack1Label = document.getElementById('planTrack1Label');
const planTrack1Presets = document.getElementById('planTrack1Presets');
const planTrack1Books = document.getElementById('planTrack1Books');
const planParallelCheckbox = document.getElementById('planParallelCheckbox');
const planParallelLabelText = document.getElementById('planParallelLabelText');
const planTrack2Section = document.getElementById('planTrack2Section');
const planTrack2Label = document.getElementById('planTrack2Label');
const planTrack2Presets = document.getElementById('planTrack2Presets');
const planTrack2Books = document.getElementById('planTrack2Books');
const createPlanError = document.getElementById('createPlanError');
const savePlanBtn = document.getElementById('savePlanBtn');
const cancelCreatePlanBtn = document.getElementById('cancelCreatePlanBtn');
const planImportSectionLabel = document.getElementById('planImportSectionLabel');
const importPlanJsonBtn = document.getElementById('importPlanJsonBtn');
const importPlanJsonLabel = document.getElementById('importPlanJsonLabel');
const importPlanJsonInput = document.getElementById('importPlanJsonInput');
const planManualDivider = document.getElementById('planManualDivider');

const exportPlanModal = document.getElementById('exportPlanModal');
const exportPlanModalTitle = document.getElementById('exportPlanModalTitle');
const closeExportPlanBtn = document.getElementById('closeExportPlanBtn');
const exportPlanModalName = document.getElementById('exportPlanModalName');
const exportPlanJsonBtn = document.getElementById('exportPlanJsonBtn');
const exportPlanPdfBtn = document.getElementById('exportPlanPdfBtn');
const exportPlanError = document.getElementById('exportPlanError');

const deletePlanModal = document.getElementById('deletePlanModal');
const deletePlanModalQuestion = document.getElementById('deletePlanModalQuestion');
const deletePlanModalName = document.getElementById('deletePlanModalName');
const confirmDeletePlanBtn = document.getElementById('confirmDeletePlanBtn');
const cancelDeletePlanBtn = document.getElementById('cancelDeletePlanBtn');

const finishPlanModal = document.getElementById('finishPlanModal');
const finishPlanModalQuestion = document.getElementById('finishPlanModalQuestion');
const finishPlanModalName = document.getElementById('finishPlanModalName');
const confirmFinishPlanBtn = document.getElementById('confirmFinishPlanBtn');
const cancelFinishPlanBtn = document.getElementById('cancelFinishPlanBtn');

const startPlanModal = document.getElementById('startPlanModal');
const startPlanModalQuestion = document.getElementById('startPlanModalQuestion');
const startPlanModalName = document.getElementById('startPlanModalName');
const startPlanModalWarning = document.getElementById('startPlanModalWarning');
const confirmStartPlanBtn = document.getElementById('confirmStartPlanBtn');
const cancelStartPlanBtn = document.getElementById('cancelStartPlanBtn');

const planProgressModal = document.getElementById('planProgressModal');
const planProgressModalTitle = document.getElementById('planProgressModalTitle');
const planProgressCloseBtn = document.getElementById('planProgressCloseBtn');
const planProgressSummary = document.getElementById('planProgressSummary');
const planProgressModalBody = document.getElementById('planProgressModalBody');

const navModal = document.getElementById('bibleNavModal');
const navBackBtn = document.getElementById('navBackBtn');
const navCloseBtn = document.getElementById('navCloseBtn');
const navModalTitle = document.getElementById('navModalTitle');
const navModalBody = document.getElementById('navModalBody');
const navSelectVerseCheck = document.getElementById('navSelectVerseCheck');
const navSelectVerseLabelEl = document.getElementById('navSelectVerseLabel');
const navHighlightVerseCheck = document.getElementById('navHighlightVerseCheck');
const navHighlightVerseLabelEl = document.getElementById('navHighlightVerseLabel');

function isNavSelectVerseEnabled() {
    return localStorage.getItem('navSelectVerse') !== '0';
}

function isNavHighlightVerseEnabled() {
    return isNavSelectVerseEnabled() && localStorage.getItem('navHighlightVerse') !== '0';
}

function shouldHighlightVerseForPane(pane) {
    if (isNavHighlightVerseEnabled()) return true;
    try {
        if (pane === 'pane2' && !syncParallel) {
            return localStorage.getItem('navMenuRef2') !== parallelRef;
        }
        return localStorage.getItem('navMenuRef1') !== fullRef;
    } catch (e) {
        return true;
    }
}

function syncNavModalOptions() {
    const uiCfg = LANG_CONFIG[window.currentUILang];
    const selectEnabled = isNavSelectVerseEnabled();
    if (navSelectVerseCheck) navSelectVerseCheck.checked = selectEnabled;
    if (navHighlightVerseCheck) {
        navHighlightVerseCheck.checked = selectEnabled && isNavHighlightVerseEnabled();
        navHighlightVerseCheck.disabled = !selectEnabled;
        const optLabel = navHighlightVerseCheck.closest('.nav-modal-option');
        if (optLabel) optLabel.classList.toggle('disabled', !selectEnabled);
    }
    if (uiCfg) {
        if (navSelectVerseLabelEl && uiCfg.navSelectVerseLabel) navSelectVerseLabelEl.innerText = uiCfg.navSelectVerseLabel;
        if (navHighlightVerseLabelEl && uiCfg.navHighlightVerseLabel) navHighlightVerseLabelEl.innerText = uiCfg.navHighlightVerseLabel;
    }
}

let bookmarkRef = localStorage.getItem('bibleBookmarkRef') || '';
let bookmarkLang = localStorage.getItem('bibleBookmarkLang') ? normalizeLang(localStorage.getItem('bibleBookmarkLang')) : currentLang;
let pendingBookmarkRef = '';
let pendingBookmarkLang = currentLang;

// 4. КЕШУВАННЯ ТА ІНДЕКСАЦІЯ ПЕРЕКЛАДІВ
function ensureBibleData(langCode) {
    const lang = normalizeLang(langCode);
    if (bibleDataCache[lang]) {
        return Promise.resolve(bibleDataCache[lang]);
    }
    if (bibleLoadPromises[lang]) {
        return bibleLoadPromises[lang];
    }
    const cfg = LANG_CONFIG[lang];
    bibleLoadPromises[lang] = fetch(cfg.file)
        .then(r => {
            if (r.status === 404 || r.headers.get('content-length') === '0') return {};
            if (!r.ok) throw new Error(`HTTP ${r.status}`);
            return r.json().catch(() => ({}));
        })
        .then(parsed => {
            const safeData = (parsed && typeof parsed === 'object') ? parsed : {};
            bibleDataCache[lang] = safeData;
            delete bibleLoadPromises[lang];
            return safeData;
        })
        .catch(err => {
            delete bibleLoadPromises[lang];
            throw err;
        });
    return bibleLoadPromises[lang];
}

function getBibleIndexFor(langCode, data) {
    const lang = normalizeLang(langCode);
    if (bibleIndexCache[lang]) return bibleIndexCache[lang];
    const index = new Map();
    if (!data) return index;

    const keys = Object.keys(data);
    for (let i = 0; i < keys.length; i++) {
        const key = keys[i];
        const colonIdx = key.lastIndexOf(':');
        if (colonIdx === -1) continue;
        const spaceIdx = key.lastIndexOf(' ', colonIdx);
        if (spaceIdx === -1) continue;

        const bName = key.slice(0, spaceIdx);
        const chap = parseInt(key.slice(spaceIdx + 1, colonIdx), 10);
        const verse = parseInt(key.slice(colonIdx + 1), 10);
        if (isNaN(chap) || isNaN(verse)) continue;

        let chapMap = index.get(bName);
        if (!chapMap) {
            chapMap = new Map();
            index.set(bName, chapMap);
        }
        let verses = chapMap.get(chap);
        if (!verses) {
            verses = [];
            chapMap.set(chap, verses);
        }
        verses.push(verse);
    }

    for (const chapMap of index.values()) {
        for (const verses of chapMap.values()) {
            verses.sort((a, b) => a - b);
        }
    }

    bibleIndexCache[lang] = index;
    return index;
}

// 5. РОЗМІР ШРИФТУ
function applyReaderFontSize(size) {
    const clamped = Math.min(40, Math.max(14, parseInt(size, 10) || 22));
    document.documentElement.style.setProperty('--verse-font-size', clamped + 'px');
    [fontSizeRange, simpleFontSizeRange].forEach(rangeEl => {
        if (!rangeEl) return;
        const min = parseFloat(rangeEl.min) || 14;
        const max = parseFloat(rangeEl.max) || 40;
        const pct = Math.min(100, Math.max(0, ((clamped - min) / (max - min)) * 100));
        rangeEl.value = String(clamped);
        rangeEl.style.setProperty('--range-pct', pct + '%');
    });
    if (fontSizeVal) fontSizeVal.textContent = String(clamped);
    if (simpleFontSizeVal) simpleFontSizeVal.textContent = String(clamped);
}

if (fontSizeRange) {
    const defaultSize = window.innerWidth <= 768 ? '19' : '22';
    const savedSize = localStorage.getItem('readerFontSize') || defaultSize;
    applyReaderFontSize(savedSize);
    fontSizeRange.oninput = () => {
        applyReaderFontSize(fontSizeRange.value);
        localStorage.setItem('readerFontSize', fontSizeRange.value);
        if (window.AppStateStore) window.AppStateStore.schedulePersist(150);
    };
    fontSizeRange.onchange = () => {
        localStorage.setItem('readerFontSize', fontSizeRange.value);
        if (window.AppStateStore) window.AppStateStore.persistNow();
    };
}

// 6. ЛОКАЛІЗАЦІЯ ІНТЕРФЕЙСУ
function renderParallelLabelText(el, str) {
    if (!el) return;
    el.textContent = '';
    const match = String(str || '').match(/^(.*?)(\([^)]+\))(.*)$/);
    if (!match) {
        el.textContent = str || '';
        return;
    }
    if (match[1]) el.appendChild(document.createTextNode(match[1]));
    const em = document.createElement('em');
    em.textContent = match[2];
    el.appendChild(em);
    if (match[3]) el.appendChild(document.createTextNode(match[3]));
}

function applyReaderUILanguage(uiCode) {
    const normalizedUI = normalizeLang(uiCode);
    window.currentUILang = normalizedUI;
    const uiCfg = LANG_CONFIG[normalizedUI] || LANG_CONFIG.ukr;

    document.documentElement.lang = uiCfg.htmlLang;
    document.title = uiCfg.readerTitle;

    if (menuBtn) menuBtn.title = uiCfg.menuTitle;
    if (prevBtn) { prevBtn.title = uiCfg.prevTitle; prevBtn.setAttribute('aria-label', uiCfg.prevTitle); }
    if (nextBtn) { nextBtn.title = uiCfg.nextTitle; nextBtn.setAttribute('aria-label', uiCfg.nextTitle); }
    if (searchBackBtn) { searchBackBtn.title = uiCfg.searchTitle; searchBackBtn.setAttribute('aria-label', uiCfg.searchTitle); }
    if (langBtn) langBtn.title = uiCfg.bibleLangTitle;
    if (lang2Btn) lang2Btn.title = uiCfg.bibleLangTitle;
    if (parallelBtn) {
        parallelBtn.title = uiCfg.parallelTitle;
        parallelBtn.setAttribute('aria-label', uiCfg.parallelTitle);
    }
    if (refHeaderEl) refHeaderEl.title = uiCfg.navHint;
    if (fontSizeItem) fontSizeItem.title = uiCfg.fontSizeLabel;
    if (uiLangBtn) {
        uiLangBtn.innerText = uiCfg.uiLangBtnText;
        uiLangBtn.title = uiCfg.uiLangTitle;
    }
    if (uiLangList) {
        uiLangList.querySelectorAll('.app-menu-subbtn').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.uilang === normalizedUI);
        });
    }
    if (nightModeBtn) {
        nightModeBtn.innerText = uiCfg.nightModeBtnText;
        nightModeBtn.title = uiCfg.nightModeTitle;
    }
    if (nightModeSublist) {
        const modeLabels = {
            dark: uiCfg.nightModeDark,
            paper: uiCfg.nightModePaper,
            light: uiCfg.nightModeLight,
            auto: uiCfg.nightModeAuto,
            system: uiCfg.nightModeSystem
        };
        const activeNightMode = window.BibleTheme ? window.BibleTheme.getMode() : (localStorage.getItem('nightMode') || 'light');
        nightModeSublist.querySelectorAll('.app-menu-subbtn').forEach(btn => {
            const m = btn.dataset.nightmode;
            if (modeLabels[m]) btn.innerText = modeLabels[m];
            btn.classList.toggle('active', m === activeNightMode);
        });
    }
    if (toolbarModeBtn) {
        toolbarModeBtn.innerText = uiCfg.toolbarModeBtnText;
        toolbarModeBtn.title = uiCfg.toolbarModeTitle;
    }
    if (toolbarModeSublist) {
        const modeLabels = {
            simple: uiCfg.toolbarModeSimple,
            detailed: uiCfg.toolbarModeDetailed
        };
        const activeToolbarMode = getToolbarMode();
        toolbarModeSublist.querySelectorAll('.app-menu-subbtn').forEach(btn => {
            const m = btn.dataset.toolbarmode;
            if (modeLabels[m]) btn.innerText = modeLabels[m];
            btn.classList.toggle('active', m === activeToolbarMode);
        });
    }
    if (simpleBottomNav) simpleBottomNav.setAttribute('aria-label', uiCfg.simpleNavAriaLabel);
    if (simpleNavReadLabel) simpleNavReadLabel.innerText = uiCfg.simpleNavRead;
    if (simpleNavSearchLabel) simpleNavSearchLabel.innerText = uiCfg.simpleNavSearch;
    if (simpleNavSavedLabel) simpleNavSavedLabel.innerText = uiCfg.simpleNavSaved;
    if (simpleNavAssistantLabel) simpleNavAssistantLabel.innerText = uiCfg.simpleNavAssistant;
    if (simpleNavViewLabel) simpleNavViewLabel.innerText = uiCfg.simpleNavView;
    if (typeof syncVerseSelectionUI === 'function') syncVerseSelectionUI();
    if (simpleFavoritesTitle) simpleFavoritesTitle.innerText = uiCfg.simpleNavSaved;
    if (simpleFavoritesCloseBtn) {
        simpleFavoritesCloseBtn.title = uiCfg.closeLabel;
        simpleFavoritesCloseBtn.setAttribute('aria-label', uiCfg.closeLabel);
    }
    if (simpleReadTodayLabel) simpleReadTodayLabel.innerText = uiCfg.readTodayText;
    if (simpleBookmarksLabel) simpleBookmarksLabel.innerText = uiCfg.bookmarksBtnText;
    if (simpleNotesLabel) simpleNotesLabel.innerText = uiCfg.notesBtnText;
    if (simpleHistoryLabel) simpleHistoryLabel.innerText = uiCfg.recentHistoryText;
    if (simplePlanGroupLabel) simplePlanGroupLabel.innerText = uiCfg.readingPlanText;
    if (simplePlanProgressBtn) simplePlanProgressBtn.innerText = uiCfg.planProgressText;
    if (simpleOpenPlanBtn) simpleOpenPlanBtn.innerText = uiCfg.openPlanText;
    if (simpleCreatePlanBtn) simpleCreatePlanBtn.innerText = uiCfg.createPlanText;
    if (simpleAppearanceTitle) simpleAppearanceTitle.innerText = uiCfg.simpleNavView;
    if (simpleAppearanceCloseBtn) {
        simpleAppearanceCloseBtn.title = uiCfg.closeLabel;
        simpleAppearanceCloseBtn.setAttribute('aria-label', uiCfg.closeLabel);
    }
    if (simpleParallelLabel) simpleParallelLabel.innerText = uiCfg.parallelTitle;
    if (simpleSyncParallelLabel) simpleSyncParallelLabel.innerText = uiCfg.syncParallelText;
    if (simpleLang2Label) simpleLang2Label.innerText = uiCfg.simpleLang2Label;
    if (simpleTextLangLabel) simpleTextLangLabel.innerText = uiCfg.simpleTextLangLabel;
    syncNavModalOptions();
    if (simpleFontLabel) simpleFontLabel.innerText = uiCfg.fontSizeLabel;
    if (simpleThemeLabel) simpleThemeLabel.innerText = uiCfg.nightModeBtnText;
    if (simpleThemeRow) {
        const modeLabels = {
            dark: uiCfg.nightModeDark,
            paper: uiCfg.nightModePaper,
            light: uiCfg.nightModeLight,
            auto: uiCfg.nightModeAuto,
            system: uiCfg.nightModeSystem
        };
        const activeNightMode = window.BibleTheme ? window.BibleTheme.getMode() : (localStorage.getItem('nightMode') || 'light');
        simpleThemeRow.querySelectorAll('.simple-seg-btn').forEach(btn => {
            const m = btn.dataset.nightmode;
            if (modeLabels[m]) btn.innerText = modeLabels[m];
            btn.classList.toggle('active', m === activeNightMode);
        });
    }
    if (simpleUiLangLabel) simpleUiLangLabel.innerText = uiCfg.simpleUiLangLabel;
    if (simpleUiLangRow) {
        simpleUiLangRow.querySelectorAll('.simple-seg-btn').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.uilang === normalizedUI);
        });
    }
    if (simpleToolbarModeLabel) simpleToolbarModeLabel.innerText = uiCfg.toolbarModeBtnText;
    if (simpleToolbarModeRow) {
        const modeLabels = {
            simple: uiCfg.toolbarModeSimple,
            detailed: uiCfg.toolbarModeDetailed
        };
        const activeToolbarMode = getToolbarMode();
        simpleToolbarModeRow.querySelectorAll('.simple-seg-btn').forEach(btn => {
            const m = btn.dataset.toolbarmode;
            if (modeLabels[m]) btn.innerText = modeLabels[m];
            btn.classList.toggle('active', m === activeToolbarMode);
        });
    }
    if (typeof syncSimpleQuickAccessUI === 'function') syncSimpleQuickAccessUI();
    if (simpleAboutLabel) simpleAboutLabel.innerText = uiCfg.aboutBtnText;
    if (readerAssistantTitle) readerAssistantTitle.innerText = uiCfg.assistantTitle;
    if (readerAssistantCloseBtn) {
        readerAssistantCloseBtn.title = uiCfg.closeLabel;
        readerAssistantCloseBtn.setAttribute('aria-label', uiCfg.closeLabel);
    }
    if (readerAssistantInput) readerAssistantInput.placeholder = uiCfg.assistantPlaceholder;
    if (readerAssistantCancelBtn) readerAssistantCancelBtn.innerText = uiCfg.assistantCancel;
    if (readerAssistantSubmitBtn) {
        readerAssistantSubmitBtn.innerText = readerAssistantBusy ? uiCfg.assistantLoading : uiCfg.assistantSubmit;
    }
    syncReaderAssistantConnectivityUI();
    if (syncParallelText) syncParallelText.innerText = uiCfg.syncParallelText;
    if (syncParallelLabel) syncParallelLabel.title = uiCfg.syncParallelTitle;
    if (readTodayBtn) readTodayBtn.innerText = uiCfg.readTodayText;
    if (recentHistoryBtn) recentHistoryBtn.innerText = uiCfg.recentHistoryText;
    if (recentHistoryModalTitle) recentHistoryModalTitle.innerText = uiCfg.recentHistoryText;
    if (recentHistoryCloseBtn) {
        recentHistoryCloseBtn.title = uiCfg.closeLabel;
        recentHistoryCloseBtn.setAttribute('aria-label', uiCfg.closeLabel);
    }
    syncHistoryTabsUI();
    if (isRecentHistoryModalOpen()) renderRecentHistoryModal();
    if (bookmarksMenuBtn) bookmarksMenuBtn.innerText = uiCfg.bookmarksBtnText;
    if (bookmarksModalTitle) bookmarksModalTitle.innerText = uiCfg.bookmarksBtnText;
    if (bookmarksCloseBtn) {
        bookmarksCloseBtn.title = uiCfg.closeLabel;
        bookmarksCloseBtn.setAttribute('aria-label', uiCfg.closeLabel);
    }
    if (isBookmarksModalOpen()) renderBookmarksModal();
    if (notesMenuBtn) notesMenuBtn.innerText = uiCfg.notesBtnText;
    if (notesModalTitle) notesModalTitle.innerText = uiCfg.notesBtnText;
    if (notesCloseBtn) {
        notesCloseBtn.title = uiCfg.closeLabel;
        notesCloseBtn.setAttribute('aria-label', uiCfg.closeLabel);
    }
    if (noteEditorCloseBtn) {
        noteEditorCloseBtn.title = uiCfg.closeLabel;
        noteEditorCloseBtn.setAttribute('aria-label', uiCfg.closeLabel);
    }
    if (noteEditorInput) noteEditorInput.placeholder = uiCfg.noteEditorPlaceholder;
    if (noteEditorEditBtn) noteEditorEditBtn.innerText = uiCfg.noteEditLabel;
    if (noteEditorCopyBtn) noteEditorCopyBtn.innerText = uiCfg.verseActionCopy || 'Копіювати';
    if (noteEditorCancelBtn) noteEditorCancelBtn.innerText = uiCfg.noteCancelText;
    if (noteEditorSaveBtn) noteEditorSaveBtn.innerText = uiCfg.noteSaveText;
    if (noteEditorDeleteBtn) noteEditorDeleteBtn.innerText = uiCfg.noteDeleteText;
    if (noteEditorDeleteConfirmText) noteEditorDeleteConfirmText.innerText = uiCfg.noteDeleteConfirmText;
    if (noteEditorDeleteCancelBtn) noteEditorDeleteCancelBtn.innerText = uiCfg.noteCancelText;
    if (noteEditorDeleteConfirmBtn) noteEditorDeleteConfirmBtn.innerText = uiCfg.noteDeleteText;
    if (isNotesModalOpen()) renderNotesModal();
    if (readingPlanBtn) readingPlanBtn.innerText = uiCfg.readingPlanText;
    if (openPlanBtn) openPlanBtn.innerText = uiCfg.openPlanText;
    if (createPlanBtn) createPlanBtn.innerText = uiCfg.createPlanText;
    if (planProgressBtn) planProgressBtn.innerText = uiCfg.planProgressText;
    if (planProgressModalTitle) planProgressModalTitle.innerText = uiCfg.planProgressText;
    if (planProgressCloseBtn) { planProgressCloseBtn.title = uiCfg.closeLabel; planProgressCloseBtn.setAttribute('aria-label', uiCfg.closeLabel); }
    if (openPlanModalTitle) openPlanModalTitle.innerText = uiCfg.openPlanModalTitleText;
    if (openPlanCloseBtn) { openPlanCloseBtn.title = uiCfg.closeLabel; openPlanCloseBtn.setAttribute('aria-label', uiCfg.closeLabel); }
    if (startPlanBtn) startPlanBtn.innerText = uiCfg.startPlanText;
    if (resetPlanBtn) resetPlanBtn.innerText = uiCfg.resetPlanText;
    if (createPlanModalTitle) createPlanModalTitle.innerText = uiCfg.createPlanText;
    if (createPlanCloseBtn) { createPlanCloseBtn.title = uiCfg.closeLabel; createPlanCloseBtn.setAttribute('aria-label', uiCfg.closeLabel); }
    if (planImportSectionLabel) planImportSectionLabel.innerText = uiCfg.importSectionLabel;
    if (importPlanJsonLabel) importPlanJsonLabel.innerText = uiCfg.importJsonBtn;
    if (planManualDivider) planManualDivider.innerText = uiCfg.importManualDivider;
    if (planShortNameLabel) planShortNameLabel.innerText = uiCfg.planShortNameLabel;
    if (planShortNameInput) planShortNameInput.placeholder = uiCfg.planShortNamePh;
    if (planFullNameLabel) planFullNameLabel.innerText = uiCfg.planFullNameLabel;
    if (planFullNameInput) planFullNameInput.placeholder = uiCfg.planFullNamePh;
    if (planAnnualBtn) planAnnualBtn.innerText = uiCfg.planAnnualBtn;
    if (planNoDateBtn) planNoDateBtn.innerText = uiCfg.planNoDateBtn;
    if (planStartDateInput) planStartDateInput.setAttribute('aria-label', uiCfg.planStartDateBtn);
    if (planDaysInlineLabel) planDaysInlineLabel.innerText = uiCfg.planDaysInlineLabel;
    syncAnnualBtnState();
    syncCreatePlanDateUI();
    if (planTrack1Label) planTrack1Label.innerText = uiCfg.planTrack1Label;
    if (planTrack2Label) planTrack2Label.innerText = uiCfg.planTrack2Label;
    if (planParallelLabelText) renderParallelLabelText(planParallelLabelText, uiCfg.planParallelLabel);
    if (savePlanBtn) savePlanBtn.innerText = uiCfg.savePlanText;
    if (cancelCreatePlanBtn) cancelCreatePlanBtn.innerText = uiCfg.cancelPlanText;
    if (exportPlanModalTitle) exportPlanModalTitle.innerText = uiCfg.exportPlanTitle;
    if (closeExportPlanBtn) { closeExportPlanBtn.title = uiCfg.closeLabel; closeExportPlanBtn.setAttribute('aria-label', uiCfg.closeLabel); }
    if (exportPlanJsonBtn) exportPlanJsonBtn.innerText = uiCfg.exportJsonBtn;
    if (exportPlanPdfBtn) exportPlanPdfBtn.innerText = uiCfg.exportPdfBtn;
    if (deletePlanModalQuestion) deletePlanModalQuestion.innerText = uiCfg.deletePlanQuestion;
    if (confirmDeletePlanBtn) confirmDeletePlanBtn.innerText = uiCfg.deletePlanConfirm;
    if (cancelDeletePlanBtn) cancelDeletePlanBtn.innerText = uiCfg.cancelPlanText;
    if (finishPlanModalQuestion) finishPlanModalQuestion.innerText = uiCfg.finishPlanQuestion;
    if (confirmFinishPlanBtn) confirmFinishPlanBtn.innerText = uiCfg.finishPlanConfirm;
    if (cancelFinishPlanBtn) cancelFinishPlanBtn.innerText = uiCfg.cancelPlanText;
    if (startPlanModalQuestion) startPlanModalQuestion.innerText = uiCfg.startPlanQuestion;
    if (startPlanModalWarning) startPlanModalWarning.innerText = uiCfg.startPlanWarning;
    if (confirmStartPlanBtn) confirmStartPlanBtn.innerText = uiCfg.startPlanConfirm;
    if (cancelStartPlanBtn) cancelStartPlanBtn.innerText = uiCfg.cancelPlanText;
    if (aboutBtn) aboutBtn.innerText = uiCfg.aboutBtnText;
    if (navBackBtn) { navBackBtn.title = uiCfg.backLabel; navBackBtn.setAttribute('aria-label', uiCfg.backLabel); }
    if (navCloseBtn) { navCloseBtn.title = uiCfg.closeLabel; navCloseBtn.setAttribute('aria-label', uiCfg.closeLabel); }
    if (bookmarkModalQuestion) bookmarkModalQuestion.innerText = uiCfg.bookmarkQuestion;
    if (bookmarkYesBtn) bookmarkYesBtn.innerText = uiCfg.bookmarkYes;
    if (bookmarkNoBtn) bookmarkNoBtn.innerText = uiCfg.bookmarkNo;
    if (typeof syncVerseActionLabels === 'function') syncVerseActionLabels();
    syncBookmarkUI();
    syncReadingPlanUI();
    if (isOpenPlanModalOpen()) renderOpenPlanModal();
    if (isCreatePlanModalOpen()) renderCreatePlanControls();
    if (isExportPlanModalOpen() && pendingExportPlanId) {
        const exportPlan = findReadingPlanById(pendingExportPlanId);
        if (exportPlan && exportPlanModalName) {
            const exportNames = getLocalizedPlanNames(exportPlan, normalizedUI);
            exportPlanModalName.innerText = `${exportNames.shortName} — ${exportNames.fullName}`;
        }
    }
    if (isDeletePlanModalOpen() && pendingDeletePlanId) {
        const delPlan = findReadingPlanById(pendingDeletePlanId);
        if (delPlan && deletePlanModalName) {
            const delNames = getLocalizedPlanNames(delPlan, normalizedUI);
            deletePlanModalName.innerText = `${delNames.shortName} — ${delNames.fullName}`;
        }
    }
    if (isFinishPlanModalOpen() && activeReadingPlanState) {
        const finPlan = findReadingPlanById(activeReadingPlanState.planId);
        if (finPlan && finishPlanModalName) {
            const finNames = getLocalizedPlanNames(finPlan, normalizedUI);
            const doneCount = getCompletedDaysCount(finPlan);
            finishPlanModalName.innerText = `${finNames.shortName} — ${finNames.fullName} (${doneCount}/${finPlan.days})`;
        }
    }
    if (isStartPlanModalOpen() && pendingStartPlanId) {
        const stPlan = findReadingPlanById(pendingStartPlanId);
        if (stPlan && startPlanModalName) {
            const stNames = getLocalizedPlanNames(stPlan, normalizedUI);
            startPlanModalName.innerText = `${stNames.shortName} — ${stNames.fullName}`;
        }
    }
    if (isPlanProgressModalOpen()) renderPlanProgressModal();

    if (typeof window.updateAboutUI === 'function') {
        window.updateAboutUI(normalizedUI);
    }
    if (typeof window.updateInstallUI === 'function') {
        window.updateInstallUI(normalizedUI);
    }
}

function syncBookmarkUI() {
    if (!bookmarkBtn) return;
    const uiCfg = LANG_CONFIG[window.currentUILang] || LANG_CONFIG.ukr;
    const hasList = Array.isArray(bookmarksList) && bookmarksList.length > 0;
    const nextIdx = hasList ? ((bookmarkCycleIndex + 1) % bookmarksList.length + bookmarksList.length) % bookmarksList.length : 0;
    const previewRef = hasList ? bookmarksList[nextIdx].ref : bookmarkRef;
    const parsed = parseRefString(previewRef);
    const hasBookmark = Boolean(previewRef && parsed.bookName);
    bookmarkBtn.disabled = !hasBookmark;
    bookmarkBtn.setAttribute('aria-disabled', hasBookmark ? 'false' : 'true');
    bookmarkBtn.classList.toggle('active', hasBookmark);
    if (hasBookmark) {
        const uiBook = getTranslatedBookName(parsed.bookName, window.currentUILang);
        const vPart = parsed.vStart !== null ? `:${parsed.vStart}${parsed.vEnd !== parsed.vStart ? '-' + parsed.vEnd : ''}` : '';
        const label = `${uiCfg.bookmarkTitle}: ${uiBook} ${parsed.chapterNum}${vPart}`;
        bookmarkBtn.title = label;
        bookmarkBtn.setAttribute('aria-label', label);
    } else {
        bookmarkBtn.title = uiCfg.bookmarkTitle;
        bookmarkBtn.setAttribute('aria-label', uiCfg.bookmarkTitle);
    }
}

function isBookmarkModalOpen() {
    return Boolean(bookmarkModal && bookmarkModal.style.display === 'flex');
}

function closeBookmarkModal() {
    if (!bookmarkModal) return;
    bookmarkModal.style.display = 'none';
    pendingBookmarkRef = '';
}

function openBookmarkModal(refStr, langCode) {
    if (!bookmarkModal || !refStr) return;
    const parsed = parseRefString(refStr);
    if (!parsed.bookName) return;
    closeAllMenus();
    pendingBookmarkRef = refStr;
    pendingBookmarkLang = normalizeLang(langCode || currentLang);

    const uiCfg = LANG_CONFIG[window.currentUILang] || LANG_CONFIG.ukr;
    if (bookmarkModalQuestion) bookmarkModalQuestion.innerText = uiCfg.bookmarkQuestion;
    if (bookmarkYesBtn) bookmarkYesBtn.innerText = uiCfg.bookmarkYes;
    if (bookmarkNoBtn) bookmarkNoBtn.innerText = uiCfg.bookmarkNo;
    if (bookmarkModalRef) {
        const uiBook = getTranslatedBookName(parsed.bookName, window.currentUILang);
        const vPart = parsed.vStart !== null ? `:${parsed.vStart}${parsed.vEnd !== parsed.vStart ? '-' + parsed.vEnd : ''}` : '';
        bookmarkModalRef.innerText = `${uiBook} ${parsed.chapterNum}${vPart}`;
    }
    bookmarkModal.style.display = 'flex';
}

if (bookmarkYesBtn) {
    bookmarkYesBtn.onclick = () => {
        if (pendingBookmarkRef) {
            addBookmarkEntry(pendingBookmarkRef, pendingBookmarkLang);
        }
        closeBookmarkModal();
    };
}
if (bookmarkNoBtn) {
    bookmarkNoBtn.onclick = closeBookmarkModal;
}
if (bookmarkModal) {
    bookmarkModal.addEventListener('click', (e) => {
        if (e.target === bookmarkModal) closeBookmarkModal();
    });
}

function syncLangControls() {
    const cfg1 = LANG_CONFIG[currentLang];
    const cfg2 = LANG_CONFIG[parallelLang];
    if (langBtn) langBtn.innerText = cfg1.label;
    if (lang2Btn) lang2Btn.innerText = cfg2.label;

    if (langMenu) {
        langMenu.querySelectorAll('.lang-option').forEach(opt => {
            opt.classList.toggle('active', opt.dataset.lang === currentLang);
        });
    }
    if (lang2Menu) {
        lang2Menu.querySelectorAll('.lang-option').forEach(opt => {
            opt.classList.toggle('active', opt.dataset.lang === parallelLang);
        });
    }
    if (simpleTextLangRow) {
        simpleTextLangRow.querySelectorAll('.simple-seg-btn').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.lang === currentLang);
        });
    }
    if (simpleLang2Row) {
        simpleLang2Row.querySelectorAll('.simple-seg-btn[data-lang2]').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.lang2 === parallelLang);
        });
    }
}

let suppressPaneActiveOnScrollUntil = 0;

function isIndependentParallel() {
    return Boolean(parallelMode && !syncParallel);
}

function getEffectiveActivePane() {
    return (isIndependentParallel() && activeParallelPane === 'pane2') ? 'pane2' : 'pane1';
}

function getPane2RefParts() {
    const p2 = parseRefString(parallelRef);
    const b2 = p2.bookName || getTranslatedBookName(bookName, parallelLang);
    const c2 = p2.chapterNum || chapterNum || '1';
    return { bookName: b2, chapterNum: c2 };
}

function getActiveHeaderRefText() {
    if (getEffectiveActivePane() === 'pane2') {
        const p2 = getPane2RefParts();
        return p2.bookName ? `${p2.bookName} ${p2.chapterNum}` : '';
    }
    return bookName ? `${bookName} ${chapterNum}` : '';
}

function syncActiveHeaderText() {
    if (!refHeaderEl || copiedNoticeTimer) return;
    refHeaderEl.innerText = getActiveHeaderRefText();
}

function syncMobileParallelArrowsPosition() {
    const rootStyle = document.documentElement.style;
    if (!document.body.classList.contains('parallel-mode')) {
        rootStyle.removeProperty('--parallel-divider-y');
        return;
    }
    const divider = document.getElementById('parallelDivider');
    if (!divider) {
        rootStyle.removeProperty('--parallel-divider-y');
        return;
    }
    const rect = divider.getBoundingClientRect();
    if (rect.height > 0 && rect.width > 0) {
        rootStyle.setProperty('--parallel-divider-y', `${(rect.top + rect.height / 2).toFixed(2)}px`);
    } else {
        rootStyle.removeProperty('--parallel-divider-y');
    }
}

function syncActivePaneVisuals() {
    const pane1 = document.getElementById('parallelPane1');
    const pane2 = document.getElementById('parallelPane2');
    const divider = document.getElementById('parallelDivider');
    const active = getEffectiveActivePane();
    const independent = isIndependentParallel();
    if (pane1) pane1.classList.toggle('active-pane', independent && active === 'pane1');
    if (pane2) pane2.classList.toggle('active-pane', independent && active === 'pane2');
    if (divider) divider.classList.toggle('active-pane', independent && active === 'pane2');
    syncMobileParallelArrowsPosition();
}

function setActiveParallelPane(pane) {
    const nextPane = pane === 'pane2' ? 'pane2' : 'pane1';
    if (activeParallelPane === nextPane) return;
    activeParallelPane = nextPane;
    if (localStorage.getItem('activeParallelPane') !== nextPane) {
        localStorage.setItem('activeParallelPane', nextPane);
        if (window.AppStateStore) window.AppStateStore.schedulePersist(150);
    }
    syncActivePaneVisuals();
    syncActiveHeaderText();
    syncNavButtonsState();
}

function syncParallelUIState() {
    if (!parallelMode || syncParallel) {
        activeParallelPane = 'pane1';
        if (localStorage.getItem('activeParallelPane') === 'pane2') {
            localStorage.setItem('activeParallelPane', 'pane1');
        }
    }
    document.body.classList.toggle('parallel-mode', parallelMode);
    document.body.classList.toggle('independent-parallel', isIndependentParallel());
    if (parallelBtn) {
        parallelBtn.classList.toggle('active', parallelMode);
        parallelBtn.setAttribute('aria-pressed', parallelMode ? 'true' : 'false');
    }
    if (lang2Btn) {
        lang2Btn.disabled = !parallelMode;
        lang2Btn.setAttribute('aria-disabled', parallelMode ? 'false' : 'true');
        if (!parallelMode) {
            lang2Btn.setAttribute('aria-expanded', 'false');
        }
    }
    if (!parallelMode && lang2Menu) {
        lang2Menu.classList.remove('open');
    }
    if (syncParallelCheckbox) {
        syncParallelCheckbox.checked = syncParallel;
    }
    if (simpleParallelCheckbox) {
        simpleParallelCheckbox.checked = parallelMode;
    }
    if (simpleParallelSub) {
        simpleParallelSub.classList.toggle('hidden', !parallelMode);
    }
    if (simpleSyncParallelCheckbox) {
        simpleSyncParallelCheckbox.checked = syncParallel;
    }
    syncActivePaneVisuals();
    positionTodayReadingPopup();
    requestAnimationFrame(positionTodayReadingPopup);
}

// 7. МЕНЮ ДІЙ ПО ДОВГОМУ НАТИСКАННЮ (КОПІЮВАТИ, ЗАКЛАДКА, ЗАФАРБУВАТИ, НАДІСЛАТИ)
const VERSE_COLORS_KEY = 'bibleVerseColors';
const VERSE_COLOR_KEYS = ['yellow', 'green', 'blue', 'pink', 'lavender'];
let verseColorsMap = {};

function loadVerseColorsState() {
    try {
        const raw = localStorage.getItem(VERSE_COLORS_KEY);
        if (!raw) {
            verseColorsMap = {};
            return;
        }
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
            const clean = {};
            for (const [k, v] of Object.entries(parsed)) {
                if (typeof v === 'string' && VERSE_COLOR_KEYS.includes(v)) {
                    clean[k] = v;
                }
            }
            verseColorsMap = clean;
        } else {
            verseColorsMap = {};
        }
    } catch (e) {
        verseColorsMap = {};
    }
}

function saveVerseColorsState() {
    try {
        const serialized = JSON.stringify(verseColorsMap);
        if (serialized === '{}') {
            localStorage.removeItem(VERSE_COLORS_KEY);
        } else {
            localStorage.setItem(VERSE_COLORS_KEY, serialized);
        }
    } catch (e) {}
    if (window.AppStateStore && typeof window.AppStateStore.persistNow === 'function') {
        try { window.AppStateStore.persistNow(); } catch (e) {}
    }
}

function getCanonicalVerseColorKey(bName, chapStr, vNum) {
    if (!bName) return '';
    const bookIdx = typeof getBookIndexByName === 'function' ? getBookIndexByName(bName) : -1;
    if (bookIdx < 0) return '';
    const chapInt = parseInt(chapStr, 10);
    const vInt = parseInt(vNum, 10);
    if (!Number.isFinite(chapInt) || !Number.isFinite(vInt)) return '';
    return `${bookIdx}:${chapInt}:${vInt}`;
}

function getVerseHighlightColor(bName, chapStr, vNum) {
    const key = getCanonicalVerseColorKey(bName, chapStr, vNum);
    return key ? (verseColorsMap[key] || '') : '';
}

function applyVerseColorClass(el, color) {
    for (const c of VERSE_COLOR_KEYS) {
        el.classList.remove(`vc-${c}`);
    }
    if (color && VERSE_COLOR_KEYS.includes(color)) {
        el.classList.add(`vc-${color}`);
    }
}

function applyVerseColorsToDOM() {
    if (!readerLayoutEl) return;
    const items = readerLayoutEl.querySelectorAll('.verse-item');
    items.forEach((item) => {
        const b = item.dataset.book || bookName;
        const ch = item.dataset.chap || chapterNum;
        const vn = item.dataset.vnum;
        applyVerseColorClass(item, getVerseHighlightColor(b, ch, vn));
    });
}

function setVerseHighlightColor(bName, chapStr, vNum, color) {
    const key = getCanonicalVerseColorKey(bName, chapStr, vNum);
    if (!key) return;
    if (color && VERSE_COLOR_KEYS.includes(color)) {
        verseColorsMap[key] = color;
    } else {
        delete verseColorsMap[key];
    }
    saveVerseColorsState();
    applyVerseColorsToDOM();
}

loadVerseColorsState();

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
    if (item && typeof item.ref === 'string' && typeof parseRefString === 'function') {
        const parsed = parseRefString(item.ref);
        if (parsed && parsed.bookName) {
            const b = typeof getBookIndexByName === 'function' ? getBookIndexByName(parsed.bookName) : -1;
            const c = parseInt(parsed.chapterNum, 10);
            const v = parsed.vStart !== null ? parseInt(parsed.vStart, 10) : 0;
            if (b >= 0 && Number.isFinite(c)) {
                return [b, c, Number.isFinite(v) ? v : 0];
            }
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

function getNoteForVerse(bName, chapStr, vNum) {
    const key = getCanonicalVerseColorKey(bName, chapStr, vNum);
    return key ? (notesByKeyMap[key] || null) : null;
}

function applyVerseNotesToDOM() {
    if (!readerLayoutEl) return;
    const items = readerLayoutEl.querySelectorAll('.verse-item');
    items.forEach((item) => {
        const b = item.dataset.book || bookName;
        const ch = item.dataset.chap || chapterNum;
        const vn = item.dataset.vnum;
        item.classList.toggle('has-note', Boolean(getNoteForVerse(b, ch, vn)));
    });
}

function applyTodayPlanHighlightsToDOM() {
    if (!readerLayoutEl) return;
    const items = readerLayoutEl.querySelectorAll('.verse-item[data-vnum]');
    items.forEach((item) => {
        const b = item.dataset.book || bookName;
        const ch = item.dataset.chap || chapterNum;
        const vn = parseInt(item.dataset.vnum, 10);
        item.classList.toggle('plan-today-verse', Number.isFinite(vn) ? isVerseInTodayPlan(b, ch, vn) : false);
    });
}

function upsertNoteByKey(key, ref, langCode, rawText) {
    const cleanKey = typeof key === 'string' ? key.trim().slice(0, 32) : '';
    if (!cleanKey) return false;
    const text = typeof rawText === 'string' ? rawText.trim().slice(0, MAX_NOTE_TEXT_LEN) : '';
    if (!text) {
        return deleteNoteByKey(cleanKey);
    }
    const cleanRef = (typeof ref === 'string' ? ref.trim() : '').slice(0, 120);
    if (!cleanRef) return false;
    const lang = normalizeLang(langCode || currentLang);
    const ts = Date.now();
    notesList = notesList.filter((item) => item.key !== cleanKey);
    notesList.unshift({ key: cleanKey, ref: cleanRef, lang, text, ts });
    if (notesList.length > MAX_NOTES) {
        notesList = notesList.slice(0, MAX_NOTES);
    }
    notesList.sort(compareNotesByBibleOrder);
    rebuildNotesByKeyMap();
    saveNotesState();
    applyVerseNotesToDOM();
    if (isNotesModalOpen()) renderNotesModal();
    return true;
}

function deleteNoteByKey(key) {
    const prevLen = notesList.length;
    notesList = notesList.filter((item) => item.key !== key);
    if (notesList.length === prevLen) return false;
    rebuildNotesByKeyMap();
    saveNotesState();
    applyVerseNotesToDOM();
    if (isNotesModalOpen()) renderNotesModal();
    return true;
}

loadNotesState();

let copiedNoticeTimer = null;
function showCopiedNotice(message) {
    if (!refHeaderEl) return;
    clearTimeout(copiedNoticeTimer);
    refHeaderEl.innerText = message;
    copiedNoticeTimer = setTimeout(() => {
        copiedNoticeTimer = null;
        refHeaderEl.innerText = getActiveHeaderRefText();
    }, 1500);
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

async function shareVerse(text, ref) {
    const uiCfg = LANG_CONFIG[window.currentUILang] || LANG_CONFIG.ukr;
    const shareText = `«${text}» (${ref})\n\n`;
    if (navigator.share) {
        try {
            await navigator.share({ title: uiCfg.shareTitle, text: shareText });
            return 'shared';
        } catch (err) {
            return err && err.name === 'AbortError' ? 'cancelled' : 'error';
        }
    } else {
        const ok = await copyTextToClipboard(shareText);
        if (ok) {
            showCopiedNotice(uiCfg.copied);
            return 'copied';
        }
        return 'error';
    }
}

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

const sharedFlashTimers = new WeakMap();
let activeVerseAction = null;
let verseSelectionMode = false;
let verseSelectionScope = null;
const selectedVerseNums = new Set();

function isVerseSelected(langCode, bName, chapStr, vNum) {
    if (!verseSelectionMode || !verseSelectionScope) return false;
    const n = Number(vNum);
    if (!Number.isFinite(n)) return false;
    return verseSelectionScope.lang === langCode
        && verseSelectionScope.book === bName
        && String(verseSelectionScope.chap) === String(chapStr)
        && selectedVerseNums.has(n);
}

function syncVerseSelectionDOM() {
    if (!readerLayoutEl) return;
    readerLayoutEl.querySelectorAll('.verse-item[data-vnum]').forEach((el) => {
        const selected = isVerseSelected(el.dataset.lang, el.dataset.book, el.dataset.chap, el.dataset.vnum);
        el.classList.toggle('verse-selected', selected);
    });
}

function syncVerseSelectionUI() {
    const uiCfg = LANG_CONFIG[window.currentUILang] || LANG_CONFIG.ukr;
    const count = selectedVerseNums.size;
    if (verseSelectionBar) {
        verseSelectionBar.setAttribute('aria-label', uiCfg.verseSelectionAriaLabel || 'Вибрані вірші');
        verseSelectionBar.style.display = verseSelectionMode ? 'flex' : 'none';
    }
    if (verseSelectionCountEl) {
        const tpl = uiCfg.verseSelectionCountLabel || 'Вибрано: {n}';
        verseSelectionCountEl.textContent = tpl.replace('{n}', String(count));
    }
    if (verseSelectionCopyLabel) verseSelectionCopyLabel.textContent = uiCfg.verseActionCopy || 'Копіювати';
    if (verseSelectionShareLabel) verseSelectionShareLabel.textContent = uiCfg.verseActionShare || 'Надіслати';
    if (verseSelectionCancelBtn) {
        const cancelText = uiCfg.verseSelectionCancelTitle || 'Скасувати вибір';
        verseSelectionCancelBtn.setAttribute('aria-label', cancelText);
        verseSelectionCancelBtn.title = cancelText;
    }
    if (verseSelectionCopyBtn) verseSelectionCopyBtn.disabled = count === 0;
    if (verseSelectionShareBtn) verseSelectionShareBtn.disabled = count === 0;
}

function enterVerseSelectionMode(actionSnapshot) {
    if (!actionSnapshot || !actionSnapshot.book || !actionSnapshot.chap || !actionSnapshot.vnum) return;
    const startVNum = parseInt(actionSnapshot.vnum, 10);
    if (!Number.isFinite(startVNum)) return;
    verseSelectionMode = true;
    verseSelectionScope = {
        lang: actionSnapshot.lang || currentLang,
        book: actionSnapshot.book,
        chap: String(actionSnapshot.chap)
    };
    selectedVerseNums.clear();
    selectedVerseNums.add(startVNum);
    document.body.classList.add('verse-selecting');
    try {
        const sel = window.getSelection();
        if (sel) sel.removeAllRanges();
    } catch (err) {}
    syncVerseSelectionDOM();
    syncVerseSelectionUI();
}

function exitVerseSelectionMode() {
    if (!verseSelectionMode && selectedVerseNums.size === 0) return;
    verseSelectionMode = false;
    verseSelectionScope = null;
    selectedVerseNums.clear();
    document.body.classList.remove('verse-selecting');
    syncVerseSelectionDOM();
    syncVerseSelectionUI();
}

function toggleVerseSelectionFromElement(item) {
    if (!verseSelectionMode || !verseSelectionScope || !item || !item.dataset.vnum) return;
    const itemLang = item.dataset.lang || currentLang;
    const itemBook = item.dataset.book || bookName;
    const itemChap = String(item.dataset.chap || chapterNum);
    if (itemLang !== verseSelectionScope.lang || itemBook !== verseSelectionScope.book || itemChap !== verseSelectionScope.chap) {
        return;
    }
    const n = parseInt(item.dataset.vnum, 10);
    if (!Number.isFinite(n)) return;
    if (selectedVerseNums.has(n)) {
        selectedVerseNums.delete(n);
    } else {
        selectedVerseNums.add(n);
    }
    syncVerseSelectionDOM();
    syncVerseSelectionUI();
}

function buildMultiVerseFormattedText() {
    if (!verseSelectionScope || selectedVerseNums.size === 0) return '';
    const { lang, book, chap } = verseSelectionScope;
    const data = bibleDataCache[lang] || {};
    const sortedNums = Array.from(selectedVerseNums).sort((a, b) => a - b);
    const groups = [];
    for (let i = 0; i < sortedNums.length; i++) {
        const vNum = sortedNums[i];
        const key = `${book} ${chap}:${vNum}`;
        const rawText = data[key];
        const text = rawText !== undefined && rawText !== null ? String(rawText).trim() : '';
        if (!text) continue;
        const lastGroup = groups[groups.length - 1];
        if (lastGroup && vNum === lastGroup.end + 1) {
            lastGroup.end = vNum;
            lastGroup.verses.push({ vnum: vNum, text });
        } else {
            groups.push({ start: vNum, end: vNum, verses: [{ vnum: vNum, text }] });
        }
    }
    if (groups.length === 0) return '';
    return groups.map((group) => {
        const header = group.start === group.end
            ? `${book} ${chap}:${group.start}`
            : `${book} ${chap}:${group.start}–${group.end}`;
        const lines = group.verses.map((v) => `${v.vnum}. ${v.text}`);
        return `${header}\n${lines.join('\n')}`;
    }).join('\n\n');
}

function reconcileVerseSelectionAfterRender() {
    if (!verseSelectionMode || !verseSelectionScope || !readerLayoutEl) return;
    const items = readerLayoutEl.querySelectorAll('.verse-item[data-vnum]');
    let stillVisible = false;
    for (let i = 0; i < items.length; i++) {
        const el = items[i];
        if (el.dataset.lang === verseSelectionScope.lang
            && el.dataset.book === verseSelectionScope.book
            && String(el.dataset.chap) === verseSelectionScope.chap) {
            stillVisible = true;
            break;
        }
    }
    if (!stillVisible) {
        exitVerseSelectionMode();
    } else {
        syncVerseSelectionDOM();
        syncVerseSelectionUI();
    }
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

function syncVerseActionLabels() {
    const uiCfg = LANG_CONFIG[window.currentUILang] || LANG_CONFIG.ukr;
    if (verseActionCopyBtn) {
        const copyLabel = uiCfg.verseActionCopy || 'Копіювати';
        verseActionCopyBtn.setAttribute('aria-label', copyLabel);
        verseActionCopyBtn.title = copyLabel;
    }
    if (verseActionSelectLabel) verseActionSelectLabel.textContent = uiCfg.verseActionSelect || 'Вибрати';
    if (verseActionBookmarkLabel) verseActionBookmarkLabel.textContent = uiCfg.verseActionBookmark || 'Закладка';
    if (verseActionNoteLabel) verseActionNoteLabel.textContent = uiCfg.noteActionLabel || 'Нотатка';
    if (verseActionPaintLabel) verseActionPaintLabel.textContent = uiCfg.verseActionPaint || 'Колір';
    if (verseActionShareLabel) verseActionShareLabel.textContent = uiCfg.verseActionShare || 'Надіслати';
    if (verseActionCloseBtn) verseActionCloseBtn.setAttribute('aria-label', uiCfg.closeLabel || 'Закрити');
    if (verseColorClearBtn) {
        const clearLabel = uiCfg.verseActionClearColor || 'Прибрати колір';
        verseColorClearBtn.setAttribute('aria-label', clearLabel);
        verseColorClearBtn.title = clearLabel;
    }
}

function isVerseActionModalOpen() {
    return Boolean(verseActionModal && verseActionModal.style.display === 'flex');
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

function openVerseActionModal(item) {
    if (!verseActionModal || !item) return;
    const key = item.dataset.key;
    const vNum = item.dataset.vnum;
    const itemLang = item.dataset.lang || currentLang;
    const itemBook = item.dataset.book || bookName;
    const itemChap = item.dataset.chap || chapterNum;
    const data = bibleDataCache[itemLang];
    const verseText = (key && data && data[key]) ? data[key] : '';
    if (!itemBook || !itemChap || !vNum) return;

    if (activeVerseAction && activeVerseAction.el && activeVerseAction.el !== item) {
        scheduleSharedFlashFade(activeVerseAction.el, 120);
    }
    closeAllMenus();
    syncVerseActionLabels();
    try {
        const sel = window.getSelection();
        if (sel) sel.removeAllRanges();
    } catch (err) {}

    clearSharedFlashTimer(item);
    item.classList.remove('pressing');
    item.classList.add('shared-flash');

    const ref = `${itemBook} ${itemChap}:${vNum}`;
    const uiBook = getTranslatedBookName(itemBook, window.currentUILang) || itemBook;
    if (verseActionRefEl) {
        verseActionRefEl.textContent = `${uiBook} ${itemChap}:${vNum}`;
    }

    if (verseColorRow) verseColorRow.classList.remove('open');
    if (verseActionPaintBtn) verseActionPaintBtn.setAttribute('aria-expanded', 'false');

    activeVerseAction = {
        el: item,
        lang: itemLang,
        book: itemBook,
        chap: itemChap,
        vnum: vNum,
        text: verseText,
        ref
    };

    const currentColor = getVerseHighlightColor(itemBook, itemChap, vNum);
    const hasNote = Boolean(getNoteForVerse(itemBook, itemChap, vNum));
    if (verseNoteDotPreview) {
        verseNoteDotPreview.classList.toggle('visible', hasNote);
    }
    verseActionModal.style.display = 'flex';
    syncVerseActionColorUI(currentColor);
}

if (verseActionModal) {
    verseActionModal.addEventListener('click', (e) => {
        if (e.target === verseActionModal) {
            closeVerseActionModal(280);
        }
    });
}
if (verseActionCloseBtn) {
    verseActionCloseBtn.addEventListener('click', () => closeVerseActionModal(280));
}
if (verseActionCopyBtn) {
    verseActionCopyBtn.addEventListener('click', async () => {
        if (!activeVerseAction) return;
        const { text, ref } = activeVerseAction;
        const uiCfg = LANG_CONFIG[window.currentUILang] || LANG_CONFIG.ukr;
        const copyStr = text ? `«${text}» (${ref})\n\n` : `${ref}`;
        const ok = await copyTextToClipboard(copyStr);
        if (ok) showCopiedNotice(uiCfg.copied);
        closeVerseActionModal(450);
    });
}
if (verseActionSelectBtn) {
    verseActionSelectBtn.addEventListener('click', () => {
        if (!activeVerseAction) return;
        const snapshot = {
            lang: activeVerseAction.lang,
            book: activeVerseAction.book,
            chap: activeVerseAction.chap,
            vnum: activeVerseAction.vnum
        };
        const prevEl = activeVerseAction.el;
        closeVerseActionModal(null);
        if (prevEl) {
            clearSharedFlashTimer(prevEl);
            prevEl.classList.remove('shared-flash');
        }
        enterVerseSelectionMode(snapshot);
    });
}
if (verseActionBookmarkBtn) {
    verseActionBookmarkBtn.addEventListener('click', () => {
        if (!activeVerseAction) return;
        const { ref, lang } = activeVerseAction;
        const uiCfg = LANG_CONFIG[window.currentUILang] || LANG_CONFIG.ukr;
        addBookmarkEntry(ref, lang);
        showCopiedNotice(uiCfg.bookmarkAdded || 'Закладку додано!');
        closeVerseActionModal(450);
    });
}
if (verseActionNoteBtn) {
    verseActionNoteBtn.addEventListener('click', () => {
        if (!activeVerseAction) return;
        const key = getCanonicalVerseColorKey(activeVerseAction.book, activeVerseAction.chap, activeVerseAction.vnum);
        if (!key) return;
        const existing = notesByKeyMap[key] || null;
        const snapshot = {
            key,
            ref: activeVerseAction.ref,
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
        if (!activeVerseAction) return;
        const color = swatch.dataset.color || '';
        const { book, chap, vnum } = activeVerseAction;
        setVerseHighlightColor(book, chap, vnum, color);
        syncVerseActionColorUI(color);
        closeVerseActionModal(180);
    });
});
if (verseColorClearBtn) {
    verseColorClearBtn.addEventListener('click', () => {
        if (!activeVerseAction) return;
        const { book, chap, vnum } = activeVerseAction;
        setVerseHighlightColor(book, chap, vnum, '');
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
            const outcome = await shareVerse(text, ref);
            scheduleSharedFlashFade(el, outcome === 'copied' ? 450 : 280);
        } else {
            scheduleSharedFlashFade(el, 280);
        }
    });
}
if (verseSelectionCopyBtn) {
    verseSelectionCopyBtn.addEventListener('click', async () => {
        const formatted = buildMultiVerseFormattedText();
        if (!formatted) return;
        const uiCfg = LANG_CONFIG[window.currentUILang] || LANG_CONFIG.ukr;
        const ok = await copyTextToClipboard(formatted);
        if (ok) {
            showCopiedNotice(uiCfg.copied);
            exitVerseSelectionMode();
        }
    });
}
if (verseSelectionShareBtn) {
    verseSelectionShareBtn.addEventListener('click', async () => {
        const formatted = buildMultiVerseFormattedText();
        if (!formatted) return;
        const uiCfg = LANG_CONFIG[window.currentUILang] || LANG_CONFIG.ukr;
        if (navigator.share) {
            try {
                await navigator.share({ title: uiCfg.shareTitle, text: formatted });
                exitVerseSelectionMode();
            } catch (err) {
                if (!err || err.name !== 'AbortError') {
                    const ok = await copyTextToClipboard(formatted);
                    if (ok) {
                        showCopiedNotice(uiCfg.copied);
                        exitVerseSelectionMode();
                    }
                }
            }
        } else {
            const ok = await copyTextToClipboard(formatted);
            if (ok) {
                showCopiedNotice(uiCfg.copied);
                exitVerseSelectionMode();
            }
        }
    });
}
if (verseSelectionCancelBtn) {
    verseSelectionCancelBtn.addEventListener('click', () => {
        exitVerseSelectionMode();
    });
}

if (readerLayoutEl) {
    let pressTimer = null;
    let pressVisualTimer = null;
    let activePressEl = null;
    let pressStartX = 0;
    let pressStartY = 0;
    let longPressTriggered = false;
    let selectTouchMoved = false;
    let selectTouchStartX = 0;
    let selectTouchStartY = 0;
    let selectPointerStartX = 0;
    let selectPointerStartY = 0;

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
        if (isVerseActionModalOpen() || isNavModalOpen() || isBookmarkModalOpen()) return;
        const item = e.target.closest('.verse-item');
        if (!item || !readerLayoutEl.contains(item)) return;
        cancelVersePress();
        longPressTriggered = false;
        activePressEl = item;
        if (e.touches && e.touches[0]) {
            pressStartX = e.touches[0].clientX;
            pressStartY = e.touches[0].clientY;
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
            longPressTriggered = true;
            if (navigator.vibrate) navigator.vibrate(40);
            activePressEl = null;
            openVerseActionModal(item);
        }, 700);
    };

    let twoFingerStart = null;

    readerLayoutEl.addEventListener('touchstart', (e) => {
        if (e.touches && e.touches.length === 2) {
            cancelVersePress();
            const t0 = e.touches[0];
            const t1 = e.touches[1];
            const targetItem = (t0.target && t0.target.closest ? t0.target.closest('.verse-item') : null)
                || (e.target && e.target.closest ? e.target.closest('.verse-item') : null);
            twoFingerStart = {
                time: Date.now(),
                x0: t0.clientX,
                y0: t0.clientY,
                x1: t1.clientX,
                y1: t1.clientY,
                moved: false,
                item: (targetItem && readerLayoutEl.contains(targetItem)) ? targetItem : null
            };
            return;
        }
        if (e.touches && e.touches.length > 2) {
            twoFingerStart = null;
            cancelVersePress();
            return;
        }
        twoFingerStart = null;
        if (e.touches && e.touches[0]) {
            selectTouchMoved = false;
            selectTouchStartX = e.touches[0].clientX;
            selectTouchStartY = e.touches[0].clientY;
        }
        startVersePress(e);
    }, { passive: true });
    readerLayoutEl.addEventListener('touchmove', (e) => {
        if (twoFingerStart && e.touches && e.touches.length >= 2) {
            const t0 = e.touches[0];
            const t1 = e.touches[1];
            if (Math.hypot(t0.clientX - twoFingerStart.x0, t0.clientY - twoFingerStart.y0) > 16
                || Math.hypot(t1.clientX - twoFingerStart.x1, t1.clientY - twoFingerStart.y1) > 16) {
                twoFingerStart.moved = true;
            }
        }
        if (e.touches && e.touches[0]) {
            if (Math.abs(e.touches[0].clientX - selectTouchStartX) > 10 || Math.abs(e.touches[0].clientY - selectTouchStartY) > 10) {
                selectTouchMoved = true;
            }
        }
        if (!activePressEl || !e.touches || !e.touches[0]) return;
        if (Math.abs(e.touches[0].clientX - pressStartX) > 10 || Math.abs(e.touches[0].clientY - pressStartY) > 10) {
            cancelVersePress();
        }
    }, { passive: true });
    readerLayoutEl.addEventListener('touchend', (e) => {
        cancelVersePress();
        if (twoFingerStart && e.touches && e.touches.length === 0) {
            const gesture = twoFingerStart;
            twoFingerStart = null;
            const elapsed = Date.now() - gesture.time;
            if (!gesture.moved && elapsed <= 450 && gesture.item && !verseSelectionMode
                && !isVerseActionModalOpen() && !isNavModalOpen() && !isBookmarkModalOpen() && !isNoteEditorModalOpen()) {
                longPressTriggered = true;
                openVerseActionModal(gesture.item);
            }
        }
    }, { passive: true });
    readerLayoutEl.addEventListener('touchcancel', () => {
        twoFingerStart = null;
        cancelVersePress();
    }, { passive: true });
    readerLayoutEl.addEventListener('mousedown', startVersePress);
    readerLayoutEl.addEventListener('mouseup', cancelVersePress);
    readerLayoutEl.addEventListener('mouseleave', cancelVersePress);
    if ('PointerEvent' in window) {
        readerLayoutEl.addEventListener('pointerdown', (e) => {
            if (e.pointerType !== 'touch') {
                selectPointerStartX = e.clientX;
                selectPointerStartY = e.clientY;
            }
        }, { passive: true });
    }
    readerLayoutEl.addEventListener('contextmenu', (e) => {
        const item = e.target.closest('.verse-item');
        if (!item || !readerLayoutEl.contains(item)) return;
        e.preventDefault();
        if (verseSelectionMode) return;
        if (isVerseActionModalOpen() || isNavModalOpen() || isBookmarkModalOpen() || isNoteEditorModalOpen()) return;
        cancelVersePress();
        longPressTriggered = false;
        openVerseActionModal(item);
    });

    // Подвійний тап для додавання закладки
    let lastTouchTime = 0;
    let lastTouchKey = '';
    let lastTouchX = 0;
    let lastTouchY = 0;

    readerLayoutEl.addEventListener('touchend', (e) => {
        if (verseSelectionMode) {
            longPressTriggered = false;
            lastTouchTime = 0;
            lastTouchKey = '';
            const item = e.target.closest('.verse-item');
            if (!item || !readerLayoutEl.contains(item) || !item.dataset.vnum) return;
            if (isNavModalOpen() || isBookmarkModalOpen() || isVerseActionModalOpen()) return;
            if (!selectTouchMoved) {
                e.preventDefault();
                toggleVerseSelectionFromElement(item);
            }
            return;
        }
        if (longPressTriggered) {
            longPressTriggered = false;
            lastTouchTime = 0;
            lastTouchKey = '';
            return;
        }
        const item = e.target.closest('.verse-item');
        if (!item || !readerLayoutEl.contains(item) || !item.dataset.vnum) return;
        if (isNavModalOpen() || isBookmarkModalOpen() || isVerseActionModalOpen()) return;

        const now = Date.now();
        const key = item.dataset.key || '';
        const touch = (e.changedTouches && e.changedTouches[0]) ? e.changedTouches[0] : null;
        const clientX = touch ? touch.clientX : 0;
        const clientY = touch ? touch.clientY : 0;

        if (now - lastTouchTime <= 450 && lastTouchKey === key && Math.hypot(clientX - lastTouchX, clientY - lastTouchY) < 64) {
            lastTouchTime = 0;
            lastTouchKey = '';
            e.preventDefault();
            cancelVersePress();
            try {
                const sel = window.getSelection();
                if (sel) sel.removeAllRanges();
            } catch (err) {}
            const vNum = item.dataset.vnum;
            const itemLang = item.dataset.lang || currentLang;
            const itemBook = item.dataset.book || bookName;
            const itemChap = item.dataset.chap || chapterNum;
            if (itemBook && itemChap && vNum) {
                setTimeout(() => {
                    openVerseNoteOnDoubleTap(itemBook, itemChap, vNum);
                }, 40);
            }
        } else {
            lastTouchTime = now;
            lastTouchKey = key;
            lastTouchX = clientX;
            lastTouchY = clientY;
        }
    }, { passive: false });

    if ('PointerEvent' in window) {
        let lastPointerTime = 0;
        let lastPointerKey = '';
        let lastPointerX = 0;
        let lastPointerY = 0;

        readerLayoutEl.addEventListener('pointerup', (e) => {
            if (e.pointerType === 'touch') return; // вже оброблено в touchend
            if (e.pointerType === 'mouse' && e.button !== 0) return;
            if (verseSelectionMode) {
                longPressTriggered = false;
                lastPointerTime = 0;
                lastPointerKey = '';
                const item = e.target.closest('.verse-item');
                if (!item || !readerLayoutEl.contains(item) || !item.dataset.vnum) return;
                if (isNavModalOpen() || isBookmarkModalOpen() || isVerseActionModalOpen()) return;
                if (Math.hypot(e.clientX - selectPointerStartX, e.clientY - selectPointerStartY) <= 10) {
                    toggleVerseSelectionFromElement(item);
                }
                return;
            }
            if (longPressTriggered) {
                longPressTriggered = false;
                lastPointerTime = 0;
                lastPointerKey = '';
                return;
            }
            const item = e.target.closest('.verse-item');
            if (!item || !readerLayoutEl.contains(item) || !item.dataset.vnum) return;
            if (isNavModalOpen() || isBookmarkModalOpen() || isVerseActionModalOpen()) return;

            const now = Date.now();
            const key = item.dataset.key || '';
            const clientX = e.clientX;
            const clientY = e.clientY;

            if (now - lastPointerTime <= 450 && lastPointerKey === key && Math.hypot(clientX - lastPointerX, clientY - lastPointerY) < 56) {
                lastPointerTime = 0;
                lastPointerKey = '';
                cancelVersePress();
                try {
                    const sel = window.getSelection();
                    if (sel) sel.removeAllRanges();
                } catch (err) {}
                const vNum = item.dataset.vnum;
                const itemLang = item.dataset.lang || currentLang;
                const itemBook = item.dataset.book || bookName;
                const itemChap = item.dataset.chap || chapterNum;
                if (itemBook && itemChap && vNum) {
                    openVerseNoteOnDoubleTap(itemBook, itemChap, vNum);
                }
            } else {
                lastPointerTime = now;
                lastPointerKey = key;
                lastPointerX = clientX;
                lastPointerY = clientY;
            }
        }, { passive: true });
    }
}

// 8. ПОБУДОВА ЕЛЕМЕНТІВ ВІРШІВ ТА РЕНДЕР
function createVerseElement(langCode, bName, chapStr, vNum, text, isHighlighted, isTarget) {
    const div = document.createElement('div');
    const isPlanToday = isVerseInTodayPlan(bName, chapStr, vNum);
    const savedColor = getVerseHighlightColor(bName, chapStr, vNum);
    const hasNote = Boolean(getNoteForVerse(bName, chapStr, vNum));
    const isSelected = isVerseSelected(langCode, bName, chapStr, vNum);
    div.className = 'verse-item'
        + (isPlanToday ? ' plan-today-verse' : '')
        + (isHighlighted ? ' highlight' : '')
        + (savedColor ? ` vc-${savedColor}` : '')
        + (hasNote ? ' has-note' : '')
        + (isSelected ? ' verse-selected' : '');
    div.dataset.key = `${bName} ${chapStr}:${vNum}`;
    div.dataset.vnum = String(vNum);
    div.dataset.lang = langCode;
    div.dataset.book = bName;
    div.dataset.chap = chapStr;
    if (isTarget) div.id = 'target';

    const spanNum = document.createElement('span');
    spanNum.className = 'verse-num';
    spanNum.textContent = vNum;

    div.appendChild(spanNum);
    div.appendChild(document.createTextNode(' ' + text));
    return div;
}

function buildSinglePaneContent(container, langCode, bName, chapStr, highlightStart, highlightEnd, markTarget, allowHighlight) {
    const uiCfg = LANG_CONFIG[window.currentUILang];
    const data = bibleDataCache[langCode];
    if (!data || Object.keys(data).length === 0) {
        container.innerHTML = `<div style="text-align:center; padding:40px; opacity:0.6;">${uiCfg.emptyFile}</div>`;
        return;
    }
    const index = getBibleIndexFor(langCode, data);
    const chapMap = bName ? index.get(bName) : null;
    const chapInt = parseInt(chapStr, 10);
    const verses = chapMap ? chapMap.get(chapInt) : null;

    if (!verses || verses.length === 0) {
        container.innerHTML = `<div style="text-align:center; padding:40px; opacity:0.5;">${uiCfg.notFound}</div>`;
        return;
    }

    const shouldHighlight = allowHighlight !== false;
    const fragment = document.createDocumentFragment();
    for (let i = 0; i < verses.length; i++) {
        const vNum = verses[i];
        const key = `${bName} ${chapStr}:${vNum}`;
        const text = data[key];
        if (text === undefined) continue;
        const isHighlighted = shouldHighlight && highlightStart !== null && vNum >= highlightStart && vNum <= highlightEnd;
        const isTarget = markTarget && highlightStart !== null && vNum === highlightStart;
        fragment.appendChild(createVerseElement(langCode, bName, chapStr, vNum, text, isHighlighted, isTarget));
    }
    container.appendChild(fragment);
}

let renderRequestToken = 0;
let scrollSaveTimer = null;
let pendingRotateAnchor = null;
let pendingChapterTransition = null;
let pendingPane2Transition = null;

function playTransitionAnim(el, dir) {
    if (!el || !dir) return;
    const cls = dir === 'next' ? 'chapter-anim-next' : (dir === 'prev' ? 'chapter-anim-prev' : 'chapter-anim-fade');
    el.classList.remove('chapter-anim-next', 'chapter-anim-prev', 'chapter-anim-fade');
    void el.offsetWidth;
    el.classList.add(cls);
    const cleanup = () => {
        el.classList.remove('chapter-anim-next', 'chapter-anim-prev', 'chapter-anim-fade');
    };
    el.addEventListener('animationend', cleanup, { once: true });
}

const portraitMobileMQ = window.matchMedia ? window.matchMedia('(max-width: 768px) and (orientation: portrait)') : null;
function isMobilePortraitParallel() {
    if (!parallelMode) return false;
    if (portraitMobileMQ) return portraitMobileMQ.matches;
    return window.innerWidth <= 768 && window.innerHeight > window.innerWidth;
}

function getTopVisibleVerseInfo(pane, cachedItems) {
    if (!pane) return null;
    const items = cachedItems || pane.querySelectorAll('.verse-item[data-vnum]');
    const len = items.length;
    if (len === 0) return null;
    const threshold = pane.scrollTop + 4;
    let lo = 0;
    let hi = len - 1;
    let idx = -1;
    while (lo <= hi) {
        const mid = (lo + hi) >> 1;
        const item = items[mid];
        if (item.offsetTop + item.offsetHeight > threshold) {
            idx = mid;
            hi = mid - 1;
        } else {
            lo = mid + 1;
        }
    }
    if (idx === -1) return null;
    const item = items[idx];
    const h = Math.max(1, item.offsetHeight);
    const ratio = Math.max(0, Math.min(1, (pane.scrollTop - item.offsetTop) / h));
    return { vNum: item.dataset.vnum, ratio };
}

function getWindowTopVisibleVerseInfo() {
    if (!readerLayoutEl) return null;
    const items = readerLayoutEl.querySelectorAll(`.verse-item[data-lang="${currentLang}"][data-vnum]`);
    const headerBottom = 57;
    for (let i = 0; i < items.length; i++) {
        const rect = items[i].getBoundingClientRect();
        if (rect.bottom > headerBottom + 4) {
            const h = Math.max(1, rect.height);
            const ratio = Math.max(0, Math.min(1, (headerBottom - rect.top) / h));
            return { vNum: items[i].dataset.vnum, ratio };
        }
    }
    return null;
}

let hasRenderedChapterOnce = false;

function saveCurrentScroll(flushAll) {
    if (!hasRenderedChapterOnce || (window.AppStateStore && !window.AppStateStore.isHydrated())) {
        if (flushAll && window.AppStateStore) window.AppStateStore.persistNow();
        return;
    }
    if (vStart !== null) {
        if (flushAll && window.AppStateStore) window.AppStateStore.persistNow();
        return;
    }
    if (parallelMode && (!syncParallel || isMobilePortraitParallel())) {
        const p1 = document.getElementById('parallelPane1');
        if (p1) localStorage.setItem('lastBibleScroll', String(Math.round(p1.scrollTop)));
    } else {
        const y = Math.round(window.scrollY || window.pageYOffset || document.documentElement.scrollTop || 0);
        localStorage.setItem('lastBibleScroll', String(y));
    }
    if (window.AppStateStore) {
        if (flushAll) {
            window.AppStateStore.persistNow();
        } else {
            window.AppStateStore.schedulePersist(200);
        }
    }
}

window.addEventListener('scroll', () => {
    if (parallelMode && (!syncParallel || isMobilePortraitParallel())) return;
    clearTimeout(scrollSaveTimer);
    scrollSaveTimer = setTimeout(() => saveCurrentScroll(false), 200);
}, { passive: true });

const flushReaderOnLifecycle = () => saveCurrentScroll(true);
window.addEventListener('pagehide', flushReaderOnLifecycle);
window.addEventListener('beforeunload', flushReaderOnLifecycle);
document.addEventListener('freeze', flushReaderOnLifecycle);
document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') {
        flushReaderOnLifecycle();
    }
});

function renderAll() {
    const token = ++renderRequestToken;
    const uiCfg = LANG_CONFIG[window.currentUILang];

    applyReaderUILanguage(window.currentUILang);
    syncLangControls();
    syncParallelUIState();
    syncNavButtonsState();

    clearTimeout(copiedNoticeTimer);
    copiedNoticeTimer = null;
    syncActiveHeaderText();

    const tasks = [ensureBibleData(currentLang)];
    if (parallelMode) {
        tasks.push(ensureBibleData(parallelLang));
    }

    Promise.all(tasks)
        .then(() => {
            if (token !== renderRequestToken || !readerLayoutEl) return;
            const animDir1 = pendingChapterTransition;
            const animDir2 = pendingPane2Transition;
            pendingChapterTransition = null;
            pendingPane2Transition = null;

            syncNavButtonsState();
            rebuildTodayPlanHighlightCache();
            syncReadingPlanUI();

            if (!parallelMode) {
                readerLayoutEl.classList.remove('async-panes');
                const offscreen = document.createElement('div');
                buildSinglePaneContent(offscreen, currentLang, bookName, chapterNum, vStart, vEnd, true, shouldHighlightVerseForPane('pane1'));

                if (vStart !== null && !hasRenderedChapterOnce) {
                    readerLayoutEl.style.visibility = 'hidden';
                }
                readerLayoutEl.replaceChildren(...offscreen.childNodes);

                if (vStart !== null) {
                    const el = document.getElementById('target');
                    if (el) {
                        const rect = el.getBoundingClientRect();
                        const headerOffset = 57;
                        const availableHeight = window.innerHeight - headerOffset;
                        const targetY = rect.top + window.scrollY - headerOffset - Math.max(12, (availableHeight - rect.height) / 2);
                        window.scrollTo(0, Math.max(0, targetY));
                    }
                    readerLayoutEl.style.visibility = 'visible';
                } else {
                    const savedScroll = parseInt(localStorage.getItem('lastBibleScroll') || '0', 10);
                    if (savedScroll > 0) {
                        window.scrollTo(0, savedScroll);
                        requestAnimationFrame(() => window.scrollTo(0, savedScroll));
                    }
                    readerLayoutEl.style.visibility = 'visible';
                }
                hasRenderedChapterOnce = true;
                reconcileVerseSelectionAfterRender();
                if (animDir1) playTransitionAnim(readerLayoutEl, animDir1);
                return;
            }

            // Паралельний режим
            const data1 = bibleDataCache[currentLang] || {};
            const data2 = bibleDataCache[parallelLang] || {};
            const useStackedPortrait = isMobilePortraitParallel();

            if (syncParallel && !useStackedPortrait) {
                readerLayoutEl.classList.remove('async-panes');
                const book2 = getTranslatedBookName(bookName, parallelLang);

                const index1 = getBibleIndexFor(currentLang, data1);
                const index2 = getBibleIndexFor(parallelLang, data2);
                const chapInt = parseInt(chapterNum, 10);
                const verses1 = (bookName && index1.get(bookName)?.get(chapInt)) || [];
                const verses2 = (book2 && index2.get(book2)?.get(chapInt)) || [];

                if (verses1.length === 0 && verses2.length === 0) {
                    readerLayoutEl.innerHTML = `<div style="text-align:center; padding:40px; opacity:0.5;">${uiCfg.notFound}</div>`;
                    readerLayoutEl.style.visibility = 'visible';
                    return;
                }

                const verseSet = new Set();
                for (let i = 0; i < verses1.length; i++) verseSet.add(verses1[i]);
                for (let i = 0; i < verses2.length; i++) verseSet.add(verses2[i]);
                const allVerses = Array.from(verseSet).sort((a, b) => a - b);

                if (vStart !== null && !hasRenderedChapterOnce) readerLayoutEl.style.visibility = 'hidden';

                const syncGrid = document.createElement('div');
                syncGrid.className = 'parallel-sync-grid';

                for (let i = 0; i < allVerses.length; i++) {
                    const vNum = allVerses[i];
                    const row = document.createElement('div');
                    row.className = 'parallel-row';

                    const key1 = `${bookName} ${chapterNum}:${vNum}`;
                    const text1 = data1[key1];
                    const isHighlighted = shouldHighlightVerseForPane('pane1') && vStart !== null && vNum >= vStart && vNum <= vEnd;
                    const isTarget = vStart !== null && vNum === vStart;

                    if (text1 !== undefined) {
                        row.appendChild(createVerseElement(currentLang, bookName, chapterNum, vNum, text1, isHighlighted, isTarget));
                    } else {
                        const emptyLeft = document.createElement('div');
                        emptyLeft.className = 'verse-item';
                        row.appendChild(emptyLeft);
                    }

                    const key2 = `${book2} ${chapterNum}:${vNum}`;
                    const text2 = data2[key2];
                    if (text2 !== undefined) {
                        row.appendChild(createVerseElement(parallelLang, book2, chapterNum, vNum, text2, isHighlighted, false));
                    } else {
                        const emptyRight = document.createElement('div');
                        emptyRight.className = 'verse-item';
                        row.appendChild(emptyRight);
                    }

                    syncGrid.appendChild(row);
                }

                readerLayoutEl.replaceChildren(syncGrid);

                if (vStart !== null) {
                    const el = document.getElementById('target');
                    if (el) {
                        const rect = el.getBoundingClientRect();
                        const headerOffset = 57;
                        const availableHeight = window.innerHeight - headerOffset;
                        const targetY = rect.top + window.scrollY - headerOffset - Math.max(12, (availableHeight - rect.height) / 2);
                        window.scrollTo(0, Math.max(0, targetY));
                    }
                    readerLayoutEl.style.visibility = 'visible';
                } else if (pendingRotateAnchor) {
                    const anchor = pendingRotateAnchor;
                    pendingRotateAnchor = null;
                    const targetEl = readerLayoutEl.querySelector(`.verse-item[data-lang="${currentLang}"][data-vnum="${anchor.vNum}"]`);
                    if (targetEl) {
                        const rect = targetEl.getBoundingClientRect();
                        const y = Math.max(0, rect.top + window.scrollY - 57 + anchor.ratio * rect.height);
                        window.scrollTo(0, y);
                        requestAnimationFrame(() => window.scrollTo(0, y));
                    }
                } else {
                    const savedScroll = parseInt(localStorage.getItem('lastBibleScroll') || '0', 10);
                    if (savedScroll > 0) {
                        window.scrollTo(0, savedScroll);
                        requestAnimationFrame(() => window.scrollTo(0, savedScroll));
                    }
                }
                hasRenderedChapterOnce = true;
                reconcileVerseSelectionAfterRender();
                if (animDir1) playTransitionAnim(readerLayoutEl, animDir1);
            } else {
                // Два окремі вікна: вертикально на мобільному (основне зверху) або незалежний паралельний режим
                readerLayoutEl.classList.add('async-panes');
                if (window.scrollY > 0) {
                    window.scrollTo(0, 0);
                }
                const p2Parsed = syncParallel ? null : parseRefString(parallelRef);
                const book2 = syncParallel
                    ? getTranslatedBookName(bookName, parallelLang)
                    : (p2Parsed.bookName || getTranslatedBookName(bookName, parallelLang));
                const chap2 = syncParallel ? chapterNum : (p2Parsed.chapterNum || '1');
                const p2vStart = syncParallel ? vStart : p2Parsed.vStart;
                const p2vEnd = syncParallel ? vEnd : p2Parsed.vEnd;

                const asyncGrid = document.createElement('div');
                asyncGrid.className = 'parallel-async-grid';

                const pane1 = document.createElement('div');
                pane1.id = 'parallelPane1';
                pane1.className = 'parallel-pane';
                buildSinglePaneContent(pane1, currentLang, bookName, chapterNum, vStart, vEnd, true, shouldHighlightVerseForPane('pane1'));

                const pane2 = document.createElement('div');
                pane2.id = 'parallelPane2';
                pane2.className = 'parallel-pane';
                buildSinglePaneContent(pane2, parallelLang, book2, chap2, p2vStart, p2vEnd, false, shouldHighlightVerseForPane('pane2'));

                const divider = document.createElement('div');
                divider.id = 'parallelDivider';
                divider.className = 'parallel-divider';

                asyncGrid.appendChild(pane1);
                asyncGrid.appendChild(divider);
                asyncGrid.appendChild(pane2);
                readerLayoutEl.replaceChildren(asyncGrid);
                readerLayoutEl.style.visibility = 'visible';

                const pane1Items = Array.from(pane1.querySelectorAll('.verse-item[data-vnum]'));
                const pane2Items = Array.from(pane2.querySelectorAll('.verse-item[data-vnum]'));
                const pane1ByVNum = new Map();
                for (let i = 0; i < pane1Items.length; i++) {
                    pane1ByVNum.set(pane1Items[i].dataset.vnum, pane1Items[i]);
                }
                const pane2ByVNum = new Map();
                for (let i = 0; i < pane2Items.length; i++) {
                    pane2ByVNum.set(pane2Items[i].dataset.vnum, pane2Items[i]);
                }

                let activeScrollDriver = null;
                let driverIdleTimer = null;
                let lastProgrammaticTop1 = -1;
                let lastProgrammaticTop2 = -1;

                const markScrollDriver = (driver) => {
                    activeScrollDriver = driver;
                    if (driver === 'pane1') lastProgrammaticTop1 = -1;
                    else lastProgrammaticTop2 = -1;
                    clearTimeout(driverIdleTimer);
                    driverIdleTimer = setTimeout(() => {
                        activeScrollDriver = null;
                    }, 110);
                };

                const syncScrollBetweenPanes = (sourcePane, targetPane) => {
                    if (!syncParallel) return;
                    const isFromPane1 = sourcePane === pane1;
                    const sourceItems = isFromPane1 ? pane1Items : pane2Items;
                    const targetMap = isFromPane1 ? pane2ByVNum : pane1ByVNum;

                    const srcTop = sourcePane.scrollTop;
                    const maxSource = sourcePane.scrollHeight - sourcePane.clientHeight;
                    const maxTarget = targetPane.scrollHeight - targetPane.clientHeight;
                    let nextTop;
                    if (maxSource > 0 && srcTop >= maxSource - 3) {
                        nextTop = Math.max(0, maxTarget);
                    } else if (srcTop <= 2) {
                        nextTop = 0;
                    } else {
                        const info = getTopVisibleVerseInfo(sourcePane, sourceItems);
                        const targetEl = info ? targetMap.get(info.vNum) : null;
                        if (targetEl) {
                            nextTop = Math.max(0, targetEl.offsetTop + info.ratio * targetEl.offsetHeight);
                        } else if (maxSource > 0 && maxTarget > 0) {
                            nextTop = (srcTop / maxSource) * maxTarget;
                        } else {
                            return;
                        }
                    }

                    nextTop = Math.max(0, Math.min(Math.max(0, maxTarget), nextTop));
                    if (Math.abs(targetPane.scrollTop - nextTop) >= 0.5) {
                        if (isFromPane1) {
                            lastProgrammaticTop2 = nextTop;
                        } else {
                            lastProgrammaticTop1 = nextTop;
                        }
                        targetPane.scrollTop = nextTop;
                    }
                };

                if (syncParallel) {
                    const takeDriver1 = () => markScrollDriver('pane1');
                    const takeDriver2 = () => markScrollDriver('pane2');
                    pane1.addEventListener('touchstart', takeDriver1, { passive: true });
                    pane1.addEventListener('pointerdown', takeDriver1, { passive: true });
                    pane1.addEventListener('wheel', takeDriver1, { passive: true });
                    pane2.addEventListener('touchstart', takeDriver2, { passive: true });
                    pane2.addEventListener('pointerdown', takeDriver2, { passive: true });
                    pane2.addEventListener('wheel', takeDriver2, { passive: true });
                }

                pane1.addEventListener('scroll', () => {
                    if (syncParallel) {
                        if (activeScrollDriver === 'pane2') return;
                        if (lastProgrammaticTop1 >= 0 && Math.abs(pane1.scrollTop - lastProgrammaticTop1) <= 2) {
                            lastProgrammaticTop1 = -1;
                            return;
                        }
                        markScrollDriver('pane1');
                        syncScrollBetweenPanes(pane1, pane2);
                    } else if (activeParallelPane !== 'pane1' && Date.now() > suppressPaneActiveOnScrollUntil) {
                        setActiveParallelPane('pane1');
                    }
                    clearTimeout(scrollSaveTimer);
                    scrollSaveTimer = setTimeout(saveCurrentScroll, 200);
                }, { passive: true });

                if (syncParallel) {
                    pane2.addEventListener('scroll', () => {
                        if (activeScrollDriver === 'pane1') return;
                        if (lastProgrammaticTop2 >= 0 && Math.abs(pane2.scrollTop - lastProgrammaticTop2) <= 2) {
                            lastProgrammaticTop2 = -1;
                            return;
                        }
                        markScrollDriver('pane2');
                        syncScrollBetweenPanes(pane2, pane1);
                    }, { passive: true });
                } else {
                    const activatePane1 = () => {
                        if (activeParallelPane !== 'pane1') setActiveParallelPane('pane1');
                    };
                    const activatePane2 = () => {
                        if (activeParallelPane !== 'pane2') setActiveParallelPane('pane2');
                    };
                    pane1.addEventListener('pointerdown', activatePane1, { passive: true });
                    pane1.addEventListener('touchstart', activatePane1, { passive: true });
                    pane2.addEventListener('pointerdown', activatePane2, { passive: true });
                    pane2.addEventListener('touchstart', activatePane2, { passive: true });
                    pane2.addEventListener('scroll', () => {
                        if (activeParallelPane !== 'pane2' && Date.now() > suppressPaneActiveOnScrollUntil) {
                            setActiveParallelPane('pane2');
                        }
                    }, { passive: true });
                }

                const applyInitialPaneScroll = () => {
                    suppressPaneActiveOnScrollUntil = Date.now() + 180;
                    if (window.scrollY > 0) window.scrollTo(0, 0);
                    if (vStart !== null) {
                        const el = pane1.querySelector('#target');
                        if (el) {
                            pane1.scrollTop = Math.max(0, el.offsetTop - pane1.clientHeight / 2 + el.clientHeight / 2);
                        }
                        if (syncParallel) {
                            const p2Target = pane2ByVNum.get(String(vStart));
                            if (p2Target) {
                                const top2 = Math.max(0, p2Target.offsetTop - pane2.clientHeight / 2 + p2Target.clientHeight / 2);
                                lastProgrammaticTop2 = top2;
                                pane2.scrollTop = top2;
                            }
                        }
                    } else if (pendingRotateAnchor && syncParallel) {
                        const anchor = pendingRotateAnchor;
                        pendingRotateAnchor = null;
                        const el1 = pane1ByVNum.get(String(anchor.vNum));
                        if (el1) {
                            const top1 = Math.max(0, el1.offsetTop + anchor.ratio * el1.offsetHeight);
                            lastProgrammaticTop1 = top1;
                            pane1.scrollTop = top1;
                        }
                        const el2 = pane2ByVNum.get(String(anchor.vNum));
                        if (el2) {
                            const top2 = Math.max(0, el2.offsetTop + anchor.ratio * el2.offsetHeight);
                            lastProgrammaticTop2 = top2;
                            pane2.scrollTop = top2;
                        }
                    } else {
                        const savedScroll = parseInt(localStorage.getItem('lastBibleScroll') || '0', 10);
                        if (savedScroll > 0) {
                            const lastVerse1 = pane1Items[pane1Items.length - 1];
                            const maxSafeScroll = lastVerse1 ? Math.max(0, lastVerse1.offsetTop) : savedScroll;
                            pane1.scrollTop = Math.min(savedScroll, maxSafeScroll);
                            if (syncParallel) {
                                syncScrollBetweenPanes(pane1, pane2);
                            }
                        }
                    }

                    if (!syncParallel && p2vStart !== null) {
                        const p2V = pane2ByVNum.get(String(p2vStart));
                        if (p2V) {
                            pane2.scrollTop = Math.max(0, p2V.offsetTop - pane2.clientHeight / 2 + p2V.clientHeight / 2);
                        }
                    }
                };

                applyInitialPaneScroll();
                syncActivePaneVisuals();
                requestAnimationFrame(syncMobileParallelArrowsPosition);
                hasRenderedChapterOnce = true;
                reconcileVerseSelectionAfterRender();
                if (animDir1) playTransitionAnim(pane1, animDir1);
                if (animDir2) playTransitionAnim(pane2, animDir2);
                else if (animDir1 && syncParallel) playTransitionAnim(pane2, animDir1);
                requestAnimationFrame(() => {
                    if (token === renderRequestToken) {
                        if (window.scrollY > 0) window.scrollTo(0, 0);
                        if (syncParallel) {
                            const info = getTopVisibleVerseInfo(pane1, pane1Items);
                            if (!info && pane1.scrollTop > 0) {
                                const lastVerse1 = pane1Items[pane1Items.length - 1];
                                if (lastVerse1) {
                                    pane1.scrollTop = Math.max(0, lastVerse1.offsetTop);
                                    syncScrollBetweenPanes(pane1, pane2);
                                }
                            }
                        }
                    }
                });
            }
        })
        .catch(() => {
            if (token !== renderRequestToken || !readerLayoutEl) return;
            readerLayoutEl.innerHTML = `<div style="text-align:center; padding:40px; opacity:0.6;">${uiCfg.loadError}</div>`;
        });
}

// 9. ОНОВЛЕННЯ ПОЗИЦІЇ ЧИТАННЯ
function openRefInPlace(nextRef, nextLang, pushHistory, transitionDir, fromNavMenu) {
    const targetLang = normalizeLang(nextLang || currentLang);
    const parsed = parseRefString(nextRef);
    if (!parsed.bookName) return;

    try {
        if (fromNavMenu === true) localStorage.setItem('navMenuRef1', parsed.fullRef);
        else localStorage.removeItem('navMenuRef1');
    } catch (e) {}

    fullRef = parsed.fullRef;
    bookName = parsed.bookName;
    chapterNum = parsed.chapterNum;
    vStart = parsed.vStart;
    vEnd = parsed.vEnd;
    currentLang = targetLang;
    pendingChapterTransition = transitionDir || 'fade';
    if (isIndependentParallel()) {
        activeParallelPane = 'pane1';
        localStorage.setItem('activeParallelPane', 'pane1');
    }

    localStorage.setItem('lastBibleRef', fullRef);
    localStorage.setItem('lastBibleLang', currentLang);
    localStorage.setItem('lastBibleScroll', '0');
    recordRecentView(fullRef, currentLang, true);
    if (window.AppStateStore) window.AppStateStore.persistNow();

    if (pushHistory) {
        const nextUrl = `?ref=${encodeURIComponent(fullRef)}&lang=${currentLang}`;
        history.pushState({ ref: fullRef, lang: currentLang }, '', nextUrl);
    }

    if (vStart === null) {
        window.scrollTo(0, 0);
    }
    renderAll();
}

function openPane2Ref(nextRef, nextLang, transitionDir, fromNavMenu) {
    const targetLang = normalizeLang(nextLang || parallelLang);
    const parsed = parseRefString(nextRef);
    if (!parsed.bookName) return;

    try {
        if (fromNavMenu === true) localStorage.setItem('navMenuRef2', parsed.fullRef);
        else localStorage.removeItem('navMenuRef2');
    } catch (e) {}

    parallelLang = targetLang;
    parallelRef = parsed.fullRef;
    pendingPane2Transition = transitionDir || 'fade';
    if (isIndependentParallel()) {
        activeParallelPane = 'pane2';
        localStorage.setItem('activeParallelPane', 'pane2');
    }
    localStorage.setItem('parallelLang', parallelLang);
    localStorage.setItem('parallelRef', parallelRef);
    if (!syncParallel) {
        recordRecentView(parallelRef, parallelLang, true);
    }
    if (window.AppStateStore) window.AppStateStore.persistNow();
    if (window.location.search && window.history && typeof window.history.replaceState === 'function') {
        window.history.replaceState(null, '', window.location.pathname);
    }
    renderAll();
}

window.addEventListener('popstate', () => {
    const params = new URLSearchParams(window.location.search);
    const refParam = params.get('ref');
    const langParam = params.get('lang') || currentLang;
    if (isNavModalOpen()) closeNavModal();
    if (isRecentHistoryModalOpen()) closeRecentHistoryModal();
    if (isBookmarksModalOpen()) closeBookmarksModal();
    if (isNotesModalOpen()) closeNotesModal();
    if (isNoteEditorModalOpen()) closeNoteEditorModal();
    closeAllMenus();
    if (refParam) {
        openRefInPlace(decodeURIComponent(refParam).replace(/\+/g, ' '), langParam, false);
    }
});

// 10. КЕРУВАННЯ МЕНЮ ТА ДРОПДАУНАМИ
function closeAppMenu() {
    if (readingPlanSublist) readingPlanSublist.classList.remove('open');
    if (readingPlanBtn) readingPlanBtn.setAttribute('aria-expanded', 'false');
    if (uiLangList) uiLangList.classList.remove('open');
    if (uiLangBtn) uiLangBtn.setAttribute('aria-expanded', 'false');
    if (nightModeSublist) nightModeSublist.classList.remove('open');
    if (nightModeBtn) nightModeBtn.setAttribute('aria-expanded', 'false');
    if (toolbarModeSublist) toolbarModeSublist.classList.remove('open');
    if (toolbarModeBtn) toolbarModeBtn.setAttribute('aria-expanded', 'false');
    const accSub = document.getElementById('accountSyncSublist');
    const accBtn = document.getElementById('accountSyncBtn');
    if (accSub) accSub.classList.remove('open');
    if (accBtn) accBtn.setAttribute('aria-expanded', 'false');
    if (appMenu) appMenu.classList.remove('open');
    if (menuBtn) menuBtn.setAttribute('aria-expanded', 'false');
}
window.closeAppMenu = closeAppMenu;

function closeLangMenus() {
    [
        [langMenu, langBtn],
        [lang2Menu, lang2Btn]
    ].forEach(([menu, btn]) => {
        if (menu) menu.classList.remove('open');
        if (btn) btn.setAttribute('aria-expanded', 'false');
    });
}

function closeAllMenus() {
    closeAppMenu();
    closeLangMenus();
    closeSimpleSheets();
}

function syncNightModeMenuUI() {
    const activeMode = window.BibleTheme ? window.BibleTheme.getMode() : (localStorage.getItem('nightMode') || 'light');
    if (nightModeSublist) {
        nightModeSublist.querySelectorAll('.app-menu-subbtn').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.nightmode === activeMode);
        });
    }
    if (simpleThemeRow) {
        simpleThemeRow.querySelectorAll('.simple-seg-btn').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.nightmode === activeMode);
        });
    }
}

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
function syncToolbarModeUI() {
    const activeMode = getToolbarMode();
    if (toolbarModeSublist) {
        toolbarModeSublist.querySelectorAll('.app-menu-subbtn').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.toolbarmode === activeMode);
        });
    }
    if (simpleToolbarModeRow) {
        simpleToolbarModeRow.querySelectorAll('.simple-seg-btn').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.toolbarmode === activeMode);
        });
    }
}
function applyToolbarMode(mode) {
    const valid = mode === 'simple' ? 'simple' : 'detailed';
    document.documentElement.dataset.toolbarMode = valid;
    syncToolbarModeUI();
    if (valid !== 'simple') {
        closeSimpleSheets();
    } else if (typeof syncSimpleBottomNavHighlight === 'function') {
        syncSimpleBottomNavHighlight();
    }
    positionTodayReadingPopup();
    requestAnimationFrame(() => {
        syncMobileParallelArrowsPosition();
        positionTodayReadingPopup();
    });
}

let activeSimpleSheetEl = null;
function isSimpleSheetOpen() {
    return Boolean(activeSimpleSheetEl && activeSimpleSheetEl.classList.contains('open'));
}
function syncSimpleBottomNavHighlight() {
    const navOpen = isNavModalOpen();
    if (refHeaderEl) {
        refHeaderEl.classList.toggle('active', navOpen);
        refHeaderEl.setAttribute('aria-expanded', navOpen ? 'true' : 'false');
    }
    const savedOpen = Boolean(
        (simpleFavoritesSheet && simpleFavoritesSheet.classList.contains('open')) ||
        isBookmarksModalOpen() ||
        isNotesModalOpen() ||
        isRecentHistoryModalOpen() ||
        isOpenPlanModalOpen() ||
        isCreatePlanModalOpen() ||
        isPlanProgressModalOpen() ||
        isStartPlanModalOpen() ||
        isDeletePlanModalOpen() ||
        isExportPlanModalOpen() ||
        isFinishPlanModalOpen()
    );
    const aboutModalEl = document.getElementById('aboutModal');
    const helpModalEl = document.getElementById('helpModal');
    const viewOpen = Boolean(
        (simpleAppearanceSheet && simpleAppearanceSheet.classList.contains('open')) ||
        (aboutModalEl && aboutModalEl.style.display === 'flex') ||
        (helpModalEl && helpModalEl.style.display === 'flex')
    );
    const assistantOpen = isReaderAssistantModalOpen();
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
    if (simpleNavReadBtn) {
        simpleNavReadBtn.classList.toggle('active', !savedOpen && !viewOpen && !assistantOpen);
    }
}
window.syncSimpleBottomNavHighlight = syncSimpleBottomNavHighlight;
function closeSimpleSheets() {
    if (simpleFavoritesSheet) simpleFavoritesSheet.classList.remove('open');
    if (simpleAppearanceSheet) simpleAppearanceSheet.classList.remove('open');
    if (simpleSheetBackdrop) simpleSheetBackdrop.classList.remove('open');
    activeSimpleSheetEl = null;
    syncSimpleBottomNavHighlight();
}
function openSimpleSheet(sheetEl) {
    if (!sheetEl) return;
    const alreadyOpen = sheetEl.classList.contains('open');
    closeSimpleSheets();
    if (alreadyOpen) return;
    closeAppMenu();
    closeLangMenus();
    if (sheetEl === simpleFavoritesSheet && typeof syncReadingPlanUI === 'function') {
        syncReadingPlanUI();
    }
    if (sheetEl === simpleAppearanceSheet && typeof syncSimpleQuickAccessUI === 'function') {
        syncSimpleQuickAccessUI();
    }
    if (simpleSheetBackdrop) simpleSheetBackdrop.classList.add('open');
    sheetEl.classList.add('open');
    activeSimpleSheetEl = sheetEl;
    syncSimpleBottomNavHighlight();
}

if (menuBtn && appMenu) {
    menuBtn.onclick = (e) => {
        e.stopPropagation();
        closeLangMenus();
        const isOpen = appMenu.classList.toggle('open');
        menuBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
        if (!isOpen) {
            if (readingPlanSublist) {
                readingPlanSublist.classList.remove('open');
                if (readingPlanBtn) readingPlanBtn.setAttribute('aria-expanded', 'false');
            }
            if (uiLangList) {
                uiLangList.classList.remove('open');
                if (uiLangBtn) uiLangBtn.setAttribute('aria-expanded', 'false');
            }
            if (nightModeSublist) {
                nightModeSublist.classList.remove('open');
                if (nightModeBtn) nightModeBtn.setAttribute('aria-expanded', 'false');
            }
            if (toolbarModeSublist) {
                toolbarModeSublist.classList.remove('open');
                if (toolbarModeBtn) toolbarModeBtn.setAttribute('aria-expanded', 'false');
            }
        }
    };
    appMenu.addEventListener('click', (e) => e.stopPropagation());
}

if (readingPlanBtn && readingPlanSublist) {
    readingPlanBtn.onclick = () => {
        const isOpen = readingPlanSublist.classList.toggle('open');
        readingPlanBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
        if (isOpen) {
            if (uiLangList) {
                uiLangList.classList.remove('open');
                if (uiLangBtn) uiLangBtn.setAttribute('aria-expanded', 'false');
            }
            if (nightModeSublist) {
                nightModeSublist.classList.remove('open');
                if (nightModeBtn) nightModeBtn.setAttribute('aria-expanded', 'false');
            }
        }
    };
}

if (openPlanBtn) {
    openPlanBtn.onclick = () => {
        closeAppMenu();
        openOpenPlanModal();
    };
}

if (createPlanBtn) {
    createPlanBtn.onclick = () => {
        closeAppMenu();
        openCreatePlanModal();
    };
}

if (planProgressBtn) {
    planProgressBtn.onclick = () => {
        if (planProgressBtn.disabled) return;
        closeAppMenu();
        openPlanProgressModal();
    };
}

if (readTodayBtn) {
    readTodayBtn.onclick = () => {
        if (readTodayBtn.disabled) return;
        closeAppMenu();
        openTodayReading();
    };
}

if (recentHistoryBtn) {
    recentHistoryBtn.onclick = () => {
        closeAppMenu();
        openRecentHistoryModal();
    };
}

if (recentHistoryCloseBtn) {
    recentHistoryCloseBtn.onclick = closeRecentHistoryModal;
}

if (recentHistoryModal) {
    recentHistoryModal.addEventListener('click', (e) => {
        if (e.target === recentHistoryModal) closeRecentHistoryModal();
    });
}

if (historyTabLocalBtn) {
    historyTabLocalBtn.onclick = () => {
        if (activeHistoryTab === 'local') return;
        activeHistoryTab = 'local';
        syncHistoryTabsUI();
        renderRecentHistoryModal();
        if (recentHistoryModalBody) recentHistoryModalBody.scrollTop = 0;
    };
}

if (historyTabOthersBtn) {
    historyTabOthersBtn.onclick = () => {
        if (activeHistoryTab === 'others') return;
        activeHistoryTab = 'others';
        syncHistoryTabsUI();
        renderRecentHistoryModal();
        if (recentHistoryModalBody) recentHistoryModalBody.scrollTop = 0;
    };
}

if (bookmarksMenuBtn) {
    bookmarksMenuBtn.onclick = () => {
        closeAppMenu();
        openBookmarksModal();
    };
}

if (bookmarksCloseBtn) {
    bookmarksCloseBtn.onclick = closeBookmarksModal;
}

if (bookmarksModal) {
    bookmarksModal.addEventListener('click', (e) => {
        if (e.target === bookmarksModal) closeBookmarksModal();
    });
}

if (notesMenuBtn) {
    notesMenuBtn.onclick = () => {
        closeAppMenu();
        openNotesModal();
    };
}

if (notesCloseBtn) {
    notesCloseBtn.onclick = closeNotesModal;
}

if (notesModal) {
    notesModal.addEventListener('click', (e) => {
        if (e.target === notesModal) closeNotesModal();
    });
}

if (noteEditorCloseBtn) {
    noteEditorCloseBtn.onclick = closeNoteEditorModal;
}
if (noteEditorTitle) {
    noteEditorTitle.addEventListener('click', () => {
        if (!activeNoteEditor || !activeNoteEditor.ref) return;
        if (activeNoteEditor.mode !== 'view') return;
        const targetRef = activeNoteEditor.ref;
        const targetLang = activeNoteEditor.lang;
        closeNoteEditorModal();
        if (isNotesModalOpen()) closeNotesModal();
        if (isIndependentParallel() && getEffectiveActivePane() === 'pane2') {
            openPane2Ref(targetRef, targetLang);
        } else {
            openRefInPlace(targetRef, targetLang, true);
        }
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
        const uiCfg = LANG_CONFIG[window.currentUILang] || LANG_CONFIG.ukr;
        const ok = await copyTextToClipboard(existing.text);
        if (ok) showCopiedNotice(uiCfg.copied);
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
if (noteEditorModal) {
    noteEditorModal.addEventListener('click', (e) => {
        if (e.target === noteEditorModal) closeNoteEditorModal();
    });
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
if (noteEditorSaveBtn) {
    noteEditorSaveBtn.addEventListener('click', saveActiveNoteEditor);
}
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

if (uiLangBtn && uiLangList) {
    uiLangBtn.onclick = () => {
        const isOpen = uiLangList.classList.toggle('open');
        uiLangBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
        if (isOpen) {
            if (readingPlanSublist) {
                readingPlanSublist.classList.remove('open');
                if (readingPlanBtn) readingPlanBtn.setAttribute('aria-expanded', 'false');
            }
            if (nightModeSublist) {
                nightModeSublist.classList.remove('open');
                if (nightModeBtn) nightModeBtn.setAttribute('aria-expanded', 'false');
            }
        }
    };
    uiLangList.querySelectorAll('.app-menu-subbtn').forEach(btn => {
        btn.onclick = () => {
            const nextUILang = normalizeLang(btn.dataset.uilang);
            localStorage.setItem('uiLang', nextUILang);
            if (window.AppStateStore) window.AppStateStore.persistNow();
            applyReaderUILanguage(nextUILang);
            if (uiLangList) uiLangList.classList.remove('open');
            uiLangBtn.setAttribute('aria-expanded', 'false');
        };
    });
}

if (nightModeBtn && nightModeSublist) {
    nightModeBtn.onclick = () => {
        const isOpen = nightModeSublist.classList.toggle('open');
        nightModeBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
        if (isOpen) {
            if (readingPlanSublist) {
                readingPlanSublist.classList.remove('open');
                if (readingPlanBtn) readingPlanBtn.setAttribute('aria-expanded', 'false');
            }
            if (uiLangList) {
                uiLangList.classList.remove('open');
                if (uiLangBtn) uiLangBtn.setAttribute('aria-expanded', 'false');
            }
        }
    };
    nightModeSublist.querySelectorAll('.app-menu-subbtn').forEach(btn => {
        btn.onclick = () => {
            const mode = btn.dataset.nightmode || 'light';
            if (window.BibleTheme) {
                window.BibleTheme.setMode(mode);
            } else {
                localStorage.setItem('nightMode', mode);
                if (window.AppStateStore) window.AppStateStore.persistNow();
            }
            syncNightModeMenuUI();
            if (nightModeSublist) nightModeSublist.classList.remove('open');
            nightModeBtn.setAttribute('aria-expanded', 'false');
        };
    });
    syncNightModeMenuUI();
}

if (toolbarModeBtn && toolbarModeSublist) {
    toolbarModeBtn.onclick = () => {
        const isOpen = toolbarModeSublist.classList.toggle('open');
        toolbarModeBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
        if (isOpen) {
            if (readingPlanSublist) {
                readingPlanSublist.classList.remove('open');
                if (readingPlanBtn) readingPlanBtn.setAttribute('aria-expanded', 'false');
            }
            if (uiLangList) {
                uiLangList.classList.remove('open');
                if (uiLangBtn) uiLangBtn.setAttribute('aria-expanded', 'false');
            }
            if (nightModeSublist) {
                nightModeSublist.classList.remove('open');
                if (nightModeBtn) nightModeBtn.setAttribute('aria-expanded', 'false');
            }
        }
    };
    toolbarModeSublist.querySelectorAll('.app-menu-subbtn').forEach(btn => {
        btn.onclick = () => {
            const mode = btn.dataset.toolbarmode === 'simple' ? 'simple' : 'detailed';
            localStorage.setItem(TOOLBAR_MODE_KEY, mode);
            if (window.AppStateStore) window.AppStateStore.persistNow();
            applyToolbarMode(mode);
            closeAppMenu();
        };
    });
    applyToolbarMode(getToolbarMode());
}

// Проста панель: обробники нижньої панелі, листів "Вибране" і "Вигляд", та ШІ-асистента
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
    const uiCfg = LANG_CONFIG[window.currentUILang] || LANG_CONFIG.ukr;
    const savedEnabled = isQuickSavedEnabled();
    const target = getSimpleQuickSavedTarget();
    const labels = {
        bookmarks: uiCfg.bookmarksBtnText,
        notes: uiCfg.notesBtnText,
        history: uiCfg.recentHistoryText,
        planProgress: uiCfg.planProgressText
    };
    if (simpleQuickAccessLabel) simpleQuickAccessLabel.innerText = uiCfg.simpleQuickAccessLabel;
    if (simpleQuickAccessHint) simpleQuickAccessHint.innerText = uiCfg.simpleQuickAccessHint;
    if (simpleQuickReadCheck) simpleQuickReadCheck.checked = isQuickReadEnabled();
    if (simpleQuickReadLabel) simpleQuickReadLabel.innerText = uiCfg.simpleQuickReadLabel;
    if (simpleQuickSearchCheck) simpleQuickSearchCheck.checked = isQuickSearchEnabled();
    if (simpleQuickSearchLabel) simpleQuickSearchLabel.innerText = uiCfg.simpleQuickSearchLabel;
    if (simpleQuickSavedCheck) simpleQuickSavedCheck.checked = savedEnabled;
    if (simpleQuickSavedSub) simpleQuickSavedSub.classList.toggle('hidden', !savedEnabled);
    if (simpleQuickSavedLabel) {
        simpleQuickSavedLabel.innerText = `${uiCfg.simpleQuickSavedLabel} — ${labels[target] || uiCfg.bookmarksBtnText}`;
    }
    if (simpleQuickViewCheck) simpleQuickViewCheck.checked = isQuickViewEnabled();
    if (simpleQuickViewLabel) simpleQuickViewLabel.innerText = uiCfg.simpleQuickViewLabel;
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
function navigateToSearchPage(targetUrl) {
    saveCurrentScroll(false);
    if (window.AppStateStore && typeof window.AppStateStore.flushAndNavigate === 'function') {
        window.AppStateStore.flushAndNavigate(targetUrl);
    } else {
        window.location.href = targetUrl;
    }
}
function openQuickSavedTarget() {
    closeSimpleSheets();
    const target = getSimpleQuickSavedTarget();
    if (target === 'notes') {
        openNotesModal();
    } else if (target === 'history') {
        openRecentHistoryModal();
    } else if (target === 'planProgress') {
        if (typeof syncReadingPlanUI === 'function') syncReadingPlanUI();
        if (simplePlanProgressBtn && !simplePlanProgressBtn.disabled) {
            openPlanProgressModal();
        } else {
            openSimpleSheet(simpleFavoritesSheet);
        }
    } else {
        openBookmarksModal();
    }
}
function toggleParallelFromQuickAccess() {
    closeSimpleSheets();
    parallelMode = !parallelMode;
    localStorage.setItem('parallelMode', parallelMode ? '1' : '0');
    if (parallelMode && syncParallel) {
        const book2 = getTranslatedBookName(bookName, parallelLang);
        parallelRef = `${book2} ${chapterNum}`;
        localStorage.setItem('parallelRef', parallelRef);
    }
    if (window.AppStateStore) window.AppStateStore.persistNow();
    renderAll();
    const uiCfg = LANG_CONFIG[window.currentUILang] || LANG_CONFIG.ukr;
    showCopiedNotice(parallelMode ? uiCfg.quickParallelOn : uiCfg.quickParallelOff);
}

bindSimpleQuickAccess(
    simpleNavReadBtn,
    isQuickReadEnabled,
    () => closeSimpleSheets(),
    () => {
        closeSimpleSheets();
        const targetPane = getEffectiveActivePane();
        const targetLang = targetPane === 'pane2' ? parallelLang : currentLang;
        ensureBibleData(targetLang)
            .then(() => openNavModal(targetPane))
            .catch(() => {});
    }
);
bindSimpleQuickAccess(
    simpleNavSearchBtn,
    isQuickSearchEnabled,
    () => {
        closeSimpleSheets();
        navigateToSearchPage('search.html');
    },
    () => {
        closeSimpleSheets();
        navigateToSearchPage('search.html?openModal=range');
    }
);
bindSimpleQuickAccess(
    simpleNavSavedBtn,
    isQuickSavedEnabled,
    () => openSimpleSheet(simpleFavoritesSheet),
    openQuickSavedTarget
);
bindSimpleQuickAccess(
    simpleNavViewBtn,
    isQuickViewEnabled,
    () => openSimpleSheet(simpleAppearanceSheet),
    toggleParallelFromQuickAccess
);
if (simpleReadTodayBtn) {
    simpleReadTodayBtn.onclick = () => {
        if (simpleReadTodayBtn.disabled) return;
        closeSimpleSheets();
        openTodayReading();
    };
}
if (simpleBookmarksBtn) {
    simpleBookmarksBtn.onclick = () => {
        closeSimpleSheets();
        openBookmarksModal();
    };
}
if (simpleNotesBtn) {
    simpleNotesBtn.onclick = () => {
        closeSimpleSheets();
        openNotesModal();
    };
}
if (simpleHistoryBtn) {
    simpleHistoryBtn.onclick = () => {
        closeSimpleSheets();
        openRecentHistoryModal();
    };
}
if (simplePlanProgressBtn) {
    simplePlanProgressBtn.onclick = () => {
        if (simplePlanProgressBtn.disabled) return;
        closeSimpleSheets();
        openPlanProgressModal();
    };
}
if (simpleOpenPlanBtn) {
    simpleOpenPlanBtn.onclick = () => {
        closeSimpleSheets();
        openOpenPlanModal();
    };
}
if (simpleCreatePlanBtn) {
    simpleCreatePlanBtn.onclick = () => {
        closeSimpleSheets();
        openCreatePlanModal();
    };
}
if (simpleParallelCheckbox) {
    simpleParallelCheckbox.onchange = () => {
        parallelMode = Boolean(simpleParallelCheckbox.checked);
        localStorage.setItem('parallelMode', parallelMode ? '1' : '0');
        if (parallelMode && syncParallel) {
            const book2 = getTranslatedBookName(bookName, parallelLang);
            parallelRef = `${book2} ${chapterNum}`;
            localStorage.setItem('parallelRef', parallelRef);
        }
        if (window.AppStateStore) window.AppStateStore.persistNow();
        renderAll();
    };
}
if (simpleSyncParallelCheckbox) {
    simpleSyncParallelCheckbox.onchange = () => {
        syncParallel = Boolean(simpleSyncParallelCheckbox.checked);
        localStorage.setItem('syncParallel', syncParallel ? '1' : '0');
        if (syncParallel) {
            const translatedBook2 = getTranslatedBookName(bookName, parallelLang);
            parallelRef = `${translatedBook2} ${chapterNum}`;
            localStorage.setItem('parallelRef', parallelRef);
        } else {
            const translatedBook2 = getTranslatedBookName(bookName, parallelLang);
            if (!parallelRef || !parseRefString(parallelRef).bookName) {
                parallelRef = `${translatedBook2} ${chapterNum}`;
                localStorage.setItem('parallelRef', parallelRef);
            }
        }
        if (window.AppStateStore) window.AppStateStore.persistNow();
        renderAll();
    };
}
if (simpleTextLangRow) {
    simpleTextLangRow.querySelectorAll('.simple-seg-btn[data-lang]').forEach(btn => {
        btn.onclick = () => {
            const nextLang = normalizeLang(btn.dataset.lang);
            if (isIndependentParallel()) setActiveParallelPane('pane1');
            if (nextLang === currentLang) return;
            const translatedBook = getTranslatedBookName(bookName, nextLang);
            const versePart = vStart !== null ? `:${vStart}${vEnd !== vStart ? '-' + vEnd : ''}` : '';
            openRefInPlace(`${translatedBook} ${chapterNum}${versePart}`, nextLang, true);
        };
    });
}
if (simpleLang2Row) {
    simpleLang2Row.querySelectorAll('.simple-seg-btn[data-lang2]').forEach(btn => {
        btn.onclick = () => {
            if (!parallelMode) return;
            const nextLang = normalizeLang(btn.dataset.lang2);
            if (isIndependentParallel()) setActiveParallelPane('pane2');
            if (nextLang === parallelLang) return;
            parallelLang = nextLang;
            localStorage.setItem('parallelLang', parallelLang);
            if (!syncParallel) {
                const p2Parsed = parseRefString(parallelRef);
                const translated = getTranslatedBookName(p2Parsed.bookName || bookName, parallelLang);
                const vPart = p2Parsed.vStart !== null ? `:${p2Parsed.vStart}${p2Parsed.vEnd !== p2Parsed.vStart ? '-' + p2Parsed.vEnd : ''}` : '';
                parallelRef = `${translated} ${p2Parsed.chapterNum}${vPart}`;
                localStorage.setItem('parallelRef', parallelRef);
                recordRecentView(parallelRef, parallelLang, true);
            }
            if (window.AppStateStore) window.AppStateStore.persistNow();
            renderAll();
        };
    });
}
if (simpleSwapLangsBtn) {
    simpleSwapLangsBtn.onclick = () => swapParallelLanguages();
}
if (simpleFontSizeRange) {
    const defaultSize = window.innerWidth <= 768 ? '19' : '22';
    const savedSize = localStorage.getItem('readerFontSize') || defaultSize;
    applyReaderFontSize(savedSize);
    simpleFontSizeRange.oninput = () => {
        applyReaderFontSize(simpleFontSizeRange.value);
        localStorage.setItem('readerFontSize', simpleFontSizeRange.value);
        if (window.AppStateStore) window.AppStateStore.schedulePersist(150);
    };
    simpleFontSizeRange.onchange = () => {
        localStorage.setItem('readerFontSize', simpleFontSizeRange.value);
        if (window.AppStateStore) window.AppStateStore.persistNow();
    };
}
if (simpleThemeRow) {
    simpleThemeRow.querySelectorAll('.simple-seg-btn').forEach(btn => {
        btn.onclick = () => {
            const mode = btn.dataset.nightmode || 'light';
            if (window.BibleTheme) {
                window.BibleTheme.setMode(mode);
            } else {
                localStorage.setItem('nightMode', mode);
                if (window.AppStateStore) window.AppStateStore.persistNow();
            }
            syncNightModeMenuUI();
        };
    });
}
if (simpleUiLangRow) {
    simpleUiLangRow.querySelectorAll('.simple-seg-btn').forEach(btn => {
        btn.onclick = () => {
            const nextUILang = normalizeLang(btn.dataset.uilang);
            localStorage.setItem('uiLang', nextUILang);
            if (window.AppStateStore) window.AppStateStore.persistNow();
            applyReaderUILanguage(nextUILang);
        };
    });
}
if (simpleToolbarModeRow) {
    simpleToolbarModeRow.querySelectorAll('.simple-seg-btn').forEach(btn => {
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
syncSimpleQuickAccessUI();
if (simpleAboutBtn) {
    simpleAboutBtn.onclick = () => {
        closeSimpleSheets();
        if (typeof window.openAboutModal === 'function') {
            window.openAboutModal();
        }
    };
}

let readerAssistantBusy = false;
let readerAssistantAbortController = null;

function isReaderAssistantModalOpen() {
    return Boolean(readerAssistantModal && readerAssistantModal.classList.contains('open'));
}
function setReaderAssistantNotice(message, isError) {
    if (!readerAssistantNotice) return;
    if (!message) {
        readerAssistantNotice.textContent = '';
        readerAssistantNotice.classList.remove('visible', 'error');
        return;
    }
    readerAssistantNotice.textContent = message;
    readerAssistantNotice.classList.add('visible');
    readerAssistantNotice.classList.toggle('error', Boolean(isError));
}
function syncReaderAssistantConnectivityUI() {
    const offline = navigator.onLine === false;
    const uiCfg = LANG_CONFIG[window.currentUILang] || LANG_CONFIG.ukr;
    if (readerAssistantInput) readerAssistantInput.disabled = offline || readerAssistantBusy;
    if (readerAssistantSubmitBtn) readerAssistantSubmitBtn.disabled = offline || readerAssistantBusy;
    if (offline) {
        setReaderAssistantNotice(uiCfg.assistantOfflineNotice, false);
    } else if (readerAssistantNotice && readerAssistantNotice.textContent === uiCfg.assistantOfflineNotice) {
        setReaderAssistantNotice('', false);
    }
}
function syncReaderAssistantModalOffset() {
    if (!readerAssistantModal) return;
    const isSimple = document.documentElement.dataset.toolbarMode === 'simple';
    const headerEl = isSimple ? document.querySelector('.header') : null;
    const bottom = headerEl ? Math.max(0, Math.round(headerEl.getBoundingClientRect().bottom)) : 0;
    const offset = (bottom > 0 && bottom <= 200 ? bottom : 45) + 20;
    readerAssistantModal.style.setProperty('--assistant-top-offset', `${offset}px`);
    readerAssistantModal.style.paddingTop = `${offset}px`;
    readerAssistantModal.style.alignItems = 'flex-start';
}
window.addEventListener('resize', () => {
    if (isReaderAssistantModalOpen()) syncReaderAssistantModalOffset();
});
function openReaderAssistantModal() {
    if (!readerAssistantModal) return;
    closeSimpleSheets();
    closeAllMenus();
    const uiCfg = LANG_CONFIG[window.currentUILang] || LANG_CONFIG.ukr;
    setReaderAssistantNotice('', false);
    syncReaderAssistantConnectivityUI();
    if (readerAssistantSubmitBtn) {
        readerAssistantSubmitBtn.innerText = readerAssistantBusy ? uiCfg.assistantLoading : uiCfg.assistantSubmit;
    }
    syncReaderAssistantModalOffset();
    readerAssistantModal.classList.add('open');
    document.body.style.overflow = 'hidden';
    syncSimpleBottomNavHighlight();
    if (readerAssistantInput && navigator.onLine !== false && !readerAssistantBusy) {
        requestAnimationFrame(() => readerAssistantInput.focus());
    }
}
function closeReaderAssistantModal() {
    if (!readerAssistantModal) return;
    if (readerAssistantAbortController) {
        readerAssistantAbortController.abort();
        readerAssistantAbortController = null;
    }
    readerAssistantBusy = false;
    const uiCfg = LANG_CONFIG[window.currentUILang] || LANG_CONFIG.ukr;
    if (readerAssistantSubmitBtn) readerAssistantSubmitBtn.innerText = uiCfg.assistantSubmit;
    syncReaderAssistantConnectivityUI();
    readerAssistantModal.classList.remove('open');
    document.body.style.overflow = '';
    syncSimpleBottomNavHighlight();
}
function appendHighlightedVerseHtml(parent, text, words) {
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
function resolveReaderAssistantEntries(items, allowedSet) {
    const data = bibleDataCache[currentLang] || {};
    const resolved = [];
    const seenRefs = new Set();
    for (const item of (Array.isArray(items) ? items : [])) {
        if (!item || typeof item !== 'object') continue;
        const bookIndex = Number(item.bookIndex);
        const chapter = Number(item.chapter);
        const verseStart = Number(item.verseStart);
        const rawEnd = item.verseEnd !== undefined && item.verseEnd !== null ? Number(item.verseEnd) : verseStart;
        if (!Number.isInteger(bookIndex) || bookIndex < 0 || bookIndex >= BOOKS.length) continue;
        if (allowedSet && !allowedSet.has(bookIndex)) continue;
        if (!Number.isInteger(chapter) || chapter < 1) continue;
        if (!Number.isInteger(verseStart) || verseStart < 1) continue;
        const verseEnd = Number.isInteger(rawEnd) && rawEnd >= verseStart ? Math.min(rawEnd, verseStart + 10) : verseStart;
        const bName = BOOKS[bookIndex][currentLang];
        if (!bName) continue;
        for (let v = verseStart; v <= verseEnd; v++) {
            const ref = `${bName} ${chapter}:${v}`;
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
if (simpleNavAssistantBtn) {
    simpleNavAssistantBtn.onclick = (e) => {
        e.stopPropagation();
        if (isReaderAssistantModalOpen()) closeReaderAssistantModal();
        else openReaderAssistantModal();
    };
}
if (readerAssistantCloseBtn) readerAssistantCloseBtn.onclick = closeReaderAssistantModal;
if (readerAssistantCancelBtn) readerAssistantCancelBtn.onclick = closeReaderAssistantModal;
if (readerAssistantModal) {
    readerAssistantModal.addEventListener('click', (e) => {
        if (e.target === readerAssistantModal) closeReaderAssistantModal();
    });
}
if (readerAssistantInput) {
    readerAssistantInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            if (readerAssistantForm && typeof readerAssistantForm.requestSubmit === 'function') {
                readerAssistantForm.requestSubmit();
            } else if (readerAssistantForm) {
                readerAssistantForm.dispatchEvent(new Event('submit', { cancelable: true }));
            }
        }
    });
}
if (readerAssistantForm) {
    readerAssistantForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        if (readerAssistantBusy) return;
        const uiCfg = LANG_CONFIG[window.currentUILang] || LANG_CONFIG.ukr;
        if (navigator.onLine === false) {
            syncReaderAssistantConnectivityUI();
            return;
        }
        const query = readerAssistantInput ? readerAssistantInput.value.trim() : '';
        if (query.length < 2) {
            setReaderAssistantNotice(uiCfg.assistantTooShortNotice, true);
            if (readerAssistantInput) readerAssistantInput.focus();
            return;
        }
        readerAssistantBusy = true;
        setReaderAssistantNotice('', false);
        if (readerAssistantSubmitBtn) readerAssistantSubmitBtn.innerText = uiCfg.assistantLoading;
        syncReaderAssistantConnectivityUI();

        const controller = new AbortController();
        readerAssistantAbortController = controller;
        const timeoutId = setTimeout(() => controller.abort(), 45000);

        try {
            let allowedBooks = null;
            let allowedSet = null;
            try {
                const rawRange = localStorage.getItem('searchRangeBooks');
                if (rawRange) {
                    const parsedRange = JSON.parse(rawRange);
                    if (Array.isArray(parsedRange) && parsedRange.length > 0 && parsedRange.length < BOOKS.length) {
                        allowedBooks = parsedRange.filter(n => Number.isInteger(n) && n >= 0 && n < BOOKS.length);
                        if (allowedBooks.length > 0) allowedSet = new Set(allowedBooks);
                    }
                }
            } catch (err) {}

            const response = await fetch('/api/assistant', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ query, lang: currentLang, allowedBooks }),
                signal: controller.signal
            });
            clearTimeout(timeoutId);

            if (response.status === 401 || response.status === 403 || response.status === 404 || response.status === 405 || response.status === 503) {
                setReaderAssistantNotice(uiCfg.assistantUnavailableNotice, true);
                return;
            }
            if (response.status === 429) {
                setReaderAssistantNotice(uiCfg.assistantRateLimitNotice, true);
                return;
            }
            const payload = await response.json().catch(() => null);
            if (!response.ok || !payload || !Array.isArray(payload.results)) {
                setReaderAssistantNotice(uiCfg.assistantErrorNotice, true);
                return;
            }

            await ensureBibleData(currentLang);
            const entries = resolveReaderAssistantEntries(payload.results, allowedSet);
            if (entries.length === 0) {
                setReaderAssistantNotice(uiCfg.assistantNoResultsNotice, false);
                return;
            }

            const container = document.createElement('div');
            entries.forEach(entry => {
                const div = document.createElement('div');
                div.className = 'verse';
                const refSpan = document.createElement('span');
                refSpan.className = 'ref';
                refSpan.textContent = entry.ref;
                div.appendChild(refSpan);
                div.appendChild(document.createTextNode(' '));
                appendHighlightedVerseHtml(div, entry.text, entry.highlightWords);
                container.appendChild(div);
            });

            saveCurrentScroll(false);
            localStorage.setItem('lastSearchScroll', '0');
            try {
                localStorage.setItem('lastSearchResults', container.innerHTML);
            } catch (err) {
                localStorage.removeItem('lastSearchResults');
            }
            localStorage.setItem('lastSearchQuery', '');
            localStorage.setItem('lastResultCount', String(entries.length));
            localStorage.setItem('lastSearchLang', currentLang);
            if (readerAssistantInput) readerAssistantInput.value = '';
            closeReaderAssistantModal();
            if (window.AppStateStore && typeof window.AppStateStore.flushAndNavigate === 'function') {
                window.AppStateStore.flushAndNavigate('search.html');
            } else {
                window.location.href = 'search.html';
            }
        } catch (err) {
            clearTimeout(timeoutId);
            if (err && err.name === 'AbortError') {
                if (isReaderAssistantModalOpen()) setReaderAssistantNotice(uiCfg.assistantErrorNotice, true);
            } else if (navigator.onLine === false) {
                setReaderAssistantNotice(uiCfg.assistantOfflineNotice, false);
            } else {
                setReaderAssistantNotice(uiCfg.assistantUnavailableNotice, true);
            }
        } finally {
            clearTimeout(timeoutId);
            if (readerAssistantAbortController === controller) readerAssistantAbortController = null;
            readerAssistantBusy = false;
            const activeCfg = LANG_CONFIG[window.currentUILang] || LANG_CONFIG.ukr;
            if (readerAssistantSubmitBtn) readerAssistantSubmitBtn.innerText = activeCfg.assistantSubmit;
            syncReaderAssistantConnectivityUI();
        }
    });
}
window.addEventListener('online', syncReaderAssistantConnectivityUI);
window.addEventListener('offline', syncReaderAssistantConnectivityUI);

if (syncParallelCheckbox) {
    syncParallelCheckbox.checked = syncParallel;
    syncParallelCheckbox.onchange = () => {
        syncParallel = syncParallelCheckbox.checked;
        localStorage.setItem('syncParallel', syncParallel ? '1' : '0');
        if (syncParallel) {
            const translatedBook2 = getTranslatedBookName(bookName, parallelLang);
            parallelRef = `${translatedBook2} ${chapterNum}`;
            localStorage.setItem('parallelRef', parallelRef);
        } else {
            const translatedBook2 = getTranslatedBookName(bookName, parallelLang);
            if (!parallelRef || !parseRefString(parallelRef).bookName) {
                parallelRef = `${translatedBook2} ${chapterNum}`;
                localStorage.setItem('parallelRef', parallelRef);
            }
        }
        if (window.AppStateStore) window.AppStateStore.persistNow();
        renderAll();
    };
}

if (aboutBtn) {
    aboutBtn.onclick = () => {
        closeAppMenu();
        if (typeof window.openAboutModal === 'function') {
            window.openAboutModal();
        }
    };
}

function bindPrimaryLangDropdown(btnEl, menuEl) {
    if (!btnEl || !menuEl) return;
    btnEl.onclick = (e) => {
        e.stopPropagation();
        const wasOpen = menuEl.classList.contains('open');
        closeAllMenus();
        if (!wasOpen) {
            menuEl.classList.add('open');
            btnEl.setAttribute('aria-expanded', 'true');
        }
    };
    menuEl.querySelectorAll('.lang-option').forEach(opt => {
        opt.onclick = (e) => {
            e.stopPropagation();
            const nextLang = normalizeLang(opt.dataset.lang);
            closeAllMenus();
            if (isIndependentParallel()) setActiveParallelPane('pane1');
            if (nextLang === currentLang) return;
            const translatedBook = getTranslatedBookName(bookName, nextLang);
            const versePart = vStart !== null ? `:${vStart}${vEnd !== vStart ? '-' + vEnd : ''}` : '';
            openRefInPlace(`${translatedBook} ${chapterNum}${versePart}`, nextLang, true);
        };
    });
}

bindPrimaryLangDropdown(langBtn, langMenu);

if (lang2Btn && lang2Menu) {
    lang2Btn.onclick = (e) => {
        e.stopPropagation();
        if (!parallelMode || lang2Btn.disabled) return;
        const wasOpen = lang2Menu.classList.contains('open');
        closeAllMenus();
        if (!wasOpen) {
            lang2Menu.classList.add('open');
            lang2Btn.setAttribute('aria-expanded', 'true');
        }
    };
    lang2Menu.querySelectorAll('.lang-option').forEach(opt => {
        opt.onclick = (e) => {
            e.stopPropagation();
            if (!parallelMode) return;
            const nextLang = normalizeLang(opt.dataset.lang);
            closeAllMenus();
            if (isIndependentParallel()) setActiveParallelPane('pane2');
            if (nextLang === parallelLang) return;
            parallelLang = nextLang;
            localStorage.setItem('parallelLang', parallelLang);
            if (!syncParallel) {
                const p2Parsed = parseRefString(parallelRef);
                const translated = getTranslatedBookName(p2Parsed.bookName || bookName, parallelLang);
                const vPart = p2Parsed.vStart !== null ? `:${p2Parsed.vStart}${p2Parsed.vEnd !== p2Parsed.vStart ? '-' + p2Parsed.vEnd : ''}` : '';
                parallelRef = `${translated} ${p2Parsed.chapterNum}${vPart}`;
                localStorage.setItem('parallelRef', parallelRef);
                recordRecentView(parallelRef, parallelLang, true);
            }
            if (window.AppStateStore) window.AppStateStore.persistNow();
            renderAll();
        };
    });
}

let parallelBtnTapTimer = null;

function swapParallelLanguages() {
    if (!parallelMode) return;
    if (currentLang === parallelLang) return;

    const prevLang1 = currentLang;
    const prevLang2 = parallelLang;
    currentLang = prevLang2;
    parallelLang = prevLang1;

    const vPart1 = vStart !== null ? `:${vStart}${vEnd !== vStart ? '-' + vEnd : ''}` : '';
    const translatedBook1 = getTranslatedBookName(bookName, currentLang);
    bookName = translatedBook1;
    fullRef = `${translatedBook1} ${chapterNum}${vPart1}`;

    if (syncParallel) {
        const translatedBook2 = getTranslatedBookName(bookName, parallelLang);
        parallelRef = `${translatedBook2} ${chapterNum}`;
    } else {
        const p2Parsed = parseRefString(parallelRef);
        const p2Book = getTranslatedBookName(p2Parsed.bookName || bookName, parallelLang);
        const p2Chap = p2Parsed.chapterNum || chapterNum;
        const p2VPart = p2Parsed.vStart !== null ? `:${p2Parsed.vStart}${p2Parsed.vEnd !== p2Parsed.vStart ? '-' + p2Parsed.vEnd : ''}` : '';
        parallelRef = `${p2Book} ${p2Chap}${p2VPart}`;
    }

    localStorage.setItem('lastBibleLang', currentLang);
    localStorage.setItem('lastBibleRef', fullRef);
    localStorage.setItem('parallelLang', parallelLang);
    localStorage.setItem('parallelRef', parallelRef);
    if (window.AppStateStore) window.AppStateStore.persistNow();

    if (window.location.search) {
        const nextUrl = `?ref=${encodeURIComponent(fullRef)}&lang=${currentLang}`;
        history.replaceState({ ref: fullRef, lang: currentLang }, '', nextUrl);
    }

    renderAll();
}

if (parallelBtn) {
    parallelBtn.onclick = (e) => {
        e.stopPropagation();
        closeAllMenus();
        if (!parallelMode) {
            if (parallelBtnTapTimer) {
                clearTimeout(parallelBtnTapTimer);
                parallelBtnTapTimer = null;
            }
            parallelMode = true;
            localStorage.setItem('parallelMode', '1');
            if (syncParallel) {
                const book2 = getTranslatedBookName(bookName, parallelLang);
                parallelRef = `${book2} ${chapterNum}`;
                localStorage.setItem('parallelRef', parallelRef);
            }
            if (window.AppStateStore) window.AppStateStore.persistNow();
            renderAll();
            return;
        }
        if (parallelBtnTapTimer) {
            clearTimeout(parallelBtnTapTimer);
            parallelBtnTapTimer = null;
            swapParallelLanguages();
            return;
        }
        parallelBtnTapTimer = setTimeout(() => {
            parallelBtnTapTimer = null;
            parallelMode = false;
            localStorage.setItem('parallelMode', '0');
            if (window.AppStateStore) window.AppStateStore.persistNow();
            renderAll();
        }, 280);
    };
}

if (searchBackBtn) {
    searchBackBtn.onclick = () => {
        saveCurrentScroll(false);
        if (window.AppStateStore && typeof window.AppStateStore.flushAndNavigate === 'function') {
            window.AppStateStore.flushAndNavigate('search.html');
        } else {
            window.location.href = 'search.html';
        }
    };
}

let bookmarkBtnTapTimer = null;
let bookmarkCycleIndex = -1;

function jumpToNextBookmark() {
    const hasList = Array.isArray(bookmarksList) && bookmarksList.length > 0;
    if (!hasList && !bookmarkRef) return;

    let targetRef = bookmarkRef;
    let targetBookmarkLang = bookmarkLang;
    if (hasList) {
        bookmarkCycleIndex = (bookmarkCycleIndex + 1) % bookmarksList.length;
        const entry = bookmarksList[bookmarkCycleIndex];
        targetRef = entry.ref;
        targetBookmarkLang = entry.lang || bookmarkLang;
    }

    const parsed = parseRefString(targetRef);
    if (!parsed.bookName) return;
    closeAllMenus();
    if (isIndependentParallel() && getEffectiveActivePane() === 'pane2') {
        const curData = bibleDataCache[parallelLang];
        const targetLang = (curData && Object.keys(curData).length === 0 && targetBookmarkLang)
            ? normalizeLang(targetBookmarkLang)
            : normalizeLang(parallelLang);
        const bookInLang = getTranslatedBookName(parsed.bookName, targetLang);
        const vPart = parsed.vStart !== null ? `:${parsed.vStart}${parsed.vEnd !== parsed.vStart ? '-' + parsed.vEnd : ''}` : '';
        openPane2Ref(`${bookInLang} ${parsed.chapterNum}${vPart}`, targetLang);
    } else {
        const curData = bibleDataCache[currentLang];
        const targetLang = (curData && Object.keys(curData).length === 0 && targetBookmarkLang)
            ? normalizeLang(targetBookmarkLang)
            : normalizeLang(currentLang);
        const bookInLang = getTranslatedBookName(parsed.bookName, targetLang);
        const vPart = parsed.vStart !== null ? `:${parsed.vStart}${parsed.vEnd !== parsed.vStart ? '-' + parsed.vEnd : ''}` : '';
        openRefInPlace(`${bookInLang} ${parsed.chapterNum}${vPart}`, targetLang, true);
    }
    syncBookmarkUI();
}

if (bookmarkBtn) {
    bookmarkBtn.onclick = (e) => {
        e.stopPropagation();
        if (!bookmarkRef && (!Array.isArray(bookmarksList) || bookmarksList.length === 0)) return;
        if (bookmarkBtnTapTimer) {
            clearTimeout(bookmarkBtnTapTimer);
            bookmarkBtnTapTimer = null;
            openBookmarksModal();
            return;
        }
        bookmarkBtnTapTimer = setTimeout(() => {
            bookmarkBtnTapTimer = null;
            jumpToNextBookmark();
        }, 280);
    };
}

document.addEventListener('click', (e) => {
    if (appMenu && !appMenu.contains(e.target) && menuBtn && !menuBtn.contains(e.target)) {
        closeAppMenu();
    }
    const clickedInsideLang = [langMenu, langBtn, lang2Menu, lang2Btn]
        .some(el => el && el.contains(e.target));
    if (!clickedInsideLang) {
        closeLangMenus();
    }
});

// 11. НАВІГАЦІЙНЕ ВІКНО ВИБОРУ КНИГИ, РОЗДІЛУ І ВІРША
const navState = {
    target: 'pane1',
    step: 'books',
    book: null,
    bookLabel: null,
    chapter: null
};

function isNavModalOpen() {
    return Boolean(navModal && navModal.classList.contains('open'));
}

function closeNavModal() {
    if (!navModal) return;
    navModal.classList.remove('open');
    document.body.style.overflow = '';
    syncSimpleBottomNavHighlight();
}

function createSectionLabel(text, extraClass) {
    const label = document.createElement('div');
    label.className = extraClass ? `nav-section-label ${extraClass}` : 'nav-section-label';
    label.innerText = text;
    return label;
}

function renderNavModal() {
    if (!navModal || !navModalBody || !navModalTitle || !navBackBtn) return;
    const uiCfg = LANG_CONFIG[window.currentUILang];
    const targetLang = navState.target === 'pane2' ? parallelLang : currentLang;
    const targetData = bibleDataCache[targetLang];
    if (!targetData) return;

    const index = getBibleIndexFor(targetLang, targetData);
    const activeRefParsed = navState.target === 'pane2'
        ? parseRefString(parallelRef)
        : { bookName, chapterNum, vStart, vEnd };

    navModalBody.innerHTML = '';

    if (navState.step === 'books') {
        navBackBtn.classList.add('hidden');
        navModalTitle.innerText = uiCfg.navTitle;

        const renderBookRange = (startIdx, endIdx) => {
            const grid = document.createElement('div');
            grid.className = 'nav-books-grid';
            for (let i = startIdx; i < endIdx; i++) {
                const fullBook = BOOKS[i][targetLang];
                if (!index.has(fullBook)) continue;

                const uiBookName = BOOKS[i][window.currentUILang] || fullBook;
                const abbr = (BOOK_ABBR[i] && BOOK_ABBR[i][window.currentUILang]) || uiBookName;
                const btn = document.createElement('button');
                btn.type = 'button';
                btn.className = 'nav-grid-btn';
                if (activeRefParsed.bookName && fullBook.toLowerCase() === activeRefParsed.bookName.toLowerCase()) {
                    btn.classList.add('active');
                }
                btn.innerText = abbr;
                btn.title = uiBookName;
                btn.onclick = () => {
                    navState.book = fullBook;
                    navState.bookLabel = uiBookName;
                    navState.step = 'chapters';
                    renderNavModal();
                    navModalBody.scrollTop = 0;
                };
                grid.appendChild(btn);
            }
            return grid;
        };

        const otGrid = renderBookRange(0, 39);
        if (otGrid.children.length > 0) {
            navModalBody.appendChild(createSectionLabel(uiCfg.otLabel));
            navModalBody.appendChild(otGrid);
        }

        const ntGrid = renderBookRange(39, BOOKS.length);
        if (ntGrid.children.length > 0) {
            navModalBody.appendChild(createSectionLabel(uiCfg.ntLabel, 'nt-label'));
            navModalBody.appendChild(ntGrid);
        }
    } else if (navState.step === 'chapters') {
        navBackBtn.classList.remove('hidden');
        navModalTitle.innerText = navState.bookLabel || navState.book;

        const chapMap = index.get(navState.book);
        const chapters = chapMap ? Array.from(chapMap.keys()).sort((a, b) => a - b) : [];
        const grid = document.createElement('div');
        grid.className = 'nav-num-grid';

        const currentChapInt = parseInt(activeRefParsed.chapterNum, 10);
        const isCurrentBook = activeRefParsed.bookName && navState.book.toLowerCase() === activeRefParsed.bookName.toLowerCase();

        chapters.forEach(ch => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'nav-grid-btn';
            if (isCurrentBook && ch === currentChapInt) {
                btn.classList.add('active');
            }
            btn.innerText = ch;
            btn.onclick = () => {
                if (!isNavSelectVerseEnabled()) {
                    const targetRef = `${navState.book} ${ch}`;
                    closeNavModal();
                    if (navState.target === 'pane2') {
                        openPane2Ref(targetRef, parallelLang);
                    } else {
                        openRefInPlace(targetRef, currentLang, true);
                    }
                    return;
                }
                navState.chapter = ch;
                navState.step = 'verses';
                renderNavModal();
                navModalBody.scrollTop = 0;
            };
            grid.appendChild(btn);
        });

        navModalBody.appendChild(grid);
    } else if (navState.step === 'verses') {
        navBackBtn.classList.remove('hidden');
        navModalTitle.innerText = `${navState.bookLabel || navState.book} ${navState.chapter}`;

        const chapMap = index.get(navState.book);
        const verses = (chapMap && chapMap.get(navState.chapter)) || [];
        const grid = document.createElement('div');
        grid.className = 'nav-num-grid';

        const currentChapInt = parseInt(activeRefParsed.chapterNum, 10);
        const isCurrentChapter = activeRefParsed.bookName &&
            navState.book.toLowerCase() === activeRefParsed.bookName.toLowerCase() &&
            navState.chapter === currentChapInt;

        verses.forEach(v => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'nav-grid-btn';
            if (isCurrentChapter && activeRefParsed.vStart !== null && v >= activeRefParsed.vStart && v <= activeRefParsed.vEnd) {
                btn.classList.add('active');
            }
            btn.innerText = v;
            btn.onclick = () => {
                const targetRef = `${navState.book} ${navState.chapter}:${v}`;
                closeNavModal();
                if (navState.target === 'pane2') {
                    openPane2Ref(targetRef, parallelLang, undefined, true);
                } else {
                    openRefInPlace(targetRef, currentLang, true, undefined, true);
                }
            };
            grid.appendChild(btn);
        });

        navModalBody.appendChild(grid);
    }
}

function openNavModal(targetPane) {
    const targetLang = targetPane === 'pane2' ? parallelLang : currentLang;
    const data = bibleDataCache[targetLang];
    if (!navModal || !data || Object.keys(data).length === 0) return;
    closeAllMenus();
    navState.target = targetPane || 'pane1';
    navState.step = 'books';
    navState.book = null;
    navState.bookLabel = null;
    navState.chapter = null;
    syncNavModalOptions();
    renderNavModal();
    if (navModalBody) navModalBody.scrollTop = 0;
    navModal.classList.add('open');
    document.body.style.overflow = 'hidden';
    syncSimpleBottomNavHighlight();
}

if (navSelectVerseCheck) {
    navSelectVerseCheck.addEventListener('change', () => {
        const enabled = navSelectVerseCheck.checked;
        localStorage.setItem('navSelectVerse', enabled ? '1' : '0');
        if (!enabled) {
            localStorage.setItem('navHighlightVerse', '0');
        }
        syncNavModalOptions();
        if (window.AppStateStore) window.AppStateStore.persistNow();
        if (!enabled) {
            if (navState.step === 'verses') {
                navState.step = 'chapters';
                renderNavModal();
                if (navModalBody) navModalBody.scrollTop = 0;
            }
            let ref1FromNav = false;
            let ref2FromNav = false;
            try {
                ref1FromNav = localStorage.getItem('navMenuRef1') === fullRef;
                ref2FromNav = parallelMode && !syncParallel && localStorage.getItem('navMenuRef2') === parallelRef;
            } catch (e) {}
            if ((vStart !== null && ref1FromNav) || ref2FromNav) {
                renderAll();
            }
        }
    });
}

if (navHighlightVerseCheck) {
    navHighlightVerseCheck.addEventListener('change', () => {
        if (!isNavSelectVerseEnabled()) {
            syncNavModalOptions();
            return;
        }
        localStorage.setItem('navHighlightVerse', navHighlightVerseCheck.checked ? '1' : '0');
        if (window.AppStateStore) window.AppStateStore.persistNow();
        let ref1FromNav = false;
        let ref2FromNav = false;
        try {
            ref1FromNav = localStorage.getItem('navMenuRef1') === fullRef;
            ref2FromNav = parallelMode && !syncParallel && localStorage.getItem('navMenuRef2') === parallelRef;
        } catch (e) {}
        if ((vStart !== null && ref1FromNav) || ref2FromNav) {
            renderAll();
        }
    });
}

if (refHeaderEl) {
    refHeaderEl.onclick = () => openNavModal(getEffectiveActivePane());
}

if (navBackBtn) {
    navBackBtn.onclick = () => {
        if (navState.step === 'verses') {
            navState.step = 'chapters';
            renderNavModal();
            if (navModalBody) navModalBody.scrollTop = 0;
        } else if (navState.step === 'chapters') {
            navState.step = 'books';
            renderNavModal();
            if (navModalBody) navModalBody.scrollTop = 0;
        }
    };
}

if (navCloseBtn) {
    navCloseBtn.onclick = closeNavModal;
}

if (navModal) {
    navModal.addEventListener('click', (e) => {
        if (e.target === navModal) closeNavModal();
    });
}

// 12. ПЕРЕМИКАННЯ РОЗДІЛІВ (КНОПКИ, КЛАВІАТУРА, СВАЙПИ)
function getAdjacentChapter(langCode, bName, chapStr, step) {
    if (!bName || !step) return null;
    const curChap = parseInt(chapStr, 10);
    if (isNaN(curChap)) return null;
    const nextChap = curChap + step;
    if (nextChap < 1) return null;
    const lang = normalizeLang(langCode);
    const data = bibleDataCache[lang];
    if (!data || Object.keys(data).length === 0) return null;
    const index = getBibleIndexFor(lang, data);
    const chapMap = index.get(bName);
    if (!chapMap) return null;
    const verses = chapMap.get(nextChap);
    return (verses && verses.length > 0) ? nextChap : null;
}

function syncNavButtonsState() {
    const activePane = getEffectiveActivePane();
    let navLang = currentLang;
    let navBook = bookName;
    let navChap = chapterNum;
    if (activePane === 'pane2') {
        const p2 = getPane2RefParts();
        navLang = parallelLang;
        navBook = p2.bookName;
        navChap = p2.chapterNum;
    }
    const hasPrev = getAdjacentChapter(navLang, navBook, navChap, -1) !== null;
    const hasNext = getAdjacentChapter(navLang, navBook, navChap, 1) !== null;
    if (prevBtn) {
        prevBtn.disabled = !hasPrev;
        prevBtn.setAttribute('aria-disabled', hasPrev ? 'false' : 'true');
    }
    if (nextBtn) {
        nextBtn.disabled = !hasNext;
        nextBtn.setAttribute('aria-disabled', hasNext ? 'false' : 'true');
    }
}

function navigate(step) {
    if (!bookName) return;
    if (isIndependentParallel()) activeParallelPane = 'pane1';
    const nextChap = getAdjacentChapter(currentLang, bookName, chapterNum, step);
    if (nextChap === null) return;
    openRefInPlace(`${bookName} ${nextChap}`, currentLang, true, step > 0 ? 'next' : 'prev');
}

function navigatePane2(step) {
    if (isIndependentParallel()) activeParallelPane = 'pane2';
    const p2 = getPane2RefParts();
    const nextChap = getAdjacentChapter(parallelLang, p2.bookName, p2.chapterNum, step);
    if (nextChap === null) return;
    openPane2Ref(`${p2.bookName} ${nextChap}`, parallelLang, step > 0 ? 'next' : 'prev');
}

function navigateActivePane(step) {
    if (getEffectiveActivePane() === 'pane2') {
        navigatePane2(step);
    } else {
        navigate(step);
    }
}

if (prevBtn) prevBtn.onclick = (e) => {
    navigateActivePane(-1);
    if (e && e.detail > 0) prevBtn.blur();
};
if (nextBtn) nextBtn.onclick = (e) => {
    navigateActivePane(1);
    if (e && e.detail > 0) nextBtn.blur();
};

document.addEventListener('keydown', (e) => {
    const aboutModalEl = document.getElementById('aboutModal');
    const helpModalEl = document.getElementById('helpModal');
    const installGuideModalEl = document.getElementById('installGuideModal');
    if (aboutModalEl && aboutModalEl.style.display === 'flex') return;
    if (helpModalEl && helpModalEl.style.display === 'flex') return;
    if (installGuideModalEl && installGuideModalEl.style.display === 'flex') return;
    if (isNoteEditorModalOpen()) {
        if (e.key === 'Escape') closeNoteEditorModal();
        return;
    }
    if (isVerseActionModalOpen()) {
        if (e.key === 'Escape') closeVerseActionModal(280);
        return;
    }
    if (isStartPlanModalOpen()) {
        if (e.key === 'Escape') closeStartPlanModal();
        return;
    }
    if (isFinishPlanModalOpen()) {
        if (e.key === 'Escape') closeFinishPlanModal();
        return;
    }
    if (isDeletePlanModalOpen()) {
        if (e.key === 'Escape') closeDeletePlanModal();
        return;
    }
    if (isExportPlanModalOpen()) {
        if (e.key === 'Escape') closeExportPlanModal();
        return;
    }
    if (isBookmarkModalOpen()) {
        if (e.key === 'Escape') closeBookmarkModal();
        return;
    }
    if (isOpenPlanModalOpen()) {
        if (e.key === 'Escape') closeOpenPlanModal();
        return;
    }
    if (isCreatePlanModalOpen()) {
        if (e.key === 'Escape') closeCreatePlanModal();
        return;
    }
    if (isNavModalOpen()) {
        if (e.key === 'Escape') closeNavModal();
        return;
    }
    if (isRecentHistoryModalOpen()) {
        if (e.key === 'Escape') closeRecentHistoryModal();
        return;
    }
    if (isPlanProgressModalOpen()) {
        if (e.key === 'Escape') closePlanProgressModal();
        return;
    }
    if (isReaderAssistantModalOpen()) {
        if (e.key === 'Escape') closeReaderAssistantModal();
        return;
    }
    if (isSimpleSheetOpen()) {
        if (e.key === 'Escape') closeSimpleSheets();
        return;
    }
    if (isNotesModalOpen()) {
        if (e.key === 'Escape') closeNotesModal();
        return;
    }
    if (isBookmarksModalOpen()) {
        if (e.key === 'Escape') closeBookmarksModal();
        return;
    }
    if (e.key === 'ArrowLeft') {
        navigateActivePane(-1);
    } else if (e.key === 'ArrowRight') {
        navigateActivePane(1);
    } else if (e.key === 'Escape') {
        const hasOpenMenu = Boolean(
            (appMenu && appMenu.classList.contains('open')) ||
            (langMenu && langMenu.classList.contains('open')) ||
            (lang2Menu && lang2Menu.classList.contains('open'))
        );
        if (hasOpenMenu) {
            closeAllMenus();
            return;
        }
        if (verseSelectionMode) {
            exitVerseSelectionMode();
            return;
        }
        e.preventDefault();
        saveCurrentScroll(false);
        if (window.AppStateStore && typeof window.AppStateStore.flushAndNavigate === 'function') {
            window.AppStateStore.flushAndNavigate('search.html');
        } else {
            window.location.href = 'search.html';
        }
    }
});

let xDown = null;
let yDown = null;
let swipeTargetPane2 = false;
document.addEventListener('touchstart', (e) => {
    if (isNavModalOpen() || !e.touches || !e.touches[0]) return;
    xDown = e.touches[0].clientX;
    yDown = e.touches[0].clientY;
    swipeTargetPane2 = Boolean(parallelMode && !syncParallel && e.target && typeof e.target.closest === 'function' && e.target.closest('#parallelPane2'));
}, { passive: true });

document.addEventListener('touchend', (e) => {
    if (xDown === null || yDown === null || isNavModalOpen() || !e.changedTouches || !e.changedTouches[0]) {
        xDown = null;
        yDown = null;
        swipeTargetPane2 = false;
        return;
    }
    const xDiff = xDown - e.changedTouches[0].clientX;
    const yDiff = yDown - e.changedTouches[0].clientY;
    if (Math.abs(xDiff) > 100 && Math.abs(xDiff) > Math.abs(yDiff) * 1.4) {
        if (swipeTargetPane2) {
            xDiff > 0 ? navigatePane2(1) : navigatePane2(-1);
        } else {
            xDiff > 0 ? navigate(1) : navigate(-1);
        }
    }
    xDown = null;
    yDown = null;
    swipeTargetPane2 = false;
}, { passive: true });

let prevPortraitParallel = isMobilePortraitParallel();
const handleViewportOrientationChange = () => {
    const nextPortraitParallel = isMobilePortraitParallel();
    if (parallelMode && nextPortraitParallel !== prevPortraitParallel) {
        if (syncParallel) {
            if (nextPortraitParallel) {
                pendingRotateAnchor = getWindowTopVisibleVerseInfo();
            } else {
                const p1 = document.getElementById('parallelPane1');
                pendingRotateAnchor = getTopVisibleVerseInfo(p1);
            }
        }
        prevPortraitParallel = nextPortraitParallel;
        renderAll();
    } else {
        prevPortraitParallel = nextPortraitParallel;
        syncMobileParallelArrowsPosition();
    }
};
if (portraitMobileMQ) {
    if (portraitMobileMQ.addEventListener) {
        portraitMobileMQ.addEventListener('change', handleViewportOrientationChange);
    } else if (portraitMobileMQ.addListener) {
        portraitMobileMQ.addListener(handleViewportOrientationChange);
    }
}
window.addEventListener('resize', handleViewportOrientationChange);
if (window.visualViewport && window.visualViewport.addEventListener) {
    window.visualViewport.addEventListener('resize', syncMobileParallelArrowsPosition);
}
window.addEventListener('orientationchange', () => {
    setTimeout(handleViewportOrientationChange, 60);
    setTimeout(handleViewportOrientationChange, 220);
});

if (window.AppStateStore && typeof window.AppStateStore.hydrate === 'function') {
    window.AppStateStore.hydrate().then((res) => {
        if (!res || !res.restored) {
            if (!hasUrlRef && !localStorage.getItem('lastBibleRef')) {
                localStorage.setItem('lastBibleRef', fullRef);
                localStorage.setItem('lastBibleLang', currentLang);
                window.AppStateStore.persistNow();
            }
            if (!localStorage.getItem(RECENT_VIEWS_KEY)) {
                recordRecentView(fullRef, currentLang, true);
                if (parallelMode && !syncParallel && parallelRef) {
                    recordRecentView(parallelRef, parallelLang, true);
                }
                window.AppStateStore.persistNow();
                if (isRecentHistoryModalOpen()) renderRecentHistoryModal();
            }
            maybeAutoOpenCompanionReading();
            return;
        }
        let needsRerender = false;
        let needsScrollOnly = false;
        let refChanged = false;
        const keys = new Set(res.changedKeys || []);

        if (keys.has('readerFontSize') && fontSizeRange) {
            const restoredSize = localStorage.getItem('readerFontSize');
            if (restoredSize) applyReaderFontSize(restoredSize);
        }
        if (keys.has('uiLang')) {
            const nextUiLang = normalizeLang(localStorage.getItem('uiLang') || 'ukr');
            if (nextUiLang !== window.currentUILang) {
                window.currentUILang = nextUiLang;
                applyReaderUILanguage(nextUiLang);
                syncActiveHeaderText();
            }
        }
        if (keys.has('nightMode')) {
            if (window.BibleTheme) window.BibleTheme.refresh();
            syncNightModeMenuUI();
        }
        if (keys.has('toolbarMode')) {
            applyToolbarMode(getToolbarMode());
        }
        if (hasAnyQuickAccessKey(keys)) {
            syncSimpleQuickAccessUI();
        }
        if (keys.has('parallelMode')) {
            const nextParallelMode = localStorage.getItem('parallelMode') === '1';
            if (nextParallelMode !== parallelMode) {
                parallelMode = nextParallelMode;
                needsRerender = true;
            }
        }
        if (keys.has('syncParallel')) {
            const nextSyncParallel = localStorage.getItem('syncParallel') !== '0';
            if (nextSyncParallel !== syncParallel) {
                syncParallel = nextSyncParallel;
                if (parallelMode) needsRerender = true;
            }
        }
        if (keys.has('activeParallelPane')) {
            const nextActivePane = (parallelMode && !syncParallel && localStorage.getItem('activeParallelPane') === 'pane2') ? 'pane2' : 'pane1';
            if (nextActivePane !== activeParallelPane) {
                activeParallelPane = nextActivePane;
                syncParallelUIState();
            }
        }
        if (keys.has('parallelLang')) {
            const nextParallelLang = normalizeLang(localStorage.getItem('parallelLang') || (currentLang === 'ukr' ? 'en' : 'ukr'));
            if (nextParallelLang !== parallelLang) {
                parallelLang = nextParallelLang;
                if (parallelMode) needsRerender = true;
            }
        }
        if (keys.has('parallelRef')) {
            const nextPR = localStorage.getItem('parallelRef');
            if (nextPR && parseRefString(nextPR).bookName && nextPR !== parallelRef) {
                parallelRef = nextPR;
                if (parallelMode && !syncParallel) needsRerender = true;
            }
        }
        if (!urlTargetsPane1 && (keys.has('lastBibleRef') || keys.has('lastBibleLang') || keys.has('lastBibleScroll'))) {
            if (keys.has('lastBibleRef') || keys.has('lastBibleLang')) {
                const nextLang = normalizeLang(localStorage.getItem('lastBibleLang') || localStorage.getItem('selectedLang') || currentLang);
                const nextRef = localStorage.getItem('lastBibleRef') || fullRef;
                const parsedNext = parseRefString(nextRef);
                if (parsedNext.bookName) {
                    const aligned = getTranslatedBookName(parsedNext.bookName, nextLang);
                    const vPart = parsedNext.vStart !== null
                        ? `:${parsedNext.vStart}${parsedNext.vEnd !== parsedNext.vStart ? '-' + parsedNext.vEnd : ''}`
                        : '';
                    const nextFullRef = `${aligned || parsedNext.bookName} ${parsedNext.chapterNum}${vPart}`;
                    if (nextLang !== currentLang || nextFullRef !== fullRef) {
                        currentLang = nextLang;
                        fullRef = nextFullRef;
                        const finalParsed = parseRefString(fullRef);
                        bookName = finalParsed.bookName;
                        chapterNum = finalParsed.chapterNum;
                        vStart = finalParsed.vStart;
                        vEnd = finalParsed.vEnd;
                        refChanged = true;
                        needsRerender = true;
                    }
                }
            }
            if (keys.has('lastBibleScroll') && !needsRerender && vStart === null) {
                needsScrollOnly = true;
            }
        }
        if (keys.has(BOOKMARKS_KEY) || keys.has('bibleBookmarkRef') || keys.has('bibleBookmarkLang')) {
            loadBookmarksState();
            syncBookmarkUI();
            if (isBookmarksModalOpen()) renderBookmarksModal();
        }
        if (keys.has(VERSE_COLORS_KEY)) {
            loadVerseColorsState();
            applyVerseColorsToDOM();
        }
        if (keys.has(NOTES_KEY)) {
            loadNotesState();
            applyVerseNotesToDOM();
            if (isNotesModalOpen()) renderNotesModal();
        }
        if (keys.has('bibleReadingPlans') || keys.has('activeReadingPlan')) {
            loadReadingPlansState();
            rebuildTodayPlanHighlightCache();
            syncReadingPlanUI();
            applyTodayPlanHighlightsToDOM();
            if (isPlanProgressModalOpen()) renderPlanProgressModal();
            if (isOpenPlanModalOpen()) renderOpenPlanModal();
        }
        if (keys.has(RECENT_VIEWS_KEY)) {
            loadRecentViewsState();
            if (isRecentHistoryModalOpen()) renderRecentHistoryModal();
        } else if (!localStorage.getItem(RECENT_VIEWS_KEY)) {
            recordRecentView(fullRef, currentLang, true);
            if (parallelMode && !syncParallel && parallelRef) {
                recordRecentView(parallelRef, parallelLang, true);
            }
            window.AppStateStore.persistNow();
            if (isRecentHistoryModalOpen()) renderRecentHistoryModal();
        }
        if (!hasUrlRef && !localStorage.getItem('lastBibleRef')) {
            localStorage.setItem('lastBibleRef', fullRef);
            localStorage.setItem('lastBibleLang', currentLang);
            window.AppStateStore.persistNow();
        }
        if (needsRerender) {
            if (refChanged) hasRenderedChapterOnce = false;
            renderAll();
        } else if (needsScrollOnly) {
            const savedScroll = parseInt(localStorage.getItem('lastBibleScroll') || '0', 10);
            if (savedScroll > 0 && Math.abs(window.scrollY - savedScroll) > 8) {
                window.scrollTo(0, savedScroll);
            }
        }
        maybeAutoOpenCompanionReading();
    });
}

// 13. ПЛАНИ ЧИТАННЯ БІБЛІЇ
const BOOK_CHAPTER_COUNTS = [
    50,40,27,36,34,24,21,4,31,24,22,25,29,36,10,13,10,42,150,31,12,8,
    66,52,5,48,12,14,3,9,1,4,7,3,3,3,2,14,4,
    28,16,24,21,28,16,16,13,6,6,4,4,5,3,6,4,3,1,13,5,5,3,5,1,1,1,22
];
const BOOK_WORD_COUNTS_UK = [
    30742,24231,17709,23523,21883,14208,14652,1999,19782,16109,18948,17520,15496,19809,5377,7943,4348,14038,33535,10691,4293,2095,
    26890,31735,2490,28765,9017,3919,1454,3040,478,1059,2253,922,1091,1106,819,4673,1331,
    17985,11562,19598,15479,18497,6875,7026,4626,2322,2206,1698,1507,1464,816,1753,1262,688,358,5048,1761,1737,1125,1987,246,229,471,8971
];
const PLAN_WORDS_PER_MIN_UK = 140;
const AVG_VERSES_PER_CHAPTER = 26.16;

function makeRangeArray(start, end) {
    const arr = [];
    for (let i = start; i <= end; i++) arr.push(i);
    return arr;
}

const OT_INDICES = makeRangeArray(0, 38);
const NT_INDICES = makeRangeArray(39, 65);
const ALL_INDICES = makeRangeArray(0, 65);
const PSALMS_INDICES = [18];
// Усі 66 книг у хронологічному порядку подій та написання
const CHRONO_INDICES = [
    0, 17, 1, 2, 3, 4, 5, 6, 7, 8, 9, 12, 18, 10, 19, 20, 21, 13,
    30, 28, 31, 29, 27, 22, 32, 11, 33, 35, 34, 23, 24, 25, 26,
    14, 36, 37, 16, 15, 38,
    41, 39, 40, 42, 43,
    58, 47, 51, 52, 45, 46, 44, 48, 50, 56, 49, 53, 55, 59, 60, 54, 57, 64, 61, 62, 63, 65
];
// Хронологічний порядок по розділах: Йов між Буття 11 та 12, гармонізація Євангелій за подіями, Галатів перед Дії 16
const CHRONO_CHAPTER_RANGES = [
    // Старий Завіт: Буття 1–11, Йов 1–42, Буття 12–50
    [0, 1, 11], [17, 1, 42], [0, 12, 50],
    [1, 1, 40], [2, 1, 27], [3, 1, 36], [4, 1, 34], [5, 1, 24], [6, 1, 21], [7, 1, 4],
    [8, 1, 31], [9, 1, 24], [12, 1, 29], [18, 1, 150],
    [10, 1, 22], [19, 1, 31], [20, 1, 12], [21, 1, 8], [13, 1, 36],
    [30, 1, 1], [28, 1, 3], [31, 1, 4], [29, 1, 9], [27, 1, 14], [22, 1, 66], [32, 1, 7],
    [11, 1, 25], [33, 1, 3], [35, 1, 3], [34, 1, 3], [23, 1, 52], [24, 1, 5], [25, 1, 48], [26, 1, 12],
    [14, 1, 10], [36, 1, 2], [37, 1, 14], [16, 1, 10], [15, 1, 13], [38, 1, 4],
    // Євангелії: чергування за хронологією подій
    [42, 1, 1], [41, 1, 1], [39, 1, 1], [41, 2, 2], [39, 2, 2],
    [41, 3, 3], [39, 3, 3], [40, 1, 1], [39, 4, 4], [42, 2, 2], [42, 3, 3], [42, 4, 4],
    [41, 4, 4], [41, 5, 5], [40, 2, 2], [42, 5, 5],
    [41, 6, 6], [39, 5, 5], [39, 6, 6], [39, 7, 7], [39, 8, 8], [41, 7, 7], [39, 9, 9], [39, 10, 10], [39, 11, 11], [39, 12, 12], [40, 3, 3],
    [39, 13, 13], [40, 4, 4], [41, 8, 8], [40, 5, 5], [40, 6, 6], [39, 14, 14], [41, 9, 9], [42, 6, 6],
    [40, 7, 7], [39, 15, 15], [40, 8, 8], [39, 16, 16], [40, 9, 9], [39, 17, 17], [39, 18, 18],
    [42, 7, 7], [42, 8, 8], [42, 9, 9], [42, 10, 10],
    [41, 10, 10], [41, 11, 11], [41, 12, 12], [41, 13, 13], [41, 14, 14], [41, 15, 15], [41, 16, 16], [42, 11, 11],
    [41, 17, 17], [41, 18, 18], [40, 10, 10], [39, 19, 19], [39, 20, 20], [41, 19, 19],
    [42, 12, 12], [39, 21, 21], [40, 11, 11], [41, 20, 20], [40, 12, 12], [39, 22, 22], [39, 23, 23],
    [41, 21, 21], [40, 13, 13], [39, 24, 24], [39, 25, 25],
    [40, 14, 14], [39, 26, 26], [41, 22, 22], [42, 13, 13], [42, 14, 14], [42, 15, 15], [42, 16, 16], [42, 17, 17], [42, 18, 18],
    [39, 27, 27], [40, 15, 15], [41, 23, 23], [42, 19, 19],
    [40, 16, 16], [39, 28, 28], [41, 24, 24], [42, 20, 20], [42, 21, 21],
    // Дії та Послання: Послання до Галатів перед Дії 16
    [43, 1, 12], [58, 1, 5], [43, 13, 15], [47, 1, 6], [43, 16, 18], [51, 1, 5], [52, 1, 3],
    [43, 19, 19], [45, 1, 16], [46, 1, 13], [43, 20, 20], [44, 1, 16], [43, 21, 28],
    [48, 1, 6], [50, 1, 4], [56, 1, 1], [49, 1, 4], [53, 1, 6], [55, 1, 3],
    [59, 1, 5], [60, 1, 3], [54, 1, 4], [57, 1, 13], [64, 1, 1], [61, 1, 5], [62, 1, 1], [63, 1, 1], [65, 1, 22]
];

const PRESET_READING_PLANS = [
    { id: 'bible_365', days: 365, track1: ALL_INDICES, track2: null, builtin: true },
    { id: 'chrono_365', days: 365, track1: CHRONO_INDICES, track2: null, preserveOrder: true, chapterRanges: CHRONO_CHAPTER_RANGES, builtin: true },
    { id: 'nt_ps_90', days: 90, track1: NT_INDICES, track2: PSALMS_INDICES, builtin: true },
    { id: 'nt_90', days: 90, track1: NT_INDICES, track2: null, builtin: true },
    { id: 'ps_30', days: 30, track1: PSALMS_INDICES, track2: null, builtin: true },
    { id: 'ot_nt_365', days: 365, track1: OT_INDICES, track2: NT_INDICES, builtin: true }
];

const BOOK_NAME_TO_INDEX = (() => {
    const map = new Map();
    BOOKS.forEach((b, idx) => {
        Object.values(b).forEach((name) => {
            if (name) map.set(name.toLowerCase(), idx);
        });
    });
    BOOK_ABBR.forEach((b, idx) => {
        Object.values(b).forEach((abbr) => {
            if (abbr) {
                const low = abbr.toLowerCase();
                if (!map.has(low)) map.set(low, idx);
            }
        });
    });
    map.set('1 до тімофія', 53);
    map.set('2 до тімофія', 54);
    map.set('псалтир', 18);
    map.set('псалтирь', 18);
    map.set('псалми', 18);
    map.set('псалмы', 18);
    map.set('psalms', 18);
    map.set('salmos', 18);
    map.set('psalmy', 18);
    map.set('пс', 18);
    map.set('ps', 18);
    map.set('sal', 18);
    return map;
})();

const BOOK_ALIASES_SORTED = (() => {
    const list = [];
    BOOK_NAME_TO_INDEX.forEach((idx, name) => {
        if (name && name.length >= 2) {
            list.push({ name, idx });
        }
    });
    list.sort((a, b) => b.name.length - a.name.length);
    return list;
})();

function getBookIndexByName(name) {
    if (!name) return -1;
    const cleaned = String(name).trim().replace(/\.$/, '').toLowerCase();
    const idx = BOOK_NAME_TO_INDEX.get(cleaned);
    return idx !== undefined ? idx : -1;
}

let customReadingPlans = [];
let activeReadingPlanState = null; // { planId, startDate, bannerVisible }
let selectedModalPlanId = 'bible_365';
let pendingExportPlanId = null;
let pendingDeletePlanId = null;

const createPlanDraft = {
    track1: new Set(NT_INDICES),
    track2: new Set(PSALMS_INDICES),
    parallel: false,
    startDate: null
};

let todayChapterHighlightSet = new Set();
let todayVerseHighlightSet = new Set();

function getLocalDateKey(d) {
    const dt = d || new Date();
    const y = dt.getFullYear();
    const m = String(dt.getMonth() + 1).padStart(2, '0');
    const day = String(dt.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
}

function parseYmdDate(str) {
    if (!str || typeof str !== 'string') return null;
    const m = str.trim().match(/^(\d{4})-(\d{2})-(\d{2})$/);
    if (!m) return null;
    const year = parseInt(m[1], 10);
    const month = parseInt(m[2], 10);
    const day = parseInt(m[3], 10);
    if (month < 1 || month > 12 || day < 1 || day > 31) return null;
    const dt = new Date(year, month - 1, day);
    if (dt.getFullYear() !== year || dt.getMonth() !== month - 1 || dt.getDate() !== day) return null;
    return { year, month, day };
}

function formatDisplayDate(str) {
    const p = parseYmdDate(str);
    if (!p) return '';
    return `${String(p.day).padStart(2, '0')}.${String(p.month).padStart(2, '0')}.${p.year}`;
}

function getPlanDayNumber(startDateStr, totalDays) {
    if (!startDateStr) return 1;
    const p1 = startDateStr.split('-').map(n => parseInt(n, 10));
    const p2 = getLocalDateKey().split('-').map(n => parseInt(n, 10));
    if (p1.length !== 3 || p2.length !== 3) return 1;
    const utc1 = Date.UTC(p1[0], p1[1] - 1, p1[2]);
    const utc2 = Date.UTC(p2[0], p2[1] - 1, p2[2]);
    const diff = Math.floor((utc2 - utc1) / 86400000);
    return Math.min(Math.max(1, totalDays || 1), Math.max(1, diff + 1));
}

function isValidPlanRecord(p) {
    if (!p || !p.id) return false;
    const hasTracks = Array.isArray(p.track1) && p.track1.length > 0;
    const hasCustom = Array.isArray(p.customSchedule) && p.customSchedule.length > 0;
    return hasTracks || hasCustom;
}

function getPlanTotalDays(plan) {
    if (!plan) return 1;
    return Math.max(1, parseInt(plan.days, 10) || (Array.isArray(plan.customSchedule) ? plan.customSchedule.length : 1));
}

function normalizeCompletedDays(arr) {
    if (!Array.isArray(arr)) return [];
    const seen = new Set();
    for (let i = 0; i < arr.length; i++) {
        const d = parseInt(arr[i], 10);
        if (Number.isInteger(d) && d >= 1) seen.add(d);
    }
    return Array.from(seen).sort((a, b) => a - b);
}

function getCompletedDaysCount(plan) {
    if (!activeReadingPlanState || !plan) return 0;
    const totalDays = getPlanTotalDays(plan);
    const list = normalizeCompletedDays(activeReadingPlanState.completedDays);
    let count = 0;
    for (let i = 0; i < list.length; i++) {
        if (list[i] <= totalDays) count++;
    }
    return count;
}

function getActivePlanBannerDay(plan) {
    if (!plan) return 1;
    const totalDays = getPlanTotalDays(plan);
    if (activeReadingPlanState && Number.isInteger(activeReadingPlanState.bannerDay) && activeReadingPlanState.bannerDay >= 1 && activeReadingPlanState.bannerDay <= totalDays) {
        return activeReadingPlanState.bannerDay;
    }
    return activeReadingPlanState ? getPlanDayNumber(activeReadingPlanState.startDate, totalDays) : 1;
}

function getPlanDateForDay(startDateStr, dayNum) {
    const p = parseYmdDate(startDateStr);
    if (!p) return '';
    const utc = Date.UTC(p.year, p.month - 1, p.day) + (Math.max(1, dayNum) - 1) * 86400000;
    const dt = new Date(utc);
    const d = String(dt.getUTCDate()).padStart(2, '0');
    const m = String(dt.getUTCMonth() + 1).padStart(2, '0');
    const y = dt.getUTCFullYear();
    return `${d}.${m}.${y}`;
}

function loadReadingPlansState() {
    try {
        const rawPlans = localStorage.getItem('bibleReadingPlans');
        const parsedPlans = rawPlans ? JSON.parse(rawPlans) : [];
        customReadingPlans = Array.isArray(parsedPlans)
            ? parsedPlans.filter(isValidPlanRecord).map(p => Object.assign({}, p, {
                builtin: false,
                source: p.source === 'imported' ? 'imported' : 'custom'
            }))
            : [];
    } catch (e) {
        customReadingPlans = [];
    }
    try {
        const rawActive = localStorage.getItem('activeReadingPlan');
        const parsedActive = rawActive ? JSON.parse(rawActive) : null;
        if (parsedActive && parsedActive.planId) {
            const parsedBannerDay = parseInt(parsedActive.bannerDay, 10);
            const rawStart = typeof parsedActive.startDate === 'string' ? parsedActive.startDate.trim() : '';
            activeReadingPlanState = {
                planId: String(parsedActive.planId),
                startDate: parseYmdDate(rawStart) ? rawStart : getLocalDateKey(),
                bannerVisible: parsedActive.bannerVisible !== false,
                bannerDay: (Number.isInteger(parsedBannerDay) && parsedBannerDay >= 1) ? parsedBannerDay : null,
                bannerPart: parsedActive.bannerPart === 2 ? 2 : 1,
                completedDays: normalizeCompletedDays(parsedActive.completedDays),
                companionEnabled: Boolean(parsedActive.companionEnabled),
                lastCompanionDate: typeof parsedActive.lastCompanionDate === 'string' ? parsedActive.lastCompanionDate : ''
            };
        } else {
            activeReadingPlanState = null;
        }
    } catch (e) {
        activeReadingPlanState = null;
    }
}

function saveCustomPlansState() {
    localStorage.setItem('bibleReadingPlans', JSON.stringify(customReadingPlans));
    if (window.AppStateStore) window.AppStateStore.persistNow();
}

function saveActivePlanState() {
    if (activeReadingPlanState) {
        localStorage.setItem('activeReadingPlan', JSON.stringify(activeReadingPlanState));
    } else {
        localStorage.removeItem('activeReadingPlan');
    }
    if (window.AppStateStore) window.AppStateStore.persistNow();
}

function getAllReadingPlans() {
    return PRESET_READING_PLANS.concat(customReadingPlans);
}

function findReadingPlanById(planId) {
    if (!planId) return null;
    return getAllReadingPlans().find(p => p.id === planId) || null;
}

function getLocalizedPlanNames(plan, uiLang) {
    const cfg = LANG_CONFIG[normalizeLang(uiLang || window.currentUILang)] || LANG_CONFIG.ukr;
    if (plan.builtin && cfg.presetPlans && cfg.presetPlans[plan.id]) {
        return cfg.presetPlans[plan.id];
    }
    if (plan.autoGenerated && Array.isArray(plan.track1) && plan.track1.length > 0) {
        const t2 = Array.isArray(plan.track2) && plan.track2.length > 0 ? plan.track2 : null;
        const autoSummary = formatBooksSummary(plan.track1, cfg) + (t2 ? ` + ${formatBooksSummary(t2, cfg)}` : '');
        return {
            shortName: `${autoSummary.slice(0, 14)} ${plan.days}`,
            fullName: `${autoSummary} (${plan.days} ${cfg.planDaysWord})`
        };
    }
    return {
        shortName: plan.shortName || plan.fullName || cfg.readingPlanText || 'Plan',
        fullName: plan.fullName || plan.shortName || cfg.readingPlanText || 'Reading plan'
    };
}

function sanitizeChapterRanges(raw) {
    if (!Array.isArray(raw) || raw.length === 0) return null;
    const out = [];
    for (let i = 0; i < raw.length; i++) {
        const seg = raw[i];
        if (!Array.isArray(seg) || seg.length < 3) continue;
        const bIdx = parseInt(seg[0], 10);
        if (!Number.isInteger(bIdx) || bIdx < 0 || bIdx >= BOOKS.length) continue;
        const maxChap = BOOK_CHAPTER_COUNTS[bIdx] || 1;
        const cStart = Math.min(maxChap, Math.max(1, parseInt(seg[1], 10) || 1));
        const cEnd = Math.min(maxChap, Math.max(cStart, parseInt(seg[2], 10) || cStart));
        out.push([bIdx, cStart, cEnd]);
    }
    return out.length > 0 ? out : null;
}

function buildTrackChapters(bookIndices, preserveOrder, chapterRanges) {
    const validRanges = sanitizeChapterRanges(chapterRanges);
    if (validRanges) {
        const seen = new Set();
        const list = [];
        for (let i = 0; i < validRanges.length; i++) {
            const [bIdx, cStart, cEnd] = validRanges[i];
            for (let ch = cStart; ch <= cEnd; ch++) {
                const key = `${bIdx}:${ch}`;
                if (seen.has(key)) continue;
                seen.add(key);
                list.push({ bookIdx: bIdx, chap: ch });
            }
        }
        return list;
    }
    const unique = Array.from(new Set(bookIndices || []))
        .filter(idx => Number.isInteger(idx) && idx >= 0 && idx < BOOKS.length);
    const ordered = preserveOrder ? unique : unique.sort((a, b) => a - b);
    const list = [];
    for (let i = 0; i < ordered.length; i++) {
        const bIdx = ordered[i];
        const count = BOOK_CHAPTER_COUNTS[bIdx] || 1;
        for (let ch = 1; ch <= count; ch++) {
            list.push({ bookIdx: bIdx, chap: ch });
        }
    }
    return list;
}

function buildTrackPortionCache(bookIndices, totalDays, langOverride, preserveOrder, chapterRanges) {
    const chapters = buildTrackChapters(bookIndices, preserveOrder, chapterRanges);
    if (chapters.length === 0) return null;
    const dTotal = Math.max(1, parseInt(totalDays, 10) || 1);
    if (chapters.length >= dTotal) {
        return { chapters, totalDays: dTotal, allVerses: null };
    }
    const prefLang = normalizeLang(langOverride || window.currentUILang || currentLang);
    const dataLang = (bibleDataCache[prefLang] && Object.keys(bibleDataCache[prefLang]).length > 0)
        ? prefLang
        : ((bibleDataCache[currentLang] && Object.keys(bibleDataCache[currentLang]).length > 0)
            ? currentLang
            : Object.keys(bibleDataCache).find(l => bibleDataCache[l] && Object.keys(bibleDataCache[l]).length > 0));
    const data = dataLang ? bibleDataCache[dataLang] : null;
    let allVerses = null;
    if (data && Object.keys(data).length > 0) {
        const index = getBibleIndexFor(dataLang, data);
        const list = [];
        for (let i = 0; i < chapters.length; i++) {
            const { bookIdx, chap } = chapters[i];
            const bName = BOOKS[bookIdx] && BOOKS[bookIdx][dataLang];
            if (!bName) continue;
            const chapMap = index.get(bName);
            const vList = chapMap ? chapMap.get(chap) : null;
            if (vList && vList.length > 0) {
                for (let j = 0; j < vList.length; j++) {
                    list.push({ bookIdx, chap, verse: vList[j] });
                }
            }
        }
        if (list.length > 0) allVerses = list;
    }
    return { chapters, totalDays: dTotal, allVerses };
}

function getPortionFromTrackCache(cache, dayNum) {
    if (!cache || cache.chapters.length === 0) return null;
    const dTotal = cache.totalDays;
    const day = Math.min(dTotal, Math.max(1, parseInt(dayNum, 10) || 1));
    if (cache.chapters.length >= dTotal) {
        const startIdx = Math.floor(((day - 1) * cache.chapters.length) / dTotal);
        const endIdx = Math.max(startIdx, Math.floor((day * cache.chapters.length) / dTotal) - 1);
        return {
            mode: 'chapters',
            chapters: cache.chapters.slice(startIdx, endIdx + 1),
            verses: null
        };
    }
    if (cache.allVerses && cache.allVerses.length > 0) {
        const vStartIdx = Math.floor(((day - 1) * cache.allVerses.length) / dTotal);
        const vEndIdx = Math.max(vStartIdx, Math.floor((day * cache.allVerses.length) / dTotal) - 1);
        return {
            mode: 'verses',
            chapters: null,
            verses: cache.allVerses.slice(vStartIdx, vEndIdx + 1)
        };
    }
    const fallbackIdx = Math.min(cache.chapters.length - 1, Math.floor(((day - 1) * cache.chapters.length) / dTotal));
    return {
        mode: 'chapters',
        chapters: [cache.chapters[fallbackIdx]],
        verses: null
    };
}

function computeTrackPortion(bookIndices, dayNum, totalDays, langOverride, preserveOrder, chapterRanges) {
    const cache = buildTrackPortionCache(bookIndices, totalDays, langOverride, preserveOrder, chapterRanges);
    return getPortionFromTrackCache(cache, dayNum);
}

function buildPortionFromCustomRefs(refs, fallbackText) {
    if (!Array.isArray(refs) || refs.length === 0) {
        return fallbackText ? { mode: 'text', chapters: null, verses: null, customText: fallbackText } : null;
    }
    const chapters = [];
    const verses = [];
    let hasVerseRange = false;

    for (let i = 0; i < refs.length; i++) {
        const r = refs[i];
        if (!r || !Number.isInteger(r.bookIdx) || r.bookIdx < 0 || r.bookIdx >= BOOKS.length) continue;
        const maxChap = BOOK_CHAPTER_COUNTS[r.bookIdx] || 1;
        const cStart = Math.min(maxChap, Math.max(1, parseInt(r.chapStart, 10) || 1));
        const cEnd = Math.min(maxChap, Math.max(cStart, parseInt(r.chapEnd, 10) || cStart));

        if (r.vStart !== undefined && r.vStart !== null && cStart === cEnd) {
            hasVerseRange = true;
            const vs = Math.max(1, parseInt(r.vStart, 10) || 1);
            const ve = Math.max(vs, parseInt(r.vEnd, 10) || vs);
            for (let v = vs; v <= ve; v++) {
                verses.push({ bookIdx: r.bookIdx, chap: cStart, verse: v });
            }
        } else {
            for (let ch = cStart; ch <= cEnd; ch++) {
                chapters.push({ bookIdx: r.bookIdx, chap: ch });
            }
        }
    }

    if (hasVerseRange && verses.length > 0 && chapters.length === 0) {
        return { mode: 'verses', chapters: null, verses, customText: fallbackText || '' };
    }
    if (chapters.length > 0) {
        return { mode: 'chapters', chapters, verses: null, customText: fallbackText || '' };
    }
    return fallbackText ? { mode: 'text', chapters: null, verses: null, customText: fallbackText } : null;
}

function isContiguousCanonicalChapters(chapters) {
    for (let i = 1; i < chapters.length; i++) {
        const prev = chapters[i - 1];
        const curr = chapters[i];
        if (curr.bookIdx === prev.bookIdx) {
            if (curr.chap !== prev.chap + 1) return false;
        } else if (curr.bookIdx === prev.bookIdx + 1) {
            if (prev.chap !== (BOOK_CHAPTER_COUNTS[prev.bookIdx] || 1) || curr.chap !== 1) return false;
        } else {
            return false;
        }
    }
    return true;
}

function formatPortionRange(portion, langCode, compact) {
    if (!portion) return '';
    if (portion.mode === 'text') return portion.customText || '';
    const lang = normalizeLang(langCode || window.currentUILang || currentLang);
    const getName = (bIdx) => (compact && BOOK_ABBR[bIdx] && BOOK_ABBR[bIdx][lang])
        || (BOOKS[bIdx] && BOOKS[bIdx][lang])
        || (BOOKS[bIdx] && BOOKS[bIdx].ukr)
        || '';

    if (portion.mode === 'chapters' && portion.chapters && portion.chapters.length > 0) {
        if (isContiguousCanonicalChapters(portion.chapters)) {
            const first = portion.chapters[0];
            const last = portion.chapters[portion.chapters.length - 1];
            if (first.bookIdx === last.bookIdx) {
                if (first.chap === last.chap) {
                    return `${getName(first.bookIdx)} ${first.chap}`;
                }
                return `${getName(first.bookIdx)} ${first.chap}–${last.chap}`;
            }
            return `${getName(first.bookIdx)} ${first.chap} – ${getName(last.bookIdx)} ${last.chap}`;
        }
        const segments = [];
        for (let i = 0; i < portion.chapters.length; i++) {
            const c = portion.chapters[i];
            const lastSeg = segments[segments.length - 1];
            if (lastSeg && lastSeg.bookIdx === c.bookIdx && c.chap === lastSeg.end + 1) {
                lastSeg.end = c.chap;
            } else {
                segments.push({ bookIdx: c.bookIdx, start: c.chap, end: c.chap });
            }
        }
        return segments
            .map(seg => `${getName(seg.bookIdx)} ${seg.start === seg.end ? seg.start : `${seg.start}–${seg.end}`}`)
            .join(', ');
    }

    if (portion.mode === 'verses' && portion.verses && portion.verses.length > 0) {
        const first = portion.verses[0];
        const last = portion.verses[portion.verses.length - 1];
        if (first.bookIdx === last.bookIdx && first.chap === last.chap) {
            if (first.verse === last.verse) {
                return `${getName(first.bookIdx)} ${first.chap}:${first.verse}`;
            }
            return `${getName(first.bookIdx)} ${first.chap}:${first.verse}–${last.verse}`;
        }
        return `${getName(first.bookIdx)} ${first.chap}:${first.verse} – ${getName(last.bookIdx)} ${last.chap}:${last.verse}`;
    }

    return portion.customText || '';
}

function getTodayPlanPortions(plan, dayOverride, langOverride) {
    if (!plan) return null;
    const totalDays = Math.max(1, parseInt(plan.days, 10) || (Array.isArray(plan.customSchedule) ? plan.customSchedule.length : 1));
    const dayNum = dayOverride || getActivePlanBannerDay(plan);

    if (Array.isArray(plan.customSchedule) && plan.customSchedule.length > 0) {
        const idx = Math.min(plan.customSchedule.length - 1, Math.max(0, dayNum - 1));
        const entry = plan.customSchedule[idx] || {};
        const track1 = buildPortionFromCustomRefs(entry.refs1, entry.text1 || entry.ref1 || '');
        const track2 = (entry.refs2 && entry.refs2.length > 0) || entry.text2 || entry.ref2
            ? buildPortionFromCustomRefs(entry.refs2, entry.text2 || entry.ref2 || '')
            : null;
        return { plan, dayNum, totalDays, track1, track2 };
    }

    const preserveOrder = plan.preserveOrder === true;
    const track1 = computeTrackPortion(plan.track1, dayNum, totalDays, langOverride, preserveOrder, plan.chapterRanges);
    const track2 = (plan.track2 && plan.track2.length > 0)
        ? computeTrackPortion(plan.track2, dayNum, totalDays, langOverride, preserveOrder, plan.chapterRanges2)
        : null;
    return { plan, dayNum, totalDays, track1, track2 };
}

function rebuildTodayPlanHighlightCache() {
    todayChapterHighlightSet = new Set();
    todayVerseHighlightSet = new Set();
    if (!activeReadingPlanState || !activeReadingPlanState.bannerVisible) return;
    const plan = findReadingPlanById(activeReadingPlanState.planId);
    if (!plan) return;
    const info = getTodayPlanPortions(plan);
    if (!info) return;

    const addPortion = (portion) => {
        if (!portion) return;
        if (portion.mode === 'chapters' && portion.chapters) {
            for (let i = 0; i < portion.chapters.length; i++) {
                const c = portion.chapters[i];
                todayChapterHighlightSet.add(`${c.bookIdx}:${c.chap}`);
            }
        } else if (portion.mode === 'verses' && portion.verses) {
            for (let i = 0; i < portion.verses.length; i++) {
                const v = portion.verses[i];
                todayVerseHighlightSet.add(`${v.bookIdx}:${v.chap}:${v.verse}`);
            }
        }
    };

    if (info.track2) {
        if (activeReadingPlanState.bannerPart === 2) {
            addPortion(info.track2);
        } else {
            addPortion(info.track1);
        }
    } else {
        addPortion(info.track1);
    }
}

function isVerseInTodayPlan(bName, chapStr, vNum) {
    if (todayChapterHighlightSet.size === 0 && todayVerseHighlightSet.size === 0) return false;
    const bookIdx = getBookIndexByName(bName);
    if (bookIdx < 0) return false;
    const chapInt = parseInt(chapStr, 10);
    if (todayChapterHighlightSet.has(`${bookIdx}:${chapInt}`)) return true;
    return todayVerseHighlightSet.has(`${bookIdx}:${chapInt}:${vNum}`);
}

function clearTodayHighlightDom() {
    todayChapterHighlightSet.clear();
    todayVerseHighlightSet.clear();
    if (readerLayoutEl) {
        readerLayoutEl.querySelectorAll('.verse-item.plan-today-verse').forEach(el => {
            el.classList.remove('plan-today-verse');
        });
    }
}

function positionTodayReadingPopup() {
    if (!todayReadingPopup || todayReadingPopup.style.display === 'none') return;
    const vh = window.innerHeight;
    let bottomPos = 14;

    const simpleNavEl = document.getElementById('simpleBottomNav');
    if (simpleNavEl) {
        const navRect = simpleNavEl.getBoundingClientRect();
        if (navRect.height > 0 && navRect.top < vh && navRect.bottom >= vh - 8 && navRect.top > vh / 2) {
            bottomPos = Math.max(bottomPos, Math.round(vh - navRect.top + 10));
        }
    }

    const headerEl = document.querySelector('.header');
    if (headerEl) {
        const headerRect = headerEl.getBoundingClientRect();
        if (headerRect.height > 0 && headerRect.width > headerRect.height && headerRect.top > vh / 2 && headerRect.bottom >= vh - 8) {
            bottomPos = Math.max(bottomPos, Math.round(vh - headerRect.top + 10));
        }
    }

    todayReadingPopup.style.top = 'auto';
    todayReadingPopup.style.bottom = `${bottomPos}px`;

    const viewportWidth = document.documentElement.clientWidth || window.innerWidth;
    const layoutRect = readerLayoutEl ? readerLayoutEl.getBoundingClientRect() : null;
    const containerEl = (layoutRect && layoutRect.width > 0)
        ? readerLayoutEl
        : document.querySelector('.book-container');
    const textRect = containerEl ? containerEl.getBoundingClientRect() : null;
    const rightPos = textRect && textRect.width > 0
        ? Math.max(8, Math.round(viewportWidth - textRect.right))
        : 14;

    todayReadingPopup.style.left = 'auto';
    todayReadingPopup.style.right = `${rightPos}px`;
}

function syncReadingPlanUI() {
    const activePlan = activeReadingPlanState ? findReadingPlanById(activeReadingPlanState.planId) : null;
    if (activeReadingPlanState && !activePlan) {
        activeReadingPlanState = null;
        saveActivePlanState();
    }

    const hasActive = Boolean(activePlan && activeReadingPlanState);
    if (readTodayBtn) {
        readTodayBtn.disabled = !hasActive;
        readTodayBtn.setAttribute('aria-disabled', hasActive ? 'false' : 'true');
    }
    if (planProgressBtn) {
        planProgressBtn.disabled = !hasActive;
        planProgressBtn.setAttribute('aria-disabled', hasActive ? 'false' : 'true');
    }
    if (simpleReadTodayBtn) {
        simpleReadTodayBtn.disabled = !hasActive;
        simpleReadTodayBtn.setAttribute('aria-disabled', hasActive ? 'false' : 'true');
        simpleReadTodayBtn.classList.toggle('active', Boolean(hasActive && activeReadingPlanState.bannerVisible));
    }
    if (simplePlanProgressBtn) {
        simplePlanProgressBtn.disabled = !hasActive;
        simplePlanProgressBtn.setAttribute('aria-disabled', hasActive ? 'false' : 'true');
    }
    if (simpleReadTodaySub) {
        if (hasActive) {
            const uiLangForSub = normalizeLang(window.currentUILang);
            const uiCfgForSub = LANG_CONFIG[uiLangForSub] || LANG_CONFIG.ukr;
            const subNames = getLocalizedPlanNames(activePlan, uiLangForSub);
            const subInfo = getTodayPlanPortions(activePlan, null, uiLangForSub);
            if (subInfo) {
                const subDay = uiCfgForSub.planDayOf
                    .replace('{d}', String(subInfo.dayNum))
                    .replace('{n}', String(subInfo.totalDays));
                simpleReadTodaySub.innerText = `${subNames.shortName} • ${subDay}`;
            } else {
                simpleReadTodaySub.innerText = subNames.shortName || '';
            }
        } else {
            simpleReadTodaySub.innerText = '';
        }
    }

    if (!todayReadingPopup) return;
    if (!hasActive || !activeReadingPlanState.bannerVisible) {
        todayReadingPopup.style.display = 'none';
        return;
    }

    const uiLang = normalizeLang(window.currentUILang);
    const uiCfg = LANG_CONFIG[uiLang] || LANG_CONFIG.ukr;
    const names = getLocalizedPlanNames(activePlan, uiLang);
    const info = getTodayPlanPortions(activePlan, null, uiLang);
    if (!info) {
        todayReadingPopup.style.display = 'none';
        return;
    }

    const dayText = uiCfg.planDayOf
        .replace('{d}', String(info.dayNum))
        .replace('{n}', String(info.totalDays));
    const hasTwoParts = Boolean(info.track2);
    const activePart = (hasTwoParts && activeReadingPlanState.bannerPart === 2) ? 2 : 1;

    if (todayReadingMeta) {
        todayReadingMeta.innerText = hasTwoParts
            ? `${names.shortName} • ${dayText} • ${activePart}/2`
            : `${names.shortName} • ${dayText}`;
    }

    const activePortion = (hasTwoParts && activePart === 2) ? info.track2 : info.track1;
    if (todayReadingText) {
        todayReadingText.innerText = formatPortionRange(activePortion, uiLang, false);
    }
    todayReadingPopup.title = (hasTwoParts && activePart === 1)
        ? (uiCfg.planPopupNextHint || uiCfg.planPopupHint)
        : uiCfg.planPopupHint;
    todayReadingPopup.style.display = 'block';
    positionTodayReadingPopup();
    requestAnimationFrame(positionTodayReadingPopup);
}

function markActivePlanDayCompleted(dayNum) {
    if (!activeReadingPlanState) return;
    const plan = findReadingPlanById(activeReadingPlanState.planId);
    if (!plan) return;
    const totalDays = Math.max(1, parseInt(plan.days, 10) || 1);
    const targetDay = Math.min(totalDays, Math.max(1, parseInt(dayNum, 10) || getActivePlanBannerDay(plan)));
    const set = new Set(normalizeCompletedDays(activeReadingPlanState.completedDays));
    set.add(targetDay);
    activeReadingPlanState.completedDays = Array.from(set).sort((a, b) => a - b);
    saveActivePlanState();
    if (isPlanProgressModalOpen()) renderPlanProgressModal();
    if (isOpenPlanModalOpen()) renderOpenPlanModal();
}

function unmarkActivePlanDayCompleted(dayNum) {
    if (!activeReadingPlanState) return;
    const targetDay = parseInt(dayNum, 10);
    if (!Number.isInteger(targetDay) || targetDay < 1) return;
    activeReadingPlanState.completedDays = normalizeCompletedDays(activeReadingPlanState.completedDays).filter(d => d !== targetDay);
    saveActivePlanState();
    if (isPlanProgressModalOpen()) renderPlanProgressModal();
    if (isOpenPlanModalOpen()) renderOpenPlanModal();
}

function dismissTodayReadingBanner(markRead) {
    if (!activeReadingPlanState) return;
    const activePlan = findReadingPlanById(activeReadingPlanState.planId);
    if (markRead && activePlan) {
        const dayToMark = getActivePlanBannerDay(activePlan);
        const set = new Set(normalizeCompletedDays(activeReadingPlanState.completedDays));
        set.add(dayToMark);
        activeReadingPlanState.completedDays = Array.from(set).sort((a, b) => a - b);
    }
    activeReadingPlanState.bannerVisible = false;
    activeReadingPlanState.bannerDay = null;
    activeReadingPlanState.bannerPart = 1;
    saveActivePlanState();
    clearTodayHighlightDom();
    if (todayReadingPopup) todayReadingPopup.style.display = 'none';
    if (simpleReadTodayBtn) simpleReadTodayBtn.classList.remove('active');
    if (isPlanProgressModalOpen()) renderPlanProgressModal();
    if (isOpenPlanModalOpen()) renderOpenPlanModal();
}

function handleTodayReadingPopupClick() {
    if (!activeReadingPlanState) return;
    const activePlan = findReadingPlanById(activeReadingPlanState.planId);
    if (activePlan) {
        const dayToRead = getActivePlanBannerDay(activePlan);
        const info = getTodayPlanPortions(activePlan, dayToRead);
        if (info && info.track2 && activeReadingPlanState.bannerPart !== 2) {
            openPlanDayReading(dayToRead, 2);
            return;
        }
    }
    dismissTodayReadingBanner(true);
}

if (todayReadingPopup) {
    todayReadingPopup.addEventListener('click', (e) => {
        e.stopPropagation();
        handleTodayReadingPopupClick();
    });
    todayReadingPopup.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            handleTodayReadingPopupClick();
        }
    });
}

window.addEventListener('resize', positionTodayReadingPopup);

function openPlanDayReading(dayOverride, partOverride) {
    if (!activeReadingPlanState) return;
    const plan = findReadingPlanById(activeReadingPlanState.planId);
    if (!plan) return;
    const totalDays = getPlanTotalDays(plan);
    const todayDay = getPlanDayNumber(activeReadingPlanState.startDate, totalDays);
    const targetDay = (Number.isInteger(dayOverride) && dayOverride >= 1)
        ? Math.min(totalDays, dayOverride)
        : todayDay;

    ensureBibleData(currentLang).then(() => {
        if (!activeReadingPlanState) return;
        const info = getTodayPlanPortions(plan, targetDay);
        if (!info || !info.track1) return;

        const targetPart = (info.track2 && partOverride === 2) ? 2 : 1;
        activeReadingPlanState.bannerVisible = true;
        activeReadingPlanState.bannerDay = (targetDay === todayDay) ? null : targetDay;
        activeReadingPlanState.bannerPart = targetPart;
        saveActivePlanState();

        const activePortion = (targetPart === 2 && info.track2) ? info.track2 : info.track1;
        let targetRef = '';
        if (activePortion.mode === 'chapters' && activePortion.chapters && activePortion.chapters.length > 0) {
            const first = activePortion.chapters[0];
            targetRef = `${BOOKS[first.bookIdx][currentLang]} ${first.chap}`;
        } else if (activePortion.mode === 'verses' && activePortion.verses && activePortion.verses.length > 0) {
            const first = activePortion.verses[0];
            targetRef = `${BOOKS[first.bookIdx][currentLang]} ${first.chap}:${first.verse}`;
        }

        rebuildTodayPlanHighlightCache();
        syncReadingPlanUI();

        if (targetRef) {
            openRefInPlace(targetRef, currentLang, true);
        }
    }).catch(() => {});
}

function openTodayReading() {
    openPlanDayReading(null);
}

let companionCheckedOnLoad = false;
function maybeAutoOpenCompanionReading() {
    if (companionCheckedOnLoad) return;
    companionCheckedOnLoad = true;
    if (hasUrlRef) return;
    if (!activeReadingPlanState || !activeReadingPlanState.companionEnabled) return;
    if (!findReadingPlanById(activeReadingPlanState.planId)) return;
    const todayKey = getLocalDateKey();
    if (activeReadingPlanState.lastCompanionDate === todayKey) return;
    activeReadingPlanState.lastCompanionDate = todayKey;
    saveActivePlanState();
    openTodayReading();
}

// Модальне вікно "Плани доступні для читання"
function isOpenPlanModalOpen() {
    return Boolean(openPlanModal && openPlanModal.classList.contains('open'));
}

function closeOpenPlanModal() {
    if (!openPlanModal) return;
    openPlanModal.classList.remove('open');
    document.body.style.overflow = '';
    syncSimpleBottomNavHighlight();
}

function formatBooksSummary(bookIndices, uiCfg) {
    const count = Array.isArray(bookIndices) ? bookIndices.length : 0;
    if (count === 0) return '';
    if (count === 66) return uiCfg.planAllBible;
    if (count === 39 && OT_INDICES.every(i => bookIndices.includes(i))) return uiCfg.otLabel;
    if (count === 27 && NT_INDICES.every(i => bookIndices.includes(i))) return uiCfg.ntLabel;
    if (count === 1 && bookIndices[0] === 18) return uiCfg.planPsalms;
    return `${count} ${uiCfg.planBooksWord}`;
}

function createExportIconSvg() {
    const svgNS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(svgNS, 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('fill', 'none');
    svg.setAttribute('stroke', 'currentColor');
    svg.setAttribute('stroke-width', '2');
    svg.setAttribute('stroke-linecap', 'round');
    svg.setAttribute('stroke-linejoin', 'round');
    svg.setAttribute('aria-hidden', 'true');

    const p1 = document.createElementNS(svgNS, 'path');
    p1.setAttribute('d', 'M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4');
    const p2 = document.createElementNS(svgNS, 'polyline');
    p2.setAttribute('points', '7 10 12 15 17 10');
    const p3 = document.createElementNS(svgNS, 'line');
    p3.setAttribute('x1', '12');
    p3.setAttribute('y1', '15');
    p3.setAttribute('x2', '12');
    p3.setAttribute('y2', '3');

    svg.appendChild(p1);
    svg.appendChild(p2);
    svg.appendChild(p3);
    return svg;
}

function getPlanDailyStats(plan) {
    if (!plan) return null;
    const totalDays = getPlanTotalDays(plan);
    let totalChapters = 0;
    let totalWords = 0;

    const addBookChapter = (bookIdx, fraction) => {
        if (!Number.isInteger(bookIdx) || bookIdx < 0 || bookIdx >= BOOKS.length) return;
        const chCount = BOOK_CHAPTER_COUNTS[bookIdx] || 1;
        const avgChapWords = (BOOK_WORD_COUNTS_UK[bookIdx] || 0) / chCount;
        totalChapters += fraction;
        totalWords += avgChapWords * fraction;
    };

    const accumulateRefs = (refs) => {
        if (!Array.isArray(refs)) return;
        for (let i = 0; i < refs.length; i++) {
            const r = refs[i];
            if (!r || !Number.isInteger(r.bookIdx) || r.bookIdx < 0 || r.bookIdx >= BOOKS.length) continue;
            const maxChap = BOOK_CHAPTER_COUNTS[r.bookIdx] || 1;
            const cStart = Math.min(maxChap, Math.max(1, parseInt(r.chapStart, 10) || 1));
            const cEnd = Math.min(maxChap, Math.max(cStart, parseInt(r.chapEnd, 10) || cStart));
            if (r.vStart !== undefined && r.vStart !== null && cStart === cEnd) {
                const vs = Math.max(1, parseInt(r.vStart, 10) || 1);
                const ve = Math.max(vs, parseInt(r.vEnd, 10) || vs);
                const vCount = ve - vs + 1;
                let chapVerses = AVG_VERSES_PER_CHAPTER;
                const dataLang = (bibleDataCache[currentLang] && Object.keys(bibleDataCache[currentLang]).length > 0)
                    ? currentLang
                    : Object.keys(bibleDataCache).find(l => bibleDataCache[l] && Object.keys(bibleDataCache[l]).length > 0);
                if (dataLang) {
                    const bName = BOOKS[r.bookIdx] && BOOKS[r.bookIdx][dataLang];
                    const chapMap = bName ? getBibleIndexFor(dataLang, bibleDataCache[dataLang]).get(bName) : null;
                    const vList = chapMap ? chapMap.get(cStart) : null;
                    if (vList && vList.length > 0) chapVerses = vList.length;
                }
                addBookChapter(r.bookIdx, Math.min(1, vCount / chapVerses));
            } else {
                addBookChapter(r.bookIdx, cEnd - cStart + 1);
            }
        }
    };

    if (Array.isArray(plan.customSchedule) && plan.customSchedule.length > 0) {
        for (let i = 0; i < plan.customSchedule.length; i++) {
            const entry = plan.customSchedule[i];
            if (!entry) continue;
            accumulateRefs(entry.refs1);
            accumulateRefs(entry.refs2);
        }
    } else {
        const preserveOrder = Boolean(plan.preserveOrder);
        const accumulateTrack = (bookIndices, chapterRanges) => {
            const chList = buildTrackChapters(bookIndices, preserveOrder, chapterRanges);
            for (let i = 0; i < chList.length; i++) {
                addBookChapter(chList[i].bookIdx, 1);
            }
        };
        accumulateTrack(plan.track1, plan.chapterRanges);
        if (Array.isArray(plan.track2) && plan.track2.length > 0) {
            accumulateTrack(plan.track2, plan.chapterRanges2);
        }
    }

    if (totalChapters <= 0 || totalWords <= 0) return null;
    return {
        minutesPerDay: Math.max(1, Math.round((totalWords / PLAN_WORDS_PER_MIN_UK) / totalDays)),
        chaptersPerDay: totalChapters / totalDays
    };
}

function getChapterWordForPlanTooltip(value, isDecimal, uiLang) {
    if (uiLang === 'en') return (!isDecimal && value === 1) ? 'chapter' : 'chapters';
    if (uiLang === 'es') return (!isDecimal && value === 1) ? 'capítulo' : 'capítulos';
    if (isDecimal) {
        if (uiLang === 'ru') return 'главы';
        if (uiLang === 'pl') return 'rozdziału';
        return 'розділу';
    }
    const n = Math.abs(Math.round(value));
    const mod100 = n % 100;
    const mod10 = n % 10;
    if (uiLang === 'ru') {
        if (mod100 >= 11 && mod100 <= 14) return 'глав';
        if (mod10 === 1) return 'главу';
        if (mod10 >= 2 && mod10 <= 4) return 'главы';
        return 'глав';
    }
    if (uiLang === 'pl') {
        if (n === 1) return 'rozdział';
        if (mod100 >= 12 && mod100 <= 14) return 'rozdziałów';
        if (mod10 >= 2 && mod10 <= 4) return 'rozdziały';
        return 'rozdziałów';
    }
    if (mod100 >= 11 && mod100 <= 14) return 'розділів';
    if (mod10 === 1) return 'розділ';
    if (mod10 >= 2 && mod10 <= 4) return 'розділи';
    return 'розділів';
}

function getPlanEstimateTooltip(plan, uiLang, uiCfg) {
    const stats = getPlanDailyStats(plan);
    if (!stats || !uiCfg || !uiCfg.planHoverEstimate) return '';
    const roundedInt = Math.round(stats.chaptersPerDay);
    const isInt = Math.abs(stats.chaptersPerDay - roundedInt) < 0.05 && roundedInt >= 1;
    let chStr;
    if (isInt) {
        chStr = String(roundedInt);
    } else {
        const clamped = Math.max(0.1, stats.chaptersPerDay);
        chStr = uiLang === 'en' ? clamped.toFixed(1) : clamped.toFixed(1).replace('.', ',');
    }
    const word = getChapterWordForPlanTooltip(isInt ? roundedInt : stats.chaptersPerDay, !isInt, uiLang);
    return uiCfg.planHoverEstimate
        .replace('{m}', String(stats.minutesPerDay))
        .replace('{c}', chStr)
        .replace('{w}', word);
}

function buildPlanCardElement(plan, uiLang, uiCfg) {
    const names = getLocalizedPlanNames(plan, uiLang);
    const isSelected = plan.id === selectedModalPlanId;
    const isActive = Boolean(activeReadingPlanState && activeReadingPlanState.planId === plan.id);

    const card = document.createElement('div');
    card.className = 'plan-card' + (isSelected ? ' selected' : '');
    const estimateTooltip = getPlanEstimateTooltip(plan, uiLang, uiCfg);
    if (estimateTooltip) card.title = estimateTooltip;
    card.onclick = () => {
        selectedModalPlanId = plan.id;
        renderOpenPlanModal();
    };

    const main = document.createElement('div');
    main.className = 'plan-card-main';

    const top = document.createElement('div');
    top.className = 'plan-card-top';

    const badge = document.createElement('span');
    badge.className = 'plan-short-badge';
    badge.innerText = names.shortName;
    top.appendChild(badge);

    const titleEl = document.createElement('span');
    titleEl.className = 'plan-card-title';
    titleEl.innerText = names.fullName;
    top.appendChild(titleEl);

    if (isActive) {
        const activeTag = document.createElement('span');
        activeTag.className = 'plan-active-tag';
        const dayNum = getPlanDayNumber(activeReadingPlanState.startDate, plan.days);
        const dayLabel = uiCfg.planDayOf.replace('{d}', String(dayNum)).replace('{n}', String(plan.days));
        activeTag.innerText = `${uiCfg.planActiveTag} • ${dayLabel}`;
        top.appendChild(activeTag);
    }

    const subEl = document.createElement('div');
    subEl.className = 'plan-card-sub';
    const scope1 = formatBooksSummary(plan.track1, uiCfg);
    const scope2 = (plan.track2 && plan.track2.length > 0) ? ` + ${formatBooksSummary(plan.track2, uiCfg)} (${uiCfg.planParallelTag})` : '';
    const scopeText = scope1 ? ` • ${scope1}${scope2}` : '';
    subEl.innerText = `${plan.days} ${uiCfg.planDaysWord}${scopeText}`;

    main.appendChild(top);

    const subRow = document.createElement('div');
    subRow.className = 'plan-card-sub-row';
    subRow.appendChild(subEl);

    if (isActive && activeReadingPlanState) {
        const compLabel = document.createElement('label');
        compLabel.className = 'plan-companion-toggle';
        compLabel.title = uiCfg.planCompanionHint;
        compLabel.onclick = (e) => e.stopPropagation();

        const compSpan = document.createElement('span');
        compSpan.innerText = uiCfg.planCompanionLabel;

        const compCb = document.createElement('input');
        compCb.type = 'checkbox';
        compCb.checked = Boolean(activeReadingPlanState.companionEnabled);
        compCb.onchange = (e) => {
            e.stopPropagation();
            if (!activeReadingPlanState) return;
            activeReadingPlanState.companionEnabled = Boolean(compCb.checked);
            saveActivePlanState();
        };

        compLabel.appendChild(compSpan);
        compLabel.appendChild(compCb);
        subRow.appendChild(compLabel);
    }

    main.appendChild(subRow);
    card.appendChild(main);

    const actions = document.createElement('div');
    actions.className = 'plan-card-actions';

    if (!plan.builtin) {
        const delBtn = document.createElement('button');
        delBtn.type = 'button';
        delBtn.className = 'plan-delete-btn';
        const delLabel = document.createElement('span');
        delLabel.className = 'plan-delete-label';
        delLabel.innerText = uiCfg.deletePlanText;
        const delX = document.createElement('span');
        delX.className = 'plan-delete-x';
        delX.setAttribute('aria-hidden', 'true');
        delX.innerText = '✕';
        delBtn.appendChild(delLabel);
        delBtn.appendChild(delX);
        delBtn.title = uiCfg.deletePlanText;
        delBtn.setAttribute('aria-label', uiCfg.deletePlanText);
        delBtn.onclick = (e) => {
            e.stopPropagation();
            openDeletePlanModal(plan.id);
        };
        actions.appendChild(delBtn);
    }

    const exportBtn = document.createElement('button');
    exportBtn.type = 'button';
    exportBtn.className = 'plan-export-btn';
    exportBtn.title = uiCfg.exportPlanTitle;
    exportBtn.setAttribute('aria-label', uiCfg.exportPlanTitle);
    exportBtn.appendChild(createExportIconSvg());
    exportBtn.onclick = (e) => {
        e.stopPropagation();
        selectedModalPlanId = plan.id;
        openExportPlanModal(plan.id);
    };
    actions.appendChild(exportBtn);

    card.appendChild(actions);
    return card;
}

function renderOpenPlanModal() {
    if (!openPlanModalBody) return;
    const uiLang = window.currentUILang;
    const uiCfg = LANG_CONFIG[uiLang] || LANG_CONFIG.ukr;
    const plans = getAllReadingPlans();
    if (!findReadingPlanById(selectedModalPlanId)) {
        selectedModalPlanId = (activeReadingPlanState && findReadingPlanById(activeReadingPlanState.planId))
            ? activeReadingPlanState.planId
            : plans[0].id;
    }

    const selectedPlan = findReadingPlanById(selectedModalPlanId);
    if (openPlanPreviewBox) {
        let previewText = '';
        if (selectedPlan) {
            const previewDay = (activeReadingPlanState && activeReadingPlanState.planId === selectedPlan.id)
                ? getPlanDayNumber(activeReadingPlanState.startDate, selectedPlan.days)
                : 1;
            const info = getTodayPlanPortions(selectedPlan, previewDay, uiLang);
            if (info) {
                const p1Text = formatPortionRange(info.track1, uiLang, false);
                const p2Text = info.track2 ? formatPortionRange(info.track2, uiLang, false) : '';
                const dayHeader = uiCfg.planDayOf.replace('{d}', String(previewDay)).replace('{n}', String(selectedPlan.days));
                previewText = `${dayHeader} (${uiCfg.planTodayLabel} ${p2Text ? `${p1Text}  |  ${p2Text}` : p1Text})`;
            }
        }
        if (previewText) {
            openPlanPreviewBox.innerText = previewText;
            openPlanPreviewBox.style.display = 'block';
        } else {
            openPlanPreviewBox.textContent = '';
            openPlanPreviewBox.style.display = 'none';
        }
    }

    openPlanModalBody.textContent = '';

    const generalPlans = PRESET_READING_PLANS;
    const myPlans = customReadingPlans.filter(p => p.source !== 'imported');
    const uploadedPlans = customReadingPlans.filter(p => p.source === 'imported');

    const sections = [
        { title: uiCfg.planSectionGeneral, items: generalPlans, emptyText: '' },
        { title: uiCfg.planSectionMine, items: myPlans, emptyText: uiCfg.planSectionEmptyMine },
        { title: uiCfg.planSectionUploaded, items: uploadedPlans, emptyText: uiCfg.planSectionEmptyUploaded }
    ];

    sections.forEach((sec) => {
        const heading = document.createElement('div');
        heading.className = 'plan-section-heading';
        heading.innerText = sec.title;
        openPlanModalBody.appendChild(heading);

        if (sec.items.length === 0) {
            const emptyEl = document.createElement('div');
            emptyEl.className = 'plan-section-empty';
            emptyEl.innerText = sec.emptyText;
            openPlanModalBody.appendChild(emptyEl);
            return;
        }

        const listEl = document.createElement('div');
        listEl.className = 'plan-list';
        sec.items.forEach((plan) => {
            listEl.appendChild(buildPlanCardElement(plan, uiLang, uiCfg));
        });
        openPlanModalBody.appendChild(listEl);
    });

    if (resetPlanBtn) {
        const hasActive = Boolean(activeReadingPlanState && findReadingPlanById(activeReadingPlanState.planId));
        resetPlanBtn.disabled = !hasActive;
        resetPlanBtn.setAttribute('aria-disabled', hasActive ? 'false' : 'true');
    }
}

function openOpenPlanModal() {
    if (!openPlanModal) return;
    closeAllMenus();
    if (activeReadingPlanState && findReadingPlanById(activeReadingPlanState.planId)) {
        selectedModalPlanId = activeReadingPlanState.planId;
    }
    const uiLang = normalizeLang(window.currentUILang);
    ensureBibleData(uiLang).catch(() => {}).finally(() => {
        renderOpenPlanModal();
        if (openPlanModalBody) openPlanModalBody.scrollTop = 0;
        openPlanModal.classList.add('open');
        document.body.style.overflow = 'hidden';
        syncSimpleBottomNavHighlight();
    });
}

if (openPlanCloseBtn) openPlanCloseBtn.onclick = closeOpenPlanModal;
if (openPlanModal) {
    openPlanModal.addEventListener('click', (e) => {
        if (e.target === openPlanModal) closeOpenPlanModal();
    });
}

let pendingStartPlanId = null;

function isStartPlanModalOpen() {
    return Boolean(startPlanModal && (startPlanModal.style.display === 'flex' || startPlanModal.classList.contains('open')));
}

function closeStartPlanModal() {
    if (!startPlanModal) return;
    startPlanModal.classList.remove('open');
    startPlanModal.style.display = 'none';
    pendingStartPlanId = null;
    if (!isOpenPlanModalOpen() && !isCreatePlanModalOpen() && !isExportPlanModalOpen() && !isFinishPlanModalOpen() && !isDeletePlanModalOpen() && !isPlanProgressModalOpen()) {
        document.body.style.overflow = '';
    }
    syncSimpleBottomNavHighlight();
}

function openStartPlanModal(planId) {
    const plan = findReadingPlanById(planId);
    if (!plan || !startPlanModal) return;
    pendingStartPlanId = plan.id;
    const uiCfg = LANG_CONFIG[window.currentUILang] || LANG_CONFIG.ukr;
    const names = getLocalizedPlanNames(plan, window.currentUILang);
    if (startPlanModalQuestion) startPlanModalQuestion.innerText = uiCfg.startPlanQuestion;
    if (startPlanModalName) startPlanModalName.innerText = `${names.shortName} — ${names.fullName}`;
    if (startPlanModalWarning) startPlanModalWarning.innerText = uiCfg.startPlanWarning;
    if (confirmStartPlanBtn) confirmStartPlanBtn.innerText = uiCfg.startPlanConfirm;
    if (cancelStartPlanBtn) cancelStartPlanBtn.innerText = uiCfg.cancelPlanText;
    startPlanModal.classList.add('open');
    startPlanModal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
    syncSimpleBottomNavHighlight();
}

function startReadingPlanById(planId) {
    const plan = findReadingPlanById(planId);
    if (!plan) return;
    const prevCompanion = activeReadingPlanState ? Boolean(activeReadingPlanState.companionEnabled) : false;
    activeReadingPlanState = {
        planId: plan.id,
        startDate: parseYmdDate(plan.startDate) ? plan.startDate : getLocalDateKey(),
        bannerVisible: true,
        bannerDay: null,
        bannerPart: 1,
        completedDays: [],
        companionEnabled: prevCompanion,
        lastCompanionDate: getLocalDateKey()
    };
    saveActivePlanState();
    rebuildTodayPlanHighlightCache();
    syncReadingPlanUI();
    closeOpenPlanModal();
    openTodayReading();
}

if (startPlanBtn) {
    startPlanBtn.onclick = () => {
        const plan = findReadingPlanById(selectedModalPlanId);
        if (!plan) return;
        openStartPlanModal(plan.id);
    };
}
if (cancelStartPlanBtn) cancelStartPlanBtn.onclick = closeStartPlanModal;
if (startPlanModal) {
    startPlanModal.addEventListener('click', (e) => {
        if (e.target === startPlanModal) closeStartPlanModal();
    });
}
if (confirmStartPlanBtn) {
    confirmStartPlanBtn.onclick = () => {
        const targetId = pendingStartPlanId;
        closeStartPlanModal();
        if (!targetId) return;
        startReadingPlanById(targetId);
    };
}

if (resetPlanBtn) {
    resetPlanBtn.onclick = () => {
        if (!activeReadingPlanState || !findReadingPlanById(activeReadingPlanState.planId)) return;
        openFinishPlanModal();
    };
}

// Діалогове вікно підтвердження завершення активного плану
function isFinishPlanModalOpen() {
    return Boolean(finishPlanModal && (finishPlanModal.style.display === 'flex' || finishPlanModal.classList.contains('open')));
}

function closeFinishPlanModal() {
    if (!finishPlanModal) return;
    finishPlanModal.classList.remove('open');
    finishPlanModal.style.display = 'none';
    if (!isOpenPlanModalOpen() && !isCreatePlanModalOpen() && !isExportPlanModalOpen() && !isPlanProgressModalOpen()) {
        document.body.style.overflow = '';
    }
    syncSimpleBottomNavHighlight();
}

function openFinishPlanModal() {
    if (!finishPlanModal || !activeReadingPlanState) return;
    const plan = findReadingPlanById(activeReadingPlanState.planId);
    if (!plan) return;
    const uiCfg = LANG_CONFIG[window.currentUILang] || LANG_CONFIG.ukr;
    const names = getLocalizedPlanNames(plan, window.currentUILang);
    const doneCount = getCompletedDaysCount(plan);
    if (finishPlanModalQuestion) finishPlanModalQuestion.innerText = uiCfg.finishPlanQuestion;
    if (finishPlanModalName) finishPlanModalName.innerText = `${names.shortName} — ${names.fullName} (${doneCount}/${plan.days})`;
    if (confirmFinishPlanBtn) confirmFinishPlanBtn.innerText = uiCfg.finishPlanConfirm;
    if (cancelFinishPlanBtn) cancelFinishPlanBtn.innerText = uiCfg.cancelPlanText;
    finishPlanModal.classList.add('open');
    finishPlanModal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
    syncSimpleBottomNavHighlight();
}

if (cancelFinishPlanBtn) cancelFinishPlanBtn.onclick = closeFinishPlanModal;
if (finishPlanModal) {
    finishPlanModal.addEventListener('click', (e) => {
        if (e.target === finishPlanModal) closeFinishPlanModal();
    });
}
if (confirmFinishPlanBtn) {
    confirmFinishPlanBtn.onclick = () => {
        closeFinishPlanModal();
        activeReadingPlanState = null;
        saveActivePlanState();
        clearTodayHighlightDom();
        syncReadingPlanUI();
        if (isOpenPlanModalOpen()) renderOpenPlanModal();
        if (isPlanProgressModalOpen()) closePlanProgressModal();
    };
}

// Модальне вікно прогресу активного плану
function isPlanProgressModalOpen() {
    return Boolean(planProgressModal && planProgressModal.classList.contains('open'));
}

function closePlanProgressModal() {
    if (!planProgressModal) return;
    planProgressModal.classList.remove('open');
    document.body.style.overflow = '';
    syncSimpleBottomNavHighlight();
}

function renderPlanProgressModal() {
    if (!planProgressModalBody || !planProgressSummary) return;
    const uiLang = normalizeLang(window.currentUILang);
    const uiCfg = LANG_CONFIG[uiLang] || LANG_CONFIG.ukr;
    const plan = activeReadingPlanState ? findReadingPlanById(activeReadingPlanState.planId) : null;

    planProgressSummary.textContent = '';
    planProgressModalBody.textContent = '';

    if (!plan || !activeReadingPlanState) {
        const emptyEl = document.createElement('div');
        emptyEl.className = 'recent-history-empty';
        emptyEl.innerText = uiCfg.planProgressEmpty;
        planProgressModalBody.appendChild(emptyEl);
        return;
    }

    const totalDays = getPlanTotalDays(plan);
    const todayDay = getPlanDayNumber(activeReadingPlanState.startDate, totalDays);
    const completedSet = new Set(normalizeCompletedDays(activeReadingPlanState.completedDays));
    let completedCount = 0;
    completedSet.forEach(d => {
        if (d >= 1 && d <= totalDays) completedCount++;
    });
    const pct = Math.round((completedCount / totalDays) * 100);
    const names = getLocalizedPlanNames(plan, uiLang);

    const summaryRow = document.createElement('div');
    summaryRow.className = 'plan-progress-summary-row';

    const nameEl = document.createElement('span');
    nameEl.className = 'plan-progress-plan-name';
    nameEl.innerText = names.shortName;
    nameEl.title = names.fullName;

    const statsEl = document.createElement('span');
    statsEl.className = 'plan-progress-stats';
    statsEl.innerText = `${completedCount} / ${totalDays} (${pct}%)`;

    summaryRow.appendChild(nameEl);
    summaryRow.appendChild(statsEl);

    const barTrack = document.createElement('div');
    barTrack.className = 'plan-progress-bar-track';
    const barFill = document.createElement('div');
    barFill.className = 'plan-progress-bar-fill';
    barFill.style.width = `${pct}%`;
    barTrack.appendChild(barFill);

    planProgressSummary.appendChild(summaryRow);
    planProgressSummary.appendChild(barTrack);

    const hasCustomSchedule = Array.isArray(plan.customSchedule) && plan.customSchedule.length > 0;
    const preserveOrder = plan.preserveOrder === true;
    const track1Cache = hasCustomSchedule ? null : buildTrackPortionCache(plan.track1, totalDays, uiLang, preserveOrder, plan.chapterRanges);
    const track2Cache = (!hasCustomSchedule && Array.isArray(plan.track2) && plan.track2.length > 0)
        ? buildTrackPortionCache(plan.track2, totalDays, uiLang, preserveOrder, plan.chapterRanges2)
        : null;

    const listEl = document.createElement('div');
    listEl.className = 'plan-progress-list';
    const frag = document.createDocumentFragment();
    const isYearlyPlan = totalDays === 365 || totalDays === 366;
    let currentGroupKey = null;
    let currentGridEl = null;

    for (let day = 1; day <= totalDays; day++) {
        const isDone = completedSet.has(day);
        const isToday = day === todayDay;
        const isMissed = !isDone && day < todayDay;

        const dateStr = getPlanDateForDay(activeReadingPlanState.startDate, day);
        const groupKey = (isYearlyPlan && dateStr && dateStr.length >= 10)
            ? `${dateStr.slice(6, 10)}-${dateStr.slice(3, 5)}`
            : `g-${Math.floor((day - 1) / 30)}`;
        if (groupKey !== currentGroupKey) {
            currentGroupKey = groupKey;
            currentGridEl = document.createElement('div');
            currentGridEl.className = 'plan-progress-grid';
            frag.appendChild(currentGridEl);
        }

        const row = document.createElement('div');
        row.className = 'plan-progress-row'
            + (isDone ? ' is-completed' : '')
            + (isToday ? ' is-today' : '')
            + (isMissed ? ' is-missed' : '');
        row.dataset.day = String(day);

        const fullDayLabel = uiCfg.planDayOf.replace('{d}', String(day)).replace('{n}', String(totalDays));
        const headEl = document.createElement('div');
        headEl.className = 'plan-progress-head';

        const infoEl = document.createElement('div');
        infoEl.className = 'plan-progress-info';

        const shortDate = dateStr ? dateStr.slice(0, 5) : '';
        if (shortDate) {
            const dateEl = document.createElement('span');
            dateEl.className = 'plan-progress-date';
            let statusSuffix = '';
            if (isToday) statusSuffix = ` • ${uiCfg.planProgressTodayTag}`;
            else if (isDone) statusSuffix = ` • ${uiCfg.planProgressDayRead}`;
            else if (isMissed) statusSuffix = ` • ${uiCfg.planProgressDayMissed}`;
            dateEl.innerText = shortDate;
            dateEl.title = `${fullDayLabel} (${dateStr})${statusSuffix}`;
            infoEl.appendChild(dateEl);
        }

        const metaEl = document.createElement('span');
        metaEl.className = 'plan-progress-meta';
        metaEl.innerText = `${day}/${totalDays}`;
        infoEl.appendChild(metaEl);

        const cb = document.createElement('input');
        cb.type = 'checkbox';
        cb.className = 'plan-progress-checkbox';
        cb.checked = isDone;
        cb.setAttribute('aria-label', fullDayLabel);
        cb.onclick = (e) => {
            e.stopPropagation();
            if (!isDone) {
                e.preventDefault();
                closePlanProgressModal();
                openPlanDayReading(day);
            } else {
                unmarkActivePlanDayCompleted(day);
            }
        };

        headEl.appendChild(infoEl);
        headEl.appendChild(cb);
        row.appendChild(headEl);

        let t1Portion = null;
        let t2Portion = null;
        if (hasCustomSchedule) {
            const idx = Math.min(plan.customSchedule.length - 1, Math.max(0, day - 1));
            const entry = plan.customSchedule[idx] || {};
            t1Portion = buildPortionFromCustomRefs(entry.refs1, entry.text1 || entry.ref1 || '');
            t2Portion = (entry.refs2 && entry.refs2.length > 0) || entry.text2 || entry.ref2
                ? buildPortionFromCustomRefs(entry.refs2, entry.text2 || entry.ref2 || '')
                : null;
        } else {
            t1Portion = getPortionFromTrackCache(track1Cache, day);
            t2Portion = getPortionFromTrackCache(track2Cache, day);
        }

        const p1Short = t1Portion ? formatPortionRange(t1Portion, uiLang, true) : '';
        const p2Short = t2Portion ? formatPortionRange(t2Portion, uiLang, true) : '';
        const p1Full = t1Portion ? formatPortionRange(t1Portion, uiLang, false) : '';
        const p2Full = t2Portion ? formatPortionRange(t2Portion, uiLang, false) : '';
        const passageEl = document.createElement('div');
        passageEl.className = 'plan-progress-passage';
        passageEl.innerText = p2Short ? `${p1Short} | ${p2Short}` : p1Short;

        const fullPassageText = p2Full ? `${p1Full} | ${p2Full}` : p1Full;
        const statusText = isToday
            ? ` • ${uiCfg.planProgressTodayTag}`
            : (isDone ? ` • ${uiCfg.planProgressDayRead}` : (isMissed ? ` • ${uiCfg.planProgressDayMissed}` : ''));
        row.title = `${fullDayLabel}${dateStr ? ' (' + dateStr + ')' : ''}${statusText} — ${fullPassageText}`;

        row.appendChild(passageEl);

        row.onclick = () => {
            closePlanProgressModal();
            openPlanDayReading(day);
        };

        currentGridEl.appendChild(row);
    }

    listEl.appendChild(frag);
    planProgressModalBody.appendChild(listEl);
}

function focusPlanProgressModalScroll() {
    if (!planProgressModalBody) return;
    const focusRow = planProgressModalBody.querySelector('.plan-progress-row.is-missed')
        || planProgressModalBody.querySelector('.plan-progress-row.is-today');
    if (focusRow) {
        const bodyRect = planProgressModalBody.getBoundingClientRect();
        const rowRect = focusRow.getBoundingClientRect();
        planProgressModalBody.scrollTop = Math.max(0, rowRect.top - bodyRect.top + planProgressModalBody.scrollTop - 12);
    } else {
        planProgressModalBody.scrollTop = 0;
    }
}

function openPlanProgressModal() {
    if (!planProgressModal || !activeReadingPlanState) return;
    const plan = findReadingPlanById(activeReadingPlanState.planId);
    if (!plan) return;
    closeAllMenus();
    const uiLang = normalizeLang(window.currentUILang);
    const totalDays = getPlanTotalDays(plan);
    const hasCustomSchedule = Array.isArray(plan.customSchedule) && plan.customSchedule.length > 0;
    const preserveOrder = plan.preserveOrder === true;
    const needsVerseData = !hasCustomSchedule && (
        buildTrackChapters(plan.track1, preserveOrder, plan.chapterRanges).length < totalDays ||
        (Array.isArray(plan.track2) && plan.track2.length > 0 && buildTrackChapters(plan.track2, preserveOrder, plan.chapterRanges2).length < totalDays)
    );
    const hasCachedLangData = Boolean(bibleDataCache[uiLang] && Object.keys(bibleDataCache[uiLang]).length > 0);

    const showModal = () => {
        renderPlanProgressModal();
        planProgressModal.classList.add('open');
        document.body.style.overflow = 'hidden';
        syncSimpleBottomNavHighlight();
        focusPlanProgressModalScroll();
    };

    if (!needsVerseData || hasCachedLangData) {
        showModal();
    } else {
        ensureBibleData(uiLang).catch(() => {}).finally(() => {
            showModal();
        });
    }
}

if (planProgressCloseBtn) planProgressCloseBtn.onclick = closePlanProgressModal;
if (planProgressModal) {
    planProgressModal.addEventListener('click', (e) => {
        if (e.target === planProgressModal) closePlanProgressModal();
    });
}

// Діалогове вікно підтвердження видалення плану
function isDeletePlanModalOpen() {
    return Boolean(deletePlanModal && (deletePlanModal.style.display === 'flex' || deletePlanModal.classList.contains('open')));
}

function closeDeletePlanModal() {
    if (!deletePlanModal) return;
    deletePlanModal.classList.remove('open');
    deletePlanModal.style.display = 'none';
    pendingDeletePlanId = null;
    if (!isOpenPlanModalOpen() && !isCreatePlanModalOpen() && !isExportPlanModalOpen() && !isFinishPlanModalOpen() && !isPlanProgressModalOpen()) {
        document.body.style.overflow = '';
    }
    syncSimpleBottomNavHighlight();
}

function openDeletePlanModal(planId) {
    const plan = findReadingPlanById(planId);
    if (!plan || plan.builtin || !deletePlanModal) return;
    pendingDeletePlanId = plan.id;
    const uiCfg = LANG_CONFIG[window.currentUILang] || LANG_CONFIG.ukr;
    const names = getLocalizedPlanNames(plan, window.currentUILang);
    if (deletePlanModalQuestion) deletePlanModalQuestion.innerText = uiCfg.deletePlanQuestion;
    if (deletePlanModalName) deletePlanModalName.innerText = `${names.shortName} — ${names.fullName}`;
    if (confirmDeletePlanBtn) confirmDeletePlanBtn.innerText = uiCfg.deletePlanConfirm;
    if (cancelDeletePlanBtn) cancelDeletePlanBtn.innerText = uiCfg.cancelPlanText;
    deletePlanModal.classList.add('open');
    deletePlanModal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
    syncSimpleBottomNavHighlight();
}

if (cancelDeletePlanBtn) cancelDeletePlanBtn.onclick = closeDeletePlanModal;
if (deletePlanModal) {
    deletePlanModal.addEventListener('click', (e) => {
        if (e.target === deletePlanModal) closeDeletePlanModal();
    });
}
if (confirmDeletePlanBtn) {
    confirmDeletePlanBtn.onclick = () => {
        const targetId = pendingDeletePlanId;
        closeDeletePlanModal();
        if (!targetId) return;
        customReadingPlans = customReadingPlans.filter(p => p.id !== targetId);
        saveCustomPlansState();
        if (activeReadingPlanState && activeReadingPlanState.planId === targetId) {
            activeReadingPlanState = null;
            saveActivePlanState();
            clearTodayHighlightDom();
            syncReadingPlanUI();
        }
        if (selectedModalPlanId === targetId) {
            selectedModalPlanId = PRESET_READING_PLANS[0].id;
        }
        renderOpenPlanModal();
    };
}

// Модальне вікно вивантаження плану (JSON / PDF)
function isExportPlanModalOpen() {
    return Boolean(exportPlanModal && (exportPlanModal.style.display === 'flex' || exportPlanModal.classList.contains('open')));
}

function closeExportPlanModal() {
    if (!exportPlanModal) return;
    exportPlanModal.classList.remove('open');
    exportPlanModal.style.display = 'none';
    if (exportPlanError) exportPlanError.innerText = '';
    if (!isOpenPlanModalOpen() && !isCreatePlanModalOpen()) {
        document.body.style.overflow = '';
    }
    syncSimpleBottomNavHighlight();
}

function openExportPlanModal(planId) {
    const plan = findReadingPlanById(planId);
    if (!plan || !exportPlanModal) return;
    pendingExportPlanId = plan.id;
    const uiCfg = LANG_CONFIG[window.currentUILang] || LANG_CONFIG.ukr;
    const names = getLocalizedPlanNames(plan, window.currentUILang);
    if (exportPlanModalName) {
        exportPlanModalName.innerText = `${names.shortName} — ${names.fullName}`;
    }
    if (exportPlanError) exportPlanError.innerText = '';
    if (exportPlanPdfBtn) {
        exportPlanPdfBtn.disabled = false;
        exportPlanPdfBtn.innerText = uiCfg.exportPdfBtn;
    }
    exportPlanModal.classList.add('open');
    exportPlanModal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
    syncSimpleBottomNavHighlight();
}

function sanitizeFileSlug(name) {
    const cleaned = String(name || 'reading-plan')
        .replace(/[<>:"/\\|?*\x00-\x1f]+/g, '')
        .trim()
        .replace(/\s+/g, '_');
    return cleaned.slice(0, 48) || 'reading-plan';
}

function triggerBlobDownload(blob, filename) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    setTimeout(() => {
        if (a.parentNode) a.parentNode.removeChild(a);
        URL.revokeObjectURL(url);
    }, 2500);
}

function utf8ToBase64(str) {
    const bytes = new TextEncoder().encode(str);
    let bin = '';
    const chunk = 0x8000;
    for (let i = 0; i < bytes.length; i += chunk) {
        bin += String.fromCharCode.apply(null, bytes.subarray(i, i + chunk));
    }
    return btoa(bin);
}

function base64ToUtf8(b64) {
    const bin = atob(b64);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) {
        bytes[i] = bin.charCodeAt(i);
    }
    return new TextDecoder().decode(bytes);
}

function buildPortablePlanPayload(plan, uiLangOverride) {
    const uiLang = normalizeLang(uiLangOverride || window.currentUILang);
    const names = getLocalizedPlanNames(plan, uiLang);
    const validStart = parseYmdDate(plan.startDate) ? plan.startDate : null;
    const payload = {
        format: 'bible-searcher-plan',
        version: 1,
        shortName: names.shortName,
        fullName: names.fullName,
        days: plan.days,
        track1: Array.isArray(plan.track1) ? plan.track1.slice() : [],
        track2: Array.isArray(plan.track2) && plan.track2.length > 0 ? plan.track2.slice() : null,
        startDate: validStart,
        noDate: validStart ? false : (plan.noDate === true || !plan.builtin)
    };
    if (plan.preserveOrder === true) {
        payload.preserveOrder = true;
    }
    if (Array.isArray(plan.chapterRanges) && plan.chapterRanges.length > 0) {
        payload.chapterRanges = plan.chapterRanges.map(seg => seg.slice());
    }
    if (Array.isArray(plan.customSchedule) && plan.customSchedule.length > 0) {
        payload.customSchedule = plan.customSchedule;
    }
    return payload;
}

async function exportPlanToJson(plan) {
    const uiLang = normalizeLang(window.currentUILang);
    await ensureBibleData(uiLang).catch(() => {});
    const payload = buildPortablePlanPayload(plan, uiLang);
    const schedulePreview = [];
    for (let d = 1; d <= plan.days; d++) {
        const info = getTodayPlanPortions(plan, d, uiLang);
        if (!info) continue;
        const p1 = formatPortionRange(info.track1, uiLang, false);
        const p2 = info.track2 ? formatPortionRange(info.track2, uiLang, false) : '';
        schedulePreview.push(p2 ? { day: d, passage: p1, parallel: p2 } : { day: d, passage: p1 });
    }
    payload.schedule = schedulePreview;

    const jsonStr = JSON.stringify(payload, null, 2);
    const blob = new Blob([jsonStr], { type: 'application/json;charset=utf-8' });
    const filename = `${sanitizeFileSlug(payload.shortName)}.bibleplan.json`;
    triggerBlobDownload(blob, filename);
}

const pdfAssetCache = {
    libsPromise: null,
    regularFont: null,
    boldFont: null
};

function loadScriptOnce(src) {
    return new Promise((resolve, reject) => {
        if (document.querySelector(`script[data-vendor-src="${src}"]`)) {
            resolve();
            return;
        }
        const s = document.createElement('script');
        s.src = src;
        s.async = true;
        s.dataset.vendorSrc = src;
        s.onload = () => resolve();
        s.onerror = () => reject(new Error(`Failed to load ${src}`));
        document.head.appendChild(s);
    });
}

async function ensurePdfLibsLoaded(needFonts) {
    if (!pdfAssetCache.libsPromise) {
        pdfAssetCache.libsPromise = (async () => {
            await loadScriptOnce('vendor/pdf-lib.min.js');
            await loadScriptOnce('vendor/fontkit.umd.min.js');
        })().catch((err) => {
            pdfAssetCache.libsPromise = null;
            throw err;
        });
    }
    await pdfAssetCache.libsPromise;
    if (needFonts) {
        if (!pdfAssetCache.regularFont) {
            const res = await fetch('fonts/DejaVuSans.ttf');
            if (!res.ok) throw new Error('Font fetch failed');
            pdfAssetCache.regularFont = new Uint8Array(await res.arrayBuffer());
        }
        if (!pdfAssetCache.boldFont) {
            const resB = await fetch('fonts/DejaVuSans-Bold.ttf');
            if (!resB.ok) throw new Error('Bold font fetch failed');
            pdfAssetCache.boldFont = new Uint8Array(await resB.arrayBuffer());
        }
    }
}

const MONTH_DAYS_28_FEB = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

function fitPdfTextWidth(font, text, maxWidth, startSize, minSize) {
    let size = startSize;
    const str = String(text || '');
    while (size > minSize && font.widthOfTextAtSize(str, size) > maxWidth) {
        size -= 0.4;
    }
    if (font.widthOfTextAtSize(str, size) <= maxWidth) {
        return { text: str, size };
    }
    let truncated = str;
    while (truncated.length > 3 && font.widthOfTextAtSize(truncated + '…', size) > maxWidth) {
        truncated = truncated.slice(0, -1);
    }
    return { text: truncated + '…', size };
}

async function exportPlanToPdf(plan) {
    const uiLang = normalizeLang(window.currentUILang);
    const uiCfg = LANG_CONFIG[uiLang] || LANG_CONFIG.ukr;
    await ensureBibleData(uiLang).catch(() => {});
    await ensurePdfLibsLoaded(true);

    const { PDFDocument, rgb } = window.PDFLib;
    const pdfDoc = await PDFDocument.create();
    pdfDoc.registerFontkit(window.fontkit);

    const regularFont = await pdfDoc.embedFont(pdfAssetCache.regularFont);
    const boldFont = await pdfDoc.embedFont(pdfAssetCache.boldFont);

    const names = getLocalizedPlanNames(plan, uiLang);
    const portable = buildPortablePlanPayload(plan, uiLang);
    pdfDoc.setTitle(names.fullName);
    pdfDoc.setSubject('BSPLAN1:' + utf8ToBase64(JSON.stringify(portable)));
    pdfDoc.setKeywords(['BSPLAN1', 'bible-reading-plan']);

    // Будуємо список щоденних уривків мовою інтерфейсу
    const allDays = [];
    for (let d = 1; d <= plan.days; d++) {
        const info = getTodayPlanPortions(plan, d, uiLang);
        const p1 = info ? formatPortionRange(info.track1, uiLang, true) : '';
        const p2 = (info && info.track2) ? formatPortionRange(info.track2, uiLang, true) : '';
        const passageText = p2 ? `${p1} | ${p2}` : p1;
        allDays.push({ globalDay: d, passageText });
    }

    // Ділимо список на місяці залежно від дати початку або режиму без дати
    const months = [];
    const parsedStart = parseYmdDate(plan.startDate);
    if (parsedStart) {
        let currentGroup = null;
        for (let i = 0; i < allDays.length; i++) {
            const dt = new Date(parsedStart.year, parsedStart.month - 1, parsedStart.day + i);
            const yr = dt.getFullYear();
            const mo = dt.getMonth();
            const key = `${yr}-${mo}`;
            if (!currentGroup || currentGroup.key !== key) {
                const monthName = (uiCfg.monthNames && uiCfg.monthNames[mo]) || `Month ${mo + 1}`;
                currentGroup = {
                    key,
                    title: `${monthName} ${yr}`,
                    items: []
                };
                months.push(currentGroup);
            }
            currentGroup.items.push({
                dayInMonth: dt.getDate(),
                globalDay: allDays[i].globalDay,
                passageText: allDays[i].passageText
            });
        }
    } else {
        const useNumberedMonths = !plan.builtin;
        let cursor = 0;
        let mIdx = 0;
        while (cursor < allDays.length) {
            const len = MONTH_DAYS_28_FEB[mIdx % 12];
            const count = Math.min(len, allDays.length - cursor);
            let monthTitle;
            if (useNumberedMonths) {
                monthTitle = (uiCfg.pdfMonthNumLabel || 'Month {m}').replace('{m}', String(mIdx + 1));
            } else {
                const yearNum = Math.floor(mIdx / 12) + 1;
                const baseMonthName = (uiCfg.monthNames && uiCfg.monthNames[mIdx % 12]) || `Month ${(mIdx % 12) + 1}`;
                monthTitle = allDays.length > 365
                    ? `${baseMonthName} (${uiCfg.pdfYearLabel.replace('{y}', String(yearNum))})`
                    : baseMonthName;
            }
            const items = [];
            for (let k = 0; k < count; k++) {
                items.push({
                    dayInMonth: k + 1,
                    globalDay: allDays[cursor + k].globalDay,
                    passageText: allDays[cursor + k].passageText
                });
            }
            months.push({ title: monthTitle, items });
            cursor += count;
            mIdx++;
        }
    }

    const PAGE_W = 595.28;
    const PAGE_H = 841.89;
    const MARGIN_X = 28;
    const MARGIN_TOP = 26;
    const MARGIN_BOTTOM = 24;
    const CONTENT_W = PAGE_W - MARGIN_X * 2;
    const COL_GAP = 12;
    const COL_W = (CONTENT_W - COL_GAP) / 2;
    const DAY_W = 24;
    const BOX_W = 22;
    const PASSAGE_W = COL_W - DAY_W - BOX_W;
    const ROW_H = 12.6;
    const SUBHDR_H = 13.5;
    const MONTH_HDR_H = 16;
    const MONTH_GAP = 8;

    const cBlue = rgb(0.094, 0.482, 0.804);
    const cMonthBg = rgb(0.91, 0.949, 0.992);
    const cSubBg = rgb(0.945, 0.96, 0.98);
    const cZebra = rgb(0.972, 0.984, 0.996);
    const cWhite = rgb(1, 1, 1);
    const cBorder = rgb(0.78, 0.84, 0.91);
    const cText = rgb(0.11, 0.13, 0.16);
    const cMuted = rgb(0.36, 0.4, 0.46);

    let page = pdfDoc.addPage([PAGE_W, PAGE_H]);
    let yTop = PAGE_H - MARGIN_TOP;

    // Заголовок плану на першій сторінці
    const docTitle = fitPdfTextWidth(boldFont, names.fullName, CONTENT_W, 13, 9);
    page.drawText(docTitle.text, {
        x: MARGIN_X,
        y: yTop - 12,
        size: docTitle.size,
        font: boldFont,
        color: cText
    });
    const scope1 = formatBooksSummary(plan.track1, uiCfg);
    const scope2 = (plan.track2 && plan.track2.length > 0) ? ` + ${formatBooksSummary(plan.track2, uiCfg)}` : '';
    const startMeta = parsedStart ? ` • ${formatDisplayDate(plan.startDate)}` : '';
    const rawSubMeta = `${names.shortName} • ${plan.days} ${uiCfg.planDaysWord}${startMeta}${scope1 ? ' • ' + scope1 + scope2 : ''}`;
    const subMeta = fitPdfTextWidth(regularFont, rawSubMeta, CONTENT_W, 8.2, 6.0);
    page.drawText(subMeta.text, {
        x: MARGIN_X,
        y: yTop - 24,
        size: subMeta.size,
        font: regularFont,
        color: cMuted
    });
    yTop -= 33;

    const drawColumnTable = (targetPage, startX, topY, rows, maxRows) => {
        const tableH = SUBHDR_H + maxRows * ROW_H;

        // Шапка стовпчика: День | Уривок | [ ]
        targetPage.drawRectangle({
            x: startX,
            y: topY - SUBHDR_H,
            width: COL_W,
            height: SUBHDR_H,
            color: cSubBg,
            borderColor: cBorder,
            borderWidth: 0.6
        });

        targetPage.drawText(uiCfg.pdfDayCol, {
            x: startX + 3,
            y: topY - SUBHDR_H + 4,
            size: 6.8,
            font: boldFont,
            color: cMuted
        });
        targetPage.drawText(uiCfg.pdfPassageCol, {
            x: startX + DAY_W + 4,
            y: topY - SUBHDR_H + 4,
            size: 6.8,
            font: boldFont,
            color: cMuted
        });
        // Маленький бокс-іконка в шапці правої колонки
        targetPage.drawRectangle({
            x: startX + DAY_W + PASSAGE_W + (BOX_W - 7) / 2,
            y: topY - SUBHDR_H + (SUBHDR_H - 7) / 2,
            width: 7,
            height: 7,
            borderColor: cMuted,
            borderWidth: 0.7
        });

        for (let r = 0; r < maxRows; r++) {
            const rowY = topY - SUBHDR_H - (r + 1) * ROW_H;
            targetPage.drawRectangle({
                x: startX,
                y: rowY,
                width: COL_W,
                height: ROW_H,
                color: (r % 2 === 1) ? cZebra : cWhite,
                borderColor: cBorder,
                borderWidth: 0.45
            });

            const item = rows[r];
            if (item) {
                const dayStr = String(item.dayInMonth);
                const dayW = regularFont.widthOfTextAtSize(dayStr, 7.2);
                targetPage.drawText(dayStr, {
                    x: startX + (DAY_W - dayW) / 2,
                    y: rowY + 3.8,
                    size: 7.2,
                    font: boldFont,
                    color: cText
                });

                const fitted = fitPdfTextWidth(regularFont, item.passageText, PASSAGE_W - 7, 7.3, 5.6);
                targetPage.drawText(fitted.text, {
                    x: startX + DAY_W + 4,
                    y: rowY + 3.8,
                    size: fitted.size,
                    font: regularFont,
                    color: cText
                });

                // Бокс для відмітки прочитаного
                targetPage.drawRectangle({
                    x: startX + DAY_W + PASSAGE_W + (BOX_W - 7.5) / 2,
                    y: rowY + (ROW_H - 7.5) / 2,
                    width: 7.5,
                    height: 7.5,
                    color: cWhite,
                    borderColor: cMuted,
                    borderWidth: 0.75
                });
            }
        }

        // Вертикальні роздільники всередині стовпчика
        targetPage.drawLine({
            start: { x: startX + DAY_W, y: topY },
            end: { x: startX + DAY_W, y: topY - tableH },
            thickness: 0.5,
            color: cBorder
        });
        targetPage.drawLine({
            start: { x: startX + DAY_W + PASSAGE_W, y: topY },
            end: { x: startX + DAY_W + PASSAGE_W, y: topY - tableH },
            thickness: 0.5,
            color: cBorder
        });
    };

    for (let i = 0; i < months.length; i++) {
        const m = months[i];
        const half = Math.ceil(m.items.length / 2);
        const leftRows = m.items.slice(0, half);
        const rightRows = m.items.slice(half);
        const blockH = MONTH_HDR_H + SUBHDR_H + half * ROW_H;

        if (yTop - blockH < MARGIN_BOTTOM) {
            page = pdfDoc.addPage([PAGE_W, PAGE_H]);
            yTop = PAGE_H - MARGIN_TOP;
        }

        // Смуга назви місяця
        page.drawRectangle({
            x: MARGIN_X,
            y: yTop - MONTH_HDR_H,
            width: CONTENT_W,
            height: MONTH_HDR_H,
            color: cMonthBg,
            borderColor: cBorder,
            borderWidth: 0.6
        });
        const firstG = m.items[0].globalDay;
        const lastG = m.items[m.items.length - 1].globalDay;
        const monthHeaderText = months.length > 1
            ? `${m.title}  (${firstG}–${lastG})`
            : `${m.title}  (${m.items.length} ${uiCfg.planDaysWord})`;
        page.drawText(monthHeaderText, {
            x: MARGIN_X + 6,
            y: yTop - MONTH_HDR_H + 4.8,
            size: 8.8,
            font: boldFont,
            color: cBlue
        });

        const colsTopY = yTop - MONTH_HDR_H;
        drawColumnTable(page, MARGIN_X, colsTopY, leftRows, half);
        drawColumnTable(page, MARGIN_X + COL_W + COL_GAP, colsTopY, rightRows, half);

        yTop -= blockH + MONTH_GAP;
    }

    const pdfBytes = await pdfDoc.save();
    const blob = new Blob([pdfBytes], { type: 'application/pdf' });
    const filename = `${sanitizeFileSlug(names.shortName)}.pdf`;
    triggerBlobDownload(blob, filename);
}

if (closeExportPlanBtn) closeExportPlanBtn.onclick = closeExportPlanModal;
if (exportPlanModal) {
    exportPlanModal.addEventListener('click', (e) => {
        if (e.target === exportPlanModal) closeExportPlanModal();
    });
}
if (exportPlanJsonBtn) {
    exportPlanJsonBtn.onclick = async () => {
        const plan = findReadingPlanById(pendingExportPlanId);
        if (!plan) return;
        try {
            await exportPlanToJson(plan);
            closeExportPlanModal();
        } catch (err) {
            const uiCfg = LANG_CONFIG[window.currentUILang] || LANG_CONFIG.ukr;
            if (exportPlanError) exportPlanError.innerText = uiCfg.exportErrorText;
        }
    };
}
if (exportPlanPdfBtn) {
    exportPlanPdfBtn.onclick = async () => {
        const plan = findReadingPlanById(pendingExportPlanId);
        if (!plan) return;
        const uiCfg = LANG_CONFIG[window.currentUILang] || LANG_CONFIG.ukr;
        if (exportPlanError) exportPlanError.innerText = '';
        exportPlanPdfBtn.disabled = true;
        exportPlanPdfBtn.innerText = uiCfg.exportGenerating;
        try {
            await exportPlanToPdf(plan);
            closeExportPlanModal();
        } catch (err) {
            if (exportPlanError) exportPlanError.innerText = uiCfg.exportErrorText;
        } finally {
            exportPlanPdfBtn.disabled = false;
            exportPlanPdfBtn.innerText = uiCfg.exportPdfBtn;
        }
    };
}

// Імпорт планів (JSON та PDF)
function parsePassageStringToRefs(rawStr) {
    if (!rawStr) return [];
    const str = String(rawStr).replace(/\u00a0/g, ' ').trim();
    if (!str) return [];
    const parts = str.split(/[,;]+/);
    const refs = [];
    let lastBookIdx = -1;

    for (let p = 0; p < parts.length; p++) {
        let seg = parts[p].trim();
        if (!seg) continue;

        // Перевіряємо формат "BookA chA - BookB chB"
        const crossMatch = seg.match(/^(.+?)\s+(\d+)\s*[-–—]\s*(.+?)\s+(\d+)$/);
        if (crossMatch) {
            const b1 = getBookIndexByName(crossMatch[1]);
            const b2 = getBookIndexByName(crossMatch[3]);
            if (b1 >= 0 && b2 >= 0 && b1 <= b2) {
                const c1 = Math.max(1, parseInt(crossMatch[2], 10));
                const c2 = Math.max(1, parseInt(crossMatch[4], 10));
                if (b1 === b2) {
                    refs.push({ bookIdx: b1, chapStart: c1, chapEnd: c2 });
                } else {
                    refs.push({ bookIdx: b1, chapStart: c1, chapEnd: BOOK_CHAPTER_COUNTS[b1] || c1 });
                    for (let bi = b1 + 1; bi < b2; bi++) {
                        refs.push({ bookIdx: bi, chapStart: 1, chapEnd: BOOK_CHAPTER_COUNTS[bi] || 1 });
                    }
                    refs.push({ bookIdx: b2, chapStart: 1, chapEnd: c2 });
                }
                lastBookIdx = b2;
                continue;
            }
        }

        // Шукаємо книгу на початку сегмента
        const low = seg.toLowerCase();
        let matchedBookIdx = -1;
        let rest = seg;
        for (let i = 0; i < BOOK_ALIASES_SORTED.length; i++) {
            const alias = BOOK_ALIASES_SORTED[i];
            if (low.startsWith(alias.name)) {
                const nextChar = low.charAt(alias.name.length);
                if (!nextChar || nextChar === ' ' || nextChar === '.' || nextChar === ':') {
                    matchedBookIdx = alias.idx;
                    rest = seg.slice(alias.name.length).replace(/^\s*\.?\s*/, '');
                    break;
                }
            }
        }
        if (matchedBookIdx < 0 && lastBookIdx >= 0 && /^\d/.test(seg)) {
            matchedBookIdx = lastBookIdx;
            rest = seg;
        }
        if (matchedBookIdx < 0) continue;
        lastBookIdx = matchedBookIdx;

        // Якщо не вказані розділи, беремо всю книгу
        if (!rest) {
            refs.push({ bookIdx: matchedBookIdx, chapStart: 1, chapEnd: BOOK_CHAPTER_COUNTS[matchedBookIdx] || 1 });
            continue;
        }

        const verseMatch = rest.match(/^(\d+)\s*:\s*(\d+)(?:\s*[-–—]\s*(\d+))?/);
        if (verseMatch) {
            const ch = parseInt(verseMatch[1], 10);
            const vs = parseInt(verseMatch[2], 10);
            const ve = verseMatch[3] ? parseInt(verseMatch[3], 10) : vs;
            refs.push({ bookIdx: matchedBookIdx, chapStart: ch, chapEnd: ch, vStart: vs, vEnd: ve });
            continue;
        }

        const chapMatch = rest.match(/^(\d+)(?:\s*[-–—]\s*(\d+))?/);
        if (chapMatch) {
            const cs = parseInt(chapMatch[1], 10);
            const ce = chapMatch[2] ? parseInt(chapMatch[2], 10) : cs;
            refs.push({ bookIdx: matchedBookIdx, chapStart: cs, chapEnd: ce });
        }
    }
    return refs;
}

function finalizeImportedPlan(rawObj, fallbackTitle) {
    const uiCfg = LANG_CONFIG[window.currentUILang] || LANG_CONFIG.ukr;
    if (!rawObj || typeof rawObj !== 'object') return null;

    let candidate = rawObj;
    if (Array.isArray(rawObj)) {
        candidate = { schedule: rawObj };
    }

    const baseName = String(fallbackTitle || 'Imported Plan').replace(/\.(json|pdf|txt)$/i, '').trim() || 'Imported Plan';
    const track1 = Array.isArray(candidate.track1)
        ? candidate.track1.map(Number).filter(idx => Number.isInteger(idx) && idx >= 0 && idx < BOOKS.length)
        : [];
    const track2 = Array.isArray(candidate.track2)
        ? candidate.track2.map(Number).filter(idx => Number.isInteger(idx) && idx >= 0 && idx < BOOKS.length)
        : [];

    const rawSchedule = Array.isArray(candidate.customSchedule)
        ? candidate.customSchedule
        : (Array.isArray(candidate.schedule) ? candidate.schedule : null);

    let customSchedule = null;
    if (track1.length === 0 && rawSchedule && rawSchedule.length > 0) {
        customSchedule = [];
        const usedBooks1 = new Set();
        const usedBooks2 = new Set();

        for (let i = 0; i < rawSchedule.length; i++) {
            const item = rawSchedule[i];
            if (!item) continue;
            if (typeof item === 'string') {
                const refs1 = parsePassageStringToRefs(item);
                refs1.forEach(r => usedBooks1.add(r.bookIdx));
                customSchedule.push({ day: i + 1, text1: item, refs1 });
            } else if (typeof item === 'object') {
                const t1Str = String(item.text1 || item.passage || item.ref1 || item.ref || '').trim();
                const t2Str = String(item.text2 || item.parallel || item.ref2 || '').trim();
                const refs1 = Array.isArray(item.refs1) ? item.refs1 : parsePassageStringToRefs(t1Str);
                const refs2 = Array.isArray(item.refs2) ? item.refs2 : parsePassageStringToRefs(t2Str);
                refs1.forEach(r => usedBooks1.add(r.bookIdx));
                refs2.forEach(r => usedBooks2.add(r.bookIdx));
                if (t1Str || refs1.length > 0) {
                    customSchedule.push({
                        day: parseInt(item.day, 10) || (customSchedule.length + 1),
                        text1: t1Str,
                        text2: t2Str,
                        refs1,
                        refs2
                    });
                }
            }
        }

        if (customSchedule.length === 0) return null;
        customSchedule.sort((a, b) => a.day - b.day);
        const daysCount = Math.min(1095, customSchedule.length);
        const t1Arr = Array.from(usedBooks1).sort((a, b) => a - b);
        const t2Arr = Array.from(usedBooks2).sort((a, b) => a - b);

        const rawShort = String(candidate.shortName || '').trim();
        const rawFull = String(candidate.fullName || candidate.name || candidate.title || '').trim();
        const validStart = parseYmdDate(candidate.startDate) ? String(candidate.startDate).trim() : null;
        return {
            id: `imported_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
            shortName: rawShort || (rawFull || baseName).slice(0, 20),
            fullName: rawFull || rawShort || `${baseName} (${daysCount} ${uiCfg.planDaysWord})`,
            days: daysCount,
            track1: t1Arr,
            track2: t2Arr.length > 0 ? t2Arr : null,
            customSchedule,
            startDate: validStart,
            noDate: validStart ? false : true,
            builtin: false,
            source: 'imported'
        };
    }

    if (track1.length === 0) return null;
    const daysVal = Math.min(1095, Math.max(1, parseInt(candidate.days, 10) || 90));
    const rawShort = String(candidate.shortName || '').trim();
    const rawFull = String(candidate.fullName || candidate.name || candidate.title || '').trim();
    const autoSummary = formatBooksSummary(track1, uiCfg) + (track2.length > 0 ? ` + ${formatBooksSummary(track2, uiCfg)}` : '');
    const validStart = parseYmdDate(candidate.startDate) ? String(candidate.startDate).trim() : null;

    const keepOrder = candidate.preserveOrder === true;
    const validRanges = sanitizeChapterRanges(candidate.chapterRanges);
    const uniqueT1 = Array.from(new Set(track1));
    const uniqueT2 = Array.from(new Set(track2));
    return {
        id: `imported_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
        shortName: rawShort || (rawFull || baseName).slice(0, 20) || `${autoSummary.slice(0, 14)} ${daysVal}`,
        fullName: rawFull || rawShort || `${baseName} (${daysVal} ${uiCfg.planDaysWord})`,
        days: daysVal,
        track1: keepOrder ? uniqueT1 : uniqueT1.sort((a, b) => a - b),
        track2: uniqueT2.length > 0 ? (keepOrder ? uniqueT2 : uniqueT2.sort((a, b) => a - b)) : null,
        preserveOrder: keepOrder ? true : false,
        chapterRanges: validRanges,
        customSchedule: Array.isArray(candidate.customSchedule) ? candidate.customSchedule : null,
        startDate: validStart,
        noDate: validStart ? false : true,
        builtin: false,
        source: 'imported'
    };
}

function saveImportedPlanAndOpenList(plan) {
    customReadingPlans.push(plan);
    saveCustomPlansState();
    selectedModalPlanId = plan.id;
    closeCreatePlanModal();
    openOpenPlanModal();
}

// Імпорт планів (JSON)
async function handleImportJsonFile(file) {
    const uiCfg = LANG_CONFIG[window.currentUILang] || LANG_CONFIG.ukr;
    if (createPlanError) createPlanError.innerText = '';
    try {
        const text = await file.text();
        const parsed = JSON.parse(text);
        const imported = finalizeImportedPlan(parsed, file.name);
        if (!imported) {
            if (createPlanError) createPlanError.innerText = uiCfg.importErrorFormat;
            return;
        }
        saveImportedPlanAndOpenList(imported);
    } catch (err) {
        if (createPlanError) createPlanError.innerText = uiCfg.importErrorFormat;
    }
}

if (importPlanJsonBtn && importPlanJsonInput) {
    importPlanJsonBtn.onclick = () => {
        importPlanJsonInput.value = '';
        importPlanJsonInput.click();
    };
    importPlanJsonInput.onchange = (e) => {
        const f = e.target && e.target.files && e.target.files[0];
        if (f) handleImportJsonFile(f);
    };
}

// Модальне вікно "Створити план"
function isCreatePlanModalOpen() {
    return Boolean(createPlanModal && createPlanModal.classList.contains('open'));
}

function closeCreatePlanModal() {
    if (!createPlanModal) return;
    createPlanModal.classList.remove('open');
    document.body.style.overflow = '';
    syncSimpleBottomNavHighlight();
}

function setBooksSetFromArray(targetSet, arr) {
    targetSet.clear();
    arr.forEach(i => targetSet.add(i));
}

function renderBookPickerTrack(presetsEl, gridEl, targetSet, includeAllBible) {
    if (!presetsEl || !gridEl) return;
    const uiLang = window.currentUILang;
    const uiCfg = LANG_CONFIG[uiLang] || LANG_CONFIG.ukr;

    const presets = [];
    if (includeAllBible) {
        presets.push({ label: uiCfg.planAllBible, indices: ALL_INDICES });
    }
    presets.push({ label: uiCfg.otLabel, indices: OT_INDICES });
    presets.push({ label: uiCfg.ntLabel, indices: NT_INDICES });
    presets.push({ label: uiCfg.planPsalms, indices: PSALMS_INDICES });
    presets.push({ label: uiCfg.planClear, indices: [] });

    presetsEl.textContent = '';
    presets.forEach((p) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'plan-preset-btn';
        if (p.indices.length > 0 && targetSet.size === p.indices.length && p.indices.every(i => targetSet.has(i))) {
            btn.classList.add('active');
        }
        btn.innerText = p.label;
        btn.onclick = () => {
            setBooksSetFromArray(targetSet, p.indices);
            renderCreatePlanControls();
        };
        presetsEl.appendChild(btn);
    });

    gridEl.textContent = '';
    BOOKS.forEach((b, idx) => {
        const chip = document.createElement('button');
        chip.type = 'button';
        chip.className = 'plan-book-chip' + (targetSet.has(idx) ? ' active' : '');
        chip.innerText = BOOK_ABBR[idx][uiLang] || BOOK_ABBR[idx].ukr;
        chip.title = b[uiLang] || b.ukr;
        chip.onclick = () => {
            if (targetSet.has(idx)) {
                targetSet.delete(idx);
            } else {
                targetSet.add(idx);
            }
            renderCreatePlanControls();
        };
        gridEl.appendChild(chip);
    });
}

function syncAnnualBtnState() {
    if (!planAnnualBtn) return;
    const isAnnual = Boolean(planDaysInput && planDaysInput.value.trim() === '365');
    planAnnualBtn.classList.toggle('active', isAnnual);
    planAnnualBtn.setAttribute('aria-pressed', isAnnual ? 'true' : 'false');
}

function syncCreatePlanDateUI() {
    const uiCfg = LANG_CONFIG[window.currentUILang] || LANG_CONFIG.ukr;
    const hasStart = Boolean(parseYmdDate(createPlanDraft.startDate));
    if (planStartDateBtn) {
        planStartDateBtn.innerText = hasStart ? formatDisplayDate(createPlanDraft.startDate) : uiCfg.planStartDateBtn;
        planStartDateBtn.classList.toggle('active', hasStart);
    }
    if (planNoDateBtn) {
        planNoDateBtn.classList.toggle('active', !hasStart);
        planNoDateBtn.setAttribute('aria-pressed', !hasStart ? 'true' : 'false');
    }
    if (planStartDateInput && planStartDateInput.value !== (hasStart ? createPlanDraft.startDate : '')) {
        planStartDateInput.value = hasStart ? createPlanDraft.startDate : '';
    }
}

function syncSavePlanButtonState() {
    if (!savePlanBtn) return;
    const hasShort = Boolean(planShortNameInput && planShortNameInput.value.trim().length > 0);
    const rawDays = planDaysInput ? planDaysInput.value.trim() : '';
    const daysVal = parseInt(rawDays, 10);
    const hasDays = rawDays.length > 0 && !isNaN(daysVal) && daysVal >= 1 && daysVal <= 1095;
    const hasBooks = createPlanDraft.track1.size > 0;
    const canSave = hasShort && hasDays && hasBooks;
    savePlanBtn.disabled = !canSave;
    savePlanBtn.setAttribute('aria-disabled', canSave ? 'false' : 'true');
}

function renderCreatePlanControls() {
    renderBookPickerTrack(planTrack1Presets, planTrack1Books, createPlanDraft.track1, true);
    renderBookPickerTrack(planTrack2Presets, planTrack2Books, createPlanDraft.track2, false);
    if (planParallelCheckbox) {
        planParallelCheckbox.checked = createPlanDraft.parallel;
    }
    if (planTrack2Section) {
        planTrack2Section.classList.toggle('hidden', !createPlanDraft.parallel);
    }
    syncAnnualBtnState();
    syncCreatePlanDateUI();
    syncSavePlanButtonState();
}

function openCreatePlanModal() {
    if (!createPlanModal) return;
    closeAllMenus();
    if (planShortNameInput) planShortNameInput.value = '';
    if (planFullNameInput) planFullNameInput.value = '';
    if (planDaysInput) planDaysInput.value = '';
    if (planStartDateInput) planStartDateInput.value = '';
    if (createPlanError) createPlanError.innerText = '';
    setBooksSetFromArray(createPlanDraft.track1, NT_INDICES);
    setBooksSetFromArray(createPlanDraft.track2, PSALMS_INDICES);
    createPlanDraft.parallel = false;
    createPlanDraft.startDate = null;
    renderCreatePlanControls();
    if (document.getElementById('createPlanModalBody')) {
        document.getElementById('createPlanModalBody').scrollTop = 0;
    }
    createPlanModal.classList.add('open');
    document.body.style.overflow = 'hidden';
    syncSimpleBottomNavHighlight();
}

if (planShortNameInput) {
    planShortNameInput.addEventListener('input', syncSavePlanButtonState);
}
if (planDaysInput) {
    planDaysInput.addEventListener('input', () => {
        syncAnnualBtnState();
        syncSavePlanButtonState();
    });
}
if (planAnnualBtn) {
    planAnnualBtn.onclick = () => {
        if (!planDaysInput) return;
        const isAnnual = planDaysInput.value.trim() === '365';
        planDaysInput.value = isAnnual ? '' : '365';
        syncAnnualBtnState();
        syncSavePlanButtonState();
    };
}
if (planStartDateInput) {
    planStartDateInput.addEventListener('click', () => {
        try {
            if (typeof planStartDateInput.showPicker === 'function') {
                planStartDateInput.showPicker();
            }
        } catch (_) {}
    });
    planStartDateInput.addEventListener('change', () => {
        const val = planStartDateInput.value ? planStartDateInput.value.trim() : '';
        createPlanDraft.startDate = parseYmdDate(val) ? val : null;
        syncCreatePlanDateUI();
    });
}
if (planNoDateBtn) {
    planNoDateBtn.onclick = () => {
        createPlanDraft.startDate = null;
        if (planStartDateInput) planStartDateInput.value = '';
        syncCreatePlanDateUI();
    };
}

if (planParallelCheckbox) {
    planParallelCheckbox.onchange = () => {
        createPlanDraft.parallel = planParallelCheckbox.checked;
        if (planTrack2Section) {
            planTrack2Section.classList.toggle('hidden', !createPlanDraft.parallel);
        }
    };
}

if (createPlanCloseBtn) createPlanCloseBtn.onclick = closeCreatePlanModal;
if (cancelCreatePlanBtn) cancelCreatePlanBtn.onclick = closeCreatePlanModal;
if (createPlanModal) {
    createPlanModal.addEventListener('click', (e) => {
        if (e.target === createPlanModal) closeCreatePlanModal();
    });
}

if (savePlanBtn) {
    savePlanBtn.onclick = () => {
        const uiLang = window.currentUILang;
        const uiCfg = LANG_CONFIG[uiLang] || LANG_CONFIG.ukr;
        const daysVal = parseInt(planDaysInput ? planDaysInput.value : '0', 10);
        if (isNaN(daysVal) || daysVal < 1 || daysVal > 1095) {
            if (createPlanError) createPlanError.innerText = uiCfg.planErrorDays;
            return;
        }
        const t1 = Array.from(createPlanDraft.track1).sort((a, b) => a - b);
        if (t1.length === 0) {
            if (createPlanError) createPlanError.innerText = uiCfg.planErrorNoBooks;
            return;
        }
        let t2 = null;
        if (createPlanDraft.parallel) {
            t2 = Array.from(createPlanDraft.track2).sort((a, b) => a - b);
            if (t2.length === 0) {
                if (createPlanError) createPlanError.innerText = uiCfg.planErrorNoBooks2;
                return;
            }
        }

        const rawShort = planShortNameInput ? planShortNameInput.value.trim() : '';
        const rawFull = planFullNameInput ? planFullNameInput.value.trim() : '';
        const autoSummary = formatBooksSummary(t1, uiCfg) + (t2 ? ` + ${formatBooksSummary(t2, uiCfg)}` : '');
        const shortName = rawShort || rawFull.slice(0, 20) || `${autoSummary.slice(0, 14)} ${daysVal}`;
        const fullName = rawFull || rawShort || `${autoSummary} (${daysVal} ${uiCfg.planDaysWord})`;
        const validStart = parseYmdDate(createPlanDraft.startDate) ? createPlanDraft.startDate : null;

        const newPlan = {
            id: `custom_${Date.now()}`,
            shortName,
            fullName,
            autoGenerated: !rawShort && !rawFull,
            days: daysVal,
            track1: t1,
            track2: t2,
            startDate: validStart,
            noDate: !validStart,
            builtin: false,
            source: 'custom'
        };
        customReadingPlans.push(newPlan);
        saveCustomPlansState();
        selectedModalPlanId = newPlan.id;
        closeCreatePlanModal();
        openOpenPlanModal();
    };
}

function getHistoryDateKey(ts) {
    const n = Number(ts);
    if (!n || isNaN(n) || n <= 0) return '';
    const d = new Date(n);
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
}

function getRecentViewKey(parsed, langCode) {
    if (!parsed || !parsed.bookName) return '';
    const lang = normalizeLang(langCode || 'ukr');
    const bIdx = typeof BOOK_NAME_TO_INDEX !== 'undefined'
        ? (BOOK_NAME_TO_INDEX instanceof Map
            ? BOOK_NAME_TO_INDEX.get(parsed.bookName.toLowerCase())
            : BOOK_NAME_TO_INDEX[parsed.bookName.toLowerCase()])
        : undefined;
    const bookKey = bIdx !== undefined ? String(bIdx) : parsed.bookName.toLowerCase();
    return `${lang}|${bookKey}|${parsed.chapterNum}|${parsed.vStart ?? ''}|${parsed.vEnd ?? ''}`;
}

function rolloverHistoryIfNeeded() {
    const todayKey = getHistoryDateKey(Date.now());
    const needsRollover = historyTodayList.some(item => getHistoryDateKey(item.ts) !== todayKey);
    if (!needsRollover) return;

    const combined = historyTodayList.concat(historyEarlierList)
        .sort((a, b) => (Number(b && b.ts) || 0) - (Number(a && a.ts) || 0));
    const seenToday = new Set();
    const seenEarlier = new Set();
    const nextToday = [];
    const nextEarlier = [];

    for (let i = 0; i < combined.length; i++) {
        const item = combined[i];
        const parsed = parseRefString(item.ref);
        const key = getRecentViewKey(parsed, item.lang);
        if (!key) continue;
        if (getHistoryDateKey(item.ts) === todayKey) {
            if (!seenToday.has(key) && nextToday.length < MAX_HISTORY_TODAY) {
                seenToday.add(key);
                nextToday.push(item);
            }
        } else {
            if (!seenEarlier.has(key) && nextEarlier.length < MAX_HISTORY_EARLIER) {
                seenEarlier.add(key);
                nextEarlier.push(item);
            }
        }
    }
    historyTodayList = nextToday;
    historyEarlierList = nextEarlier;
}

function loadRecentViewsState() {
    try {
        const myDeviceId = getOrCreateReaderDeviceId();
        const raw = localStorage.getItem(RECENT_VIEWS_KEY);
        if (!raw) {
            historyTodayList = [];
            historyEarlierList = [];
            historyOthersList = [];
            return;
        }
        const parsed = JSON.parse(raw);
        if (!Array.isArray(parsed)) {
            historyTodayList = [];
            historyEarlierList = [];
            historyOthersList = [];
            return;
        }
        const todayKey = getHistoryDateKey(Date.now());
        const seenToday = new Set();
        const seenEarlier = new Set();
        const seenOthers = new Set();
        const todayItems = [];
        const earlierItems = [];
        const otherItems = [];

        const sorted = parsed.slice().sort((a, b) => (Number(b && b.ts) || 0) - (Number(a && a.ts) || 0));

        for (let i = 0; i < sorted.length; i++) {
            const item = sorted[i];
            if (!item || typeof item !== 'object' || typeof item.ref !== 'string') continue;
            const refParsed = parseRefString(item.ref);
            if (!refParsed.bookName) continue;
            const lang = normalizeLang(item.lang || 'ukr');
            const alignedBook = getTranslatedBookName(refParsed.bookName, lang) || refParsed.bookName;
            const vPart = refParsed.vStart !== null
                ? `:${refParsed.vStart}${refParsed.vEnd !== refParsed.vStart ? '-' + refParsed.vEnd : ''}`
                : '';
            const canonicalRef = `${alignedBook} ${refParsed.chapterNum}${vPart}`;
            const canonicalParsed = parseRefString(canonicalRef);
            const key = getRecentViewKey(canonicalParsed, lang);
            if (!key) continue;

            const ts = Number(item.ts) || 0;
            const rawDev = typeof item.deviceId === 'string' ? item.deviceId.trim().replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 40) : '';
            const isOther = Boolean(rawDev && rawDev !== myDeviceId);

            if (isOther) {
                if (seenOthers.has(key) || otherItems.length >= MAX_HISTORY_OTHERS) continue;
                seenOthers.add(key);
                otherItems.push({ ref: canonicalRef, lang, ts, deviceId: rawDev });
                continue;
            }

            const itemDay = getHistoryDateKey(ts);
            if (itemDay && itemDay === todayKey) {
                if (seenToday.has(key) || todayItems.length >= MAX_HISTORY_TODAY) continue;
                seenToday.add(key);
                todayItems.push({ ref: canonicalRef, lang, ts, deviceId: myDeviceId });
            } else {
                if (seenEarlier.has(key) || earlierItems.length >= MAX_HISTORY_EARLIER) continue;
                seenEarlier.add(key);
                earlierItems.push({ ref: canonicalRef, lang, ts, deviceId: myDeviceId });
            }
        }
        historyTodayList = todayItems;
        historyEarlierList = earlierItems;
        historyOthersList = otherItems;
    } catch (e) {
        historyTodayList = [];
        historyEarlierList = [];
        historyOthersList = [];
    }
}

function saveRecentViewsState(skipPersist) {
    try {
        const myDeviceId = getOrCreateReaderDeviceId();
        const combined = historyTodayList.slice(0, MAX_HISTORY_TODAY)
            .concat(historyEarlierList.slice(0, MAX_HISTORY_EARLIER))
            .map((item) => ({
                ref: item.ref,
                lang: item.lang,
                ts: item.ts,
                deviceId: item.deviceId || myDeviceId
            }))
            .concat(historyOthersList.slice(0, MAX_HISTORY_OTHERS));
        localStorage.setItem(RECENT_VIEWS_KEY, JSON.stringify(combined));
        if (!skipPersist && window.AppStateStore) {
            window.AppStateStore.schedulePersist(150);
        }
    } catch (e) {}
}

function recordRecentView(refStr, langCode, skipPersist) {
    if (!refStr) return;
    const parsed = parseRefString(refStr);
    if (!parsed.bookName) return;
    const lang = normalizeLang(langCode || currentLang);
    const alignedBook = getTranslatedBookName(parsed.bookName, lang) || parsed.bookName;
    const vPart = parsed.vStart !== null
        ? `:${parsed.vStart}${parsed.vEnd !== parsed.vStart ? '-' + parsed.vEnd : ''}`
        : '';
    const canonicalRef = `${alignedBook} ${parsed.chapterNum}${vPart}`;
    const canonicalParsed = parseRefString(canonicalRef);
    const targetKey = getRecentViewKey(canonicalParsed, lang);
    if (!targetKey) return;

    rolloverHistoryIfNeeded();
    const myDeviceId = getOrCreateReaderDeviceId();
    const filteredToday = historyTodayList.filter(item => {
        const p = parseRefString(item.ref);
        return getRecentViewKey(p, item.lang) !== targetKey;
    });
    filteredToday.unshift({
        ref: canonicalRef,
        lang,
        ts: Date.now(),
        deviceId: myDeviceId
    });
    historyTodayList = filteredToday.slice(0, MAX_HISTORY_TODAY);
    saveRecentViewsState(skipPersist);
    if (isRecentHistoryModalOpen()) renderRecentHistoryModal();
}

function isRecentHistoryModalOpen() {
    return Boolean(recentHistoryModal && recentHistoryModal.classList.contains('open'));
}

function closeRecentHistoryModal() {
    if (!recentHistoryModal) return;
    recentHistoryModal.classList.remove('open');
    document.body.style.overflow = '';
    syncSimpleBottomNavHighlight();
}

function syncHistoryTabsUI() {
    const uiCfg = LANG_CONFIG[window.currentUILang] || LANG_CONFIG.ukr;
    if (historyTabLocalBtn) {
        historyTabLocalBtn.innerText = uiCfg.historyTabLocal;
        const isLocal = activeHistoryTab !== 'others';
        historyTabLocalBtn.classList.toggle('active', isLocal);
        historyTabLocalBtn.setAttribute('aria-selected', isLocal ? 'true' : 'false');
    }
    if (historyTabOthersBtn) {
        historyTabOthersBtn.innerText = uiCfg.historyTabOthers;
        const isOthers = activeHistoryTab === 'others';
        historyTabOthersBtn.classList.toggle('active', isOthers);
        historyTabOthersBtn.setAttribute('aria-selected', isOthers ? 'true' : 'false');
    }
}

function buildHistoryListElement(items) {
    const listEl = document.createElement('div');
    listEl.className = 'recent-history-list';

    items.forEach(item => {
        const rowBtn = document.createElement('button');
        rowBtn.type = 'button';
        rowBtn.className = 'recent-history-item';

        const refSpan = document.createElement('span');
        refSpan.className = 'recent-history-ref';
        refSpan.innerText = item.ref;

        const langSpan = document.createElement('span');
        langSpan.className = 'recent-history-lang';
        langSpan.innerText = (LANG_CONFIG[item.lang] && LANG_CONFIG[item.lang].label) || item.lang.toUpperCase();

        rowBtn.appendChild(refSpan);
        rowBtn.appendChild(langSpan);
        rowBtn.onclick = () => {
            closeRecentHistoryModal();
            if (isIndependentParallel() && getEffectiveActivePane() === 'pane2') {
                openPane2Ref(item.ref, item.lang);
            } else {
                openRefInPlace(item.ref, item.lang, true);
            }
        };
        listEl.appendChild(rowBtn);
    });

    return listEl;
}

function renderRecentHistoryModal() {
    if (!recentHistoryModalBody) return;
    const uiCfg = LANG_CONFIG[window.currentUILang] || LANG_CONFIG.ukr;
    recentHistoryModalBody.innerHTML = '';

    if (activeHistoryTab === 'others') {
        const syncState = (window.BibleCloudSync && typeof window.BibleCloudSync.getState === 'function')
            ? window.BibleCloudSync.getState()
            : null;
        const signedIn = Boolean(syncState && syncState.user);
        const historySyncEnabled = Boolean(syncState && (!syncState.syncPrefs || syncState.syncPrefs.history !== false));
        if (!signedIn || !historySyncEnabled) {
            const emptyEl = document.createElement('div');
            emptyEl.className = 'recent-history-empty';
            emptyEl.innerText = !signedIn
                ? uiCfg.historyEmptyOthersSignIn
                : uiCfg.historyEmptyOthersSyncOff;
            recentHistoryModalBody.appendChild(emptyEl);
            return;
        }
        if (!historyOthersList || historyOthersList.length === 0) {
            const emptyEl = document.createElement('div');
            emptyEl.className = 'recent-history-empty';
            emptyEl.innerText = uiCfg.historyEmptyOthers;
            recentHistoryModalBody.appendChild(emptyEl);
            return;
        }
        recentHistoryModalBody.appendChild(buildHistoryListElement(historyOthersList));
        return;
    }

    const hasToday = historyTodayList && historyTodayList.length > 0;
    const hasEarlier = historyEarlierList && historyEarlierList.length > 0;
    if (!hasToday && !hasEarlier) {
        const emptyEl = document.createElement('div');
        emptyEl.className = 'recent-history-empty';
        emptyEl.innerText = uiCfg.historyEmptyLocal;
        recentHistoryModalBody.appendChild(emptyEl);
        return;
    }

    if (hasToday) {
        const todayHeader = document.createElement('div');
        todayHeader.className = 'recent-history-section-label';
        todayHeader.innerText = uiCfg.historyTabToday;
        recentHistoryModalBody.appendChild(todayHeader);
        recentHistoryModalBody.appendChild(buildHistoryListElement(historyTodayList));
    }

    if (hasEarlier) {
        const earlierHeader = document.createElement('div');
        earlierHeader.className = 'recent-history-section-label';
        earlierHeader.innerText = uiCfg.historyTabEarlier;
        recentHistoryModalBody.appendChild(earlierHeader);
        recentHistoryModalBody.appendChild(buildHistoryListElement(historyEarlierList));
    }
}

function openRecentHistoryModal() {
    if (!recentHistoryModal) return;
    closeAllMenus();
    activeHistoryTab = 'local';
    loadRecentViewsState();
    syncHistoryTabsUI();
    renderRecentHistoryModal();
    if (recentHistoryModalBody) recentHistoryModalBody.scrollTop = 0;
    recentHistoryModal.classList.add('open');
    document.body.style.overflow = 'hidden';
    syncSimpleBottomNavHighlight();
}

function initRecentViewsAtStartup() {
    loadRecentViewsState();
    if (urlTargetsPane1) {
        recordRecentView(fullRef, currentLang, true);
        if (window.AppStateStore) window.AppStateStore.persistNow();
    } else if (urlTargetsPane2) {
        if (historyTodayList.length === 0 && historyEarlierList.length === 0) {
            recordRecentView(fullRef, currentLang, true);
        }
        recordRecentView(parallelRef, parallelLang, true);
        if (window.AppStateStore) window.AppStateStore.persistNow();
    } else if (!window.AppStateStore && historyTodayList.length === 0 && historyEarlierList.length === 0) {
        recordRecentView(fullRef, currentLang, true);
        if (parallelMode && !syncParallel && parallelRef) {
            recordRecentView(parallelRef, parallelLang, true);
        }
    }
}

function syncPrimaryBookmarkFromList(writeLegacyKeys) {
    const latest = bookmarksList[0] || null;
    if (latest) {
        bookmarkRef = latest.ref;
        bookmarkLang = normalizeLang(latest.lang || currentLang);
        if (writeLegacyKeys) {
            localStorage.setItem('bibleBookmarkRef', bookmarkRef);
            localStorage.setItem('bibleBookmarkLang', bookmarkLang);
        }
    } else {
        bookmarkRef = '';
        bookmarkLang = currentLang;
        if (writeLegacyKeys) {
            localStorage.removeItem('bibleBookmarkRef');
            localStorage.removeItem('bibleBookmarkLang');
        }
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
                for (let i = 0; i < parsed.length; i++) {
                    const item = parsed[i];
                    if (!item || typeof item !== 'object' || typeof item.ref !== 'string') continue;
                    const refParsed = parseRefString(item.ref);
                    if (!refParsed.bookName) continue;
                    const lang = normalizeLang(item.lang || 'ukr');
                    const alignedBook = getTranslatedBookName(refParsed.bookName, lang) || refParsed.bookName;
                    const vPart = refParsed.vStart !== null
                        ? `:${refParsed.vStart}${refParsed.vEnd !== refParsed.vStart ? '-' + refParsed.vEnd : ''}`
                        : '';
                    const canonicalRef = `${alignedBook} ${refParsed.chapterNum}${vPart}`;
                    const canonicalParsed = parseRefString(canonicalRef);
                    const key = getRecentViewKey(canonicalParsed, lang);
                    if (!key || seen.has(key)) continue;
                    seen.add(key);
                    cleaned.push({
                        ref: canonicalRef,
                        lang,
                        ts: Number(item.ts) || 0
                    });
                    if (cleaned.length >= MAX_BOOKMARKS) break;
                }
                bookmarksList = cleaned;
                syncPrimaryBookmarkFromList(false);
                return;
            }
        }
    } catch (e) {}

    const legacyRef = localStorage.getItem('bibleBookmarkRef') || '';
    const legacyParsed = parseRefString(legacyRef);
    if (legacyRef && legacyParsed.bookName) {
        const lang = normalizeLang(localStorage.getItem('bibleBookmarkLang') || currentLang);
        const alignedBook = getTranslatedBookName(legacyParsed.bookName, lang) || legacyParsed.bookName;
        const vPart = legacyParsed.vStart !== null
            ? `:${legacyParsed.vStart}${legacyParsed.vEnd !== legacyParsed.vStart ? '-' + legacyParsed.vEnd : ''}`
            : '';
        bookmarksList = [{
            ref: `${alignedBook} ${legacyParsed.chapterNum}${vPart}`,
            lang,
            ts: 0
        }];
    } else {
        bookmarksList = [];
    }
    syncPrimaryBookmarkFromList(false);
}

function saveBookmarksState(skipPersist) {
    try {
        localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(bookmarksList));
        syncPrimaryBookmarkFromList(true);
        if (!skipPersist && window.AppStateStore) {
            window.AppStateStore.persistNow();
        }
    } catch (e) {}
}

function addBookmarkEntry(refStr, langCode) {
    if (!refStr) return;
    const parsed = parseRefString(refStr);
    if (!parsed.bookName) return;
    const lang = normalizeLang(langCode || currentLang);
    const alignedBook = getTranslatedBookName(parsed.bookName, lang) || parsed.bookName;
    const vPart = parsed.vStart !== null
        ? `:${parsed.vStart}${parsed.vEnd !== parsed.vStart ? '-' + parsed.vEnd : ''}`
        : '';
    const canonicalRef = `${alignedBook} ${parsed.chapterNum}${vPart}`;
    const canonicalParsed = parseRefString(canonicalRef);
    const targetKey = getRecentViewKey(canonicalParsed, lang);
    if (!targetKey) return;

    const filtered = bookmarksList.filter(item => {
        const p = parseRefString(item.ref);
        return getRecentViewKey(p, item.lang) !== targetKey;
    });
    filtered.unshift({
        ref: canonicalRef,
        lang,
        ts: Date.now()
    });
    bookmarksList = filtered.slice(0, MAX_BOOKMARKS);
    bookmarkCycleIndex = -1;
    saveBookmarksState(false);
    syncBookmarkUI();
    if (isBookmarksModalOpen()) renderBookmarksModal();
}

function removeBookmarkAt(idx) {
    if (idx < 0 || idx >= bookmarksList.length) return;
    bookmarksList.splice(idx, 1);
    if (bookmarksList.length === 0) {
        bookmarkCycleIndex = -1;
    } else if (idx <= bookmarkCycleIndex) {
        bookmarkCycleIndex--;
    }
    saveBookmarksState(false);
    syncBookmarkUI();
    if (isBookmarksModalOpen()) renderBookmarksModal();
}

function removeMatchingOrLatestBookmark(refStr, langCode) {
    if (bookmarksList.length === 0) {
        saveBookmarksState(false);
        syncBookmarkUI();
        return;
    }
    let removeIdx = 0;
    if (refStr) {
        const parsed = parseRefString(refStr);
        if (parsed.bookName) {
            const lang = normalizeLang(langCode || currentLang);
            const exactKey = getRecentViewKey(parsed, lang);
            const exactIdx = bookmarksList.findIndex(item => getRecentViewKey(parseRefString(item.ref), item.lang) === exactKey);
            if (exactIdx !== -1) {
                removeIdx = exactIdx;
            }
        }
    }
    removeBookmarkAt(removeIdx);
}

function isBookmarksModalOpen() {
    return Boolean(bookmarksModal && bookmarksModal.classList.contains('open'));
}

function closeBookmarksModal() {
    if (!bookmarksModal) return;
    bookmarksModal.classList.remove('open');
    document.body.style.overflow = '';
    syncSimpleBottomNavHighlight();
}

function renderBookmarksModal() {
    if (!bookmarksModalBody) return;
    const uiCfg = LANG_CONFIG[window.currentUILang] || LANG_CONFIG.ukr;
    bookmarksModalBody.innerHTML = '';

    if (!bookmarksList || bookmarksList.length === 0) {
        const emptyEl = document.createElement('div');
        emptyEl.className = 'recent-history-empty';
        emptyEl.innerText = uiCfg.bookmarksEmpty;
        bookmarksModalBody.appendChild(emptyEl);
        return;
    }

    const listEl = document.createElement('div');
    listEl.className = 'recent-history-list';

    bookmarksList.forEach((item, idx) => {
        const rowDiv = document.createElement('div');
        rowDiv.className = 'recent-history-row';

        const rowBtn = document.createElement('button');
        rowBtn.type = 'button';
        rowBtn.className = 'recent-history-item';

        const refSpan = document.createElement('span');
        refSpan.className = 'recent-history-ref';
        refSpan.innerText = item.ref;

        const langSpan = document.createElement('span');
        langSpan.className = 'recent-history-lang';
        langSpan.innerText = (LANG_CONFIG[item.lang] && LANG_CONFIG[item.lang].label) || item.lang.toUpperCase();

        rowBtn.appendChild(refSpan);
        rowBtn.appendChild(langSpan);
        rowBtn.onclick = () => {
            bookmarkCycleIndex = idx;
            closeBookmarksModal();
            if (isIndependentParallel() && getEffectiveActivePane() === 'pane2') {
                openPane2Ref(item.ref, item.lang);
            } else {
                openRefInPlace(item.ref, item.lang, true);
            }
            syncBookmarkUI();
        };

        const delBtn = document.createElement('button');
        delBtn.type = 'button';
        delBtn.className = 'recent-history-del-btn';
        delBtn.innerText = '✕';
        delBtn.title = uiCfg.deletePlanConfirm;
        delBtn.setAttribute('aria-label', `${uiCfg.deletePlanConfirm}: ${item.ref}`);
        delBtn.onclick = (e) => {
            e.stopPropagation();
            removeBookmarkAt(idx);
        };

        rowDiv.appendChild(rowBtn);
        rowDiv.appendChild(delBtn);
        listEl.appendChild(rowDiv);
    });

    bookmarksModalBody.appendChild(listEl);
}

function openBookmarksModal() {
    if (!bookmarksModal) return;
    closeAllMenus();
    loadBookmarksState();
    renderBookmarksModal();
    if (bookmarksModalBody) bookmarksModalBody.scrollTop = 0;
    bookmarksModal.classList.add('open');
    document.body.style.overflow = 'hidden';
    syncSimpleBottomNavHighlight();
}

function isNotesModalOpen() {
    return Boolean(notesModal && notesModal.classList.contains('open'));
}

function closeNotesModal() {
    if (!notesModal) return;
    notesModal.classList.remove('open');
    document.body.style.overflow = '';
    syncSimpleBottomNavHighlight();
}

function isNoteEditorModalOpen() {
    return Boolean(noteEditorModal && noteEditorModal.style.display === 'flex');
}

function syncNoteEditorCounter() {
    if (!noteEditorCounter || !noteEditorInput) return;
    noteEditorCounter.textContent = `${noteEditorInput.value.length} / ${MAX_NOTE_TEXT_LEN}`;
}

function closeNoteEditorModal() {
    if (!noteEditorModal) return;
    noteEditorModal.style.display = 'none';
    activeNoteEditor = null;
    if (!isNotesModalOpen() && !isBookmarksModalOpen() && !isRecentHistoryModalOpen()) {
        document.body.style.overflow = '';
    }
}

function formatLocalizedNoteRef(refStr) {
    if (!refStr) return '';
    const parsed = parseRefString(refStr);
    if (!parsed.bookName) return refStr;
    const uiBook = getTranslatedBookName(parsed.bookName, window.currentUILang) || parsed.bookName;
    const vPart = parsed.vStart !== null
        ? `:${parsed.vStart}${parsed.vEnd !== parsed.vStart ? '-' + parsed.vEnd : ''}`
        : '';
    return `${uiBook} ${parsed.chapterNum}${vPart}`;
}

function openVerseNoteOnDoubleTap(itemBook, itemChap, vNum) {
    const existing = getNoteForVerse(itemBook, itemChap, vNum);
    if (!existing) return;
    openNoteEditorModal({
        key: existing.key,
        ref: existing.ref,
        lang: existing.lang,
        mode: 'view',
        origin: 'doubleTap'
    });
}

function syncNoteEditorUI() {
    if (!activeNoteEditor || !noteEditorModal) return;
    const uiCfg = LANG_CONFIG[window.currentUILang] || LANG_CONFIG.ukr;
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
    if (noteEditorMeta) {
        noteEditorMeta.style.display = isView ? 'none' : '';
    }
    if (noteEditorDeleteConfirm) {
        noteEditorDeleteConfirm.style.display = confirming ? '' : 'none';
    }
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
        noteEditorCopyBtn.textContent = uiCfg.verseActionCopy || 'Копіювати';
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
    const langCode = normalizeLang(info.lang || (existing ? existing.lang : currentLang));
    const mode = (info.mode === 'view' && existing) ? 'view' : 'edit';
    const origin = info.origin || (existing ? 'list' : 'new');

    activeNoteEditor = {
        key: info.key,
        ref: refStr,
        lang: langCode,
        mode,
        origin,
        confirmDelete: false
    };

    noteEditorInput.value = existing ? existing.text : '';
    noteEditorModal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
    syncNoteEditorUI();
}

function saveActiveNoteEditor() {
    if (!activeNoteEditor || !noteEditorInput) return;
    const uiCfg = LANG_CONFIG[window.currentUILang] || LANG_CONFIG.ukr;
    const { key, ref, lang, origin } = activeNoteEditor;
    const rawText = noteEditorInput.value || '';
    const trimmed = rawText.trim();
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
    showCopiedNotice(uiCfg.noteSavedNotice || 'Нотатку збережено!');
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
    const uiCfg = LANG_CONFIG[window.currentUILang] || LANG_CONFIG.ukr;
    deleteNoteByKey(activeNoteEditor.key);
    showCopiedNotice(uiCfg.noteDeletedNotice || 'Нотатку видалено!');
    closeNoteEditorModal();
}

function renderNotesModal() {
    if (!notesModalBody) return;
    const uiCfg = LANG_CONFIG[window.currentUILang] || LANG_CONFIG.ukr;
    notesModalBody.innerHTML = '';

    if (!notesList || notesList.length === 0) {
        const emptyEl = document.createElement('div');
        emptyEl.className = 'recent-history-empty';
        emptyEl.innerText = uiCfg.notesEmpty;
        notesModalBody.appendChild(emptyEl);
        return;
    }

    const listEl = document.createElement('div');
    listEl.className = 'recent-history-list';

    const sortedNotes = notesList.slice().sort(compareNotesByBibleOrder);
    sortedNotes.forEach((item) => {
        const rowDiv = document.createElement('div');
        rowDiv.className = 'recent-history-row';

        const rowBtn = document.createElement('button');
        rowBtn.type = 'button';
        rowBtn.className = 'recent-history-item note-list-item';

        const refSpan = document.createElement('span');
        refSpan.className = 'recent-history-ref note-list-ref';
        refSpan.innerText = formatLocalizedNoteRef(item.ref);

        const previewSpan = document.createElement('span');
        previewSpan.className = 'note-list-preview';
        previewSpan.innerText = item.text.replace(/\s+/g, ' ').trim();

        rowBtn.appendChild(refSpan);
        rowBtn.appendChild(previewSpan);
        rowBtn.onclick = () => {
            openNoteEditorModal({
                key: item.key,
                ref: item.ref,
                lang: item.lang,
                mode: 'view',
                origin: 'list'
            });
        };

        rowDiv.appendChild(rowBtn);
        listEl.appendChild(rowDiv);
    });

    notesModalBody.appendChild(listEl);
}

function openNotesModal() {
    if (!notesModal) return;
    closeAllMenus();
    loadNotesState();
    renderNotesModal();
    if (notesModalBody) notesModalBody.scrollTop = 0;
    notesModal.classList.add('open');
    document.body.style.overflow = 'hidden';
    syncSimpleBottomNavHighlight();
}

loadReadingPlansState();
loadBookmarksState();
loadNotesState();
rebuildTodayPlanHighlightCache();
initRecentViewsAtStartup();
renderAll();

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
        if (openModal === 'today') openTodayReading();
        else if (openModal === 'nav') {
            const targetPane = getEffectiveActivePane();
            const targetLang = targetPane === 'pane2' ? parallelLang : currentLang;
            ensureBibleData(targetLang)
                .then(() => openNavModal(targetPane))
                .catch(() => {});
        }
        else if (openModal === 'bookmarks') openBookmarksModal();
        else if (openModal === 'notes') openNotesModal();
        else if (openModal === 'history') openRecentHistoryModal();
        else if (openModal === 'openPlan') openOpenPlanModal();
        else if (openModal === 'createPlan') openCreatePlanModal();
        else if (openModal === 'planProgress') openPlanProgressModal();
        else if (openModal === 'about') {
            setTimeout(() => {
                if (typeof window.openAboutModal === 'function') {
                    window.openAboutModal();
                }
            }, 0);
        }
    });
})();

if (!window.AppStateStore || typeof window.AppStateStore.hydrate !== 'function') {
    maybeAutoOpenCompanionReading();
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

    const accountSyncBtn = document.getElementById('accountSyncBtn');
    const accountSyncSublist = document.getElementById('accountSyncSublist');
    const accountSyncEmail = document.getElementById('accountSyncEmail');
    const accountSyncPrefsBtn = document.getElementById('accountSyncPrefsBtn');
    const accountSyncSignInBtn = document.getElementById('accountSyncSignInBtn');
    const accountSyncSignOutBtn = document.getElementById('accountSyncSignOutBtn');
    const accountSyncHint = document.getElementById('accountSyncHint');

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
        if (typeof closeAppMenu === 'function') closeAppMenu();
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

        if (accountSyncBtn) {
            accountSyncBtn.textContent = t.label;
            accountSyncBtn.title = user ? emailText : t.label;
        }
        if (accountSyncEmail) {
            accountSyncEmail.textContent = emailText;
            accountSyncEmail.style.display = user ? 'block' : 'none';
        }
        if (accountSyncPrefsBtn) accountSyncPrefsBtn.textContent = t.prefsBtn;
        if (accountSyncSignInBtn) {
            accountSyncSignInBtn.textContent = t.signIn;
            accountSyncSignInBtn.style.display = user ? 'none' : 'flex';
        }
        if (accountSyncSignOutBtn) {
            accountSyncSignOutBtn.textContent = t.signOut;
            accountSyncSignOutBtn.style.display = user ? 'flex' : 'none';
        }
        if (accountSyncHint) {
            accountSyncHint.textContent = hint;
            accountSyncHint.style.display = hint ? 'block' : 'none';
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
    if (accountSyncPrefsBtn) {
        accountSyncPrefsBtn.onclick = openSyncPrefsModal;
    }
    if (accountSyncBtn) {
        accountSyncBtn.onclick = () => {
            if (accountSyncSublist) {
                const isOpen = accountSyncSublist.classList.toggle('open');
                accountSyncBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
            }
        };
    }
    if (accountSyncSignInBtn) {
        accountSyncSignInBtn.onclick = () => {
            if (window.BibleCloudSync && typeof window.BibleCloudSync.signIn === 'function') {
                window.BibleCloudSync.signIn();
            }
        };
    }
    if (accountSyncSignOutBtn) {
        accountSyncSignOutBtn.onclick = () => {
            if (accountSyncSublist) accountSyncSublist.classList.remove('open');
            if (accountSyncBtn) accountSyncBtn.setAttribute('aria-expanded', 'false');
            if (window.BibleCloudSync && typeof window.BibleCloudSync.signOut === 'function') {
                window.BibleCloudSync.signOut();
            }
        };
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

    const origApplyUILang = applyReaderUILanguage;
    if (typeof origApplyUILang === 'function') {
        const uiLangObserver = new MutationObserver(() => renderSyncUI());
        if (document.documentElement) {
            uiLangObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
        }
    }

    window.addEventListener('bible-cloud-sync-applied', (e) => {
        const changedKeys = (e && e.detail && Array.isArray(e.detail.changedKeys)) ? e.detail.changedKeys : [];
        if (changedKeys.length === 0) return;
        const keys = new Set(changedKeys);
        let needsRerender = false;
        let refChanged = false;

        if (keys.has('toolbarMode') && typeof applyToolbarMode === 'function' && typeof getToolbarMode === 'function') {
            applyToolbarMode(getToolbarMode());
        }
        if (hasAnyQuickAccessKey(keys)) {
            syncSimpleQuickAccessUI();
        }
        if (keys.has('readerFontSize') && fontSizeRange) {
            const restoredSize = localStorage.getItem('readerFontSize');
            if (restoredSize) applyReaderFontSize(restoredSize);
        }
        if (keys.has('uiLang')) {
            const nextUiLang = normalizeLang(localStorage.getItem('uiLang') || 'ukr');
            if (nextUiLang !== window.currentUILang) {
                window.currentUILang = nextUiLang;
                applyReaderUILanguage(nextUiLang);
                syncActiveHeaderText();
            }
        }
        if (keys.has('nightMode')) {
            if (window.BibleTheme) window.BibleTheme.refresh();
            syncNightModeMenuUI();
        }
        if (keys.has('parallelMode')) {
            const nextParallelMode = localStorage.getItem('parallelMode') === '1';
            if (nextParallelMode !== parallelMode) {
                parallelMode = nextParallelMode;
                needsRerender = true;
            }
        }
        if (keys.has('syncParallel')) {
            const nextSyncParallel = localStorage.getItem('syncParallel') !== '0';
            if (nextSyncParallel !== syncParallel) {
                syncParallel = nextSyncParallel;
                if (parallelMode) needsRerender = true;
            }
        }
        if (keys.has('activeParallelPane')) {
            const nextActivePane = (parallelMode && !syncParallel && localStorage.getItem('activeParallelPane') === 'pane2') ? 'pane2' : 'pane1';
            if (nextActivePane !== activeParallelPane) {
                activeParallelPane = nextActivePane;
                syncParallelUIState();
            }
        }
        if (keys.has('parallelLang')) {
            const nextParallelLang = normalizeLang(localStorage.getItem('parallelLang') || (currentLang === 'ukr' ? 'en' : 'ukr'));
            if (nextParallelLang !== parallelLang) {
                parallelLang = nextParallelLang;
                if (parallelMode) needsRerender = true;
            }
        }
        if (keys.has('parallelRef')) {
            const nextPR = localStorage.getItem('parallelRef');
            if (nextPR && parseRefString(nextPR).bookName && nextPR !== parallelRef) {
                parallelRef = nextPR;
                if (parallelMode && !syncParallel) needsRerender = true;
            }
        }
        if (!urlTargetsPane1 && (keys.has('lastBibleRef') || keys.has('lastBibleLang'))) {
            const nextLang = normalizeLang(localStorage.getItem('lastBibleLang') || localStorage.getItem('selectedLang') || currentLang);
            const nextRef = localStorage.getItem('lastBibleRef') || fullRef;
            const parsedNext = parseRefString(nextRef);
            if (parsedNext.bookName) {
                const aligned = getTranslatedBookName(parsedNext.bookName, nextLang);
                const vPart = parsedNext.vStart !== null
                    ? `:${parsedNext.vStart}${parsedNext.vEnd !== parsedNext.vStart ? '-' + parsedNext.vEnd : ''}`
                    : '';
                const nextFullRef = `${aligned || parsedNext.bookName} ${parsedNext.chapterNum}${vPart}`;
                if (nextLang !== currentLang || nextFullRef !== fullRef) {
                    currentLang = nextLang;
                    fullRef = nextFullRef;
                    const finalParsed = parseRefString(fullRef);
                    bookName = finalParsed.bookName;
                    chapterNum = finalParsed.chapterNum;
                    vStart = finalParsed.vStart;
                    vEnd = finalParsed.vEnd;
                    refChanged = true;
                    needsRerender = true;
                }
            }
        }
        if (keys.has(BOOKMARKS_KEY) || keys.has('bibleBookmarkRef') || keys.has('bibleBookmarkLang')) {
            loadBookmarksState();
            syncBookmarkUI();
            if (isBookmarksModalOpen()) renderBookmarksModal();
        }
        if (keys.has(VERSE_COLORS_KEY)) {
            loadVerseColorsState();
            applyVerseColorsToDOM();
        }
        if (keys.has(NOTES_KEY)) {
            loadNotesState();
            applyVerseNotesToDOM();
            if (isNotesModalOpen()) renderNotesModal();
        }
        if (keys.has('bibleReadingPlans') || keys.has('activeReadingPlan')) {
            loadReadingPlansState();
            rebuildTodayPlanHighlightCache();
            syncReadingPlanUI();
            applyTodayPlanHighlightsToDOM();
            if (isPlanProgressModalOpen()) renderPlanProgressModal();
            if (isOpenPlanModalOpen()) renderOpenPlanModal();
        }
        if (keys.has(RECENT_VIEWS_KEY)) {
            loadRecentViewsState();
            if (isRecentHistoryModalOpen()) renderRecentHistoryModal();
        }
        if (needsRerender) {
            if (refChanged) hasRenderedChapterOnce = false;
            renderAll();
        }
        renderSyncUI();
    });

    if (window.BibleCloudSync && typeof window.BibleCloudSync.getState === 'function') {
        renderSyncUI(window.BibleCloudSync.getState());
    } else {
        renderSyncUI();
    }
})();

