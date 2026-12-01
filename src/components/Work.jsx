"use client";
import { useRef, useEffect, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, AnimatePresence } from "framer-motion";
import LaptopPreview from "./LaptopPreview";
import { SECTION, FALLBACK_PROJECTS } from "@/app/work/content";

gsap.registerPlugin(ScrollTrigger);

function safeUrl(url) {
  if (!url) return url;
  return /^https?:\/\//i.test(url) ? url : `https://${url}`;
}

/**
 * Clean borderless 3D editorial row on the homepage:
 * - Zero cluttered boxes or divider lines by default so the 3D background shines cleanly.
 * - Clicking a project name pops open its interactive 3D Laptop Preview card.
 * - Leaving the project row with the cursor smoothly dismisses the preview.
 */
function ProjectShowcaseRow({ project, isOpen, onOpen, onDismiss }) {
  const thumbRef = useRef(null);

  const handleMove = (e) => {
    const el = thumbRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.transform = `perspective(1100px) rotateX(${(-y * 14).toFixed(2)}deg) rotateY(${(x * 16).toFixed(2)}deg) translateZ(18px)`;
  };

  const handleLeaveThumb = () => {
    if (thumbRef.current) {
      thumbRef.current.style.transform =
        "perspective(1100px) rotateX(4deg) rotateY(-12deg) translateZ(0px)";
    }
  };

  const techItems = (project.tech || "")
    .split("·")
    .map((t) => t.trim())
    .filter(Boolean)
    .slice(0, 5);

  return (
    <div
      onMouseLeave={onDismiss}
      className="work-item group relative py-8 md:py-10 grid grid-cols-1 lg:grid-cols-[1.15fr_1fr_auto] items-center gap-6 md:gap-8"
      style={{ perspective: "1200px" }}
    >
      {/* Left Clean Editorial Copy — zero vertical border lines */}
      <div className="max-w-lg transition-transform duration-300 group-hover:translate-x-1">
        <div className="flex items-center gap-3 mb-2">
          <span className="text-[10px] font-mono text-[#ff6b1a] tracking-[0.42em] uppercase font-bold">
            {project.num} · {project.category} · {project.year}
          </span>
        </div>

        {/* Click project name to open 3D Laptop Preview */}
        <button
          type="button"
          onClick={onOpen}
          className="text-left cursor-pointer group/title focus:outline-none block"
        >
          <h3
            className={`text-3xl md:text-4xl font-black tracking-tight transition-all duration-300 ${
              isOpen
                ? "text-[#ff6b1a] translate-x-1"
                : "text-white group-hover/title:text-[#ff6b1a]"
            }`}
          >
            {project.title}
          </h3>
        </button>

        <p className="mt-2.5 text-sm md:text-[15px] text-white/60 font-light leading-relaxed">
          {project.shortDescription || project.description}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {techItems.map((item) => (
            <span
              key={item}
              className="px-2.5 py-0.5 rounded-full bg-white/[0.04] text-[9px] font-mono uppercase tracking-wider text-white/50"
            >
              {item}
            </span>
          ))}
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-6">
          <Link
            href={`/project/${project.id}`}
            className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.28em] text-white/85 hover:text-[#ff6b1a] transition-colors font-bold"
          >
            Read More
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path d="M2 10L10 2M10 2H4.5M10 2v5.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
            </svg>
          </Link>

          <button
            type="button"
            onClick={onOpen}
            className="text-[10px] font-mono uppercase tracking-[0.24em] text-[#ff6b1a]/80 hover:text-white transition-colors cursor-pointer"
          >
            {isOpen ? "3D Preview Open" : "Click Title for 3D Preview"}
          </button>

          {project.link && (
            <a
              href={safeUrl(project.link)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-[0.24em] text-white/40 hover:text-white transition-colors"
            >
              {project.link.includes("github.com") ? "GitHub ↗" : "Live Demo ↗"}
            </a>
          )}
        </div>
      </div>

      {/* Center spacer keeps 3D character clear */}
      <div className="hidden lg:block" aria-hidden="true" />

      {/* Right Floating 3D Laptop Preview — ONLY visible after clicking the project name, disappears on cursor leave */}
      <div className="min-h-[175px] w-full max-w-[185px] sm:max-w-[205px] lg:justify-self-end flex items-center justify-end">
        <AnimatePresence mode="wait">
          {isOpen && (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, scale: 0.86, rotateY: -24, rotateX: 8, y: 16 }}
              animate={{ opacity: 1, scale: 1, rotateY: -10, rotateX: 3, y: 0 }}
              exit={{ opacity: 0, scale: 0.88, rotateY: -18, y: 10 }}
              transition={{ type: "spring", stiffness: 240, damping: 22 }}
              className="w-full"
            >
              <Link
                href={`/project/${project.id}`}
                ref={thumbRef}
                onMouseMove={handleMove}
                onMouseLeave={handleLeaveThumb}
                className="w-full block will-change-transform"
                style={{
                  transform: "perspective(1100px) rotateX(4deg) rotateY(-12deg) translateZ(0px)",
                  transition: "transform 0.25s cubic-bezier(0.16, 1, 0.3, 1)",
                }}
              >
                <LaptopPreview project={project} compact={true} highlighted={true} />
              </Link>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

export default function Work() {
  const ref = useRef(null);
  const [activePreviewId, setActivePreviewId] = useState(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray(".work-item").forEach((item) => {
        gsap.from(item, {
          scrollTrigger: { trigger: item, start: "top 92%", toggleActions: "play none none none" },
          y: 36,
          rotateX: -8,
          opacity: 0,
          duration: 0.75,
          ease: "power3.out",
          clearProps: "transform",
        });
      });

      gsap.to(ref.current, {
        scrollTrigger: {
          trigger: ref.current,
          start: "bottom 82%",
          end: "bottom 20%",
          scrub: 0.8,
        },
        opacity: 0,
        y: -35,
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={ref}
      id="work-section"
      className="relative w-full min-h-screen px-6 md:px-20 pt-24 pb-32 flex flex-col justify-center"
    >
      <div className="max-w-7xl w-full mx-auto">
        <div className="mb-10 md:mb-12">
          <p className="font-sans text-[10px] text-[#ff6b1a] tracking-[0.5em] uppercase mb-3 font-semibold">
            {SECTION.label}
          </p>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <h2
              className="font-sans font-black tracking-tighter text-white leading-none"
              style={{ fontSize: "clamp(2.8rem, 7vw, 5.2rem)" }}
            >
              {SECTION.heading}
            </h2>

            <div className="flex flex-wrap gap-2 lg:pb-2">
              {[
                { label: "All (4)", href: "/projects" },
                { label: "GenAI & RAG", href: "/projects?cat=genai" },
                { label: "ML & Agents", href: "/projects?cat=ml" },
                { label: "Full-Stack", href: "/projects?cat=fullstack" },
              ].map((cat) => (
                <Link
                  key={cat.label}
                  href={cat.href}
                  className="px-4 py-2 rounded-full text-[10px] md:text-xs font-medium tracking-widest uppercase transition-all duration-300 bg-black/55 text-white/60 hover:text-[#ff6b1a]"
                >
                  {cat.label}
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Clean Borderless Floating 3D Project Rows */}
        <div className="space-y-2">
          {FALLBACK_PROJECTS.map((project) => (
            <ProjectShowcaseRow
              key={project.id}
              project={project}
              isOpen={activePreviewId === project.id}
              onOpen={() => setActivePreviewId(project.id)}
              onDismiss={() =>
                setActivePreviewId((cur) => (cur === project.id ? null : cur))
              }
            />
          ))}
        </div>

        <div className="mt-10 flex justify-end">
          <Link
            href="/projects"
            className="work-item group inline-flex items-center gap-3 px-7 py-3.5 rounded-full bg-black/65 text-[#ff6b1a] hover:bg-[#ff6b1a] hover:text-black text-[11px] font-bold uppercase tracking-[0.25em] transition-all duration-300"
          >
            Explore 3D Arched Gallery
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="group-hover:translate-x-1 transition-transform">
              <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
