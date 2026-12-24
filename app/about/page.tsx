"use client";

import React from "react";
import Link from "next/link";
import { useLang } from "@/lib/i18n";
import { Reveal } from "@/components/Reveal";
import { wb } from "@/lib/base";

export default function AboutPage() {
  const { t, lang } = useLang();

  const team = [
    { img: "/images/founder.jpg", name: { ru: "Алиса Верещагина", en: "Alisa Vereshchagina" }, role: t("ab.team1r") },
    { img: "/images/team-mua.jpg", name: { ru: "Ева Линдт", en: "Eva Lindt" }, role: t("ab.team2r") },
    { img: "/images/team-chem.jpg", name: { ru: "Марк Гольдман", en: "Mark Goldman" }, role: t("ab.team3r") },
  ];

  return (
    <>
      <div className="ab-hero container">
        <Reveal>
          <p className="overline">{t("ab.over")}</p>
          <h1>
            <span className="gold-text">{t("ab.title")}</span>
          </h1>
        </Reveal>
        <Reveal className="ab-quote" delay={120}>
          {t("ab.quote")}
          <p className="ab-quote-by">{t("ab.quoteBy")}</p>
        </Reveal>
        <Reveal className="numbers" delay={200}>
          <div className="num">
            <p className="num-v">{t("ab.num1v")}</p>
            <p className="num-l">{t("ab.num1l")}</p>
          </div>
          <div className="num">
            <p className="num-v">{t("ab.num2v")}</p>
            <p className="num-l">{t("ab.num2l")}</p>
          </div>
          <div className="num">
            <p className="num-v">{t("ab.num3v")}</p>
            <p className="num-l">{t("ab.num3l")}</p>
          </div>
          <div className="num">
            <p className="num-v">{t("ab.num4v")}</p>
            <p className="num-l">{t("ab.num4l")}</p>
          </div>
        </Reveal>
      </div>

      <section className="blk">
        <div className="container">
          <div className="abt-grid">
            <Reveal className="abt-txt">
              <p className="overline">{lang === "ru" ? "Как всё началось" : "How it started"}</p>
              <p className="lead" style={{ marginTop: 20 }}>
                {t("ab.p1")}
              </p>
              <p className="lead">{t("ab.p2")}</p>
              <p className="lead">{t("ab.p3")}</p>
            </Reveal>
            <Reveal className="abt-img" delay={120}>
              <img src={wb("/images/about-atelier.jpg")} alt={t("ab.title")} loading="lazy" />
            </Reveal>
          </div>
        </div>
      </section>

      <section className="blk alt">
        <div className="container">
          <Reveal className="sec-head">
            <div>
              <p className="overline">{t("ab.valOver")}</p>
              <h2 className="sec-title">{t("ab.valTitle")}</h2>
            </div>
          </Reveal>
          <Reveal className="val-grid">
            <div className="val-card">
              <h3>{t("ab.val1t")}</h3>
              <p>{t("ab.val1d")}</p>
            </div>
            <div className="val-card">
              <h3>{t("ab.val2t")}</h3>
              <p>{t("ab.val2d")}</p>
            </div>
            <div className="val-card">
              <h3>{t("ab.val3t")}</h3>
              <p>{t("ab.val3d")}</p>
            </div>
            <div className="val-card">
              <h3>{t("ab.val4t")}</h3>
              <p>{t("ab.val4d")}</p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="blk">
        <div className="container">
          <Reveal className="sec-head">
            <div>
              <p className="overline">{t("ab.teamOver")}</p>
              <h2 className="sec-title">{t("ab.teamTitle")}</h2>
            </div>
          </Reveal>
          <Reveal className="team-grid">
            {team.map((m, i) => (
              <div className="team-card" key={i}>
                <img src={wb(m.img)} alt={lang === "ru" ? m.name.ru : m.name.en} loading="lazy" />
                <p className="team-name">{lang === "ru" ? m.name.ru : m.name.en}</p>
                <p className="team-role">{m.role}</p>
              </div>
            ))}
          </Reveal>
          <Reveal style={{ textAlign: "center", marginTop: 60 }}>
            <Link href="/catalog" className="btn btn-gold">
              {t("hero.cta1")}
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
