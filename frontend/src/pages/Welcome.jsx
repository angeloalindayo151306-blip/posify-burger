import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function Welcome() {
  const nav = useNavigate();
  const { user } = useAuth();
  return (
    <div className="screen bg-splash">
      <div className="splash">
        <img className="hero-logo" src="/images/logo.png" alt="POSify Burger" />
        <p className="tagline">Flame-grilled • Fresh • Fast</p>
        <button className="btn-white pulse" onClick={() => nav(user ? '/menu' : '/login')}>
          ORDER NOW <span aria-hidden="true">→</span>
        </button>
        <small className="welcome-foot">Pick up in minutes · Pay at the counter</small>
      </div>
    </div>
  );
}
