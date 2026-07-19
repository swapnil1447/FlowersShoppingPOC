import React, { useState } from 'react';
import { submitContact } from '../services/api';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await submitContact(form);
    setSent(true);
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <section className="container">
      <h1>Contact</h1>
      {sent && <div className="notice">Message sent. Thank you!</div>}

      <form className="contact-form" onSubmit={handleSubmit}>
        <label>
          Name
          <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        </label>
        <label>
          Email
          <input type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
        </label>
        <label>
          Message
          <textarea required value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
        </label>
        <button type="submit">Send message</button>
      </form>
    </section>
  );
}
