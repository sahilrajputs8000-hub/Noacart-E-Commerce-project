import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { products, categories } from "../data/products.js";
import ProductCard from "../components/ProductCard.jsx";
import { money } from "../api.js";
import { useStore } from "../context/Store.jsx";

export default function Products({ dealsOnly = false }) {
  const [params, setParams] = useSearchParams();
  const q = (params.get("q") || "").toLowerCase();
  const category = params.get("category") || "all";
  const [sort, setSort] = useState("featured");
  const [maxPrice, setMaxPrice] = useState(50000);
  const [minRating, setMinRating] = useState(0);
  const [selected, setSelected] = useState(null);
  const { addToCart } = useStore();

  const list = useMemo(() => {
    const r = products.filter((p) =>
      (!dealsOnly || p.deal) &&
      (category === "all" || p.category === category || (category === "Deals" && p.deal)) &&
      p.price <= maxPrice && p.rating >= minRating &&
      (!q || (p.name + p.category + (p.description || "")).toLowerCase().includes(q)));
    const s = { low: (a, b) => a.price - b.price, high: (a, b) => b.price - a.price, rating: (a, b) => b.rating - a.rating, name: (a, b) => a.name.localeCompare(b.name) }[sort];
    return s ? [...r].sort(s) : r;
  }, [q, category, sort, maxPrice, minRating, dealsOnly]);

  const setCat = (c) => { const n = new URLSearchParams(params); c === "all" ? n.delete("category") : n.set("category", c); setParams(n); };

  return (
    <>
      <section className="page-title"><div className="container">
        <h1>{dealsOnly ? "Today's Deals" : "All Products"}</h1>
        <p>{dealsOnly ? "Special prices on selected products." : "Find products for study, work, gaming, fashion and everyday life."}</p>
      </div></section>
      <section className="section products-section"><div className="container">
        <div className="products-head">
          <strong>{list.length} products</strong>
          <div className="controls">
            <select value={sort} onChange={(e) => setSort(e.target.value)}>
              <option value="featured">Featured</option><option value="low">Price: Low to High</option>
              <option value="high">Price: High to Low</option><option value="rating">Highest Rating</option><option value="name">Name A-Z</option>
            </select>
          </div>
        </div>
        <div className="filter-panel" style={{ display: "flex" }}>
          <div className="filter-group"><label>Maximum Price {money(maxPrice)}</label>
            <input type="range" min="399" max="50000" step="100" value={maxPrice} onChange={(e) => setMaxPrice(+e.target.value)} /></div>
          <div className="filter-group"><label>Minimum Rating</label>
            <select value={minRating} onChange={(e) => setMinRating(+e.target.value)}>
              <option value="0">All Ratings</option><option value="4">4+ Stars</option><option value="4.5">4.5+ Stars</option></select></div>
          <button className="secondary-btn" onClick={() => { setMaxPrice(50000); setMinRating(0); setSort("featured"); setParams({}); }}>Clear</button>
        </div>
        {!dealsOnly && <div className="chips">
          {["all", ...categories].map((c) => <button key={c} className={"chip" + (category === c ? " active" : "")} onClick={() => setCat(c)}>{c === "all" ? "All" : c}</button>)}
        </div>}
        <div className="product-grid">{list.map((p) => <ProductCard key={p.id} p={p} onOpen={setSelected} />)}</div>
        {!list.length && <div className="no-results"><h3>No products found</h3><p>Try changing your search or filters.</p></div>}
      </div></section>

      {selected && (
        <div className="modal" onClick={() => setSelected(null)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelected(null)}>×</button>
            <img src={selected.image} alt={selected.name} style={{ width: "100%", borderRadius: 12 }} />
            <span className="product-category">{selected.category}</span>
            <h2>{selected.name}</h2>
            <p>{selected.description}</p>
            <div className="price">{money(selected.price)} ⭐ {selected.rating}</div>
            <button className="primary-btn" onClick={() => { addToCart(selected.id); setSelected(null); }}>Add to Cart</button>
          </div>
        </div>
      )}
    </>
  );
}
