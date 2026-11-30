import { CalendarClock, HeartHandshake, Phone, UserRound } from "lucide-react";
import { SITE } from "@/lib/site";
import Reveal from "./Reveal";
import { Atom } from "./Physics";

const BENEFITS = [
  { t: "Talk to a counsellor", d: "Someone who knows your exam inside out.", Icon: UserRound },
  { t: "Pick a slot that suits you", d: "Choose a day and time that fits your schedule.", Icon: CalendarClock },
  { t: "No pressure, just guidance", d: "A quick 10-minute call to plan your next steps.", Icon: HeartHandshake },
];

export default function RequestCallback() {
  return (
    <section className="mx-auto max-w-container px-4 py-14 lg:px-8">
      <Reveal>
        <div className="grid overflow-hidden rounded-[2rem] bg-ink text-white lg:grid-cols-2">
          <div className="relative p-8 sm:p-12">
            <div className="pointer-events-none absolute inset-0 opacity-[0.07]" style={{ backgroundImage: "radial-gradient(circle, #fff 2px, transparent 2px)", backgroundSize: "26px 26px" }} />
            <Atom className="pointer-events-none absolute -bottom-10 -right-10 h-56 w-56 text-white/40" />
            <div className="relative">
              <h2 className="text-3xl font-extrabold sm:text-4xl">Request a callback</h2>
              <p className="mt-4 text-white/70">Or call <a href={SITE.phoneHref} className="font-bold text-sun hover:underline">{SITE.phone}</a></p>
              <ul className="mt-8 space-y-5">
                {BENEFITS.map(({ t, d, Icon }) => (
                  <li key={t} className="flex gap-4">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white/10"><Icon size={19} /></span>
                    <div><p className="font-semibold">{t}</p><p className="text-sm text-white/60">{d}</p></div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="flex flex-col justify-center bg-gradient-to-br from-brand to-brand-dark p-8 sm:p-12">
            <h3 className="text-2xl font-extrabold sm:text-3xl">Let&apos;s find the right course for you</h3>
            <p className="mt-3 text-white/75">Skip the form. Message us on WhatsApp and we will call you at a time that works.</p>
            <a href={SITE.callbackLink} target="_blank" rel="noopener noreferrer" className="mt-8 flex items-center justify-center gap-2 rounded-2xl bg-sun px-6 py-4 text-base font-bold text-ink transition-transform hover:scale-[1.02] active:scale-[0.99]">
              <Phone size={18} /> Request a callback
            </a>
            <p className="mt-3 text-center text-xs text-white/60">Opens WhatsApp in a new tab</p>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
