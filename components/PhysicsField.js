"use client";
import { useEffect, useRef } from "react";

const GLYPHS = ["π", "∑", "∫", "√", "Δ", "θ", "λ", "∞", "F=ma", "E=mc²", "x²", "sin θ", "ħ", "Ω", "∂", "v=u+at"];
const COLORS = ["#B4A7F5", "#6D5BD0", "#7C9A1A", "#161616"];

// Floating symbols with real physics: drag, elastic wall bounce, inverse-square repulsion from the pointer.
export default function PhysicsField({ className = "" }) {
  const ref = useRef(null);
  useEffect(() => {
    const c = ref.current; if (!c) return;
    const ctx = c.getContext("2d"); const host = c.parentElement;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0, h = 0, raf = 0, visible = true; const mouse = { x: -999, y: -999 }; let parts = [];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2); const r = c.getBoundingClientRect();
      w = r.width; h = r.height; c.width = w * dpr; c.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.round(Math.min(24, Math.max(10, w / 55)));
      parts = Array.from({ length: n }, (_, i) => ({ x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - 0.5) * 0.8, vy: (Math.random() - 0.5) * 0.8, g: GLYPHS[i % GLYPHS.length], s: 15 + Math.random() * 22, col: COLORS[i % 4], rot: (Math.random() - 0.5) * 0.6 }));
    };
    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      // lines between nearby symbols, like field lines
      for (let i = 0; i < parts.length; i++) for (let j = i + 1; j < parts.length; j++) {
        const a = parts[i], b = parts[j]; const d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d < 130) { ctx.strokeStyle = `rgba(109,91,208,${(1 - d / 130) * 0.25})`; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); }
      }
      for (const p of parts) { ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot); ctx.font = `700 ${p.s}px system-ui, sans-serif`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.globalAlpha = 0.5; ctx.fillStyle = p.col; ctx.fillText(p.g, 0, 0); ctx.restore(); }
    };
    const step = () => {
      for (const p of parts) {
        const dx = p.x - mouse.x, dy = p.y - mouse.y, d2 = dx * dx + dy * dy + 40;
        if (d2 < 26000) { const f = Math.min(2.2, 2600 / d2); const d = Math.sqrt(d2); p.vx += (dx / d) * f; p.vy += (dy / d) * f; }
        p.vx += (Math.random() - 0.5) * 0.03; p.vy += (Math.random() - 0.5) * 0.03; // thermal jitter
        p.vx *= 0.985; p.vy *= 0.985; // drag
        const sp = Math.hypot(p.vx, p.vy); if (sp < 0.25) { p.vx *= 1.05; p.vy *= 1.05; }
        p.x += p.vx; p.y += p.vy; p.rot += p.vx * 0.004;
        if (p.x < 10) { p.x = 10; p.vx = Math.abs(p.vx) * 0.9; } if (p.x > w - 10) { p.x = w - 10; p.vx = -Math.abs(p.vx) * 0.9; }
        if (p.y < 10) { p.y = 10; p.vy = Math.abs(p.vy) * 0.9; } if (p.y > h - 10) { p.y = h - 10; p.vy = -Math.abs(p.vy) * 0.9; }
      }
      draw();
    };
    const loop = () => { if (visible) step(); raf = requestAnimationFrame(loop); };
    const move = (e) => { const r = c.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; };
    const leave = () => { mouse.x = -999; mouse.y = -999; };

    resize(); draw();
    window.addEventListener("resize", resize);
    if (reduce) return () => window.removeEventListener("resize", resize);
    host.addEventListener("pointermove", move); host.addEventListener("pointerleave", leave);
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; }); io.observe(c);
    raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); io.disconnect(); window.removeEventListener("resize", resize); host.removeEventListener("pointermove", move); host.removeEventListener("pointerleave", leave); };
  }, []);
  return <canvas ref={ref} aria-hidden="true" className={`pointer-events-none ${className}`} />;
}
