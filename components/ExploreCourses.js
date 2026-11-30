"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { ClipboardCheck, Play, School, Video } from "lucide-react";
import { EXPLORE } from "@/lib/data";
import SectionHeading from "./SectionHeading";

const ICONS = { Play, School, ClipboardCheck, Video };

export default function ExploreCourses() {
  return (
    <section className="mx-auto max-w-container px-4 py-12 lg:px-8">
      <SectionHeading title="Explore Aimmers" sub="Pick how you want to learn." />
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {EXPLORE.map((c, i) => {
          const Icon = ICONS[c.icon];
          return (
            <motion.div key={c.label} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08, duration: 0.5 }} whileHover={{ y: -6 }} whileTap={{ scale: 0.97 }}>
              <Link href={c.href} className="group block h-full rounded-3xl border border-ink/5 bg-white p-5 shadow-sm transition-shadow hover:shadow-xl hover:shadow-brand/10 sm:p-6">
                <span className={`grid h-14 w-14 place-items-center rounded-2xl transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110 ${c.tint}`}><Icon size={26} /></span>
                <p className="mt-5 font-display text-lg font-bold sm:text-xl">{c.label}</p>
                <p className="text-sm text-ink/55">{c.note}</p>
              </Link>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
