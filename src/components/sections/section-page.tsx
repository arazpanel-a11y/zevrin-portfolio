import { getTranslations } from "next-intl/server";
import type { AppLocale } from "@/i18n/routing";
import { EmptyState } from "@/components/ui/empty-state";
import { Reveal } from "@/components/motion/reveal";
import { FileSearch } from "lucide-react";

export async function SectionPage({
  namespace,
  locale,
}: {
  locale: AppLocale;
  namespace: "about" | "projects" | "skills" | "resume" | "blog" | "assistant" | "contact";
}) {
  const t = await getTranslations({ locale, namespace: `sections.${namespace}` });

  return (
    <div className="mx-auto w-full max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
      <Reveal>
        <div className="mb-12 max-w-3xl">
          <p className="eyebrow mb-5">ZEVRIN / {namespace.toUpperCase()}</p>
          <h1 className="text-balance text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            {t("title")}
          </h1>
          <p className="mt-6 max-w-2xl text-sm leading-8 text-muted-foreground sm:text-base">
            {t("description")}
          </p>
        </div>
      </Reveal>
      <Reveal delay={0.08}>
        <EmptyState title={t("empty")} icon={FileSearch} />
      </Reveal>
    </div>
  );
}
