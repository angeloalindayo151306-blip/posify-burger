import { Router } from 'express';
import { admin } from '../lib/supabase.js';
import { getPromo } from '../lib/promo.js';
import { priceLines } from '../lib/pricing.js';
import { requireAuth } from '../lib/auth.js';

const r = Router();

// Create order (guest or signed-in). Prices are ALWAYS recomputed from the database.
r.post('/', async (req, res, next) => {
  try {
    const { items, promoCode, customerName, phone, orderType = 'take-out', notes = '' } = req.body;

    if (!Array.isArray(items) || !items.length) return res.status(400).json({ error: 'Cart is empty' });
    if (!customerName?.trim() || !phone?.trim()) return res.status(400).json({ error: 'Name and phone are required' });
    if (!['dine-in', 'take-out'].includes(orderType)) return res.status(400).json({ error: 'Invalid order type' });

    const ids = [...new Set(items.map((i) => i.productId))];
    const { data: products, error: pErr } = await admin.from('products').select('*').in('id', ids).eq('available', true);
    if (pErr) throw pErr;
    const map = new Map(products.map((p) => [p.id, p]));

    const lines = [];
    for (const i of items) {
      const p = map.get(i.productId);
      const qty = Math.floor(Number(i.qty));
      if (!p || !(qty > 0) || qty > 50) return res.status(400).json({ error: `Invalid item: ${i.productId}` });
      const combo = Boolean(i.combo) && p.combo_upgrade_price != null;
      lines.push({
        product_id: p.id,
        name: combo ? `${p.name} (Large Combo)` : p.name,
        unit_price: Number(p.price) + (combo ? Number(p.combo_upgrade_price) : 0),
        combo,
        qty
      });
    }

    const promo = await getPromo(promoCode);
    if (promoCode && !promo) return res.status(400).json({ error: 'Invalid promo code' });
    const totals = priceLines(lines, promo);

    const { data: order, error: oErr } = await admin
      .from('orders')
      .insert({
        user_id: req.user?.id || null,
        customer_name: customerName.trim(),
        phone: phone.trim(),
        order_type: orderType,
        notes,
        promo_code: totals.discount > 0 ? promo.code : null,
        ...totals
      })
      .select()
      .single();
    if (oErr) throw oErr;

    const { error: iErr } = await admin.from('order_items').insert(lines.map((l) => ({ ...l, order_id: order.id })));
    if (iErr) {
      await admin.from('orders').delete().eq('id', order.id);
      throw iErr;
    }
    res.status(201).json(order);
  } catch (e) { next(e); }
});

// My order history
r.get('/mine', requireAuth, async (req, res, next) => {
  try {
    const { data, error } = await admin
      .from('orders')
      .select('*, order_items(*)')
      .eq('user_id', req.user.id)
      .order('created_at', { ascending: false })
      .limit(20);
    if (error) throw error;
    res.json(data);
  } catch (e) { next(e); }
});

// One order (used by the success screen)
r.get('/:id', async (req, res, next) => {
  try {
    const { data, error } = await admin.from('orders').select('*, order_items(*)').eq('id', req.params.id).maybeSingle();
    if (error) throw error;
    if (!data) return res.status(404).json({ error: 'Order not found' });
    res.json(data);
  } catch (e) { next(e); }
});

export default r;
