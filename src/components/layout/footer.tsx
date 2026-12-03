import { ArrowUp } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";

export async function Footer() {
  const t = await getTranslations("footer");
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border/80">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 py-8 sm:px-8 md:flex-row md:items-center md:justify-between">
        <div>
          <Link href="/" className="text-sm font-black tracking-[0.16em] text-foreground">ZEVRIN<span className="text-accent">.</span></Link>
          <p className="mt-2 text-xs leading-6 text-muted-foreground">{t("note")}</p>
        </div>
        <div className="flex items-center justify-between gap-5 text-xs text-muted-foreground md:justify-end">
          <span>© {year} ZEVRIN. {t("copyright")}</span>
          <a href="#top" className="inline-flex items-center gap-2 transition-colors hover:text-foreground">
            {t("backToTop")} <ArrowUp size={14} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
