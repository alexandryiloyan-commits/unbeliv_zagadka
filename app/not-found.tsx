"use client";

import React from "react";
import Link from "next/link";
import { useLang } from "@/lib/i18n";

export default function NotFound() {
  const { t } = useLang();
  return (
    <div className="nf">
      <div className="container">
        <h1>404</h1>
        <p>{t("404.text")}</p>
        <Link href="/" className="btn btn-gold">
          {t("404.home")}
        </Link>
      </div>
    </div>
  );
}
