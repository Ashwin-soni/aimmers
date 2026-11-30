"use client";
import { useState } from "react";
import { ArrowUpRight, Clock, Mail, MapPin, Phone } from "lucide-react";
import { SITE } from "@/lib/site";
import Reveal from "./Reveal";

export default function OurLocationSection() {
  const [hover, setHover] = useState(false);
  const rows = [[MapPin, SITE.address], [Clock, SITE.hours], [Phone, SITE.phone], [Mail, SITE.email]];
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-ink via-brand-dark to-brand px-4 py-16 text-white sm:py-20">
      <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-sun/20 blur-3xl" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
        <Reveal>
          <h2 className="text-4xl font-extrabold sm:text-5xl">Visit us in Jabalpur</h2>
          <p className="mt-4 max-w-md text-white/75">Walk in to meet the teachers and see the classrooms and the self-study library.</p>
          <div className="mt-8 space-y-3">
            <p className="font-display text-lg font-bold">{SITE.full}</p>
            {rows.map(([Icon, text]) => (
              <div key={text} className="flex items-center gap-3 text-sm">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-white/10 text-sun"><Icon size={17} /></span>{text}
              </div>
            ))}
          </div>
          <a href={SITE.mapsLink} target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-brand transition-all hover:-translate-y-0.5 hover:shadow-xl">Get directions <ArrowUpRight size={16} /></a>
        </Reveal>
        <Reveal delay={0.1}>
          <div onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)} className="rounded-3xl bg-white p-5 text-ink shadow-2xl">
            <div className="mb-3 flex items-baseline justify-between px-1"><p className="font-display font-bold">Find us here</p><p className="text-xs text-ink/50">{SITE.address}</p></div>
            <div className="relative aspect-[16/11] overflow-hidden rounded-2xl bg-mist">
              <iframe title={`Map to ${SITE.full}`} loading="lazy" tabIndex={-1} aria-hidden="true" referrerPolicy="no-referrer-when-downgrade" src={`https://www.google.com/maps?q=${encodeURIComponent(SITE.mapQuery)}&z=15&output=embed`} className={`absolute inset-0 h-full w-full border-0 transition-all duration-700 ${hover ? "scale-105 grayscale-0" : "scale-[1.02] grayscale"}`} style={{ pointerEvents: "none" }} />
              <a href={SITE.mapsLink} target="_blank" rel="noopener noreferrer" aria-label="Open in Google Maps" className="absolute inset-0 flex items-end justify-end p-3">
                <span className={`flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-bold text-brand shadow-lg transition-all duration-300 ${hover ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"}`}>View larger map <ArrowUpRight size={13} /></span>
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
