"use client";

import React from "react";
import Link from "next/link";
import { useLang } from "@/lib/i18n";
import { products, categories } from "@/lib/products";
import { reviews } from "@/lib/reviews";
import { articles } from "@/lib/journal";
import ProductCard from "@/components/ProductCard";
import { Reveal } from "@/components/Reveal";
import { Stars } from "@/components/Stars";
import SubscribeForm from "@/components/SubscribeForm";
import { wb } from "@/lib/base";

export default function Home() {
  const { t, tr, lang } = useLang();

  const bestsellers = products.filter((p) => p.badges.includes("bestseller")).slice(0, 4);
  const featuredReviews = reviews.slice(0, 3);
  const featuredArticles = articles.slice(0, 3);
  const catCount = (key: string) => products.filter((p) => p.cat === key).length;

  return (
    <>
      <section className="hero">
        <div className="hero-bg">
          <img src={wb("/images/hero.jpg")} alt="Анбеливибл Косметикс — люксовая декоративная косметика" />
        </div>
        <div className="container">
          <div className="hero-in">
            <p className="overline">{t("hero.overline")}</p>
            <h1>
              {t("hero.title1")}
              <br />
              <em className="gold-text">{t("hero.title2")}</em>
            </h1>
            <p className="hero-sub">{t("hero.subtitle")}</p>
            <div className="hero-cta">
              <Link href="/catalog" className="btn btn-gold">
                {t("hero.cta1")}
              </Link>
              <Link href="/about" className="btn btn-outline">
                {t("hero.cta2")}
              </Link>
            </div>
            <div className="hero-stats">
              <div>
                <p className="hstat-v">{t("hero.stat1v")}</p>
                <p className="hstat-l">{t("hero.stat1l")}</p>
              </div>
              <div>
                <p className="hstat-v">{t("hero.stat2v")}</p>
                <p className="hstat-l">{t("hero.stat2l")}</p>
              </div>
              <div>
                <p className="hstat-v">{t("hero.stat3v")}</p>
                <p className="hstat-l">{t("hero.stat3l")}</p>
              </div>
            </div>
          </div>
        </div>
        <div className="hero-scroll">{lang === "ru" ? "листайте" : "scroll"}</div>
      </section>

      <div className="marquee" aria-hidden>
        <div className="marquee-in">
          <span>{t("marquee.text")}</span>
          <span>{t("marquee.text")}</span>
        </div>
      </div>

      <section className="blk">
        <div className="container">
          <Reveal className="sec-head">
            <div>
              <p className="overline">{t("home.catOver")}</p>
              <h2 className="sec-title">{t("home.catTitle")}</h2>
            </div>
            <Link href="/catalog" className="sec-link">
              {t("home.viewAll")}
            </Link>
          </Reveal>
          <Reveal className="cat-grid">
            {categories.map((c) => (
              <Link key={c.key} href={`/catalog?cat=${c.key}`} className="cat-tile">
                <img src={wb(c.img)} alt={tr(c.label)} loading="lazy" />
                <div>
                  <p>{tr(c.label)}</p>
                  <span>
                    {catCount(c.key)} {t("cat.items")}
                  </span>
                </div>
              </Link>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="blk alt">
        <div className="container">
          <Reveal className="sec-head">
            <div>
              <p className="overline">{t("home.bestOver")}</p>
              <h2 className="sec-title">{t("home.bestTitle")}</h2>
            </div>
            <Link href="/catalog" className="sec-link">
              {t("home.viewAll")}
            </Link>
          </Reveal>
          <Reveal className="prod-grid">
            {bestsellers.map((p) => (
              <ProductCard key={p.slug} p={p} />
            ))}
          </Reveal>
        </div>
      </section>

      <section className="blk">
        <div className="container">
          <div className="abt-grid">
            <Reveal className="abt-img">
              <img src={wb("/images/about-atelier.jpg")} alt={t("home.aboutTitle")} loading="lazy" />
            </Reveal>
            <Reveal className="abt-txt">
              <p className="overline">{t("home.aboutOver")}</p>
              <h2 className="sec-title" style={{ margin: "14px 0 0" }}>
                {t("home.aboutTitle")}
              </h2>
              <p className="lead">{t("home.aboutP1")}</p>
              <p className="lead">{t("home.aboutP2")}</p>
              <Link href="/about" className="sec-link" style={{ display: "inline-block", marginTop: 28 }}>
                {t("home.aboutLink")}
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="blk alt">
        <div className="container">
          <Reveal className="sec-head">
            <div>
              <p className="overline">{t("home.ritOver")}</p>
              <h2 className="sec-title">{t("home.ritTitle")}</h2>
            </div>
            <Link href="/catalog?cat=face" className="sec-link">
              {t("hero.cta1")}
            </Link>
          </Reveal>
          <Reveal className="rit-grid">
            <div className="rit-card">
              <h3>{t("home.rit1t")}</h3>
              <p>{t("home.rit1d")}</p>
            </div>
            <div className="rit-card">
              <h3>{t("home.rit2t")}</h3>
              <p>{t("home.rit2d")}</p>
            </div>
            <div className="rit-card">
              <h3>{t("home.rit3t")}</h3>
              <p>{t("home.rit3d")}</p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="blk">
        <div className="container">
          <Reveal className="sec-head">
            <div>
              <p className="overline">{t("home.revOver")}</p>
              <h2 className="sec-title">{t("home.revTitle")}</h2>
            </div>
            <Link href="/reviews" className="sec-link">
              {t("home.revLink")}
            </Link>
          </Reveal>
          <Reveal className="rev-grid">
            {featuredReviews.map((r) => (
              <div className="rcard" key={r.id}>
                <div className="rcard-head">
                  <span className="rava">{r.name[0]}</span>
                  <div>
                    <p className="rname">{r.name}</p>
                    <p className="rcity">{tr(r.city)}</p>
                  </div>
                </div>
                <Stars value={r.rating} />
                <p className="rcard-text" style={{ marginTop: 12 }}>
                  {tr(r.text)}
                </p>
                <div className="rcard-foot">
                  <span className="rprod">{tr(r.product)}</span>
                  <span className="rdate">{tr(r.date)}</span>
                </div>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="blk alt">
        <div className="container">
          <Reveal className="sec-head">
            <div>
              <p className="overline">{t("home.jourOver")}</p>
              <h2 className="sec-title">{t("home.jourTitle")}</h2>
            </div>
            <Link href="/journal" className="sec-link">
              {t("home.viewAll")}
            </Link>
          </Reveal>
          <Reveal className="jr-grid">
            {featuredArticles.map((a) => (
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
      </section>

      <section className="blk">
        <div className="container">
          <Reveal className="sub-block">
            <h2>{t("sub.title")}</h2>
            <p className="lead">{t("sub.text")}</p>
            <SubscribeForm />
          </Reveal>
        </div>
      </section>
    </>
  );
}
