// Sample data. Replace with the 32 products from your old script.js (same fields).
const img = (id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=600&q=80`;
export const categories = ["Electronics", "Fashion", "Home", "Gaming", "Accessories", "Study", "Deals"];
export const products = [
  { id: 1, name: "Wireless Headphones", category: "Electronics", price: 2999, oldPrice: 4999, rating: 4.6, deal: true, image: img("photo-1505740420928-5e560c06d30e"), description: "Comfortable over-ear headphones with deep bass." },
  { id: 2, name: "Smart Watch", category: "Electronics", price: 3499, oldPrice: 5999, rating: 4.4, deal: true, image: img("photo-1523275335684-37898b6baf30"), description: "Track fitness, sleep and notifications." },
  { id: 3, name: "Running Shoes", category: "Fashion", price: 1899, rating: 4.3, image: img("photo-1542291026-7eec264c27ff"), description: "Lightweight shoes for daily runs." },
  { id: 4, name: "Table Lamp", category: "Home", price: 799, rating: 4.1, image: img("photo-1507473885765-e6ed057f782c"), description: "Warm LED lamp for study and work." },
  { id: 5, name: "Gaming Mouse", category: "Gaming", price: 1299, oldPrice: 1999, rating: 4.5, deal: true, image: img("photo-1527814050087-3793815479db"), description: "Precision sensor with RGB lighting." },
  { id: 6, name: "Laptop Backpack", category: "Accessories", price: 999, rating: 4.2, image: img("photo-1553062407-98eeb64c6a62"), description: "Water-resistant backpack with laptop sleeve." },
  { id: 7, name: "Notebook Set", category: "Study", price: 399, rating: 4.0, image: img("photo-1531346878377-a5be20888e57"), description: "Pack of 5 ruled notebooks." },
];
