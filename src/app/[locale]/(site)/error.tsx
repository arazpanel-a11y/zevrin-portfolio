"use client";

import { useLocale, useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";

export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  const t = useTranslations("errors");
  const locale = useLocale();

  return (
    <main className="mx-auto flex min-h-[65vh] max-w-3xl flex-col items-center justify-center px-5 py-20 text-center" dir={locale === "fa" ? "rtl" : "ltr"}>
      <p className="eyebrow mb-5">ZEVRIN / ERROR</p>
      <h1 className="text-3xl font-bold text-foreground">{t("title")}</h1>
      <p className="mt-4 max-w-lg text-sm leading-8 text-muted-foreground">{t("description")}</p>
      <Button className="mt-8" onClick={reset}>{t("retry")}</Button>
    </main>
  );
}
