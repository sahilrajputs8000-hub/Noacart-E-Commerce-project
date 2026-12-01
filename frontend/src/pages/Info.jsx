import { Link } from "react-router-dom";

const Title = ({ h, p }) => <section className="page-title"><div className="container"><h1>{h}</h1><p>{p}</p></div></section>;

export function About() {
  const cards = [["Our Project", "NovaCart is an e-commerce project built with React and a Node/Express backend."],
    ["What We Offer", "Browse, search, filter and sort products, manage a wishlist and cart, and place orders."],
    ["Technology Used", "React, React Router, Vite, Node.js, Express and JWT authentication."],
    ["Project Goal", "A clean, responsive and beginner-friendly full-stack shopping app."]];
  return (<><Title h="About NovaCart" p="Learn about our project and its features." />
    <section className="section"><div className="container about-grid">
      {cards.map(([t, d]) => <div className="about-card" key={t}><h3>{t}</h3><p>{d}</p></div>)}
    </div></section></>);
}

export function Contact() {
  const items = [["📧 Email", "support@novacart.com"], ["📞 Phone", "+91 98765 43210"], ["📍 Address", "Kanpur, Uttar Pradesh, India"], ["🕐 Support Hours", "Monday - Saturday, 9 AM - 6 PM"]];
  return (<><Title h="Contact Us" p="We are here to help with your shopping questions." />
    <div className="container contact-grid">
      <div className="contact-card"><h2>Get in Touch</h2>{items.map(([b, s]) => <div className="contact-item" key={b}><b>{b}</b><span>{s}</span></div>)}</div>
      <div className="contact-card"><h2>Quick Help</h2>
        <p style={{ color: "var(--muted)", margin: "12px 0 20px" }}>For products, orders, cart or wishlist questions, use the links below.</p>
        <Link to="/products" className="primary-btn">Browse Products</Link> <Link to="/cart" className="secondary-btn">View Cart</Link></div>
    </div></>);
}
