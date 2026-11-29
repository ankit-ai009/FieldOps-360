import { useState } from "react";
import cfg from "../config.js";
import { api } from "../api.js";

export default function Auth({ onAuth }) {
  const [reg, setReg] = useState(false);
  const [f, setF] = useState({});
  const [err, setErr] = useState("");
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const go = async (e) => {
    e.preventDefault(); setErr("");
    try {
      const d = reg ? await api("/auth/register", "POST", f)
                    : await api("/auth/login", "POST", null, { username: f.email, password: f.password });
      localStorage.setItem("t", d.access_token);
      localStorage.setItem("u", JSON.stringify(d.user));
      onAuth(d.user);
    } catch (x) { setErr(x.message); }
  };
  return (
    <main className="auth">
      <h1>{cfg.name}</h1>
      <p>{cfg.tagline}</p>
      <form onSubmit={go}>
        {reg && <input placeholder="Full name" required onChange={set("name")} />}
        <input type="email" placeholder="Email" required onChange={set("email")} />
        <input type="password" placeholder="Password (6+ characters)" required minLength={6} onChange={set("password")} />
        {err && <p className="err">{err}</p>}
        <button className="primary">{reg ? "Create account" : "Sign in"}</button>
      </form>
      <button className="link" onClick={() => setReg(!reg)}>{reg ? "I already have an account" : "Create an account"}</button>
    </main>
  );
}
