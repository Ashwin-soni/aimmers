"use client";
import { motion } from "framer-motion";

export const Card = ({ children, className = "" }) => <div className={`rounded-[1.6rem] bg-card p-5 sm:p-6 ${className}`}>{children}</div>;
export const H = ({ children, sub }) => <div className="mb-4"><h2 className="text-xl font-bold">{children}</h2>{sub && <p className="text-sm text-fg/55">{sub}</p>}</div>;

export function Stat({ label, value, tone = "brand" }) {
  const t = { brand: "bg-brand-soft text-brand", teal: "bg-teal-soft text-teal", sun: "bg-sun-soft text-[#4F6100]", ink: "bg-ink text-white" }[tone];
  return (
    <motion.div whileHover={{ y: -4 }} className={`rounded-3xl p-5 ${t}`}>
      <p className="text-sm font-semibold opacity-75">{label}</p>
      <p className="mt-1 font-display text-4xl font-extrabold">{value}</p>
    </motion.div>
  );
}

export const Tag = ({ ok, yes = "Present", no = "Absent" }) => (
  <span className={`inline-block rounded-full px-3 py-1 text-xs font-bold ${ok ? "bg-teal-soft text-teal" : "bg-rose-50 text-rose-600"}`}>{ok ? yes : no}</span>
);

export const Toggle = ({ ok, onClick, yes = "Present", no = "Absent" }) => (
  <button type="button" onClick={onClick} aria-pressed={ok} className={`min-w-[88px] rounded-full px-4 py-2 text-sm font-bold transition-all active:scale-95 ${ok ? "bg-teal text-white shadow-md shadow-teal/30" : "bg-rose-100 text-rose-600"}`}>{ok ? yes : no}</button>
);

export const Input = (p) => <input {...p} className={`w-full rounded-xl border border-fg/15 bg-card px-4 py-2.5 outline-none transition focus:border-brand focus:ring-4 focus:ring-brand/10 ${p.className || ""}`} />;
export const Btn = ({ children, tone = "brand", ...p }) => (
  <button {...p} className={`rounded-full px-6 py-2.5 text-sm font-bold text-white transition-all hover:-translate-y-0.5 active:scale-95 ${tone === "brand" ? "bg-brand hover:bg-brand-dark" : tone === "ink" ? "bg-ink hover:bg-brand" : "bg-rose-600"} ${p.className || ""}`}>{children}</button>
);
export const Table = ({ children }) => <div className="overflow-x-auto"><table className="w-full min-w-[520px] text-left text-sm">{children}</table></div>;
export const fmt = (d) => new Date(d + "T00:00:00").toLocaleDateString("en-IN", { day: "numeric", month: "short" });
export const Bar = ({ pct, tone = "bg-teal" }) => <div className="h-2.5 w-full overflow-hidden rounded-full bg-fg/10"><motion.div initial={{ width: 0 }} animate={{ width: `${pct}%` }} transition={{ duration: 0.9, ease: "easeOut" }} className={`h-full rounded-full ${tone}`} /></div>;
