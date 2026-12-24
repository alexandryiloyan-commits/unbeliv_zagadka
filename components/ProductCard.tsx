"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useLang } from "@/lib/i18n";
import type { Product } from "@/lib/products";
import { useCart } from "@/components/CartProvider";
import { wb } from "@/lib/base";

export default function ProductCard({ p }: { p: Product }) {
  const { t, tr, fmtPrice } = useLang();
  const { add } = useCart();
  const [added, setAdded] = useState(false);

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
    add(p.slug, 1, p.shades[0] ? tr(p.shades[0].n) : undefined);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1600);
  };

  return (
    <article className="pcard">
      <Link href={`/product/${p.slug}`} className="pcard-img">
        <img src={wb(p.image)} alt={tr(p.name)} loading="lazy" />
        <div className="pcard-badges">
          {p.badges.map((b) => (
            <span key={b} className={`badge badge-${b}`}>
              {t(`badge.${b}` as any)}
            </span>
          ))}
        </div>
        {p.oldPrice && (
          <span className="pcard-sale">−{Math.round((1 - p.price / p.oldPrice) * 100)}%</span>
        )}
      </Link>
      <div className="pcard-body">
        <p className="overline sm">{catLabel}</p>
        <Link href={`/product/${p.slug}`} className="pcard-name">
          {tr(p.name)}
        </Link>
        <p className="pcard-tag">{tr(p.tagline)}</p>
        <div className="pcard-foot">
          <p className="pcard-price">
            {fmtPrice(p.price)}
            {p.oldPrice && <s>{fmtPrice(p.oldPrice)}</s>}
          </p>
          <button className={`btn btn-sm ${added ? "btn-done" : "btn-outline"}`} onClick={onAdd}>
            {added ? "✓" : t("pc.add")}
          </button>
        </div>
      </div>
    </article>
  );
}
