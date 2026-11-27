import { Router } from 'express';
import { getPromo } from '../lib/promo.js';

const r = Router();

r.post('/validate', async (req, res, next) => {
  try {
    const promo = await getPromo(req.body.code);
    if (!promo) return res.status(404).json({ error: 'Invalid or expired promo code' });
    if (Number(req.body.subtotal || 0) < Number(promo.min_spend)) {
      return res.status(400).json({ error: `Minimum spend of ₱${promo.min_spend} required` });
    }
    res.json(promo);
  } catch (e) { next(e); }
});

export default r;
