import { useEffect, useState } from "react";
import cfg from "../config.js";
import { api } from "../api.js";
import Dashboard from "../pages/Dashboard.jsx";
import Resource from "../pages/Resource.jsx";

export default function Shell({ user, out }) {
  const [view, setView] = useState("dashboard");
  const [rows, setRows] = useState({});
  const [users, setUsers] = useState([]);
  const [err, setErr] = useState("");
  const load = async () => {
    try {
      const r = {};
      for (const x of cfg.resources) r[x.key] = await api("/" + x.key);
      setRows(r); setUsers(await api("/users"));
    } catch (e) { setErr(e.message); if (/Session|Account/.test(e.message)) out(); }
  };
  useEffect(() => { load(); }, []);
  const res = cfg.resources.find((x) => x.key === view);
  return (
    <div className="shell">
      <aside>
        <h2>{cfg.name}</h2>
        <nav>
          {[{ key: "dashboard", label: "Overview" }, ...cfg.resources].map((x) => (
            <button key={x.key} className={view === x.key ? "on" : ""} onClick={() => setView(x.key)}>{x.label}</button>
          ))}
        </nav>
        <div className="me">{user.name}<br /><small>{user.role}</small><br /><button className="link" onClick={out}>Sign out</button></div>
      </aside>
      <section>
        {err && <p className="err">{err}</p>}
        {res ? <Resource res={res} rows={rows} users={users} admin={user.role === "admin"} reload={load} setErr={setErr} /> : <Dashboard rows={rows} />}
      </section>
    </div>
  );
}
