import { NavLink } from 'react-router-dom';
import Icon from './Icon.jsx';
import { useCart } from '../context/CartContext.jsx';

const tabs = [
  ['/menu', 'home', 'Home'],
  ['/search', 'search', 'Search'],
  ['/cart', 'cart', 'Cart'],
  ['/profile', 'profile', 'Profile']
];

export default function BottomNav() {
  const { count } = useCart();
  return (
    <nav className="bottom-nav">
      {tabs.map(([to, icon, label]) => (
        <NavLink key={to} to={to} className={({ isActive }) => 'tab' + (isActive ? ' active' : '')}>
          <span className="tab-ico">
            <Icon name={icon} size={24} />
            {to === '/cart' && count > 0 && <b className="badge">{count}</b>}
          </span>
          <span>{label}</span>
        </NavLink>
      ))}
    </nav>
  );
}
