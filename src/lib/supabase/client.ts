"use client";
import {createBrowserClient} from "@supabase/ssr";
import type {Database} from "@/types/database";
import {getSupabaseEnv} from "@/config/env";
export function createSupabaseBrowserClient(){const {url,publishableKey}=getSupabaseEnv();return createBrowserClient<Database>(url,publishableKey)}
