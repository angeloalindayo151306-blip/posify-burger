import { createContext, useContext, useEffect, useState } from 'react';
import { api } from '../api.js';

const Ctx = createContext(null);
export const useAuth = () => useContext(Ctx);

export function AuthProvider({ children }) {
  const [auth, setAuth] = useState(() => JSON.parse(localStorage.getItem('posify_auth') || 'null'));

  const save = (a) => {
    setAuth(a);
    if (a) localStorage.setItem('posify_auth', JSON.stringify(a));
    else localStorage.removeItem('posify_auth');
  };

  useEffect(() => {
    const expired = () => save(null);
    window.addEventListener('auth-expired', expired);
    return () => window.removeEventListener('auth-expired', expired);
  }, []);

  const login = async (email, password) => save(await api('/auth/login', { method: 'POST', body: { email, password } }));
  const register = async (name, email, password) =>
    save(await api('/auth/register', { method: 'POST', body: { name, email, password } }));

  return (
    <Ctx.Provider value={{ user: auth?.user || null, login, register, logout: () => save(null) }}>
      {children}
    </Ctx.Provider>
  );
}
