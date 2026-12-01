import { useState } from "react";
import { Link } from "react-router-dom";
import { products } from "../data/products.js";
import ProductCard from "../components/ProductCard.jsx";
import { useStore } from "../context/Store.jsx";
import { api, money } from "../api.js";

const useCartLines = () => {
  const { cart } = useStore();
  const lines = cart.map((i) => ({ ...products.find((p) => p.id === i.id), qty: i.qty })).filter((l) => l.id);
  return { lines, total: lines.reduce((s, l) => s + l.price * l.qty, 0) };
};
const Title = ({ h, p }) => <section className="page-title"><div className="container"><h1>{h}</h1><p>{p}</p></div></section>;

export function Cart() {
  const { setQty, removeFromCart } = useStore();
  const { lines, total } = useCartLines();
  return (
    <>
      <Title h="Shopping Cart" p="Review your selected products before checkout." />
      <div className="container cart-layout">
        <div className="cart-list">
          {!lines.length && <div className="empty"><div className="empty-icon">🛒</div><h3>Your cart is empty</h3><Link to="/products" className="primary-btn">Shop Products</Link></div>}
          {lines.map((l) => (
            <div className="cart-item" key={l.id}>
              <img src={l.image} alt={l.name} width="80" />
              <div><h3>{l.name}</h3><p>{money(l.price)}</p></div>
              <div className="qty">
                <button onClick={() => setQty(l.id, l.qty - 1)}>−</button><span>{l.qty}</span><button onClick={() => setQty(l.id, l.qty + 1)}>+</button>
              </div>
              <strong>{money(l.price * l.qty)}</strong>
              <button onClick={() => removeFromCart(l.id)}>🗑</button>
            </div>
          ))}
        </div>
        <aside className="summary">
          <h2>Order Summary</h2>
          <div className="sum-row"><span>Subtotal</span><span>{money(total)}</span></div>
          <div className="sum-row"><span>Delivery</span><span>FREE</span></div>
          <div className="sum-row sum-total"><span>Total</span><span>{money(total)}</span></div>
          <Link to="/checkout" className="primary-btn">Proceed to Checkout</Link>
          <Link to="/products" className="secondary-btn continue-btn">Continue Shopping</Link>
        </aside>
      </div>
    </>
  );
}

export function Wishlist() {
  const { wishlist } = useStore();
  const items = products.filter((p) => wishlist.includes(p.id));
  return (
    <>
      <Title h="My Wishlist" p="Save your favourite products and add them to cart anytime." />
      <div className="container">
        {!items.length && <div className="empty"><div className="empty-icon">♡</div><h3>Your wishlist is empty</h3><Link to="/products" className="primary-btn">Browse Products</Link></div>}
        <div className="product-grid">{items.map((p) => <ProductCard key={p.id} p={p} />)}</div>
      </div>
    </>
  );
}

export function Checkout() {
  const { token, user, clearCart, toast } = useStore();
  const { lines, total } = useCartLines();
  const [form, setForm] = useState({ name: user?.name || "", phone: "", address: "", city: "", pin: "", payment: "Cash on Delivery" });
  const [order, setOrder] = useState(null);
  const [busy, setBusy] = useState(false);
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    try {
      const data = await api("/orders", { method: "POST", token, body: { customer: form, items: lines.map((l) => ({ id: l.id, name: l.name, price: l.price, qty: l.qty })) } });
      setOrder(data.order); clearCart();
    } catch (err) { toast(err.message); }
    setBusy(false);
  };

  return (
    <>
      <Title h="Checkout" p="Enter your details to place your order." />
      <div className="container checkout-layout"><div className="checkout-card">
        {order ? (
          <div className="empty"><div className="empty-icon">✅</div><h2>Order Placed!</h2>
            <p>Thank you, {order.customer.name}. Your order <b>{order.id}</b> of {money(order.total)} is confirmed.</p>
            <Link to="/products" className="primary-btn">Continue Shopping</Link></div>
        ) : !lines.length ? (
          <div className="empty"><div className="empty-icon">🛒</div><h3>Your cart is empty</h3><Link to="/products" className="primary-btn">Shop Products</Link></div>
        ) : (
          <form onSubmit={submit}>
            <div className="field"><label>Full Name</label><input required value={form.name} onChange={set("name")} placeholder="Enter your name" /></div>
            <div className="field"><label>Phone</label><input required pattern="[0-9]{10}" value={form.phone} onChange={set("phone")} placeholder="10 digit mobile number" /></div>
            <div className="field full"><label>Address</label><input required value={form.address} onChange={set("address")} placeholder="House no., street, area" /></div>
            <div className="field"><label>City</label><input required value={form.city} onChange={set("city")} placeholder="City" /></div>
            <div className="field"><label>PIN Code</label><input required pattern="[0-9]{6}" value={form.pin} onChange={set("pin")} placeholder="6 digit PIN" /></div>
            <div className="payment">
              {["Cash on Delivery", "UPI", "Card"].map((m) => <label key={m}><input type="radio" name="payment" value={m} checked={form.payment === m} onChange={set("payment")} /> {m}</label>)}
            </div>
            <div className="checkout-total"><span>Order Total</span><span>{money(total)}</span></div>
            <button className="primary-btn" type="submit" disabled={busy}>{busy ? "Placing…" : "Place Order"}</button>
          </form>
        )}
      </div></div>
    </>
  );
}
