"use client";
import { animate, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { STATS } from "@/lib/data";

function Counter({ value, suffix }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const c = animate(0, value, { duration: 1.6, ease: "easeOut", onUpdate: (v) => setN(Math.round(v)) });
    return () => c.stop();
  }, [inView, value]);
  return <span ref={ref}>{n.toLocaleString("en-IN")}{suffix}</span>;
}

export default function Stats() {
  return (
    <section className="bg-brand text-white">
      <div className="mx-auto grid max-w-container grid-cols-2 gap-y-8 px-4 py-10 lg:grid-cols-4 lg:px-8">
        {STATS.map((s) => (
          <div key={s.label} className="px-2 text-center lg:border-l lg:border-white/15 lg:first:border-l-0">
            <p className="font-display text-4xl font-extrabold sm:text-5xl"><Counter value={s.value} suffix={s.suffix} /></p>
            <p className="mt-1 text-sm text-white/70">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
