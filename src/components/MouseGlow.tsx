"use client";

import { useRef, type ReactNode } from "react";

/**
 * Wraps the hero + pricing sections with a soft red glow that follows the
 * cursor. The wrapper itself must receive the mouse events (so it can't be
 * pointer-events-none), while the glow visual stays pointer-events-none so
 * it never blocks clicks on the content it wraps. A mask fades the glow out
 * before the pricing section ends, so it's gone by the time someone is deep
 * into the session cards.
 */
export default function MouseGlow({ children }: { children: ReactNode }) {
  const glowRef = useRef<HTMLDivElement>(null);

  return (
    <div
      className="relative"
      onMouseMove={(e) => {
        const el = glowRef.current;
        if (!el) return;
        const rect = e.currentTarget.getBoundingClientRect();
        el.style.setProperty("--x", `${e.clientX - rect.left}px`);
        el.style.setProperty("--y", `${e.clientY - rect.top}px`);
        el.style.opacity = "1";
      }}
      onMouseLeave={() => {
        if (glowRef.current) glowRef.current.style.opacity = "0";
      }}
    >
      <div
        ref={glowRef}
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-700 ease-out"
        style={{
          background:
            "radial-gradient(480px circle at var(--x, 50%) var(--y, 10%), rgba(242,59,59,0.16), transparent 70%)",
          maskImage:
            "linear-gradient(to bottom, black 0%, black 55%, transparent 82%)",
          WebkitMaskImage:
            "linear-gradient(to bottom, black 0%, black 55%, transparent 82%)",
        }}
      />
      {children}
    </div>
  );
}
