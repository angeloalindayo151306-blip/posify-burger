import { createClient } from '@supabase/supabase-js';

const opts = { auth: { persistSession: false, autoRefreshToken: false } };

// full access, server only
export const admin = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY, opts);
// used only to verify user passwords on login
export const anon = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_ANON_KEY, opts);
