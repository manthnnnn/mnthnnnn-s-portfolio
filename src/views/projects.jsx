"use client";
import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import LaptopPreview from "@/components/LaptopPreview";
import { FALLBACK_PROJECTS } from "@/app/work/content";

function safeUrl(url) {
  if (!url) return url;
  return /^https?:\/\//i.test(url) ? url : `https://${url}`;
}

/**
 * Lightweight cosmic starfield background matching the dark obsidian #080808 aesthetic.
 */
function StarfieldCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let width = 0;
    let height = 0;
    const stars = Array.from({ length: 110 }, (_, i) => ({
      x: ((i * 73.13) % 100) / 100,
      y: ((i * 41.89) % 100) / 100,
      r: (i % 5 === 0 ? 1.55 : i % 2 === 0 ? 1.05 : 0.7),
      phase: i * 0.7,
      speed: 0.004 + (i % 7) * 0.0012,
      orange: i % 11 === 0,
    }));

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function draw(time) {
      ctx.clearRect(0, 0, width, height);
      const t = time * 0.001;
      for (const s of stars) {
        const twinkle = 0.35 + 0.55 * Math.sin(t * s.speed * 180 + s.phase);
        ctx.fillStyle = s.orange
          ? `rgba(255, 107, 26, ${(twinkle * 0.75).toFixed(2)})`
          : `rgba(255, 255, 255, ${(twinkle * 0.65).toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(s.x * width, s.y * height, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
      rafId = requestAnimationFrame(draw);
    }

    resize();
    rafId = requestAnimationFrame(draw);
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 w-full h-full pointer-events-none z-0"
    />
  );
}

function resolveCategory(catParam) {
  if (!catParam) return "ALL";
  const c = catParam.toLowerCase();
  if (c.includes("genai") || c.includes("rag") || c.includes("llm")) return "GENAI";
  if (c.includes("ml") || c.includes("agent") || c.includes("ai")) return "ML & AGENTS";
  if (c.includes("full") || c.includes("web") || c.includes("stack")) return "FULL-STACK";
  return "ALL";
}

function getCircularOffset(idx, activeIdx, total) {
  if (total <= 1) return 0;
  let diff = idx - activeIdx;
  if (diff > total / 2) diff -= total;
  if (diff < -total / 2) diff += total;
  return diff;
}

export default function ProjectsPage() {
  const searchParams = useSearchParams();
  const catParam = searchParams.get("cat");
  const [projects, setProjects] = useState(FALLBACK_PROJECTS);
  const [activeCategory, setActiveCategory] = useState(() => resolveCategory(catParam));
  const [activeIndex, setActiveIndex] = useState(0);
  const wheelLockRef = useRef(0);
  const dragStartX = useRef(null);

  useEffect(() => {
    setActiveCategory(resolveCategory(catParam));
    setActiveIndex(0);
  }, [catParam]);

  useEffect(() => {
    fetch("/api/works")
      .then((r) => (r.ok ? r.json() : []))
      .then((data) => {
        if (data && data.length > 0) setProjects(data);
      })
      .catch(() => {});
  }, []);

  const categories = ["ALL", "GENAI", "ML & AGENTS", "FULL-STACK"];
  const filtered =
    activeCategory === "ALL"
      ? projects
      : projects.filter((p) => (p.category || "").toLowerCase() === activeCategory.toLowerCase());

  const safeIdx = filtered.length > 0 ? activeIndex % filtered.length : 0;
  const activeProject = filtered[safeIdx] || null;

  const stepCarousel = (delta) => {
    if (filtered.length <= 1) return;
    setActiveIndex((prev) => (prev + delta + filtered.length) % filtered.length);
  };

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "ArrowRight") stepCarousel(1);
      if (e.key === "ArrowLeft") stepCarousel(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [filtered.length]);

  const handleStageWheel = (e) => {
    if (filtered.length <= 2) return;
    const now = Date.now();
    if (now - wheelLockRef.current < 260) return;
    const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
    if (Math.abs(delta) > 18) {
      wheelLockRef.current = now;
      stepCarousel(delta > 0 ? 1 : -1);
    }
  };

  const handlePointerDown = (e) => {
    dragStartX.current = e.clientX;
  };

  const handlePointerUp = (e) => {
    if (dragStartX.current === null || filtered.length <= 1) return;
    const diff = e.clientX - dragStartX.current;
    dragStartX.current = null;
    if (Math.abs(diff) > 45) {
      stepCarousel(diff < 0 ? 1 : -1);
    }
  };

  const activeTechItems = (activeProject?.tech || activeProject?.services || "")
    .split(/[·,;]/)
    .map((s) => s.trim())
    .filter(Boolean)
    .slice(0, 6);

  return (
    <section className="relative min-h-screen bg-[#080808] text-white overflow-x-clip pt-24 md:pt-28 pb-20 px-4 sm:px-8 md:px-14">
      <StarfieldCanvas />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* ── HEADER: NEVER OVERLAPPED BY CARDS ── */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 md:mb-10">
          <div>
            <p className="text-[10px] font-mono text-[#ff6b1a] tracking-[0.45em] uppercase font-semibold mb-2">
              AI &amp; ML Engineering
            </p>
            <h1
              className="font-sans font-black tracking-tighter text-white leading-none"
              style={{ fontSize: "clamp(2.6rem, 6vw, 4.9rem)" }}
            >
              Projects<span className="text-[#ff6b1a]">.</span>
            </h1>
          </div>

          {/* Clean underlined filter tabs matching reference */}
          <div className="flex flex-wrap items-center gap-6 md:gap-7 pb-1">
            {categories.map((cat) => {
              const isSelected = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setActiveCategory(cat);
                    setActiveIndex(0);
                  }}
                  className={`relative pb-1.5 text-[11px] font-mono tracking-[0.22em] uppercase transition-colors cursor-pointer ${
                    isSelected ? "text-[#ff6b1a] font-bold" : "text-white/45 hover:text-white"
                  }`}
                >
                  {cat}
                  {isSelected && (
                    <motion.span
                      layoutId="proj-cat-underline"
                      className="absolute left-0 right-0 bottom-0 h-[2px] bg-[#ff6b1a] rounded-full"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* ── 3D ARCHED GALLERY STAGE ── */}
        {filtered.length === 0 ? (
          <div className="py-24 text-center text-white/35 text-xs tracking-[0.3em] uppercase">
            No projects in this category.
          </div>
        ) : filtered.length === 2 ? (
          /* When ML & AGENTS is selected -> Show BOTH side by side clearly with balanced 3D tilt */
          <div className="py-4 md:py-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              {filtered.map((project, idx) => {
                const isSelected = idx === safeIdx;
                return (
                  <motion.div
                    key={project.id}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{
                      opacity: 1,
                      y: 0,
                      rotate: idx === 0 ? -2.2 : 2.2,
                      scale: isSelected ? 1.02 : 0.98,
                    }}
                    transition={{ duration: 0.4, ease: "easeOut" }}
                    onClick={() => setActiveIndex(idx)}
                    className="group flex flex-col items-center cursor-pointer w-full max-w-[340px] mx-auto"
                  >
                    <Link href={`/project/${project.id}`} className="w-full block">
                      <LaptopPreview project={project} highlighted={isSelected} />
                    </Link>

                    <div className="mt-4 text-center">
                      <h2
                        className={`text-lg md:text-2xl font-medium tracking-tight transition-colors ${
                          isSelected ? "text-white" : "text-white/65 group-hover:text-white"
                        }`}
                      >
                        {project.title}
                      </h2>
                      <Link
                        href={`/project/${project.id}`}
                        className="inline-block mt-1 text-[10px] font-mono uppercase tracking-[0.25em] text-[#ff6b1a] hover:text-white transition-colors"
                      >
                        Architecture &amp; Charts →
                      </Link>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        ) : filtered.length === 1 ? (
          /* Single project filter (GENAI / FULL-STACK) */
          <div className="py-4 md:py-8 flex justify-center">
            {filtered.map((project) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                className="w-full max-w-[330px] flex flex-col items-center group"
              >
                <Link href={`/project/${project.id}`} className="w-full block">
                  <LaptopPreview project={project} highlighted={true} />
                </Link>
                <h2 className="mt-4 text-2xl font-medium text-white tracking-tight text-center">
                  {project.title}
                </h2>
              </motion.div>
            ))}
          </div>
        ) : (
          /* ALL Mode (4 Projects — 3D Arched Carousel matching reference cleanly without overlap) */
          <div
            onWheel={handleStageWheel}
            onPointerDown={handlePointerDown}
            onPointerUp={handlePointerUp}
            className="relative select-none py-2 md:py-4"
          >
            <div className="relative h-[380px] sm:h-[430px] md:h-[460px] flex items-center justify-center overflow-visible">
              {filtered.map((project, idx) => {
                const offset = getCircularOffset(idx, safeIdx, filtered.length);
                const absOffset = Math.abs(offset);
                const isCenter = offset === 0;

                // Arched curved geometry matching reference silhouette
                const translateX = offset * 305;
                const translateY = absOffset === 0 ? -12 : absOffset === 1 ? 26 : 82;
                const rotateZ = offset * 8.5;
                const scale = absOffset === 0 ? 1 : absOffset === 1 ? 0.87 : 0.72;
                const opacity = absOffset === 0 ? 1 : absOffset === 1 ? 0.88 : 0.35;
                const zIndex = 30 - absOffset * 10;

                return (
                  <motion.div
                    key={project.id}
                    animate={{
                      x: translateX,
                      y: translateY,
                      rotate: rotateZ,
                      scale,
                      opacity,
                    }}
                    transition={{ type: "spring", stiffness: 220, damping: 26, mass: 0.9 }}
                    style={{ zIndex }}
                    onClick={() => {
                      if (!isCenter) setActiveIndex(idx);
                    }}
                    className={`absolute w-[235px] sm:w-[280px] md:w-[310px] flex flex-col items-center ${
                      isCenter ? "cursor-pointer" : "cursor-pointer"
                    }`}
                  >
                    {isCenter ? (
                      <Link href={`/project/${project.id}`} className="w-full block">
                        <LaptopPreview project={project} highlighted={true} />
                      </Link>
                    ) : (
                      <div className="w-full">
                        <LaptopPreview project={project} highlighted={false} />
                      </div>
                    )}

                    <h2
                      className={`mt-4 text-center font-medium tracking-tight transition-colors px-2 ${
                        isCenter
                          ? "text-white text-lg md:text-[22px]"
                          : "text-white/60 text-base md:text-lg"
                      }`}
                    >
                      {project.title}
                    </h2>
                  </motion.div>
                );
              })}
            </div>

            {/* Minimal Arch Nav Pill (← • →) */}
            <div className="mt-4 flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => stepCarousel(-1)}
                aria-label="Previous project"
                className="w-8 h-8 rounded-full border border-white/15 bg-black/60 text-white/60 hover:text-white hover:border-[#ff6b1a] flex items-center justify-center transition-colors cursor-pointer text-xs"
              >
                ←
              </button>
              <div className="px-3.5 py-1.5 rounded-full border border-white/12 bg-black/70 flex items-center gap-2">
                {filtered.map((p, idx) => (
                  <button
                    key={p.id}
                    type="button"
                    aria-label={`Select ${p.title}`}
                    onClick={() => setActiveIndex(idx)}
                    className={`rounded-full transition-all cursor-pointer ${
                      idx === safeIdx
                        ? "w-4 h-1.5 bg-[#ff6b1a]"
                        : "w-1.5 h-1.5 bg-white/25 hover:bg-white/55"
                    }`}
                  />
                ))}
              </div>
              <button
                type="button"
                onClick={() => stepCarousel(1)}
                aria-label="Next project"
                className="w-8 h-8 rounded-full border border-white/15 bg-black/60 text-white/60 hover:text-white hover:border-[#ff6b1a] flex items-center justify-center transition-colors cursor-pointer text-xs"
              >
                →
              </button>
            </div>
          </div>
        )}

        {/* ── ACTIVE PROJECT SPOTLIGHT BAR ── */}
        {activeProject && (
          <AnimatePresence mode="wait">
            <motion.div
              key={activeProject.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="mt-6 rounded-3xl border border-white/10 bg-[#0c0c0f]/95 p-6 md:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6"
            >
              <div className="max-w-3xl">
                <div className="flex flex-wrap items-center gap-3 mb-2.5">
                  <span className="font-mono text-[11px] font-bold text-[#ff6b1a]">
                    0{safeIdx + 1} / 0{filtered.length}
                  </span>
                  <span className="px-3 py-0.5 rounded-full bg-[#ff6b1a]/15 border border-[#ff6b1a]/30 text-[9px] font-mono font-bold uppercase tracking-[0.22em] text-[#ff6b1a]">
                    {activeProject.category}
                  </span>
                  <span className="text-xs text-white/45">{activeProject.client}</span>
                  {activeProject.year && (
                    <span className="text-[11px] font-mono text-white/35">
                      · {activeProject.year}
                    </span>
                  )}
                </div>

                <h3 className="text-2xl md:text-3xl font-black text-white tracking-tight mb-2">
                  {activeProject.title}
                </h3>
                <p className="text-sm text-white/60 font-light leading-relaxed mb-4">
                  {activeProject.shortDescription || activeProject.description}
                </p>

                <div className="flex flex-wrap gap-1.5">
                  {activeTechItems.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-0.5 rounded-full bg-white/[0.04] border border-white/10 text-[10px] font-mono text-white/60 uppercase tracking-wider"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <Link
                  href={`/project/${activeProject.id}`}
                  className="px-6 py-3 rounded-full bg-[#ff6b1a] text-black text-[11px] font-bold uppercase tracking-[0.2em] hover:bg-white transition-colors"
                >
                  Architecture &amp; Charts →
                </Link>
                {activeProject.link && (
                  <a
                    href={safeUrl(activeProject.link)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-3 rounded-full border border-white/15 text-white/75 hover:border-[#ff6b1a] hover:text-[#ff6b1a] text-[11px] font-bold uppercase tracking-[0.2em] transition-colors"
                  >
                    {activeProject.link.includes("github.com") ? "GitHub ↗" : "Live ↗"}
                  </a>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        )}
      </div>
    </section>
  );
}
