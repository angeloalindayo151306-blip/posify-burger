import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Icon from '../components/Icon.jsx';
import Loader from '../components/Loader.jsx';
import { toast } from '../components/Toast.jsx';
import { useProducts } from '../hooks/useProducts.js';
import { useCart } from '../context/CartContext.jsx';
import { money } from '../lib/utils.js';

export default function Product() {
  const { id } = useParams();
  const nav = useNavigate();
  const { add } = useCart();
  const { products, loading } = useProducts();
  const [combo, setCombo] = useState(false);
  const [qty, setQty] = useState(1);

  if (loading) return <Loader />;
  const p = products.find((x) => x.id === id);
  if (!p) return <p className="empty">Product not found.</p>;

  const hasCombo = p.combo_upgrade_price != null;
  const unit = Number(p.price) + (combo && hasCombo ? Number(p.combo_upgrade_price) : 0);

  return (
    <div className="page product">
      <button className="back" onClick={() => nav(-1)} aria-label="Back">
        <Icon name="back" size={24} />
      </button>

      <div className="hero-card glass">
        <img src={p.image} alt={p.name} />
      </div>

      <div className="ptitle">
        <h1 className="pname">{p.name}</h1>
        <div className="pprice">{money(p.price)}</div>
      </div>
      <small className="sku">#{p.sku} {p.tag && `• ${p.tag}`}</small>
      <p className="pdesc">{p.description}</p>
      <hr />

      {hasCombo && (
        <>
          <p className="section">Select Combo Option</p>
          <div className="pills">
            <button className={'pill' + (!combo ? ' on' : '')} onClick={() => setCombo(false)}>
              <span className="pill-title">Regular</span>
              <span className="pill-sub">Burger only</span>
            </button>
            <button className={'pill' + (combo ? ' on' : '')} onClick={() => setCombo(true)}>
              <span className="pill-title">Large Combo</span>
              <span className="pill-sub">Fries &amp; Drink · +{money(p.combo_upgrade_price)}</span>
            </button>
          </div>
        </>
      )}

      <div className="qty-row">
        <p className="section">Quantity</p>
        <div className="stepper">
          <button onClick={() => setQty(Math.max(1, qty - 1))} aria-label="Less">
            <Icon name="minus" size={18} />
          </button>
          <b>{qty}</b>
          <button onClick={() => setQty(qty + 1)} aria-label="More">
            <Icon name="plus" size={18} />
          </button>
        </div>
      </div>

      <div className="cta-bar">
        <button
          className="btn-primary"
          onClick={() => {
            add(p, { combo: combo && hasCombo, qty });
            toast('Added to cart');
            nav('/cart');
          }}
        >
          Add to Cart • {money(unit * qty)}
        </button>
      </div>
    </div>
  );
}
