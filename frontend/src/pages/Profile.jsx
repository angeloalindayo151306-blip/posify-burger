import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../components/Icon.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { api } from '../api.js';
import { money } from '../lib/utils.js';

export default function Profile() {
  const nav = useNavigate();
  const { user, logout } = useAuth();
  const [orders, setOrders] = useState([]);

  useEffect(() => { if (user) api('/orders/mine').then(setOrders).catch(() => {}); }, [user]);

  if (!user) {
    return (
      <div className="page center">
        <div className="avatar"><Icon name="profile" size={64} /></div>
        <h1 className="pname" style={{ color: '#fff' }}>Hi, Guest!</h1>
        <p className="sub" style={{ margin: '0 0 8px' }}>Sign in to earn Flame Points &amp; track orders.</p>
        <button className="btn-white" onClick={() => nav('/login')}>Sign in</button>
      </div>
    );
  }

  const points = orders.reduce((s, o) => s + Math.floor(Number(o.total) / 10), 0);

  return (
    <div className="page">
      <div className="profile-head">
        <div className="avatar"><Icon name="profile" size={64} /></div>
        <h1 className="pname">{user.name}</h1>
        <p>{user.email}</p>
      </div>

      <div className="stats">
        <div className="stat glass"><b>🔥 {points}</b><span>Flame Points</span></div>
        <div className="stat glass"><b>{orders.length}</b><span>Orders</span></div>
      </div>

      <p className="section">Recent orders</p>
      {!orders.length && <p className="empty">No orders yet. Your first burger is waiting 🍔</p>}
      {orders.map((o) => (
        <div className="row light" key={o.id}>
          <div>
            <b>#{String(o.order_no).padStart(4, '0')}</b>
            <div className="order-meta">
              <span className="status">{o.status}</span>
              <span className="small">
                {new Date(o.created_at).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' })}
              </span>
            </div>
          </div>
          <b>{money(o.total)}</b>
        </div>
      ))}

      <button className="btn-glass logout" onClick={() => { logout(); nav('/welcome'); }}>
        Log out
      </button>
    </div>
  );
}
