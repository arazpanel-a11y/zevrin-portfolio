import "server-only";
import {createServerClient} from "@supabase/ssr";
import {cookies} from "next/headers";
import type {Database} from "@/types/database";
import {getSupabaseEnv} from "@/config/env";
export async function createSupabaseServerClient(){const {url,publishableKey}=getSupabaseEnv();const store=await cookies();return createServerClient<Database>(url,publishableKey,{cookies:{getAll(){return store.getAll()},setAll(items){try{items.forEach(({name,value,options})=>store.set(name,value,options))}catch{}}}})}
