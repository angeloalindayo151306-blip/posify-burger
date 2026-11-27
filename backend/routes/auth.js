import { Router } from 'express';
import { admin, anon } from '../lib/supabase.js';
import { requireAuth } from '../lib/auth.js';

const r = Router();
const shape = (u) => ({ id: u.id, email: u.email, name: u.user_metadata?.name || u.email.split('@')[0] });

async function signIn(email, password) {
  const { data, error } = await anon.auth.signInWithPassword({ email, password });
  if (error) return null;
  return { token: data.session.access_token, user: shape(data.user) };
}

r.post('/register', async (req, res, next) => {
  try {
    const { name, email, password } = req.body;
    if (!email || !password || password.length < 6) {
      return res.status(400).json({ error: 'Valid email and a password of 6+ characters are required' });
    }
    const { error } = await admin.auth.admin.createUser({
      email, password, email_confirm: true, user_metadata: { name: name || '' }
    });
    if (error) return res.status(400).json({ error: error.message });
    const session = await signIn(email, password);
    res.status(201).json(session);
  } catch (e) { next(e); }
});

r.post('/login', async (req, res, next) => {
  try {
    const session = await signIn(req.body.email, req.body.password);
    if (!session) return res.status(401).json({ error: 'Wrong email or password' });
    res.json(session);
  } catch (e) { next(e); }
});

r.get('/me', requireAuth, (req, res) => res.json(shape(req.user)));

export default r;
