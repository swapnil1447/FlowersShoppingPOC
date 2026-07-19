import React, { useEffect, useState } from 'react';
import { getShops } from '../services/api';

export default function Locations() {
  const [shops, setShops] = useState([]);

  useEffect(() => {
    getShops().then(setShops);
  }, []);

  return (
    <section className="container">
      <h1>Our locations</h1>
      <ul className="shop-list">
        {shops.map((s) => (
          <li key={s.id} className="shop-row">
            <h3>{s.name}</h3>
            <div>{s.address}</div>
            <div>{s.phone}</div>
          </li>
        ))}
      </ul>
    </section>
  );
}
