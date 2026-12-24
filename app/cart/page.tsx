"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useLang } from "@/lib/i18n";
import { useCart } from "@/components/CartProvider";
import { wb } from "@/lib/base";
import { findProduct } from "@/lib/products";

const FREE_FROM = 7000;
const DELIVERY = 350;

export default function CartPage() {
  const { t, tr, fmtPrice, lang } = useLang();
  const { items, setQty, remove, clear, subtotal } = useCart();
  const [promo, setPromo] = useState("");
  const [promoState, setPromoState] = useState<"idle" | "ok" | "bad">("idle");
  const [order, setOrder] = useState<string | null>(null);

  const discount = promoState === "ok" ? Math.round(subtotal * 0.1) : 0;
  const delivery = subtotal === 0 || subtotal - discount >= FREE_FROM ? 0 : DELIVERY;
  const total = subtotal - discount + delivery;
  const toFree = Math.max(0, FREE_FROM - (subtotal - discount));

  const lines = items
    .map((i) => ({ ...i, p: findProduct(i.slug) }))
    .filter((x) => x.p);

  const checkout = () => {
    const n = "UNB-" + Math.floor(100000 + Math.random() * 900000);
    setOrder(n);
    clear();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (order) {
    return (
      <div className="container cart-ok">
        <div className="ok-ring">
          <svg viewBox="0 0 24 24" width="34" height="34" fill="none" stroke="currentColor" strokeWidth="1.6">
            <path d="M4 12.5l5 5L20 6.5" />
          </svg>
        </div>
        <h2>{t("cart.okTitle")}</h2>
        <p>{t("cart.okText").replace("{n}", order)}</p>
        <Link href="/catalog" className="btn btn-gold">
          {t("cart.continue")}
        </Link>
      </div>
    );
  }

  if (lines.length === 0) {
    return (
      <div className="container cart-empty">
        <span className="mono-big">
          <svg viewBox="0 0 34 34" width="64" height="64">
            <circle cx="17" cy="17" r="15.6" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.8" />
            <text x="17" y="22.6" textAnchor="middle" fontFamily="'Playfair Display', Georgia, serif" fontSize="17" fill="currentColor">
              U
            </text>
          </svg>
        </span>
        <h2>{t("cart.empty")}</h2>
        <p>{t("cart.emptyText")}</p>
        <Link href="/catalog" className="btn btn-gold">
          {t("cart.toCatalog")}
        </Link>
      </div>
    );
  }

  return (
    <>
      <div className="page-head container">
        <p className="overline">
          {t("nav.cart")} · <b style={{ color: "var(--gold-2)" }}>{lines.length}</b>
        </p>
        <h1>{t("cart.title")}</h1>
      </div>

      <div className="container cart-layout">
        <div className="clist">
          {lines.map((l, idx) => (
            <div className="cline" key={idx}>
              <Link href={`/product/${l.p!.slug}`}>
                <img className="cline-img" src={wb(l.p!.image)} alt={tr(l.p!.name)} />
              </Link>
              <div>
                <Link href={`/product/${l.p!.slug}`} className="cline-name">
                  {tr(l.p!.name)}
                </Link>
                {l.shade && <p className="cline-shade">{l.p!.shadeLabelKey === "tones" ? t("pd.tones") : t("pd.shades")}: {l.shade}</p>}
                <p className="cline-vol">
                  {tr(l.p!.volume)} · {fmtPrice(l.p!.price)}
                </p>
                <button className="cline-rm" onClick={() => remove(l.slug, l.shade)}>
                  {t("cart.remove")}
                </button>
              </div>
              <div className="qty">
                <button onClick={() => setQty(l.slug, l.shade, l.qty - 1)} aria-label="-">
                  −
                </button>
                <span>{l.qty}</span>
                <button onClick={() => setQty(l.slug, l.shade, Math.min(9, l.qty + 1))} aria-label="+">
                  +
                </button>
              </div>
              <p className="cline-sum">{fmtPrice(l.p!.price * l.qty)}</p>
            </div>
          ))}

          <div style={{ paddingTop: 18 }}>
            <button className="cline-rm" onClick={clear}>
              {t("cart.clear")}
            </button>
          </div>
        </div>

        <aside className="csummary">
          <h2>{t("cart.title")}</h2>

          <div className="crow">
            <span>{t("cart.subtotal")}</span>
            <b>{fmtPrice(subtotal)}</b>
          </div>
          {discount > 0 && (
            <div className="crow" style={{ color: "#9fbf8f" }}>
              <span>{t("cart.promoOk")}</span>
              <b style={{ color: "#9fbf8f" }}>−{fmtPrice(discount)}</b>
            </div>
          )}
          <div className="crow">
            <span>{t("cart.delivery")}</span>
            <b>{delivery === 0 ? t("cart.free") : fmtPrice(delivery)}</b>
          </div>
          <div className="crow total">
            <span>{t("cart.total")}</span>
            <b>{fmtPrice(total)}</b>
          </div>

          {toFree > 0 && (
            <div>
              <p className="free-hint">
                {fmtPrice(toFree)} — {t("cart.freeHint")}
              </p>
              <div className="progress">
                <i style={{ width: `${Math.min(100, ((subtotal - discount) / FREE_FROM) * 100)}%` }} />
              </div>
            </div>
          )}

          <form
            className="promo-row"
            onSubmit={(e) => {
              e.preventDefault();
              setPromoState(promo.trim().toUpperCase() === "LUXE10" ? "ok" : "bad");
            }}
          >
            <input
              className="field"
              placeholder={t("cart.promoPh")}
              value={promo}
              onChange={(e) => {
                setPromo(e.target.value);
                setPromoState("idle");
              }}
            />
            <button className="btn btn-outline btn-sm" type="submit">
              {t("cart.apply")}
            </button>
          </form>
          {promoState === "ok" && <p className="promo-ok">{t("cart.promoOk")}</p>}
          {promoState === "bad" && <p className="promo-bad">{t("cart.promoBad")}</p>}

          <button className="btn btn-gold" style={{ width: "100%" }} onClick={checkout}>
            {t("cart.checkout")}
          </button>
          <p style={{ fontSize: 11.5, color: "var(--muted)", marginTop: 14, textAlign: "center" }}>
            {lang === "ru"
              ? "Оплата картой, Apple Pay или СБП · Возврат в течение 14 дней"
              : "Card, Apple Pay or SBP · 14-day returns"}
          </p>
        </aside>
      </div>
    </>
  );
}
