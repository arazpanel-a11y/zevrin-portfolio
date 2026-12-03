import { ArrowUpLeft, ArrowUpRight, Layers3, Orbit, Workflow } from "lucide-react";
import { getTranslations } from "next-intl/server";
import type { AppLocale } from "@/i18n/routing";
import { Link } from "@/i18n/navigation";
import { Hero } from "@/components/home/hero";
import { Reveal } from "@/components/motion/reveal";
import { EmptyState } from "@/components/ui/empty-state";
import { Button } from "@/components/ui/button";
import { projects } from "@/content";

export async function HomeContent({ locale }: { locale: AppLocale }) {
  const t = await getTranslations({ locale, namespace: "home" });
  const isPersian = locale === "fa";
  const Arrow = isPersian ? ArrowUpLeft : ArrowUpRight;
  const publishedProjects = projects.filter((project) => project.status === "published" && project.featured);

  return (
    <>
      <Hero locale={locale} />

      <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
        <Reveal>
          <div className="mb-10 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="eyebrow mb-4">01 / {t("selectedWork")}</p>
              <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">{t("selectedWork")}</h2>
              <p className="mt-4 text-sm leading-8 text-muted-foreground">{t("selectedWorkDescription")}</p>
            </div>
            <Link href="/projects" className="inline-flex items-center gap-2 text-sm font-semibold text-foreground transition-colors hover:text-accent">
              {t("exploreProjects")} <Arrow size={16} aria-hidden="true" />
            </Link>
          </div>
        </Reveal>
        {publishedProjects.length === 0 ? (
          <EmptyState title={t("emptyProjects")} description={t("selectedWorkDescription")} icon={Layers3} />
        ) : (
          <div className="grid gap-5 md:grid-cols-2">
            {publishedProjects.map((project) => {
              const title = locale === "fa" ? project.title.fa : project.title.en;
              const summary = locale === "fa" ? project.summary.fa : project.summary.en;
              return (
                <article key={project.slug} className="rounded-3xl border border-border bg-surface p-6">
                  <h3 className="text-xl font-semibold">{title || project.title.en || project.title.fa}</h3>
                  <p className="mt-3 text-sm text-muted-foreground">{summary || project.summary.en || project.summary.fa}</p>
                </article>
              );
            })}
          </div>
        )}
      </section>

      <section className="border-y border-border bg-surface/45">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-24 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:py-32">
          <Reveal>
            <p className="eyebrow mb-4">02 / {t("approachLabel")}</p>
            <h2 className="text-balance text-3xl font-bold leading-tight tracking-tight text-foreground sm:text-4xl">{t("principleTitle")}</h2>
            <p className="mt-5 max-w-lg text-sm leading-8 text-muted-foreground">{t("principleDescription")}</p>
          </Reveal>
          <div className="grid gap-3 sm:grid-cols-3">
            <Reveal delay={0.04}>
              <div className="approach-card">
                <span className="approach-icon"><Orbit size={20} aria-hidden="true" /></span>
                <span className="mt-8 block text-sm font-semibold">{t("pillDesign")}</span>
                <span className="mt-2 block text-xs text-muted-foreground">01</span>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="approach-card">
                <span className="approach-icon"><Workflow size={20} aria-hidden="true" /></span>
                <span className="mt-8 block text-sm font-semibold">{t("pillEngineering")}</span>
                <span className="mt-2 block text-xs text-muted-foreground">02</span>
              </div>
            </Reveal>
            <Reveal delay={0.16}>
              <div className="approach-card">
                <span className="approach-icon"><Layers3 size={20} aria-hidden="true" /></span>
                <span className="mt-8 block text-sm font-semibold">{t("pillExperiments")}</span>
                <span className="mt-2 block text-xs text-muted-foreground">03</span>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
        <Reveal>
          <div className="cta-panel flex flex-col gap-8 rounded-[2rem] p-8 sm:p-12 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <p className="eyebrow mb-4">03 / {t("nextStep")}</p>
              <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">{t("contact")}</h2>
              <p className="mt-4 text-sm leading-8 text-muted-foreground">{t("description")}</p>
            </div>
            <Link href="/contact">
              <Button size="lg" className="shrink-0 gap-3">{t("contact")} <Arrow size={17} aria-hidden="true" /></Button>
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
