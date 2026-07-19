import React, { useState } from 'react';
import { submitReview } from '../services/api';

export default function Reviews() {
  const [form, setForm] = useState({ email: '', rating: 5, message: '' });
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await submitReview('product-id', form);
    setSent(true);
    setForm({ email: '', rating: 5, message: '' });
  };

  return (
    <section className="container">
      <h1>Review / Feedback</h1>
      {sent && <div className="notice">Thanks for your feedback!</div>}

      <form className="review-form" onSubmit={handleSubmit}>
        <label>
          Email
          <input type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
        </label>
        <label>
          Rating
          <select value={form.rating} onChange={(e) => setForm({ ...form, rating: Number(e.target.value) })}>
            <option value={5}>5</option>
            <option value={4}>4</option>
            <option value={3}>3</option>
            <option value={2}>2</option>
            <option value={1}>1</option>
          </select>
        </label>
        <label>
          Message
          <textarea required value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
        </label>
        <button type="submit">Send review</button>
      </form>
    </section>
  );
}
