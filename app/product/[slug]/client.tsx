"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useLang } from "@/lib/i18n";
import { findProduct, products } from "@/lib/products";
import { reviews } from "@/lib/reviews";
import { useCart } from "@/components/CartProvider";
import { Stars } from "@/components/Stars";
import { Reveal } from "@/components/Reveal";
import { wb } from "@/lib/base";

const revMap: Record<string, number[]> = {
  "velvet-rouge": [1],
  "golden-hour": [2],
  "silk-aura": [3],
  "molten-gold": [4],
  "grand-volume": [5],
  "atelier-12": [6],
  "first-light": [7],
  "ink-line": [8],
  "encore-mist": [9],
};

export default function ProductPage() {
  const params = useParams();
  const slug = typeof params?.slug === "string" ? params.slug : "";
  const p = findProduct(slug);
  const { t, tr, fmtPrice, lang } = useLang();
  const { add } = useCart();

  const [shadeIdx, setShadeIdx] = useState(0);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  const related = useMemo(() => {
    if (!p) return [];
    return products.filter((x) => x.cat === p.cat && x.slug !== p.slug).slice(0, 3)
      .concat(products.filter((x) => x.cat !== p.cat && x.badges.includes("bestseller")).slice(0, 2))
      .slice(0, 4);
  }, [p]);

  if (!p) {
    return (
      <div className="nf">
        <div className="container">
          <h1>404</h1>
          <p>{t("404.text")}</p>
          <Link href="/catalog" className="btn btn-gold">
            {t("nav.catalog")}
          </Link>
        </div>
      </div>
    );
  }

  const shade = p.shades[shadeIdx];
  const shadeName = shade ? tr(shade.n) : undefined;
  const pReviews = (revMap[p.slug] || [reviews[0].id, reviews[1].id])
    .map((id) => reviews.find((r) => r.id === id))
    .filter(Boolean) as typeof reviews;

  const catLabel =
    p.cat === "lips"
      ? t("cat.lips")
      : p.cat === "eyes"
      ? t("cat.eyes")
      : p.cat === "face"
      ? t("cat.face")
      : p.cat === "brows"
      ? t("cat.brows")
      : t("cat.tools");

  const onAdd = () => {
    add(p.slug, qty, shadeName);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 2600);
  };

  return (
    <>
      <div className="container" style={{ paddingTop: 40 }}>
        <p className="crumbs">
          <Link href="/catalog">{t("nav.catalog")}</Link>
          <span> · </span>
          <Link href={`/catalog?cat=${p.cat}`}>{catLabel}</Link>
          <span> · </span>
          <em>{tr(p.name)}</em>
        </p>
      </div>

      <div className="container pd-grid" style={{ paddingTop: 30 }}>
        <div className="pd-img">
          <div className="frame">
            <img src={wb(p.image)} alt={tr(p.name)} />
          </div>
        </div>

        <div className="pd-info">
          <p className="overline">{catLabel}</p>
          <h1>{tr(p.name)}</h1>
          <p className="pd-tagline">{tr(p.tagline)}</p>

          <div className="pd-price">
            <b>{fmtPrice(p.price)}</b>
            {p.oldPrice && <s>{fmtPrice(p.oldPrice)}</s>}
            {p.badges.map((b) => (
              <span key={b} className={`badge badge-${b}`} style={{ marginLeft: 4 }}>
                {t(`badge.${b}` as any)}
              </span>
            ))}
          </div>
          <p className="pd-stock">{t("pd.inStock")}</p>

          {p.shades.length > 0 && (
            <div className="pd-block" style={{ borderTop: "none", paddingTop: 0 }}>
              <p className="fltr-h">{t(p.shadeLabelKey === "tones" ? "pd.tones" : "pd.shades")}</p>
              <div className="shades-row">
                {p.shades.map((s, i) => (
                  <button key={i} className={`shade ${i === shadeIdx ? "on" : ""}`} onClick={() => setShadeIdx(i)}>
                    <i style={{ background: s.h }} />
                    {tr(s.n)}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="pd-block">
            <p className="fltr-h">
              {t("pd.volume")}: <span style={{ color: "var(--ink)", fontWeight: 500 }}>{tr(p.volume)}</span>
            </p>
            <div className="pd-buy" style={{ marginTop: 16 }}>
              <div className="qty">
                <button onClick={() => setQty(Math.max(1, qty - 1))} aria-label="-">
                  −
                </button>
                <span>{qty}</span>
                <button onClick={() => setQty(Math.min(9, qty + 1))} aria-label="+">
                  +
                </button>
              </div>
              <button className={`btn ${added ? "btn-done" : "btn-gold"}`} onClick={onAdd}>
                {added ? "✓ " + t("pd.added") : t("pd.add")}
              </button>
            </div>
            {added && (
              <div className="pd-toast">
                <span>✓</span>
                <span>
                  {t("pd.added")} · {tr(p.name)}
                  {shadeName ? ` · ${shadeName}` : ""}
                </span>
                <Link href="/cart" className="sec-link" style={{ marginLeft: "auto" }}>
                  {t("pd.toCart")}
                </Link>
              </div>
            )}
          </div>

          <details className="pd-block" open>
            <summary>{t("pd.desc")}</summary>
            <div className="pd-block-in">
              <p>{tr(p.desc)}</p>
            </div>
          </details>

          <details className="pd-block">
            <summary>{t("pd.apply")}</summary>
            <div className="pd-block-in">
              <p>{tr(p.apply)}</p>
            </div>
          </details>

          <details className="pd-block">
            <summary>{t("pd.ing")}</summary>
            <div className="pd-block-in">
              <ul>
                {p.ing.map((x, i) => (
                  <li key={i}>{tr(x)}</li>
                ))}
              </ul>
            </div>
          </details>
        </div>
      </div>

      <section className="blk alt">
        <div className="container">
          <Reveal className="sec-head">
            <div>
              <p className="overline">{t("home.revOver")}</p>
              <h2 className="sec-title">{t("pd.revTitle")}</h2>
            </div>
          </Reveal>
          <Reveal className="rev-grid">
            {pReviews.map((r) => (
              <div className="rcard" key={r.id}>
                <div className="rcard-head">
                  <span className="rava">{r.name[0]}</span>
                  <div>
                    <p className="rname">{r.name}</p>
                    <p className="rcity">
                      {tr(r.city)} · {tr(r.date)}
                    </p>
                  </div>
                </div>
                <Stars value={r.rating} />
                <p className="rcard-text" style={{ marginTop: 12 }}>
                  {tr(r.text)}
                </p>
                <div className="rcard-foot">
                  <span className="rverified">
                    <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M4 12.5l5 5L20 6.5" />
                    </svg>
                    {t("rev.verified")}
                  </span>
                  <span className="rprod">{tr(r.product)}</span>
                </div>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="blk">
        <div className="container">
          <Reveal className="sec-head">
            <div>
              <p className="overline">{lang === "ru" ? "Комплектуйте" : "Complete the look"}</p>
              <h2 className="sec-title">{t("pd.related")}</h2>
            </div>
          </Reveal>
          <Reveal className="prod-grid">
            {related.map((x) => (
              <Link href={`/product/${x.slug}`} className="pcard" key={x.slug}>
                <div className="pcard-img">
                  <img src={wb(x.image)} alt={tr(x.name)} loading="lazy" />
                </div>
                <div className="pcard-body">
                  <p className="overline sm">
                    {x.cat === "lips"
                      ? t("cat.lips")
                      : x.cat === "eyes"
                      ? t("cat.eyes")
                      : x.cat === "face"
                      ? t("cat.face")
                      : x.cat === "brows"
                      ? t("cat.brows")
                      : t("cat.tools")}
                  </p>
                  <p className="pcard-name">{tr(x.name)}</p>
                  <div className="pcard-foot">
                    <p className="pcard-price">{fmtPrice(x.price)}</p>
                    <span className="btn btn-outline btn-sm">{t("pc.more")}</span>
                  </div>
                </div>
              </Link>
            ))}
          </Reveal>
        </div>
      </section>
    </>
  );
}
