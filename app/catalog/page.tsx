"use client";

import React, { Suspense, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useLang } from "@/lib/i18n";
import { products } from "@/lib/products";
import { BASE } from "@/lib/base";
import ProductCard from "@/components/ProductCard";

type PriceKey = "all" | "p1" | "p2" | "p3" | "p4";
type SortKey = "pop" | "asc" | "desc" | "new";

function CatalogInner() {
  const { t, lang } = useLang();
  const sp = useSearchParams();

  const [cat, setCat] = useState<string>("all");
  const [price, setPrice] = useState<PriceKey>("all");
  const [badge, setBadge] = useState<string>("none");
  const [sort, setSort] = useState<SortKey>("pop");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const c = sp.get("cat");
    const f = sp.get("filter");
    if (c && ["lips", "eyes", "face", "brows", "tools"].includes(c)) setCat(c);
    if (f && ["bestseller", "new", "limited"].includes(f)) setBadge(f);
    setReady(true);
  }, [sp]);

  const priceMap: Record<PriceKey, [number, number] | null> = {
    all: null,
    p1: [0, 4000],
    p2: [4000, 7000],
    p3: [7000, 10000],
    p4: [10000, Infinity],
  };

  const cats = useMemo(() => {
    const map: Record<string, number> = {};
    products.forEach((p) => {
      map[p.cat] = (map[p.cat] || 0) + 1;
    });
    return map;
  }, []);

  const list = useMemo(() => {
    let arr = [...products];
    if (cat !== "all") arr = arr.filter((p) => p.cat === cat);
    if (badge !== "none") arr = arr.filter((p) => p.badges.includes(badge as any));
    const range = priceMap[price];
    if (range) arr = arr.filter((p) => p.price >= range[0] && p.price <= range[1]);
    switch (sort) {
      case "asc":
        arr.sort((a, b) => a.price - b.price);
        break;
      case "desc":
        arr.sort((a, b) => b.price - a.price);
        break;
      case "new":
        arr.sort((a, b) => (b.badges.includes("new") ? 1 : 0) - (a.badges.includes("new") ? 1 : 0));
        break;
      default:
        arr.sort((a, b) => b.popularity - a.popularity);
    }
    return arr;
  }, [cat, price, badge, sort]);

  const catLabel = (key: string) => {
    if (key === "lips") return t("cat.lips");
    if (key === "eyes") return t("cat.eyes");
    if (key === "face") return t("cat.face");
    if (key === "brows") return t("cat.brows");
    return t("cat.tools");
  };

  const reset = () => {
    setCat("all");
    setPrice("all");
    setBadge("none");
    setSort("pop");
    window.history.replaceState({}, "", `${BASE}/catalog/`);
  };

  return (
    <>
      <div className="page-head container">
        <p className="overline">{lang === "ru" ? "Анбеливибл Косметикс" : "Unbelivible Cosmetics"}</p>
        <h1>{t("cat.title")}</h1>
      </div>

      <div className="container cat-layout">
        <aside className="fltr">
          <p className="fltr-h">{t("cat.filters")}</p>

          <div className="fltr-g">
            <button className={`fltr-item ${cat === "all" ? "on" : ""}`} onClick={() => setCat("all")}>
              <span className="cbx">✓</span>
              {t("cat.all")} ({products.length})
            </button>
            {(["lips", "eyes", "face", "brows", "tools"] as const).map((k) => (
              <button key={k} className={`fltr-item ${cat === k ? "on" : ""}`} onClick={() => setCat(k)}>
                <span className="cbx">✓</span>
                {catLabel(k)} ({cats[k] || 0})
              </button>
            ))}
          </div>

          <div className="fltr-g">
            <p className="fltr-h">{t("cat.price")}</p>
            {(["all", "p1", "p2", "p3", "p4"] as const).map((k) => (
              <button key={k} className={`fltr-item ${price === k ? "on" : ""}`} onClick={() => setPrice(k)}>
                <span className="cbx">✓</span>
                {k === "all" ? t("cat.all") : t(`cat.${k}` as any)}
              </button>
            ))}
          </div>

          <div className="fltr-g">
            <p className="fltr-h">{lang === "ru" ? "Особые" : "Special"}</p>
            {[
              ["none", t("cat.all")],
              ["bestseller", t("badge.bestseller")],
              ["new", t("badge.new")],
              ["limited", t("badge.limited")],
            ].map(([k, label]) => (
              <button key={k} className={`fltr-item ${badge === k ? "on" : ""}`} onClick={() => setBadge(k)}>
                <span className="cbx">✓</span>
                {label}
              </button>
            ))}
          </div>

          <button className="btn btn-outline btn-sm" style={{ maxWidth: 160 }} onClick={reset}>
            {t("cat.reset")}
          </button>
        </aside>

        <div>
          <div className="cat-top">
            <p className="cat-count">
              <b>{list.length}</b> {t("cat.found")}
            </p>
            <select
              className="sort"
              value={sort}
              onChange={(e) => setSort(e.target.value as SortKey)}
              aria-label={t("cat.sort")}
            >
              <option value="pop">{t("cat.sortPop")}</option>
              <option value="asc">{t("cat.sortAsc")}</option>
              <option value="desc">{t("cat.sortDesc")}</option>
              <option value="new">{t("cat.sortNew")}</option>
            </select>
          </div>

          {ready && list.length === 0 ? (
            <p className="lead" style={{ padding: "40px 0 90px" }}>
              {t("cat.empty")}
            </p>
          ) : (
            <div className="prod-grid">
              {list.map((p) => (
                <ProductCard key={p.slug} p={p} />
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
}

export default function CatalogPage() {
  return (
    <Suspense fallback={<div className="container" style={{ padding: "120px 0" }} />}>
      <CatalogInner />
    </Suspense>
  );
}
