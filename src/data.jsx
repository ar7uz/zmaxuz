// =============================================================
// data.jsx — content data for catalog, origins, etc.
// =============================================================

const KEY_CUTS = [
  { code: 'WAG A5',   category: 'wagyu',   categoryLabel: 'Wagyu',    name: 'Wagyu Ribeye A5',  image: 'images/cut-wagyu-ribeye-a.jpg', tier: 'wagyu',   weight: '300–400 г порция', usage: 'Премиум-стейк. Исключительная мраморность. Подаётся медиум-рэр.' },
  { code: 'IMS 2271', category: 'beef',    categoryLabel: 'Говядина', name: 'Рибай',            image: 'images/cut-ribeye-roast.jpg',   tier: 'premium', weight: 'от 3 кг',          usage: 'Классический стейк-хаус. Гриль, медиум-рэр. Мраморность от 3+.' },
  { code: 'IMS 2261', category: 'beef',    categoryLabel: 'Говядина', name: 'Тендерлоин',       image: 'images/cut-tenderloin.jpg',     tier: 'premium', weight: '2–2.5 кг',         usage: 'Премиум-меню. Шато, медальоны, тартар.' },
  { code: 'IMS 2240', category: 'beef',    categoryLabel: 'Говядина', name: 'Стриплойн',        image: 'images/cut-striploin.jpg',      tier: null,      weight: 'от 4 кг',          usage: 'Нью-Йорк стейк. Гриль, плотная текстура, насыщенный вкус.' },
  { code: 'IMS 2294', category: 'beef',    categoryLabel: 'Говядина', name: 'Брискет',          image: 'images/cut-brisket.jpg',        tier: null,      weight: 'от 5 кг',          usage: 'BBQ, копчение, длительное томление. Хит американской кухни.' },
  { code: 'POU 0510', category: 'poultry', categoryLabel: 'Птица',    name: 'Утиная грудка',    image: 'images/cut-duck-breast.jpg',    tier: null,      weight: '350–450 г',        usage: 'С насечками на жире. Confit, обжарка, азиатская кухня.' },
];

const ALL_CUTS = [
  // ===== WAGYU (premium) =====
  { code: 'WAG A5',   category: 'wagyu',   categoryLabel: 'Wagyu',    name: 'Wagyu Ribeye A5',     image: 'images/cut-wagyu-ribeye-a.jpg', tier: 'wagyu',   weight: '300–400 г порция', origin: 'BR · JP', usage: 'Премиум-стейк. Исключительная мраморность 11–12. Подаётся медиум-рэр.' },
  { code: 'WAG A4',   category: 'wagyu',   categoryLabel: 'Wagyu',    name: 'Wagyu Ribeye A4',     image: 'images/cut-wagyu-ribeye-b.jpg', tier: 'wagyu',   weight: '300–400 г порция', origin: 'BR',      usage: 'Премиум-стейк. Богатая мраморность 8–10.' },
  { code: 'WAG STR',  category: 'wagyu',   categoryLabel: 'Wagyu',    name: 'Wagyu Strip Loin',    image: 'images/cut-wagyu-block.jpg',    tier: 'wagyu',   weight: 'от 2 кг блок',     origin: 'BR',      usage: 'Премиум стрип-стейк. Плотная мраморность, насыщенный вкус.' },

  // ===== BEEF =====
  { code: 'IMS 2271', category: 'beef',    categoryLabel: 'Говядина', name: 'Рибай-ростбиф',       image: 'images/cut-ribeye-roast.jpg',   tier: 'premium', weight: 'от 3 кг',          origin: 'BR · UZ', usage: 'Классический стейк-хаус. Гриль, медиум-рэр. Мраморность 3+.' },
  { code: 'IMS 2272', category: 'beef',    categoryLabel: 'Говядина', name: 'Рибай-блок',          image: 'images/cut-ribeye.jpg',         tier: 'premium', weight: 'от 4 кг',          origin: 'BR',      usage: 'Целый блок для нарезки на порционные стейки.' },
  { code: 'IMS 2261', category: 'beef',    categoryLabel: 'Говядина', name: 'Тендерлоин',          image: 'images/cut-tenderloin.jpg',     tier: 'premium', weight: '2–2.5 кг',         origin: 'BR · UZ', usage: 'Премиум-меню. Шато, медальоны, тартар.' },
  { code: 'IMS 2240', category: 'beef',    categoryLabel: 'Говядина', name: 'Стриплойн',           image: 'images/cut-striploin.jpg',      tier: null,      weight: 'от 4 кг',          origin: 'BR',      usage: 'Нью-Йорк стейк. Гриль, плотная текстура.' },
  { code: 'IMS 2294', category: 'beef',    categoryLabel: 'Говядина', name: 'Брискет',             image: 'images/cut-brisket.jpg',        tier: null,      weight: 'от 5 кг',          origin: 'IN · BR', usage: 'BBQ, копчение, длительное томление.' },
  { code: 'IMS 2220', category: 'beef',    categoryLabel: 'Говядина', name: 'Шорт-рибс',           image: 'images/cut-short-ribs.jpg',     tier: null,      weight: '1.5–2 кг',         origin: 'IN · BR', usage: 'Длительное томление, BBQ low-and-slow.' },
  { code: 'IMS 2380', category: 'beef',    categoryLabel: 'Говядина', name: 'Чак-ролл',            image: 'images/cut-chuck.jpg',          tier: null,      weight: 'от 3 кг',          origin: 'UZ · IN', usage: 'Тушение, гуляш, премиум-бургеры.' },
  { code: 'IMS 2310', category: 'beef',    categoryLabel: 'Говядина', name: 'Денвер-стейк',        image: 'images/cut-denver.jpg',         tier: null,      weight: '500 г – 1 кг',     origin: 'BR',      usage: 'Альтернативный стейк. Гриль, насыщенный вкус.' },
  { code: 'IMS 2470', category: 'beef',    categoryLabel: 'Говядина', name: 'Пиканья',             image: 'images/cut-picanha.jpg',        tier: 'premium', weight: '1–1.5 кг',         origin: 'BR',      usage: 'Бразильский фаворит. Churrasco, гриль с жировой шапкой.' },
  { code: 'IMS 2347', category: 'beef',    categoryLabel: 'Говядина', name: 'Flat Iron',           image: 'images/cut-flat-iron.jpg',      tier: null,      weight: '600 г – 1 кг',     origin: 'BR',      usage: 'Второй по нежности стейк. Гриль.' },
  { code: 'IMS 2450', category: 'beef',    categoryLabel: 'Говядина', name: 'Топ-сирлойн',         image: 'images/cut-top-sirloin.jpg',    tier: null,      weight: 'от 3 кг',          origin: 'BR',      usage: 'Универсальный отруб. Стейки, жаркое, азиатская кухня.' },
  { code: 'IMS 2480', category: 'beef',    categoryLabel: 'Говядина', name: 'Round',               image: 'images/cut-round.jpg',          tier: null,      weight: 'от 4 кг',          origin: 'IN · UZ', usage: 'Постный отруб. Ростбиф, бастурма, длительная выдержка.' },
  { code: 'IMS 2520', category: 'beef',    categoryLabel: 'Говядина', name: 'Оссобуко',            image: 'images/cut-ossobuco.jpg',       tier: null,      weight: '400–600 г порция', origin: 'UZ',      usage: 'Поперечный срез голяшки с мозговой костью. Итальянская классика.' },
  { code: 'IMS 2510', category: 'beef',    categoryLabel: 'Говядина', name: 'Шанк (рулька)',       image: 'images/cut-shank.jpg',          tier: null,      weight: '1.2–1.8 кг',       origin: 'UZ',      usage: 'Бульон, томление, узбекская кухня.' },

  // ===== POULTRY =====
  { code: 'POU 0510', category: 'poultry', categoryLabel: 'Птица',    name: 'Утиная грудка',       image: 'images/cut-duck-breast.jpg',    tier: null,      weight: '350–450 г',        origin: 'UZ · FR', usage: 'С насечками на жире. Confit, обжарка, азиатская кухня.' },
  { code: 'POU 0100', category: 'poultry', categoryLabel: 'Птица',    name: 'Цыплёнок целиком',    image: 'images/cut-chicken-whole.jpg',  tier: null,      weight: '1.3–1.6 кг',       origin: 'UZ',      usage: 'French-style trussed. Запекание, гриль на вертеле.' },
  { code: 'POU 0210', category: 'poultry', categoryLabel: 'Птица',    name: 'Куриное филе',        image: 'images/cut-chicken-breast.jpg', tier: null,      weight: '200–250 г',        origin: 'UZ',      usage: 'Универсальное применение. Без кожи, очищенное.' },
  { code: 'POU 0230', category: 'poultry', categoryLabel: 'Птица',    name: 'Куриное бедро',       image: 'images/cut-chicken-thigh.jpg',  tier: null,      weight: '150–200 г',        origin: 'UZ',      usage: 'Без кости. Гриль, тушение, фритюр, шашлык.' },

  // ===== OFFAL =====
  { code: 'OFF 6110', category: 'offal',   categoryLabel: 'Субпродукты', name: 'Говяжий язык',     image: 'images/cut-tongue.jpg',         tier: null,      weight: '1.2–1.8 кг',       origin: 'UZ · IN', usage: 'Деликатес. Варка, копчение, премиум-нарезка.' },
];

const ORIGINS = [
  { code: 'UZ', country: 'Узбекистан', tone: 'origin-uz', title: 'Местная говядина и баранина',
    description: 'Свежее охлаждённое мясо с проверенных ферм Ферганской и Сурхандарьинской долин. Доставка в течение 24 часов от убоя.',
    bullets: ['Охлаждение 0…+4°C', 'Доставка 24 часа', 'Халяльный убой по местным стандартам'] },
  { code: 'IN', country: 'Индия',       tone: 'origin-in', title: 'Буйвол с заводов Allana',
    description: 'Замороженное буйволиное мясо премиум-класса. Сертификация JAKIM, ESMA, MUI. Объёмы для переработки и кейтеринга.',
    bullets: ['Сертификация JAKIM · ESMA · MUI', 'Заморозка −20°C', 'От 1 тонны и выше'] },
  { code: 'BR', country: 'Бразилия',    tone: 'origin-br', title: 'Premium beef · JBS / Marfrig',
    description: 'Мраморная говядина зернового откорма. Заводы с halal-сертификацией. Стандарт для стейк-хаусов и премиум-ресторанов.',
    bullets: ['Зерновой откорм 100+ дней', 'Halal-линии JBS · Marfrig', 'Мраморность 2+ / 3+ / Wagyu'] },
];

const PARTNERS = [
  { name: 'ALLANA',  country: 'INDIA' },
  { name: 'JBS',     country: 'BRAZIL' },
  { name: 'MARFRIG', country: 'BRAZIL' },
  { name: 'MINERVA', country: 'BRAZIL' },
];

const FAQS = [
  { q: 'Какой минимальный объём заказа?',
    a: 'Для ресторанов — от 5 кг по одному коду отруба. Для отелей и кейтеринга — от 50 кг. Для переработки — от 1 тонны. Можем согласовать индивидуально для тестовой партии.' },
  { q: 'Как оплачивается поставка?',
    a: 'Безналичный расчёт по договору. Постоянным клиентам — отсрочка платежа до 14 дней. Первая поставка — по предоплате 50%, остаток после приёмки.' },
  { q: 'Что делать если партия не подошла?',
    a: 'Замена в течение 24 часов или возврат денег. Брак фиксируется фото-протоколом при приёмке. У нас репутационная политика: если есть сомнения — меняем без споров.' },
  { q: 'Доставляете ли в регионы?',
    a: 'Да, по всему Узбекистану в рефрижераторах. Самарканд, Бухара, Наманган — еженедельные рейсы. Остальные регионы — под заказ.' },
  { q: 'Какие документы предоставляете?',
    a: 'На каждую партию: халяль-сертификат, ветеринарное свидетельство, документы происхождения, температурный лог холодовой цепи, накладная с весом и кодами отрубов.' },
  { q: 'Можно ли заказать тестовую партию?',
    a: 'Да. Для новых клиентов — образцы 1–2 кг бесплатно после согласования спецификации. Хотим, чтобы вы убедились в качестве до подписания контракта.' },
];

const PROCESS_STEPS = [
  { n: '01', title: 'Заявка',        desc: 'Связываетесь через форму или Telegram. Описываете объём и формат.' },
  { n: '02', title: 'Спецификация',  desc: 'Согласовываем коды отрубов, частоту, упаковку, документы.' },
  { n: '03', title: 'Договор',       desc: 'Подписываем контракт с фиксированной сеткой цен на месяц.' },
  { n: '04', title: 'Поставка',      desc: 'Первая партия с тестовыми образцами. Холодовая цепь, документы.' },
  { n: '05', title: 'Регулярность',  desc: 'Стабильный график. Менеджер 24/7, Telegram-канал партии.' },
];

const CLIENT_TYPES = [
  { iconName: 'Utensils',  title: 'Рестораны',   minVolume: 'от 5 кг',    desc: 'От стейк-хаусов до семейных. Регулярные графики, индивидуальные спецификации, оперативная подмена при браке.', examples: 'Steak-house · Fine dining · Casual' },
  { iconName: 'Building2', title: 'Отели',       minVolume: 'от 50 кг',   desc: 'Завтраки, банкеты, конференции. Стабильное качество в больших объёмах, документация для аудитов сети.',           examples: 'Hilton-уровень · Бутик · Resort' },
  { iconName: 'Sparkles',  title: 'Кейтеринг',   minVolume: 'от 100 кг',  desc: 'Свадьбы, корпоративы, выездные мероприятия. Гибкая логистика под точную дату и время доставки.',                examples: 'Свадьбы · Корпоративы · ВИП' },
  { iconName: 'Factory',   title: 'Переработка', minVolume: 'от 1 тонны', desc: 'Колбасные цеха, готовая еда, ритейл-производство. Регулярные тонные поставки с фиксированной сеткой цен.',       examples: 'Колбасы · Готовая еда · Полуфабрикаты' },
];

const PARTNERSHIP_INCLUDES = [
  'Персональный менеджер 24/7',
  'Фиксированная сетка цен на месяц',
  'Регулярный график поставок',
  'Замена партии при браке за 24 часа',
  'Резервирование объёмов под событие',
  'Образцы для тестирования бесплатно',
  'Адаптация спецификаций под меню',
  'Полный пакет документов на каждую партию',
  'Telegram-канал с фото и весом партии',
  'Закрытые ценовые предложения',
  'Приоритет на дефицитные позиции',
  'Бесплатная доставка по Ташкенту от 50 кг',
];

Object.assign(window, { KEY_CUTS, ALL_CUTS, ORIGINS, PARTNERS, FAQS, PROCESS_STEPS, CLIENT_TYPES, PARTNERSHIP_INCLUDES });
