import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { routing, type AppLocale } from "@/i18n/routing";

/**
 * Resolve and register the locale at the route boundary.
 * With Next.js Cache Components, every page/layout that relies on next-intl
 * request context must establish the locale before rendering translated content.
 */
export async function setLocaleFromParams(
  params: Promise<{ locale: string }>,
): Promise<AppLocale> {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);
  return locale as AppLocale;
}
