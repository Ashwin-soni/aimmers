"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";

export default function AdmissionPopup() {
  const [open, setOpen] = useState(false);
  const btn = useRef(null);
  useEffect(() => {
    try { if (sessionStorage.getItem("aiimers-popup")) return; } catch {}
    const t = setTimeout(() => setOpen(true), 1500);
    return () => clearTimeout(t);
  }, []);
  const close = () => { setOpen(false); try { sessionStorage.setItem("aiimers-popup", "1"); } catch {} };
  useEffect(() => {
    if (!open) return;
    const k = (e) => e.key === "Escape" && close();
    btn.current?.focus(); window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={(e) => e.target === e.currentTarget && close()} className="fixed inset-0 z-[60] grid place-items-center bg-ink/70 p-4 backdrop-blur-sm">
          <motion.section role="dialog" aria-modal="true" aria-labelledby="pop-title" initial={{ scale: 0.9, y: 30 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.95, y: 10 }} transition={{ type: "spring", stiffness: 300, damping: 26 }} className="relative w-full max-w-md overflow-hidden rounded-3xl bg-white shadow-2xl">
            <div className="bg-gradient-to-br from-brand to-brand-dark px-7 py-8 text-white">
              <p className="text-sm font-semibold text-sun">Admissions open</p>
              <h2 id="pop-title" className="mt-2 text-3xl font-extrabold leading-tight">Strong fundamentals start here</h2>
              <p className="mt-2 text-white/80">Class 6 to 12, CA Foundation and CUET. Visit us near Parijat Building, Damoh Naka, Jabalpur.</p>
            </div>
            <div className="flex gap-3 p-6">
              <Link href="/courses" onClick={close} className="flex-1 rounded-full bg-ink py-3 text-center text-sm font-bold text-white hover:bg-brand">See courses</Link>
              <button onClick={close} className="rounded-full border border-ink/15 px-5 py-3 text-sm font-semibold hover:bg-mist">Not now</button>
            </div>
            <button ref={btn} onClick={close} aria-label="Close" className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-white/20 text-white hover:bg-white/30"><X size={18} /></button>
          </motion.section>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
