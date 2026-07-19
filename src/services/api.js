// Mock API adapter — replace with real API calls later.

const products = [
  {
    id: '1',
    name: 'Red Roses Bouquet',
    price: 499,
    category: 'Love',
    description: 'A bunch of fresh red roses',
    // Use local image placed at public/assets/roses.svg. Falls back to Unsplash if missing.
    image: (typeof window !== 'undefined' && window.location ? '/assets/roses.svg' : '') || 'https://source.unsplash.com/featured/400x300/?roses'
  },
  {
    id: '2',
    name: 'Birthday Special',
    price: 699,
    category: 'Birthday',
    description: 'Colorful mixed bouquet',
    // Use local birthday image at public/assets/birthday.svg
    image: (typeof window !== 'undefined' && window.location ? '/assets/birthday.svg' : '') || 'https://source.unsplash.com/featured/400x300/?birthday,card,flowers'
  },
  {
    id: '3',
    name: 'Get Well Soon',
    price: 399,
    category: 'Get-well-soon',
    description: 'Cheerful flowers',
    // Use local get-well image at public/assets/getwell.svg
    image: (typeof window !== 'undefined' && window.location ? '/assets/getwell.svg' : '') || 'https://source.unsplash.com/featured/400x300/?get-well,flowers'
  },
];

const shops = [
  { id: 's1', name: 'Shop 1', address: '12 Flower St, Springfield', phone: '1234567890' },
  { id: 's2', name: 'Shop 2', address: '98 Blossom Ave, Springfield', phone: '0987654321' },
];

export function getProducts() {
  return Promise.resolve(products);
}

export function getProductById(id) {
  const p = products.find((x) => x.id === id);
  return Promise.resolve(p || null);
}

export function getCategories() {
  const cats = Array.from(new Set(products.map((p) => p.category)));
  return Promise.resolve(cats);
}

export function getShops() {
  return Promise.resolve(shops);
}

export function submitContact(data) {
  // in real backend this would send an email
  console.log('contact submitted', data);
  return Promise.resolve({ ok: true });
}

export function submitReview(productId, review) {
  console.log('review', productId, review);
  return Promise.resolve({ ok: true });
}
