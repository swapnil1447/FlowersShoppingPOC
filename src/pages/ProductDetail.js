import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getProductById } from '../services/api';
import { useCart } from '../contexts/CartContext';

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [qty, setQty] = useState(1);
  const { addToCart } = useCart();

  useEffect(() => {
    getProductById(id).then(setProduct);
  }, [id]);

  if (!product) return <div className="container">Loading...</div>;

  const handleAdd = () => {
    addToCart(product, qty);
    navigate('/cart');
  };

  return (
    <section className="container product-detail">
      <div className="detail-left">
        <div className="thumb-large">🌺</div>
      </div>
      <div className="detail-right">
        <h1>{product.name}</h1>
        <div className="price">₹{product.price}</div>
        <p>{product.description}</p>

        <label>
          Quantity
          <input type="number" value={qty} min="1" onChange={(e) => setQty(Number(e.target.value))} />
        </label>

        <div className="actions">
          <button onClick={handleAdd}>Add to cart</button>
        </div>
      </div>
    </section>
  );
}
