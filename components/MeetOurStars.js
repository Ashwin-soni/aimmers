"use client";
import { useState } from "react";
import { STARS } from "@/lib/data";
import SectionHeading from "./SectionHeading";

const FILTERS = ["All", "Class 10", "Commerce", "CA Foundation", "CUET"];
const initials = (n) => n.split(" ").map((p) => p[0]).slice(0, 2).join("");
const TINTS = ["from-brand to-[#B4A7F5]", "from-teal to-[#D8F36A]", "from-[#B4A7F5] to-sun", "from-ink to-brand"];

function StarCard({ star, i }) {
  return (
    <div className="w-[250px] shrink-0 overflow-hidden rounded-3xl border border-ink/5 bg-white shadow-sm transition-transform duration-300 hover:-translate-y-1.5">
      <div className={`relative grid aspect-square place-items-center bg-gradient-to-br ${TINTS[i % 4]}`}>
        {star.photo ? <img src={star.photo} alt={star.name} className="h-full w-full object-cover" /> : <span className="font-display text-6xl font-extrabold text-white/90">{initials(star.name)}</span>}
        <span className="absolute inset-x-0 bottom-0 bg-ink/85 px-4 py-2 text-xs font-semibold text-white">{star.exam}</span>
      </div>
      <div className="p-4">
        <h3 className="font-display text-lg font-bold">{star.name}</h3>
        <p className="text-sm text-ink/55">{star.course}</p>
        <p className="mt-3 font-display text-xl font-extrabold text-brand">{star.score}</p>
        <p className="text-sm text-ink/60">{star.college}</p>
      </div>
    </div>
  );
}

export default function MeetOurStars() {
  const [f, setF] = useState("All");
  const list = f === "All" ? STARS : STARS.filter((s) => s.exam === f);
  const loop = list.length < 5 ? [...list, ...list, ...list, ...list] : [...list, ...list];
  return (
    <section className="py-12">
      <div className="mx-auto max-w-container px-4 lg:px-8">
        <SectionHeading title="Meet our stars" sub="Students who put in the work and got the result." />
        <div className="flex flex-wrap gap-2">
          {FILTERS.map((x) => (
            <button key={x} onClick={() => setF(x)} className={`rounded-full border px-5 py-2 text-sm font-semibold transition-all ${f === x ? "border-brand bg-brand text-white shadow-md shadow-brand/25" : "border-ink/10 bg-white text-ink/70 hover:border-brand/40"}`}>{x}</button>
          ))}
        </div>
      </div>
      <div className="pause-on-hover mt-8 overflow-hidden">
        <div key={f} className="flex w-max animate-marquee gap-5 px-4 lg:px-8">
          {loop.map((s, i) => <StarCard key={`${s.name}-${i}`} star={s} i={i} />)}
        </div>
      </div>
    </section>
  );
}
