// Configuration publique Supabase de WA-RELANCE.
// La clé publishable/anon peut être utilisée dans le navigateur.
// Ne jamais placer ici une clé secrète ou service_role.
const SUPABASE_URL = "https://hzqektzuuxftfxlwdbrj.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_fYIkuQ4CFU6EaiqBy01iqg_kOBmMHC6";

if (!window.supabase || typeof window.supabase.createClient !== "function") {
  throw new Error("La bibliothèque Supabase n'a pas pu être chargée.");
}

const supabaseClient = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_ANON_KEY,
  {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
      detectSessionInUrl: true
    }
  }
);
