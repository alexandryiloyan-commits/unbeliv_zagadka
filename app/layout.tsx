import type { Metadata, Viewport } from "next";
import "./globals.css";
import { LanguageProvider } from "@/lib/i18n";
import { CartProvider } from "@/components/CartProvider";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { BASE } from "@/lib/base";

export const metadata: Metadata = {
  title: {
    default: "Анбеливибл Косметикс — декоративная косметика премиум-класса",
    template: "%s · Анбеливибл Косметикс",
  },
  description:
    "Анбеливибл Косметикс (Unbelivible Cosmetics) — люксовая декоративная косметика: помады, палетки, тональные средства. 120 оттенков, кремовые текстуры, cruelty-free. Доставка по России и миру.",
  keywords: [
    "декоративная косметика",
    "люксовая косметика",
    "Анбеливибл Косметикс",
    "premium makeup",
    "Unbelivible Cosmetics",
  ],
  icons: { icon: `${BASE}/favicon.svg` },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0c",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ru">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500;1,600&family=Manrope:wght@300;400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <LanguageProvider>
          <CartProvider>
            <Header />
            <main>{children}</main>
            <Footer />
          </CartProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
