import { useStore } from "../context/Store.jsx";
import { money } from "../api.js";

export default function ProductCard({ p, onOpen }) {
  const { addToCart, toggleWish, wishlist } = useStore();
  const liked = wishlist.includes(p.id);
  return (
    <div className="product-card">
      <img src={p.image} alt={p.name} onClick={() => onOpen?.(p)} style={{ cursor: onOpen ? "pointer" : "default" }} />
      <button className="wish-btn" onClick={() => toggleWish(p.id)} aria-label="Wishlist">{liked ? "♥" : "♡"}</button>
      <span className="product-category">{p.category}</span>
      <h3>{p.name}</h3>
      <div className="rating">⭐ {p.rating}</div>
      <div className="price">{money(p.price)} {p.oldPrice && <span className="old-price">{money(p.oldPrice)}</span>}</div>
      <button className="primary-btn" onClick={() => addToCart(p.id)}>Add to Cart</button>
    </div>
  );
}
