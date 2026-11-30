"use client";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Activity, Megaphone, BarChart3, BookOpenCheck, CalendarCheck, GraduationCap, LayoutGrid, Medal, PlayCircle, Sparkles, Trash2, Users } from "lucide-react";
import { useDemo } from "@/components/dashboard/DemoProvider";
import { iso } from "@/lib/seed";
import { Bar, Btn, Card, fmt, H, Input, Table, Toggle } from "@/components/dashboard/ui";
import DashShell from "@/components/dashboard/DashShell";
import { Cradle } from "@/components/Physics";
import { Bubbles, Count, DotMatrix, Sparkline, WCard, WeekBars, BLK, DARKFILL, LAV, LIME } from "@/components/dashboard/widgets";

const NAV = [["overview", "Overview", LayoutGrid], ["students", "Students", Users], ["attendance", "Attendance", CalendarCheck], ["scores", "Weekly scores", BarChart3], ["homework", "Homework", BookOpenCheck], ["lectures", "Lectures", PlayCircle], ["announce", "Announcements", Megaphone]];

export default function AdminPage() {
  const d = useDemo(); const router = useRouter();
  const [tab, setTab] = useState("overview");
  const [batch, setBatch] = useState("all");
  const leaving = useRef(false);
  const ok = d.session?.role === "admin";
  useEffect(() => { if (d.ready && !ok && !leaving.current) router.replace("/login"); }, [d.ready, ok]);
  if (!d.ready || !ok) return <div className="grid min-h-screen place-items-center bg-ink text-sun"><Cradle /></div>;

  const allowAll = tab === "overview" || tab === "students" || tab === "announce";
  const live = (d.db.announcements || []).filter((a) => a.active).length;
  const b = batch === "all" && !allowAll ? d.db.batches[0].id : batch;
  const blocked = d.db.students.filter((s) => !s.active).length;
  const title = tab === "overview" ? (b === "all" ? "Institute Overview" : `${d.batchName(b)} Overview`) : NAV.find((n) => n[0] === tab)[1];

  return (
    <DashShell nav={NAV.map((n) => (n[0] === "announce" ? [...n, live || null] : n))} tab={tab} setTab={setTab} user={{ name: "Admin", email: "admin@aimmers.com" }} title={title} sub={tab === "announce" ? "Post notices for the website and the student dashboard, each on its own." : allowAll ? "Pick a batch to see only its students and records." : `Batch: ${d.batchName(b)}. Everything below applies to this batch only.`} notif={blocked} onLogout={() => { leaving.current = true; d.logout(); router.push("/"); }}>
      {tab !== "announce" && <BatchBar d={d} value={b} onChange={setBatch} allowAll={allowAll} />}
      {tab === "overview" && <Overview d={d} batch={b} onPick={setBatch} />}
      {tab === "students" && <Students d={d} batch={b} />}
      {tab === "attendance" && <Attendance d={d} b={b} />}
      {tab === "scores" && <Scores d={d} b={b} />}
      {tab === "homework" && <Homework d={d} b={b} />}
      {tab === "lectures" && <Lectures d={d} b={b} />}
      {tab === "announce" && <Announcements d={d} />}
    </DashShell>
  );
}

function BatchBar({ d, value, onChange, allowAll }) {
  const items = [...(allowAll ? [{ id: "all", name: "All batches" }] : []), ...d.db.batches];
  return (
    <div role="tablist" aria-label="Batch" className="no-scrollbar -mx-1 mb-5 flex gap-2 overflow-x-auto px-1 pb-1">
      {items.map((x) => {
        const on = value === x.id; const n = x.id === "all" ? d.db.students.length : d.inBatch(x.id).length;
        return (
          <button key={x.id} role="tab" aria-selected={on} onClick={() => onChange(x.id)} className={`relative shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition-colors ${on ? "text-pilltext" : "bg-card text-fg/70 hover:text-fg"}`}>
            {on && <motion.span layoutId="batch-pill" className="absolute inset-0 rounded-full bg-pill" transition={{ type: "spring", stiffness: 420, damping: 34 }} />}
            <span className="relative">{x.name} <span className="ml-0.5 text-xs opacity-60">{n}</span></span>
          </button>
        );
      })}
    </div>
  );
}

function batchStats(d, id) {
  const act = d.activeIn(id); const n = Math.max(act.length, 1); const weeks = d.weeksOf(id);
  const attAvg = Math.round(act.reduce((a, s) => a + d.attendancePct(s.id), 0) / n);
  const hwAvg = Math.round(act.reduce((a, s) => a + d.homeworkPct(s.id), 0) / n);
  const avgPct = weeks.map((w) => Math.round((act.reduce((a, s) => a + (w.scores[s.id] ?? 0), 0) / n / w.max) * 100));
  const topPct = weeks.map((w) => Math.round((Math.max(0, ...act.map((s) => w.scores[s.id] ?? 0)) / w.max) * 100));
  const testAvg = avgPct.length ? Math.round(avgPct.reduce((a, c) => a + c, 0) / avgPct.length) : 0;
  const m = d.db.attendance[id] || {}; const dates = d.attDates(id);
  const dayCols = dates.slice(-12).map((x) => { const e = Object.values(m[x]); return Math.round((e.filter(Boolean).length / Math.max(e.length, 1)) * 6); });
  return { act, weeks, attAvg, hwAvg, avgPct, topPct, testAvg, dayCols, lastDay: dates[dates.length - 1], rank: d.ranking(id) };
}

function Overview({ d, batch, onPick }) {
  if (batch === "all") {
    const rows = d.db.batches.map((bt) => ({ bt, s: batchStats(d, bt.id) }));
    return (
      <div className="space-y-4">
        <div className="grid gap-4 sm:grid-cols-3">
          <WCard icon={GraduationCap} title="Students"><p className="font-display text-4xl font-semibold"><Count v={d.db.students.length} /></p><p className="text-xs text-fg/50">{d.db.students.filter((s) => !s.active).length} blocked</p></WCard>
          <WCard icon={LayoutGrid} title="Batches" delay={0.05}><p className="font-display text-4xl font-semibold"><Count v={d.db.batches.length} /></p><p className="text-xs text-fg/50">Each has its own records</p></WCard>
          <WCard icon={PlayCircle} title="Lectures" delay={0.1}><p className="font-display text-4xl font-semibold"><Count v={d.db.lectures.length} /></p><p className="text-xs text-fg/50">Across all batches</p></WCard>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {rows.map(({ bt, s }, i) => (
            <motion.button key={bt.id} onClick={() => onPick(bt.id)} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 * i }} whileHover={{ y: -5 }} className="rounded-[1.6rem] bg-card p-5 text-left transition-shadow hover:shadow-xl">
              <div className="flex items-center justify-between"><h3 className="font-display text-lg font-bold">{bt.name}</h3><span className="rounded-full bg-ink px-3 py-1 text-xs font-bold text-sun">{s.act.length} students</span></div>
              <div className="mt-4 space-y-3">
                {[["Attendance", s.attAvg, DARKFILL], ["Homework", s.hwAvg, LIME], ["Tests", s.testAvg, LAV]].map(([l, v, c]) => (
                  <div key={l}><div className="mb-1 flex justify-between text-xs font-semibold"><span className="text-fg/60">{l}</span><span>{v}%</span></div><div className="h-2 overflow-hidden rounded-full bg-row"><motion.div initial={{ width: 0 }} animate={{ width: `${v}%` }} transition={{ type: "spring", stiffness: 70, damping: 14, delay: 0.2 + i * 0.04 }} className="h-full rounded-full" style={{ background: c }} /></div></div>
                ))}
              </div>
              <p className="mt-4 text-xs font-semibold text-brand">Open batch →</p>
            </motion.button>
          ))}
        </div>
      </div>
    );
  }
  const s = batchStats(d, batch); const top = s.rank[0];
  return (
    <div className="grid gap-4 lg:grid-cols-[1fr_2fr]">
      <WCard icon={GraduationCap} title="Class pulse">
        <div className="flex items-end gap-2"><p className="font-display text-4xl font-semibold"><Count v={s.act.length} /></p><span className="mb-1 text-xs text-fg/50">active students</span></div>
        <Bubbles items={[{ value: s.testAvg, label: "Test avg", bg: LAV, fg: BLK }, { value: s.attAvg, label: "Attendance", bg: DARKFILL, fg: "#fff" }, { value: s.hwAvg, label: "Homework", bg: LIME, fg: BLK }]} />
        <p className="mt-2 text-xs text-fg/50">Averages for {d.batchName(batch)}.</p>
      </WCard>
      <div className="flex flex-col gap-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-4">
            <WCard icon={Medal} title="Top of the batch" delay={0.05}>
              <p className="font-display text-3xl font-semibold">{top ? top.name : "-"}</p>
              <p className="text-xs text-fg/50">{top ? `${top.total} of ${d.maxTotal(batch)} marks` : "No scores yet"}</p>
              <Sparkline values={s.avgPct} />
            </WCard>
            <WCard icon={Sparkles} title="Last class" delay={0.1}>
              <p className="font-display text-3xl font-semibold">{s.lastDay ? fmt(s.lastDay) : "-"}</p>
              <p className="text-xs text-fg/50">{d.inBatch(batch).length - s.act.length} blocked, {d.db.lectures.filter((l) => l.batch === batch).length} lectures</p>
            </WCard>
          </div>
          <WCard icon={CalendarCheck} title="Attendance rhythm" delay={0.15}>
            <p className="mb-4 text-xs text-fg/50">Share of the batch present, last 12 days</p>
            <DotMatrix cols={s.dayCols} />
          </WCard>
        </div>
        <WCard icon={Activity} title="Weekly test results" dark delay={0.2} right={<span className="rounded-full bg-white/10 px-4 py-1.5 text-xs font-semibold">All weeks</span>}>
          <WeekBars data={s.weeks.map((w, i) => ({ label: `W${w.n}`, a: s.avgPct[i], b: s.topPct[i] }))} aLabel="Batch average" bLabel="Highest score" />
        </WCard>
      </div>
    </div>
  );
}

function Students({ d, batch }) {
  const all = d.db.students;
  const nextNum = Math.max(0, ...all.map((s) => parseInt(s.id.replace(/\D/g, ""), 10) || 0)) + 1;
  const next = `AIM${String(nextNum).padStart(3, "0")}`;
  const start = batch === "all" ? d.db.batches[0].id : batch;
  const [f, setF] = useState({ name: "", id: "", pass: "", batch: start });
  const [err, setErr] = useState("");
  useEffect(() => { setF((x) => ({ ...x, batch: start })); }, [start]);
  const list = batch === "all" ? all : d.inBatch(batch);

  const add = (e) => {
    e.preventDefault();
    const id = (f.id || next).trim().toUpperCase();
    if (!f.name.trim() || !f.pass) return setErr("Enter a name and a password.");
    if (all.some((s) => s.id === id)) return setErr("That ID already exists.");
    d.update((db) => db.students.push({ id, name: f.name.trim(), pass: f.pass, batch: f.batch, active: true }));
    setF({ name: "", id: "", pass: "", batch: f.batch }); setErr("");
  };
  return (
    <div className="space-y-6">
      <Card>
        <H sub="Only students listed here and marked Allowed can open the student dashboard. Each student sees only their own batch.">Add a student</H>
        <form onSubmit={add} className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          <Input placeholder="Full name" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} />
          <Input placeholder={`Login ID (${next})`} value={f.id} onChange={(e) => setF({ ...f, id: e.target.value })} />
          <Input placeholder="Password" value={f.pass} onChange={(e) => setF({ ...f, pass: e.target.value })} />
          <select aria-label="Batch" value={f.batch} onChange={(e) => setF({ ...f, batch: e.target.value })} className="rounded-xl border border-fg/15 bg-card px-3 py-2.5">{d.db.batches.map((x) => <option key={x.id} value={x.id}>{x.name}</option>)}</select>
          <Btn>Add student</Btn>
        </form>
        {err && <p role="alert" className="mt-3 text-sm font-medium text-rose-600">{err}</p>}
      </Card>
      <Card>
        <H sub={`${list.length} students`}>{batch === "all" ? "All students" : d.batchName(batch)}</H>
        <Table>
          <thead><tr className="border-b border-fg/10 text-fg/50"><th className="py-2">ID</th><th>Name</th><th>Batch</th><th>Password</th><th>Access</th><th /></tr></thead>
          <tbody>
            {list.map((s) => (
              <tr key={s.id} className="border-b border-fg/5">
                <td className="py-3 font-semibold">{s.id}</td><td>{s.name}</td><td>{d.batchName(s.batch)}</td><td className="font-mono text-xs">{s.pass}</td>
                <td><Toggle ok={s.active} yes="Allowed" no="Blocked" onClick={() => d.update((db) => { const x = db.students.find((y) => y.id === s.id); x.active = !x.active; })} /></td>
                <td><button aria-label={`Remove ${s.name}`} onClick={() => d.update((db) => { db.students = db.students.filter((y) => y.id !== s.id); })} className="text-rose-500 hover:text-rose-700"><Trash2 size={17} /></button></td>
              </tr>
            ))}
          </tbody>
        </Table>
        <p className="mt-4 text-xs text-fg/50">Demo only: passwords are shown here so you can follow the flow. In the real build they are hashed and the admin can only reset them.</p>
        <button onClick={() => { if (confirm("Reset all demo data to the starting sample?")) d.reset(); }} className="mt-3 text-sm font-semibold text-rose-600 hover:underline">Reset demo data</button>
      </Card>
    </div>
  );
}

function Attendance({ d, b }) {
  const act = d.activeIn(b);
  const [date, setDate] = useState(iso(new Date()));
  const [marks, setMarks] = useState({});
  const [saved, setSaved] = useState(false);
  useEffect(() => {
    const ex = (d.db.attendance[b] || {})[date] || {};
    setMarks(Object.fromEntries(act.map((s) => [s.id, s.id in ex ? ex[s.id] : true]))); setSaved(false);
  }, [date, b, d.db.students.length]);
  const save = () => { d.update((db) => { db.attendance[b] = db.attendance[b] || {}; db.attendance[b][date] = { ...marks }; }); setSaved(true); };
  return (
    <div className="space-y-6">
      <Card>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div><H sub="Tap a name to switch between Present and Absent.">Mark attendance, {d.batchName(b)}</H><Input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="max-w-[200px]" /></div>
          <div className="flex gap-2">
            <button onClick={() => setMarks(Object.fromEntries(act.map((s) => [s.id, true])))} className="rounded-full border border-fg/15 px-4 py-2 text-sm font-semibold hover:bg-row">All present</button>
            <Btn onClick={save}>Save attendance</Btn>
          </div>
        </div>
        {saved && <p role="status" className="mt-3 rounded-xl bg-teal-soft px-4 py-2 text-sm font-medium text-teal">Attendance saved for {fmt(date)}.</p>}
        {act.length === 0 && <p className="mt-5 text-sm text-fg/50">No active students in this batch yet. Add some in the Students tab.</p>}
        <ul className="mt-5 grid gap-2 sm:grid-cols-2">
          {act.map((s) => (
            <li key={s.id} className="flex items-center justify-between rounded-2xl bg-row px-4 py-3"><span><span className="font-semibold">{s.name}</span> <span className="text-xs text-fg/45">{s.id}</span></span><Toggle ok={!!marks[s.id]} onClick={() => { setMarks({ ...marks, [s.id]: !marks[s.id] }); setSaved(false); }} /></li>
          ))}
        </ul>
      </Card>
      <Card>
        <H>Attendance summary</H>
        <div className="grid gap-4 sm:grid-cols-2">
          {act.map((s) => <div key={s.id}><div className="mb-1 flex justify-between text-sm"><span className="font-semibold">{s.name}</span><span>{d.attendancePct(s.id)}%</span></div><Bar pct={d.attendancePct(s.id)} /></div>)}
        </div>
      </Card>
    </div>
  );
}

function Scores({ d, b }) {
  const act = d.activeIn(b); const weeks = d.weeksOf(b); const n = weeks.length + 1; const lastMax = weeks.length ? weeks[weeks.length - 1].max : 50;
  const [title, setTitle] = useState(`Week ${n} test`); const [max, setMax] = useState(lastMax); const [sc, setSc] = useState({}); const [msg, setMsg] = useState("");
  useEffect(() => { setTitle(`Week ${n} test`); }, [n, b]);
  useEffect(() => { setMax(lastMax); setSc({}); setMsg(""); }, [b]);
  const publish = () => {
    const m = Number(max) || 50;
    d.update((db) => { db.weeks[b] = db.weeks[b] || []; db.weeks[b].push({ n, title, max: m, scores: Object.fromEntries(act.map((s) => [s.id, Math.min(Number(sc[s.id]) || 0, m)])) }); });
    setSc({}); setMsg(`Week ${n} published for ${d.batchName(b)}. Rankings updated.`);
  };
  const rank = d.ranking(b);
  return (
    <div className="space-y-6">
      <Card>
        <H sub="Enter every student's marks. Weekly scores add up into this batch's leaderboard.">Publish week {n} scores, {d.batchName(b)}</H>
        <div className="mb-4 grid max-w-md grid-cols-[1fr_110px] gap-3">
          <label className="text-xs font-semibold text-fg/60">Test title<Input value={title} onChange={(e) => setTitle(e.target.value)} className="mt-1" /></label>
          <label className="text-xs font-semibold text-fg/60">Max marks<Input type="number" value={max} onChange={(e) => setMax(e.target.value)} className="mt-1" /></label>
        </div>
        <ul className="grid gap-2 sm:grid-cols-2">
          {act.map((s) => (
            <li key={s.id} className="flex items-center justify-between gap-3 rounded-2xl bg-row px-4 py-2.5"><span className="text-sm font-semibold">{s.name}</span><Input type="number" min="0" max={max} value={sc[s.id] ?? ""} onChange={(e) => setSc({ ...sc, [s.id]: e.target.value })} className="!w-24 text-center" aria-label={`Marks for ${s.name}`} /></li>
          ))}
        </ul>
        <div className="mt-5 flex flex-wrap items-center gap-4"><Btn onClick={publish}>Publish week {n} scores</Btn>{msg && <span role="status" className="text-sm font-medium text-teal">{msg}</span>}</div>
      </Card>
      <Card>
        <H sub="Every student, every week, with cumulative total.">All weekly scores</H>
        <Table>
          <thead><tr className="border-b border-fg/10 text-fg/50"><th className="py-2 pr-3">Rank</th><th className="pr-3">Student</th>{weeks.map((w) => <th key={w.n} className="pr-3">W{w.n}<span className="block text-[10px] font-normal">/{w.max}</span></th>)}<th>Total / {d.maxTotal(b)}</th></tr></thead>
          <tbody>{rank.map((r) => <tr key={r.id} className="border-b border-fg/5"><td className="py-3 pr-3 font-bold">{r.rank}</td><td className="pr-3">{r.name}</td>{weeks.map((w) => <td key={w.n} className="pr-3">{w.scores[r.id] ?? "-"}</td>)}<td className="font-display text-lg font-bold">{r.total}</td></tr>)}</tbody>
        </Table>
      </Card>
    </div>
  );
}

function Homework({ d, b }) {
  const act = d.activeIn(b); const hw = d.db.homework[b] || {};
  const [date, setDate] = useState(iso(new Date())); const [title, setTitle] = useState(""); const [done, setDone] = useState({}); const [saved, setSaved] = useState(false);
  useEffect(() => {
    const ex = (d.db.homework[b] || {})[date];
    setTitle(ex?.title || ""); setDone(Object.fromEntries(act.map((s) => [s.id, ex && s.id in ex.done ? ex.done[s.id] : true]))); setSaved(false);
  }, [date, b, d.db.students.length]);
  const save = () => { if (!title.trim()) return; d.update((db) => { db.homework[b] = db.homework[b] || {}; db.homework[b][date] = { title: title.trim(), done: { ...done } }; }); setSaved(true); };
  const dates = d.hwDates(b);
  return (
    <div className="space-y-6">
      <Card>
        <H sub="Same as attendance: pick a date, then mark who finished.">Record homework, {d.batchName(b)}</H>
        <div className="grid gap-3 sm:grid-cols-[200px_1fr_auto]"><Input type="date" value={date} onChange={(e) => setDate(e.target.value)} /><Input placeholder="Homework title" value={title} onChange={(e) => { setTitle(e.target.value); setSaved(false); }} /><Btn onClick={save}>Save homework</Btn></div>
        {saved && <p role="status" className="mt-3 rounded-xl bg-teal-soft px-4 py-2 text-sm font-medium text-teal">Homework saved for {fmt(date)}.</p>}
        <ul className="mt-5 grid gap-2 sm:grid-cols-2">
          {act.map((s) => <li key={s.id} className="flex items-center justify-between rounded-2xl bg-row px-4 py-3"><span className="font-semibold">{s.name}</span><Toggle ok={!!done[s.id]} yes="Done" no="Not done" onClick={() => { setDone({ ...done, [s.id]: !done[s.id] }); setSaved(false); }} /></li>)}
        </ul>
      </Card>
      <Card>
        <H sub="All students of this batch against all dates.">Homework record</H>
        <Table>
          <thead><tr className="border-b border-fg/10 text-fg/50"><th className="py-2 pr-3">Student</th>{dates.map((x) => <th key={x} className="pr-3 text-center">{fmt(x)}</th>)}<th>Done</th></tr></thead>
          <tbody>{act.map((s) => <tr key={s.id} className="border-b border-fg/5"><td className="py-3 pr-3 font-semibold">{s.name}</td>{dates.map((x) => <td key={x} className="pr-3 text-center">{s.id in hw[x].done ? (hw[x].done[s.id] ? <span className="text-teal">✓</span> : <span className="text-rose-500">✗</span>) : "-"}</td>)}<td className="font-bold">{d.homeworkPct(s.id)}%</td></tr>)}</tbody>
        </Table>
      </Card>
    </div>
  );
}

function Lectures({ d, b }) {
  const subjects = d.db.batches.find((x) => x.id === b)?.subjects ?? [];
  const [f, setF] = useState({ title: "", subject: subjects[0] ?? "", url: "" });
  useEffect(() => { setF({ title: "", subject: subjects[0] ?? "", url: "" }); }, [b]);
  const list = d.db.lectures.filter((l) => l.batch === b);
  const add = (e) => {
    e.preventDefault(); if (!f.title.trim() || !f.url.trim()) return;
    d.update((db) => db.lectures.push({ id: Date.now(), batch: b, title: f.title.trim(), subject: f.subject, url: f.url.trim(), date: iso(new Date()) }));
    setF({ ...f, title: "", url: "" });
  };
  return (
    <div className="space-y-6">
      <Card>
        <H sub="Upload the video as unlisted on YouTube and paste the link. Only students of this batch will see it.">Add recorded lecture, {d.batchName(b)}</H>
        <form onSubmit={add} className="grid gap-3 sm:grid-cols-2 lg:grid-cols-[1.4fr_190px_1.4fr_auto]">
          <Input placeholder="Lecture title" value={f.title} onChange={(e) => setF({ ...f, title: e.target.value })} />
          <select aria-label="Subject" value={f.subject} onChange={(e) => setF({ ...f, subject: e.target.value })} className="rounded-xl border border-fg/15 bg-card px-3 py-2.5">{subjects.map((s) => <option key={s}>{s}</option>)}</select>
          <Input placeholder="YouTube link" value={f.url} onChange={(e) => setF({ ...f, url: e.target.value })} />
          <Btn>Add lecture</Btn>
        </form>
      </Card>
      <Card>
        <H>{list.length} lectures</H>
        <ul className="divide-y divide-fg/5">
          {list.map((l) => <li key={l.id} className="flex items-center justify-between gap-3 py-3"><div><p className="font-semibold">{l.title}</p><p className="text-xs text-fg/50">{l.subject} · {fmt(l.date)}</p></div><button aria-label={`Remove ${l.title}`} onClick={() => d.update((db) => { db.lectures = db.lectures.filter((x) => x.id !== l.id); })} className="text-rose-500"><Trash2 size={17} /></button></li>)}
        </ul>
      </Card>
    </div>
  );
}

function Announcements({ d }) {
  const [f, setF] = useState({ text: "", target: "website", batch: "all", link: "", linkText: "" });
  const [msg, setMsg] = useState("");
  const list = [...(d.db.announcements || [])].sort((a, b) => b.id - a.id);
  const toWebsite = f.target === "website";
  const publish = (e) => {
    e.preventDefault();
    if (!f.text.trim()) return setMsg("Write the announcement first.");
    d.update((db) => {
      db.announcements = db.announcements || [];
      db.announcements.push({ id: Date.now(), target: f.target, batch: toWebsite ? undefined : f.batch, text: f.text.trim(), link: toWebsite ? f.link.trim() : "", linkText: f.linkText.trim(), active: true, date: iso(new Date()) });
    });
    setF({ ...f, text: "", link: "", linkText: "" });
    setMsg(`Published on the ${toWebsite ? "website" : "student dashboard"}.`);
  };
  const where = (a) => (a.target === "website" ? "Website" : `Students: ${a.batch === "all" ? "all batches" : d.batchName(a.batch)}`);
  return (
    <div className="space-y-6">
      <Card>
        <H sub="Website notices show in a bar at the very top of every public page. Student notices show at the top of the student dashboard.">New announcement</H>
        <form onSubmit={publish} className="space-y-4">
          <div role="radiogroup" aria-label="Where to show it" className="inline-flex rounded-full bg-row p-1">
            {[["website", "Website"], ["students", "Student dashboard"]].map(([k, label]) => (
              <button key={k} type="button" role="radio" aria-checked={f.target === k} onClick={() => { setF({ ...f, target: k }); setMsg(""); }} className={`relative rounded-full px-5 py-2 text-sm font-semibold ${f.target === k ? "text-pilltext" : "text-fg/60"}`}>
                {f.target === k && <motion.span layoutId="ann-target" className="absolute inset-0 rounded-full bg-pill" transition={{ type: "spring", stiffness: 420, damping: 34 }} />}
                <span className="relative">{label}</span>
              </button>
            ))}
          </div>
          <textarea aria-label="Announcement text" rows={3} maxLength={200} placeholder="Write the announcement..." value={f.text} onChange={(e) => { setF({ ...f, text: e.target.value }); setMsg(""); }} className="w-full rounded-xl border border-fg/15 bg-card px-4 py-3 outline-none transition focus:border-brand focus:ring-4 focus:ring-brand/10" />
          {toWebsite ? (
            <div className="grid gap-3 sm:grid-cols-2">
              <Input placeholder="Link text (optional), e.g. See courses" value={f.linkText} onChange={(e) => setF({ ...f, linkText: e.target.value })} />
              <Input placeholder="Link (optional), e.g. /courses" value={f.link} onChange={(e) => setF({ ...f, link: e.target.value })} />
            </div>
          ) : (
            <select aria-label="Audience" value={f.batch} onChange={(e) => setF({ ...f, batch: e.target.value })} className="rounded-xl border border-fg/15 bg-card px-3 py-2.5"><option value="all">All batches</option>{d.db.batches.map((x) => <option key={x.id} value={x.id}>{x.name}</option>)}</select>
          )}
          <div className="rounded-2xl bg-row p-4">
            <p className="mb-2 text-xs font-semibold text-fg/50">Preview</p>
            {toWebsite ? (
              <div className="flex items-center overflow-hidden rounded-xl bg-ink text-sm text-white"><span className="flex shrink-0 items-center gap-2 bg-sun px-3 py-2 font-bold text-[#161616]"><Megaphone size={14} /> Notice</span><span className="truncate px-3">{f.text || "Your announcement appears here"} {f.link && <b className="text-sun underline">{f.linkText || "Learn more"}</b>}</span></div>
            ) : (
              <div className="rounded-xl bg-sun px-4 py-3 text-sm font-semibold text-[#161616]">{f.text || "Your announcement appears here"}</div>
            )}
          </div>
          <div className="flex flex-wrap items-center gap-4"><Btn>Publish announcement</Btn>{msg && <span role="status" className="text-sm font-medium text-teal">{msg}</span>}</div>
        </form>
      </Card>
      <Card>
        <H sub="Switch one off to hide it without deleting.">All announcements</H>
        {list.length === 0 && <p className="text-sm text-fg/50">No announcements yet.</p>}
        <ul className="divide-y divide-fg/5">
          {list.map((a) => (
            <li key={a.id} className="flex flex-wrap items-center justify-between gap-3 py-3.5">
              <div className="min-w-0 flex-1"><p className="font-semibold">{a.text}</p><p className="mt-0.5 text-xs text-fg/50">{where(a)} · {fmt(a.date)}</p></div>
              <Toggle ok={a.active} yes="Live" no="Hidden" onClick={() => d.update((db) => { const x = db.announcements.find((y) => y.id === a.id); x.active = !x.active; })} />
              <button aria-label="Delete announcement" onClick={() => d.update((db) => { db.announcements = db.announcements.filter((y) => y.id !== a.id); })} className="text-rose-500"><Trash2 size={17} /></button>
            </li>
          ))}
        </ul>
      </Card>
    </div>
  );
}
