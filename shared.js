(function(global) {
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

    const TOOLBAR_MODE_KEY = 'toolbarMode';
    const MOBILE_DEFAULT_TOOLBAR_QUERY = '(max-width: 767px), (max-height: 500px) and (hover: none) and (pointer: coarse)';
    const mobileToolbarMQ = global.matchMedia ? global.matchMedia(MOBILE_DEFAULT_TOOLBAR_QUERY) : null;

    function getDefaultToolbarMode() {
        return (mobileToolbarMQ && mobileToolbarMQ.matches) ? 'simple' : 'detailed';
    }

    function getToolbarMode() {
        const raw = localStorage.getItem(TOOLBAR_MODE_KEY);
        if (raw === 'simple' || raw === 'detailed') return raw;
        return getDefaultToolbarMode();
    }

    function watchDefaultToolbarMode(onDefaultChange) {
        if (!mobileToolbarMQ || typeof mobileToolbarMQ.addEventListener !== 'function' || typeof onDefaultChange !== 'function') return;
        mobileToolbarMQ.addEventListener('change', () => {
            const stored = localStorage.getItem(TOOLBAR_MODE_KEY);
            if (stored !== 'simple' && stored !== 'detailed') {
                onDefaultChange(getDefaultToolbarMode());
            }
        });
    }

    const SYNC_UI_TEXT = {
        ukr: {
            label: 'Синхронізація пристроїв', signIn: 'Увійти через Google', signOut: 'Вийти',
            quota: 'Перевищено денний ліміт хмари', authErr: 'Не вдалося увійти в акаунт', offline: 'Немає з’єднання з мережею',
            prefsBtn: 'Вибрати', prefsTitle: 'Що синхронізувати', all: 'Усе', none: 'Нічого', done: 'Готово',
            syncNow: 'Синхронізувати', syncing: 'Перевірка...', synced: 'Синхронізовано',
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
            syncNow: 'Синхронизировать', syncing: 'Проверка...', synced: 'Синхронизировано',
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
            syncNow: 'Sync now', syncing: 'Checking...', synced: 'Synced',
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
            syncNow: 'Sincronizar', syncing: 'Comprobando...', synced: 'Sincronizado',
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
            syncNow: 'Synchronizuj', syncing: 'Sprawdzanie...', synced: 'Zsynchronizowano',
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

    const SHARED_LANG_CONFIG = {
        ukr: {
            label: 'UA',
            htmlLang: 'uk',
            file: 'bibleTextUK.json',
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
            parallelTitle: 'Паралельне читання',
            fontSizeLabel: 'Розмір шрифту',
            nightModeBtnText: 'Тема',
            nightModeDark: 'Темна',
            nightModePaper: 'Папір',
            nightModeLight: 'Світла',
            nightModeAuto: 'Автоматично',
            nightModeSystem: 'Як у пристрої',
            simpleNavAriaLabel: 'Панель керування',
            toolbarModeBtnText: 'Вигляд панелі',
            toolbarModeSimple: 'Нижня',
            toolbarModeDetailed: 'Верхня',
            simpleNavRead: 'Читати',
            simpleNavSearch: 'Пошук',
            simpleNavSaved: 'Вибране',
            simpleNavAssistant: 'Асистент',
            simpleNavView: 'Вигляд',
            simpleTextLangLabel: 'Мова тексту',
            simpleLang2Label: 'Другий переклад',
            simpleUiLangLabel: 'Мова меню',
            assistantTitle: 'ШІ-асистент пошуку',
            assistantPlaceholder: 'Асистент відповідає тільки віршами із Біблії. Постав питання чи опиши тему.',
            assistantSubmit: 'Знайти',
            assistantLoading: 'Пошук...',
            assistantCancel: 'Скасувати',
            assistantErrorNotice: 'Не вдалося отримати відповідь від асистента. Спробуй ще раз пізніше.',
            assistantRateLimitNotice: 'Перевищено ліміт запитів. Спробуй ще раз трохи згодом.',
            assistantTooShortNotice: 'Введи щонайменше 2 символи для запиту.',
            assistantNoResultsNotice: 'За цим запитом не знайдено відповідних віршів у поточному перекладі.',
            syncParallelText: 'Синхронізувати тексти',
            aboutBtnText: 'Про програму',
            closeLabel: 'Закрити',
            otLabel: 'Старий Завіт',
            ntLabel: 'Новий Завіт',
            readTodayText: 'Читати сьогодні',
            recentHistoryText: 'Історія',
            bookmarksBtnText: 'Закладки',
            notesBtnText: 'Нотатки',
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
            createPlanText: 'Створити план',
            planProgressText: 'Прогрес',
            planDayOf: 'День {d}/{n}'
        },
        ru: {
            label: 'RU',
            htmlLang: 'ru',
            file: 'bibleTextRU.json',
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
            parallelTitle: 'Параллельное чтение',
            fontSizeLabel: 'Размер шрифта',
            nightModeBtnText: 'Тема',
            nightModeDark: 'Тёмная',
            nightModePaper: 'Бумага',
            nightModeLight: 'Светлая',
            nightModeAuto: 'Автоматически',
            nightModeSystem: 'Как в устройстве',
            simpleNavAriaLabel: 'Панель управления',
            toolbarModeBtnText: 'Вид панели',
            toolbarModeSimple: 'Нижняя',
            toolbarModeDetailed: 'Верхняя',
            simpleNavRead: 'Читать',
            simpleNavSearch: 'Поиск',
            simpleNavSaved: 'Избранное',
            simpleNavAssistant: 'Ассистент',
            simpleNavView: 'Вид',
            simpleTextLangLabel: 'Язык текста',
            simpleLang2Label: 'Второй перевод',
            simpleUiLangLabel: 'Язык меню',
            assistantTitle: 'ИИ-ассистент поиска',
            assistantPlaceholder: 'Ассистент отвечает только стихами из Библии. Задайте вопрос или опишите тему.',
            assistantSubmit: 'Найти',
            assistantLoading: 'Поиск...',
            assistantCancel: 'Отмена',
            assistantErrorNotice: 'Не удалось получить ответ от ассистента. Попробуйте ещё раз позже.',
            assistantRateLimitNotice: 'Превышен лимит запросов. Попробуйте снова чуть позже.',
            assistantTooShortNotice: 'Введите не менее 2 символов для запроса.',
            assistantNoResultsNotice: 'По этому запросу не найдено подходящих стихов в текущем переводе.',
            syncParallelText: 'Синхронизировать тексты',
            aboutBtnText: 'О программе',
            closeLabel: 'Закрыть',
            otLabel: 'Ветхий Завет',
            ntLabel: 'Новый Завет',
            readTodayText: 'Читать сегодня',
            recentHistoryText: 'История',
            bookmarksBtnText: 'Закладки',
            notesBtnText: 'Заметки',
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
            createPlanText: 'Создать план',
            planProgressText: 'Прогресс',
            planDayOf: 'День {d}/{n}'
        },
        en: {
            label: 'EN',
            htmlLang: 'en',
            file: 'bibleTextEN.json',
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
            parallelTitle: 'Parallel reading',
            fontSizeLabel: 'Font size',
            nightModeBtnText: 'Theme',
            nightModeDark: 'Dark',
            nightModePaper: 'Paper',
            nightModeLight: 'Light',
            nightModeAuto: 'Automatic',
            nightModeSystem: 'Device setting',
            simpleNavAriaLabel: 'Control bar',
            toolbarModeBtnText: 'Toolbar layout',
            toolbarModeSimple: 'Bottom',
            toolbarModeDetailed: 'Top',
            simpleNavRead: 'Read',
            simpleNavSearch: 'Search',
            simpleNavSaved: 'Saved',
            simpleNavAssistant: 'Assistant',
            simpleNavView: 'Appearance',
            simpleTextLangLabel: 'Text language',
            simpleLang2Label: 'Second translation',
            simpleUiLangLabel: 'Menu language',
            assistantTitle: 'AI Search Assistant',
            assistantPlaceholder: 'The assistant responds only with Bible verses. Ask a question or describe a topic.',
            assistantSubmit: 'Find',
            assistantLoading: 'Searching...',
            assistantCancel: 'Cancel',
            assistantErrorNotice: 'Could not get a response from the assistant. Please try again later.',
            assistantRateLimitNotice: 'Rate limit reached. Please try again shortly.',
            assistantTooShortNotice: 'Please enter at least 2 characters.',
            assistantNoResultsNotice: 'No matching verses were found in the current translation.',
            syncParallelText: 'Sync parallel texts',
            aboutBtnText: 'About',
            closeLabel: 'Close',
            otLabel: 'Old Testament',
            ntLabel: 'New Testament',
            readTodayText: 'Read today',
            recentHistoryText: 'History',
            bookmarksBtnText: 'Bookmarks',
            notesBtnText: 'Notes',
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
            createPlanText: 'Create plan',
            planProgressText: 'Progress',
            planDayOf: 'Day {d}/{n}'
        },
        es: {
            label: 'ES',
            htmlLang: 'es',
            file: 'bibleTextES.json',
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
            parallelTitle: 'Lectura paralela',
            fontSizeLabel: 'Tamaño de fuente',
            nightModeBtnText: 'Tema',
            nightModeDark: 'Oscuro',
            nightModePaper: 'Papel',
            nightModeLight: 'Claro',
            nightModeAuto: 'Automático',
            nightModeSystem: 'Como el dispositivo',
            simpleNavAriaLabel: 'Barra de control',
            toolbarModeBtnText: 'Vista del panel',
            toolbarModeSimple: 'Inferior',
            toolbarModeDetailed: 'Superior',
            simpleNavRead: 'Leer',
            simpleNavSearch: 'Buscar',
            simpleNavSaved: 'Favoritos',
            simpleNavAssistant: 'Asistente',
            simpleNavView: 'Aspecto',
            simpleTextLangLabel: 'Idioma del texto',
            simpleLang2Label: 'Segundo texto',
            simpleUiLangLabel: 'Idioma del menú',
            assistantTitle: 'Asistente de búsqueda con IA',
            assistantPlaceholder: 'El asistente responde solo con versículos de la Biblia. Haz una pregunta o describe un tema.',
            assistantSubmit: 'Buscar',
            assistantLoading: 'Buscando...',
            assistantCancel: 'Cancelar',
            assistantErrorNotice: 'No se pudo obtener respuesta del asistente. Inténtalo de nuevo más tarde.',
            assistantRateLimitNotice: 'Se alcanzó el límite de solicitudes. Inténtalo de nuevo en un momento.',
            assistantTooShortNotice: 'Introduce al menos 2 caracteres.',
            assistantNoResultsNotice: 'No se encontraron versículos coincidentes en la traducción actual.',
            syncParallelText: 'Sincronizar textos',
            aboutBtnText: 'Acerca de',
            closeLabel: 'Cerrar',
            otLabel: 'Antiguo Testamento',
            ntLabel: 'Nuevo Testamento',
            readTodayText: 'Leer hoy',
            recentHistoryText: 'Historial',
            bookmarksBtnText: 'Marcadores',
            notesBtnText: 'Notas',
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
            createPlanText: 'Crear plan',
            planProgressText: 'Progreso',
            planDayOf: 'Día {d}/{n}'
        },
        pl: {
            label: 'PL',
            htmlLang: 'pl',
            file: 'bibleTextPL.json',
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
            parallelTitle: 'Czytanie równoległe',
            fontSizeLabel: 'Rozmiar czcionki',
            nightModeBtnText: 'Motyw',
            nightModeDark: 'Ciemny',
            nightModePaper: 'Papier',
            nightModeLight: 'Jasny',
            nightModeAuto: 'Automatycznie',
            nightModeSystem: 'Jak w urządzeniu',
            simpleNavAriaLabel: 'Pasek sterowania',
            toolbarModeBtnText: 'Widok panelu',
            toolbarModeSimple: 'Dolny',
            toolbarModeDetailed: 'Górny',
            simpleNavRead: 'Czytaj',
            simpleNavSearch: 'Szukaj',
            simpleNavSaved: 'Ulubione',
            simpleNavAssistant: 'Asystent',
            simpleNavView: 'Wygląd',
            simpleTextLangLabel: 'Język tekstu',
            simpleLang2Label: 'Drugi przekład',
            simpleUiLangLabel: 'Język menu',
            assistantTitle: 'Asystent wyszukiwania AI',
            assistantPlaceholder: 'Asystent odpowiada tylko wersetami z Biblii. Zadaj pytanie lub opisz temat.',
            assistantSubmit: 'Szukaj',
            assistantLoading: 'Szukanie...',
            assistantCancel: 'Anuluj',
            assistantErrorNotice: 'Nie udało się uzyskać odpowiedzi od asystenta. Spróbuj ponownie później.',
            assistantRateLimitNotice: 'Przekroczono limit zapytań. Spróbuj ponownie za chwilę.',
            assistantTooShortNotice: 'Wpisz co najmniej 2 znaki.',
            assistantNoResultsNotice: 'Nie znaleziono pasujących wersetów w bieżącym tłumaczeniu.',
            syncParallelText: 'Synchronizuj teksty',
            aboutBtnText: 'O programie',
            closeLabel: 'Zamknij',
            otLabel: 'Stary Testament',
            ntLabel: 'Nowy Testament',
            readTodayText: 'Czytaj dzisiaj',
            recentHistoryText: 'Historia',
            bookmarksBtnText: 'Zakładki',
            notesBtnText: 'Notatki',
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
            createPlanText: 'Utwórz plan',
            planProgressText: 'Postęp',
            planDayOf: 'Dzień {d}/{n}'
        }
    };

    function mergeLangConfig(overrides) {
        const merged = {};
        for (const lang of Object.keys(SHARED_LANG_CONFIG)) {
            merged[lang] = Object.assign({}, SHARED_LANG_CONFIG[lang], (overrides && overrides[lang]) || {});
        }
        return merged;
    }

    function normalizeUiLangCode(lang) {
        if (lang === 'rus') return 'ru';
        if (SYNC_UI_TEXT[lang]) return lang;
        return 'ukr';
    }

    function normalizeAscii(str) {
        return String(str || '')
            .toLowerCase()
            .replace(/ł/g, 'l')
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
            .replace(/\./g, '')
            .replace(/[–—]/g, '-')
            .replace(/\s+/g, ' ')
            .trim();
    }

    function getTranslatedBookName(rawName, targetLang, resolveIndexFn) {
        const clean = String(rawName || '').trim();
        if (!clean) return rawName;
        const lang = normalizeUiLangCode(targetLang);
        if (typeof resolveIndexFn === 'function') {
            const idx = resolveIndexFn(clean);
            if (idx >= 0 && BOOKS[idx]) {
                return BOOKS[idx][lang] || rawName;
            }
        }
        const lower = clean.toLowerCase();
        const entry = BOOKS.find((b) =>
            Object.values(b).some((val) => val.toLowerCase() === lower) ||
            (clean === '1 до Тімофія' && b.en === '1 Timothy') ||
            (clean === '2 до Тімофія' && b.en === '2 Timothy')
        );
        return (entry && entry[lang]) ? entry[lang] : rawName;
    }

    function getCanonicalVerseKey(bookIdx, chap, vnum) {
        const b = parseInt(bookIdx, 10);
        const c = parseInt(chap, 10);
        const v = parseInt(vnum, 10);
        if (!Number.isInteger(b) || b < 0 || b >= BOOKS.length) return '';
        if (!Number.isFinite(c) || !Number.isFinite(v)) return '';
        return `${b}:${c}:${v}`;
    }

    function initSyncUIControls(options) {
        const opts = options || {};
        const simpleSyncLabel = document.getElementById('simpleSyncLabel');
        const simpleSyncSignedOut = document.getElementById('simpleSyncSignedOut');
        const simpleSyncSignedIn = document.getElementById('simpleSyncSignedIn');
        const simpleSyncSignInBtn = document.getElementById('simpleSyncSignInBtn');
        const simpleSyncSignOutBtn = document.getElementById('simpleSyncSignOutBtn');
        const simpleSyncEmail = document.getElementById('simpleSyncEmail');
        const simpleSyncHint = document.getElementById('simpleSyncHint');
        const simpleSyncPrefsBtn = document.getElementById('simpleSyncPrefsBtn');
        const simpleSyncNowBtn = document.getElementById('simpleSyncNowBtn');

        const accountSyncBtn = document.getElementById('accountSyncBtn');
        const accountSyncSublist = document.getElementById('accountSyncSublist');
        const accountSyncEmail = document.getElementById('accountSyncEmail');
        const accountSyncPrefsBtn = document.getElementById('accountSyncPrefsBtn');
        const accountSyncSignInBtn = document.getElementById('accountSyncSignInBtn');
        const accountSyncSignOutBtn = document.getElementById('accountSyncSignOutBtn');
        const accountSyncNowBtn = document.getElementById('accountSyncNowBtn');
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
        let manualSyncActive = false;
        let manualSyncDoneTimer = null;
        let manualSyncDoneVisible = false;

        function getText() {
            const raw = (typeof opts.getUILang === 'function' ? opts.getUILang() : null) || global.currentUILang || localStorage.getItem('uiLang') || 'ukr';
            return SYNC_UI_TEXT[normalizeUiLangCode(raw)] || SYNC_UI_TEXT.ukr;
        }

        function readCurrentPrefs() {
            if (latestState && latestState.syncPrefs) return latestState.syncPrefs;
            if (global.BibleCloudSync && typeof global.BibleCloudSync.getSyncPrefs === 'function') {
                return global.BibleCloudSync.getSyncPrefs();
            }
            return {};
        }

        function openSyncPrefsModal() {
            if (!syncPrefsModal) return;
            if (typeof opts.onBeforeOpenPrefs === 'function') opts.onBeforeOpenPrefs();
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

            const isBusy = manualSyncActive || latestState.status === 'syncing';
            const syncBtnLabel = isBusy ? t.syncing : (manualSyncDoneVisible ? t.synced : t.syncNow);

            if (simpleSyncLabel) simpleSyncLabel.textContent = t.label;
            if (simpleSyncSignInBtn) simpleSyncSignInBtn.textContent = t.signIn;
            if (simpleSyncSignOutBtn) simpleSyncSignOutBtn.textContent = t.signOut;
            if (simpleSyncPrefsBtn) simpleSyncPrefsBtn.textContent = t.prefsBtn;
            if (simpleSyncNowBtn) {
                simpleSyncNowBtn.textContent = syncBtnLabel;
                simpleSyncNowBtn.disabled = Boolean(!user || isBusy);
                simpleSyncNowBtn.classList.toggle('hidden', !user);
                simpleSyncNowBtn.classList.toggle('active', Boolean(user && manualSyncDoneVisible && !isBusy));
            }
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
            if (accountSyncNowBtn) {
                accountSyncNowBtn.textContent = syncBtnLabel;
                accountSyncNowBtn.disabled = Boolean(!user || isBusy);
                accountSyncNowBtn.style.display = user ? 'flex' : 'none';
                accountSyncNowBtn.classList.toggle('active', Boolean(user && manualSyncDoneVisible && !isBusy));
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

        const doSignIn = () => {
            if (global.BibleCloudSync && typeof global.BibleCloudSync.signIn === 'function') {
                global.BibleCloudSync.signIn();
            }
        };
        const doSignOut = () => {
            if (global.BibleCloudSync && typeof global.BibleCloudSync.signOut === 'function') {
                global.BibleCloudSync.signOut();
            }
        };

        const doSyncNow = async () => {
            if (manualSyncActive) return;
            if (!global.BibleCloudSync || typeof global.BibleCloudSync.syncNow !== 'function') return;
            manualSyncActive = true;
            manualSyncDoneVisible = false;
            if (manualSyncDoneTimer) {
                clearTimeout(manualSyncDoneTimer);
                manualSyncDoneTimer = null;
            }
            renderSyncUI();
            try {
                const res = await global.BibleCloudSync.syncNow();
                if (res && res.ok) {
                    manualSyncDoneVisible = true;
                    manualSyncDoneTimer = setTimeout(() => {
                        manualSyncDoneVisible = false;
                        manualSyncDoneTimer = null;
                        renderSyncUI();
                    }, 1600);
                }
            } finally {
                manualSyncActive = false;
                renderSyncUI();
            }
        };

        if (simpleSyncSignInBtn) simpleSyncSignInBtn.onclick = doSignIn;
        if (simpleSyncSignOutBtn) simpleSyncSignOutBtn.onclick = doSignOut;
        if (simpleSyncNowBtn) simpleSyncNowBtn.onclick = doSyncNow;
        if (simpleSyncPrefsBtn) simpleSyncPrefsBtn.onclick = openSyncPrefsModal;
        if (accountSyncPrefsBtn) accountSyncPrefsBtn.onclick = openSyncPrefsModal;
        if (accountSyncNowBtn) accountSyncNowBtn.onclick = doSyncNow;
        if (accountSyncBtn) {
            accountSyncBtn.onclick = () => {
                if (accountSyncSublist) {
                    const isOpen = accountSyncSublist.classList.toggle('open');
                    accountSyncBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
                }
            };
        }
        if (accountSyncSignInBtn) accountSyncSignInBtn.onclick = doSignIn;
        if (accountSyncSignOutBtn) {
            accountSyncSignOutBtn.onclick = () => {
                if (accountSyncSublist) accountSyncSublist.classList.remove('open');
                if (accountSyncBtn) accountSyncBtn.setAttribute('aria-expanded', 'false');
                doSignOut();
            };
        }
        if (syncPrefsCloseBtn) syncPrefsCloseBtn.onclick = closeSyncPrefsModal;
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
                if (cat && global.BibleCloudSync && typeof global.BibleCloudSync.setSyncCategory === 'function') {
                    global.BibleCloudSync.setSyncCategory(cat, input.checked);
                }
            });
        });
        if (syncPrefsAllBtn) {
            syncPrefsAllBtn.onclick = () => {
                if (!global.BibleCloudSync || typeof global.BibleCloudSync.setSyncPrefs !== 'function') return;
                const next = {};
                syncPrefInputs.forEach((input) => {
                    const cat = input.getAttribute('data-sync-cat');
                    if (cat) next[cat] = true;
                });
                global.BibleCloudSync.setSyncPrefs(next);
            };
        }
        if (syncPrefsNoneBtn) {
            syncPrefsNoneBtn.onclick = () => {
                if (!global.BibleCloudSync || typeof global.BibleCloudSync.setSyncPrefs !== 'function') return;
                const next = {};
                syncPrefInputs.forEach((input) => {
                    const cat = input.getAttribute('data-sync-cat');
                    if (cat) next[cat] = false;
                });
                global.BibleCloudSync.setSyncPrefs(next);
            };
        }

        global.addEventListener('bible-sync-state', (e) => {
            if (e && e.detail) renderSyncUI(e.detail);
        });

        if (document.documentElement) {
            const uiLangObserver = new MutationObserver(() => renderSyncUI());
            uiLangObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
        }

        return { renderSyncUI, openSyncPrefsModal, closeSyncPrefsModal };
    }

    function getNoteSortCoords(item, getCoordsFromRef) {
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
        if (item && typeof item.ref === 'string' && typeof getCoordsFromRef === 'function') {
            const coords = getCoordsFromRef(item.ref);
            if (Array.isArray(coords) && coords.length === 3) return coords;
        }
        return [999999, 999999, 999999];
    }

    function compareNotesByBibleOrder(a, b, getCoordsFromRef) {
        const [ab, ac, av] = getNoteSortCoords(a, getCoordsFromRef);
        const [bb, bc, bv] = getNoteSortCoords(b, getCoordsFromRef);
        if (ab !== bb) return ab - bb;
        if (ac !== bc) return ac - bc;
        if (av !== bv) return av - bv;
        return String((a && a.ref) || '').localeCompare(String((b && b.ref) || ''));
    }

    function parseAndSanitizeNotes(raw, options) {
        const opts = options || {};
        const maxNotes = Number(opts.maxNotes) || 200;
        const maxTextLen = Number(opts.maxTextLen) || 2000;
        const normLang = typeof opts.normalizeLang === 'function' ? opts.normalizeLang : normalizeUiLangCode;
        const getCoordsFromRef = opts.getCoordsFromRef;
        try {
            if (!raw) return [];
            const parsed = JSON.parse(raw);
            if (!Array.isArray(parsed)) return [];
            const seen = new Set();
            const clean = [];
            for (let i = 0; i < parsed.length && clean.length < maxNotes; i++) {
                const item = parsed[i];
                if (!item || typeof item !== 'object') continue;
                const key = typeof item.key === 'string' ? item.key.trim().slice(0, 32) : '';
                const ref = typeof item.ref === 'string' ? item.ref.trim().slice(0, 120) : '';
                const text = typeof item.text === 'string' ? item.text.trim().slice(0, maxTextLen) : '';
                if (!key || !ref || !text || seen.has(key)) continue;
                seen.add(key);
                const lang = normLang(item.lang || 'ukr');
                const tsNum = Number(item.ts);
                const ts = Number.isFinite(tsNum) && tsNum >= 0 ? Math.round(tsNum) : 0;
                clean.push({ key, ref, lang, text, ts });
            }
            clean.sort((a, b) => compareNotesByBibleOrder(a, b, getCoordsFromRef));
            return clean;
        } catch (e) {
            return [];
        }
    }

    const VERSE_COLORS_KEY = 'bibleVerseColors';
    const VERSE_COLOR_KEYS = ['yellow', 'green', 'blue', 'pink', 'lavender'];
    const BOOKMARKS_KEY = 'bibleBookmarks';
    const MAX_BOOKMARKS = 20;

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

    async function shareVerseText(opts) {
        const { text, ref, shareTitle, copiedNotice, showNotice } = opts || {};
        const shareText = `«${text}» (${ref})\n\n`;
        if (navigator.share) {
            try {
                await navigator.share({ title: shareTitle, text: shareText });
                return 'shared';
            } catch (err) {
                return err && err.name === 'AbortError' ? 'cancelled' : 'error';
            }
        }
        const ok = await copyTextToClipboard(shareText);
        if (ok) {
            if (typeof showNotice === 'function') showNotice(copiedNotice);
            return 'copied';
        }
        return 'error';
    }

    function loadVerseColorsMap() {
        try {
            const raw = localStorage.getItem(VERSE_COLORS_KEY);
            if (!raw) return {};
            const parsed = JSON.parse(raw);
            if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return {};
            const clean = {};
            for (const [k, v] of Object.entries(parsed)) {
                if (typeof k === 'string' && VERSE_COLOR_KEYS.includes(v)) {
                    clean[k] = v;
                }
            }
            return clean;
        } catch (e) {
            return {};
        }
    }

    function saveVerseColorsMap(map) {
        try {
            const safe = map && typeof map === 'object' ? map : {};
            if (Object.keys(safe).length === 0) {
                localStorage.removeItem(VERSE_COLORS_KEY);
            } else {
                localStorage.setItem(VERSE_COLORS_KEY, JSON.stringify(safe));
            }
        } catch (e) {}
        if (global.AppStateStore && typeof global.AppStateStore.persistNow === 'function') {
            try { global.AppStateStore.persistNow(); } catch (e) {}
        }
    }

    function applyVerseColorClass(el, color) {
        if (!el) return;
        for (const c of VERSE_COLOR_KEYS) {
            el.classList.remove(`vc-${c}`);
        }
        if (color && VERSE_COLOR_KEYS.includes(color)) {
            el.classList.add(`vc-${color}`);
        }
    }

    function buildCanonicalBookmarkEntry(refStr, langCode, ts, opts) {
        if (!refStr || typeof refStr !== 'string') return null;
        const { normalizeLang, parseRef, alignBook, getKey, fallbackLang } = opts || {};
        const normLang = typeof normalizeLang === 'function' ? normalizeLang : normalizeUiLangCode;
        const parsed = typeof parseRef === 'function' ? parseRef(refStr) : null;
        if (!parsed || parsed.chapterNum === null || parsed.chapterNum === undefined) return null;
        if (typeof parsed.bookIdx === 'number' && parsed.bookIdx < 0) return null;
        if (!parsed.bookName && !(typeof parsed.bookIdx === 'number' && parsed.bookIdx >= 0)) return null;

        const lang = normLang(langCode || fallbackLang || 'ukr');
        const alignedBook = typeof alignBook === 'function' ? alignBook(parsed, lang) : parsed.bookName;
        if (!alignedBook) return null;
        const vPart = parsed.vStart !== null && parsed.vStart !== undefined
            ? `:${parsed.vStart}${parsed.vEnd !== parsed.vStart ? '-' + parsed.vEnd : ''}`
            : '';
        const canonicalRef = `${alignedBook} ${parsed.chapterNum}${vPart}`;
        const canonicalParsed = typeof parseRef === 'function' ? parseRef(canonicalRef) : parsed;
        const key = typeof getKey === 'function' ? getKey(canonicalParsed, lang) : `${canonicalRef}|${lang}`;
        if (!key) return null;
        return {
            entry: { ref: canonicalRef, lang, ts: Number(ts) || 0 },
            key
        };
    }

    function syncLegacyBookmarkKeys(list, fallbackLang, normalizeLang) {
        const normLang = typeof normalizeLang === 'function' ? normalizeLang : normalizeUiLangCode;
        const latest = Array.isArray(list) && list.length > 0 ? list[0] : null;
        try {
            if (latest) {
                localStorage.setItem('bibleBookmarkRef', latest.ref);
                localStorage.setItem('bibleBookmarkLang', normLang(latest.lang || fallbackLang || 'ukr'));
            } else {
                localStorage.removeItem('bibleBookmarkRef');
                localStorage.removeItem('bibleBookmarkLang');
            }
        } catch (e) {}
    }

    function loadBookmarksList(opts) {
        const { normalizeLang, parseRef, getKey, fallbackLang } = opts || {};
        const normLang = typeof normalizeLang === 'function' ? normalizeLang : normalizeUiLangCode;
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
                        const built = buildCanonicalBookmarkEntry(item.ref, item.lang || 'ukr', item.ts, opts);
                        if (!built || seen.has(built.key)) continue;
                        seen.add(built.key);
                        cleaned.push(built.entry);
                        if (cleaned.length >= MAX_BOOKMARKS) break;
                    }
                    return cleaned;
                }
            }
        } catch (e) {}

        const legacyRef = localStorage.getItem('bibleBookmarkRef') || '';
        const legacyLang = normLang(localStorage.getItem('bibleBookmarkLang') || fallbackLang || 'ukr');
        const legacyBuilt = buildCanonicalBookmarkEntry(legacyRef, legacyLang, 0, opts);
        return legacyBuilt ? [legacyBuilt.entry] : [];
    }

    function saveBookmarksList(list, opts) {
        const { fallbackLang, normalizeLang, skipPersist } = opts || {};
        const safe = Array.isArray(list) ? list : [];
        try {
            localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(safe));
            syncLegacyBookmarkKeys(safe, fallbackLang, normalizeLang);
            if (!skipPersist && global.AppStateStore && typeof global.AppStateStore.persistNow === 'function') {
                global.AppStateStore.persistNow();
            }
        } catch (e) {}
    }

    function upsertBookmarkEntry(list, refStr, langCode, opts) {
        const { parseRef, getKey, fallbackLang } = opts || {};
        const built = buildCanonicalBookmarkEntry(refStr, langCode || fallbackLang, Date.now(), opts);
        if (!built) return { added: false, list: Array.isArray(list) ? list : [], entry: null };
        const baseList = Array.isArray(list) ? list : [];
        const filtered = baseList.filter((item) => {
            const p = typeof parseRef === 'function' ? parseRef(item.ref) : null;
            const k = p && typeof getKey === 'function' ? getKey(p, item.lang) : `${item.ref}|${item.lang}`;
            return k !== built.key;
        });
        filtered.unshift(built.entry);
        return {
            added: true,
            list: filtered.slice(0, MAX_BOOKMARKS),
            entry: built.entry
        };
    }

    function createFlashFader() {
        const timers = new WeakMap();
        function clear(el) {
            if (!el) return;
            const timerId = timers.get(el);
            if (timerId) {
                clearTimeout(timerId);
                timers.delete(el);
            }
        }
        function scheduleFade(el, delayMs) {
            if (!el) return;
            clear(el);
            const timerId = setTimeout(() => {
                timers.delete(el);
                el.classList.remove('shared-flash');
            }, delayMs);
            timers.set(el, timerId);
        }
        return { clear, scheduleFade };
    }

    function syncVerseActionColorUI(swatches, dotPreviewEl, activeColor) {
        let previewSwatch = null;
        (Array.isArray(swatches) ? swatches : []).forEach((swatch) => {
            const isActive = Boolean(activeColor && swatch.dataset.color === activeColor);
            swatch.classList.toggle('active', isActive);
            swatch.setAttribute('aria-pressed', isActive ? 'true' : 'false');
            if (isActive) previewSwatch = swatch;
        });
        if (dotPreviewEl) {
            if (previewSwatch) {
                dotPreviewEl.style.backgroundColor = getComputedStyle(previewSwatch).backgroundColor;
                dotPreviewEl.classList.add('visible');
            } else {
                dotPreviewEl.style.backgroundColor = '';
                dotPreviewEl.classList.remove('visible');
            }
        }
    }

    function syncVerseActionLabels(els, uiCfg) {
        const e = els || {};
        const cfg = uiCfg || {};
        if (e.copyBtn) {
            const copyLabel = cfg.verseActionCopy || 'Копіювати';
            e.copyBtn.setAttribute('aria-label', copyLabel);
            e.copyBtn.title = copyLabel;
        }
        if (e.selectLabel) e.selectLabel.textContent = cfg.verseActionSelect || 'Вибрати';
        if (e.bookmarkLabel) e.bookmarkLabel.textContent = cfg.verseActionBookmark || 'Закладка';
        if (e.noteLabel) e.noteLabel.textContent = cfg.noteActionLabel || 'Нотатка';
        if (e.paintLabel) e.paintLabel.textContent = cfg.verseActionPaint || 'Колір';
        if (e.shareLabel) e.shareLabel.textContent = cfg.verseActionShare || 'Надіслати';
        if (e.closeBtn) e.closeBtn.setAttribute('aria-label', cfg.closeLabel || 'Закрити');
        if (e.clearBtn) {
            const clearLabel = cfg.verseActionClearColor || 'Прибрати колір';
            e.clearBtn.setAttribute('aria-label', clearLabel);
            e.clearBtn.title = clearLabel;
        }
    }

    function createNoteEditorController(opts) {
        const o = opts || {};
        const els = o.elements || {};
        const maxLen = Number(o.maxTextLen) || 2000;
        let active = null;

        function isOpen() {
            return Boolean(els.modal && els.modal.style.display === 'flex');
        }

        function syncCounter() {
            if (!els.counter || !els.input) return;
            els.counter.textContent = `${els.input.value.length} / ${maxLen}`;
        }

        function close() {
            if (!els.modal) return;
            els.modal.style.display = 'none';
            active = null;
            if (typeof o.canUnlockScroll !== 'function' || o.canUnlockScroll()) {
                document.body.style.overflow = '';
            }
        }

        function syncUI() {
            if (!active || !els.modal) return;
            const uiCfg = typeof o.getUIConfig === 'function' ? o.getUIConfig() : {};
            const existing = typeof o.getNote === 'function' ? o.getNote(active.key) : null;
            const isView = active.mode === 'view' && Boolean(existing);
            const confirming = Boolean(active.confirmDelete && existing);
            const displayRef = typeof o.formatRef === 'function' ? o.formatRef(active.ref) : active.ref;

            if (els.title) {
                els.title.textContent = displayRef || uiCfg.noteActionLabel;
                els.title.disabled = !isView;
                if (isView && displayRef) {
                    els.title.title = displayRef;
                } else {
                    els.title.removeAttribute('title');
                }
            }
            if (els.viewText) {
                if (isView) {
                    els.viewText.textContent = existing.text;
                    els.viewText.style.display = '';
                } else {
                    els.viewText.style.display = 'none';
                }
            }
            if (els.input) {
                els.input.style.display = isView ? 'none' : '';
                els.input.placeholder = uiCfg.noteEditorPlaceholder || '';
            }
            if (els.meta) els.meta.style.display = isView ? 'none' : '';
            if (els.deleteConfirm) els.deleteConfirm.style.display = confirming ? '' : 'none';
            if (els.deleteConfirmText) els.deleteConfirmText.textContent = uiCfg.noteDeleteConfirmText || '';
            if (els.deleteCancelBtn) els.deleteCancelBtn.textContent = uiCfg.noteCancelText || '';
            if (els.deleteConfirmBtn) els.deleteConfirmBtn.textContent = uiCfg.noteDeleteText || '';

            if (els.deleteBtn) {
                els.deleteBtn.textContent = uiCfg.noteDeleteText || '';
                els.deleteBtn.style.display = (existing && !confirming) ? '' : 'none';
            }
            if (els.editBtn) {
                els.editBtn.textContent = uiCfg.noteEditLabel || '';
                els.editBtn.style.display = (isView && !confirming) ? '' : 'none';
            }
            if (els.copyBtn) {
                els.copyBtn.textContent = uiCfg.verseActionCopy || 'Копіювати';
                els.copyBtn.style.display = (isView && !confirming) ? '' : 'none';
            }
            if (els.cancelBtn) {
                els.cancelBtn.textContent = uiCfg.noteCancelText || '';
                els.cancelBtn.style.display = (!isView && !confirming) ? '' : 'none';
            }
            if (els.saveBtn) {
                els.saveBtn.textContent = uiCfg.noteSaveText || '';
                els.saveBtn.style.display = (!isView && !confirming) ? '' : 'none';
            }
            if (els.closeBtn && uiCfg.closeLabel) {
                els.closeBtn.setAttribute('aria-label', uiCfg.closeLabel);
                els.closeBtn.title = uiCfg.closeLabel;
            }
            if (!isView) {
                syncCounter();
                setTimeout(() => {
                    try {
                        if (els.input && active && active.mode === 'edit') {
                            els.input.focus();
                            els.input.setSelectionRange(els.input.value.length, els.input.value.length);
                        }
                    } catch (e) {}
                }, 20);
            }
        }

        function open(info) {
            if (!els.modal || !els.input || !info || !info.key) return;
            const existing = typeof o.getNote === 'function' ? o.getNote(info.key) : null;
            const refStr = info.ref || (existing ? existing.ref : '');
            const normLang = typeof o.normalizeLang === 'function' ? o.normalizeLang : normalizeUiLangCode;
            const defaultLang = typeof o.getCurrentLang === 'function' ? o.getCurrentLang() : 'ukr';
            const langCode = normLang(info.lang || (existing ? existing.lang : defaultLang));
            const mode = (info.mode === 'view' && existing) ? 'view' : 'edit';
            const origin = info.origin || (existing ? (o.defaultViewOrigin || 'list') : 'new');

            active = { key: info.key, ref: refStr, lang: langCode, mode, origin, confirmDelete: false };
            els.input.value = existing ? existing.text : '';
            els.modal.style.display = 'flex';
            document.body.style.overflow = 'hidden';
            syncUI();
        }

        function save() {
            if (!active || !els.input) return;
            const uiCfg = typeof o.getUIConfig === 'function' ? o.getUIConfig() : {};
            const { key, ref, lang, origin } = active;
            const trimmed = (els.input.value || '').trim();
            const hadNote = Boolean(typeof o.getNote === 'function' && o.getNote(key));
            if (!trimmed) {
                if (hadNote) {
                    active.confirmDelete = true;
                    syncUI();
                    return;
                }
                close();
                return;
            }
            if (typeof o.upsertNote === 'function') o.upsertNote(key, ref, lang, trimmed);
            if (typeof o.showNotice === 'function') o.showNotice(uiCfg.noteSavedNotice || 'Нотатку збережено!');
            if (origin !== 'new') {
                active.mode = 'view';
                active.confirmDelete = false;
                syncUI();
            } else {
                close();
            }
        }

        function deleteActive() {
            if (!active) return;
            const uiCfg = typeof o.getUIConfig === 'function' ? o.getUIConfig() : {};
            if (typeof o.deleteNote === 'function') o.deleteNote(active.key);
            if (typeof o.showNotice === 'function') o.showNotice(uiCfg.noteDeletedNotice || 'Нотатку видалено!');
            close();
        }

        if (els.closeBtn) els.closeBtn.onclick = close;
        if (els.modal) {
            els.modal.addEventListener('click', (e) => {
                if (e.target === els.modal) close();
            });
        }
        if (els.title) {
            els.title.addEventListener('click', () => {
                if (!active || !active.ref || active.mode !== 'view') return;
                const targetRef = active.ref;
                const normLang = typeof o.normalizeLang === 'function' ? o.normalizeLang : normalizeUiLangCode;
                const defaultLang = typeof o.getCurrentLang === 'function' ? o.getCurrentLang() : 'ukr';
                const targetLang = normLang(active.lang || defaultLang);
                close();
                if (typeof o.onNavigateRef === 'function') o.onNavigateRef(targetRef, targetLang);
            });
        }
        if (els.editBtn) {
            els.editBtn.addEventListener('click', () => {
                if (!active) return;
                active.confirmDelete = false;
                active.mode = 'edit';
                syncUI();
            });
        }
        if (els.copyBtn) {
            els.copyBtn.addEventListener('click', async () => {
                if (!active) return;
                const existing = typeof o.getNote === 'function' ? o.getNote(active.key) : null;
                if (!existing || !existing.text) return;
                const uiCfg = typeof o.getUIConfig === 'function' ? o.getUIConfig() : {};
                const ok = await copyTextToClipboard(existing.text);
                if (ok && typeof o.showNotice === 'function') o.showNotice(uiCfg.copied);
            });
        }
        if (els.cancelBtn) {
            els.cancelBtn.onclick = () => {
                const existing = active && typeof o.getNote === 'function' ? o.getNote(active.key) : null;
                if (active && active.mode === 'edit' && existing && active.origin !== 'new') {
                    active.confirmDelete = false;
                    active.mode = 'view';
                    syncUI();
                } else {
                    close();
                }
            };
        }
        if (els.input) {
            els.input.addEventListener('input', syncCounter);
            els.input.addEventListener('keydown', (e) => {
                if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
                    e.preventDefault();
                    save();
                }
            });
        }
        if (els.saveBtn) els.saveBtn.addEventListener('click', save);
        if (els.deleteBtn) {
            els.deleteBtn.addEventListener('click', () => {
                const existing = active && typeof o.getNote === 'function' ? o.getNote(active.key) : null;
                if (!active || !existing) return;
                active.confirmDelete = true;
                syncUI();
            });
        }
        if (els.deleteCancelBtn) {
            els.deleteCancelBtn.addEventListener('click', () => {
                if (!active) return;
                active.confirmDelete = false;
                syncUI();
            });
        }
        if (els.deleteConfirmBtn) {
            els.deleteConfirmBtn.addEventListener('click', deleteActive);
        }

        return { isOpen, syncCounter, close, syncUI, open, save, deleteActive };
    }

    function appendHighlightedText(parent, text, words) {
        const cleanWords = Array.from(new Set(
            (Array.isArray(words) ? words : [])
                .filter((w) => typeof w === 'string')
                .map((w) => w.trim())
                .filter((w) => w.length >= 2)
        )).sort((a, b) => b.length - a.length);

        if (cleanWords.length === 0) {
            parent.appendChild(document.createTextNode(text));
            return;
        }

        const pattern = cleanWords.map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|');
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

    function resolveAssistantEntries(items, opts) {
        const o = opts || {};
        const data = o.data || {};
        const lang = o.lang || 'ukr';
        const isAllowedBook = typeof o.isAllowedBook === 'function' ? o.isAllowedBook : null;
        const resolved = [];
        const seenRefs = new Set();

        for (const item of (Array.isArray(items) ? items : [])) {
            if (!item || typeof item !== 'object') continue;
            const bookIndex = Number(item.bookIndex);
            const chapter = Number(item.chapter);
            const verseStart = Number(item.verseStart);
            const rawEnd = item.verseEnd !== undefined && item.verseEnd !== null ? Number(item.verseEnd) : verseStart;

            if (!Number.isInteger(bookIndex) || bookIndex < 0 || bookIndex >= BOOKS.length) continue;
            if (isAllowedBook && !isAllowedBook(bookIndex)) continue;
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

    async function queryAssistantApi(opts) {
        const { query, lang, allowedBooks, signal, uiCfg } = opts || {};
        const cfg = uiCfg || {};
        const response = await fetch('/api/assistant', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ query, lang, allowedBooks }),
            signal
        });
        if (response.status === 401 || response.status === 403 || response.status === 404 || response.status === 405 || response.status === 503) {
            return { ok: false, errorType: 'unavailable', notice: cfg.assistantUnavailableNotice };
        }
        if (response.status === 429) {
            return { ok: false, errorType: 'rateLimit', notice: cfg.assistantRateLimitNotice };
        }
        const payload = await response.json().catch(() => null);
        if (!response.ok || !payload || !Array.isArray(payload.results)) {
            return { ok: false, errorType: 'error', notice: cfg.assistantErrorNotice };
        }
        return { ok: true, results: payload.results };
    }

    function registerServiceWorker() {
        if (!('serviceWorker' in navigator)) return;
        navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' })
            .then((reg) => setTimeout(() => reg.update().catch(() => {}), 1500))
            .catch((err) => console.log(err));
        navigator.serviceWorker.ready
            .then((reg) => {
                if (reg.active && navigator.onLine !== false) {
                    setTimeout(() => {
                        reg.active.postMessage({ action: 'ensureOfflineCache' });
                    }, 2000);
                }
            })
            .catch(() => {});
    }

    const NOTES_KEY = 'bibleNotes';
    const MAX_NOTES = 200;
    const MAX_NOTE_TEXT_LEN = 2000;

    function createNotesStore(opts) {
        const o = opts || {};
        const normLang = typeof o.normalizeLang === 'function' ? o.normalizeLang : normalizeUiLangCode;
        const getCoordsFromRef = o.getCoordsFromRef;
        let list = [];
        let byKey = {};

        function rebuildMap() {
            const map = {};
            for (let i = 0; i < list.length; i++) {
                const item = list[i];
                if (item && item.key) map[item.key] = item;
            }
            byKey = map;
        }

        function compare(a, b) {
            return compareNotesByBibleOrder(a, b, getCoordsFromRef);
        }

        function load() {
            let raw = null;
            try { raw = localStorage.getItem(NOTES_KEY); } catch (e) {}
            list = parseAndSanitizeNotes(raw, {
                maxNotes: MAX_NOTES,
                maxTextLen: MAX_NOTE_TEXT_LEN,
                normalizeLang: normLang,
                getCoordsFromRef
            });
            rebuildMap();
            return { list, byKey };
        }

        function save() {
            try {
                if (!list || list.length === 0) {
                    localStorage.removeItem(NOTES_KEY);
                } else {
                    localStorage.setItem(NOTES_KEY, JSON.stringify(list));
                }
            } catch (e) {}
            if (global.AppStateStore && typeof global.AppStateStore.persistNow === 'function') {
                try { global.AppStateStore.persistNow(); } catch (e) {}
            }
        }

        function remove(key) {
            const prevLen = list.length;
            list = list.filter((item) => item.key !== key);
            if (list.length === prevLen) return false;
            rebuildMap();
            save();
            if (typeof o.onAfterMutate === 'function') o.onAfterMutate('delete', key, list, byKey);
            return true;
        }

        function upsert(key, ref, langCode, rawText) {
            const cleanKey = (typeof key === 'string' ? key.trim() : '').slice(0, 32);
            if (!cleanKey) return false;
            const text = typeof rawText === 'string' ? rawText.trim().slice(0, MAX_NOTE_TEXT_LEN) : '';
            if (!text) return remove(cleanKey);
            const cleanRef = (typeof ref === 'string' ? ref.trim() : '').slice(0, 120);
            if (!cleanRef) return false;
            const fallbackLang = typeof o.getFallbackLang === 'function' ? o.getFallbackLang() : 'ukr';
            const lang = normLang(langCode || fallbackLang);
            const ts = Date.now();
            list = list.filter((item) => item.key !== cleanKey);
            list.unshift({ key: cleanKey, ref: cleanRef, lang, text, ts });
            if (list.length > MAX_NOTES) {
                list = list.slice(0, MAX_NOTES);
            }
            list.sort(compare);
            rebuildMap();
            save();
            if (typeof o.onAfterMutate === 'function') o.onAfterMutate('upsert', cleanKey, list, byKey);
            return true;
        }

        return {
            load,
            save,
            compare,
            upsert,
            remove,
            getList: () => list,
            getMap: () => byKey,
            getNote: (key) => (key ? (byKey[key] || null) : null)
        };
    }

    function syncVerseSelectionUI(els, uiCfg, isActive, count) {
        const e = els || {};
        const cfg = uiCfg || {};
        const safeCount = Number(count) || 0;
        if (e.bar) {
            e.bar.setAttribute('aria-label', cfg.verseSelectionAriaLabel || 'Вибрані вірші');
            e.bar.style.display = isActive ? 'flex' : 'none';
        }
        if (e.countEl) {
            const tpl = cfg.verseSelectionCountLabel || 'Вибрано: {n}';
            e.countEl.textContent = tpl.replace('{n}', String(safeCount));
        }
        if (e.copyLabel) e.copyLabel.textContent = cfg.verseActionCopy || 'Копіювати';
        if (e.shareLabel) e.shareLabel.textContent = cfg.verseActionShare || 'Надіслати';
        if (e.cancelBtn) {
            const cancelText = cfg.verseSelectionCancelTitle || 'Скасувати вибір';
            e.cancelBtn.setAttribute('aria-label', cancelText);
            e.cancelBtn.title = cancelText;
        }
        if (e.copyBtn) e.copyBtn.disabled = safeCount === 0;
        if (e.shareBtn) e.shareBtn.disabled = safeCount === 0;
    }

    function syncSegButtons(container, attrName, activeValue, selector) {
        if (!container) return;
        const sel = selector || '.simple-seg-btn';
        container.querySelectorAll(sel).forEach((btn) => {
            btn.classList.toggle('active', btn.dataset[attrName] === activeValue);
        });
    }

    function attachVerseGestureHandlers(opts) {
        const o = opts || {};
        const container = o.container;
        const verseSelector = o.verseSelector || '.verse-item';
        if (!container) return { cancelPress: () => {} };

        let pressTimer = null;
        let pressVisualTimer = null;
        let activePressEl = null;
        let pressStartX = 0;
        let pressStartY = 0;
        let twoFingerStart = null;
        let mouseDownX = 0;
        let mouseDownY = 0;

        const isBlocked = () => typeof o.isBlocked === 'function' && Boolean(o.isBlocked());
        const isSelMode = () => typeof o.isSelectionMode === 'function' && Boolean(o.isSelectionMode());

        function cancelPress() {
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
        }

        function startPress(e) {
            if (e.type === 'mousedown' && e.button !== 0) return;
            if (isSelMode() || isBlocked()) return;
            const item = e.target && e.target.closest ? e.target.closest(verseSelector) : null;
            if (!item || !container.contains(item)) return;
            cancelPress();
            if (typeof o.onPressStart === 'function') o.onPressStart();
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
                if (navigator.vibrate) {
                    try { navigator.vibrate(40); } catch (err) {}
                }
                activePressEl = null;
                if (typeof o.onOpenAction === 'function') o.onOpenAction(item, 'longpress');
            }, 700);
        }

        container.addEventListener('touchstart', (e) => {
            if (e.touches && e.touches.length === 2) {
                cancelPress();
                const t0 = e.touches[0];
                const t1 = e.touches[1];
                const targetItem = (t0.target && t0.target.closest ? t0.target.closest(verseSelector) : null)
                    || (e.target && e.target.closest ? e.target.closest(verseSelector) : null);
                twoFingerStart = {
                    time: Date.now(),
                    x0: t0.clientX,
                    y0: t0.clientY,
                    x1: t1.clientX,
                    y1: t1.clientY,
                    moved: false,
                    item: (targetItem && container.contains(targetItem)) ? targetItem : null
                };
                return;
            }
            if (e.touches && e.touches.length > 2) {
                twoFingerStart = null;
                cancelPress();
                return;
            }
            twoFingerStart = null;
            if (e.touches && e.touches[0] && typeof o.onSingleTouchStart === 'function') {
                o.onSingleTouchStart(e.touches[0], e);
            }
            startPress(e);
        }, { passive: true });

        container.addEventListener('touchmove', (e) => {
            if (twoFingerStart && e.touches && e.touches.length >= 2) {
                const t0 = e.touches[0];
                const t1 = e.touches[1];
                if (Math.hypot(t0.clientX - twoFingerStart.x0, t0.clientY - twoFingerStart.y0) > 16
                    || Math.hypot(t1.clientX - twoFingerStart.x1, t1.clientY - twoFingerStart.y1) > 16) {
                    twoFingerStart.moved = true;
                }
            }
            if (e.touches && e.touches[0] && typeof o.onSingleTouchMove === 'function') {
                o.onSingleTouchMove(e.touches[0], e);
            }
            if (!activePressEl || !e.touches || !e.touches[0]) return;
            if (Math.abs(e.touches[0].clientX - pressStartX) > 10 || Math.abs(e.touches[0].clientY - pressStartY) > 10) {
                cancelPress();
            }
        }, { passive: true });

        container.addEventListener('touchend', (e) => {
            cancelPress();
            if (twoFingerStart && e.touches && e.touches.length === 0) {
                const gesture = twoFingerStart;
                twoFingerStart = null;
                const elapsed = Date.now() - gesture.time;
                if (!gesture.moved && elapsed <= 450 && gesture.item && !isSelMode() && !isBlocked()) {
                    if (typeof o.onOpenAction === 'function') o.onOpenAction(gesture.item, 'twofinger');
                }
            }
        }, { passive: true });

        container.addEventListener('touchcancel', () => {
            twoFingerStart = null;
            cancelPress();
        }, { passive: true });

        container.addEventListener('mousedown', startPress);
        if (o.trackMouseMove) {
            container.addEventListener('mousemove', (e) => {
                if (!activePressEl) return;
                if (Math.abs(e.clientX - mouseDownX) > 6 || Math.abs(e.clientY - mouseDownY) > 6) {
                    cancelPress();
                }
            });
        }
        container.addEventListener('mouseup', cancelPress);
        container.addEventListener('mouseleave', cancelPress);

        if ('PointerEvent' in global && typeof o.onPointerDown === 'function') {
            container.addEventListener('pointerdown', o.onPointerDown, { passive: true });
        }

        container.addEventListener('contextmenu', (e) => {
            const item = e.target && e.target.closest ? e.target.closest(verseSelector) : null;
            if (!item || !container.contains(item)) return;
            e.preventDefault();
            if (isSelMode() || isBlocked()) return;
            cancelPress();
            if (typeof o.onOpenAction === 'function') o.onOpenAction(item, 'contextmenu');
        });

        return { cancelPress };
    }

    global.BibleShared = {
        BOOKS,
        BOOK_ABBR,
        SHARED_LANG_CONFIG,
        mergeLangConfig,
        normalizeLangCode: normalizeUiLangCode,
        normalizeAscii,
        getTranslatedBookName,
        getCanonicalVerseKey,
        TOOLBAR_MODE_KEY,
        getDefaultToolbarMode,
        getToolbarMode,
        watchDefaultToolbarMode,
        SYNC_UI_TEXT,
        initSyncUIControls,
        getNoteSortCoords,
        compareNotesByBibleOrder,
        parseAndSanitizeNotes,
        NOTES_KEY,
        MAX_NOTES,
        MAX_NOTE_TEXT_LEN,
        createNotesStore,
        VERSE_COLORS_KEY,
        VERSE_COLOR_KEYS,
        BOOKMARKS_KEY,
        MAX_BOOKMARKS,
        copyTextToClipboard,
        shareVerseText,
        loadVerseColorsMap,
        saveVerseColorsMap,
        applyVerseColorClass,
        syncLegacyBookmarkKeys,
        loadBookmarksList,
        saveBookmarksList,
        upsertBookmarkEntry,
        createFlashFader,
        syncVerseActionColorUI,
        syncVerseActionLabels,
        syncVerseSelectionUI,
        syncSegButtons,
        attachVerseGestureHandlers,
        createNoteEditorController,
        appendHighlightedText,
        resolveAssistantEntries,
        queryAssistantApi,
        registerServiceWorker
    };
})(window);
