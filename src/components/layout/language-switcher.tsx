"use client";

import { Languages } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import type { AppLocale } from "@/i18n/routing";
import { Button } from "@/components/ui/button";

export function LanguageSwitcher() {
  const locale = useLocale() as AppLocale;
  const t = useTranslations("actions");
  const pathname = usePathname();
  const router = useRouter();
  const nextLocale: AppLocale = locale === "fa" ? "en" : "fa";

  function switchLocale() {
    const suffix = typeof window === "undefined" ? "" : `${window.location.search}${window.location.hash}`;
    router.replace(`${pathname}${suffix}`, { locale: nextLocale, scroll: false });
  }

  return (
    <Button
      variant="ghost"
      size="sm"
      className="gap-2 px-3"
      onClick={switchLocale}
      aria-label={t("changeLanguage")}
      title={t("changeLanguage")}
    >
      <Languages size={16} aria-hidden="true" />
      <span className="font-mono text-[11px] font-bold tracking-wider">
        {nextLocale.toUpperCase()}
      </span>
    </Button>
  );
}
