"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useLang } from "@/lib/i18n";
import { findArticle, articles } from "@/lib/journal";
import { Reveal } from "@/components/Reveal";
import { wb } from "@/lib/base";

export default function ArticlePage() {
  const params = useParams();
  const slug = typeof params?.slug === "string" ? params.slug : "";
  const a = findArticle(slug);
  const { t, tr, lang } = useLang();
  const [copied, setCopied] = useState(false);

  if (!a) {
    return (
      <div className="nf">
        <div className="container">
          <h1>404</h1>
          <p>{t("404.text")}</p>
          <Link href="/journal" className="btn btn-gold">
            {t("jr.back")}
          </Link>
        </div>
      </div>
    );
  }

  const body = a.body[lang] ?? a.body.ru;
  const others = articles.filter((x) => x.slug !== a.slug).slice(0, 3);

  const share = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {}
  };

  return (
    <>
      <div className="art-hero">
        <img src={wb(a.image)} alt={tr(a.title)} />
      </div>
      <div className="container">
        <Reveal className="art-head">
          <p className="jcard-meta">
            <span>{tr(a.date)}</span>
            <span>
              {tr(a.read)} {t("jr.read")}
            </span>
          </p>
          <h1>{tr(a.title)}</h1>
          <p className="lead">{tr(a.excerpt)}</p>
        </Reveal>

        <article className="art-body">
          {body.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </article>

        <div className="art-foot">
          <Link href="/journal" className="sec-link">
            ← {t("jr.back")}
          </Link>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            {copied && <span style={{ fontSize: 12.5, color: "var(--gold-2)" }}>{t("jr.copied")}</span>}
            <button className="btn btn-outline btn-sm" onClick={share}>
              {t("jr.share")}
            </button>
          </div>
        </div>
      </div>

      <section className="blk alt" style={{ marginTop: 90 }}>
        <div className="container">
          <Reveal className="sec-head">
            <div>
              <p className="overline">{t("home.jourOver")}</p>
              <h2 className="sec-title">{t("jr.related")}</h2>
            </div>
          </Reveal>
          <Reveal className="jr-grid">
            {others.map((x) => (
              <Link href={`/journal/${x.slug}`} className="jcard" key={x.slug}>
                <div className="jcard-img">
                  <img src={wb(x.image)} alt={tr(x.title)} loading="lazy" />
                </div>
                <div className="jcard-body">
                  <p className="jcard-meta">
                    <span>{tr(x.date)}</span>
                    <span>
                      {tr(x.read)} {t("jr.read")}
                    </span>
                  </p>
                  <p className="jcard-title">{tr(x.title)}</p>
                  <p className="jcard-ex">{tr(x.excerpt)}</p>
                </div>
              </Link>
            ))}
          </Reveal>
        </div>
      </section>
    </>
  );
}
