import type { ReactNode } from "react";
import { setLocaleFromParams } from "@/i18n/locale";
import { SiteShell } from "@/components/layout/site-shell";

export default async function PublicSiteLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const locale = await setLocaleFromParams(params);
  return <SiteShell locale={locale}>{children}</SiteShell>;
}
