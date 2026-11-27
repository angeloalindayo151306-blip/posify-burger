import { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import Icon from '../components/Icon.jsx';
import { useCart } from '../context/CartContext.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { api } from '../api.js';
import { money } from '../lib/utils.js';

export default function Checkout() {
  const nav = useNavigate();
  const { user } = useAuth();
  const { items, promo, clear, subtotal, discount, fee, total } = useCart();
  const [name, setName] = useState(user?.name || '');
  const [phone, setPhone] = useState('');
  const [orderType, setOrderType] = useState('take-out');
  const [notes, setNotes] = useState('');
  const [busy, setBusy] = useState(false);
  const [placed, setPlaced] = useState(false);
  const [err, setErr] = useState('');

  if (!items.length && !placed) return <Navigate to="/cart" replace />;

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setErr('');
    try {
      const order = await api('/orders', {
        method: 'POST',
        body: {
          items: items.map((i) => ({ productId: i.productId, combo: i.combo, qty: i.qty })),
          promoCode: promo?.code,
          customerName: name, phone, orderType, notes
        }
      });
      setPlaced(true);
      clear();
      nav(`/success/${order.id}`, { replace: true });
    } catch (e2) {
      setErr(e2.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <form className="page" onSubmit={submit}>
      <div className="topbar">
        <button type="button" className="back" onClick={() => nav(-1)} aria-label="Back">
          <Icon name="back" size={24} />
        </button>
        <h1>Checkout</h1>
        <span style={{ width: 44 }} />
      </div>

      <div className="panel">
        <label className="label">NAME</label>
        <input className="input" value={name} autoComplete="name" onChange={(e) => setName(e.target.value)} required />

        <label className="label">PHONE</label>
        <input className="input" type="tel" value={phone} autoComplete="tel" placeholder="09xx xxx xxxx" onChange={(e) => setPhone(e.target.value)} required />

        <label className="label">ORDER TYPE</label>
        <div className="pills">
          <button type="button" className={'pill' + (orderType === 'take-out' ? ' on' : '')} onClick={() => setOrderType('take-out')}>
            <span className="pill-title">Take-out</span>
            <span className="pill-sub">Pick up at counter</span>
          </button>
          <button type="button" className={'pill' + (orderType === 'dine-in' ? ' on' : '')} onClick={() => setOrderType('dine-in')}>
            <span className="pill-title">Dine-in</span>
            <span className="pill-sub">Eat here</span>
          </button>
        </div>

        <label className="label">NOTES (optional)</label>
        <input className="input" value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="No pickles, extra sauce…" />
      </div>

      <div className="totals light" style={{ marginTop: 16 }}>
        {items.map((i) => (
          <div className="sum-line" key={i.key}>
            <span>{i.qty}× {i.name}{i.combo ? ' (Combo)' : ''}</span>
            <span>{money((i.price + (i.combo ? i.comboPrice : 0)) * i.qty)}</span>
          </div>
        ))}
        <div className="sum-sep" />
        <div className="line"><span>Subtotal</span><span>{money(subtotal)}</span></div>
        {discount > 0 && <div className="line"><span>Discount</span><span>-{money(discount)}</span></div>}
        <div className="line"><span>Tax &amp; Packaging</span><span>{money(fee)}</span></div>
        <div className="line total"><span>TOTAL</span><span>{money(total)}</span></div>
      </div>

      <p className="pay-note">💵 Payment: cash at the counter</p>
      {err && <p className="error">{err}</p>}

      <div className="cta-bar">
        <button className="btn-primary" disabled={busy}>
          {busy ? 'Placing order…' : `Place Order • ${money(total)}`}
        </button>
      </div>
    </form>
  );
}
