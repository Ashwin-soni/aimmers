"use client";
import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import { COURSES } from "@/lib/data";
import PageHeader from "@/components/PageHeader";
import { CourseCard } from "@/components/ChampionCourses";

export default function CoursesPage() {
  const tabs = ["All", ...Object.keys(COURSES)];
  const [f, setF] = useState("All");
  const list = f === "All" ? Object.values(COURSES).flat() : COURSES[f];
  return (
    <main>
      <PageHeader title="Our courses" lead="Classroom courses for Class 6 to 12, Commerce, CA Foundation and CUET, plus a self-study library." />
      <section className="mx-auto max-w-container px-4 py-12 lg:px-8">
        <div className="flex flex-wrap gap-2">
          {tabs.map((x) => (
            <button key={x} onClick={() => setF(x)} className={`rounded-full border px-6 py-2.5 text-sm font-semibold transition-all ${f === x ? "border-brand bg-brand text-white shadow-md shadow-brand/25" : "border-ink/10 bg-white hover:border-brand/40"}`}>{x}</button>
          ))}
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          <AnimatePresence mode="wait">{list.map((c) => <CourseCard key={f + c.title} course={c} />)}</AnimatePresence>
        </div>
      </section>
    </main>
  );
}
