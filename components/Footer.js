import Link from "next/link";
import { Facebook, Instagram, Youtube } from "lucide-react";
import { SITE } from "@/lib/site";
import { Logo } from "./Navbar";

const COLS = [
  { h: "About", l: [["About us", "/about-us"], ["Blog", "/blog"], ["Privacy policy", "/privacy-policy"], ["Public notice", "/public-notice"], ["Careers", "/careers"]] },
  { h: "Help and support", l: [["Refund policy", "/refund-policy"], ["Transfer policy", "/transfer-policy"], ["Terms and conditions", "/terms"], ["Contact us", "/contact"]] },
  { h: "Popular batches", l: [["Class 6 to 10", "/courses"], ["Commerce 11 and 12", "/courses"], ["CA Foundation", "/courses"], ["CUET", "/courses"]] },
  { h: "Learn", l: [["Classroom courses", "/courses"], ["Test series", "/login"], ["Recorded lectures", "/login"], ["Student login", "/login"]] },
  { h: "Explore", l: [["Results", "/results"], ["Gallery", "/gallery"], ["Our socials", "/socials"], ["Director's message", "/directors-message"]] },
];
const SOC = [["YouTube", SITE.socials.youtube, Youtube], ["Instagram", SITE.socials.instagram, Instagram], ["Facebook", SITE.socials.facebook, Facebook]];

export default function Footer() {
  return (
    <footer className="bg-ink text-white">
      <div className="mx-auto max-w-container px-4 py-14 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_3fr]">
          <div>
            <Logo light />
            <p className="mt-4 max-w-xs text-sm text-white/60">{SITE.tagline}. Small batches, weekly tests, honest reports.</p>
            <div className="mt-5 flex gap-3">
              {SOC.map(([label, href, Icon]) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="grid h-10 w-10 place-items-center rounded-full bg-white/10 transition-all hover:-translate-y-1 hover:bg-sun hover:text-ink"><Icon size={18} /></a>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-3 lg:grid-cols-5">
            {COLS.map((c) => (
              <div key={c.h}>
                <h3 className="text-sm font-bold">{c.h}</h3>
                <ul className="mt-4 space-y-2.5">
                  {c.l.map(([label, href]) => <li key={label}><Link href={href} className="text-sm text-white/60 transition-colors hover:text-sun">{label}</Link></li>)}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-12 border-t border-white/10 pt-6 text-sm text-white/50">{SITE.full} © {new Date().getFullYear()}. All rights reserved.</div>
      </div>
    </footer>
  );
}
