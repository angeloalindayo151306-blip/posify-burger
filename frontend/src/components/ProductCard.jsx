import { useNavigate } from 'react-router-dom';
import Icon from './Icon.jsx';
import { useCart } from '../context/CartContext.jsx';
import { money } from '../lib/utils.js';
import { toast } from './Toast.jsx';

export default function ProductCard({ p }) {
  const nav = useNavigate();
  const { add } = useCart();
  return (
    <div className="card glass" onClick={() => nav(`/product/${p.id}`)}>
      <div className="card-img">
        {p.tag && <span className="card-tag">{p.tag}</span>}
        <img src={p.image} alt={p.name} loading="lazy" />
      </div>
      <div className="card-info">
        <div className="card-name">{p.name}</div>
        <div className="card-bottom">
          <span className="card-price">{money(p.price)}</span>
          <button
            className="card-add"
            aria-label={`Add ${p.name}`}
            onClick={(e) => {
              e.stopPropagation();
              add(p);
              toast(`${p.name} added`);
            }}
          >
            <Icon name="plus" size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
