import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useStore } from "../context/Store.jsx";

export default function Layout({ children }) {
  const { theme, toggleTheme, cartCount, wishlist, user, logout } = useStore();
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const nav = useNavigate();
  const search = () => nav(`/products?q=${encodeURIComponent(q.trim())}`);

  return (
    <>
      <header className="topbar">
        <div className="container navbar">
          <Link to="/" className="logo"><span className="logo-icon">N</span>NovaCart</Link>
          <div className="search-box">
            <input value={q} onChange={(e) => setQ(e.target.value)} onKeyDown={(e) => e.key === "Enter" && search()} placeholder="Search products..." />
            <button onClick={search}>🔎</button>
          </div>
          <nav className={"nav-links" + (open ? " show active open" : "")} onClick={() => setOpen(false)}>
            <NavLink to="/">Home</NavLink>
            <NavLink to="/products">Products</NavLink>
            <NavLink to="/deals">Deals</NavLink>
            <NavLink to="/about">About</NavLink>
            <NavLink to="/contact">Contact</NavLink>
          </nav>
          <div className="nav-actions">
            <button className="theme-btn" onClick={toggleTheme}>{theme === "dark" ? "☀️" : "🌙"}</button>
            <Link to="/wishlist" className="icon-btn">♡<span className="count">{wishlist.length}</span></Link>
            <Link to="/cart" className="icon-btn">🛒<span className="count">{cartCount}</span></Link>
            {user ? <button className="icon-btn" title={`Logout (${user.name})`} onClick={logout}>⎋</button>
                  : <Link to="/login" className="icon-btn" title="Login">👤</Link>}
            <button className="icon-btn menu-btn" onClick={() => setOpen(!open)}>☰</button>
          </div>
        </div>
      </header>
      <main>{children}</main>
      <footer>
        <div className="container">
          <div className="footer-grid">
            <div><h3>NovaCart</h3><p>Smart shopping for everyday life. Quality products and useful deals.</p></div>
            <div><h3>Shop</h3><Link to="/products">All Products</Link><Link to="/products?category=Electronics">Electronics</Link><Link to="/products?category=Fashion">Fashion</Link><Link to="/deals">Deals</Link></div>
            <div><h3>Help</h3><Link to="/about">About Us</Link><Link to="/contact">Contact Us</Link><Link to="/cart">My Cart</Link><Link to="/wishlist">Wishlist</Link></div>
            <div><h3>Contact</h3><p>📧 support@novacart.com</p><p>📞 +91 98765 43210</p><p>📍 Kanpur, Uttar Pradesh</p></div>
          </div>
          <div className="copyright">© 2026 NovaCart. All rights reserved.</div>
        </div>
      </footer>
    </>
  );
}
