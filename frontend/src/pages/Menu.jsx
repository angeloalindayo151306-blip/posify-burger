import { useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import Header from '../components/Header.jsx';
import SearchBar from '../components/SearchBar.jsx';
import ProductCard from '../components/ProductCard.jsx';
import Loader from '../components/Loader.jsx';
import { useProducts } from '../hooks/useProducts.js';
import { CATS, filterProducts } from '../lib/utils.js';

export default function Menu() {
  const [params, setParams] = useSearchParams();
  const cat = params.get('cat') || 'burger';
  const [q, setQ] = useState('');
  const { products, loading, error } = useProducts();
  const chipsRef = useRef(null);

  // keep the active tab visible when the row is scrolled
  useEffect(() => {
    const on = chipsRef.current?.querySelector('.chip.on');
    if (on) on.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' });
  }, [cat, q]);

  const list = q.trim() ? filterProducts(products, q) : products.filter((p) => p.category === cat);
  const title = q.trim() ? `Results for "${q.trim()}"` : (CATS.find(([k]) => k === cat)?.[1] || 'Menu');

  return (
    <div className="page menu-page">
      <Header />
      <SearchBar value={q} onChange={setQ} />
      <div className="chips" ref={chipsRef}>
        {CATS.map(([key, label]) => (
          <button
            key={key}
            className={'chip' + (!q && cat === key ? ' on' : '')}
            onClick={() => { setQ(''); setParams({ cat: key }, { replace: true }); }}
          >
            {label}
          </button>
        ))}
      </div>
      {loading ? <Loader /> : error ? <p className="error">{error}</p> : (
        <>
          <div className="section-head">
            <h2>{title}</h2>
            <span>{list.length} item{list.length === 1 ? '' : 's'}</span>
          </div>
          <div className="grid">
            {list.map((p) => <ProductCard key={p.id} p={p} />)}
            {!list.length && <p className="empty">No items found.</p>}
          </div>
        </>
      )}
    </div>
  );
}
