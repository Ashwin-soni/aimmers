"use client";
import { motion } from "framer-motion";

export default function PageHeader({ title, lead }) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-ink via-brand-dark to-brand text-white">
      <div className="pointer-events-none absolute -right-16 -top-16 grid grid-cols-5 gap-3 opacity-15">
        {Array.from({ length: 25 }).map((_, i) => <span key={i} className="h-9 w-9 rounded-full border-4 border-white" />)}
      </div>
      <div className="relative mx-auto max-w-container px-4 py-14 sm:py-20 lg:px-8">
        <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-4xl font-extrabold tracking-tight sm:text-6xl">{title}</motion.h1>
        {lead && <motion.p initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15, duration: 0.6 }} className="mt-4 max-w-2xl text-lg text-white/75">{lead}</motion.p>}
      </div>
    </section>
  );
}
