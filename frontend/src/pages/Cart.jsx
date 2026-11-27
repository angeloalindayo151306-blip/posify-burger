import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../components/Icon.jsx';
import { useCart } from '../context/CartContext.jsx';
import { useProducts } from '../hooks/useProducts.js';
import { api } from '../api.js';
import { money } from '../lib/utils.js';

export default function Cart() {
  const nav = useNavigate();
  const { items, setQty, remove, subtotal, discount, fee, total, promo, setPromo, count } = useCart();
  const { products } = useProducts();
  const [code, setCode] = useState('');
  const [msg, setMsg] = useState('');

  const imageOf = (i) => i.image || products?.find((x) => x.id === i.productId)?.image;

  const apply = async () => {
    if (!code.trim()) return;
    try {
      const p = await api('/promo/validate', { method: 'POST', body: { code, subtotal } });
      setPromo(p);
      setMsg(`${p.code} applied!`);
      setCode('');
    } catch (e) {
      setPromo(null);
      setMsg(e.message);
    }
  };

  return (
    <div className="page cart">
      <div className="topbar">
        <button className="back" onClick={() => nav(-1)} aria-label="Back">
          <Icon name="back" size={24} />
        </button>
        <h1>My Cart ({count} item{count === 1 ? '' : 's'})</h1>
        <span style={{ width: 44 }} />
      </div>

      {!items.length ? (
        <div className="empty-cart">
          <span className="empty-emoji">🍔</span>
          <p>Your cart is empty</p>
          <button className="btn-white" onClick={() => nav('/menu')}>Browse menu</button>
        </div>
      ) : (
        <>
          {items.map((i) => (
            <div className="row light" key={i.key}>
              <div className="row-name">
                <div className="thumb">
                  {imageOf(i) && <img src={imageOf(i)} alt="" />}
                </div>
                <div className="row-info">
                  <div className="row-title">{i.name}</div>
                  <div className="row-sub">{i.combo ? 'Large Combo (Fries & Drink)' : 'Regular'}</div>
                  <div className="row-price">{money((i.price + (i.combo ? i.comboPrice : 0)) * i.qty)}</div>
                </div>
              </div>
              <div className="row-ctrl">
                <div className="qty-pill">
                  <button onClick={() => setQty(i.key, i.qty - 1)} aria-label="Less"><Icon name="minus" size={16} /></button>
                  <span>{i.qty}</span>
                  <button onClick={() => setQty(i.key, i.qty + 1)} aria-label="More"><Icon name="plus" size={16} /></button>
                </div>
                <button className="trash" onClick={() => remove(i.key)} aria-label="Remove"><Icon name="trash" size={18} /></button>
              </div>
            </div>
          ))}

          <div className="promo">
            <input
              className="light-input"
              value={code}
              onChange={(e) => setCode(e.target.value.toUpperCase())}
              placeholder="ENTER PROMO CODE"
            />
            <button className="apply" onClick={apply}>APPLY</button>
          </div>
          {msg && <p className="promo-msg">{msg}</p>}

          <div className="totals light">
            <div className="line"><span>Subtotal</span><span>{money(subtotal)}</span></div>
            {discount > 0 && (
              <div className="line"><span>Discount ({promo.code})</span><span>-{money(discount)}</span></div>
            )}
            <div className="line"><span>Tax &amp; Packaging</span><span>{money(fee)}</span></div>
            <div className="line total"><span>TOTAL</span><span>{money(total)}</span></div>
          </div>

          <div className="cta-bar">
            <button className="btn-primary" onClick={() => nav('/checkout')}>Proceed to Checkout →</button>
          </div>
        </>
      )}
    </div>
  );
}
