"use client";
import { useEffect, useRef } from "react";

// Two travelling sine waves added together (superposition), redrawn every frame.
export default function WaveDivider({ fill = "#6D5BD0", bg = "#ffffff", flip = false, height = 64 }) {
  const a = useRef(null), b = useRef(null);
  useEffect(() => {
    const W = 1200, N = 80;
    const make = (t, amp1, amp2, ph) => {
      let d = `M0 ${height}`;
      for (let i = 0; i <= N; i++) {
        const u = i / N; const y = height * 0.5 + amp1 * Math.sin(u * Math.PI * 4 + t * 1.2 + ph) + amp2 * Math.sin(u * Math.PI * 9 - t * 1.9 + ph);
        d += ` L${(u * W).toFixed(1)} ${y.toFixed(1)}`;
      }
      return d + ` L${W} ${height} Z`;
    };
    const draw = (t) => { a.current?.setAttribute("d", make(t, 12, 5, 0)); b.current?.setAttribute("d", make(t, 9, 4, 1.7)); };
    draw(0);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf, visible = true; const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; }); io.observe(a.current.ownerSVGElement);
    const loop = (ms) => { if (visible) draw(ms / 1000); raf = requestAnimationFrame(loop); };
    raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); io.disconnect(); };
  }, [height]);
  return (
    <div style={{ background: bg, lineHeight: 0 }} className={flip ? "rotate-180" : ""} aria-hidden="true">
      <svg viewBox={`0 0 1200 ${height}`} preserveAspectRatio="none" style={{ width: "100%", height }}>
        <path ref={b} fill={fill} fillOpacity="0.35" /><path ref={a} fill={fill} />
      </svg>
    </div>
  );
}
