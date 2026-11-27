import { useEffect, useState } from 'react';
import { api } from '../api.js';

let cache = null;
let promise = null;

export function loadProducts() {
  if (!promise) {
    promise = api('/products')
      .then((d) => (cache = d))
      .catch((e) => { promise = null; throw e; });
  }
  return promise;
}

export function useProducts() {
  const [products, setProducts] = useState(cache || []);
  const [loading, setLoading] = useState(!cache);
  const [error, setError] = useState('');

  useEffect(() => {
    let on = true;
    loadProducts()
      .then((d) => on && setProducts(d))
      .catch((e) => on && setError(e.message))
      .finally(() => on && setLoading(false));
    return () => { on = false; };
  }, []);

  return { products, loading, error };
}
