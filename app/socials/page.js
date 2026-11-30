"use client";
import { motion } from "framer-motion";
import { Facebook, Instagram, MessageCircle, Youtube } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import { SITE } from "@/lib/site";

const LIST = [
  { name: "YouTube", note: "Free lectures, strategy videos and topper interviews.", href: SITE.socials.youtube, Icon: Youtube, grad: "from-[#E11D48] to-[#9F1239]" },
  { name: "Instagram", note: "Daily reels, results and campus life.", href: SITE.socials.instagram, Icon: Instagram, grad: "from-[#C026D3] to-[#B4A7F5]" },
  { name: "Facebook", note: "Notices, events and parent updates.", href: SITE.socials.facebook, Icon: Facebook, grad: "from-[#2563EB] to-[#1E3A8A]" },
  { name: "WhatsApp", note: "Ask a question, get a quick answer.", href: `https://wa.me/${SITE.whatsapp}`, Icon: MessageCircle, grad: "from-[#25D366] to-[#128C4B]" },
];

export default function SocialsPage() {
  return (
    <main>
      <PageHeader title="Our socials" lead="Follow Aimmers for lectures, notices and results." />
      <section className="mx-auto grid max-w-container gap-6 px-4 py-12 sm:grid-cols-2 lg:px-8">
        {LIST.map(({ name, note, href, Icon, grad }, i) => (
          <motion.a key={name} href={href} target="_blank" rel="noopener noreferrer" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }} whileHover={{ y: -6 }} className={`group relative overflow-hidden rounded-3xl bg-gradient-to-br ${grad} p-8 text-white shadow-lg`}>
            <Icon size={44} className="transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6" />
            <h2 className="mt-6 text-3xl font-extrabold">{name}</h2>
            <p className="mt-2 max-w-xs text-white/85">{note}</p>
            <span className="mt-5 inline-block rounded-full bg-white/20 px-5 py-2 text-sm font-bold backdrop-blur">Follow</span>
            <span className="absolute -bottom-10 -right-10 h-40 w-40 rounded-full border-[14px] border-white/15" />
          </motion.a>
        ))}
      </section>
    </main>
  );
}
