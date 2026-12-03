import {z} from "zod";
const publicSchema=z.object({
  NEXT_PUBLIC_SITE_URL:z.string().url().default("http://localhost:3000"),
  NEXT_PUBLIC_SUPABASE_URL:z.string().url().optional().or(z.literal("")),
  NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY:z.string().optional(),
});
export const publicEnv=publicSchema.parse({
  NEXT_PUBLIC_SITE_URL:process.env.NEXT_PUBLIC_SITE_URL,
  NEXT_PUBLIC_SUPABASE_URL:process.env.NEXT_PUBLIC_SUPABASE_URL,
  NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY:process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
});
export function hasSupabaseEnv(){return Boolean(publicEnv.NEXT_PUBLIC_SUPABASE_URL&&publicEnv.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY)}
export function getSupabaseEnv(){if(!hasSupabaseEnv())throw new Error("Supabase environment variables are not configured.");return {url:publicEnv.NEXT_PUBLIC_SUPABASE_URL!,publishableKey:publicEnv.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!}}
