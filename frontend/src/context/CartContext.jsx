import { createContext, useContext, useEffect, useState } from 'react';
import { discountFor } from '../lib/utils.js';

const Ctx = createContext(null);
export const useCart = () => useContext(Ctx);
const FEE = 35;

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => JSON.parse(localStorage.getItem('posify_cart') || '[]'));
  const [promo, setPromo] = useState(null);

  useEffect(() => localStorage.setItem('posify_cart', JSON.stringify(items)), [items]);

  const add = (p, { combo = false, qty = 1 } = {}) => {
    const key = `${p.id}:${combo ? 'combo' : 'regular'}`;
    setItems((prev) => {
      const found = prev.find((i) => i.key === key);
      if (found) return prev.map((i) => (i.key === key ? { ...i, qty: i.qty + qty } : i));
      return [
        ...prev,
        {
          key, productId: p.id, name: p.name, image: p.image,
          price: Number(p.price), comboPrice: Number(p.combo_upgrade_price || 0), combo, qty
        }
      ];
    });
  };

  const setQty = (key, qty) =>
    setItems((prev) => prev.map((i) => (i.key === key ? { ...i, qty } : i)).filter((i) => i.qty > 0));
  const remove = (key) => setItems((prev) => prev.filter((i) => i.key !== key));
  const clear = () => { setItems([]); setPromo(null); };

  const count = items.reduce((s, i) => s + i.qty, 0);
  const subtotal = items.reduce((s, i) => s + (i.price + (i.combo ? i.comboPrice : 0)) * i.qty, 0);
  const discount = discountFor(promo, subtotal);
  const fee = items.length ? FEE : 0;
  const total = subtotal - discount + fee;

  return (
    <Ctx.Provider value={{ items, promo, setPromo, add, setQty, remove, clear, count, subtotal, discount, fee, total }}>
      {children}
    </Ctx.Provider>
  );
}
