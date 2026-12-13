import { createClient } from "@supabase/supabase-js";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!url || !anonKey) {
  console.warn("Variabel NEXT_PUBLIC_SUPABASE_URL dan NEXT_PUBLIC_SUPABASE_ANON_KEY belum diatur.");
}

export const supabase = createClient(
  url || "https://missing-supabase-url.invalid",
  anonKey || "missing-supabase-anon-key",
);

export const MEDIA_BUCKET = "nafas-digital-media";
