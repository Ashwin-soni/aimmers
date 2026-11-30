"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, LogIn, Menu, Phone, X } from "lucide-react";
import { SITE } from "@/lib/site";
import { useDemo } from "./dashboard/DemoProvider";

const LINKS = [
  { label: "Home", href: "/" },
  { label: "Courses", href: "/courses" },
  { label: "Results", href: "/results" },
  { label: "Gallery", href: "/gallery" },
  { label: "Socials", href: "/socials" },
];
const MORE = [
  { label: "About us", href: "/about-us" },
  { label: "Director's message", href: "/directors-message" },
  { label: "Convener's desk", href: "/convener-desk" },
  { label: "Behind the curtain", href: "/behind-the-curtain" },
];

export function Logo({ light = false }) {
  return (
    <span className="flex items-center gap-2.5">
      <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand font-display text-xl font-extrabold text-white shadow-lg shadow-brand/30">
        A<span className="-mr-0.5 ml-0.5 inline-block h-2 w-2 rounded-full bg-sun" />
      </span>
      <span className={`font-display text-xl font-extrabold tracking-tight ${light ? "text-white" : "text-ink"}`}>{SITE.name}</span>
    </span>
  );
}

export default function Navbar() {
  const path = usePathname();
  const { session } = useDemo();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => { setOpen(false); }, [path]);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 12);
    on(); window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  const dash = session ? (session.role === "admin" ? "/admin" : "/student") : "/login";
  const dashLabel = session ? "My dashboard" : "Login";

  return (
    <header className={`sticky top-0 z-50 transition-all duration-300 ${scrolled ? "bg-white/85 shadow-[0_8px_30px_-12px_rgba(15,21,53,0.25)] backdrop-blur-xl" : "bg-white/60 backdrop-blur-md"}`}>
      <div className="mx-auto flex max-w-container items-center justify-between gap-4 px-4 py-3 lg:px-8">
        <Link href="/" aria-label={`${SITE.full} home`}><Logo /></Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {LINKS.map((l) => {
            const on = l.href === "/" ? path === "/" : path.startsWith(l.href);
            return (
              <Link key={l.href} href={l.href} className="relative rounded-full px-4 py-2 text-[15px] font-semibold text-ink/80 transition-colors hover:text-brand">
                {on && <motion.span layoutId="nav-pill" className="absolute inset-0 -z-10 rounded-full bg-brand-soft" transition={{ type: "spring", stiffness: 380, damping: 32 }} />}
                {l.label}
              </Link>
            );
          })}
          <div className="group relative">
            <button className="flex items-center gap-1 rounded-full px-4 py-2 text-[15px] font-semibold text-ink/80 hover:text-brand" aria-haspopup="true">
              More <ChevronDown size={15} className="transition-transform group-hover:rotate-180" />
            </button>
            <div className="invisible absolute left-1/2 top-full w-56 -translate-x-1/2 pt-2 opacity-0 transition-all duration-200 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
              <div className="overflow-hidden rounded-2xl border border-ink/5 bg-white p-1.5 shadow-xl">
                {MORE.map((l) => (
                  <Link key={l.href} href={l.href} className="block rounded-xl px-3.5 py-2.5 text-sm font-semibold text-ink/80 hover:bg-brand-soft hover:text-brand">{l.label}</Link>
                ))}
              </div>
            </div>
          </div>
        </nav>

        <div className="flex items-center gap-2">
          <a href={SITE.phoneHref} aria-label="Call us" className="hidden h-10 w-10 place-items-center rounded-full bg-teal-soft text-teal transition-transform hover:scale-110 sm:grid"><Phone size={17} /></a>
          <Link href={dash} className="flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-bold text-white transition-all hover:-translate-y-0.5 hover:bg-brand hover:shadow-lg hover:shadow-brand/30">
            <LogIn size={16} /> {dashLabel}
          </Link>
          <button onClick={() => setOpen((o) => !o)} aria-label="Toggle menu" aria-expanded={open} className="grid h-10 w-10 place-items-center rounded-full border border-ink/10 bg-white lg:hidden">
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3 }} className="overflow-hidden border-t border-ink/5 bg-white lg:hidden">
            <div className="flex flex-col gap-1 px-4 py-3">
              {[...LINKS, ...MORE].map((l, i) => (
                <motion.div key={l.href} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.03 }}>
                  <Link href={l.href} className="block rounded-xl px-3 py-3 text-base font-semibold text-ink/85 active:bg-brand-soft">{l.label}</Link>
                </motion.div>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
