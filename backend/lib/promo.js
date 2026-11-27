import { admin } from './supabase.js';

export async function getPromo(code) {
  if (!code) return null;
  const { data, error } = await admin
    .from('promo_codes')
    .select('*')
    .eq('code', String(code).trim().toUpperCase())
    .eq('active', true)
    .maybeSingle();
  if (error) throw error;
  return data;
}
