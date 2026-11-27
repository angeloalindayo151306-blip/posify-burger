import { useEffect, useState } from 'react';

export const toast = (msg) => window.dispatchEvent(new CustomEvent('toast', { detail: msg }));

export function Toaster() {
  const [t, setT] = useState(null);

  useEffect(() => {
    let timer;
    const h = (e) => {
      setT({ msg: e.detail, id: Date.now() });
      clearTimeout(timer);
      timer = setTimeout(() => setT(null), 1900);
    };
    window.addEventListener('toast', h);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('toast', h);
    };
  }, []);

  return t ? (
    <div key={t.id} className="toast" role="status" aria-live="polite">
      {t.msg}
    </div>
  ) : null;
}
