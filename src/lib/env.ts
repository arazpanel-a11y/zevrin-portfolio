import { z } from "zod";

const publicEnvironmentSchema = z.object({
  NEXT_PUBLIC_SITE_URL: z.url().default("https://zevrin.site"),
});

const parsed = publicEnvironmentSchema.safeParse({
  NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL,
});

if (!parsed.success) {
  throw new Error(`Invalid public environment configuration: ${parsed.error.message}`);
}

export const publicEnv = parsed.data;
