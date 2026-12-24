"use client";

import React, { useState } from "react";
import { useLang } from "@/lib/i18n";
import { Reveal } from "@/components/Reveal";
import SubscribeForm from "@/components/SubscribeForm";

export default function ContactsPage() {
  const { t, lang } = useLang();
  const [sent, setSent] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState("");

  return (
    <>
      <div className="page-head container">
        <p className="overline">{t("nav.contacts")}</p>
        <h1>{t("ct.title")}</h1>
        <p className="lead" style={{ marginTop: 16 }}>
          {t("ct.sub")}
        </p>
      </div>

      <div className="container ct-grid">
        <Reveal>
          <div className="ct-item">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.4">
              <path d="M12 21s-7-5.5-7-11a7 7 0 0 1 14 0c0 5.5-7 11-7 11Z" />
              <circle cx="12" cy="10" r="2.6" />
            </svg>
            <div>
              <h3>{t("ct.boutique")}</h3>
              <p>{t("ct.address")}</p>
              <p style={{ color: "var(--muted)", fontSize: 13, marginTop: 4 }}>{t("ct.mapHint")}</p>
            </div>
          </div>

          <div className="ct-item">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.4">
              <circle cx="12" cy="12" r="8.5" />
              <path d="M12 7v5.4l3.4 2" />
            </svg>
            <div>
              <h3>{lang === "ru" ? "Часы работы" : "Opening hours"}</h3>
              <p>{t("ct.hours")}</p>
            </div>
          </div>

          <div className="ct-item">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.4">
              <path d="M5 4h4l1.6 4.2-2.1 1.6a12.8 12.8 0 0 0 5.7 5.7l1.6-2.1L20 15v4a1.8 1.8 0 0 1-2 1.8C10.3 20 4 13.7 3.2 6a1.8 1.8 0 0 1 1.8-2Z" />
            </svg>
            <div>
              <h3>{lang === "ru" ? "Телефон" : "Phone"}</h3>
              <p>
                <a href="tel:+74951204567">{t("ct.phone")}</a>
              </p>
            </div>
          </div>

          <div className="ct-item">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.4">
              <rect x="3.5" y="5.5" width="17" height="13" rx="2.5" />
              <path d="m4.5 7 7.5 6 7.5-6" />
            </svg>
            <div>
              <h3>E-mail</h3>
              <p>
                <a href="mailto:hello@unbelivible.ru">{t("ct.email")}</a>
              </p>
            </div>
          </div>

          <div className="ct-item">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.4">
              <path d="M7.5 10.5 4 9l1-4 15 7-15 7-1-4 3.5-1.5m0-3.5v3.5c5 .4 8.5-.8 11-3.5" />
            </svg>
            <div>
              <h3>{t("ct.socials")}</h3>
              <p style={{ display: "flex", gap: 16 }}>
                <a href="#">Instagram</a>
                <a href="#">TikTok</a>
                <a href="#">Pinterest</a>
                <a href="#">YouTube</a>
              </p>
            </div>
          </div>

          <div className="map-art">
            <div className="pin">
              <i />
              <span>{lang === "ru" ? "Столешников, 14" : "Stoleshnikov, 14"}</span>
            </div>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <div className="ct-form-card">
            {sent ? (
              <p className="sub-ok">{t("ct.sendOk")}</p>
            ) : (
              <>
                <h2>{t("ct.formTitle")}</h2>
                <p>{t("ct.formText")}</p>
                <form
                  className="ct-form"
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (name.trim() && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) && msg.trim()) setSent(true);
                  }}
                >
                  <input className="field" placeholder={t("ct.name")} value={name} onChange={(e) => setName(e.target.value)} />
                  <input
                    className="field"
                    type="email"
                    placeholder={t("ct.emailField")}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                  <textarea className="field" placeholder={t("ct.message")} value={msg} onChange={(e) => setMsg(e.target.value)} />
                  <button className="btn btn-gold" type="submit">
                    {t("ct.send")}
                  </button>
                </form>
              </>
            )}
          </div>

          <div id="delivery" className="ct-form-card" style={{ marginTop: 26 }}>
            <h2>{t("ct.delivery")}</h2>
            <ul className="dlv-list" style={{ marginTop: 18 }}>
              <li>{t("ct.d1")}</li>
              <li>{t("ct.d2")}</li>
              <li>{t("ct.d3")}</li>
              <li>{t("ct.d4")}</li>
            </ul>
          </div>

          <div className="sub-block" style={{ marginTop: 26, padding: "48px 26px" }}>
            <h2 style={{ fontSize: 26 }}>{t("sub.title")}</h2>
            <p className="lead" style={{ marginBottom: 26 }}>
              {t("sub.text")}
            </p>
            <SubscribeForm />
          </div>
        </Reveal>
      </div>
    </>
  );
}
