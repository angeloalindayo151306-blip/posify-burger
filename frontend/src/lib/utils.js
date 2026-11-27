export const money = (n) =>
  new Intl.NumberFormat('en-PH', { style: 'currency', currency: 'PHP' }).format(Number(n) || 0);

export const CATS = [
  ['burger', 'Burger'],
  ['combo', 'Combos'],
  ['sides', 'Sides & Fries'],
  ['beverage', 'Beverages']
];

export function filterProducts(list, q) {
  const s = q.trim().toLowerCase();
  if (!s) return list;
  return list.filter((p) =>
    [p.name, p.description, p.category, p.tag].join(' ').toLowerCase().includes(s)
  );
}

export function discountFor(promo, subtotal) {
  if (!promo || subtotal < Number(promo.min_spend || 0)) return 0;
  const v = Number(promo.value);
  const d = promo.type === 'percent' ? (subtotal * v) / 100 : v;
  return Math.round(Math.min(d, subtotal) * 100) / 100;
}
