import { useAuth } from '../context/AuthContext.jsx';

export default function Header() {
  const { user } = useAuth();
  const first = user?.name?.split(' ')[0];
  return (
    <header className="app-header">
      <div className="brand">
        <img src="/images/logo.png" alt="POSify Burger" />
        <span>POSify Burger</span>
      </div>
      <div className="hello">
        <small>{user ? 'Welcome back' : 'Hungry?'}</small>
        <b>{first || 'Guest'}</b>
      </div>
    </header>
  );
}
