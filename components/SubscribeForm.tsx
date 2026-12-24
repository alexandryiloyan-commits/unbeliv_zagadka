"use client";

import React, { useState } from "react";
import { useLang } from "@/lib/i18n";

export default function SubscribeForm({ compact = false }: { compact?: boolean }) {
  const { t } = useLang();
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "ok" | "err">("idle");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim());
    if (!valid) {
      setState("err");
      return;
    }
    setState("ok");
    setEmail("");
  };

  return (
    <div className={`sub-form ${compact ? "sub-compact" : ""}`}>
      {state === "ok" ? (
        <p className="sub-ok">{t("sub.ok")}</p>
      ) : (
        <>
          <form className="sub-row" onSubmit={submit} noValidate>
            <input
              type="email"
              className="field"
              placeholder={t("sub.placeholder")}
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setState("idle");
              }}
              aria-label={t("sub.placeholder")}
            />
            <button type="submit" className="btn btn-gold">
              {t("sub.btn")}
            </button>
          </form>
          {state === "err" && <p className="sub-err">{t("sub.err")}</p>}
          {!compact && <p className="sub-note">{t("sub.small")}</p>}
        </>
      )}
    </div>
  );
}
