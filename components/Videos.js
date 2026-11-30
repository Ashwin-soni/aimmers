"use client";
import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Play } from "lucide-react";
import { TESTIMONIALS, VIDEOS } from "@/lib/data";
import SectionHeading from "./SectionHeading";

const GRADS = ["from-brand-dark to-brand", "from-teal to-brand-dark", "from-ink to-teal", "from-[#161616] to-brand-dark"];

function VideoTile({ title, youtubeId, i, ratio = "aspect-[9/16]" }) {
  const [on, setOn] = useState(false);
  return (
    <div className={`relative ${ratio} overflow-hidden rounded-3xl bg-gradient-to-br ${GRADS[i % 4]} text-white shadow-sm`}>
      {on && youtubeId ? (
        <iframe className="h-full w-full" src={`https://www.youtube.com/embed/${youtubeId}?autoplay=1`} title={title} allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen />
      ) : (
        <button onClick={() => setOn(true)} aria-label={`Play ${title}`} className="group absolute inset-0 grid place-items-center">
          <span className="absolute -right-10 top-10 h-40 w-40 rounded-full bg-white/10 transition-transform duration-500 group-hover:scale-125" />
          <span className="relative grid h-16 w-16 place-items-center rounded-full bg-white text-brand shadow-xl transition-transform group-hover:scale-110"><Play size={26} fill="currentColor" /></span>
          <span className="absolute bottom-4 left-4 right-4 text-left font-display font-bold drop-shadow">{title}</span>
          {on && !youtubeId && <span className="absolute inset-x-4 top-4 rounded-xl bg-black/50 p-2 text-xs">Video coming soon. Add a YouTube ID in lib/data.js.</span>}
        </button>
      )}
    </div>
  );
}

export function CampusVideos() {
  return (
    <section className="mx-auto max-w-container px-4 py-12 lg:px-8">
      <SectionHeading title="Aimmers videos" sub="See the classroom before you walk in." />
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {VIDEOS.map((v, i) => <VideoTile key={v.title} {...v} i={i} />)}
      </div>
    </section>
  );
}

export function VideoTestimonials() {
  const ref = useRef(null);
  const by = (x) => ref.current?.scrollBy({ left: x, behavior: "smooth" });
  return (
    <section className="mx-auto max-w-container px-4 py-12 lg:px-8">
      <SectionHeading
        title="What parents say about us"
        action={<div className="hidden gap-2 sm:flex">
          <button onClick={() => by(-300)} aria-label="Previous" className="grid h-10 w-10 place-items-center rounded-full border border-ink/10 bg-white hover:bg-ink hover:text-white"><ChevronLeft size={18} /></button>
          <button onClick={() => by(300)} aria-label="Next" className="grid h-10 w-10 place-items-center rounded-full border border-ink/10 bg-white hover:bg-ink hover:text-white"><ChevronRight size={18} /></button>
        </div>}
      />
      <div ref={ref} className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-5 overflow-x-auto px-4 pb-2 lg:mx-0 lg:px-0">
        {TESTIMONIALS.map((t, i) => (
          <div key={t.name} className="w-[260px] shrink-0 snap-start sm:w-[290px]">
            <div className="rounded-t-3xl bg-brand-soft px-4 py-3 text-sm font-semibold">&ldquo;{t.quote}&rdquo;</div>
            <VideoTile title="Watch now" youtubeId="" i={i} ratio="aspect-[4/5] !rounded-t-none" />
            <div className="mt-3 flex items-start justify-between gap-2">
              <div><p className="text-sm font-bold">{t.name}</p><p className="text-xs text-ink/50">{t.place}</p></div>
              <span className="rounded-full bg-brand px-3 py-1 text-xs font-bold text-white">{t.badge}</span>
            </div>
            <p className="mt-1 text-xs font-semibold text-ink/50">{t.tag}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
