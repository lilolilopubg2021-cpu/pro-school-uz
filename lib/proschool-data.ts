export type Lang = "uz" | "ru";

export interface CourseData {
  id: string;
  category: "lang" | "stem" | "kids";
  title: Record<Lang, string>;
  tag: Record<Lang, string>;
  audience: Record<Lang, string>;
  topics: Record<Lang, string[]>;
  description: Record<Lang, string>;
}

export const COURSES: CourseData[] = [
  {
    id: "english",
    category: "lang",
    title: { uz: "Ingliz tili", ru: "Английский язык" },
    tag: { uz: "Tillar", ru: "Языки" },
    audience: { uz: "Bolalar va maktab o'quvchilari", ru: "Дети и школьники" },
    topics: {
      uz: ["So'z boyligi va jonli muloqot", "Grammatika qoidalari", "O'yin va kartochkalar bilan mashq"],
      ru: ["Разговорная практика и лексика", "Грамматика", "Интерактивные задания и карточки"],
    },
    description: {
      uz: "Bolalar va maktab o'quvchilari uchun jonli muloqot, so'z boyligi va grammatika mashg'ulotlari.",
      ru: "Разговорная практика, лексика и грамматика для детей и школьников в живом формате.",
    },
  },
  {
    id: "math",
    category: "stem",
    title: { uz: "Matematika", ru: "Математика" },
    tag: { uz: "Aniq fanlar", ru: "Точные науки" },
    audience: { uz: "Maktab o'quvchilari va abituriyentlar", ru: "Школьники и абитуриенты" },
    topics: {
      uz: ["Maktab dasturi asoslari", "Mantiqiy va matnli masalalar", "Imtihon testlariga tayyorlov"],
      ru: ["База школьной программы", "Логические и текстовые задачи", "Подготовка к тестам"],
    },
    description: {
      uz: "Maktab dasturini mustahkamlash, mantiqiy fikrlash va imtihon masalalarini bosqichma-bosqich yechish.",
      ru: "Укрепление школьной программы, логическое мышление и разбор экзаменационных задач.",
    },
  },
  {
    id: "pochemuchka",
    category: "kids",
    title: { uz: "Pochemuchka", ru: "Почемучка" },
    tag: { uz: "Maktabga tayyorlov", ru: "Дошкольная подготовка" },
    audience: { uz: "Maktabgacha yoshdagi bolalar", ru: "Дети дошкольного возраста" },
    topics: {
      uz: ["O'qish va yozish asoslari", "Hisob va mantiqiy o'yinlar", "Nutq va diqqatni rivojlantirish"],
      ru: ["Основы чтения и письма", "Счет и логические игры", "Развитие речи и внимания"],
    },
    description: {
      uz: "Maktabgacha yoshdagi bolalar uchun savod, hisob, nutq va diqqatni rivojlantiruvchi mashg'ulotlar.",
      ru: "Обучение чтению, счету, развитию речи и внимания для детей дошкольного возраста.",
    },
  },
  {
    id: "arabic",
    category: "lang",
    title: { uz: "Arab tili", ru: "Арабский язык" },
    tag: { uz: "Tillar", ru: "Языки" },
    audience: { uz: "Boshlovchilar va o'quvchilar", ru: "Начинающие и школьники" },
    topics: {
      uz: ["Alifbo va harflarni bog'lash", "To'g'ri talaffuz (maxraj)", "O'qish va yozish amaliyoti"],
      ru: ["Алфавит и соединение букв", "Правильное произношение", "Практика чтения и письма"],
    },
    description: {
      uz: "Harflar, to'g'ri talaffuz, o'qish va yozish ko'nikmalarini tizimli o'rgatish.",
      ru: "Алфавит, правильное произношение, навыки чтения и письма с нуля.",
    },
  },
  {
    id: "chemistry",
    category: "stem",
    title: { uz: "Kimyo", ru: "Химия" },
    tag: { uz: "Tabiiy fanlar", ru: "Естественные науки" },
    audience: { uz: "Yuqori sinflar va abituriyentlar", ru: "Старшие классы и абитуриенты" },
    topics: {
      uz: ["Noorganik va organik kimyo", "Reaksiya tenglamalari", "Masala yechish usullari"],
      ru: ["Неорганическая и органическая химия", "Уравнения реакций", "Методы решения задач"],
    },
    description: {
      uz: "Organik va noorganik kimyo mavzularini sodda tushuntirish va reaksiyalar ustida ishlash.",
      ru: "Понятное объяснение органической и неорганической химии и решение задач.",
    },
  },
  {
    id: "biology",
    category: "stem",
    title: { uz: "Biologiya", ru: "Биология" },
    tag: { uz: "Tabiiy fanlar", ru: "Естественные науки" },
    audience: { uz: "Tibbiyot va tabiiy yo'nalishlar", ru: "Медицинское направление" },
    topics: {
      uz: ["Botanika va zoologiya", "Odam anatomiyasi", "Genetika masalalari"],
      ru: ["Ботаника и зоология", "Анатомия человека", "Задачи по генетике"],
    },
    description: {
      uz: "Anatomiya, genetika va botanika mavzularini tizimli o'zlashtirish.",
      ru: "Системная подготовка по анатомии, генетике и ботанике.",
    },
  },
  {
    id: "physics",
    category: "stem",
    title: { uz: "Fizika", ru: "Физика" },
    tag: { uz: "Aniq fanlar", ru: "Точные науки" },
    audience: { uz: "Maktab va texnik yo'nalishlar", ru: "Школьники и поступающие" },
    topics: {
      uz: ["Mexanika va elektr asoslari", "Formulalar bilan ishlash", "Test masalalari tahlili"],
      ru: ["Основы механики и электричества", "Работа с формулами", "Разбор тестовых задач"],
    },
    description: {
      uz: "Qonuniyatlarni hayotiy misollar bilan tushuntirish va test masalalarini yechish.",
      ru: "Разбор физических законов на практических примерах и решение тестов.",
    },
  },
];

export interface QuizQuestion {
  q: string;
  options: string[];
  correct: number;
  explain: string;
}

export const QUIZZES: Record<"english" | "math", Record<Lang, QuizQuestion[]>> = {
  english: {
    uz: [
      {
        q: "She ___ to school every day.",
        options: ["go", "goes", "going"],
        correct: 1,
        explain: "Present Simple da He/She/It bilan fe'lga -es qo'shiladi: she goes.",
      },
      {
        q: "Yesterday we ___ a new book.",
        options: ["read", "reads", "are reading"],
        correct: 0,
        explain: "Yesterday o'tgan zamonni bildiradi, read fe'lining o'tgan shakli ham read.",
      },
      {
        q: "There ___ three apples on the table.",
        options: ["is", "am", "are"],
        correct: 2,
        explain: "Three apples ko'plikda bo'lgani uchun there are ishlatiladi.",
      },
      {
        q: "If it rains tomorrow, we ___ at home.",
        options: ["stay", "will stay", "stayed"],
        correct: 1,
        explain: "Birinchi shart gapda asosiy qism kelasi zamonda (will stay) keladi.",
      },
      {
        q: "I have lived in Tashkent ___ 2020.",
        options: ["since", "for", "from"],
        correct: 0,
        explain: "Aniq boshlanish yili bilan (2020) since ishlatiladi.",
      },
    ],
    ru: [
      {
        q: "She ___ to school every day.",
        options: ["go", "goes", "going"],
        correct: 1,
        explain: "В Present Simple с he/she/it добавляется окончание -es: she goes.",
      },
      {
        q: "Yesterday we ___ a new book.",
        options: ["read", "reads", "are reading"],
        correct: 0,
        explain: "Yesterday указывает на прошедшее время, форма read совпадает.",
      },
      {
        q: "There ___ three apples on the table.",
        options: ["is", "am", "are"],
        correct: 2,
        explain: "С существительным во множественном числе (three apples) используется are.",
      },
      {
        q: "If it rains tomorrow, we ___ at home.",
        options: ["stay", "will stay", "stayed"],
        correct: 1,
        explain: "В условном предложении 1-го типа главная часть ставится в будущем (will stay).",
      },
      {
        q: "I have lived in Tashkent ___ 2020.",
        options: ["since", "for", "from"],
        correct: 0,
        explain: "С точным годом начала действия (2020) используется since.",
      },
    ],
  },
  math: {
    uz: [
      {
        q: "3x + 7 = 22 bo'lsa, x nechaga teng?",
        options: ["4", "5", "6"],
        correct: 1,
        explain: "3x = 22 - 7 = 15, demak x = 15 / 3 = 5.",
      },
      {
        q: "120 sonining 25 foizi nechaga teng?",
        options: ["25", "30", "40"],
        correct: 1,
        explain: "25% bu chorak qism: 120 / 4 = 30.",
      },
      {
        q: "To'g'ri to'rtburchakning tomonlari 6 sm va 9 sm. Yuzi qancha?",
        options: ["30 sm²", "54 sm²", "48 sm²"],
        correct: 1,
        explain: "Yuza tomonlar ko'paytmasiga teng: 6 × 9 = 54 sm².",
      },
      {
        q: "(1/2) + (1/4) yig'indisi nechaga teng?",
        options: ["2/6", "3/4", "1/8"],
        correct: 1,
        explain: "1/2 = 2/4. Shunda 2/4 + 1/4 = 3/4.",
      },
      {
        q: "Poyezd 60 km/soat tezlikda 2.5 soatda necha km yuradi?",
        options: ["120 km", "150 km", "180 km"],
        correct: 1,
        explain: "Masofa = tezlik × vaqt: 60 × 2.5 = 150 km.",
      },
    ],
    ru: [
      {
        q: "Если 3x + 7 = 22, чему равен x?",
        options: ["4", "5", "6"],
        correct: 1,
        explain: "3x = 22 - 7 = 15, значит x = 15 / 3 = 5.",
      },
      {
        q: "Сколько составляет 25% от числа 120?",
        options: ["25", "30", "40"],
        correct: 1,
        explain: "25% — это четверть: 120 / 4 = 30.",
      },
      {
        q: "Стороны прямоугольника 6 см и 9 см. Чему равна площадь?",
        options: ["30 см²", "54 см²", "48 см²"],
        correct: 1,
        explain: "Площадь равна произведению сторон: 6 × 9 = 54 см².",
      },
      {
        q: "Чему равна сумма (1/2) + (1/4)?",
        options: ["2/6", "3/4", "1/8"],
        correct: 1,
        explain: "1/2 = 2/4, поэтому 2/4 + 1/4 = 3/4.",
      },
      {
        q: "Поезд едет со скоростью 60 км/ч. Сколько км он пройдет за 2.5 часа?",
        options: ["120 км", "150 км", "180 км"],
        correct: 1,
        explain: "Расстояние = скорость × время: 60 × 2.5 = 150 км.",
      },
    ],
  },
};

export const UI_COPY = {
  uz: {
    nav: { courses: "Kurslar", test: "Daraja testi", approach: "Yondashuv", contact: "Manzil" },
    ctaEnroll: "Qabulga yozilish",
    ctaCall: "Qo'ng'iroq",
    addressShort: "Dvorets, Qorasuv ko'chasi, 4A, 3-qavat",
    addressNote: "Fix Price do'koni joylashgan bino",
    heroTitleBefore: "Kelajagingizni bugundan",
    heroTitleAfter: "bilan boshlang",
    heroDesc:
      "Ingliz tili, Matematika, Arab tili, Kimyo, Biologiya, Fizika va Pochemuchka kurslariga qabul ochiq. O'zbek va rus tillaridagi guruhlarda natijaga yo'naltirilgan darslar.",
    heroBtnPrimary: "Qabulga yozilish",
    heroBtnSecondary: "Bilim darajasini tekshirish",
    tracksTitle: "Qaysi kurs kerak?",
    tracksHint: "Yo'nalishni tanlang, forma o'sha zahoti moslanadi:",
    coursesLabel: "Yo'nalishlar",
    coursesHeading: "Markazimizdagi 7 ta kurs",
    coursesSub: "Kurs ustiga bosing — kimlar uchunligi va o'tiladigan mavzulari o'ng tomonda chiqadi.",
    cats: { all: "Barchasi", lang: "Tillar", stem: "Fanlar", kids: "Bolalar" },
    selectCourseBtn: "Shu kursga yozilish",
    audienceLabel: "Kimlar uchun:",
    topicsLabel: "Asosiy mashg'ulotlar:",
    testLabel: "Bepul tekshiruv",
    testHeading: "2 daqiqada boshlang'ich darajangizni bilib oling",
    testSub: "Har bir javobdan keyin to'g'ri yoki xato ekani va tushuntirish ko'rsatiladi.",
    testSwitchEng: "Ingliz tili testi",
    testSwitchMath: "Matematika testi",
    testNext: "Keyingi savol",
    testFinish: "Natijani ko'rish",
    testAttach: "Natijani arizaga biriktirish",
    testRetry: "Qayta yechish",
    approachLabel: "Yondashuvimiz",
    approachHeading: "Orzularingiz sari birinchi qadamni Pro School bilan boshlang",
    approachDesc: "Dvorets filialida bolalar zerikmasdan, amaliy topshiriqlar va jonli muloqot orqali o'rganishi uchun sharoit yaratilgan.",
    pillars: [
      { title: "Sifatli ta'lim", desc: "Har bir mavzu o'quvchi tushunishi uchun sodda misollar, kartochkalar va amaliy mashqlar bilan o'tiladi." },
      { title: "Professional o'qituvchilar", desc: "Bolalar va o'smirlar bilan ishlash tajribasiga ega, darsni qiziqarli o'tadigan ustozlar." },
      { title: "Natijaga yo'naltirilgan", desc: "Darslar shunchaki vaqt o'tkazish emas, o'quvchining bilim va baholarida o'sish berishga qaratilgan." },
      { title: "Sizning kelajagingiz uchun", desc: "O'zbek va rus tillarida qulay guruhlar, do'stona muhit va ota-onalar bilan doimiy aloqa." },
    ],
    faqHeading: "Ko'p so'raladigan savollar",
    faqs: [
      { q: "Markaz aynan qayerda joylashgan?", a: "Toshkent shahri, Dvorets hududida: Qorasuv ko'chasi, 4A-uy, 3-qavat (Fix Price do'koni joylashgan bino)." },
      { q: "Pochemuchka kursi kimlar uchun?", a: "Maktabga tayyorlanayotgan bolalar uchun. O'qish, yozish, hisob va mantiq o'yinlar bilan o'rgatiladi." },
      { q: "Darslar qaysi tillarda olib boriladi?", a: "O'zbek va rus tillarida alohida guruhlar mavjud." },
      { q: "Kursga qanday yozilish mumkin?", a: "Pastdagi forma orqali raqam qoldiring yoki (77) 030-60-30 raqamiga qo'ng'iroq qiling." },
    ],
    contactLabel: "Qabul va manzil",
    contactHeading: "Kursga yozilish",
    contactSub: "Ma'lumotlarni qoldiring, arizangiz ko'rib chiqilib siz bilan bog'lanamiz.",
    formTitle: "Qabulga ariza yuborish",
    formCourseLabel: "1. Kursni tanlang",
    formLangLabel: "2. Ta'lim tili",
    langUz: "O'zbek guruhi",
    langRu: "Rus guruhi",
    nameLabel: "O'quvchi yoki ota-ona ismi",
    namePlaceholder: "Ismingizni kiriting",
    phoneLabel: "Telefon raqami",
    noteLabel: "O'quvchi yoshi yoki savol (ixtiyoriy)",
    notePlaceholder: "Masalan: 9 yosh, maktabdan keyin...",
    submitBtn: "Ariza yuborish",
    submittingBtn: "Yuborilmoqda...",
    mapYandex: "Yandex Xaritada ochish",
    mapGoogle: "Google Xaritada ochish",
  },
  ru: {
    nav: { courses: "Курсы", test: "Тест уровня", approach: "Подход", contact: "Адрес" },
    ctaEnroll: "Записаться",
    ctaCall: "Позвонить",
    addressShort: "Дворец, улица Корасув, 4А, 3 этаж",
    addressNote: "Здание магазина Fix Price",
    heroTitleBefore: "Начните будущее сегодня вместе с",
    heroTitleAfter: "",
    heroDesc:
      "Открыт набор на курсы английского, математики, арабского, химии, биологии, физики и почемучки. Занятия на русском и узбекском языках с упором на результат.",
    heroBtnPrimary: "Записаться на курс",
    heroBtnSecondary: "Проверить уровень",
    tracksTitle: "Какой курс вам нужен?",
    tracksHint: "Выберите направление, и форма сразу подстроится:",
    coursesLabel: "Направления",
    coursesHeading: "7 основных курсов центра",
    coursesSub: "Нажмите на курс, чтобы увидеть программу и формат обучения.",
    cats: { all: "Все", lang: "Языки", stem: "Науки", kids: "Детям" },
    selectCourseBtn: "Записаться на этот курс",
    audienceLabel: "Для кого:",
    topicsLabel: "Что изучают:",
    testLabel: "Бесплатная проверка",
    testHeading: "Узнайте свой уровень за 2 минуты",
    testSub: "После каждого ответа вы сразу видите разбор и правильный вариант.",
    testSwitchEng: "Тест по английскому",
    testSwitchMath: "Тест по математике",
    testNext: "Следующий вопрос",
    testFinish: "Показать результат",
    testAttach: "Прикрепить результат к заявке",
    testRetry: "Пройти заново",
    approachLabel: "Наш подход",
    approachHeading: "Первый шаг к целям вместе с Pro School",
    approachDesc: "В филиале на Дворце создана спокойная среда, где дети учатся через практику и живое общение.",
    pillars: [
      { title: "Качественное образование", desc: "Темы объясняются на понятных примерах с карточками и практическими заданиями." },
      { title: "Опытные преподаватели", desc: "Педагоги с опытом работы с детьми и подростками, умеющие увлечь предметом." },
      { title: "Нацеленность на результат", desc: "Занятия направлены на реальный рост знаний и успеваемости ученика." },
      { title: "Для вашего будущего", desc: "Отдельные группы на русском и узбекском языках и постоянная обратная связь родителям." },
    ],
    faqHeading: "Частые вопросы",
    faqs: [
      { q: "Где именно находится центр?", a: "Ташкент, район Дворца: улица Корасув, дом 4А, 3 этаж (здание Fix Price)." },
      { q: "Для кого подходит курс Почемучка?", a: "Для детей, готовящихся к школе. Чтение, письмо, счет и логика проходят в игровом формате." },
      { q: "На каких языках проходят уроки?", a: "Есть отдельные группы на русском и узбекском языках." },
      { q: "Как записаться на занятия?", a: "Оставьте заявку в форме ниже или позвоните по номеру (77) 030-60-30." },
    ],
    contactLabel: "Запись и адрес",
    contactHeading: "Запись на курс",
    contactSub: "Оставьте контакты, администратор свяжется с вами и подберет удобную группу.",
    formTitle: "Оставить заявку",
    formCourseLabel: "1. Выберите курс",
    formLangLabel: "2. Язык обучения",
    langUz: "Узбекская группа",
    langRu: "Русская группа",
    nameLabel: "Имя ученика или родителя",
    namePlaceholder: "Введите имя",
    phoneLabel: "Номер телефона",
    noteLabel: "Возраст ученика или вопрос (необязательно)",
    notePlaceholder: "Например: 9 лет, после школы...",
    submitBtn: "Отправить заявку",
    submittingBtn: "Отправка...",
    mapYandex: "Открыть в Яндекс Картах",
    mapGoogle: "Открыть в Google Картах",
  },
} as const;