const F = ["F = ma", "E = mc²", "a² + b² = c²", "∫ x dx = x²/2", "PV = nRT", "v = u + at", "sin²θ + cos²θ = 1", "λ = h/p", "e^(iπ) + 1 = 0", "ΔS ≥ 0", "s = ut + ½at²"];

export default function FormulaTicker() {
  return (
    <div className="pause-on-hover overflow-hidden bg-mist py-6" aria-hidden="true">
      <div className="flex w-max animate-marquee-slow items-center">
        {[0, 1].map((c) => (
          <div key={c} className="flex shrink-0 items-center gap-8 pr-8">
            {F.map((f, i) => i % 3 === 1
              ? <span key={f} className="rounded-full bg-sun px-6 py-2 font-display text-3xl font-extrabold text-ink sm:text-5xl">{f}</span>
              : <span key={f} className="font-display text-3xl font-extrabold text-transparent sm:text-5xl" style={{ WebkitTextStroke: "1.5px #161616" }}>{f}</span>)}
          </div>
        ))}
      </div>
    </div>
  );
}
