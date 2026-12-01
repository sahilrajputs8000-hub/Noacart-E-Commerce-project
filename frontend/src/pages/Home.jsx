import { useState } from "react";
import { Link } from "react-router-dom";
import { useStore } from "../context/Store.jsx";

const features = [["🚚", "Fast Delivery", "Quick and reliable delivery for your orders."], ["🔒", "Secure Payment", "Your payment information stays protected."],
  ["↩️", "Easy Returns", "Simple return process for eligible products."], ["⭐", "Quality Products", "Useful products selected for everyday needs."]];

export default function Home() {
  const { toast } = useStore();
  const [email, setEmail] = useState("");
  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <span className="tag">✨ Smart Shopping Starts Here</span>
            <h1>Shop smarter.<br />Live better.</h1>
            <p>Discover useful products, exciting deals and a simple shopping experience made for everyday needs.</p>
            <div className="hero-buttons">
              <Link to="/products" className="primary-btn">Shop Now →</Link>
              <Link to="/deals" className="secondary-btn">🔥 View Deals</Link>
            </div>
            <div className="trust"><span>✓ Quality Products</span><span>✓ Secure Payment</span><span>✓ Easy Returns</span></div>
          </div>
          <div className="deal-card">
            <img src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=90" alt="Wireless Headphones" />
            <span className="product-category">Limited Deal</span>
            <h3>Premium Wireless Headphones</h3>
            <div className="deal-price">₹2,999 <span className="old-price">₹4,999</span></div>
            <p>40% OFF • Limited time offer</p>
          </div>
        </div>
      </section>
      <section className="section"><div className="container">
        <div className="section-title"><h2>Why Shop With Us?</h2><p>Everything you need for a smooth shopping experience.</p></div>
        <div className="features">{features.map(([i, t, d]) => <div className="feature" key={t}><div className="feature-icon">{i}</div><h3>{t}</h3><p>{d}</p></div>)}</div>
      </div></section>
      <section className="section"><div className="container"><div className="newsletter">
        <div><h2>Get deals in your inbox</h2><p>Subscribe for new products and special offers.</p></div>
        <form onSubmit={(e) => { e.preventDefault(); toast("Subscribed! 🎉"); setEmail(""); }}>
          <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Enter your email" />
          <button>Subscribe</button>
        </form>
      </div></div></section>
    </>
  );
}
