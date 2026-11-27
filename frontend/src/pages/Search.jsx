import { useState } from 'react';
import Header from '../components/Header.jsx';
import SearchBar from '../components/SearchBar.jsx';
import ProductCard from '../components/ProductCard.jsx';
import Loader from '../components/Loader.jsx';
import { useProducts } from '../hooks/useProducts.js';
import { filterProducts } from '../lib/utils.js';

const SUGGESTIONS = ['Burger', 'Fries', 'Shake', 'Combo', 'Chicken'];

export default function Search() {
  const [q, setQ] = useState('');
  const { products, loading, error } = useProducts();
  const list = filterProducts(products, q);

  return (
    <div className="page">
      <Header />
      <SearchBar value={q} onChange={setQ} autoFocus />

      {!q.trim() && (
        <>
          <p className="search-title">Popular searches</p>
          <div className="chips suggest">
            {SUGGESTIONS.map((s) => (
              <button key={s} className="chip" onClick={() => setQ(s)}>{s}</button>
            ))}
          </div>
        </>
      )}

      {loading ? <Loader label="Loading menu" /> : error ? <p className="error">{error}</p> : (
        <>
          {q.trim() && (
            <p className="result-count">{list.length} result{list.length === 1 ? '' : 's'} for “{q.trim()}”</p>
          )}
          <div className="grid">
            {list.map((p) => <ProductCard key={p.id} p={p} />)}
            {!list.length && <p className="empty">Nothing matches “{q}”.</p>}
          </div>
        </>
      )}
    </div>
  );
}
