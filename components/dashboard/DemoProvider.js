"use client";
import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { makeSeed } from "@/lib/seed";

const Ctx = createContext(null);
const KEY = "aiimers-demo-v2";
export const useDemo = () => useContext(Ctx);

export default function DemoProvider({ children }) {
  const [db, setDb] = useState(() => makeSeed());
  const [session, setSession] = useState(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const s = localStorage.getItem(KEY); if (s) setDb({ ...makeSeed(), ...JSON.parse(s) });
      const u = sessionStorage.getItem(KEY + "-s"); if (u) setSession(JSON.parse(u));
    } catch {}
    setReady(true);
  }, []);
  useEffect(() => { if (ready) try { localStorage.setItem(KEY, JSON.stringify(db)); } catch {} }, [db, ready]);
  useEffect(() => {
    if (!ready) return;
    try { session ? sessionStorage.setItem(KEY + "-s", JSON.stringify(session)) : sessionStorage.removeItem(KEY + "-s"); } catch {}
  }, [session, ready]);

  const value = useMemo(() => {
    const update = (fn) => setDb((prev) => { const copy = JSON.parse(JSON.stringify(prev)); fn(copy); return copy; });

    const login = (id, pass) => {
      const u = id.trim();
      if (u.toLowerCase() === "admin") {
        if (pass === "admin123") { setSession({ role: "admin", id: "admin" }); return { ok: true, role: "admin" }; }
        return { ok: false, error: "Wrong ID or password" };
      }
      const s = db.students.find((x) => x.id.toLowerCase() === u.toLowerCase());
      if (!s || s.pass !== pass) return { ok: false, error: "Wrong ID or password" };
      if (!s.active) return { ok: false, error: "Access blocked by admin. Please contact the institute." };
      setSession({ role: "student", id: s.id }); return { ok: true, role: "student" };
    };
    const logout = () => setSession(null);

    // everything below is scoped to one batch
    const batchName = (b) => db.batches.find((x) => x.id === b)?.name ?? b;
    const inBatch = (b) => db.students.filter((s) => s.batch === b);
    const activeIn = (b) => inBatch(b).filter((s) => s.active);
    const attDates = (b) => Object.keys(db.attendance[b] || {}).sort();
    const hwDates = (b) => Object.keys(db.homework[b] || {}).sort();
    const weeksOf = (b) => db.weeks[b] || [];
    const maxTotal = (b) => weeksOf(b).reduce((a, w) => a + w.max, 0);
    const pct = (rows, ok) => (rows.length ? Math.round((rows.filter(ok).length / rows.length) * 100) : 0);

    const attendancePct = (id) => {
      const b = db.students.find((s) => s.id === id)?.batch; const m = db.attendance[b] || {};
      const ds = Object.keys(m).filter((x) => id in m[x]); return pct(ds, (x) => m[x][id]);
    };
    const homeworkPct = (id) => {
      const b = db.students.find((s) => s.id === id)?.batch; const m = db.homework[b] || {};
      const ds = Object.keys(m).filter((x) => id in m[x].done); return pct(ds, (x) => m[x].done[id]);
    };
    const ranking = (b) => {
      const rows = activeIn(b).map((s) => ({ ...s, total: weeksOf(b).reduce((a, w) => a + (w.scores[s.id] ?? 0), 0) }));
      rows.sort((a, c) => c.total - a.total);
      let rank = 0, last = null;
      return rows.map((r, i) => { if (r.total !== last) { rank = i + 1; last = r.total; } return { ...r, rank }; });
    };

    return { db, update, session, ready, login, logout, batchName, inBatch, activeIn, attDates, hwDates, weeksOf, maxTotal, attendancePct, homeworkPct, ranking, reset: () => setDb(makeSeed()) };
  }, [db, session, ready]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
