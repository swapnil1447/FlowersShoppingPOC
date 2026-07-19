import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';
import './header.css';

export default function Header() {
  const { totalItems } = useCart();
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="container header-inner">
        <div className="brand">
          <NavLink to="/">Flowers-Online</NavLink>
        </div>

        <button className={`hamburger ${open ? 'open' : ''}`} onClick={() => setOpen((v) => !v)} aria-label="Toggle menu">
          <span />
          <span />
          <span />
        </button>

        <nav className={`main-nav ${open ? 'open' : ''}`}>
          <NavLink to="/shop" onClick={() => setOpen(false)}>Shop</NavLink>
          <NavLink to="/locations" onClick={() => setOpen(false)}>Locations</NavLink>
          <NavLink to="/contact" onClick={() => setOpen(false)}>Contact</NavLink>
          <NavLink to="/reviews" onClick={() => setOpen(false)}>Reviews</NavLink>
          <NavLink to="/account" onClick={() => setOpen(false)}>Account</NavLink>
          <NavLink to="/cart" onClick={() => setOpen(false)}>Cart ({totalItems})</NavLink>
        </nav>
      </div>
    </header>
  );
}
