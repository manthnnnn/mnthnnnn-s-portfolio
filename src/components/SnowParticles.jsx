"use client";
import { useEffect, useRef } from "react";

/**
 * Lightweight 60fps floating white snowflake / cosmic dust particles canvas.
 * Pauses automatically on hidden tabs and adds zero blur/compositing lag.
 */
export default function SnowParticles() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let width = 0;
    let height = 0;

    const flakes = Array.from({ length: 82 }, (_, i) => ({
      x: ((i * 67.31) % 100) / 100,
      y: ((i * 43.17) % 100) / 100,
      r: 0.8 + ((i * 19) % 10) * 0.16,
      vy: 0.00018 + ((i * 7) % 11) * 0.000035,
      swayAmp: 0.006 + ((i * 13) % 7) * 0.002,
      swayFreq: 0.4 + ((i * 5) % 9) * 0.12,
      alpha: 0.25 + ((i * 11) % 10) * 0.05,
      phase: i * 0.85,
    }));

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    let lastTime = performance.now();

    function draw(now) {
      const dt = Math.min(now - lastTime, 48);
      lastTime = now;
      const t = now * 0.001;

      ctx.clearRect(0, 0, width, height);

      for (const f of flakes) {
        f.y += f.vy * dt;
        if (f.y > 1.03) {
          f.y = -0.03;
        }
        const px = (f.x + Math.sin(t * f.swayFreq + f.phase) * f.swayAmp) * width;
        const py = f.y * height;

        ctx.fillStyle = `rgba(255, 255, 255, ${f.alpha.toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(px, py, f.r, 0, Math.PI * 2);
        ctx.fill();
      }

      rafId = requestAnimationFrame(draw);
    }

    resize();
    rafId = requestAnimationFrame(draw);
    window.addEventListener("resize", resize, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 w-full h-full pointer-events-none z-[35]"
    />
  );
}
