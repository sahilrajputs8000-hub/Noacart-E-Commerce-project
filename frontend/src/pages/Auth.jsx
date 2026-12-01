import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { api } from "../api.js";
import { useStore } from "../context/Store.jsx";

function AuthForm({ mode }) {
  const isReg = mode === "register";
  const [f, setF] = useState({ name: "", email: "", password: "" });
  const [msg, setMsg] = useState("");
  const { login } = useStore();
  const nav = useNavigate();
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setMsg("Please wait…");
    try {
      const d = await api(`/auth/${mode}`, { method: "POST", body: isReg ? f : { email: f.email, password: f.password } });
      login(d.token, d.user);
      setMsg(isReg ? "Account created! Redirecting…" : `Welcome, ${d.user.name}!`);
      setTimeout(() => nav("/"), 800);
    } catch (err) { setMsg(err.message || "Cannot connect to backend."); }
  };

  return (
    <div className="container" style={{ display: "grid", placeItems: "center", padding: "44px 0", minHeight: "65vh" }}>
      <section style={{ width: "min(460px,92vw)", background: "var(--card)", border: "1px solid var(--border)", borderRadius: 18, padding: 30 }}>
        <h1>{isReg ? "Create account" : "Welcome back"}</h1>
        <p style={{ color: "var(--muted)", marginBottom: 20 }}>{isReg ? "Register to start shopping on NovaCart." : "Login to your NovaCart account."}</p>
        <form onSubmit={submit}>
          {isReg && <div className="field"><label>Full name</label><input required maxLength="80" value={f.name} onChange={set("name")} placeholder="Your full name" /></div>}
          <div className="field"><label>Email address</label><input type="email" required value={f.email} onChange={set("email")} placeholder="you@example.com" /></div>
          <div className="field"><label>Password</label><input type="password" required minLength="8" value={f.password} onChange={set("password")} placeholder="At least 8 characters" /></div>
          <button className="primary-btn" style={{ width: "100%", marginTop: 10 }}>{isReg ? "Create account" : "Login"}</button>
          <p role="status" style={{ marginTop: 14, fontWeight: 600 }}>{msg}</p>
        </form>
        <div style={{ marginTop: 18, textAlign: "center" }}>
          {isReg ? <>Already registered? <Link to="/login"><strong>Login</strong></Link></> : <>New to NovaCart? <Link to="/register"><strong>Create an account</strong></Link></>}
        </div>
      </section>
    </div>
  );
}
export const Login = () => <AuthForm mode="login" />;
export const Register = () => <AuthForm mode="register" />;
