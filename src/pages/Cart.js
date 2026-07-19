import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';

export default function Cart() {
  const { items, removeFromCart } = useCart();
  const navigate = useNavigate();

  const subtotal = items.reduce((s, i) => s + i.product.price * i.qty, 0);

  return (
    <section className="container">
      <h1>Your Cart</h1>
      {items.length === 0 ? (
        <div>
          <p>Your cart is empty.</p>
          <Link to="/shop">Start shopping</Link>
        </div>
      ) : (
        <>
          <div className="cart-list">
            {items.map((i) => (
              <div className="cart-row" key={i.product.id}>
                <div className="cart-thumb">🌸</div>
                <div className="cart-info">
                  <div className="cart-name">{i.product.name}</div>
                  <div>Qty: {i.qty}</div>
                </div>
                <div className="cart-price">₹{i.product.price * i.qty}</div>
                <button onClick={() => removeFromCart(i.product.id)}>Remove</button>
              </div>
            ))}
          </div>

          <div className="cart-summary">
            <div>Subtotal: ₹{subtotal}</div>
            <button onClick={() => navigate('/checkout')}>Proceed to checkout</button>
          </div>
        </>
      )}
    </section>
  );
}
