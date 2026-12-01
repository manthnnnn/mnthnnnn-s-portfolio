"use client";
import { useRef, useEffect } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import LaptopPreview from "./LaptopPreview";
import { SECTION, FALLBACK_PROJECTS } from "@/app/work/content";

gsap.registerPlugin(ScrollTrigger);

function safeUrl(url) {
  if (!url) return url;
  return /^https?:\/\//i.test(url) ? url : `https://${url}`;
}

/**
 * Editorial left story row + right floating 3D laptop showcase card.
 * Keeps center background clear while delivering crisp 3D depth on hover & scroll.
 */
function ProjectShowcaseRow({ project }) {
  const thumbRef = useRef(null);

  const handleMove = (e) => {
    const el = thumbRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.transform = `perspective(1000px) rotateX(${(-y * 12).toFixed(2)}deg) rotateY(${(x * 14).toFixed(2)}deg) translateZ(16px)`;
  };

  const handleLeave = () => {
    if (thumbRef.current) {
      thumbRef.current.style.transform =
        "perspective(1000px) rotateX(2deg) rotateY(-10deg) translateZ(0px)";
    }
  };

  const techItems = (project.tech || "")
    .split("·")
    .map((t) => t.trim())
    .filter(Boolean)
    .slice(0, 5);

  return (
    <div className="work-item group relative border-l border-white/10 pl-6 md:pl-10 py-10 md:py-12 grid grid-cols-1 lg:grid-cols-[1.15fr_1fr_auto] items-center gap-8 transition-colors duration-300 hover:border-[#ff6b1a]/60">
      {/* Left hairline active indicator + Index */}
      <span
        aria-hidden="true"
        className="hidden md:flex items-center justify-center absolute -left-3.5 top-12 w-7 h-7 rounded-full bg-[#080808] border border-white/15 group-hover:border-[#ff6b1a] text-[10px] font-mono text-white/45 group-hover:text-[#ff6b1a] transition-colors"
      >
        {project.num}
      </span>

      {/* Left Story & CTA (mirrors original editorial project opener) */}
      <div className="max-w-lg">
        <div className="flex items-center gap-3 mb-2">
          <span className="text-[10px] font-mono text-[#ff6b1a] tracking-[0.4em] uppercase font-bold">
            {project.category} · {project.client}
          </span>
        </div>

        <h3 className="text-3xl md:text-4xl font-black text-white tracking-tight group-hover:text-[#ff6b1a] transition-colors duration-300">
          {project.title}
        </h3>

        <p className="mt-3 text-sm md:text-[15px] text-white/60 font-light leading-relaxed">
          {project.shortDescription || project.description}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {techItems.map((item) => (
            <span
              key={item}
              className="px-2.5 py-0.5 rounded-full bg-white/[0.04] border border-white/10 text-[9px] font-mono uppercase tracking-wider text-white/55"
            >
              {item}
            </span>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-5">
          <Link
            href={`/project/${project.id}`}
            className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.28em] text-white/80 hover:text-[#ff6b1a] transition-colors font-bold"
          >
            Read More
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path d="M2 10L10 2M10 2H4.5M10 2v5.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
            </svg>
          </Link>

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

      {/* Center spacer keeps 3D character head clean & unobstructed */}
      <div className="hidden lg:block" aria-hidden="true" />

      {/* Right Floating 3D Laptop Preview Thumbnail */}
      <Link
        href={`/project/${project.id}`}
        ref={thumbRef}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        className="w-full max-w-[260px] sm:max-w-[290px] lg:justify-self-end block will-change-transform"
        style={{
          transform: "perspective(1000px) rotateX(2deg) rotateY(-10deg) translateZ(0px)",
          transition: "transform 0.3s cubic-bezier(0.16, 1, 0.3, 1)",
        }}
      >
        <LaptopPreview project={project} compact={true} highlighted={true} />
      </Link>
    </div>
  );
}

export default function Work() {
  const ref = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray(".work-item").forEach((item) => {
        gsap.from(item, {
          scrollTrigger: { trigger: item, start: "top 92%", toggleActions: "play none none none" },
          y: 36,
          opacity: 0,
          duration: 0.7,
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
      className="relative w-full min-h-screen px-6 md:px-20 pt-28 pb-36 flex flex-col justify-center"
    >
      <div className="max-w-7xl w-full mx-auto">
        <div className="mb-12 md:mb-16">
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
                  className="px-4 py-2 rounded-full text-[10px] md:text-xs font-medium tracking-widest uppercase transition-all duration-300 bg-black/60 text-white/60 border border-white/12 hover:text-[#ff6b1a] hover:border-[#ff6b1a]/45"
                >
                  {cat.label}
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Floating 3D Project Rows */}
        <div className="divide-y divide-white/[0.06]">
          {FALLBACK_PROJECTS.map((project) => (
            <ProjectShowcaseRow key={project.id} project={project} />
          ))}
        </div>

        <div className="mt-12 flex justify-end">
          <Link
            href="/projects"
            className="work-item group inline-flex items-center gap-3 px-7 py-3.5 rounded-full border border-[#ff6b1a]/40 bg-black/70 text-[#ff6b1a] hover:bg-[#ff6b1a] hover:text-black text-[11px] font-bold uppercase tracking-[0.25em] transition-all duration-300"
          >
            Explore Interactive 3D Gallery
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="group-hover:translate-x-1 transition-transform">
              <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
