"use client";
import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { Award, Play } from "lucide-react";
import Reveal from "./Reveal";
import { Count } from "./dashboard/widgets";

export default function GoldMedal() {
  const ref = useRef(null);
  const [started, setStarted] = useState(false);
  const start = () => { setStarted(true); ref.current?.play(); };

  return (
    <section className="mx-auto max-w-container px-4 py-10 lg:px-8">
      <Reveal>
        <div className="relative overflow-hidden rounded-[2rem] bg-ink text-white">
          <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-sun/15 blur-3xl" />
          <div className="relative grid items-center gap-6 p-4 sm:p-6 lg:grid-cols-[1.5fr_1fr] lg:gap-10 lg:p-8">
            <div className="relative overflow-hidden rounded-3xl bg-black" style={{ aspectRatio: "1274 / 576" }}>
              <video ref={ref} className="h-full w-full object-cover" src="/videos/gold-medal.mp4" poster="/videos/gold-medal.jpg" controls={started} playsInline preload="metadata" aria-label="Tanjil Bharill receiving the pure gold medal" onEnded={() => setStarted(false)} />
              {!started && (
                <button onClick={start} aria-label="Play video" className="group absolute inset-0 grid place-items-center bg-black/25 transition-colors hover:bg-black/10">
                  <span className="absolute h-20 w-20 animate-ping rounded-full bg-sun/40" />
                  <motion.span whileHover={{ scale: 1.12 }} whileTap={{ scale: 0.95 }} className="relative grid h-16 w-16 place-items-center rounded-full bg-sun text-[#161616] shadow-xl"><Play size={26} fill="currentColor" className="ml-1" /></motion.span>
                </button>
              )}
            </div>

            <div className="px-1 pb-2 lg:pb-0">
              <div className="bell-ring inline-grid h-16 w-16 place-items-center rounded-full bg-gradient-to-br from-[#F8E08E] via-[#E7B93B] to-[#B98A12] text-[#5A3F00] shadow-lg shadow-[#E7B93B]/30"><Award size={30} /></div>
              <p className="mt-4 text-sm font-semibold text-sun">Pure gold medal</p>
              <h2 className="mt-1 text-3xl font-extrabold leading-tight sm:text-4xl">Tanjil Bharill</h2>
              <p className="mt-1 text-white/70">Class 10 student</p>
              <div className="mt-5 flex items-end gap-3">
                <p className="font-display text-6xl font-extrabold leading-none text-sun"><Count v={98} suffix="%" /></p>
                <p className="mb-1 text-sm text-white/75">in Class 10 Boards<br />2025-26</p>
              </div>
              <p className="mt-5 text-sm leading-6 text-white/65">Receiving the pure gold medal for scoring 98% in the Class 10 board exams.</p>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
