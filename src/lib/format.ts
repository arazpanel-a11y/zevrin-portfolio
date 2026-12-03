import type { AppLocale } from "@/i18n/routing";

export function formatDate(
  value: string | Date,
  locale: AppLocale,
  options: Intl.DateTimeFormatOptions = { dateStyle: "medium" },
) {
  return new Intl.DateTimeFormat(locale === "fa" ? "fa-IR" : "en-GB", options).format(
    new Date(value),
  );
}

export function formatNumber(value: number, locale: AppLocale) {
  return new Intl.NumberFormat(locale === "fa" ? "fa-IR" : "en-GB").format(value);
}

export function formatTime(value: string | Date, locale: AppLocale) {
  return new Intl.DateTimeFormat(locale === "fa" ? "fa-IR" : "en-GB", {
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(value));
}
