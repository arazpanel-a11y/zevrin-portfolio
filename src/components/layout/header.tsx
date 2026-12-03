"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import { CommandPalette } from "@/components/layout/command-palette";
import { LanguageSwitcher } from "@/components/layout/language-switcher";
import { ThemeToggle } from "@/components/layout/theme-toggle";

const navItems = [
  { key: "about", href: "/about" },
  { key: "projects", href: "/projects" },
  { key: "skills", href: "/skills" },
  { key: "resume", href: "/resume" },
  { key: "blog", href: "/blog" },
  { key: "assistant", href: "/assistant" },
] as const;

export function Header() {
  const t = useTranslations("navigation");
  const actions = useTranslations("actions");
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return;
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setMobileOpen(false);
    }
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [mobileOpen]);

  return (
    <header className="site-header sticky top-0 z-50 border-b border-border/70 bg-background/78 backdrop-blur-2xl">
      <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
        <Link href="/" className="group inline-flex items-center gap-2.5" aria-label={`ZEVRIN — ${t("home")}`}>
          <span className="brand-mark grid size-9 place-items-center rounded-xl text-sm font-black text-white">Z</span>
          <span className="text-[15px] font-black tracking-[0.16em] text-foreground">ZEVRIN<span className="text-accent">.</span></span>
        </Link>

        <nav aria-label={t("primary")} className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => {
            const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.key}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`nav-link rounded-full px-3 py-2 text-[13px] transition-colors ${active ? "text-foreground" : "text-muted-foreground hover:text-foreground"}`}
              >
                {t(item.key)}
                {active ? <span className="nav-active-dot" aria-hidden="true" /> : null}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-1.5">
          <CommandPalette />
          <LanguageSwitcher />
          <ThemeToggle />
          <Link href="/contact" className="hidden lg:block">
            <Button size="sm" className="ms-1 gap-2">
              {t("contact")} <ArrowUpRight size={14} aria-hidden="true" />
            </Button>
          </Link>
          <Button
            variant="secondary"
            size="icon"
            className="lg:hidden"
            onClick={() => setMobileOpen((value) => !value)}
            aria-label={mobileOpen ? actions("closeMenu") : actions("openMenu")}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
          >
            {mobileOpen ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
          </Button>
        </div>
      </div>

      <nav
        id="mobile-navigation"
        aria-label={t("mobile")}
        hidden={!mobileOpen}
        className="border-t border-border bg-background px-5 py-4 lg:hidden"
      >
          <div className="mx-auto grid max-w-7xl gap-1">
            <Link
              href="/"
              onClick={() => setMobileOpen(false)}
              className={`rounded-xl px-4 py-3 text-sm ${pathname === "/" ? "bg-surface text-foreground" : "text-muted-foreground"}`}
            >
              {t("home")}
            </Link>
            {navItems.map((item) => (
              <Link
                key={item.key}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`rounded-xl px-4 py-3 text-sm ${pathname.startsWith(item.href) ? "bg-surface text-foreground" : "text-muted-foreground"}`}
              >
                {t(item.key)}
              </Link>
            ))}
            <Link
              href="/contact"
              onClick={() => setMobileOpen(false)}
              className="rounded-xl bg-accent px-4 py-3 text-sm font-semibold text-white"
            >
              {t("contact")}
            </Link>
          </div>
      </nav>
    </header>
  );
}
