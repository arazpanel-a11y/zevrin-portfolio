import { ArrowDown, ArrowUpLeft, ArrowUpRight, Sparkles } from "lucide-react";
import { getTranslations } from "next-intl/server";
import type { AppLocale } from "@/i18n/routing";
import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/motion/reveal";

export async function Hero({ locale }: { locale: AppLocale }) {
  const t = await getTranslations({ locale, namespace: "home" });
  const isPersian = locale === "fa";
  const Arrow = isPersian ? ArrowUpLeft : ArrowUpRight;

  return (
    <section className="hero-section relative isolate overflow-hidden">
      <div className="hero-grid absolute inset-0 -z-20" aria-hidden="true" />
      <div className="hero-glow absolute -z-10" aria-hidden="true" />
      <div className="mx-auto grid min-h-[min(780px,calc(100svh-76px))] max-w-7xl items-center gap-12 px-5 py-20 sm:px-8 lg:grid-cols-[1.08fr_0.92fr] lg:gap-8 lg:py-24">
        <div className="relative z-10 max-w-3xl">
          <Reveal>
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-border bg-surface/75 px-3.5 py-2 text-[11px] font-semibold tracking-[0.12em] text-muted-foreground backdrop-blur-xl">
              <span className="size-1.5 rounded-full bg-accent shadow-[0_0_14px_var(--accent)]" />
              {t("eyebrow")}
            </div>
          </Reveal>
          <Reveal delay={0.06}>
            <h1 className="max-w-4xl text-balance text-[clamp(3.2rem,8vw,6.7rem)] font-bold leading-[1.12] tracking-[-0.055em] text-foreground">
              <span className="block">{t("titleLine1")}</span>
              <span className="block">{t("titleLine2")}</span>
              <span className="hero-accent block">{t("titleAccent")}</span>
            </h1>
          </Reveal>
          <Reveal delay={0.13}>
            <p className="mt-7 max-w-xl text-pretty text-sm leading-8 text-muted-foreground sm:text-base sm:leading-9">
              {t("description")}
            </p>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Link href="/projects">
                <Button size="lg" className="gap-3">
                  {t("viewProjects")} <Arrow size={17} aria-hidden="true" />
                </Button>
              </Link>
              <Link href="/contact">
                <Button variant="secondary" size="lg">{t("contact")}</Button>
              </Link>
            </div>
          </Reveal>
          <Reveal delay={0.28}>
            <div className="mt-16 flex items-center gap-3 text-[11px] text-muted-foreground">
              <span className="grid size-8 place-items-center rounded-full border border-border bg-surface/70">
                <ArrowDown size={14} aria-hidden="true" />
              </span>
              <span>{t("scroll")}</span>
            </div>
          </Reveal>
        </div>

        <div className="hero-art relative mx-auto flex aspect-square w-full max-w-[540px] items-center justify-center" aria-hidden="true">
          <div className="hero-orbit hero-orbit-one" aria-hidden="true" />
          <div className="hero-orbit hero-orbit-two" aria-hidden="true" />
          <div className="hero-orb" aria-hidden="true">
            <div className="hero-orb-core" />
            <div className="hero-orb-highlight" />
          </div>
          <div className="hero-art-label hero-art-label-top">
            <Sparkles size={14} aria-hidden="true" />
            <span>IDEAS / SYSTEMS / STORIES</span>
          </div>
          <div className="hero-art-label hero-art-label-bottom">
            <span className="hero-art-dot" />
            <span>DESIGNED TO FEEL DIFFERENT</span>
          </div>
          <div className="hero-art-index" aria-hidden="true">Z<span>.</span></div>
        </div>
      </div>
      <div className="hero-bottom-line mx-auto max-w-7xl px-5 sm:px-8" aria-hidden="true" />
    </section>
  );
}
