"use client";

import React from "react";
import Link from "next/link";
import { useLang } from "@/lib/i18n";
import { articles } from "@/lib/journal";
import { Reveal } from "@/components/Reveal";
import { wb } from "@/lib/base";

export default function JournalPage() {
  const { t, tr, lang } = useLang();
  const [feat, ...rest] = articles;

  return (
    <>
      <div className="page-head container">
        <p className="overline">{t("home.jourOver")}</p>
        <h1>{t("jr.title")}</h1>
        <p className="lead" style={{ marginTop: 16 }}>
          {t("jr.sub")}
        </p>
      </div>

      <div className="container" style={{ paddingBottom: 96 }}>
        <Reveal>
          <Link href={`/journal/${feat.slug}`} className="jr-feat">
            <div className="jr-feat-img">
              <img src={wb(feat.image)} alt={tr(feat.title)} />
            </div>
            <div className="jr-feat-body">
              <p className="jcard-meta">
                <span className="badge badge-new">{lang === "ru" ? "Свежее" : "Fresh"}</span>
                <span>{tr(feat.date)}</span>
                <span>
                  {tr(feat.read)} {t("jr.read")}
                </span>
              </p>
              <h2 className="sec-title" style={{ margin: "16px 0 14px", fontSize: "clamp(26px,3.4vw,38px)" }}>
                {tr(feat.title)}
              </h2>
              <p className="lead">{tr(feat.excerpt)}</p>
              <span className="sec-link" style={{ marginTop: 26, alignSelf: "flex-start" }}>
                {lang === "ru" ? "Читать статью" : "Read the article"}
              </span>
            </div>
          </Link>
        </Reveal>

        <Reveal className="jr-grid">
          {rest.map((a) => (
            <Link href={`/journal/${a.slug}`} className="jcard" key={a.slug}>
              <div className="jcard-img">
                <img src={wb(a.image)} alt={tr(a.title)} loading="lazy" />
              </div>
              <div className="jcard-body">
                <p className="jcard-meta">
                  <span>{tr(a.date)}</span>
                  <span>
                    {tr(a.read)} {t("jr.read")}
                  </span>
                </p>
                <p className="jcard-title">{tr(a.title)}</p>
                <p className="jcard-ex">{tr(a.excerpt)}</p>
              </div>
            </Link>
          ))}
        </Reveal>
      </div>
    </>
  );
}
