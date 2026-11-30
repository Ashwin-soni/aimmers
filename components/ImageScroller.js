"use client";
import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { TRENDING } from "@/lib/data";
import SectionHeading from "./SectionHeading";

export default function ImageScroller() {
  const ref = useRef(null);
  const by = (x) => ref.current?.scrollBy({ left: x, behavior: "smooth" });
  return (
    <section className="mx-auto max-w-container px-4 py-10 lg:px-8">
      <SectionHeading
        title="What's trending"
        action={
          <div className="hidden gap-2 sm:flex">
            <button onClick={() => by(-340)} aria-label="Scroll left" className="grid h-10 w-10 place-items-center rounded-full border border-ink/10 bg-white transition hover:bg-ink hover:text-white"><ChevronLeft size={18} /></button>
            <button onClick={() => by(340)} aria-label="Scroll right" className="grid h-10 w-10 place-items-center rounded-full border border-ink/10 bg-white transition hover:bg-ink hover:text-white"><ChevronRight size={18} /></button>
          </div>
        }
      />
      <div ref={ref} className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-3 lg:mx-0 lg:px-0">
        {TRENDING.map((t) => (
          <article key={t.title} className={`group relative aspect-[3/2] w-[280px] shrink-0 snap-start overflow-hidden rounded-3xl bg-gradient-to-br ${t.grad} p-5 text-white transition-transform duration-300 hover:-translate-y-1 sm:w-[340px]`}>
            {t.photo && <img src={t.photo} alt="" className="absolute inset-0 h-full w-full object-cover" />}
            <div className="pointer-events-none absolute -bottom-6 -right-6 h-28 w-28 rounded-full border-[10px] border-white/20 transition-transform duration-500 group-hover:scale-150" />
            <span className="relative rounded-full bg-white/20 px-3 py-1 text-xs font-semibold backdrop-blur">{t.tag}</span>
            <h3 className="relative mt-4 max-w-[80%] text-2xl font-bold leading-tight">{t.title}</h3>
          </article>
        ))}
      </div>
    </section>
  );
}
