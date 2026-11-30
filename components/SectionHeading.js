import Reveal from "./Reveal";

export default function SectionHeading({ title, sub, action, center = false, light = false }) {
  return (
    <Reveal className={`mb-8 flex flex-wrap items-end justify-between gap-4 ${center ? "justify-center text-center" : ""}`}>
      <div className={center ? "mx-auto max-w-2xl" : "max-w-2xl"}>
        <h2 className={`text-3xl font-bold tracking-tight sm:text-4xl ${light ? "text-white" : "text-ink"}`}>{title}</h2>
        {sub && <p className={`mt-2 text-base ${light ? "text-white/75" : "text-ink/60"}`}>{sub}</p>}
      </div>
      {action}
    </Reveal>
  );
}
