import { SectionPage } from "@/components/sections/section-page";
import { setLocaleFromParams } from "@/i18n/locale";

export default async function AssistantPage({ params }: { params: Promise<{ locale: string }> }) {
  const locale = await setLocaleFromParams(params);
  return <SectionPage locale={locale} namespace="assistant" />;
}
