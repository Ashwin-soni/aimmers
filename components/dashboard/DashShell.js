"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Bell, LogOut, MessageCircle, Moon, Search, Sun } from "lucide-react";
import { Logo } from "@/components/Navbar";
import { Atom } from "@/components/Physics";
import { SITE } from "@/lib/site";

const initials = (n) => n.split(" ").map((p) => p[0]).slice(0, 2).join("");
const THEME_KEY = "aimmers-dash-theme";

function ThemeSwitch({ dark, onToggle }) {
  return (
    <button role="switch" aria-checked={dark} aria-label="Dark mode" onClick={onToggle} className="relative flex h-11 w-[78px] items-center rounded-full bg-card px-1.5 ring-1 ring-fg/10">
      <Sun size={15} className="absolute left-3 text-fg/40" /><Moon size={15} className="absolute right-3 text-fg/40" />
      <motion.span layout transition={{ type: "spring", stiffness: 500, damping: 30 }} className={`relative z-10 grid h-8 w-8 place-items-center rounded-full bg-sun text-[#161616] ${dark ? "ml-auto" : ""}`}>
        {dark ? <Moon size={15} /> : <Sun size={15} />}
      </motion.span>
    </button>
  );
}

export default function DashShell({ nav, tab, setTab, user, title, sub, onLogout, notif = 0, children }) {
  const [dark, setDark] = useState(false);
  useEffect(() => { try { setDark(localStorage.getItem(THEME_KEY) === "dark"); } catch {} }, []);
  const toggle = () => setDark((v) => { const n = !v; try { localStorage.setItem(THEME_KEY, n ? "dark" : "light"); } catch {} return n; });
  const today = new Date().toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });

  return (
    <div className={`dash-root min-h-screen bg-shell ${dark ? "dash-dark" : ""}`}>
      <div className="flex min-h-screen flex-col lg:flex-row">
        <aside className="flex shrink-0 flex-col gap-4 p-4 text-white lg:w-64 lg:p-5">
          <div className="flex items-center justify-between">
            <Link href="/" aria-label="Back to website"><Logo light /></Link>
            <button onClick={onLogout} aria-label="Log out" className="grid h-10 w-10 place-items-center rounded-full bg-white/10 lg:hidden"><LogOut size={17} /></button>
          </div>
          <nav className="no-scrollbar -mx-1 flex gap-1 overflow-x-auto px-1 lg:mx-0 lg:mt-4 lg:flex-col lg:overflow-visible lg:px-0">
            {nav.map(([k, label, Icon, badge]) => {
              const on = tab === k;
              return (
                <button key={k} onClick={() => setTab(k)} aria-current={on ? "page" : undefined} className={`relative flex shrink-0 items-center gap-3 whitespace-nowrap rounded-full px-4 py-3 text-sm font-semibold transition-colors ${on ? "text-ink" : "text-white/75 hover:bg-white/10 hover:text-white"}`}>
                  {on && <motion.span layoutId="dash-pill" className="absolute inset-0 rounded-full bg-white" transition={{ type: "spring", stiffness: 420, damping: 34 }} />}
                  <Icon size={18} className="relative" /><span className="relative">{label}</span>
                  {badge ? <span className="relative ml-auto rounded-full bg-sun px-2 py-0.5 text-[11px] font-bold text-[#161616]">{badge}</span> : null}
                </button>
              );
            })}
          </nav>
          <div className="mt-auto hidden lg:block">
            <div className="relative overflow-hidden rounded-3xl bg-sun p-5 text-[#161616]">
              <p className="font-display text-xl font-extrabold leading-tight">Stuck on a question?</p>
              <p className="mt-1 text-xs text-[#161616]/65">Message the doubt desk on WhatsApp for a quick answer.</p>
              <Atom className="mx-auto my-2 h-28 w-28 text-[#161616]/70" />
              <a href={`https://wa.me/${SITE.whatsapp}`} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 rounded-2xl bg-[#161616] py-3 text-sm font-bold text-white transition-transform hover:scale-[1.03]"><MessageCircle size={16} /> Ask a doubt</a>
            </div>
            <button onClick={onLogout} className="mt-3 flex w-full items-center justify-center gap-2 rounded-full border border-white/15 py-2.5 text-sm font-semibold text-white/70 transition hover:bg-white hover:text-ink"><LogOut size={15} /> Log out</button>
          </div>
        </aside>

        <main className="m-2 flex-1 rounded-[1.6rem] bg-panel p-4 text-fg sm:p-6 lg:m-3 lg:ml-0">
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-3">
              <span className="grid h-12 w-12 place-items-center rounded-full bg-sun font-display text-lg font-extrabold text-[#161616] ring-2 ring-card">{initials(user.name)}</span>
              <div className="leading-tight"><p className="text-sm font-semibold">{user.name}</p><p className="text-xs text-fg/50">{user.email}</p></div>
            </div>
            <div className="ml-auto flex items-center gap-2">
              <ThemeSwitch dark={dark} onToggle={toggle} />
              <label className="hidden items-center gap-2 rounded-full bg-card px-4 py-2.5 text-sm text-fg/50 md:flex"><Search size={16} /><input aria-label="Search" placeholder="Search..." className="w-32 bg-transparent outline-none" /></label>
              <button aria-label={`Notifications${notif ? `, ${notif} new` : ""}`} className="relative grid h-11 w-11 place-items-center rounded-full bg-card"><Bell size={18} />{notif > 0 && <span className="absolute right-1 top-1 grid h-4 w-4 place-items-center rounded-full bg-sun text-[10px] font-bold text-[#161616]">{notif}</span>}</button>
            </div>
          </div>
          <div className="mt-6 flex flex-wrap items-end justify-between gap-3">
            <div><h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">{title}</h1><p className="mt-1 text-xs text-fg/50">{sub}</p></div>
            <div className="flex items-center gap-2 text-xs text-fg/50">{today}<span className="rounded-full bg-card px-4 py-2 text-sm font-semibold text-fg">Today</span></div>
          </div>
          <motion.div key={tab} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }} className="mt-6">{children}</motion.div>
        </main>
      </div>
    </div>
  );
}
