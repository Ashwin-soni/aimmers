"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { GALLERY } from "@/lib/data";
import PageHeader from "@/components/PageHeader";

export default function GalleryPage() {
  const [sel, setSel] = useState(null);
  useEffect(() => {
    const k = (e) => e.key === "Escape" && setSel(null);
    window.addEventListener("keydown", k); return () => window.removeEventListener("keydown", k);
  }, []);
  return (
    <main>
      <PageHeader title="Gallery" lead="Moments from classes, events and celebrations. Add your own photos in lib/data.js." />
      <section className="mx-auto max-w-container px-4 py-12 lg:px-8">
        <div className="columns-2 gap-4 md:columns-3">
          {GALLERY.map((g, i) => (
            <motion.button key={g.title} onClick={() => setSel(g)} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: (i % 3) * 0.08 }} whileHover={{ scale: 1.02 }} className={`group relative mb-4 block w-full overflow-hidden rounded-3xl bg-gradient-to-br ${g.grad} ${g.tall ? "aspect-[3/4]" : "aspect-[4/3]"} text-left text-white`}>
              {g.photo && <img src={g.photo} alt={g.title} className="absolute inset-0 h-full w-full object-cover" />}
              <span className="absolute -bottom-8 -right-8 h-32 w-32 rounded-full border-[12px] border-white/20 transition-transform duration-500 group-hover:scale-150" />
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent p-4 font-display font-bold">{g.title}</span>
            </motion.button>
          ))}
        </div>
      </section>
      <AnimatePresence>
        {sel && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSel(null)} className="fixed inset-0 z-[60] grid place-items-center bg-ink/85 p-4 backdrop-blur">
            <motion.div initial={{ scale: 0.85 }} animate={{ scale: 1 }} exit={{ scale: 0.9 }} onClick={(e) => e.stopPropagation()} className={`relative grid aspect-[4/3] w-full max-w-3xl place-items-center overflow-hidden rounded-3xl bg-gradient-to-br ${sel.grad} text-white`}>
              {sel.photo && <img src={sel.photo} alt={sel.title} className="absolute inset-0 h-full w-full object-cover" />}
              <p className="relative font-display text-3xl font-extrabold">{sel.title}</p>
              <button onClick={() => setSel(null)} aria-label="Close" className="absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full bg-white/25"><X /></button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
