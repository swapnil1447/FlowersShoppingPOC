import React from 'react';
import { Link } from 'react-router-dom';

export default function ProductCard({ product }) {
  const img = product.image || '';

  return (
    <article className="product-card">
      <Link to={`/product/${product.id}`} className="product-thumb">
        {img ? (
          <img src={img} alt={product.name} className="product-image" />
        ) : (
          <div className="thumb-placeholder">🌸</div>
        )}
      </Link>
      <div className="product-body">
        <h3 className="product-title">{product.name}</h3>
        <div className="product-price">₹{product.price}</div>
      </div>
    </article>
  );
}
