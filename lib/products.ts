export type Bi = { ru: string; en: string };
export type Shade = { n: Bi; h: string };

export type Product = {
  slug: string;
  cat: "lips" | "eyes" | "face" | "brows" | "tools";
  name: Bi;
  tagline: Bi;
  desc: Bi;
  apply: Bi;
  ing: Bi[];
  shades: Shade[];
  shadeLabelKey?: "shades" | "tones";
  price: number;
  oldPrice?: number;
  badges: ("bestseller" | "new" | "limited")[];
  volume: Bi;
  image: string;
  popularity: number;
};

export const products: Product[] = [
  {
    slug: "velvet-rouge",
    cat: "lips",
    name: { ru: "Помада Velvet Rouge", en: "Velvet Rouge Lipstick" },
    tagline: {
      ru: "Матовая, как бархат. Стойкая, как обещание.",
      en: "Matte like velvet. Lasting like a promise.",
    },
    desc: {
      ru: "Культовая помада бренда: растительная основа с маслом камелии даёт плотный матовый цвет в один штрих, не сушит губы и остаётся на месте после кофе, обеда и поцелуев. Формула проходила 14 тестов, прежде чем решилась на выход.",
      en: "The cult lipstick of the brand: a plant-based base with camellia oil delivers full matte color in one stroke, never dries the lips and stays put through coffee, lunch and kisses. The formula passed 14 tests before it was allowed out.",
    },
    apply: {
      ru: "Наносите от центра губ к контуру; для графичной границы сначала пройдитесь контурным карандашом в тон.",
      en: "Apply from the center of the lips outward; for a graphic edge, first line the contour with a matching lip pencil.",
    },
    ing: [
      { ru: "Масло камелии — питание и мягкость", en: "Camellia oil — nourishment and softness" },
      { ru: "Микронизированные пигменты Calimaya — цвет без пятен", en: "Micronized Calimaya pigments — streak-free color" },
      { ru: "Шелковый протеин — скольжение и комфорт", en: "Silk protein — glide and comfort" },
    ],
    shades: [
      { n: { ru: "Гранат", en: "Pomegranate" }, h: "#8d2f3c" },
      { n: { ru: "Терракота", en: "Terracotta" }, h: "#b05a3a" },
      { n: { ru: "Карамель-нюд", en: "Caramel Nude" }, h: "#a06a54" },
      { n: { ru: "Чёрная роза", en: "Black Rose" }, h: "#5a2233" },
    ],
    price: 5900,
    badges: ["bestseller"],
    volume: { ru: "3,5 г", en: "0.12 oz" },
    image: "/images/prod-lipstick.jpg",
    popularity: 98,
  },
  {
    slug: "golden-hour",
    cat: "eyes",
    name: { ru: "Палетка Golden Hour", en: "Golden Hour Palette" },
    tagline: {
      ru: "Двенадцать оттенков часа, когда всё получается.",
      en: "Twelve shades for the hour when everything works.",
    },
    desc: {
      ru: "Палетка тёплых нейтральных: шампань, бронза, медь и дымчатый графит. Пудровая прессовка с высоким содержанием пигмента — тени не осыпаются и смешиваются между собой, как будто так и было задумано.",
      en: "A palette of warm neutrals: champagne, bronze, copper and smoky graphite. A high-pigment pressed powder — shadows don't fallout and blend together as if it were planned.",
    },
    apply: {
      ru: "Светлые оттенки — под бровь и во внутренний уголок, средние — на подвижное веко, тёмные — вдоль линии ресниц и во внешний угол.",
      en: "Light shades under the brow and in the inner corner, mid tones on the lid, darks along the lash line and outer corner.",
    },
    ing: [
      { ru: "Пигменты Calimaya с сухой шелковистостью", en: "Calimaya pigments with a dry silkiness" },
      { ru: "Экстракт жемчуга — мягкое сияние", en: "Pearl extract — a soft glow" },
      { ru: "Силика-пудра — стойкость без заломов", en: "Silica powder — crease-proof wear" },
    ],
    shades: [
      { n: { ru: "Шампань", en: "Champagne" }, h: "#d8b98a" },
      { n: { ru: "Бронза", en: "Bronze" }, h: "#9a6a3a" },
      { n: { ru: "Медь", en: "Copper" }, h: "#b46a3f" },
      { n: { ru: "Графит", en: "Graphite" }, h: "#4a4348" },
    ],
    price: 8400,
    badges: ["bestseller"],
    volume: { ru: "12 × 1,2 г", en: "12 × 0.04 oz" },
    image: "/images/prod-palette.jpg",
    popularity: 95,
  },
  {
    slug: "silk-aura",
    cat: "face",
    name: { ru: "Тональный крем Silk Aura", en: "Silk Aura Foundation" },
    tagline: {
      ru: "Эффект живой кожи, а не маски.",
      en: "The effect of living skin, not a mask.",
    },
    desc: {
      ru: "Лёгкая сывороточная текстура с гиалуроновой кислотой выравнивает тон и оставляет естественное сияние. 22 тона — от фарфора до глубокого эспрессо, каждый протестирован на реальной коже, а не на кисточке лаборанта.",
      en: "A light serum texture with hyaluronic acid evens out tone and leaves a natural glow. 22 tones from porcelain to deep espresso, each tested on real skin rather than a lab brush.",
    },
    apply: {
      ru: "Две капли на центр лица, растушуйте спонжем или кистями Atelier. Слой строится — начинайте с малого.",
      en: "Two drops on the center of the face, blend with a sponge or Atelier brushes. Buildable — start small.",
    },
    ing: [
      { ru: "Гиалуроновая кислота — увлажнение в течение дня", en: "Hyaluronic acid — all-day hydration" },
      { ru: "Ниацинамид — выравнивание тона", en: "Niacinamide — tone correction" },
      { ru: "SPF 15 — базовая защита", en: "SPF 15 — everyday protection" },
    ],
    shades: [
      { n: { ru: "Фарфор", en: "Porcelain" }, h: "#f0d8c2" },
      { n: { ru: "Слоновая кость", en: "Ivory" }, h: "#e6c8a8" },
      { n: { ru: "Песочный", en: "Sand" }, h: "#d4a97e" },
      { n: { ru: "Карамель", en: "Caramel" }, h: "#b07d4f" },
      { n: { ru: "Каштан", en: "Chestnut" }, h: "#8a5a34" },
      { n: { ru: "Эспрессо", en: "Espresso" }, h: "#5e3a22" },
    ],
    shadeLabelKey: "tones",
    price: 6800,
    badges: ["bestseller"],
    volume: { ru: "30 мл", en: "1.0 fl oz" },
    image: "/images/prod-foundation.jpg",
    popularity: 93,
  },
  {
    slug: "grand-volume",
    cat: "eyes",
    name: { ru: "Тушь Grand Volume", en: "Grand Volume Mascara" },
    tagline: {
      ru: "Взгляд на три этажа вверх.",
      en: "A look three floors up.",
    },
    desc: {
      ru: "Формула воскового геля с пигментом глубокого чёрного обволакивает каждую ресницу, щеточка-фасоль разделяет и подкручивает. Держится 16 часов, снимается тёплой водой — без «вырванных» ресниц.",
      en: "A wax-gel formula in deep black coats every lash, the bean-shaped brush separates and lifts. Wears for 16 hours, removes with warm water — no lash casualties.",
    },
    apply: {
      ru: "Прокрашивайте ресницы зигзагом от корней; для объёма нанесите второй слой, пока первый ещё влажный.",
      en: "Brush lashes in a zigzag from the roots; for extra volume apply a second coat while the first is still damp.",
    },
    ing: [
      { ru: "Провитамин B5 — уход за ресницами", en: "Pro-vitamin B5 — lash care" },
      { ru: "Пчелиный воск растительного аналога — гибкая фиксация", en: "Plant-derived candelilla wax — flexible hold" },
      { ru: "Чёрный пигмент высокой концентрации", en: "High-concentration black pigment" },
    ],
    shades: [{ n: { ru: "Глубокий чёрный", en: "Deep Black" }, h: "#181418" }],
    price: 4200,
    badges: [],
    volume: { ru: "10 мл", en: "0.34 fl oz" },
    image: "/images/prod-mascara.jpg",
    popularity: 88,
  },
  {
    slug: "first-light",
    cat: "face",
    name: { ru: "Румяна First Light", en: "First Light Blush" },
    tagline: {
      ru: "Румянец, будто вы только что с холодной улицы.",
      en: "A flush as if you just came in from the cold.",
    },
    desc: {
      ru: "Кремово-пудровые румяна с эффектом второго слоя кожи. Ложатся прозрачной вуалью, растушёвываются пальцем и не превращаются в «две точки» через час после нанесения.",
      en: "Cream-powder blush with a second-skin effect. Goes on as a translucent veil, blends with a fingertip and never turns into 'two dots' an hour later.",
    },
    apply: {
      ru: "Один штрих на яблочки щёк, растушуйте вверх к вискам — так, как красует нам холодный воздух.",
      en: "One stroke on the apples of the cheeks, blend upward toward the temples — the way cold air paints us.",
    },
    ing: [
      { ru: "Масло ши — комфорт сухой кожи", en: "Shea butter — comfort for dry skin" },
      { ru: "Жемчужный пигмент — сияние изнутри", en: "Pearl pigment — glow from within" },
      { ru: "Витамин E — антиоксидантная поддержка", en: "Vitamin E — antioxidant support" },
    ],
    shades: [
      { n: { ru: "Персик", en: "Peach" }, h: "#e2947c" },
      { n: { ru: "Холодная роза", en: "Cool Rose" }, h: "#cf7a86" },
      { n: { ru: "Абрикос", en: "Apricot" }, h: "#d98e5f" },
    ],
    price: 4800,
    badges: [],
    volume: { ru: "6 г", en: "0.21 oz" },
    image: "/images/prod-blush.jpg",
    popularity: 84,
  },
  {
    slug: "molten-gold",
    cat: "face",
    name: { ru: "Хайлайтер Molten Gold", en: "Molten Gold Highlighter" },
    tagline: {
      ru: "Сияние расплавленного золота — без блёсток.",
      en: "Molten gold glow — zero glitter.",
    },
    desc: {
      ru: "Лимитированный хайлайтер коллекции Gold Atelier: жидкая прессовка с отражающими частицами трёх калибров даёт эффект «кожи после отпуска», а не диско-шара.",
      en: "A limited highlighter from the Gold Atelier collection: a liquid-pressed formula with three calibrated reflective particles gives a 'skin after vacation' effect, not a disco ball.",
    },
    apply: {
      ru: "Наносите веером на скулы, дугу брови и спинку носа. С влажным спонжем — деликатнее, пальцами — ярче.",
      en: "Sweep over cheekbones, brow bone and the bridge of the nose. With a damp sponge — subtler; with fingers — bolder.",
    },
    ing: [
      { ru: "Отражающие частицы трёх калибров", en: "Reflective particles in three calibers" },
      { ru: "Сквалан — уход и скольжение", en: "Squalane — care and glide" },
      { ru: "Минеральный жемчуг", en: "Mineral pearl" },
    ],
    shades: [
      { n: { ru: "Золото", en: "Gold" }, h: "#d9b877" },
      { n: { ru: "Шампань", en: "Champagne" }, h: "#e8d5ae" },
      { n: { ru: "Бронза", en: "Bronze" }, h: "#b07c42" },
    ],
    price: 5600,
    badges: ["new", "limited"],
    volume: { ru: "8 г", en: "0.28 oz" },
    image: "/images/prod-highlighter.jpg",
    popularity: 90,
  },
  {
    slug: "ink-line",
    cat: "eyes",
    name: { ru: "Подводка Ink Line", en: "Ink Line Eyeliner" },
    tagline: {
      ru: "Стрелка одним движением. Без дрожи.",
      en: "One-stroke wing. No trembling.",
    },
    desc: {
      ru: "Фетровый аппликатор 0,7 мм с идеальной упругостью: подводка прощает неточность и рисует линию от тонкой до драматичной. Глубокий чёрный с микро-мерцанием не трескается на веках.",
      en: "A 0.7 mm felt applicator with the perfect spring: it forgives imprecision and draws anything from thin to dramatic. Deep black with micro-shimmer never cracks on the lids.",
    },
    apply: {
      ru: "Ведите линию от внутреннего уголка к внешнему в один проход; приподняв уголок глаза, рисуйте хвост вверх к брови.",
      en: "Draw from the inner to the outer corner in one pass; lifting the corner, flick the tail up toward the brow.",
    },
    ing: [
      { ru: "Пигмент карбон-блэк", en: "Carbon black pigment" },
      { ru: "Полимерная плёнка — 12 часов без трещин", en: "Polymer film — 12 hours without cracking" },
      { ru: "Экстракт зелёного чая — успокаивает веки", en: "Green tea extract — soothes the lids" },
    ],
    shades: [{ n: { ru: "Чёрный бриллиант", en: "Diamond Black" }, h: "#141216" }],
    price: 3400,
    badges: [],
    volume: { ru: "1,1 мл", en: "0.04 fl oz" },
    image: "/images/prod-liner.jpg",
    popularity: 80,
  },
  {
    slug: "crystal-veil",
    cat: "lips",
    name: { ru: "Блеск Crystal Veil", en: "Crystal Veil Lip Gloss" },
    tagline: {
      ru: "Стеклянное покрытие без липкости.",
      en: "A glass finish with zero stickiness.",
    },
    desc: {
      ru: "Густой блеск с эффектом «мокрого стекла»: отражает свет объёмно, увлажняет губы маслом жожоба и не собирается в контуре. Идеально поверх Velvet Rouge или сам по себе.",
      en: "A rich gloss with a 'wet glass' effect: reflects light three-dimensionally, moisturizes with jojoba oil and never gathers in the lip line. Perfect over Velvet Rouge or solo.",
    },
    apply: {
      ru: "Наносите аппликатором от центра губ; поверх помады — похлопывающими движениями, чтобы не сместить цвет.",
      en: "Apply with the applicator from the center of the lips; over lipstick, pat gently so the color doesn't shift.",
    },
    ing: [
      { ru: "Масло жожоба — увлажнение", en: "Jojoba oil — hydration" },
      { ru: "Витамин E — защита", en: "Vitamin E — protection" },
      { ru: "Мультирефлекторные частицы", en: "Multi-reflective particles" },
    ],
    shades: [
      { n: { ru: "Прозрачный", en: "Crystal Clear" }, h: "#f6e3d3" },
      { n: { ru: "Розовый лёд", en: "Rose Ice" }, h: "#e8b7b4" },
      { n: { ru: "Золотой нектар", en: "Golden Nectar" }, h: "#dda767" },
    ],
    price: 3900,
    badges: [],
    volume: { ru: "5,5 мл", en: "0.19 fl oz" },
    image: "/images/prod-gloss.jpg",
    popularity: 78,
  },
  {
    slug: "halo-powder",
    cat: "face",
    name: { ru: "Пудра Halo", en: "Halo Setting Powder" },
    tagline: {
      ru: "Невидимая вуаль, которая держит всё на месте.",
      en: "An invisible veil that keeps everything in place.",
    },
    desc: {
      ru: "Невесомая рассыпчатая пудра матирует Т-зону и фиксирует макияж, не давая эффекта «муки на лице». В комплекте — бархатный мешочек и мини-кисть.",
      en: "A weightless loose powder that mattifies the T-zone and sets makeup without the 'flour face' effect. Comes with a velvet pouch and a mini brush.",
    },
    apply: {
      ru: "Наберите пудру на кисть, стряхните излишек и пройдитесь по Т-зоне и скулам лёгкими движениями сверху вниз.",
      en: "Pick up powder with a brush, tap off the excess and sweep over the T-zone and cheekbones from top to bottom.",
    },
    ing: [
      { ru: "Микронизированная рисовая пудра", en: "Micronized rice powder" },
      { ru: "Силика — контроль блеска", en: "Silica — shine control" },
      { ru: "Экстракт лотоса — успокаивает", en: "Lotus extract — soothing" },
    ],
    shades: [{ n: { ru: "Универсальный", en: "Universal" }, h: "#e9d6bd" }],
    price: 5200,
    badges: [],
    volume: { ru: "9 г", en: "0.32 oz" },
    image: "/images/prod-powder.jpg",
    popularity: 76,
  },
  {
    slug: "brow-architect",
    cat: "brows",
    name: { ru: "Карандаш Brow Architect", en: "Brow Architect Pencil" },
    tagline: {
      ru: "Брови как у архитектора: расчёт плюс характер.",
      en: "Brows like an architect's: precision plus character.",
    },
    desc: {
      ru: "Гипоаллергенный карандаш с ретрактором и щёточкой: рисует волоски толщиной 0,5 мм, а щёточка превращает рисунок в естественную растушёвку.",
      en: "A hypoallergenic pencil with a retractable tip and spoolie: draws 0.5 mm hairs, and the spoolie turns drawing into a natural blur.",
    },
    apply: {
      ru: "Прорисуйте нижний контур, затем заполните пробелы короткими штрихами; расчешите щёточкой вверх и наружу.",
      en: "Outline the lower edge, then fill gaps with short strokes; brush upward and outward with the spoolie.",
    },
    ing: [
      { ru: "Пантенол — уход за волосками", en: "Panthenol — hair care" },
      { ru: "Восковая основа с матовой финишем", en: "Wax base with a matte finish" },
      { ru: "Пигменты стойкости 10 часов", en: "10-hour wear pigments" },
    ],
    shades: [
      { n: { ru: "Светлый тауп", en: "Light Taupe" }, h: "#9a8a76" },
      { n: { ru: "Тёплый каштан", en: "Warm Chestnut" }, h: "#7a5a3c" },
      { n: { ru: "Графит", en: "Graphite" }, h: "#4c4844" },
    ],
    price: 3200,
    badges: [],
    volume: { ru: "0,9 г", en: "0.03 oz" },
    image: "/images/prod-brow.jpg",
    popularity: 72,
  },
  {
    slug: "atelier-12",
    cat: "tools",
    name: { ru: "Набор кистей Atelier 12", en: "Atelier 12 Brush Set" },
    tagline: {
      ru: "Двенадцать кистей, с которыми макияж рисует сам себя.",
      en: "Twelve brushes with which makeup paints itself.",
    },
    desc: {
      ru: "Полный набор из 12 кистей: синтетика нового поколения для тона и кремовых текстур, натуральный козий ворс для пудровых. Ручки — чёрный лак с золотым цокголем, чехол из велюра в комплекте.",
      en: "A full set of 12 brushes: next-generation synthetics for base and cream textures, natural goat hair for powders. Black lacquer handles with gold ferrules, velour case included.",
    },
    apply: {
      ru: "Мойте кисти раз в неделю тёплой водой и мягким очистителем; сушите горизонтально, ворсом вниз не кладите — держите форму.",
      en: "Wash brushes weekly with lukewarm water and a mild cleaner; dry flat, never bristles-down — keep the shape.",
    },
    ing: [
      { ru: "Синтетика Taklon PRO — не впитывает продукт", en: "Taklon PRO synthetics — absorbs no product" },
      { ru: "Натуральный козий ворс — мягкая растушёвка", en: "Natural goat hair — soft blending" },
      { ru: "Алюминиевый цоколь с золотым покрытием", en: "Gold-plated aluminum ferrule" },
    ],
    shades: [],
    price: 12900,
    oldPrice: 14900,
    badges: ["limited"],
    volume: { ru: "12 кистей + чехол", en: "12 brushes + case" },
    image: "/images/prod-brushes.jpg",
    popularity: 86,
  },
  {
    slug: "encore-mist",
    cat: "face",
    name: { ru: "Туман-фиксатор Encore", en: "Encore Setting Mist" },
    tagline: {
      ru: "Финальный занавес для вашего макияжа.",
      en: "The final curtain for your makeup.",
    },
    desc: {
      ru: "Ультратонкий туман полимерной формулы запечатывает макияж на 12 часов и убирает эффект «пудры на лице», добавляя деликатное сияние. Аромат — лёгкий аккорд нероли.",
      en: "An ultra-fine polymer mist locks makeup for 12 hours and removes any powdery finish, adding a delicate glow. Scent — a light neroli accord.",
    },
    apply: {
      ru: "Распылите с расстояния 20–25 см, крест-накрест: сначала вертикально, затем горизонтально. Дайте высохнуть 30 секунд.",
      en: "Spray from 20–25 cm, in a cross: first vertically, then horizontally. Let it dry for 30 seconds.",
    },
    ing: [
      { ru: "Полимерная плёнка — стойкость 12 часов", en: "Polymer film — 12-hour wear" },
      { ru: "Гиалуроновая кислота — увлажнение", en: "Hyaluronic acid — hydration" },
      { ru: "Гидролат нероли — аромат и тонизирование", en: "Neroli hydrosol — scent and toning" },
    ],
    shades: [],
    price: 3700,
    badges: ["new"],
    volume: { ru: "100 мл", en: "3.4 fl oz" },
    image: "/images/prod-mist.jpg",
    popularity: 74,
  },
];

export const categories: { key: Product["cat"]; label: Bi; img: string }[] = [
  { key: "lips", label: { ru: "Губы", en: "Lips" }, img: "/images/prod-lipstick.jpg" },
  { key: "eyes", label: { ru: "Глаза", en: "Eyes" }, img: "/images/prod-palette.jpg" },
  { key: "face", label: { ru: "Лицо", en: "Face" }, img: "/images/prod-highlighter.jpg" },
  { key: "brows", label: { ru: "Брови", en: "Brows" }, img: "/images/prod-brow.jpg" },
  { key: "tools", label: { ru: "Кисти", en: "Brushes" }, img: "/images/prod-brushes.jpg" },
];

export function findProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}
