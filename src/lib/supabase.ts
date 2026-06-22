import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "https://placeholder-url.supabase.co";
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "placeholder-anon-key";

if (supabaseUrl.includes("placeholder-url") || supabaseAnonKey === "placeholder-anon-key") {
  console.warn(
    "Supabase configuration: Using placeholder credentials. Connect your live Supabase instance in .env.local for dynamic database actions."
  );
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
