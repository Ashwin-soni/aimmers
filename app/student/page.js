"use client";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Activity, BookOpenCheck, Megaphone, CalendarCheck, ExternalLink, Flame, KeyRound, LayoutGrid, Medal, PlayCircle, Sparkles, Trophy, Wallet } from "lucide-react";
import { useDemo } from "@/components/dashboard/DemoProvider";
import { Btn, Card, fmt, H, Input, Table, Tag } from "@/components/dashboard/ui";
import DashShell from "@/components/dashboard/DashShell";
import { Cradle } from "@/components/Physics";
import { Bubbles, Count, DotMatrix, ProgressRows, Sparkline, WCard, WeekBars, BLK, DARKFILL, LAV, LIME } from "@/components/dashboard/widgets";

const NAV = [["home", "Dashboard", LayoutGrid], ["attendance", "Attendance", CalendarCheck], ["board", "Leaderboard", Trophy], ["homework", "Homework", BookOpenCheck], ["lectures", "Lectures", PlayCircle], ["password", "Password", KeyRound]];

export default function StudentPage() {
  const d = useDemo(); const router = useRouter();
  const [tab, setTab] = useState("home");
  const leaving = useRef(false);
  const me = d.session?.role === "student" ? d.db.students.find((s) => s.id === d.session.id) : null;

  useEffect(() => { if (d.ready && !leaving.current && (!me || !me.active)) { if (me && !me.active) d.logout(); router.replace("/login"); } }, [d.ready, me]);
  if (!d.ready || !me) return <div className="grid min-h-screen place-items-center bg-ink text-sun"><Cradle /></div>;

  const B = me.batch; const attMap = d.db.attendance[B] || {}; const hwMap = d.db.homework[B] || {};
  const active = d.activeIn(B); const attDates = d.attDates(B); const hwDates = d.hwDates(B); const maxTotal = d.maxTotal(B);
  const lectures = d.db.lectures.filter((l) => l.batch === B); const bName = d.batchName(B);
  const notes = (d.db.announcements || []).filter((a) => a.target === "students" && a.active && (a.batch === "all" || a.batch === B)).sort((a, b) => b.id - a.id);
  const rank = d.ranking(B); const mine = rank.find((r) => r.id === me.id);
  const att = d.attendancePct(me.id); const hw = d.homeworkPct(me.id);

  const weeks = d.weeksOf(B);
  const myPct = weeks.map((w) => Math.round(((w.scores[me.id] ?? 0) / w.max) * 100));
  const avgPct = weeks.map((w) => { const v = active.map((s) => w.scores[s.id] ?? 0); return Math.round((v.reduce((a, b) => a + b, 0) / Math.max(v.length, 1) / w.max) * 100); });
  const testAvg = myPct.length ? Math.round(myPct.reduce((a, b) => a + b, 0) / myPct.length) : 0;
  const overall = maxTotal ? Math.round(((mine?.total ?? 0) / maxTotal) * 100) : 0;
  const myDates = attDates.filter((x) => me.id in attMap[x]);
  const present = myDates.filter((x) => attMap[x][me.id]).length;
  let streak = 0; for (let i = myDates.length - 1; i >= 0 && attMap[myDates[i]][me.id]; i--) streak++;
  const lastW = weeks[weeks.length - 1]; const lastScore = lastW ? lastW.scores[me.id] ?? 0 : 0;
  const cols = myDates.slice(-12).map((x) => (attMap[x][me.id] ? 3 : 0) + (hwMap[x]?.done?.[me.id] ? 3 : 0));
  const consistency = cols.length ? Math.round((cols.reduce((a, b) => a + b, 0) / (cols.length * 6)) * 100) : 0;
  const topPct = rank.length ? Math.round(((mine?.rank ?? rank.length) / rank.length) * 100) : 0;
  const bars = weeks.map((w, i) => ({ label: `W${w.n}`, a: myPct[i], b: avgPct[i] }));

  return (
    <DashShell nav={NAV} tab={tab} setTab={setTab} user={{ name: me.name, email: `${me.id.toLowerCase()}@aimmers.com` }} title={tab === "home" ? "Learning Overview" : NAV.find((n) => n[0] === tab)[1]} sub={tab === "home" ? `${bName} · Take control of your marks today!` : `${me.id} · ${bName}`} notif={notes.length} onLogout={() => { leaving.current = true; d.logout(); router.push("/"); }}>
      {tab === "home" && (
        <div>
        {notes.length > 0 && (
          <motion.section initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="mb-4 rounded-[1.6rem] bg-sun p-5 text-[#161616]" aria-label="Announcements">
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-[#161616] text-sun"><Megaphone size={18} className="bell-ring" /></span>
              <h3 className="font-display text-lg font-bold">Announcements</h3>
              <span className="ml-auto rounded-full bg-[#161616] px-2.5 py-0.5 text-xs font-bold text-sun">{notes.length} new</span>
            </div>
            <ul className="mt-3 space-y-2">
              {notes.slice(0, 3).map((a, i) => (
                <motion.li key={a.id} initial={{ opacity: 0, x: -14 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.15 + i * 0.1 }} className="flex flex-wrap items-baseline gap-x-3 rounded-2xl bg-white/60 px-4 py-2.5 text-sm">
                  <span className="font-semibold">{a.text}</span>
                  <span className="text-xs text-[#161616]/60">{fmt(a.date)} · {a.batch === "all" ? "All batches" : "Your batch"}</span>
                </motion.li>
              ))}
            </ul>
          </motion.section>
        )}
        <div className="grid gap-4 lg:grid-cols-[1fr_2fr]">
          <WCard icon={Wallet} title="Marks scored" className="lg:row-span-1">
            <div className="flex items-end gap-2"><p className="font-display text-4xl font-semibold"><Count v={mine?.total ?? 0} /></p><span className="mb-1 text-xs text-fg/50">of {maxTotal} marks</span><span className="mb-1 ml-auto rounded-full bg-sun px-2 py-0.5 text-[11px] font-bold text-[#161616]">+{lastScore} this week</span></div>
            <Bubbles items={[{ value: overall, label: "Overall", bg: LAV, fg: BLK }, { value: att, label: "Attendance", bg: DARKFILL, fg: "#fff" }, { value: hw, label: "Homework", bg: LIME, fg: BLK }]} />
            <ProgressRows rows={[{ pct: testAvg, label: "Test average", bg: LAV }, { pct: att, label: "Attendance", bg: DARKFILL }, { pct: hw, label: "Homework", bg: LIME }]} />
          </WCard>

          <div className="flex flex-col gap-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="flex flex-col gap-4">
                <WCard icon={Medal} title="Class rank" delay={0.05}>
                  <div className="flex items-end justify-between"><p className="font-display text-4xl font-semibold">#<Count v={mine?.rank ?? 0} /><span className="ml-1 text-xs text-fg/50">of {rank.length}</span></p><p className="text-right text-xs text-fg/50">Top<br /><b className="text-sm text-fg">{topPct}%</b></p></div>
                  <Sparkline values={myPct} />
                </WCard>
                <WCard icon={Flame} title="Present days" delay={0.1}>
                  <div className="flex items-end justify-between"><p className="font-display text-4xl font-semibold"><Count v={present} /><span className="ml-1 text-xs text-fg/50">of {myDates.length}</span></p><p className="text-right text-xs text-fg/50">Streak<br /><b className="text-sm text-fg">{streak} days</b></p></div>
                </WCard>
              </div>
              <WCard icon={Sparkles} title="Consistency" delay={0.15} right={<span className="rounded-full bg-sun px-2 py-0.5 text-[11px] font-bold text-[#161616]">{consistency}%</span>}>
                <p className="font-display text-4xl font-semibold"><Count v={consistency} /><span className="ml-1 text-xs text-fg/50">%</span></p>
                <p className="mb-4 text-xs text-fg/50">Attendance and homework, last 12 days</p>
                <DotMatrix cols={cols} />
              </WCard>
            </div>
            <WCard icon={Activity} title="Weekly test performance" dark delay={0.2} right={<span className="rounded-full bg-white/10 px-4 py-1.5 text-xs font-semibold">All weeks</span>}>
              <WeekBars data={bars} aLabel="Your score" bLabel="Class average" />
            </WCard>
          </div>
        </div>
        </div>
      )}

      {tab === "attendance" && (
        <Card>
          <H sub={`${att}% present overall`}>My attendance</H>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-6">
            {[...attDates].reverse().filter((x) => me.id in attMap[x]).map((x) => (
              <div key={x} className="rounded-2xl border border-fg/5 bg-row p-3 text-center"><p className="text-sm font-semibold">{fmt(x)}</p><div className="mt-2"><Tag ok={attMap[x][me.id]} /></div></div>
            ))}
          </div>
        </Card>
      )}

      {tab === "board" && (
        <Card>
          <H sub="Ranked by total of all weekly tests">Leaderboard</H>
          <Table>
            <thead><tr className="border-b border-fg/10 text-fg/50"><th className="py-2 pr-3">Rank</th><th className="pr-3">Student</th>{weeks.map((w) => <th key={w.n} className="pr-3">W{w.n}</th>)}<th>Total / {maxTotal}</th></tr></thead>
            <tbody>
              {rank.map((r) => (
                <tr key={r.id} className={`border-b border-fg/5 ${r.id === me.id ? "bg-sun-soft font-bold" : ""}`}>
                  <td className="py-3 pr-3">{r.rank <= 3 ? <Trophy size={16} className={r.rank === 1 ? "text-[#E0A800]" : r.rank === 2 ? "text-slate-400" : "text-[#B4682B]"} /> : r.rank}</td>
                  <td className="pr-3">{r.name}{r.id === me.id && " (you)"}</td>
                  {weeks.map((w) => <td key={w.n} className="pr-3">{w.scores[r.id] ?? "-"}</td>)}
                  <td className="font-display text-lg">{r.total}</td>
                </tr>
              ))}
            </tbody>
          </Table>
        </Card>
      )}

      {tab === "homework" && (
        <Card>
          <H sub={`${hw}% of homework done`}>My homework</H>
          <ul className="divide-y divide-fg/5">
            {[...hwDates].reverse().filter((x) => me.id in hwMap[x].done).map((x) => (
              <li key={x} className="flex items-center justify-between gap-3 py-3.5"><div><p className="font-semibold">{hwMap[x].title}</p><p className="text-xs text-fg/50">{fmt(x)}</p></div><Tag ok={hwMap[x].done[me.id]} yes="Done" no="Not done" /></li>
            ))}
          </ul>
        </Card>
      )}

      {tab === "lectures" && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {lectures.length === 0 && <Card>No lectures uploaded yet.</Card>}
          {[...lectures].reverse().map((l) => (
            <a key={l.id} href={l.url} target="_blank" rel="noopener noreferrer" className="group rounded-3xl border border-fg/5 bg-card p-5 shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl">
              <span className="rounded-full bg-brand-soft px-3 py-1 text-xs font-bold text-brand">{l.subject}</span>
              <p className="mt-3 font-display text-lg font-bold">{l.title}</p>
              <p className="mt-1 flex items-center gap-1.5 text-sm text-fg/50">{fmt(l.date)} <ExternalLink size={13} className="transition-transform group-hover:translate-x-0.5" /></p>
            </a>
          ))}
        </div>
      )}

      {tab === "password" && <ChangePassword me={me} d={d} />}
    </DashShell>
  );
}

function ChangePassword({ me, d }) {
  const [cur, setCur] = useState(""); const [nw, setNw] = useState(""); const [cf, setCf] = useState(""); const [msg, setMsg] = useState(null);
  const save = (e) => {
    e.preventDefault();
    if (cur !== me.pass) return setMsg({ ok: false, t: "Current password is wrong." });
    if (nw.length < 4) return setMsg({ ok: false, t: "New password must be at least 4 characters." });
    if (nw !== cf) return setMsg({ ok: false, t: "New passwords do not match." });
    d.update((db) => { db.students.find((s) => s.id === me.id).pass = nw; });
    setCur(""); setNw(""); setCf(""); setMsg({ ok: true, t: "Password changed. Use it next time you log in." });
  };
  return (
    <Card className="max-w-md">
      <H>Change password</H>
      <form onSubmit={save} className="space-y-3">
        <Input type="password" placeholder="Current password" value={cur} onChange={(e) => setCur(e.target.value)} />
        <Input type="password" placeholder="New password" value={nw} onChange={(e) => setNw(e.target.value)} />
        <Input type="password" placeholder="Confirm new password" value={cf} onChange={(e) => setCf(e.target.value)} />
        {msg && <p role="status" className={`rounded-xl px-4 py-2.5 text-sm font-medium ${msg.ok ? "bg-teal-soft text-teal" : "bg-rose-50 text-rose-700"}`}>{msg.t}</p>}
        <Btn>Save password</Btn>
      </form>
    </Card>
  );
}
