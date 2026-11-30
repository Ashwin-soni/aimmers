import { Star } from "lucide-react";
import { REVIEWS } from "@/lib/data";
import { SITE } from "@/lib/site";
import SectionHeading from "./SectionHeading";

function Card({ r }) {
  return (
    <article className="flex w-[300px] shrink-0 flex-col rounded-3xl border border-ink/5 bg-white p-6 shadow-sm sm:w-[350px]">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-full bg-brand-soft font-display font-bold text-brand">{r.name[0]}</span>
          <div><h3 className="font-bold">{r.name}</h3><p className="text-xs text-ink/50">{r.when}</p></div>
        </div>
        <span className="flex text-sun">{Array.from({ length: 5 }).map((_, i) => <Star key={i} size={14} fill="currentColor" />)}</span>
      </div>
      <p className="mt-4 flex-1 text-sm leading-6 text-ink/75">&ldquo;{r.text}&rdquo;</p>
    </article>
  );
}

export default function GoogleReviews() {
  return (
    <section className="overflow-hidden bg-white py-14">
      <div className="mx-auto max-w-container px-4 lg:px-8">
        <SectionHeading title="What students say about Aimmers" sub="Words from students and parents." center />
      </div>
      <div className="pause-on-hover">
        <div className="flex w-max animate-marquee-slow">
          {[0, 1].map((c) => (
            <div key={c} className="flex shrink-0 gap-5 pr-5" aria-hidden={c ? true : undefined}>
              {REVIEWS.map((r) => <Card key={c + r.name} r={r} />)}
            </div>
          ))}
        </div>
      </div>
      <p className="mt-6 text-center text-sm text-ink/55">Reviews from Google Maps. <a className="font-semibold text-brand underline underline-offset-2" href={SITE.mapsLink} target="_blank" rel="noopener noreferrer">Read all reviews</a></p>
    </section>
  );
}
