// Префикс путей для GitHub Pages (например "/unbelivible-cosmetics").
// Локально и на Vercel переменная не задана -> BASE пустой.
export const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** Добавляет базовый путь к абсолютным ссылкам (картинки из /public). */
export const wb = (p: string) => `${BASE}${p}`;
