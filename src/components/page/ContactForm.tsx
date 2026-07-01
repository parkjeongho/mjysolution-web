"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { COMPANY } from "@/config/company";

/**
 * B2B inquiry form. No backend is wired yet, so on submit we compose a
 * pre-filled email to the company inbox (mailto) — reliable for a static
 * deploy and easy to swap for an API route later.
 */
export function ContactForm() {
  const t = useTranslations("contactForm");
  const [sent, setSent] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const body = [
      `${t("company")}: ${data.get("company")}`,
      `${t("name")}: ${data.get("name")}`,
      `${t("email")}: ${data.get("email")}`,
      `${t("phone")}: ${data.get("phone")}`,
      `${t("interest")}: ${data.get("interest")}`,
      "",
      `${data.get("message")}`,
    ].join("\n");
    const subject = `[Inquiry] ${data.get("company") || ""}`.trim();
    window.location.href = `mailto:${COMPANY.email}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  const field =
    "mt-2 w-full rounded-lg border border-paper-200 bg-white px-4 py-3 text-[15px] text-ink outline-none transition focus:border-gold focus:ring-2 focus:ring-gold/20";
  const label = "text-sm font-medium text-ink";

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className={label} htmlFor="company">
            {t("company")} *
          </label>
          <input id="company" name="company" required className={field} />
        </div>
        <div>
          <label className={label} htmlFor="name">
            {t("name")} *
          </label>
          <input id="name" name="name" required className={field} />
        </div>
        <div>
          <label className={label} htmlFor="email">
            {t("email")} *
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            className={field}
          />
        </div>
        <div>
          <label className={label} htmlFor="phone">
            {t("phone")}
          </label>
          <input id="phone" name="phone" className={field} />
        </div>
      </div>
      <div>
        <label className={label} htmlFor="interest">
          {t("interest")}
        </label>
        <select id="interest" name="interest" className={field}>
          <option>{t("interestProducts")}</option>
          <option>{t("interestDatacenter")}</option>
          <option>{t("interestTechnology")}</option>
          <option>{t("interestPartnership")}</option>
          <option>{t("interestOther")}</option>
        </select>
      </div>
      <div>
        <label className={label} htmlFor="message">
          {t("message")} *
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          className={field}
        />
      </div>
      <button
        type="submit"
        className="inline-flex items-center gap-2 rounded-full bg-ink px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-ink-700"
      >
        {t("submit")}
      </button>
      {sent && <p className="text-sm text-gold-deep">{t("sent")}</p>}
    </form>
  );
}
