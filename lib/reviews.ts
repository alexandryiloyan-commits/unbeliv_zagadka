import type { Bi } from "./products";

export type Review = {
  id: number;
  name: string;
  city: Bi;
  product: Bi;
  rating: number;
  date: Bi;
  text: Bi;
};

export const reviews: Review[] = [
  {
    id: 1,
    name: "Анна К.",
    city: { ru: "Москва", en: "Moscow" },
    product: { ru: "Помада Velvet Rouge, «Гранат»", en: "Velvet Rouge Lipstick, Pomegranate" },
    rating: 5,
    date: { ru: "2 декабря 2026", en: "December 2, 2026" },
    text: {
      ru: "Ношу её уже восьмой месяц и честно: не открыла ни один другой бренд. Один штрих — и цвет плотный, как на свотче. После обеда остаётся аккуратная «виньетка», которую даже не нужно поправлять.",
      en: "I've been wearing it for eight months now and, honestly, no other brand has opened for me since. One stroke and the color is as dense as on the swatch. After lunch there's a neat 'vignette' left that doesn't even need touching up.",
    },
  },
  {
    id: 2,
    name: "Мария В.",
    city: { ru: "Санкт-Петербург", en: "Saint Petersburg" },
    product: { ru: "Палетка Golden Hour", en: "Golden Hour Palette" },
    rating: 5,
    date: { ru: "18 ноября 2026", en: "November 18, 2026" },
    text: {
      ru: "Купила ради бронзы, а влюбилась в шампань — он буквально освещает веко. Тени не осыпаются даже на подвижном веке, а я делаю максимальную нагрузку: работа, тренажёрка, вечерние встречи.",
      en: "Bought it for the bronze, fell in love with the champagne — it literally lights up the lid. The shadows don't crease even on my hooded eyes, and I put them through maximum load: work, gym, evening meetings.",
    },
  },
  {
    id: 3,
    name: "Екатерина Л.",
    city: { ru: "Казань", en: "Kazan" },
    product: { ru: "Тональный крем Silk Aura, «Карамель»", en: "Silk Aura Foundation, Caramel" },
    rating: 5,
    date: { ru: "5 ноября 2026", en: "November 5, 2026" },
    text: {
      ru: "Впервые нашла тон, который не окисляется к вечеру и не вылезает из пор. Консультант в бутике подобрал оттенок по фото при дневном свете — угадали с первого раза.",
      en: "For the first time I've found a foundation that doesn't oxidize by evening and doesn't sink into pores. The boutique consultant matched the shade from a daylight photo — got it right the first time.",
    },
  },
  {
    id: 4,
    name: "Ольга Д.",
    city: { ru: "Екатеринбург", en: "Yekaterinburg" },
    product: { ru: "Хайлайтер Molten Gold", en: "Molten Gold Highlighter" },
    rating: 5,
    date: { ru: "28 октября 2026", en: "October 28, 2026" },
    text: {
      ru: "Боялась «диско-шара», а получила сияние, как после отпуска на Сардинии. На работе никто не догадался, что я до трёх ночи монтировала презентацию — все спрашивали, где я отдохнула.",
      en: "I was afraid of looking like a disco ball, but got a glow like after a vacation in Sardinia. At work nobody guessed I'd been editing a deck till 3 a.m. — everyone asked where I'd been holidaying.",
    },
  },
  {
    id: 5,
    name: "Софья М.",
    city: { ru: "Москва", en: "Moscow" },
    product: { ru: "Тушь Grand Volume", en: "Grand Volume Mascara" },
    rating: 4,
    date: { ru: "14 октября 2026", en: "October 14, 2026" },
    text: {
      ru: "Объём действительно гранд: ресницы как в рекламе. Единственное — на нижних ресницах днём чуть отпечатывается на веке, если не запечатать пудрой Halo. В остальном безупречна и снимается водой, это магия.",
      en: "The volume is indeed grand: lashes like in the ads. The only thing — on lower lashes it prints a little on the lid by the evening unless I set it with the Halo powder. Otherwise flawless, and it removes with water, which is magic.",
    },
  },
  {
    id: 6,
    name: "Дарья П.",
    city: { ru: "Новосибирск", en: "Novosibirsk" },
    product: { ru: "Набор кистей Atelier 12", en: "Atelier 12 Brush Set" },
    rating: 5,
    date: { ru: "30 сентября 2026", en: "September 30, 2026" },
    text: {
      ru: "Моя первая «взрослая» покупка кистей, и теперь понятно, о чём все молчали. Веер для хайлайтера — отдельная любовь. Велюровый чехол выглядит дороже самой цены в три раза.",
      en: "My first 'grown-up' brush purchase, and now I get what everyone was keeping quiet about. The highlighter fan is a separate love story. The velour case looks three times more expensive than the price tag.",
    },
  },
  {
    id: 7,
    name: "Алиса Р.",
    city: { ru: "Москва", en: "Moscow" },
    product: { ru: "Румяна First Light, «Холодная роза»", en: "First Light Blush, Cool Rose" },
    rating: 5,
    date: { ru: "21 сентября 2026", en: "September 21, 2026" },
    text: {
      ru: "Это тот случай, когда румяна выглядят как «выспалась и занималась спортом». Растушёвываются пальцем за три секунды, что критично в моей утренней спешке. Перезакажу точно.",
      en: "It's the case where blush looks like 'slept well and hit the gym'. Blends with a fingertip in three seconds, which is critical in my morning rush. Will definitely reorder.",
    },
  },
  {
    id: 8,
    name: "Полина Т.",
    city: { ru: "Краснодар", en: "Krasnodar" },
    product: { ru: "Подводка Ink Line", en: "Ink Line Eyeliner" },
    rating: 5,
    date: { ru: "9 сентября 2026", en: "September 9, 2026" },
    text: {
      ru: "У меня дрожат руки по наследству, а стрелка получилась с первого раза. Аппликатор упругий, но не царапает. Чёрный глубокий, с деликатным мерцанием — на фото глаза буквально горят.",
      en: "My hands shake by inheritance, yet the wing came out on the first try. The applicator is springy but never scratches. The black is deep with a delicate shimmer — in photos my eyes literally glow.",
    },
  },
  {
    id: 9,
    name: "Вера С.",
    city: { ru: "Самара", en: "Samara" },
    product: { ru: "Туман-фиксатор Encore", en: "Encore Setting Mist" },
    rating: 4,
    date: { ru: "1 сентября 2026", en: "September 1, 2026" },
    text: {
      ru: "Макияж выдержал свадьбу подруги: слёзы на клятвах, три часа танцев и один торт. Аромат нероли тонкий, не спорит с духами. Минус звезда за то, что флакон закончился слишком быстро — беру второй.",
      en: "My makeup survived a friend's wedding: tears during the vows, three hours of dancing and one cake. The neroli scent is subtle, doesn't fight my perfume. One star off because the bottle ran out too fast — buying a second one.",
    },
  },
];

export const ratingAvg = 4.9;
export const ratingCount = 2318;
