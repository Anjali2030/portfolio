"use client";
import { useEffect, useRef } from "react";

/** Glowing gold cursor and the timeline line that fills as you scroll. */
export default function Effects() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const glow = useRef<HTMLDivElement>(null);

  // Timeline line follows the scroll position
  useEffect(() => {
    const fill = () => {
      const line = document.querySelector<HTMLElement>(".timeline");
      if (!line) return;
      const r = line.getBoundingClientRect();
      const done = (window.innerHeight * 0.7 - r.top) / r.height;
      // set on <html>: changing React's own .timeline element causes a hydration error
      document.documentElement.style.setProperty("--fill", String(Math.max(0, Math.min(1, done))));
    };
    fill();
    window.addEventListener("scroll", fill, { passive: true });
    return () => window.removeEventListener("scroll", fill);
  }, []);

  // Cursor: only for a mouse, never on touch screens
  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const root = document.documentElement;
    let x = -200, y = -200, rx = x, ry = y, gx = x, gy = y, frame = 0;

    const place = (el: HTMLElement | null, px: number, py: number) => {
      if (el) el.style.transform = `translate3d(${px}px, ${py}px, 0)`;
    };

    const tick = () => {
      rx += (x - rx) * 0.18;
      ry += (y - ry) * 0.18;
      gx += (x - gx) * 0.08;
      gy += (y - gy) * 0.08;
      place(dot.current, x, y);
      place(ring.current, rx, ry);
      place(glow.current, gx, gy);
      frame = requestAnimationFrame(tick);
    };

    const move = (e: PointerEvent) => {
      // large screens use CSS zoom, so convert to page pixels
      const zoom = Number(getComputedStyle(root).zoom) || 1;
      x = e.clientX / zoom;
      y = e.clientY / zoom;
      const target = e.target as Element;
      root.classList.add("has-cursor");
      root.classList.toggle("cursor-hover", !!target.closest("a, button, .tags li, .stage"));
      root.classList.toggle("cursor-text", !!target.closest("input, textarea"));
    };
    const down = () => root.classList.add("cursor-down");
    const up = () => root.classList.remove("cursor-down");
    const leave = () => root.classList.remove("has-cursor");

    tick();
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerdown", down);
    window.addEventListener("pointerup", up);
    root.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up);
      root.removeEventListener("pointerleave", leave);
      root.classList.remove("has-cursor", "cursor-hover", "cursor-text", "cursor-down");
    };
  }, []);

  return (
    <div aria-hidden="true">
      <div ref={glow} className="cursor cursor-glow"><i /></div>
      <div ref={ring} className="cursor cursor-ring"><i /></div>
      <div ref={dot} className="cursor cursor-dot"><i /></div>
    </div>
  );
}
