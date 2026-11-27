import { useEffect, useRef } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import BottomNav from './BottomNav.jsx';

export default function Layout() {
  const { pathname } = useLocation();
  const ref = useRef(null);

  // every new page starts at the top, like a native app
  useEffect(() => {
    ref.current?.scrollTo({ top: 0 });
  }, [pathname]);

  return (
    <div className="screen bg-main">
      <div className="scroll" ref={ref}>
        <Outlet />
      </div>
      <BottomNav />
    </div>
  );
}
