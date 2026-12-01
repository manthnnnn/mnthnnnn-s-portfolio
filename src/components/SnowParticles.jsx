"use client";
import { useEffect, useRef } from "react";

/**
 * Slow, GPU-friendly 3D perspective depth field of drifting white snowflakes.
 * Sits strictly behind foreground text and project cards (z-[2]).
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
    let targetMx = 0;
    let targetMy = 0;
    let smoothMx = 0;
    let smoothMy = 0;

    // 3D coordinates in [-1, 1] x [-1, 1] x [0.25, 1.35] (smaller z = closer to camera)
    const flakes = Array.from({ length: 72 }, (_, i) => ({
      x: (((i * 73.13) % 200) / 100) - 1,
      y: (((i * 41.89) % 200) / 100) - 1,
      z: 0.28 + ((i * 19.7) % 100) / 95,
      vy: 0.000028 + ((i * 7) % 9) * 0.000007,
      swayAmp: 0.012 + ((i * 11) % 7) * 0.004,
      swayFreq: 0.16 + ((i * 5) % 7) * 0.04,
      phase: i * 0.9,
      baseAlpha: 0.24 + ((i * 13) % 8) * 0.055,
    }));

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function onPointerMove(e) {
      if (!width || !height) return;
      targetMx = (e.clientX / width - 0.5) * 2;
      targetMy = (e.clientY / height - 0.5) * 2;
    }

    let lastTime = performance.now();

    function draw(now) {
      const dt = Math.min(now - lastTime, 48);
      lastTime = now;
      const t = now * 0.001;

      // Damped 3D camera sway
      smoothMx += (targetMx - smoothMx) * 0.03;
      smoothMy += (targetMy - smoothMy) * 0.03;

      ctx.clearRect(0, 0, width, height);

      const cx = width * 0.5;
      const cy = height * 0.5;
      const spreadX = width * 0.62;
      const spreadY = height * 0.62;

      for (const f of flakes) {
        f.y += f.vy * dt;
        if (f.y > 1.15) f.y = -1.15;

        const depthScale = 1 / f.z;
        const swayX = Math.sin(t * f.swayFreq + f.phase) * f.swayAmp;

        // Perspective projection + 3D parallax offset inversely proportional to z
        const sx = cx + ((f.x + swayX - smoothMx * 0.065) * spreadX) * (depthScale * 0.72);
        const sy = cy + ((f.y - smoothMy * 0.045) * spreadY) * (depthScale * 0.72);

        if (sx < -20 || sx > width + 20 || sy < -20 || sy > height + 20) continue;

        const radius = Math.max(0.65, Math.min(2.6, 1.35 * depthScale));
        const alpha = Math.min(0.75, f.baseAlpha * Math.min(1.2, depthScale * 0.85));

        if (depthScale > 1.35) {
          // Soft 3D bokeh halo for closer foreground-depth background particles
          const grad = ctx.createRadialGradient(sx, sy, 0, sx, sy, radius * 2.2);
          grad.addColorStop(0, `rgba(255, 255, 255, ${alpha.toFixed(2)})`);
          grad.addColorStop(1, "rgba(255, 255, 255, 0)");
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(sx, sy, radius * 2.2, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle = `rgba(255, 255, 255, ${alpha.toFixed(2)})`;
          ctx.beginPath();
          ctx.arc(sx, sy, radius, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      rafId = requestAnimationFrame(draw);
    }

    resize();
    rafId = requestAnimationFrame(draw);
    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 w-full h-full pointer-events-none z-[2]"
    />
  );
}
