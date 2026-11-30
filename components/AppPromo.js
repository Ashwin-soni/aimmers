"use client";
import { motion } from "framer-motion";
import { CheckCircle2, QrCode } from "lucide-react";
import { SITE } from "@/lib/site";

const FEATURES = ["Live and recorded classes, anywhere", "Weekly tests with instant results", "Doubt solving with expert mentors", "Attendance, homework and rank in one place"];

export default function AppPromo() {
  return (
    <section className="mx-auto max-w-container px-4 py-14 lg:px-8">
      <div className="overflow-hidden rounded-[2rem] bg-gradient-to-br from-ink to-brand">
        <div className="grid items-center gap-8 px-6 py-10 sm:px-12 sm:py-14 lg:grid-cols-2">
          <div className="text-white">
            <span className="inline-block rounded-full bg-white/10 px-3 py-1 text-sm font-semibold text-white/90">Now on mobile</span>
            <h2 className="mt-4 text-3xl font-extrabold leading-tight sm:text-4xl">Your whole prep, in one app</h2>
            <p className="mt-3 max-w-md text-white/75">Classes, tests, doubts and results right in your pocket.</p>
            <ul className="mt-6 space-y-2.5">
              {FEATURES.map((f) => <li key={f} className="flex items-center gap-2.5 text-sm text-white/90"><CheckCircle2 size={18} className="shrink-0 text-sun" />{f}</li>)}
            </ul>
            <a href={SITE.playStore} target="_blank" rel="noopener noreferrer" className="mt-7 inline-flex items-center gap-3 rounded-2xl bg-white px-5 py-3 text-ink transition-transform hover:scale-105">
              <svg width="22" height="22" viewBox="0 0 24 24"><path d="M4 3.5v17a.5.5 0 00.8.4l13-8.5a.5.5 0 000-.8l-13-8.5a.5.5 0 00-.8.4Z" fill="#34A853" /></svg>
              <span className="text-left leading-tight"><span className="block text-[10px] text-ink/55">Get it on</span><span className="block text-sm font-bold">Google Play</span></span>
            </a>
          </div>
          <div className="flex flex-col items-center justify-center gap-6 sm:flex-row lg:justify-end">
            <div className="animate-floaty relative h-[360px] w-[180px] rounded-[2rem] border-[6px] border-black bg-black shadow-2xl sm:h-[400px] sm:w-[200px]">
              <div className="h-full overflow-hidden rounded-[1.5rem] bg-mist">
                <div className="bg-brand px-4 py-4 text-sm font-bold text-white">My dashboard</div>
                <div className="space-y-3 p-3">
                  <div className="rounded-xl bg-white p-3 shadow-sm"><p className="text-[10px] text-ink/50">Attendance</p><p className="font-display text-xl font-extrabold text-sun">92%</p></div>
                  <div className="rounded-xl bg-white p-3 shadow-sm"><p className="text-[10px] text-ink/50">Class rank</p><p className="font-display text-xl font-extrabold text-brand">#3</p></div>
                  <div className="rounded-xl bg-white p-3 shadow-sm"><p className="text-[10px] text-ink/50">Homework</p><div className="mt-2 h-2 rounded-full bg-ink/10"><div className="h-2 w-4/5 rounded-full bg-sun" /></div></div>
                </div>
              </div>
            </div>
            <div className="flex w-40 flex-col items-center gap-3 rounded-2xl bg-white p-4 text-center shadow-xl">
              <div className="grid h-28 w-28 place-items-center rounded-xl border border-ink/10 text-ink/30"><QrCode size={72} /></div>
              <p className="text-xs font-semibold text-ink/70">Scan to download the app</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
