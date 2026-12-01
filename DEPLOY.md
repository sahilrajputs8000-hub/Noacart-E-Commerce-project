# Deploy NovaCart (free tier: GitHub + Render + Vercel)

## 1. Push to GitHub
```bash
cd novacart-react
git init && git add . && git commit -m "NovaCart"
git branch -M main
git remote add origin https://github.com/<you>/novacart.git
git push -u origin main
```

## 2. Backend on Render
1. render.com → New → **Blueprint** → pick your repo (it reads `render.yaml`).
   (Or New → Web Service, Root Directory `backend`, Build `npm install`, Start `npm start`.)
2. Set env var `CORS_ORIGIN` to your frontend URL (add after step 3), `JWT_SECRET` is auto-generated.
3. Test: `https://novacart-api.onrender.com/api/health` → `{"ok":true,...}`

## 3. Frontend on Vercel
1. vercel.com → Add New Project → pick the repo → **Root Directory: `frontend`** (Vite is auto-detected).
2. Environment variable: `VITE_API_URL = https://novacart-api.onrender.com/api`
3. Deploy. Copy the Vercel URL into Render's `CORS_ORIGIN`, then redeploy the backend.

`vercel.json` (and `public/_redirects` for Netlify) make React Router pages like /cart work on refresh.

## Important
- **Free Render sleeps** after ~15 min idle (first request takes ~30–60 s).
- **Data resets**: users/orders are in `data/db.json`, and Render's free disk is wiped on every restart/deploy. For real use, switch to MongoDB Atlas / Postgres or add a paid Render disk.
