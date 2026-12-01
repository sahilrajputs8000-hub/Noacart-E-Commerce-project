const express = require("express");
const cors = require("cors");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const rateLimit = require("express-rate-limit");
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

const PORT = process.env.PORT || 5000;
const JWT_SECRET = process.env.JWT_SECRET || "dev-secret-change-me";
const CORS_ORIGIN = process.env.CORS_ORIGIN || "*";
const DB_FILE = path.join(__dirname, "data", "db.json");

if (JWT_SECRET === "dev-secret-change-me") {
  console.warn("⚠  Using default JWT_SECRET. Set JWT_SECRET before deploying.");
}

/* ---------- tiny JSON "database" ---------- */
function loadDb() {
  try {
    return JSON.parse(fs.readFileSync(DB_FILE, "utf8"));
  } catch {
    return { users: [], orders: [] };
  }
}
function saveDb(db) {
  fs.mkdirSync(path.dirname(DB_FILE), { recursive: true });
  const tmp = DB_FILE + ".tmp";
  fs.writeFileSync(tmp, JSON.stringify(db, null, 2));
  fs.renameSync(tmp, DB_FILE); // atomic replace
}
const db = loadDb();

/* ---------- helpers ---------- */
const publicUser = (u) => ({ id: u.id, name: u.name, email: u.email });
const signToken = (u) =>
  jwt.sign({ sub: u.id, email: u.email }, JWT_SECRET, { expiresIn: "7d" });

function getUserFromReq(req) {
  const header = req.headers.authorization || "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : null;
  if (!token) return null;
  try {
    const payload = jwt.verify(token, JWT_SECRET);
    return db.users.find((u) => u.id === payload.sub) || null;
  } catch {
    return null;
  }
}
function requireAuth(req, res, next) {
  const user = getUserFromReq(req);
  if (!user) return res.status(401).json({ message: "Please login to continue." });
  req.user = user;
  next();
}
const isEmail = (s) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s);

/* ---------- app ---------- */
const app = express();
app.use(cors({ origin: CORS_ORIGIN === "*" ? true : CORS_ORIGIN.split(",") }));
app.use(express.json({ limit: "100kb" }));

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 50,
  message: { message: "Too many attempts. Please try again later." },
});

app.get("/api/health", (req, res) => res.json({ ok: true, time: new Date().toISOString() }));

/* ---------- auth ---------- */
app.post("/api/auth/register", authLimiter, async (req, res) => {
  const name = String(req.body.name || "").trim();
  const email = String(req.body.email || "").trim().toLowerCase();
  const password = String(req.body.password || "");

  if (!name || name.length > 80) return res.status(400).json({ message: "Please enter your full name." });
  if (!isEmail(email)) return res.status(400).json({ message: "Please enter a valid email address." });
  if (password.length < 8) return res.status(400).json({ message: "Password must be at least 8 characters." });
  if (db.users.some((u) => u.email === email))
    return res.status(409).json({ message: "An account with this email already exists." });

  const user = {
    id: crypto.randomUUID(),
    name,
    email,
    passwordHash: await bcrypt.hash(password, 10),
    createdAt: new Date().toISOString(),
  };
  db.users.push(user);
  saveDb(db);

  res.status(201).json({ message: "Account created.", token: signToken(user), user: publicUser(user) });
});

app.post("/api/auth/login", authLimiter, async (req, res) => {
  const email = String(req.body.email || "").trim().toLowerCase();
  const password = String(req.body.password || "");
  const user = db.users.find((u) => u.email === email);

  if (!user || !(await bcrypt.compare(password, user.passwordHash)))
    return res.status(401).json({ message: "Incorrect email or password." });

  res.json({ message: "Login successful.", token: signToken(user), user: publicUser(user) });
});

app.get("/api/auth/me", requireAuth, (req, res) => res.json({ user: publicUser(req.user) }));

/* ---------- orders ---------- */
// Login is optional so guest checkout still works; if a token is sent, the order is linked to that user.
app.post("/api/orders", (req, res) => {
  const user = getUserFromReq(req);
  const c = req.body.customer || {};
  const items = Array.isArray(req.body.items) ? req.body.items : [];

  const name = String(c.name || "").trim();
  const phone = String(c.phone || "").trim();
  const address = String(c.address || "").trim();
  const city = String(c.city || "").trim();
  const pin = String(c.pin || "").trim();
  const payment = String(c.payment || "Cash on Delivery");

  if (!name || !address || !city) return res.status(400).json({ message: "Please fill in all delivery details." });
  if (!/^[0-9]{10}$/.test(phone)) return res.status(400).json({ message: "Phone must be 10 digits." });
  if (!/^[0-9]{6}$/.test(pin)) return res.status(400).json({ message: "PIN code must be 6 digits." });
  if (!["Cash on Delivery", "UPI", "Card"].includes(payment))
    return res.status(400).json({ message: "Invalid payment method." });
  if (!items.length || items.length > 100) return res.status(400).json({ message: "Your cart is empty." });

  const cleanItems = [];
  for (const it of items) {
    const price = Number(it.price);
    const qty = Math.floor(Number(it.qty || it.quantity || 1));
    if (!it.name || !(price >= 0) || !(qty >= 1 && qty <= 50))
      return res.status(400).json({ message: "Invalid item in cart." });
    cleanItems.push({ id: it.id ?? null, name: String(it.name).slice(0, 200), price, qty });
  }

  const total = cleanItems.reduce((s, i) => s + i.price * i.qty, 0);
  const order = {
    id: "NC" + Date.now().toString(36).toUpperCase(),
    userId: user ? user.id : null,
    customer: { name, phone, address, city, pin },
    payment,
    items: cleanItems,
    total,
    status: "Placed",
    createdAt: new Date().toISOString(),
  };
  db.orders.push(order);
  saveDb(db);

  res.status(201).json({ message: "Order placed successfully.", order });
});

app.get("/api/orders", requireAuth, (req, res) => {
  const mine = db.orders.filter((o) => o.userId === req.user.id).reverse();
  res.json({ orders: mine });
});

/* ---------- fallbacks ---------- */
app.use("/api", (req, res) => res.status(404).json({ message: "Endpoint not found." }));
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ message: "Something went wrong on the server." });
});

app.listen(PORT, () => console.log(`NovaCart API running on http://localhost:${PORT}/api`));
