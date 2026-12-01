# NovaCart — React + Express

```
novacart-react/
├── backend/    Express API (auth + orders, JSON file storage)
└── frontend/   React app (Vite + React Router)
```

## Run (two terminals)
```bash
# 1) backend  -> http://localhost:5000/api
cd backend && npm install && npm start

# 2) frontend -> http://localhost:5173
cd frontend && npm install && npm run dev
```
Optional: copy `frontend/.env.example` to `frontend/.env` to change the API URL; set `JWT_SECRET` for the backend (`backend/.env.example`).

## Notes
- `frontend/src/style.css` is your original stylesheet, reused as-is. If some class names (e.g. `.product-card`, `.cart-item`, `.toast`) look off, adjust them there.
- `frontend/src/data/products.js` holds only 7 sample products. Paste the 32 from your old `script.js` (fields: id, name, category, price, oldPrice, rating, deal, image, description).
- Cart, wishlist, theme and the login token persist in localStorage. Orders are saved through `POST /api/orders`.
