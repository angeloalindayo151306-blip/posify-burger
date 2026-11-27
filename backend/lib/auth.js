import { admin } from './supabase.js';

export async function optionalAuth(req, _res, next) {
  try {
    const h = req.headers.authorization || '';
    const token = h.startsWith('Bearer ') ? h.slice(7) : null;
    if (token) {
      const { data } = await admin.auth.getUser(token);
      if (data?.user) req.user = data.user;
      else req.badToken = true;
    }
  } catch { /* treat as guest */ }
  next();
}

export function requireAuth(req, res, next) {
  if (!req.user) return res.status(401).json({ error: 'Please sign in' });
  next();
}
