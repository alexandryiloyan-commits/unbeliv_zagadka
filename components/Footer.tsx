"use client";

import React from "react";
import Link from "next/link";
import { useLang } from "@/lib/i18n";
import SubscribeForm from "@/components/SubscribeForm";

export default function Footer() {
  const { t, lang } = useLang();
  const year = new Date().getFullYear();

  return (
    <footer className="ftr">
      <div className="container ftr-grid">
        <div className="ftr-brand">
          <p className="brand-name ftr-logo">
            {lang === "ru" ? (
              <>
                Анбеливибл <span className="brand-light">Косметикс</span>
              </>
            ) : (
              <>
                Unbelivible <span className="brand-light">Cosmetics</span>
              </>
            )}
          </p>
          <p className="ftr-tag">{t("footer.tag")}</p>
          <div className="ftr-soc">
            <a href="#" aria-label="Instagram">
              <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.4">
                <rect x="3.5" y="3.5" width="17" height="17" rx="4.5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
              </svg>
            </a>
            <a href="#" aria-label="TikTok">
              <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.4">
                <path d="M14 4v9.5a4 4 0 1 1-3.4-4M14 4c.4 2.6 2.1 4.4 4.8 4.6" />
              </svg>
            </a>
            <a href="#" aria-label="Pinterest">
              <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.4">
                <circle cx="12" cy="12" r="8.5" />
                <path d="M12 7.5c-2 0-3.4 1.4-3.4 3.1 0 1.1.6 1.9 1.3 2.2M12.6 7.5c1.7.2 2.8 1.4 2.8 3 0 1.9-1.2 3.6-2.8 3.6-.7 0-1.3-.4-1.4-1M11.4 10.7 9.7 17" />
              </svg>
            </a>
            <a href="#" aria-label="YouTube">
              <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.4">
                <rect x="3" y="6" width="18" height="12" rx="3.5" />
                <path d="M10.5 9.7v4.6l4-2.3-4-2.3Z" fill="currentColor" stroke="none" />
              </svg>
            </a>
          </div>
        </div>

        <div className="ftr-col">
          <p className="ftr-h">{t("footer.shop")}</p>
          <Link href="/catalog">{t("nav.catalog")}</Link>
          <Link href="/catalog?filter=bestseller">{t("footer.best")}</Link>
          <Link href="/catalog?filter=new">{t("footer.new")}</Link>
          <Link href="/catalog">{t("footer.gifts")}</Link>
        </div>

        <div className="ftr-col">
          <p className="ftr-h">{t("footer.brand")}</p>
          <Link href="/about">{t("footer.about")}</Link>
          <Link href="/journal">{t("nav.journal")}</Link>
          <Link href="/reviews">{t("nav.reviews")}</Link>
          <Link href="/contacts">{t("footer.contacts")}</Link>
        </div>

        <div className="ftr-col">
          <p className="ftr-h">{t("footer.help")}</p>
          <Link href="/contacts#delivery">{t("footer.delivery")}</Link>
          <Link href="/contacts#delivery">{t("footer.return")}</Link>
          <Link href="/contacts">{t("footer.cert")}</Link>
        </div>

        <div className="ftr-sub">
          <p className="ftr-h">{t("sub.title")}</p>
          <SubscribeForm compact />
        </div>
      </div>

      <div className="container ftr-bottom">
        <span>© {year} {t("brand.name")}. {t("footer.rights")}.</span>
        <span className="ftr-pay">
          <i>Visa</i>
          <i>Mastercard</i>
          <i>МИР</i>
          <i>Apple&nbsp;Pay</i>
        </span>
        <span className="ftr-made">{t("footer.made")}</span>
      </div>
    </footer>
  );
}
