"use client";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { COURSES } from "@/lib/data";
import { SITE } from "@/lib/site";
import SectionHeading from "./SectionHeading";

const FILTERS = Object.keys(COURSES);

export function CourseCard({ course }) {
  return (
    <motion.article layout initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.35 }} className="relative rounded-3xl border border-ink/5 bg-white p-6 shadow-sm transition-shadow hover:shadow-xl hover:shadow-brand/10">
      <span className="absolute -top-3 left-6 flex items-center gap-1.5 rounded-full bg-ink px-3 py-1 text-xs font-bold text-sun"><span className="h-1.5 w-1.5 animate-pulse rounded-full bg-sun" /> {course.badge ?? "Classroom"}</span>
      <h3 className="mt-2 text-xl font-bold leading-snug">{course.title}</h3>
      <p className="mt-3 text-sm leading-6 text-ink/70">{course.desc}</p>
      <dl className="mt-5 grid grid-cols-2 gap-4 text-sm">
        <div><dt className="text-ink/45">Class</dt><dd className="font-semibold">{course.cls}</dd></div>
        <div><dt className="text-ink/45">Subjects</dt><dd className="font-semibold">{course.subjects}</dd></div>
      </dl>
      <ul className="mt-5 space-y-1.5 text-sm text-ink/70">
        {course.points.map((p) => <li key={p} className="flex gap-2"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-teal" />{p}</li>)}
      </ul>
      <a href={`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent("Hi, I want to know more about: " + course.title)}`} target="_blank" rel="noopener noreferrer" className="mt-6 inline-block w-full rounded-full bg-ink px-8 py-3 text-center text-sm font-bold text-white transition-all hover:bg-brand sm:w-auto">Enquire now</a>
    </motion.article>
  );
}

export default function ChampionCourses() {
  const [f, setF] = useState(FILTERS[0]);
  return (
    <section className="bg-white py-14">
      <div className="mx-auto max-w-container px-4 lg:px-8">
        <SectionHeading title="Courses chosen by our champions" />
        <div className="flex flex-wrap gap-2">
          {FILTERS.map((x) => (
            <button key={x} onClick={() => setF(x)} className={`rounded-full border px-6 py-2.5 text-sm font-semibold transition-all ${f === x ? "border-brand bg-brand-soft text-brand" : "border-ink/10 text-ink/70 hover:border-ink/30"}`}>{x}</button>
          ))}
        </div>
        <div className="mt-9 grid gap-6 lg:grid-cols-2">
          <AnimatePresence mode="wait">
            {COURSES[f].slice(0, 2).map((c) => <CourseCard key={f + c.title} course={c} />)}
          </AnimatePresence>
        </div>
        <div className="mt-10 flex justify-center">
          <Link href="/courses" className="rounded-full border-2 border-brand px-8 py-3 text-sm font-bold text-brand transition-colors hover:bg-brand hover:text-white">View all courses</Link>
        </div>
      </div>
    </section>
  );
}
