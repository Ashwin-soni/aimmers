import { notFound } from "next/navigation";
import PageHeader from "@/components/PageHeader";
import { INFO_PAGES } from "@/lib/data";
import Faculty from "@/components/Faculty";

export const dynamicParams = false;
export function generateStaticParams() { return Object.keys(INFO_PAGES).map((slug) => ({ slug })); }
export function generateMetadata({ params }) { const p = INFO_PAGES[params.slug]; return { title: p ? `${p.title} | Aimmers` : "Aimmers" }; }

export default function InfoPage({ params }) {
  const p = INFO_PAGES[params.slug];
  if (!p) notFound();
  return (
    <main>
      <PageHeader title={p.title} lead={p.lead} />
      <article className="mx-auto max-w-3xl space-y-8 px-4 py-12 lg:px-8">
        {p.sections.map(([h, t]) => (
          <section key={h}><h2 className="text-2xl font-bold">{h}</h2><p className="mt-2 text-lg leading-8 text-ink/70">{t}</p></section>
        ))}
      </article>
      {params.slug === "about-us" && <Faculty />}
    </main>
  );
}
