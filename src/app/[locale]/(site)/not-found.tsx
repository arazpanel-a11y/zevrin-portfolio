import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";

export default async function NotFound() {
  const t = await getTranslations("errors");
  return (
    <main className="mx-auto flex min-h-[65vh] max-w-3xl flex-col items-center justify-center px-5 py-20 text-center">
      <p className="font-mono text-7xl font-black tracking-tighter text-accent">404</p>
      <h1 className="mt-6 text-3xl font-bold text-foreground">{t("notFoundTitle")}</h1>
      <p className="mt-4 text-sm leading-8 text-muted-foreground">{t("notFoundDescription")}</p>
      <Link href="/" className="mt-8"><Button>{t("backHome")}</Button></Link>
    </main>
  );
}
