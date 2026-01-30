import { createClient } from "@supabase/supabase-js";

// ✅ Your real Supabase project URL
const supabaseUrl = "https://fzvxhhowhpsdgofigwbs.supabase.co";

// ✅ Your publishable key (safe for frontend)
const supabaseKey = "sb_publishable_hMdsEx4ngongmcAezvYSmQ_fzwN5Rri";

export const supabase = createClient(
  supabaseUrl,
  supabaseKey
);
