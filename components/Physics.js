// Small decorative physics scenes.
export function Atom({ className = "", color = "currentColor" }) {
  const path = "M -50 0 a 50 18 0 1 0 100 0 a 50 18 0 1 0 -100 0";
  return (
    <svg viewBox="-60 -60 120 120" className={className} aria-hidden="true" style={{ color }}>
      {[0, 60, 120].map((a, i) => (
        <g key={a} transform={`rotate(${a})`}>
          <ellipse rx="50" ry="18" fill="none" stroke="currentColor" strokeOpacity=".35" strokeWidth="1.2" />
          <circle r="4.5" fill="#D8F36A"><animateMotion dur={`${2.6 + i * 0.9}s`} repeatCount="indefinite" path={path} /></circle>
        </g>
      ))}
      <circle r="7" fill="#D8F36A" />
    </svg>
  );
}

export function Cradle({ className = "" }) {
  return (
    <div className={`flex items-start justify-center ${className}`} role="status" aria-label="Loading">
      <div className="h-1.5 w-1.5" />
      {[0, 1, 2, 3, 4].map((i) => (
        <div key={i} className={`cradle-ball flex h-16 w-6 flex-col items-center ${i === 0 ? "cradle-l" : i === 4 ? "cradle-r" : ""}`}>
          <span className="h-10 w-px bg-current opacity-40" />
          <span className="h-6 w-6 rounded-full bg-current" />
        </div>
      ))}
    </div>
  );
}
