export const FEE = 35; // flat Tax & Packaging (matches the Figma: 338 + 35 = 373)
const money = (n) => Math.round(n * 100) / 100;

export function discountFor(promo, subtotal) {
  if (!promo || subtotal < Number(promo.min_spend || 0)) return 0;
  const v = Number(promo.value);
  const d = promo.type === 'percent' ? (subtotal * v) / 100 : v;
  return money(Math.min(d, subtotal));
}

export function priceLines(lines, promo) {
  const subtotal = money(lines.reduce((s, l) => s + l.unit_price * l.qty, 0));
  const discount = discountFor(promo, subtotal);
  const fee = lines.length ? FEE : 0;
  return { subtotal, discount, fee, total: money(subtotal - discount + fee) };
}
