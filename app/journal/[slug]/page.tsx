import { articles } from "@/lib/journal";
import ArticleClient from "./client";

// Для статического экспорта (GitHub Pages): заранее собираем все статьи
export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export default function Page() {
  return <ArticleClient />;
}
