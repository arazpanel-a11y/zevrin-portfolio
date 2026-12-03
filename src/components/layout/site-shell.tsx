import type { ReactNode } from "react";
import { getTranslations } from "next-intl/server";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";

export async function SiteShell({ children }: { children: ReactNode }) {
  const t = await getTranslations("actions");

  return (
    <div id="top" className="min-h-screen">
      <a href="#main-content" className="skip-link">{t("skipToContent")}</a>
      <Header />
      <main id="main-content" tabIndex={-1} className="min-h-[65vh] outline-none">
        {children}
      </main>
      <Footer />
    </div>
  );
}
