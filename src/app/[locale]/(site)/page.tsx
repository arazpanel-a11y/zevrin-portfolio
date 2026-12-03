import { HomeContent } from "@/components/home/home-content";
import { setLocaleFromParams } from "@/i18n/locale";

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const locale = await setLocaleFromParams(params);
  return <HomeContent locale={locale} />;
}
