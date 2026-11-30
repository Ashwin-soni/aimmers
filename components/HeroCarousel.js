"use client";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { SLIDES } from "@/lib/data";
import { SITE } from "@/lib/site";

const MS = 5000;

export default function HeroCarousel() {
  const [[active, dir], setState] = useState([0, 1]);
  const [paused, setPaused] = useState(false);
  const touch = useRef(null);

  const go = useCallback((i, d) => setState([(i + SLIDES.length) % SLIDES.length, d]), []);
  useEffect(() => {
    if (paused) return;
    const t = setTimeout(() => go(active + 1, 1), MS);
    return () => clearTimeout(t);
  }, [active, paused, go]);

  const s = SLIDES[active];
  const href = s.href === "WHATSAPP" ? `https://wa.me/${SITE.whatsapp}` : s.href;

  return (
    <section className="mx-auto max-w-container px-4 py-8 lg:px-8">
      <div
        className="relative overflow-hidden rounded-[2rem] shadow-xl shadow-brand/10"
        onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}
        onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
        onTouchEnd={(e) => { const dx = e.changedTouches[0].clientX - touch.current; if (Math.abs(dx) > 50) go(active + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1); }}
      >
        <AnimatePresence mode="wait" custom={dir}>
          <motion.div
            key={active} custom={dir}
            initial={{ opacity: 0, x: dir * 60 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: dir * -60 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className={`relative flex min-h-[280px] items-center bg-gradient-to-br ${s.grad} px-7 py-10 text-white sm:min-h-[340px] sm:px-14`}
          >
            <div className="pointer-events-none absolute -right-10 -top-10 grid grid-cols-4 gap-4 opacity-20">
              {Array.from({ length: 16 }).map((_, i) => <span key={i} className="h-10 w-10 rounded-full border-4 border-white" />)}
            </div>
            <div className="relative max-w-xl">
              <h2 className="text-3xl font-extrabold leading-tight sm:text-5xl">{s.title}</h2>
              <p className="mt-3 text-base text-white/85 sm:text-lg">{s.text}</p>
              <Link href={href} className="mt-6 inline-block rounded-full bg-white px-7 py-3 text-sm font-bold text-ink transition-transform hover:scale-105">{s.cta}</Link>
            </div>
          </motion.div>
        </AnimatePresence>

        <button onClick={() => go(active - 1, -1)} aria-label="Previous slide" className="absolute left-3 top-1/2 hidden h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-ink shadow transition hover:scale-110 sm:grid"><ChevronLeft /></button>
        <button onClick={() => go(active + 1, 1)} aria-label="Next slide" className="absolute right-3 top-1/2 hidden h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-ink shadow transition hover:scale-110 sm:grid"><ChevronRight /></button>

        <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2">
          {SLIDES.map((_, i) => (
            <button key={i} onClick={() => go(i, i > active ? 1 : -1)} aria-label={`Go to slide ${i + 1}`} className="relative h-2 overflow-hidden rounded-full bg-white/40 transition-all" style={{ width: i === active ? 40 : 8 }}>
              {i === active && !paused && <motion.span key={active} className="absolute inset-y-0 left-0 bg-white" initial={{ width: "0%" }} animate={{ width: "100%" }} transition={{ duration: MS / 1000, ease: "linear" }} />}
              {i === active && paused && <span className="absolute inset-0 bg-white" />}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
