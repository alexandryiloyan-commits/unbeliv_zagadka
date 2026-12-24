"use client";

import React, { useState } from "react";
import { useLang } from "@/lib/i18n";
import { reviews, ratingAvg, ratingCount } from "@/lib/reviews";
import { Stars } from "@/components/Stars";
import { Reveal } from "@/components/Reveal";

export default function ReviewsPage() {
  const { t, tr, lang } = useLang();
  const [formOpen, setFormOpen] = useState(false);
  const [sent, setSent] = useState(false);
  const [name, setName] = useState("");
  const [text, setText] = useState("");

  return (
    <>
      <div className="page-head container">
        <p className="overline">{t("nav.reviews")}</p>
        <h1>{t("rev.title")}</h1>
        <p className="lead" style={{ marginTop: 16 }}>
          {t("rev.sub")}
        </p>
      </div>

      <div className="container" style={{ paddingBottom: 30 }}>
        <Reveal className="rev-sum">
          <div>
            <p className="rev-sum-v">{ratingAvg.toFixed(1).replace(".", lang === "ru" ? "," : ".")}</p>
          </div>
          <div>
            <Stars value={5} size={19} />
            <p className="rev-sum-l" style={{ marginTop: 8 }}>
              {t("rev.summary")}
            </p>
          </div>
          <button className="btn btn-outline" style={{ marginLeft: "auto" }} onClick={() => setFormOpen(!formOpen)}>
            {t("rev.write")}
          </button>
        </Reveal>

        {formOpen && (
          <Reveal className="ct-form-card" style={{ marginBottom: 50 }}>
            {sent ? (
              <p className="sub-ok">{t("rev.writeOk")}</p>
            ) : (
              <form
                className="ct-form"
                onSubmit={(e) => {
                  e.preventDefault();
                  if (name.trim() && text.trim()) setSent(true);
                }}
              >
                <input className="field" placeholder={t("ct.name")} value={name} onChange={(e) => setName(e.target.value)} />
                <textarea className="field" placeholder={t("ct.message")} value={text} onChange={(e) => setText(e.target.value)} />
                <button className="btn btn-gold" type="submit">
                  {t("rev.write")}
                </button>
              </form>
            )}
          </Reveal>
        )}
      </div>

      <section className="blk" style={{ paddingTop: 20 }}>
        <div className="container">
          <Reveal className="rev-grid">
            {reviews.map((r) => (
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
                  <span className="rprod">{tr(r.product)}</span>
                  <span className="rverified">
                    <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M4 12.5l5 5L20 6.5" />
                    </svg>
                    {t("rev.verified")}
                  </span>
                </div>
              </div>
            ))}
          </Reveal>
        </div>
      </section>
    </>
  );
}
