"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { SITE } from "@/lib/site";
import PhysicsField from "./PhysicsField";
import Magnetic from "./Magnetic";

const ANSWERS = [2, 0, 3, 1, 1, 3, 0, 2, 1, 0];
const LETTERS = ["A", "B", "C", "D"];

function OmrSheet() {
  const [n, setN] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setN((v) => (v >= ANSWERS.length + 4 ? 0 : v + 1)), 520);
    return () => clearInterval(t);
  }, []);
  const filled = Math.min(n, ANSWERS.length);
  return (
    <div className="relative mx-auto w-full max-w-sm">
      <div className="absolute -inset-4 -z-10 rotate-3 rounded-[2rem] bg-sun" />
      <div className="rounded-3xl bg-white p-5 shadow-2xl shadow-brand/20 ring-1 ring-ink/5">
        <div className="mb-4 flex items-center justify-between border-b border-dashed border-ink/15 pb-3">
          <div>
            <p className="font-display text-lg font-bold">Weekly test 4</p>
            <p className="text-xs text-ink/50">Physics, Chemistry, Biology</p>
          </div>
          <div className="rounded-xl bg-teal-soft px-3 py-1.5 text-right">
            <p className="font-display text-xl font-extrabold leading-none text-teal">{filled * 4}/40</p>
            <p className="text-[10px] font-semibold text-teal/80">marks so far</p>
          </div>
        </div>
        <div className="mb-2 ml-8 flex gap-3.5">
          {LETTERS.map((l) => <span key={l} className="w-6 text-center text-[11px] font-bold text-ink/40">{l}</span>)}
        </div>
        <div className="space-y-2.5">
          {ANSWERS.map((a, row) => (
            <div key={row} className="flex items-center gap-3.5">
              <span className="w-5 text-right text-xs font-bold text-ink/40">{row + 1}</span>
              {LETTERS.map((l, col) => (
                <span key={l} className={`bubble ${row < filled && a === col ? "filled" : ""}`}></span>
              ))}
            </div>
          ))}
        </div>
        <div className="mt-4 flex items-center justify-between rounded-2xl bg-ink px-4 py-3 text-white">
          <span className="text-sm font-medium text-white/70">Class rank this week</span>
          <motion.span key={filled === ANSWERS.length} initial={{ scale: 0.7, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="font-display text-xl font-extrabold text-sun">
            {filled === ANSWERS.length ? "#3" : "..."}
          </motion.span>
        </div>
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-white">
      <PhysicsField className="absolute inset-0 h-full w-full" />
      <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-brand-soft blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-teal-soft blur-3xl" />
      <div className="relative mx-auto grid max-w-container items-center gap-12 px-4 py-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-8 lg:px-8 lg:py-20">
        <div>
          <motion.span initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="inline-flex items-center gap-2 rounded-full bg-sun-soft px-4 py-1.5 text-sm font-semibold text-[#4F6100]">
            <span className="h-2 w-2 animate-pulse rounded-full bg-[#B4A7F5]" /> Admissions open
          </motion.span>
          <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1, duration: 0.7, ease: [0.22, 1, 0.36, 1] }} className="mt-5 text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
            Strong fundamentals. Logic first. Confidence in every exam.
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25, duration: 0.7 }} className="mt-5 max-w-xl text-lg text-ink/65">
            {SITE.full} in Jabalpur teaches Class 6 to 12, CA Foundation and CUET with clear concepts, relatable examples and consistent practice, plus a quiet self-study library.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4, duration: 0.7 }} className="mt-8 flex flex-wrap gap-3">
            <Magnetic><Link href="/courses" className="block rounded-full bg-ink px-7 py-3.5 text-base font-bold text-sun shadow-lg shadow-ink/20 transition-colors hover:bg-brand">Explore courses</Link></Magnetic>
            <Magnetic><a href={`https://wa.me/${SITE.whatsapp}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 rounded-full border-2 border-ink/10 bg-white px-6 py-3.5 text-base font-bold transition-colors hover:border-[#25D366] hover:text-[#128C4B]">
              <MessageCircle size={18} /> Chat on WhatsApp
            </a></Magnetic>
          </motion.div>
        </div>
        <motion.div initial={{ opacity: 0, scale: 0.94, rotate: -2 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ delay: 0.3, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}>
          <OmrSheet />
        </motion.div>
      </div>
    </section>
  );
}
