"use client";
import { useEffect, useRef } from "react";

/** Gold dust flying in 3D, drawn at the screen's full pixel density. */
export default function Particles() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dots = Array.from({ length: 160 }, () => ({ x: Math.random() * 2 - 1, y: Math.random() * 2 - 1, z: Math.random() }));
    let w = 0, h = 0, frame = 0;

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      for (const d of dots) {
        if (!still) d.z -= 0.0012;
        if (d.z <= 0.05) d.z = 1;
        const x = w / 2 + (d.x / d.z) * w * 0.3;
        const y = h / 2 + (d.y / d.z) * h * 0.3;
        ctx.fillStyle = `rgba(240, 205, 110, ${(1 - d.z) * 0.8})`;
        ctx.beginPath();
        ctx.arc(x, y, (1 - d.z) * 2.2, 0, Math.PI * 2);
        ctx.fill();
      }
      if (!still) frame = requestAnimationFrame(draw);
    };

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cancelAnimationFrame(frame);
      draw();
    };

    resize();
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={ref} className="particles" aria-hidden="true" />;
}
