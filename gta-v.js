// PC Enhanced container and checksums documented by rkzofficial/gta5-save-converter.
const GTA_V_HEADER_SIZE = 0x108;
const GTA_V_PC_ENHANCED_KEY = '46ed8d3f9435e4ec122cb2e2af97c57e4c5a8c3092c7844e11c686ff41df410f';
const GTA_V_INTEGER_STATS = 0x83125968;
const GTA_V_PACKED_STATS = 0xb8db3f29;
const GTA_V_SCRIPT_DATA = 0xb08f5ce3;
// spaceshipparts.c uses packed codes 755–804. SP_PSTAT_BOOL0 starts at
// code 705, also the first code used by letterscraps.c.
const GTA_V_SPACESHIP_BIT_START = 755 - 705;
const GTA_V_COLLECTION_SIZE = 50;
const GTA_V_COLLECTION_MASK = (1n << BigInt(GTA_V_COLLECTION_SIZE)) - 1n;
// Stat names used by the game's completion and collection scripts.
const GTA_V_CATEGORIES = [
  ['missions', 'num_missions', 69],
  ['strangers', 'num_rndpeople', 20],
  ['hobbies', 'num_minigames', 42],
  ['events', 'num_rndevents', 14],
  ['misc', 'num_misc', 16],
];

// Director menu labels and flag order from director_mode.c
// (func_167, func_451, func_453, func_456, func_458, func_887).
// Null slots are reserved actors that the menu does not list.
const GTA_V_DIRECTOR_ACTORS = [
  ['director-story', [
    'Майкл Де Санта', 'Франклин Клинтон', 'Тревор Филипс', 'Аманда Де Санта',
    'Беверли Фелтон', 'Брэд Снайдер', 'Крис Формаж', 'Дэйв Нортон', 'Девин Уэстон',
    'Доктор Фридлендер', 'Фабьен Ларуш', 'Флойд Хеберт', 'Джимми Де Санта', 'Ламар Дэвис',
    'Лазло Джонс', null, 'Мод Экклз', 'Миссис Торнхилл', 'Рон Яковски',
    'Патрисия Мадрасо', 'Симон Етарян', 'Соломон Ричардс', 'Стив Хейнс', 'Стретч',
    'Таниша Джексон', 'Тао Чэн', 'Трейси Де Санта', 'Уэйд Хеберт',
  ]],
  ['director-heist', [
    'Шеф', 'Кристиан Фелц', 'Дэрил Джонс', 'Эдди То', 'Густаво Мота', 'Хью Уэлш',
    'Карим Денц', 'Карл Аболаджи', 'Норм Ричардс', 'Патрик «Пэки» Макрири',
    'Пейдж Харрис', 'Рики Люкенс', 'Талиана Мартинес',
  ]],
  ['director-special', [
    'Энди Мун', 'Бейгор', 'Билл Биндер', 'Клинтон', 'Грифф', 'Джейн', 'Джером', 'Джесси',
    'Мани', null, 'Памела Дрейк', 'Импотентная Ярость', 'Вайнвудский зомби',
  ]],
  ['director-animals', [
    'Кабан', 'Кошка', 'Корова', 'Койот', 'Олень', 'Хаски', 'Пума', 'Свинья',
    'Пудель', 'Мопс', 'Кролик', 'Ретривер', 'Ротвейлер', 'Овчарка', 'Вест-хайленд-уайт-терьер',
    'Ястреб', 'Баклан', 'Ворона', 'Курица', 'Голубь', 'Чайка', 'Снежный человек',
  ]],
];

// Checklist indices and text labels from standard_global_reg.c (func_682).
// Each entry is a checklist slot. Some slots cover alternate heist routes.
const GTA_V_STORY_MISSIONS = [
  [38, 'M_PRO1', 'Пролог'],
  [0, 'M_ARM1', 'Франклин и Ламар'],
  [1, 'M_ARM2', 'Реквизиция'],
  [2, 'M_ARM3', 'Затруднения'],
  [12, 'M_FAM1', 'Отец и сын'],
  [28, 'M_FRA0', 'Чоп'],
  [14, 'M_FAM3', 'Семейная консультация'],
  [32, 'M_LS1', 'Добавить в друзья'],
  [31, 'M_LM1', 'Стретч на свободе'],
  [13, 'M_FAM2', 'Папенькина дочка'],
  [53, 'M_JH1', 'Разведка ювелирного'],
  [54, 'SC_JWL_P_CHOICE', 'Подготовка к ограблению ювелирного'],
  [55, 'M_JH2A', 'Ограбление ювелирного'],
  [43, 'M_TRV1', 'Мистер Филипс'],
  [7, 'M_CHN1', 'Тревор Филипс Индастриз'],
  [44, 'M_TRV2', 'Нервный Рон'],
  [8, 'M_CHN2', 'Ледяной лабиринт'],
  [45, 'M_TRV3', 'Воссоединение друзей'],
  [15, 'M_FAM4', 'Стыд или слава'],
  [18, 'M_FIB1', 'Смертник'],
  [60, 'M_DH1', 'Разведка в порту'],
  [144, 'ASS1', 'Убийство: отель'],
  [16, 'M_FAM5', 'Кто-то сказал «йога»?'],
  [19, 'M_FIB2', 'Трое — это компания'],
  [29, 'M_FRA1', 'Сафари на районе'],
  [20, 'M_FIB3', 'Всё по инструкции'],
  [59, 'DHP1', 'Мини-подлодка'],
  [61, 'M_DH2A', 'Ограбление «Мерриуэзер»'],
  [25, 'M_FB4P5', 'Спецовки'],
  [21, 'M_FB4P1', 'Мусоровоз'],
  [24, 'M_FB4P4', 'Маски'],
  [22, 'M_FB4P2', 'Эвакуатор'],
  [23, 'M_FB4P3', 'Машина для отхода (Блиц-игра)'],
  [26, 'M_FIB4', 'Блиц-игра'],
  [3, 'M_CAR1', 'Война с законом…'],
  [40, 'M_SOL1', 'Мистер Ричардс'],
  [4, 'M_CAR2', 'Чёрный вертолёт'],
  [39, 'M_MAR1', 'Свободное падение'],
  [5, 'M_CAR3', 'Глубокое внедрение'],
  [9, 'M_EXL1', 'Турбулентность'],
  [57, 'M_RH1', 'План дела в Палето'],
  [10, 'M_EXL2', 'Хищник'],
  [56, 'M_RHP1', 'Военное оборудование'],
  [58, 'M_RH2', 'Ограбление в Палето'],
  [11, 'M_EXL3', 'Под откос'],
  [27, 'M_FIB5', 'Афера'],
  [46, 'M_TRV4', 'Тишина и покой'],
  [51, 'M_FH1', 'Разведка большого дела'],
  [34, 'M_MIC1', 'Зарыть топор войны'],
  [6, 'M_CAR4', 'Угонщик'],
  [35, 'M_MIC2', 'Свежее мясо'],
  [41, 'M_SOL2', 'Баллада о Рокко'],
  [47, 'M_AH1', 'Уборка в Бюро'],
  [17, 'M_FAM6', 'Воссоединение семьи'],
  [48, 'M_AH2', 'Планы архитектора'],
  [42, 'M_SOL3', 'Неприятности с законом'],
  [49, 'M_AH3a', 'Налёт на Бюро'],
  [36, 'M_MIC3', 'Развязка'],
  [30, 'M_FRA2', 'Ламар в беде'],
  [37, 'M_MIC4', '«Катастрофа»'],
  [50, 'FHPB', 'Планирование «Огромного куша»'],
  [62, 'SC_FINP1_CHOICE', 'Подготовка к «Огромному кушу»: этап 1'],
  [63, 'SC_FINP2_CHOICE', 'Подготовка к «Огромному кушу»: этап 2'],
  [52, 'M_FH2a', 'Огромный куш'],
  [65, 'SC_FIN_K_CHOICE', 'Финал (один из вариантов)'],
  [145, 'ASS2', 'Убийство: 4 цели'],
  [146, 'ASS3', 'Убийство: панель'],
  [147, 'ASS4', 'Убийство: автобус'],
  [148, 'ASS5', 'Убийство: стройка'],
];

// Indices and labels from standard_global_reg.c (func_682), with Russian
// descriptions based on the game text. Even categories below are optional.
const GTA_V_STRANGERS = [
  [208, 'SC_RC_TON1', 'Тоня · Эвакуация 1'],
  [209, 'SC_RC_TON2', 'Тоня · Эвакуация 2'],
  [210, 'SC_RC_TON3', 'Тоня · Эвакуация 3'],
  [211, 'SC_RC_TON4', 'Тоня · Эвакуация 4'],
  [212, 'SC_RC_TON5', 'Тоня · Эвакуация 5'],
  [106, 'SC_RC_HAO1', 'Хао · Первая уличная гонка'],
  [102, 'SC_RC_PA1', 'Беверли · Папарацци 1'],
  [103, 'SC_RC_PA2', 'Беверли · Съёмка знаменитости'],
  [104, 'SC_RC_PA3', 'Беверли · Партнёрство'],
  [105, 'SC_RC_PA4', 'Беверли · Проверка реальностью'],
  [71, 'SC_RC_BA3', 'Барри · Забрать запасы'],
  [72, 'SC_RC_BA4', 'Барри · Забастовка'],
  [66, 'SC_RC_OME1', 'Омега · Знакомство'],
  [67, 'SC_RC_OME2', 'Омега · Вернуть части корабля'],
  [68, 'SC_RC_DRE1', 'Питер Дрейфус · Звёздочка в Вайнвуде'],
  [81, 'SC_RC_EXT1', 'Дом · Оценка риска'],
  [82, 'SC_RC_EXT2', 'Дом · Риск ликвидности'],
  [83, 'SC_RC_EXT3', 'Дом · Целевой риск'],
  [84, 'SC_RC_EXT4', 'Дом · Неконтролируемый риск'],
  [87, 'SC_RC_FAN3', 'Мэри-Энн · Забег с Франклином'],
];

const GTA_V_HOBBIES = [
  ...Array.from({ length: 6 }, (_, i) => [112 + i, 'SC_MG_OFF' + (i + 1), 'Гонки по бездорожью · Заезд ' + (i + 1)]),
  [132, 'SC_MG_SNCA', 'Гонки на воде · Северо-восточное побережье'],
  [133, 'SC_MG_SSC', 'Гонки на воде · Южное побережье'],
  [134, 'SC_MG_SCAA', 'Гонки на воде · Каньон Ратон'],
  [135, 'SC_MG_SCAB', 'Гонки на воде · Лос-Сантос'],
  [136, 'SC_MG_SRCC', 'Уличные гонки · Сити-Сёркит'],
  [137, 'SC_MG_SRAP', 'Уличные гонки · Аэропорт'],
  [138, 'SC_MG_SRFW', 'Уличные гонки · Автострада'],
  [139, 'SC_MG_SRVC', 'Уличные гонки · Каналы Веспуччи'],
  [140, 'SC_MG_SRLS', 'Уличные гонки · Южный Лос-Сантос'],
  [141, 'SC_MG_TRI1', 'Триатлон · Аламо-Си'],
  [142, 'SC_MG_TRI2', 'Триатлон · Веспуччи'],
  [143, 'SC_MG_TRI3', 'Триатлон · Койот-Кросс-Кантри'],
  ...[
    'Взлёт', 'Посадка на полосу', 'Перевёрнутый полёт', 'Полёт на ноже',
    'Мёртвая петля', 'Полёт на малой высоте', 'Точная посадка', 'Полоса препятствий',
    'Курс пилотирования вертолёта', 'Заезд на вертолёте', 'Прыжок с парашютом', 'Приземление с парашютом',
  ].map((name, i) => [181 + i, 'SC_MGPS' + (i + 1), 'Лётная школа · ' + name]),
  [119, 'SC_MG_SHHAN', 'Тир · Пистолеты'],
  [120, 'SC_MG_SHSUB', 'Тир · Пистолеты-пулемёты'],
  [121, 'SC_MG_SHRIF', 'Тир · Штурмовые винтовки'],
  [122, 'SC_MG_SHLMG', 'Тир · Пулемёты'],
  [123, 'SC_MG_SHHVY', 'Тир · Тяжёлое оружие'],
  [124, 'SC_MG_SHSHO', 'Тир · Дробовики'],
  [128, 'SC_MG_BJUM', 'Парашют · Все прыжки с высот'],
  [129, 'SC_MG_SKYD', 'Парашют · Все прыжки с вертолёта'],
  [126, 'SC_MG_TENN', 'Теннис'],
  [127, 'SC_MG_GOLF', 'Гольф'],
  [130, 'SC_MG_DART', 'Дартс'],
  [131, 'SC_MG_STRP', 'Клуб Vanilla Unicorn · Индивидуальное посещение'],
];

// Event types and variants are linked to checklist slots by re_duel.c
// (func_14 and the script-name hash switch). Some variants share a label.
const GTA_V_EVENT_GROUPS = [
  ['Брошенная машина', [213, 'RE8A'], [214, 'RE8B']],
  ['Столкновение банд', [215, 'RE66']],
  ['Запугивание бандой', [216, 'RE28']],
  ['Служба внутренней безопасности', [217, 'RE32A']],
  ['Засада', [218, 'RE35']],
  ['Папарацци', [219, 'RE25']],
  ['Попутчик-заключённый', [221, 'RE44A'], [222, 'RE44B']],
  ['Арест', [224, 'RE1A'], [225, 'RE1B']],
  ['Ограбление у банкомата', [226, 'RE2A']],
  ['Кража велосипеда', [227, 'RE3A'], [228, 'RE3B'], [255, 'RE4A']],
  ['Гражданский пограничный патруль', [229, 'RE15A'], [230, 'RE15B'], [231, 'RE15C']],
  ['Спасение из могилы', [242, 'RE6']],
  ['Автобусная экскурсия', [243, 'RE7']],
  ['Угон автомобиля', [244, 'RE11A'], [245, 'RE11B']],
  ['Погоня за вором', [246, 'RE12A'], [247, 'RE12B'], [248, 'RE13A'], [249, 'RE13B']],
  ['Авария на стройке', [250, 'RE14A']],
  ['Побег из тюремного фургона', [251, 'RE16']],
  ['Спасение после аварии', [252, 'RE18']],
  ['Перестрелка у альтруистов', [253, 'RE20']],
  ['Сорванная сделка', [254, 'RE21']],
  ['Семейная ссора', [256, 'RE22']],
  ['Нетрезвый водитель', [257, 'RE24A'], [258, 'RE24B']],
  ['Водитель для побега', [259, 'RE29']],
  ['Автостопщик', [260, 'RE31A'], [261, 'RE31B'], [262, 'RE31C'], [264, 'RE31E']],
  ['Похищение', [265, 'RE62']],
  ['Уличное ограбление', [267, 'RE37A'], [268, 'RE37B'], [269, 'RE37C']],
  ['Инкассаторский фургон', [271, 'RE49A'], [272, 'RE49B'], [273, 'RE49D'], [274, 'RE49E'], [275, 'RE49F'], [276, 'RE49G'], [277, 'RE49H'], [278, 'RE49I'], [279, 'RE49J'], [280, 'RE49K']],
  ['Ограбление магазина', [281, 'RE51A'], [282, 'RE51B']],
  ['Мальчишник', [283, 'RE52']],
  ['Симон Етарян', [285, 'RE9']],
  ['Дуэль', [318, 'RE67']],
  ['Гидросамолёт', [319, 'RE68']],
  ['Обезьяна-мозаика', [320, 'RE69']],
];

const GTA_V_MISC = [
  [286, 'SC_CO_UFOP1', 'Собрать все части космического корабля', 'spaceship', 50],
  [287, 'SC_CO_DLS1', 'Собрать все обрывки письма', 'letters', 50],
  [288, 'SC_MSC_CIN', 'Посетить кинотеатр'],
  [289, 'SC_MSC_STJ', 'Выполнить 25 трюковых прыжков', 'stunt-jumps', 25],
  [290, 'SC_MSC_BRG', 'Пролететь под 25 мостами', 'bridges', 25],
  [291, 'SC_MSC_KFT', 'Выполнить 8 полётов на ноже', 'knife-flights', 8],
  [292, 'SC_MSC_PPY', 'Купить пять объектов недвижимости'],
  [293, 'SC_MSC_VEH', 'Купить транспорт через интернет'],
  [294, 'SC_MSC_CHP', 'Погулять и поиграть с Чопом'],
  [295, 'SC_MSC_BOO', 'Сходить на свидание по звонку'],
  [296, 'SC_MSC_HKR', 'Воспользоваться услугами ночной бабочки'],
  [297, 'SC_MSC_HLD', 'Ограбить магазин'],
  [312, 'SC_FR_BAR', 'Сходить с другом в бар'],
  [313, 'SC_FR_CIN', 'Сходить с другом в кино'],
  [314, 'SC_FR_DAR', 'Сыграть с другом в дартс'],
  [316, 'SC_FR_STR', 'Сходить с другом в клуб Vanilla Unicorn'],
];

const GTA_V_OPTIONAL_STRANGERS = [
  [69, 'SC_RC_BA1', 'Барри · Майкл'],
  [70, 'SC_RC_BA2', 'Барри · Тревор'],
  ...[
    'Поиск истины', 'Принятие истины', 'Осознание истины', 'В погоне за истиной',
    'Ношение истины', 'Доставка истины', 'Испытание истины', 'Отказ от истины',
  ].map((name, i) => [73 + i, 'SC_RC_EPS' + (i + 1), 'Эпсилон · ' + name]),
  [85, 'SC_RC_FAN1', 'Мэри-Энн · Забег с Майклом'],
  [86, 'SC_RC_FAN2', 'Мэри-Энн · Забег с Тревором'],
  [178, 'SC_RC_HUN1', 'Клетус · Урок стрельбы'],
  [179, 'SC_RC_HUN2', 'Клетус · Урок охоты'],
  [88, 'SC_RC_JOS1', 'Джош · Дополнительная комиссия'],
  [89, 'SC_RC_JOS2', 'Джош · Закрытие сделки'],
  [90, 'SC_RC_JOS3', 'Джош · Недвижимость'],
  [91, 'SC_RC_JOS4', 'Джош · Нарушение договора'],
  [92, 'SC_RC_MIN1', 'Джо и Джозеф · Гражданский пограничный патруль'],
  [93, 'SC_RC_MIN2', 'Джо и Джозеф · Американское гостеприимство'],
  [94, 'SC_RC_MIN3', 'Джо и Джозеф · Последнее задание'],
  [95, 'SC_RC_NI1', 'Найджел и миссис Торнхилл · Знакомство'],
  [96, 'SC_RC_NI1A', 'Найджел · Сувенир Уилли'],
  [97, 'SC_RC_NI1B', 'Найджел · Сувенир Тайлера'],
  [98, 'SC_RC_NI1C', 'Найджел · Сувенир Керри'],
  [99, 'SC_RC_NI1D', 'Найджел · Сувенир Марка'],
  [100, 'SC_RC_NI2', 'Найджел · Эл Ди Наполи'],
  [101, 'SC_RC_NI3', 'Найджел · Финальное задание'],
  [107, 'SC_RC_MAU1', 'Мод · Знакомство'],
  [108, 'SC_RC_SAS1', 'Сасквоч · Последний'],
  [109, 'SC_RC_ABI1', 'Эбигейл · Смерть в море'],
  [110, 'SC_RC_MRS1', 'Миссис Филипс · Знакомство'],
  [111, 'SC_RC_MRS2', 'Миссис Филипс · Фургон Deludamol'],
];

const GTA_V_ODD_JOBS = [
  [149, 'SC_OJBB3', 'Мод · Ральф Островски'],
  [150, 'SC_OJBB5', 'Мод · Ларри Таппер'],
  [151, 'SC_OJBB6', 'Мод · Гленн Сковилл'],
  [152, 'SC_OJBB7', 'Мод · Кёртис Уивер'],
  ...Array.from({ length: 5 }, (_, i) => [153 + i, 'OJDA' + (i + 1), 'Перевозка грузов по воздуху · Задание ' + (i + 1)]),
  ...Array.from({ length: 5 }, (_, i) => [158 + i, 'OJDG' + (i + 1), 'Перевозка грузов по земле · Задание ' + (i + 1)]),
  [180, 'OJHU', 'Охота'],
  ...[194, 196, 197, 198, 195].map((index, i) => [index, 'SC_RC_RAM' + (i + 1), 'Тревор · Буйство ' + (i + 1)]),
];

const GTA_V_OPTIONAL_MISC = [
  [298, 'SC_MSC_DIV', 'Найти предметы под водой'],
  [299, 'SC_MSC_SON', 'Собрать находки с помощью сонара'],
  [300, 'SC_MSC_YOG', 'Заняться йогой'],
  [301, 'SC_MSC_CAB', 'Прокатиться по канатной дороге'],
  [302, 'SC_MSC_WSH', 'Воспользоваться автомойкой'],
  [303, 'SC_MSC_FRG', 'Посетить парк аттракционов'],
  [304, 'SC_MSC_CLT', 'Купить одежду'],
  [305, 'SC_MSC_MOD', 'Модифицировать транспорт'],
  [306, 'SC_MSC_BRB', 'Посетить парикмахерскую'],
  [307, 'SC_MSC_TAT', 'Сделать татуировку'],
  [308, 'SC_MSC_GUN', 'Купить оружие'],
  [309, 'SC_MSC_WTV', 'Посмотреть телевизор'],
  [310, 'SC_MSC_STK', 'Купить акции'],
  [315, 'SC_FR_GOL', 'Сыграть с другом в гольф'],
  [317, 'SC_FR_TEN', 'Сыграть с другом в теннис'],
];

const GTA_V_CHECKLIST_GROUPS = [
  ['missions', [1], GTA_V_STORY_MISSIONS],
  ['strangers', [7], GTA_V_STRANGERS],
  ['hobbies', [3], GTA_V_HOBBIES],
  ['events', [9], GTA_V_EVENT_GROUPS.flatMap(([name, ...variants]) =>
    variants.map(([index, label], i) => [index, label, variants.length === 1 ? name : name + ' · ' + (i + 1)]))],
  ['misc', [11, 13], GTA_V_MISC],
  ['optional-strangers', [8], GTA_V_OPTIONAL_STRANGERS],
  ['odd-jobs', [6], GTA_V_ODD_JOBS],
  ['optional-misc', [12, 14], GTA_V_OPTIONAL_MISC],
];

function gtaVChecksum(bytes, seed) {
  let hash = seed;
  for (const byte of bytes) {
    hash = (hash + (byte >= 128 ? byte - 256 : byte)) | 0;
    hash = (hash + (hash << 10)) | 0;
    hash ^= hash >>> 6;
  }
  hash = (hash + (hash << 3)) | 0;
  hash ^= hash >>> 11;
  return (hash + (hash << 15)) >>> 0;
}

function findGtaVSection(body, payloadEnd, sectionId) {
  // The PSIN length points to PMAP. Its directory contains 16-byte entries.
  const mapOffset = body.getUint32(4);
  if (mapOffset < 16 || mapOffset + 16 > payloadEnd || body.getUint32(mapOffset) !== 0x504d4150) {
    return null;
  }
  const mapSize = body.getUint32(mapOffset + 4);
  const entriesEnd = mapOffset + mapSize;
  if (mapSize < 16 || mapSize % 16 !== 0 || entriesEnd > payloadEnd) return null;

  for (let entry = mapOffset + 16; entry < entriesEnd; entry += 16) {
    if (body.getUint32(entry) !== sectionId) continue;
    const offset = body.getUint32(entry + 4);
    const length = body.getUint32(entry + 12);
    if (offset < 16 || offset + length > mapOffset) return null;
    return new DataView(body.buffer, body.byteOffset + offset, length);
  }
  return null;
}

function readGtaVProgress(body, payloadEnd) {
  const stats = new Map();
  const section = findGtaVSection(body, payloadEnd, GTA_V_INTEGER_STATS);
  if (section && section.byteLength % 8 === 0) {
    let previous = -1;
    for (let offset = 0; offset < section.byteLength; offset += 8) {
      const hash = section.getUint32(offset);
      if (hash <= previous) {
        stats.clear();
        break;
      }
      stats.set(hash, section.getUint32(offset + 4));
      previous = hash;
    }
  }

  const encoder = new TextEncoder();
  const readStat = name => stats.get(gtaVChecksum(encoder.encode(name), 0));
  const counts = GTA_V_CATEGORIES.map(([id, name, expected]) => {
    const total = readStat(name + '_available');
    const value = readStat(name + '_completed');
    return { id, total: expected, completed: total === expected && value <= total ? value : null };
  });

  // USJS_COMPLETED is the unique stunt-jump counter in the GTA V stat list.
  for (const [id, stat, total] of [
    ['spaceship', 'num_hidden_packages_1', 50],
    ['letters', 'num_hidden_packages_0', 50],
    ['stunt-jumps', 'usjs_completed', 50],
    // Flight counters are set by standard_global_reg.c after loading a save.
    ['bridges', 'sp_under_the_bridge_count', 50],
    ['knife-flights', 'sp_knife_flights_count', 15],
  ]) {
    const value = readStat(stat);
    counts.push({ id, total, completed: value <= total ? value : null });
  }
  return counts;
}

function* findGtaVChecklistBases(section) {
  if (!section) return;
  // The persisted checklist has 321 records. Script fields occupy eight bytes
  // each. The text label starts the record, followed by completion and category
  // at fields 5 and 6. Locate the array by its first two labels.
  const recordSize = 96;
  const labelSize = 16;
  const decoder = new TextDecoder();
  const labelAt = offset => decoder.decode(new Uint8Array(section.buffer, section.byteOffset + offset, labelSize))
    .split('\0', 1)[0].toUpperCase();
  for (let base = 0; base + 321 * recordSize <= section.byteLength; base += 8) {
    if (section.getUint32(base) !== 0x4d5f4152 || labelAt(base) !== 'M_ARM1' ||
        labelAt(base + recordSize) !== 'M_ARM2') continue;
    yield { base, recordSize, labelAt };
  }
}

function readGtaVChecklists(section, checklistBases, counts) {
  for (const { base, recordSize, labelAt } of checklistBases) {
    // Independently validate each list so an unrecognized group can fall back
    // to its summary counter. The event counter is capped (see
    // completionpercentage_controller.c where num_rndevents_completed is set).
    const checklists = {};
    for (const [id, categories, catalog] of GTA_V_CHECKLIST_GROUPS) {
      const items = [];
      for (const [index, label, name, progressId, target] of catalog) {
        const offset = base + index * recordSize;
        const flag = section.getUint32(offset + 40);
        const category = section.getUint32(offset + 48);
        if (!categories.includes(category) || flag > 1 || labelAt(offset) !== label.toUpperCase()) break;

        const progress = counts.find(count => count.id === progressId)?.completed;
        items.push({ name, completed: flag === 1, progress, target });
      }
      if (items.length !== catalog.length) continue;
      const summary = counts.find(count => count.id === id);
      const completed = items.filter(item => item.completed).length;
      if (summary && id !== 'events' && items.length !== summary.total) continue;
      if (summary && summary.completed !== null &&
          (id === 'events' ? Math.min(completed, summary.total) : completed) !== summary.completed) continue;
      checklists[id] = { items, completed };
    }
    if (Object.keys(checklists).length) return { ...checklists, ...readGtaVDirectorActors(section, base) };
  }
  return {};
}

function readGtaVDirectorActors(section, checklistBase) {
  // standard_global_reg.c registers DIRECTOR_SAVED_STRUCT at field 26434.
  // Field 10194 is the checklist array header, with its first record at 10195.
  // The four unlock masks are 32-bit values in eight-byte script slots.
  const base = checklistBase + (26434 - 10195) * 8;
  // The structure contains a 100-slot bookmark array after its first six fields.
  if (base + 49 > section.byteLength || section.getUint8(base + 48) !== 100) return {};
  const groups = {};
  for (const [index, [id, names]] of GTA_V_DIRECTOR_ACTORS.entries()) {
    const offset = base + index * 8;
    const mask = section.getUint32(offset);
    if (section.getUint32(offset + 4) !== 0 || mask >>> names.length !== 0) continue;

    const items = names.flatMap((name, bit) => name
      ? [{ name, completed: (mask & (1 << bit)) !== 0 }]
      : []);
    groups[id] = { items, completed: items.filter(item => item.completed).length };
  }
  return groups;
}

function readGtaVMapFlags(body, payloadEnd, counts, script, checklistBases) {
  const section = findGtaVSection(body, payloadEnd, GTA_V_PACKED_STATS);
  const flags = new Map();
  // PMAP section header followed by hash/u64 records, in big-endian order.
  if (section && section.byteLength >= 12 && (section.byteLength - 12) % 12 === 0) {
    for (let offset = 12; offset < section.byteLength; offset += 12) {
      const hash = section.getUint32(offset);
      if (flags.has(hash)) {
        flags.clear();
        break;
      }
      flags.set(hash, section.getBigUint64(offset + 4));
    }
  }

  const encoder = new TextEncoder();
  const read = name => flags.get(gtaVChecksum(encoder.encode(name), 0));
  const jumps = read('usjs_completed_mask');
  const completed = id => counts.find(count => count.id === id)?.completed;
  const letters = read('sp_pstat_bool0');
  // letterscraps.c uses packed codes 705–754, the first 50 bits of word 0.
  const letterMask = typeof letters === 'bigint' ? letters & GTA_V_COLLECTION_MASK : null;

  // Preserve the original words for custom markers built using pairs of saves.
  const storyFlags = Array.from({ length: 9 }, (_, index) => read('sp_pstat_bool' + index));
  return {
    spaceship: completed('spaceship') != null && storyFlags.every(word => word !== undefined) ? storyFlags : null,
    'stunt-jumps': validGtaVCollectionMask(jumps, completed('stunt-jumps')) ? [jumps] : null,
    letters: validGtaVCollectionMask(letterMask, completed('letters')) ? [letterMask] : null,
    bridges: readGtaVBridgeFlags(script, checklistBases, completed('bridges')),
  };
}

function readGtaVBridgeFlags(section, checklistBases, count) {
  // standard_global_reg.c registers BRIDGES_FLOWN_UNDER_FLAGS[_2/_3]
  // at fields 10049 + 96..98, three 32-bit values in eight-byte script slots.
  // flyunderbridges.c mixes bridge and knife-flight IDs in those words.
  // IDs 2, 8 and 37 are unused; IDs 65 and 66 share bridge 29.
  const otherIds = new Set([2, 8, 33, 34, 35, 36, 37, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60, 65, 66]);
  for (const { base } of checklistBases) {
    const offset = base + (10049 + 96 - 10195) * 8;
    if (offset < 0 || offset + 24 > section.byteLength ||
        [4, 12, 20].some(padding => section.getUint32(offset + padding) !== 0)) continue;
    const mixed = BigInt(section.getUint32(offset)) | (BigInt(section.getUint32(offset + 8)) << 32n) |
      (BigInt(section.getUint32(offset + 16)) << 64n);
    if (mixed >> 70n) continue;

    let mask = 0n;
    let index = 0n;
    for (let id = 0; id < 70; id++) {
      if (otherIds.has(id)) continue;
      mask |= ((mixed >> BigInt(id)) & 1n) << index++;
    }
    if (validGtaVCollectionMask(mask, count)) return [mask];
  }
  return null;
}

function validGtaVCollectionMask(mask, count) {
  return typeof mask === 'bigint' && (mask & ~GTA_V_COLLECTION_MASK) === 0n &&
    mask.toString(2).replaceAll('0', '').length === count;
}

function getGtaVSpaceshipMask(words, count) {
  if (!words || typeof words[0] !== 'bigint' || typeof words[1] !== 'bigint') return null;
  const mask = ((words[0] | (words[1] << 64n)) >> BigInt(GTA_V_SPACESHIP_BIT_START)) &
    GTA_V_COLLECTION_MASK;
  return validGtaVCollectionMask(mask, count) ? mask : null;
}

async function decryptGtaVPayload(encrypted) {
  const keyBytes = Uint8Array.from(GTA_V_PC_ENHANCED_KEY.match(/../g), hex => parseInt(hex, 16));
  const key = await crypto.subtle.importKey('raw', keyBytes, 'AES-CBC', false, ['encrypt', 'decrypt']);
  const blockSize = 16;

  // Web Crypto has no ECB operation. Append a CBC padding block, decrypt the
  // buffer once, then undo CBC's XOR with the preceding ciphertext block.
  const lastBlock = encrypted.slice(-blockSize);
  const paddingBlock = await crypto.subtle.encrypt({ name: 'AES-CBC', iv: lastBlock }, key, new Uint8Array());
  const padded = new Uint8Array(encrypted.length + blockSize);
  padded.set(encrypted);
  padded.set(new Uint8Array(paddingBlock), encrypted.length);
  const data = new Uint8Array(await crypto.subtle.decrypt({
    name: 'AES-CBC', iv: new Uint8Array(blockSize),
  }, key, padded));
  for (let index = blockSize; index < data.length; index++) {
    data[index] ^= encrypted[index - blockSize];
  }
  return data;
}

async function readGtaVSave(buffer) {
  const bytes = new Uint8Array(buffer);
  const header = new DataView(buffer);
  const payloadSize = bytes.length - GTA_V_HEADER_SIZE;
  if (payloadSize < 32 || payloadSize % 16 !== 0 || header.getUint32(0) !== 1) {
    throw new Error('Выбери файл сохранения сюжетного режима GTA V Enhanced для ПК.');
  }

  const titleBytes = bytes.subarray(4, 0x104);
  if (header.getUint32(0x104) !== gtaVChecksum(titleBytes, 0x009DBEE6)) {
    throw new Error('Контрольная сумма заголовка не совпала. Попробуй основной файл или его копию .bak.');
  }

  if (!globalThis.crypto?.subtle) {
    throw new Error('Браузер не предоставляет доступ к расшифровке. Открой страницу в современном браузере.');
  }
  const data = await decryptGtaVPayload(bytes.subarray(GTA_V_HEADER_SIZE));
  const decoder = new TextDecoder();
  if (decoder.decode(data.subarray(0, 4)) !== 'PSIN') {
    throw new Error('Этот формат пока не поддерживается. Подходит GTA V Enhanced для ПК.');
  }

  // Decode with a single-byte encoding so string positions match byte offsets.
  const checksumOffset = new TextDecoder('windows-1252').decode(data).lastIndexOf('CHKS');
  const end = checksumOffset + 20;
  const body = new DataView(data.buffer);
  if (checksumOffset < 0 || end > data.length || body.getUint32(checksumOffset + 4) !== 20 ||
      body.getUint32(checksumOffset + 8) !== end) {
    throw new Error('Не удалось найти контрольную сумму данных сохранения.');
  }
  const expected = body.getUint32(checksumOffset + 12);
  data.fill(0, checksumOffset + 8, checksumOffset + 16);
  if (gtaVChecksum(data.subarray(0, end), 0x3FAC7125) !== expected) {
    throw new Error('Контрольная сумма данных не совпала. Попробуй резервную копию .bak.');
  }

  const title = new TextDecoder('utf-16le').decode(titleBytes).split('\0')[0];
  const match = /^(.*?)\s*\((\d{1,3}(?:[.,]\d+)?)\s*%\)(?:\s*-\s*(.+))?$/.exec(title);
  const percentage = match ? Number(match[2].replace(',', '.')) : NaN;
  const counts = readGtaVProgress(body, checksumOffset);
  const script = findGtaVSection(body, checksumOffset, GTA_V_SCRIPT_DATA);
  const checklistBases = [...findGtaVChecklistBases(script)];
  const checklists = readGtaVChecklists(script, checklistBases, counts);
  return {
    title: match ? match[1].trim() : title,
    percentage: percentage >= 0 && percentage <= 100 ? percentage : null,
    savedAt: match?.[3] ?? '',
    counts,
    storyMissions: checklists.missions?.items ?? null,
    checklists,
    mapFlags: readGtaVMapFlags(body, checksumOffset, counts, script, checklistBases),
  };
}
