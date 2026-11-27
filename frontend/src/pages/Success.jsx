import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Loader from '../components/Loader.jsx';
import { api } from '../api.js';
import { money } from '../lib/utils.js';

export default function Success() {
  const { id } = useParams();
  const nav = useNavigate();
  const [o, setO] = useState(null);
  const [err, setErr] = useState('');

  useEffect(() => { api(`/orders/${id}`).then(setO).catch((e) => setErr(e.message)); }, [id]);

  if (err) return <p className="error">{err}</p>;
  if (!o) return <Loader />;

  return (
    <div className="page center">
      <div className="check">✓</div>
      <h1 className="pname">Order placed!</h1>
      <p className="success-note">We're firing up the grill for you, {o.customer_name}! 🔥</p>

      <div className="totals light ticket">
        <div className="ticket-head">
          <span className="order-no">#{String(o.order_no).padStart(4, '0')}</span>
          <span className="type-badge">{o.order_type}</span>
        </div>
        {o.order_items.map((i) => (
          <div className="line" key={i.id}>
            <span>{i.qty}× {i.name}</span>
            <span>{money(i.unit_price * i.qty)}</span>
          </div>
        ))}
        <div className="line total"><span>TOTAL</span><span>{money(o.total)}</span></div>
      </div>

      <p className="hint">Pay at the counter when your order is ready.</p>
      <button className="btn-primary" onClick={() => nav('/menu')}>Back to menu</button>
    </div>
  );
}
