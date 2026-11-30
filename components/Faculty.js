import { FACULTY } from "@/lib/data";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const initials = (n) => n.split(" ").map((p) => p[0]).slice(0, 2).join("");

export default function Faculty() {
  return (
    <section className="mx-auto max-w-container px-4 py-14 lg:px-8">
      <SectionHeading title="Meet our faculty" sub="Teachers who explain the why, not just the answer." />
      <div className="grid gap-6 md:grid-cols-2">
        {FACULTY.map((f, i) => (
          <Reveal key={f.name} delay={i * 0.1}>
            <article className="flex h-full flex-col gap-5 rounded-3xl border border-ink/5 bg-white p-6 shadow-sm transition-shadow hover:shadow-xl hover:shadow-brand/10 sm:flex-row">
              <div className={`grid h-28 w-28 shrink-0 place-items-center overflow-hidden rounded-3xl bg-gradient-to-br ${f.grad} font-display text-4xl font-extrabold text-white`}>
                {f.photo ? <img src={f.photo} alt={f.name} className="h-full w-full object-cover" /> : initials(f.name)}
              </div>
              <div>
                <h3 className="text-2xl font-bold">{f.name}{f.alias && <span className="ml-2 text-sm font-medium text-ink/50">({f.alias})</span>}</h3>
                <p className="mt-1 text-sm font-semibold text-brand">{f.role}</p>
                <span className="mt-2 inline-block rounded-full bg-sun px-3 py-1 text-xs font-bold">{f.classes}</span>
                <p className="mt-3 text-sm leading-6 text-ink/70">{f.bio}</p>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
