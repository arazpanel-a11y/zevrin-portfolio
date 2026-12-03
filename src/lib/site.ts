import { publicEnv } from "@/lib/env";

export const siteConfig = {
  name: "ZEVRIN",
  url: publicEnv.NEXT_PUBLIC_SITE_URL,
  defaultLocale: "fa" as const,
  locales: ["fa", "en"] as const,
  accent: "#E5484D",
};

export function absoluteUrl(path = "") {
  return new URL(path, siteConfig.url).toString();
}
