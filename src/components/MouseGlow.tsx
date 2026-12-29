"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Wraps a section (or sections) with a soft red glow that trails the cursor
 * instead of snapping to it: a rAF loop eases the rendered position toward
 * the real pointer position every frame, so it reads as a trail dragging
 * behind the cursor rather than an instant spotlight. The wrapper itself
 * must receive the mouse events (so it can't be pointer-events-none), while
 * the glow visual stays pointer-events-none so it never blocks clicks on the
 * content it wraps.
 *
 * Experimenting with "draggier" feel right now: lower ease (slower catch-up)
 * + dimmer/bigger glow than the earlier snappier version. Previous ("v1",
 * snappier) values, in case this doesn't work out: ease 0.12, radius 480px,
 * intensity defaults 0.16 / Contact 0.08 / FAQ 0.05.
 */
export default function MouseGlow({
  children,
  intensity = 0.12,
  maskStart = 55,
  maskEnd = 82,
  ease = 0.055,
  radius = 560,
}: {
  children: ReactNode;
  /** Peak opacity of the glow at its hottest point. */
  intensity?: number;
  /** % down the wrapper where the fade-out mask begins. */
  maskStart?: number;
  /** % down the wrapper where the fade-out mask ends (fully transparent). */
  maskEnd?: number;
  /** How fast the glow catches up to the cursor each frame (0-1, lower = draggier). */
  ease?: number;
  /** Radius of the glow circle in px. */
  radius?: number;
}) {
  const glowRef = useRef<HTMLDivElement>(null);
  const target = useRef({ x: 0, y: 0 });
  const current = useRef({ x: 0, y: 0 });
  const hasMoved = useRef(false);
  const frame = useRef<number | null>(null);

  useEffect(() => {
    const tick = () => {
      const el = glowRef.current;
      if (el && hasMoved.current) {
        current.current.x += (target.current.x - current.current.x) * ease;
        current.current.y += (target.current.y - current.current.y) * ease;
        el.style.setProperty("--x", `${current.current.x}px`);
        el.style.setProperty("--y", `${current.current.y}px`);
      }
      frame.current = requestAnimationFrame(tick);
    };
    frame.current = requestAnimationFrame(tick);
    return () => {
      if (frame.current) cancelAnimationFrame(frame.current);
    };
  }, [ease]);

  return (
    <div
      className="relative"
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        if (!hasMoved.current) {
          current.current = { x, y };
          hasMoved.current = true;
        }
        target.current = { x, y };
        if (glowRef.current) glowRef.current.style.opacity = "1";
      }}
      onMouseLeave={() => {
        if (glowRef.current) glowRef.current.style.opacity = "0";
      }}
    >
      <div
        ref={glowRef}
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-700 ease-out"
        style={{
          background: `radial-gradient(${radius}px circle at var(--x, 50%) var(--y, 10%), rgba(242,59,59,${intensity}), transparent 70%)`,
          maskImage: `linear-gradient(to bottom, black 0%, black ${maskStart}%, transparent ${maskEnd}%)`,
          WebkitMaskImage: `linear-gradient(to bottom, black 0%, black ${maskStart}%, transparent ${maskEnd}%)`,
        }}
      />
      {children}
    </div>
  );
}
