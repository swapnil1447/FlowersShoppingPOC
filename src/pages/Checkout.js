import React, { useState } from 'react';
import { useCart } from '../contexts/CartContext';

export default function Checkout() {
  const { items, clearCart } = useCart();
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // in real app send order to backend
    setSubmitted(true);
    clearCart();
  };

  if (submitted) return <div className="container">Order placed — thank you!</div>;

  return (
    <section className="container">
      <h1>Checkout</h1>
      <form onSubmit={handleSubmit} className="checkout-form">
        <label>
          Full name
          <input name="name" required />
        </label>
        <label>
          Address
          <input name="address" required />
        </label>
        <label>
          Payment method
          <select name="payment">
            <option>Cash on delivery</option>
            <option>Credit / Debit</option>
          </select>
        </label>

        <button type="submit">Place order</button>
      </form>
    </section>
  );
}
