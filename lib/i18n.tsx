"use client";

import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
} from "react";

export type Lang = "ru" | "en";

type Entry = { ru: string; en: string };

const dict = {
  "brand.name": { ru: "Анбеливибл Косметикс", en: "Unbelivible Cosmetics" },
  "announce.text": {
    ru: "Бесплатная доставка от 7 000 ₽ · Подарочная упаковка в каждом заказе",
    en: "Free delivery on orders over 7,000 ₽ · Gift wrapping with every order",
  },
  "nav.home": { ru: "Главная", en: "Home" },
  "nav.catalog": { ru: "Каталог", en: "Shop" },
  "nav.about": { ru: "О бренде", en: "About" },
  "nav.journal": { ru: "Журнал", en: "Journal" },
  "nav.reviews": { ru: "Отзывы", en: "Reviews" },
  "nav.contacts": { ru: "Контакты", en: "Contacts" },
  "nav.cart": { ru: "Корзина", en: "Cart" },
  "nav.menu": { ru: "Меню", en: "Menu" },
  "nav.close": { ru: "Закрыть", en: "Close" },

  "hero.overline": {
    ru: "Декоративная косметика премиум-класса",
    en: "Premium decorative cosmetics",
  },
  "hero.title1": { ru: "Красота,", en: "Beauty you" },
  "hero.title2": {
    ru: "в которую невозможно не поверить",
    en: "can't help believing",
  },
  "hero.subtitle": {
    ru: "Анбеливибл Косметикс создаёт макияж люксового сегмента: насыщенные пигменты, шёлковистые текстуры и упаковка, которую не хочется прятать в ящик.",
    en: "Unbelivible Cosmetics crafts luxury makeup: richly pigmented formulas, silky textures and cases you'll never want to hide away.",
  },
  "hero.cta1": { ru: "Смотреть каталог", en: "Shop the catalog" },
  "hero.cta2": { ru: "Философия бренда", en: "Our philosophy" },
  "hero.stat1v": { ru: "120 оттенков", en: "120 shades" },
  "hero.stat1l": { ru: "в коллекциях бренда", en: "across our collections" },
  "hero.stat2v": { ru: "4.9 из 5", en: "4.9 out of 5" },
  "hero.stat2l": { ru: "средняя оценка", en: "average rating" },
  "hero.stat3v": { ru: "1,4 млн", en: "1.4M" },
  "hero.stat3l": { ru: "клиентов по миру", en: "clients worldwide" },

  "marquee.text": {
    ru: "Новая коллекция Gold Atelier · Хиты: Velvet Rouge и Golden Hour · Бесплатная доставка от 7 000 ₽ · Подарок к первому заказу · ",
    en: "New collection Gold Atelier · Bestsellers: Velvet Rouge & Golden Hour · Free delivery over 7,000 ₽ · A gift with your first order · ",
  },

  "home.catOver": { ru: "Каталог", en: "Shop" },
  "home.catTitle": { ru: "Категории", en: "Categories" },
  "cat.lips": { ru: "Губы", en: "Lips" },
  "cat.eyes": { ru: "Глаза", en: "Eyes" },
  "cat.face": { ru: "Лицо", en: "Face" },
  "cat.brows": { ru: "Брови", en: "Brows" },
  "cat.tools": { ru: "Кисти и аксессуары", en: "Brushes & tools" },
  "cat.items": { ru: "товаров", en: "items" },

  "home.bestOver": { ru: "Выбор покупателей", en: "Customer favourites" },
  "home.bestTitle": { ru: "Бестселлеры", en: "Bestsellers" },
  "home.viewAll": { ru: "Смотреть всё", en: "View all" },

  "home.aboutOver": { ru: "О бренде", en: "About the brand" },
  "home.aboutTitle": { ru: "Люкс без снобизма", en: "Luxury without snobbery" },
  "home.aboutP1": {
    ru: "Мы начали в 2016 году с одной помады и простого убеждения: роскошь — это не цена, а ощущение. Ощущение, когда текстура ложится шёлком, пигмент раскрывается с первого штриха, а упаковку хочется держать в руках.",
    en: "We started in 2016 with a single lipstick and a simple belief: luxury is not about price, it is about feeling. The feeling when texture glides on like silk, pigment reveals itself in one stroke, and you want to keep the case in your hands.",
  },
  "home.aboutP2": {
    ru: "Сегодня Анбеливибл Косметикс — это 40 формул, разработанных в нашей московской лаборатории, и 3 бутика. Мы по-прежнему тестируем каждый оттенок при дневном, вечернем и неоновом свете — потому что ваша жизнь не заканчивается в студийных лучах.",
    en: "Today Unbelivible Cosmetics is 40 formulas developed in our Moscow laboratory and 3 boutiques. We still test every shade in daylight, evening and neon light — because your life doesn't end under studio lighting.",
  },
  "home.aboutLink": { ru: "Наша история", en: "Our story" },

  "home.ritOver": { ru: "Ритуал", en: "The ritual" },
  "home.ritTitle": { ru: "Три шага до сияния", en: "Three steps to glow" },
  "home.rit1t": { ru: "Сияющая база", en: "Luminous base" },
  "home.rit1d": {
    ru: "Тональный крем Silk Aura выравнивает тон и даёт эффект живой кожи, а не маски.",
    en: "Silk Aura foundation evens out tone and gives the effect of living skin, not a mask.",
  },
  "home.rit2t": { ru: "Акценты", en: "Accents" },
  "home.rit2d": {
    ru: "Палетка Golden Hour и румяна First Light расставляют свет и тень — достаточно двух движений.",
    en: "The Golden Hour palette and First Light blush place light and shadow — two strokes are enough.",
  },
  "home.rit3t": { ru: "Фиксация", en: "Lock it in" },
  "home.rit3d": {
    ru: "Туман Encore запечатывает макияж на 12 часов и добавляет деликатное сияние.",
    en: "Encore mist locks makeup for 12 hours and adds a delicate glow.",
  },

  "home.revOver": { ru: "Отзывы", en: "Reviews" },
  "home.revTitle": { ru: "Что говорят клиенты", en: "What our clients say" },
  "home.revLink": { ru: "Все отзывы", en: "All reviews" },

  "home.jourOver": { ru: "Журнал", en: "Journal" },
  "home.jourTitle": { ru: "О красоте — с любовью", en: "About beauty, with love" },

  "sub.title": { ru: "Первыми узнают первыми", en: "First to know, first to glow" },
  "sub.text": {
    ru: "Подпишитесь и получите −10% на первый заказ, ранний доступ к лимитированным коллекциям и письма, которые приятно открывать.",
    en: "Subscribe and get −10% on your first order, early access to limited collections and letters you'll enjoy opening.",
  },
  "sub.placeholder": { ru: "Ваш e-mail", en: "Your e-mail" },
  "sub.btn": { ru: "Подписаться", en: "Subscribe" },
  "sub.ok": {
    ru: "Спасибо! Промокод уже летит на вашу почту.",
    en: "Thank you! Your promo code is already flying to your inbox.",
  },
  "sub.err": {
    ru: "Похоже, это не e-mail. Попробуйте ещё раз?",
    en: "That doesn't look like an e-mail. Try again?",
  },
  "sub.small": {
    ru: "Нажимая «Подписаться», вы соглашаетесь получать письма от Анбеливибл Косметикс. Отписаться можно в один клик.",
    en: "By clicking Subscribe you agree to receive letters from Unbelivible Cosmetics. Unsubscribe in one click.",
  },

  "footer.shop": { ru: "Магазин", en: "Shop" },
  "footer.brand": { ru: "Бренд", en: "Brand" },
  "footer.help": { ru: "Помощь", en: "Help" },
  "footer.best": { ru: "Бестселлеры", en: "Bestsellers" },
  "footer.new": { ru: "Новинки", en: "New arrivals" },
  "footer.gifts": { ru: "Подарочные наборы", en: "Gift sets" },
  "footer.delivery": { ru: "Доставка и оплата", en: "Delivery & payment" },
  "footer.return": { ru: "Возврат", en: "Returns" },
  "footer.cert": { ru: "Подарочные сертификаты", en: "Gift certificates" },
  "footer.about": { ru: "О нас", en: "About us" },
  "footer.contacts": { ru: "Контакты", en: "Contacts" },
  "footer.tag": {
    ru: "Декоративная косметика премиум-класса. Разработано в Москве, носится по всему миру.",
    en: "Premium decorative cosmetics. Designed in Moscow, worn all over the world.",
  },
  "footer.rights": { ru: "Все права защищены", en: "All rights reserved" },
  "footer.made": { ru: "Сделано с любовью в Москве", en: "Made with love in Moscow" },

  "cat.title": { ru: "Каталог", en: "Shop" },
  "cat.filters": { ru: "Фильтры", en: "Filters" },
  "cat.category": { ru: "Категория", en: "Category" },
  "cat.all": { ru: "Все", en: "All" },
  "cat.price": { ru: "Цена", en: "Price" },
  "cat.p1": { ru: "до 4 000 ₽", en: "under 4,000 ₽" },
  "cat.p2": { ru: "4 000 – 7 000 ₽", en: "4,000 – 7,000 ₽" },
  "cat.p3": { ru: "7 000 – 10 000 ₽", en: "7,000 – 10,000 ₽" },
  "cat.p4": { ru: "свыше 10 000 ₽", en: "over 10,000 ₽" },
  "cat.sort": { ru: "Сортировка", en: "Sort" },
  "cat.sortPop": { ru: "По популярности", en: "Most popular" },
  "cat.sortAsc": { ru: "Сначала дешевле", en: "Price: low to high" },
  "cat.sortDesc": { ru: "Сначала дороже", en: "Price: high to low" },
  "cat.sortNew": { ru: "Сначала новинки", en: "Newest first" },
  "cat.found": { ru: "товаров", en: "items" },
  "cat.reset": { ru: "Сбросить", en: "Reset" },
  "cat.empty": {
    ru: "Под такие фильтры пока ничего нет. Попробуйте сбросить часть условий.",
    en: "Nothing matches these filters yet. Try resetting a few of them.",
  },
  "badge.bestseller": { ru: "Хит", en: "Bestseller" },
  "badge.new": { ru: "Новинка", en: "New" },
  "badge.limited": { ru: "Лимит", en: "Limited" },

  "pc.add": { ru: "В корзину", en: "Add to cart" },
  "pc.inCart": { ru: "В корзине", en: "In cart" },
  "pc.more": { ru: "Подробнее", en: "Discover" },

  "pd.add": { ru: "Добавить в корзину", en: "Add to bag" },
  "pd.shades": { ru: "Оттенки", en: "Shades" },
  "pd.tones": { ru: "Тоны", en: "Tones" },
  "pd.volume": { ru: "Объём", en: "Size" },
  "pd.qty": { ru: "Количество", en: "Quantity" },
  "pd.desc": { ru: "Описание", en: "Description" },
  "pd.apply": { ru: "Способ применения", en: "How to apply" },
  "pd.ing": { ru: "Активные ингредиенты", en: "Key ingredients" },
  "pd.revTitle": { ru: "Отзывы покупателей", en: "Customer reviews" },
  "pd.related": { ru: "С этим часто покупают", en: "Frequently bought together" },
  "pd.inStock": { ru: "В наличии · доставка сегодня", en: "In stock · same-day delivery" },
  "pd.added": { ru: "Добавлено в корзину", en: "Added to your bag" },
  "pd.toCart": { ru: "Перейти в корзину", en: "Go to cart" },

  "rev.title": { ru: "Отзывы", en: "Reviews" },
  "rev.sub": {
    ru: "Каждый отзыв здесь — настоящий сигнал из жизни: с утренней спешки до вечернего выхода.",
    en: "Every review here is a real signal from life: from hurried mornings to big evenings out.",
  },
  "rev.summary": {
    ru: "на основе 2 318 оценок клиентов",
    en: "based on 2,318 client ratings",
  },
  "rev.verified": { ru: "Подтверждённая покупка", en: "Verified purchase" },
  "rev.share": {
    ru: "Пользуетесь Анбеливибл? Расскажите нам — мы читаем каждый отзыв.",
    en: "Using Unbelivible? Tell us — we read every review.",
  },
  "rev.write": { ru: "Оставить отзыв", en: "Write a review" },
  "rev.writeOk": {
    ru: "Спасибо! Отзыв появится на сайте после модерации.",
    en: "Thank you! Your review will appear after moderation.",
  },

  "ab.over": { ru: "Наша история", en: "Our story" },
  "ab.title": { ru: "Люкс без снобизма", en: "Luxury without snobbery" },
  "ab.p1": {
    ru: "Всё началось в 2016 году, когда основательница бренда Алиса Верещагина не смогла найти помаду, которая выглядела бы одинаково хорошо и в дневном свете, и при свечах. Она сварила первую формулу на домашней плите, назвала её Velvet Rouge — и за месяц продала весь тираж подругам и подругам подруг.",
    en: "It all started in 2016, when founder Alisa Vereshchagina couldn't find a lipstick that looked equally good in daylight and by candlelight. She cooked the first formula on her home stove, named it Velvet Rouge — and sold out the entire run in a month to friends and friends of friends.",
  },
  "ab.p2": {
    ru: "Сегодня Анбеливибл Косметикс — это лаборатория в Москве, 40 формул и 120 оттенков, каждый из которых проходит 14 тестов: от дневного света до неона ночного клуба. Мы не выпускаем продукт, пока он не выдержит месяц жизни в реальной сумке — с ключами, телефонами и прочими испытаниями.",
    en: "Today Unbelivible Cosmetics is a laboratory in Moscow, 40 formulas and 120 shades, each passing 14 tests: from daylight to nightclub neon. We don't release a product until it survives a month in a real bag — with keys, phones and other challenges.",
  },
  "ab.p3": {
    ru: "Мы верим, что косметика — это не «исправить себя», а подчеркнуть себя. Поэтому наши кампании снимают без фотошопа кожи, а оттенки называем именами, которые хочется произносить вслух.",
    en: "We believe makeup is not about fixing yourself but highlighting yourself. That's why our campaigns are shot without skin retouching, and shades are named after words you want to say out loud.",
  },
  "ab.quote": {
    ru: "«Роскошь — это когда каждая деталь продумана за вас. Наша работа — продумать их все».",
    en: "\u201cLuxury is when every detail has been thought through for you. Our job is to think through all of them.\u201d",
  },
  "ab.quoteBy": {
    ru: "Алиса Верещагина, основательница бренда",
    en: "Alisa Vereshchagina, founder",
  },
  "ab.num1v": { ru: "2016", en: "2016" },
  "ab.num1l": { ru: "год основания", en: "founded" },
  "ab.num2v": { ru: "120", en: "120" },
  "ab.num2l": { ru: "оттенков в коллекциях", en: "shades across collections" },
  "ab.num3v": { ru: "14", en: "14" },
  "ab.num3l": { ru: "тестов перед выпуском", en: "tests before release" },
  "ab.num4v": { ru: "1,4 млн", en: "1.4M" },
  "ab.num4l": { ru: "клиентов по миру", en: "clients worldwide" },
  "ab.valOver": { ru: "Ценности", en: "Values" },
  "ab.valTitle": { ru: "Во что мы верим", en: "What we believe in" },
  "ab.val1t": { ru: "Качество", en: "Quality" },
  "ab.val1d": {
    ru: "Пигменты Calimaya, шёлковые протеины и никаких компромиссов в формулах.",
    en: "Calimaya pigments, silk proteins and zero compromises in formulas.",
  },
  "ab.val2t": { ru: "Честность", en: "Honesty" },
  "ab.val2d": {
    ru: "Полные составы на упаковке, никакой ретуши кожи в кампаниях.",
    en: "Full ingredient lists on packaging, no skin retouching in campaigns.",
  },
  "ab.val3t": { ru: "Радость", en: "Joy" },
  "ab.val3d": {
    ru: "Макияж — это не обязанность, а ритуал удовольствия. По крайней мере, у нас.",
    en: "Makeup is not a chore but a pleasure ritual. At least, ours is.",
  },
  "ab.val4t": { ru: "Этика", en: "Ethics" },
  "ab.val4d": {
    ru: "Cruelty-free навсегда: мы не тестируем продукты на животных.",
    en: "Cruelty-free forever: we never test products on animals.",
  },
  "ab.teamOver": { ru: "Команда", en: "Team" },
  "ab.teamTitle": { ru: "Люди за золотою фольгой", en: "The people behind the gold foil" },
  "ab.team1r": { ru: "Основательница и креативный директор", en: "Founder & creative director" },
  "ab.team2r": { ru: "Ведущий визажист бренда", en: "Lead makeup artist" },
  "ab.team3r": { ru: "Директор лаборатории", en: "Head of laboratory" },

  "ct.title": { ru: "Контакты", en: "Contacts" },
  "ct.sub": {
    ru: "Бутик, почта или мессенджер — выбирайте, как вам удобнее. Мы отвечаем быстро.",
    en: "Boutique, e-mail or messenger — choose what suits you. We answer fast.",
  },
  "ct.boutique": { ru: "Флагманский бутик", en: "Flagship boutique" },
  "ct.address": { ru: "Москва, Столешников переулок, 14", en: "14 Stoleshnikov Lane, Moscow" },
  "ct.hours": { ru: "Пн–Вс · 10:00–22:00", en: "Mon–Sun · 10:00–22:00" },
  "ct.phone": { ru: "+7 (495) 120-45-67", en: "+7 (495) 120-45-67" },
  "ct.email": { ru: "hello@unbelivible.ru", en: "hello@unbelivible.ru" },
  "ct.mapHint": {
    ru: "5 минут пешком от метро «Кузнецкий Мост» · вход с внутреннего двора",
    en: "5 minutes on foot from Kuznetsky Most metro · entrance through the courtyard",
  },
  "ct.socials": { ru: "Соцсети", en: "Social" },
  "ct.formTitle": { ru: "Напишите нам", en: "Write to us" },
  "ct.formText": {
    ru: "Вопрос о заказе, подбор оттенка или сотрудничество — мы на связи каждый день.",
    en: "A question about an order, shade matching or partnership — we're here every day.",
  },
  "ct.name": { ru: "Имя", en: "Name" },
  "ct.emailField": { ru: "E-mail", en: "E-mail" },
  "ct.message": { ru: "Сообщение", en: "Message" },
  "ct.send": { ru: "Отправить", en: "Send" },
  "ct.sendOk": {
    ru: "Спасибо! Мы ответим в течение рабочего дня.",
    en: "Thank you! We'll reply within one business day.",
  },
  "ct.delivery": { ru: "Доставка и оплата", en: "Delivery & payment" },
  "ct.d1": {
    ru: "Курьером по Москве и Санкт-Петербургу — в день заказа",
    en: "Courier in Moscow and Saint Petersburg — same day",
  },
  "ct.d2": { ru: "СДЭК и Boxberry по России — 2–4 дня", en: "CDEK and Boxberry across Russia — 2–4 days" },
  "ct.d3": { ru: "Бесплатная доставка при заказе от 7 000 ₽", en: "Free delivery on orders over 7,000 ₽" },
  "ct.d4": {
    ru: "Оплата: картой, Apple Pay или СБП — онлайн и при получении",
    en: "Payment: card, Apple Pay or SBP — online or on delivery",
  },

  "jr.title": { ru: "Журнал", en: "Journal" },
  "jr.sub": {
    ru: "Ритуалы, составы и тренды — разбираем красоту по частям, без воды.",
    en: "Rituals, formulas and trends — we take beauty apart, no fluff.",
  },
  "jr.read": { ru: "мин чтения", en: "min read" },
  "jr.back": { ru: "Все статьи", en: "All articles" },
  "jr.related": { ru: "Читать также", en: "Read next" },
  "jr.share": { ru: "Поделиться", en: "Share" },
  "jr.copied": { ru: "Ссылка скопирована", en: "Link copied" },

  "cart.title": { ru: "Корзина", en: "Cart" },
  "cart.empty": { ru: "Пока пусто", en: "Nothing here yet" },
  "cart.emptyText": {
    ru: "Загляните в каталог — там ждут 120 оттенков и пара бестселлеров.",
    en: "Take a look at the catalog — 120 shades and a couple of bestsellers are waiting.",
  },
  "cart.toCatalog": { ru: "К каталогу", en: "Go to the catalog" },
  "cart.item": { ru: "Товар", en: "Item" },
  "cart.qty": { ru: "Количество", en: "Quantity" },
  "cart.sum": { ru: "Сумма", en: "Total" },
  "cart.remove": { ru: "Удалить", en: "Remove" },
  "cart.promo": { ru: "Промокод", en: "Promo code" },
  "cart.promoPh": { ru: "Введите промокод", en: "Enter promo code" },
  "cart.apply": { ru: "Применить", en: "Apply" },
  "cart.promoOk": { ru: "Промокод применён: −10%", en: "Promo applied: −10%" },
  "cart.promoBad": {
    ru: "Такого промокода нет. Подсказка: LUXE10",
    en: "No such code. Hint: LUXE10",
  },
  "cart.subtotal": { ru: "Товары", en: "Subtotal" },
  "cart.delivery": { ru: "Доставка", en: "Delivery" },
  "cart.free": { ru: "Бесплатно", en: "Free" },
  "cart.total": { ru: "К оплате", en: "Total" },
  "cart.checkout": { ru: "Оформить заказ", en: "Checkout" },
  "cart.freeHint": { ru: "до бесплатной доставки", en: "to free delivery" },
  "cart.okTitle": { ru: "Заказ оформлен!", en: "Order placed!" },
  "cart.okText": {
    ru: "Номер заказа {n}. Подтверждение уже в вашей почте, а курьер свяжется с вами утром.",
    en: "Order number {n}. A confirmation is already in your inbox, and the courier will call you in the morning.",
  },
  "cart.continue": { ru: "Продолжить покупки", en: "Continue shopping" },
  "cart.clear": { ru: "Очистить корзину", en: "Clear cart" },

  "404.title": { ru: "Страница не найдена", en: "Page not found" },
  "404.text": {
    ru: "Кажется, этот оттенок раскупили раньше вас. Вернёмся на главную?",
    en: "Looks like this shade sold out before you got here. Back to the homepage?",
  },
  "404.home": { ru: "На главную", en: "Back home" },
} as const;

export type TKey = keyof typeof dict;

type Ctx = {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (k: TKey) => string;
  tr: (o: Entry | { ru: string[]; en: string[] }) => any;
  fmtPrice: (n: number) => string;
};

const LangCtx = createContext<Ctx | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("ru");

  useEffect(() => {
    const saved = typeof window !== "undefined" ? window.localStorage.getItem("unb-lang") : null;
    if (saved === "en" || saved === "ru") setLangState(saved);
  }, []);

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    try {
      window.localStorage.setItem("unb-lang", l);
      document.documentElement.lang = l;
    } catch {}
  }, []);

  const t = useCallback(
    (k: TKey) => {
      const e = dict[k];
      return (e[lang] as string) ?? e.ru;
    },
    [lang]
  );

  const tr = useCallback((o: any) => (o ? o[lang] ?? o.ru : ""), [lang]);

  const fmtPrice = useCallback(
    (n: number) => {
      const s = n.toLocaleString(lang === "ru" ? "ru-RU" : "en-US");
      return `${s} ₽`;
    },
    [lang]
  );

  return (
    <LangCtx.Provider value={{ lang, setLang, t, tr, fmtPrice }}>
      {children}
    </LangCtx.Provider>
  );
}

export function useLang(): Ctx {
  const ctx = useContext(LangCtx);
  if (!ctx) throw new Error("useLang must be used within LanguageProvider");
  return ctx;
}
