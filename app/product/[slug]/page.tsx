import { products } from "@/lib/products";
import ProductClient from "./client";

// Для статического экспорта (GitHub Pages): заранее собираем все страницы товаров
export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export default function Page() {
  return <ProductClient />;
}
