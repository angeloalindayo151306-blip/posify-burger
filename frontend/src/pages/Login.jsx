import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { toast } from '../components/Toast.jsx';

export default function Login() {
  const nav = useNavigate();
  const { login, register } = useAuth();
  const [mode, setMode] = useState('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setErr('');
    try {
      if (mode === 'login') await login(email, password);
      else await register(name, email, password);
      nav('/menu', { replace: true });
    } catch (e2) {
      setErr(e2.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="screen bg-splash">
      <form className="scroll login" onSubmit={submit}>
        <div className="brand big">
          <img src="/images/logo.png" alt="" />
          <span>POSify Burger</span>
        </div>

        <div className="panel">
          <h1 className="welcome-title">
            {mode === 'login' ? 'Welcome back!' : 'Join POSify Burger'}
          </h1>
          <p className="sub">
            {mode === 'login'
              ? 'Sign in to earn Flame Points & track orders'
              : 'Create an account to earn Flame Points'}
          </p>

          {mode === 'register' && (
            <>
              <label className="label">NAME</label>
              <input className="input" value={name} autoComplete="name" onChange={(e) => setName(e.target.value)} required />
            </>
          )}

          <label className="label">EMAIL</label>
          <input className="input" type="email" value={email} autoComplete="email" placeholder="you@email.com" onChange={(e) => setEmail(e.target.value)} required />

          <div className="label split">
            <span>PASSWORD</span>
            <button type="button" className="link" onClick={() => toast('Password reset coming soon')}>
              Forgot Password?
            </button>
          </div>
          <div className="pw-wrap">
            <input
              className="input"
              type={show ? 'text' : 'password'}
              minLength={6}
              value={password}
              autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
              placeholder="At least 6 characters"
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <button type="button" className="pw-toggle" onClick={() => setShow(!show)}>
              {show ? 'Hide' : 'Show'}
            </button>
          </div>

          {err && <p className="error">{err}</p>}

          <button className="btn-white wide" disabled={busy}>
            {busy ? 'Please wait…' : mode === 'login' ? 'Continue →' : 'Create account →'}
          </button>
        </div>

        <button type="button" className="link" onClick={() => nav('/menu')}>
          Skip for now (Order as Guest)
        </button>
        <button type="button" className="link dim" onClick={() => setMode(mode === 'login' ? 'register' : 'login')}>
          {mode === 'login' ? 'New here? Create an account' : 'Already have an account? Sign in'}
        </button>

        <div className="or"><span>OR CONTINUE WITH</span></div>
        <div className="social">
          <button type="button" onClick={() => toast('Apple sign-in coming soon')}>APPLE</button>
          <button type="button" onClick={() => toast('Google sign-in coming soon')}>GOOGLE</button>
        </div>
      </form>
    </div>
  );
}
