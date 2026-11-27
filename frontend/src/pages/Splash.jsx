import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { loadProducts } from '../hooks/useProducts.js';

export default function Splash() {
  const nav = useNavigate();
  const { user } = useAuth();

  useEffect(() => {
    // warm up: preload backgrounds + menu data while the animation plays
    ['/images/bg-splash.png', '/images/bg-main.png'].forEach((src) => (new Image().src = src));
    loadProducts().catch(() => {});
    const t = setTimeout(() => nav(user ? '/menu' : '/welcome', { replace: true }), 2900);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="screen bg-splash">
      <div className="splash">
        <div className="logo-ring">
          <svg className="ring-svg" viewBox="0 0 200 200" fill="none" aria-hidden="true">
            <defs>
              <linearGradient id="ringGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#ffc233" />
                <stop offset="1" stopColor="#f5a300" />
              </linearGradient>
            </defs>
            <circle className="ring-track" cx="100" cy="100" r="94" />
            <circle className="ring-progress" cx="100" cy="100" r="94" pathLength="1" />
          </svg>
          <span className="ring-dot" aria-hidden="true" />
          <img className="hero-logo" src="/images/logo.png" alt="POSify Burger" />
        </div>
        <p className="tagline">Flame-grilled • Fresh • Fast</p>
        <small className="loading-text">Firing up the grill…</small>
      </div>
    </div>
  );
}
