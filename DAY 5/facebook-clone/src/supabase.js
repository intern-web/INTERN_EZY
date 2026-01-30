import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://ixckpgenpiminbmwywfc.supabase.co";

// ✅ USE THIS (Publishable key)
const supabaseAnonKey = "sb_publishable_fActcgVYVKHeldhkl8yepw_OghC0GOJ";

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
