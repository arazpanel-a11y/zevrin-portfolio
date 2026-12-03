"use client";

import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { Command } from "cmdk";
import {
  ArrowUpRight,
  BookOpen,
  BriefcaseBusiness,
  Command as CommandIcon,
  FileText,
  Download,
  Home,
  Languages,
  Moon,
  Search,
  Sun,
  UserRound,
  WandSparkles,
  X,
} from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useTheme } from "next-themes";
import { usePathname, useRouter } from "@/i18n/navigation";
import type { AppLocale } from "@/i18n/routing";
import { Button } from "@/components/ui/button";

const navigationCommands = [
  { key: "home", href: "/", icon: Home },
  { key: "about", href: "/about", icon: UserRound },
  { key: "projects", href: "/projects", icon: BriefcaseBusiness },
  { key: "skills", href: "/skills", icon: WandSparkles },
  { key: "resume", href: "/resume", icon: FileText },
  { key: "blog", href: "/blog", icon: BookOpen },
  { key: "assistant", href: "/assistant", icon: Search },
  { key: "contact", href: "/contact", icon: ArrowUpRight },
] as const;


const subscribeToMountState = () => () => undefined;
const getMountedSnapshot = () => true;
const getServerMountedSnapshot = () => false;

export function CommandPalette() {
  const t = useTranslations("command");
  const nav = useTranslations("navigation");
  const locale = useLocale() as AppLocale;
  const pathname = usePathname();
  const router = useRouter();
  const { resolvedTheme, setTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const mounted = useSyncExternalStore(subscribeToMountState, getMountedSnapshot, getServerMountedSnapshot);


  const runNavigation = useCallback(
    (href: string) => {
      router.push(href);
      setOpen(false);
    },
    [router],
  );

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen((current) => !current);
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const switchLocale = () => {
    const nextLocale: AppLocale = locale === "fa" ? "en" : "fa";
    const query = typeof window === "undefined" ? "" : window.location.search;
    router.replace(`${pathname}${query}`, { locale: nextLocale, scroll: false });
    setOpen(false);
  };

  const isDark = mounted && resolvedTheme === "dark";

  return (
    <>
      <Button
        variant="secondary"
        size="sm"
        className="hidden min-w-36 justify-between gap-4 rounded-xl px-3 text-muted-foreground sm:inline-flex"
        onClick={() => setOpen(true)}
        aria-label={t("title")}
        aria-keyshortcuts="Control+K Meta+K"
      >
        <span className="flex items-center gap-2">
          <Search size={15} aria-hidden="true" />
          <span className="text-xs">{t("title")}</span>
        </span>
        <kbd className="rounded-md border border-border bg-background px-1.5 py-0.5 font-mono text-[10px]">Ctrl/⌘ K</kbd>
      </Button>
      <Button
        variant="ghost"
        size="icon"
        className="sm:hidden"
        onClick={() => setOpen(true)}
        aria-label={t("title")}
      >
        <Search size={18} aria-hidden="true" />
      </Button>

      <Dialog.Root open={open} onOpenChange={setOpen}>
        <Dialog.Portal>
          <Dialog.Overlay className="command-overlay fixed inset-0 z-[100] bg-black/65 backdrop-blur-sm" />
          <Dialog.Content className="command-content fixed left-1/2 top-[12vh] z-[101] w-[calc(100%-2rem)] max-w-xl -translate-x-1/2 overflow-hidden rounded-3xl border border-border bg-popover shadow-2xl focus:outline-none">
            <div className="flex items-center justify-between border-b border-border px-5 py-4">
              <div>
                <Dialog.Title className="text-sm font-bold text-foreground">{t("title")}</Dialog.Title>
                <Dialog.Description className="mt-1 text-xs text-muted-foreground">{t("hint")}</Dialog.Description>
              </div>
              <Dialog.Close asChild>
                <Button variant="ghost" size="icon" aria-label={t("close")}>
                  <X size={17} aria-hidden="true" />
                </Button>
              </Dialog.Close>
            </div>

            <Command label={t("title")} className="command-root">
              <div className="flex items-center gap-3 border-b border-border px-5">
                <Search size={17} className="shrink-0 text-muted-foreground" aria-hidden="true" />
                <Command.Input
                  autoFocus
                  placeholder={t("placeholder")}
                  className="h-14 w-full bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground"
                />
              </div>
              <Command.List className="max-h-[min(55vh,420px)] overflow-y-auto p-2">
                <Command.Empty className="px-4 py-10 text-center text-sm text-muted-foreground">
                  {t("empty")}
                </Command.Empty>
                <Command.Group heading={t("navigation")} className="command-group">
                  {navigationCommands.map(({ key, href, icon: Icon }) => (
                    <Command.Item
                      key={key}
                      value={`${nav(key)} ${href}`}
                      onSelect={() => runNavigation(href)}
                      className="command-item"
                    >
                      <Icon size={17} aria-hidden="true" />
                      <span>{nav(key)}</span>
                      <ArrowUpRight size={14} className="ms-auto opacity-45" aria-hidden="true" />
                    </Command.Item>
                  ))}
                </Command.Group>
                <Command.Separator className="my-2 h-px bg-border" />
                <Command.Group heading={t("actions")} className="command-group">
                  <Command.Item
                    value={locale === "fa" ? t("switchToEnglish") : t("switchToPersian")}
                    onSelect={switchLocale}
                    className="command-item"
                  >
                    <Languages size={17} aria-hidden="true" />
                    <span>{locale === "fa" ? t("switchToEnglish") : t("switchToPersian")}</span>
                  </Command.Item>
                  <Command.Item
                    value={t("themeDark") + " " + t("themeLight")}
                    onSelect={() => {
                      setTheme(isDark ? "light" : "dark");
                      setOpen(false);
                    }}
                    className="command-item"
                  >
                    {isDark ? <Sun size={17} aria-hidden="true" /> : <Moon size={17} aria-hidden="true" />}
                    <span>{isDark ? t("themeLight") : t("themeDark")}</span>
                  </Command.Item>
                  <Command.Item
                    value={t("viewResume")}
                    onSelect={() => runNavigation("/resume")}
                    className="command-item"
                  >
                    <FileText size={17} aria-hidden="true" />
                    <span>{t("viewResume")}</span>
                  </Command.Item>
                  <Command.Item value={t("downloadResume")} disabled className="command-item opacity-45">
                    <Download size={17} aria-hidden="true" />
                    <span>{t("downloadResume")}</span>
                  </Command.Item>
                </Command.Group>
              </Command.List>
            </Command>
            <div className="flex items-center justify-between border-t border-border px-5 py-3 text-[11px] text-muted-foreground">
              <span className="flex items-center gap-2"><CommandIcon size={13} aria-hidden="true" /> ZEVRIN</span>
              <span>{t("close")} · Esc</span>
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </>
  );
}
