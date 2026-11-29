import cfg from "../config.js";

export default function Dashboard({ rows }) {
  return (
    <>
      <h1>Overview</h1>
      {cfg.resources.map((r) => {
        const list = rows[r.key] || [];
        const n = (s) => list.filter((x) => x.status === s).length;
        return (
          <div className="pipe" key={r.key}>
            <h3>{r.label}<span>{list.length} total</span></h3>
            <div className="bar">{r.statuses.map((s, i) => <i key={s} style={{ flex: n(s), background: `var(--s${i})` }} />)}</div>
            <ul>{r.statuses.map((s, i) => <li key={s}><b style={{ background: `var(--s${i})` }} />{s.replace("_", " ")}: {n(s)}</li>)}</ul>
          </div>
        );
      })}
    </>
  );
}
