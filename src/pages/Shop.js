import React, { useEffect, useState } from 'react';
import { getProducts, getCategories } from '../services/api';
import ProductCard from '../components/ProductCard';

export default function Shop() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [filter, setFilter] = useState('All');

  useEffect(() => {
    getProducts().then(setProducts);
    getCategories().then((cats) => setCategories(['All', ...cats]));
  }, []);

  const list = filter === 'All' ? products : products.filter((p) => p.category === filter);

  return (
    <section className="container">
      <h1>Shop</h1>
      <div className="shop-controls">
        <label>
          Category
          <select value={filter} onChange={(e) => setFilter(e.target.value)}>
            {categories.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </label>
      </div>

      <div className="grid">
        {list.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </section>
  );
}
