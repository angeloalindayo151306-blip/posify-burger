import { Router } from 'express';
import { admin } from '../lib/supabase.js';

const r = Router();

r.get('/', async (req, res, next) => {
  try {
    let q = admin.from('products').select('*').eq('available', true).order('sort_order');
    if (req.query.category) q = q.eq('category', req.query.category);
    const { data, error } = await q;
    if (error) throw error;
    res.json(data);
  } catch (e) { next(e); }
});

r.get('/:id', async (req, res, next) => {
  try {
    const { data, error } = await admin.from('products').select('*').eq('id', req.params.id).maybeSingle();
    if (error) throw error;
    if (!data) return res.status(404).json({ error: 'Product not found' });
    res.json(data);
  } catch (e) { next(e); }
});

export default r;
