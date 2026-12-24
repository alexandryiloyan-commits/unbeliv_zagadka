"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useLang } from "@/lib/i18n";
import { useCart } from "@/components/CartProvider";
import { products } from "@/lib/products";

function Monogram() {
  return (
    <span className="mono" aria-hidden>
      <svg viewBox="0 0 34 34" width="30" height="30">
        <circle cx="17" cy="17" r="15.6" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.75" />
        <text
          x="17"
          y="22.6"
          textAnchor="middle"
          fontFamily="'Playfair Display', Georgia, serif"
          fontSize="17"
          fill="currentColor"
        >
          U
        </text>
      </svg>
    </span>
  );
}

export default function Header() {
  const { lang, setLang, t } = useLang();
  const { count } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  React.useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const nav = [
    { href: "/catalog", label: t("nav.catalog") },
    { href: "/about", label: t("nav.about") },
    { href: "/journal", label: t("nav.journal") },
    { href: "/reviews", label: t("nav.reviews") },
    { href: "/contacts", label: t("nav.contacts") },
  ];

  return (
    <header className={`hdr ${scrolled ? "hdr-solid" : ""}`}>
      <div className="announce">{t("announce.text")}</div>
      <div className="hdr-in container">
        <Link href="/" className="brand" onClick={() => setOpen(false)}>
          <Monogram />
          <span className="brand-name">
            {lang === "ru" ? (
              <>
                Анбеливибл <span className="brand-light">Косметикс</span>
              </>
            ) : (
              <>
                Unbelivible <span className="brand-light">Cosmetics</span>
              </>
            )}
          </span>
        </Link>

        <nav className="hdr-nav" aria-label="Main">
          {nav.map((n) => (
            <Link key={n.href} href={n.href}>
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="hdr-actions">
          <div className="lang-sw" role="group" aria-label="Language">
            <button
              className={lang === "ru" ? "on" : ""}
              onClick={() => setLang("ru")}
              aria-pressed={lang === "ru"}
            >
              RU
            </button>
            <span className="lang-sep">|</span>
            <button
              className={lang === "en" ? "on" : ""}
              onClick={() => setLang("en")}
              aria-pressed={lang === "en"}
            >
              EN
            </button>
          </div>
          <Link href="/cart" className="cart-btn" aria-label={t("nav.cart")}>
            <svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" strokeWidth="1.4">
              <path d="M6 7h12l-1.2 12.2a1.6 1.6 0 0 1-1.6 1.5H8.8a1.6 1.6 0 0 1-1.6-1.5L6 7Z" />
              <path d="M9 9V6.4A3 3 0 0 1 12 3.4a3 3 0 0 1 3 3V9" />
            </svg>
            {count > 0 && <span className="cart-badge">{count}</span>}
          </Link>
          <button
            className="burger"
            aria-label={open ? t("nav.close") : t("nav.menu")}
            onClick={() => setOpen(!open)}
          >
            {open ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {open && (
        <div className="mnav" onClick={() => setOpen(false)}>
          <div className="mnav-in" onClick={(e) => e.stopPropagation()}>
            {nav.map((n) => (
              <Link key={n.href} href={n.href} onClick={() => setOpen(false)}>
                {n.label}
              </Link>
            ))}
            <Link href="/catalog" className="mnav-cta" onClick={() => setOpen(false)}>
              {t("hero.cta1")}
            </Link>
            <p className="mnav-note">
              {products.length} {t("cat.found")} · {t("announce.text")}
            </p>
          </div>
        </div>
      )}
    </header>
  );
}
