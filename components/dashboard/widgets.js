"use client";
import { useEffect, useState } from "react";
import { animate, motion } from "framer-motion";
import { MoreHorizontal } from "lucide-react";

export const LIME = "#D8F36A", LAV = "#B4A7F5", BLK = "#161616", DARKFILL = "rgb(var(--bubble))";

export function useCount(v, dur = 1.1) {
  const [n, setN] = useState(0);
  useEffect(() => { const c = animate(0, v, { duration: dur, ease: "easeOut", onUpdate: (x) => setN(Math.round(x)) }); return () => c.stop(); }, [v, dur]);
  return n;
}
export const Count = ({ v, suffix = "" }) => <>{useCount(v)}{suffix}</>;

export function WCard({ icon: Icon, title, children, className = "", dark = false, right, delay = 0 }) {
  return (
    <motion.section initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay }} className={`rounded-[1.6rem] p-5 ${dark ? "bg-darkcard text-white" : "bg-card text-fg"} ${className}`}>
      <header className="mb-3 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <span className={`grid h-9 w-9 place-items-center rounded-full ${dark ? "bg-white/10" : "bg-row"}`}><Icon size={17} /></span>
          <h3 className="text-[15px] font-semibold">{title}</h3>
        </div>
        {right ?? <MoreHorizontal size={18} className="opacity-40" />}
      </header>
      {children}
    </motion.section>
  );
}

// Overlapping circles. Each one "drops in" on a bouncy spring and then bobs like it is floating.
export function Bubbles({ items }) {
  const pos = [{ left: 0, top: 0 }, { right: 0, top: "16%" }, { left: "32%", bottom: 0 }];
  return (
    <div className="relative mx-auto h-[250px] w-full max-w-[300px]">
      {items.slice(0, 3).map((b, i) => {
        const d = Math.round(78 + Math.min(100, b.value) * 0.78);
        return (
          <motion.div key={b.label} style={{ ...pos[i], width: d, height: d, zIndex: 3 - i }} className="absolute" initial={{ scale: 0, y: -60 }} animate={{ scale: 1, y: 0 }} transition={{ type: "spring", stiffness: 170, damping: 9, delay: 0.15 + i * 0.18 }}>
            <motion.div animate={{ y: [0, -7, 0], x: [0, i % 2 ? -3 : 3, 0] }} transition={{ duration: 4 + i, repeat: Infinity, ease: "easeInOut", delay: i * 0.5 }} className="relative grid h-full w-full place-items-center rounded-full text-center">
              <span className="absolute inset-0 rounded-full" style={{ background: b.bg }} />
              <span className="relative" style={{ color: b.fg }}>
                <span className="block font-display text-3xl font-extrabold leading-none"><Count v={b.value} suffix={b.unit ?? "%"} /></span>
                <span className="block text-[11px] font-semibold opacity-80">{b.label}</span>
              </span>
            </motion.div>
          </motion.div>
        );
      })}
    </div>
  );
}

export function ProgressRows({ rows }) {
  return (
    <div className="mt-5 space-y-5">
      {rows.map((r, i) => (
        <div key={r.label}>
          <div className="flex items-end justify-between"><p className="font-display text-3xl font-semibold"><Count v={r.pct} /><span className="ml-1 text-xs text-fg/50">%</span></p><p className="flex items-center gap-1.5 text-xs font-semibold text-fg/70">{r.label}<span className="h-2 w-2 rounded-full" style={{ background: r.bg }} /></p></div>
          <div className="mt-1.5 h-2.5 overflow-hidden rounded-full bg-row"><motion.div initial={{ width: 0 }} animate={{ width: `${r.pct}%` }} transition={{ type: "spring", stiffness: 70, damping: 14, delay: 0.3 + i * 0.12 }} className="h-full rounded-full" style={{ background: r.bg }} /></div>
        </div>
      ))}
    </div>
  );
}

// Smooth curve through the points (quadratic midpoints). The line draws itself, then a point keeps pulsing at the latest value.
export function Sparkline({ values, w = 220, h = 56, color = LAV }) {
  const vs = values.length ? values : [0]; const max = Math.max(...vs, 1), min = Math.min(...vs, 0);
  const pts = vs.map((v, i) => [(i / Math.max(vs.length - 1, 1)) * (w - 12) + 6, h - 8 - ((v - min) / Math.max(max - min, 1)) * (h - 18)]);
  let d = `M${pts[0][0]} ${pts[0][1]}`;
  for (let i = 1; i < pts.length; i++) { const mx = (pts[i - 1][0] + pts[i][0]) / 2, my = (pts[i - 1][1] + pts[i][1]) / 2; d += ` Q${pts[i - 1][0]} ${pts[i - 1][1]} ${mx} ${my}`; }
  d += ` T${pts[pts.length - 1][0]} ${pts[pts.length - 1][1]}`;
  const last = pts[pts.length - 1];
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="h-14 w-full overflow-visible" aria-hidden="true">
      <motion.path d={d} fill="none" stroke={color} strokeWidth="3" strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.4, ease: "easeInOut" }} />
      <circle cx={last[0]} cy={last[1]} r="4.5" fill="rgb(var(--fg))" />
      <motion.circle cx={last[0]} cy={last[1]} r="4.5" fill="none" stroke="rgb(var(--fg))" strokeWidth="2" animate={{ r: [4.5, 14], opacity: [0.8, 0] }} transition={{ duration: 1.8, repeat: Infinity, ease: "easeOut" }} />
    </svg>
  );
}

// 12 columns x 6 rows. Lit dots rise from the bottom; a phase-shifted wave runs across them.
export function DotMatrix({ cols }) {
  const data = cols.slice(-12); while (data.length < 12) data.unshift(0);
  return (
    <div className="grid grid-cols-12 gap-x-1.5 gap-y-1.5" role="img" aria-label="Consistency over recent days">
      {Array.from({ length: 6 }).map((_, r) => data.map((v, c) => {
        const lit = 6 - r <= v;
        return <span key={`${r}-${c}`} className={`aspect-square rounded-full ${lit ? "dotwave" : ""}`} style={{ background: lit ? (c % 3 === 0 ? LAV : "#9C8DEF") : "rgb(var(--dotoff))", animationDelay: `${c * 0.14 + r * 0.05}s` }} />;
      }))}
    </div>
  );
}

// Dark bar chart. Bars spring up from the baseline; click a column to select it.
export function WeekBars({ data, aLabel = "Score", bLabel = "Class avg" }) {
  const [sel, setSel] = useState(Math.max(data.length - 1, 0));
  useEffect(() => { setSel(Math.max(data.length - 1, 0)); }, [data.length]);
  const cur = data[sel] || { a: 0, b: 0, label: "-" };
  return (
    <div>
      <div className="flex flex-wrap items-center gap-x-8 gap-y-2">
        <div className="flex items-center gap-2.5"><span className="h-9 w-1.5 rounded-full" style={{ background: LIME }} /><div><p className="font-display text-3xl font-semibold"><Count v={cur.a} /><span className="text-sm text-white/50">%</span></p><p className="text-[11px] text-white/50">{aLabel}</p></div></div>
        <div className="flex items-center gap-2.5"><span className="h-9 w-1.5 rounded-full" style={{ background: LAV }} /><div><p className="font-display text-3xl font-semibold"><Count v={cur.b} /><span className="text-sm text-white/50">%</span></p><p className="text-[11px] text-white/50">{bLabel}</p></div></div>
      </div>
      <div className="mt-5 flex h-40 items-end justify-between gap-1 sm:gap-3">
        {data.map((x, i) => {
          const on = i === sel;
          return (
            <button key={x.label} onClick={() => setSel(i)} aria-label={`${x.label}: ${aLabel} ${x.a}%, ${bLabel} ${x.b}%`} aria-pressed={on} className="group flex h-full flex-1 flex-col items-center justify-end gap-2">
              <div className="flex h-full w-full items-end justify-center gap-1">
                <motion.div initial={{ height: 0 }} animate={{ height: `${Math.max(x.a, 4)}%` }} transition={{ type: "spring", stiffness: 110, damping: 11, delay: i * 0.07 }} className={`w-1/2 max-w-[26px] rounded-md transition-colors ${on ? "" : "hatch bg-[#262626] group-hover:bg-[#333]"}`} style={on ? { background: LIME } : undefined} />
                <motion.div initial={{ height: 0 }} animate={{ height: `${Math.max(x.b, 4)}%` }} transition={{ type: "spring", stiffness: 110, damping: 11, delay: i * 0.07 + 0.05 }} className={`w-1/2 max-w-[26px] rounded-md transition-colors ${on ? "" : "hatch bg-[#262626] group-hover:bg-[#333]"}`} style={on ? { background: LAV } : undefined} />
              </div>
              <span className={`text-[11px] font-semibold ${on ? "text-white" : "text-white/45"}`}>{x.label}{on && " ↗"}</span>
            </button>
          );
        })}
        {data.length === 0 && <p className="m-auto text-sm text-white/50">No tests published yet.</p>}
      </div>
    </div>
  );
}
