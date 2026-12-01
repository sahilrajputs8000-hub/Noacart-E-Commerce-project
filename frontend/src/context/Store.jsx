import { createContext, useContext, useEffect, useState, useCallback } from "react";

const Ctx = createContext(null);
export const useStore = () => useContext(Ctx);

function useLocal(key, initial) {
  const [v, setV] = useState(() => {
    try { return JSON.parse(localStorage.getItem(key)) ?? initial; } catch { return initial; }
  });
  useEffect(() => { localStorage.setItem(key, JSON.stringify(v)); }, [key, v]);
  return [v, setV];
}

export function StoreProvider({ children }) {
  const [theme, setTheme] = useLocal("novacartTheme", "light");
  const [cart, setCart] = useLocal("novacartCart", []); // [{id, qty}]
  const [wishlist, setWishlist] = useLocal("novacartWishlist", []); // [id]
  const [token, setToken] = useLocal("novacartToken", null);
  const [user, setUser] = useLocal("novacartUser", null);
  const [toasts, setToasts] = useState([]);

  useEffect(() => {
    document.body.classList.toggle("dark", theme === "dark");
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  const toast = useCallback((msg) => {
    const id = Date.now() + Math.random();
    setToasts((t) => [...t, { id, msg }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 2500);
  }, []);

  const addToCart = (id) => {
    setCart((c) => c.some((i) => i.id === id) ? c.map((i) => i.id === id ? { ...i, qty: i.qty + 1 } : i) : [...c, { id, qty: 1 }]);
    toast("Added to cart");
  };
  const setQty = (id, qty) => setCart((c) => qty < 1 ? c.filter((i) => i.id !== id) : c.map((i) => i.id === id ? { ...i, qty } : i));
  const removeFromCart = (id) => setCart((c) => c.filter((i) => i.id !== id));
  const clearCart = () => setCart([]);
  const toggleWish = (id) => {
    toast(wishlist.includes(id) ? "Removed from wishlist" : "Added to wishlist");
    setWishlist((w) => w.includes(id) ? w.filter((x) => x !== id) : [...w, id]);
  };
  const login = (t, u) => { setToken(t); setUser(u); };
  const logout = () => { setToken(null); setUser(null); toast("Logged out"); };

  const value = {
    theme, toggleTheme: () => setTheme(theme === "dark" ? "light" : "dark"),
    cart, addToCart, setQty, removeFromCart, clearCart, wishlist, toggleWish,
    token, user, login, logout, toast, cartCount: cart.reduce((s, i) => s + i.qty, 0),
  };

  return (
    <Ctx.Provider value={value}>
      {children}
      <div id="toastContainer">{toasts.map((t) => <div key={t.id} className="toast show">{t.msg}</div>)}</div>
    </Ctx.Provider>
  );
}
