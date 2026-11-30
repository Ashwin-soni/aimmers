import PageHeader from "@/components/PageHeader";
import Reveal from "@/components/Reveal";
import MeetOurStars from "@/components/MeetOurStars";
import { RESULT_YEARS } from "@/lib/data";

export const metadata = { title: "Results | Aimmers" };

export default function ResultsPage() {
  return (
    <main>
      <PageHeader title="Results" lead="Numbers from the last three years. Replace these sample figures with your real results." />
      <section className="mx-auto grid max-w-container gap-6 px-4 py-12 md:grid-cols-3 lg:px-8">
        {RESULT_YEARS.map((y, i) => (
          <Reveal key={y.year} delay={i * 0.08}>
            <div className="h-full rounded-3xl border border-ink/5 bg-white p-6 shadow-sm">
              <p className="font-display text-4xl font-extrabold text-brand">{y.year}</p>
              <dl className="mt-5 divide-y divide-ink/5">
                {y.rows.map(([k, v]) => (
                  <div key={k} className="flex items-center justify-between py-3"><dt className="text-ink/65">{k}</dt><dd className="font-display text-2xl font-extrabold">{v}</dd></div>
                ))}
              </dl>
            </div>
          </Reveal>
        ))}
      </section>
      <MeetOurStars />
    </main>
  );
}
