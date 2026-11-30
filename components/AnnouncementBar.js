"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { Megaphone } from "lucide-react";
import { useDemo } from "./dashboard/DemoProvider";

// Shows the notices the admin published for the website. Hidden when there are none.
export default function AnnouncementBar() {
  const { db, ready } = useDemo();
  const list = ready ? (db.announcements || []).filter((a) => a.target === "website" && a.active).sort((a, b) => b.id - a.id) : [];
  if (!list.length) return null;
  return (
    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} transition={{ duration: 0.5, ease: "easeOut" }} className="overflow-hidden bg-ink text-white" role="region" aria-label="Announcements">
      <div className="pause-on-hover flex items-stretch">
        <span className="z-10 flex shrink-0 items-center gap-2 bg-sun px-4 py-2.5 text-sm font-bold text-[#161616]"><Megaphone size={16} className="bell-ring" /> Notice</span>
        <div className="flex-1 overflow-hidden">
          <div className="flex w-max animate-marquee-slow whitespace-nowrap py-2.5 text-sm font-medium">
            {Array.from({ length: 8 }).map((_, c) => (
              <span key={c} aria-hidden={c > 0 ? true : undefined} className="flex items-center gap-10 pr-10">
                {list.map((a) => (
                  <span key={a.id} className="flex items-center gap-3">
                    {a.text}
                    {a.link && <Link href={a.link} className="font-bold text-sun underline underline-offset-2">{a.linkText || "Learn more"}</Link>}
                    <span className="h-1.5 w-1.5 rounded-full bg-sun" />
                  </span>
                ))}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
