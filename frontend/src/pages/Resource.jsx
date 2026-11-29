import { useState } from "react";
import { api } from "../api.js";

export default function Resource({ res, rows, users, admin, reload, setErr }) {
  const list = rows[res.key] || [];
  const [f, setF] = useState({});
  const opts = (ref) => (ref === "users" ? users : rows[ref] || []);
  const refOf = (c) => res.fields.find((x) => x.name === c)?.ref;
  const label = (c) => res.fields.find((x) => x.name === c)?.label || c.replace(/_id$/, "").replace("_", " ");
  const nameOf = (ref, id) => { const o = opts(ref).find((x) => x.id === id); return o ? o.name || o.title : "—"; };
  const save = async (path, m, b) => {
    try { setErr(""); await api(path, m, b); await reload(); return true; }
    catch (e) { setErr(e.message); return false; }
  };
  const add = async (e) => { e.preventDefault(); if (await save("/" + res.key, "POST", f)) setF({}); };
  const input = (x) => {
    const v = f[x.name] ?? "";
    const ch = (e) => {
      const t = e.target.value, n = { ...f };
      if (t === "") delete n[x.name]; else n[x.name] = x.ref ? Number(t) : t;
      setF(n);
    };
    if (x.ref) return <select value={v} onChange={ch}><option value="">None</option>{opts(x.ref).map((o) => <option key={o.id} value={o.id}>{o.name || o.title}</option>)}</select>;
    if (x.options) return <select value={v} onChange={ch}><option value="">Default</option>{x.options.map((o) => <option key={o}>{o}</option>)}</select>;
    if (x.type === "textarea") return <textarea rows={3} value={v} onChange={ch} />;
    return <input type={x.type || "text"} value={v} onChange={ch} required={x === res.fields[0]} />;
  };
  const cell = (r, c) => {
    if (c === "status") return <select value={r.status} onChange={(e) => save(`/${res.key}/${r.id}`, "PATCH", { status: e.target.value })}>{res.statuses.map((s) => <option key={s}>{s}</option>)}</select>;
    if (refOf(c)) return nameOf(refOf(c), r[c]);
    if (c === "created_at") return String(r[c]).slice(0, 10);
    return r[c] || "—";
  };
  return (
    <>
      <h1>{res.label}</h1>
      <form className="add" onSubmit={add}>
        {res.fields.map((x) => <label key={x.name}>{x.label || x.name}{input(x)}</label>)}
        <button className="primary">{res.addLabel}</button>
      </form>
      {list.length === 0 ? <p className="empty">{res.empty}</p> : (
        <div className="scroll">
          <table>
            <thead><tr>{res.cols.map((c) => <th key={c}>{label(c)}</th>)}{admin && <th />}</tr></thead>
            <tbody>
              {list.map((r) => (
                <tr key={r.id}>
                  {res.cols.map((c) => <td key={c}>{cell(r, c)}</td>)}
                  {admin && <td><button className="link" onClick={() => save(`/${res.key}/${r.id}`, "DELETE")}>Delete</button></td>}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
