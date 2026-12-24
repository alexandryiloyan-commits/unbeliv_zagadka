import type { Bi } from "./products";

export type Article = {
  slug: string;
  title: Bi;
  excerpt: Bi;
  date: Bi;
  read: Bi;
  image: string;
  body: { ru: string[]; en: string[] };
};

export const articles: Article[] = [
  {
    slug: "golden-hour-evening",
    title: {
      ru: "Вечерний макияж за 15 минут: ритуал «Золотой час»",
      en: "15-Minute Evening Makeup: the Golden Hour Ritual",
    },
    excerpt: {
      ru: "Когда приглашение пришло час назад, а у вас есть палетка Golden Hour и десять спокойных минут — этого достаточно.",
      en: "When the invitation came an hour ago and all you have is the Golden Hour palette and ten calm minutes — that's enough.",
    },
    date: { ru: "12 декабря 2026", en: "December 12, 2026" },
    read: { ru: "5", en: "5" },
    image: "/images/journal-1.jpg",
    body: {
      ru: [
        "Вечерний макияж пугает не сложностью, а таймингом. Мы привыкли считать, что «на выход» нужен час, три палетки и второе лицо. На самом деле всё решают два акцента и одно хорошее освещение — как раз то, о котором говорят визажисты бренда перед кампаниями.",
        "Шаг первый: база. Две капли Silk Aura на центр лица и растушёвка влажным спонжем. Тональный крем с гиалуроновой кислотой не подчёркивает шелушения — значит, тратить время на экспресс-скраб не нужно. Тон выравнивается за минуту, а сияние останется даже при свете свечей.",
        "Шаг второй: глаза. Возьмите из палетки Golden Hour оттенок «Шампань» и пройдитесь им по всему подвижному веку — просто наберите пигмент пальцем и прижмите. Средний оттенок «Бронза» внесите во внешний угол тонкой веерной кистью из набора Atelier 12. Одна линия Ink Line у внешнего уголка — и взгляд собран.",
        "Шаг третий: сияние и фиксация. Хайлайтер Molten Gold на верхнюю точку скулы — буквально два касания, чтобы не увлечься. Румяна First Light на яблочки щёк тем же пальцем, которым наносили хайлайтер: так границы сольются, и лицо станет цельным. Финал — туман Encore крест-накрест с расстояния ладони.",
        "Практика показывает: 15 минут с тремя продуктами работают лучше, чем час с десятью. Меньше слоёв — меньше шансов на ошибку. И, честно говоря, гости запоминают не палетки, а сияние.",
      ],
      en: [
        "Evening makeup scares us not with complexity but with timing. We're used to thinking that 'going out' needs an hour, three palettes and a second face. In reality, it all comes down to two accents and good lighting — exactly what the brand's artists talk about before campaigns.",
        "Step one: the base. Two drops of Silk Aura on the center of the face and a blend with a damp sponge. A foundation with hyaluronic acid doesn't highlight dry patches — so there's no need to waste time on an express scrub. Tone evens out in a minute, and the glow will survive candlelight.",
        "Step two: the eyes. Take Champagne from the Golden Hour palette and press it over the whole lid — pick up pigment with a finger and tap it on. Bring Bronze into the outer corner with a thin fan brush from the Atelier 12 set. One Ink Line stroke at the outer corner — and the look is assembled.",
        "Step three: glow and lock-in. Molten Gold on the top of the cheekbone — literally two touches, so you don't get carried away. First Light blush on the apples of the cheeks with the same finger you used for highlighter: the edges will merge and the face will read as one piece. Finish with the Encore mist in a cross pattern from a palm's distance.",
        "Practice shows: 15 minutes with three products beats an hour with ten. Fewer layers — fewer chances for a mistake. And honestly, guests remember the glow, not the palettes.",
      ],
    },
  },
  {
    slug: "inside-lipstick",
    title: {
      ru: "Что внутри помады: разбираем состав без паники",
      en: "What's Inside a Lipstick: the Ingredients, Without the Panic",
    },
    excerpt: {
      ru: "Воски, масла, пигменты и «химия-которой-все-пугают». Объясняем, зачем каждый компонент на самом деле нужен.",
      en: "Waxes, oils, pigments and 'the chemistry everyone fears'. We explain what each component is actually for.",
    },
    date: { ru: "28 ноября 2026", en: "November 28, 2026" },
    read: { ru: "6", en: "6" },
    image: "/images/journal-3.jpg",
    body: {
      ru: [
        "Состав помады выглядит пугающе только на первых порах: ряды латинских слов, ни одного знакомого. На деле любая помада — это четыре группы ингредиентов: форма, комфорт, цвет и защита. Разберём на примере Velvet Rouge, формула которого выложена на упаковке полностью.",
        "Форму — держат воски. Канделильский и карнаубский воски (растительные аналоги пчелиного) задают твёрдость стержня и точку плавления около тела человека — поэтому помада тает ровно там, где нужно, и не «плывёт» в сумке.",
        "Комфорт дают масла и жирные кислоты: камелия, ши, жожоба. Они скользят по губам, удерживают влагу и не дают пигменту царапать. Именно из-за этих масел матовые помады перестали быть синонимом «стянутости».",
        "Цвет — это пигменты. Микронизированные частицы Calimaya размолоты до размера меньше микрона: поэтому цвет ложится плотно и равномерно, без пятен и полос. Что важно: пигменты не «впитываются в кровь» — молекулы слишком крупные, а слои эпидермиса губ держат их на поверхности.",
        "Защиту обеспечивают витамин E и антиоксиданты: они не дают маслам прогоркнуть и продлевают жизнь формуле. Вывод простой: длинный список — это не «химия ради химии», а четыре понятные роли. Если что-то всё ещё смущает — напишите нам, лаборатория отвечает на такие письма лично.",
      ],
      en: [
        "A lipstick ingredient list looks intimidating only at first: rows of Latin words, nothing familiar. In fact, every lipstick is four groups of ingredients: shape, comfort, color and protection. Let's take Velvet Rouge apart — its full formula is printed right on the packaging.",
        "Shape is held by waxes. Candelilla and carnauba waxes (plant-based relatives of beeswax) set the bullet's firmness and a melting point near body temperature — which is why the lipstick melts exactly where it should and doesn't 'swim' in your bag.",
        "Comfort comes from oils and fatty acids: camellia, shea, jojoba. They glide over the lips, hold moisture and keep the pigment from scratching. It's these oils that stopped matte lipsticks from being synonymous with 'tightness'.",
        "Color is the pigments. Micronized Calimaya particles are ground finer than a micron: that's why color applies densely and evenly, without patches or streaks. Important: pigments don't 'get into your blood' — the molecules are too large, and the layers of lip epidermis keep them on the surface.",
        "Protection is provided by vitamin E and antioxidants: they keep the oils from going rancid and extend the formula's life. The takeaway is simple: a long list is not 'chemistry for chemistry's sake' but four clear roles. If something still worries you — write to us, the laboratory answers such letters personally.",
      ],
    },
  },
  {
    slug: "brush-care",
    title: {
      ru: "Кисти, которые служат годами: уход за Atelier 12",
      en: "Brushes That Last Years: Caring for Atelier 12",
    },
    excerpt: {
      ru: "Четыре правила, которые превратят набор кистей в семейную реликвию — от еженедельной мойки до дорожных сборов.",
      en: "Four rules that turn a brush set into a family heirloom — from weekly washing to travel storage.",
    },
    date: { ru: "9 ноября 2026", en: "November 9, 2026" },
    read: { ru: "4", en: "4" },
    image: "/images/journal-2.jpg",
    body: {
      ru: [
        "Хорошие кисти — это половина макияжа, и об этом знают все. Мало кто знает другое: набор Atelier 12 рассчитан на семь лет службы, но только если вы не сушите его ворсом вверх и не моете горячей водой. Разберём четыре правила, которые продлят жизнь вашим кистям.",
        "Правило первое: мойка раз в неделю. Тёплая вода, мягкий очиститель или шампунь. Намочите только ворс — ручки и особенно место соединения ворса и цоколя держите сухими: там клей, который не любит воду.",
        "Правило второе: сушка горизонтально. Положите кисти на полотенце свесом с края стола — ворс останется прямым, а вода не затечёт внутрь. Вертикальная сушка в стакане — главный убийца формы.",
        "Правило третье: никакого фена и батарей. Высокая температура деформирует синтетику Taklon PRO и делает натуральный ворс ломким. Кисти высохнут сами за ночь — и это нормально.",
        "Правило четвёртое: дорожная логистика. Велюровый чехол защищает ворс в поездке, но дома кисти лучше живут раскрытыми на подставке. И последнее: если кисть всё-таки потеряла форму — тёплая вода, капля кондиционера, ополаскивание, горизонтальная сушка. Она простит вас.",
      ],
      en: [
        "Good brushes are half of your makeup — everyone knows that. Fewer people know the other thing: the Atelier 12 set is designed for seven years of service, but only if you don't dry it bristles-up and don't wash it in hot water. Here are four rules that will extend your brushes' life.",
        "Rule one: wash weekly. Lukewarm water, a mild cleaner or shampoo. Wet only the bristles — keep the handles, and especially the joint between bristles and ferrule, dry: there's glue there, and glue dislikes water.",
        "Rule two: dry flat. Lay the brushes on a towel with the heads hanging off the table edge — the bristles stay straight and water doesn't seep inside. Vertical drying in a cup is the main shape-killer.",
        "Rule three: no hairdryers or radiators. High heat deforms the Taklon PRO synthetics and makes natural hair brittle. Brushes will dry on their own overnight — that's normal.",
        "Rule four: travel logistics. The velour case protects bristles on the road, but at home brushes live best open on a stand. And one last thing: if a brush did lose its shape — warm water, a drop of conditioner, a rinse, flat drying. It will forgive you.",
      ],
    },
  },
  {
    slug: "glow-trend",
    title: {
      ru: "Сияние вместо матовости: тренд, который объясняет наука",
      en: "Glow Over Matte: the Trend Science Can Explain",
    },
    excerpt: {
      ru: "Почему в 2027 году «здоровая кожа» победила идеально заматованное лицо и как носить сияние днём, не выглядя жирно.",
      en: "Why in 2027 'healthy skin' beat the perfectly mattified face, and how to wear glow by day without looking oily.",
    },
    date: { ru: "2 декабря 2026", en: "December 2, 2026" },
    read: { ru: "5", en: "5" },
    image: "/images/journal-4.jpg",
    body: {
      ru: [
        "Ещё пять лет назад лицо «как фарфор» считалось вершиной мастерства. Сегодня всё перевернулось: в трендах — кожа, через которую видно жизнь. Отчасти это эстетика, но отчасти — наука: светлые отражающие частицы оптически сглаживают микрорельеф, и лицо кажется моложе.",
        "Как это работает: свет, попадая на блестящую поверхность, рассеивается. Кожа с деликатным сиянием отражает свет равномерно, а матовая — поглощает и подчёркивает каждую неровность. Поэтому визажисты бренда перед кампаниями матируют только Т-зону и обязательно оставляют свет на скулах.",
        "Как носить сияние днём: правило одной зоны. Выберите, где свет будет главным — скулы или веко. Если Molten Gold на скулах, то тени лучше матовые; если Golden Hour с шампанским на веках — хайлайтер только намёком.",
        "Страх «жирного лба» лечится пудрой Halo: нанесите её только на лоб и нос, скулы оставьте свободными. И главный лайфхак от визажистов: сияние должно быть там, куда светит солнце — верх скулы, дуга брови, спинка носа. Всё остальное — уже интерпретация.",
        "Матовость никуда не ушла — она заняла своё место: вечер и портретная съёмка. А сияние — это про жизнь: лампы кофеен, камера телефона и свет, который мы не можем контролировать. Он всё равно будет выглядеть живым.",
      ],
      en: [
        "Five years ago, a face 'like porcelain' was the peak of craft. Today everything flipped: the trend is skin you can see life through. Part of it is aesthetics, but part is science: light reflective particles optically smooth micro-texture, and the face reads younger.",
        "How it works: light hitting a luminous surface scatters. Skin with a delicate glow reflects light evenly, while matte skin absorbs it and emphasizes every unevenness. That's why the brand's artists mattify only the T-zone before campaigns and always leave light on the cheekbones.",
        "How to wear glow by day: the one-zone rule. Choose where the light will lead — cheekbones or lids. If Molten Gold is on the cheekbones, keep the shadows matte; if Golden Hour's Champagne is on the lids — highlighter only as a hint.",
        "The fear of a 'greasy forehead' is cured by Halo powder: apply it only to the forehead and nose, leave the cheekbones free. And the main artist hack: glow should be where the sun shines — the top of the cheekbone, the brow bone, the bridge of the nose. Everything else is interpretation.",
        "Matte hasn't gone away — it found its place: evenings and portrait shoots. Glow, meanwhile, is about life: café lamps, phone cameras and light we can't control. It will look alive anyway.",
      ],
    },
  },
];

export function findArticle(slug: string): Article | undefined {
  return articles.find((a) => a.slug === slug);
}
