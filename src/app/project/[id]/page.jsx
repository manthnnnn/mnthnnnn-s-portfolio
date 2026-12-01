"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import gsap from "gsap";
import PageShell from "../../../components/PageShell";
import ProjectVisuals from "../../../components/ProjectVisuals";
import { FALLBACK_PROJECTS } from "@/app/work/content";

function safeUrl(url) {
  if (!url) return url;
  return /^https?:\/\//i.test(url) ? url : `https://${url}`;
}

export default function ProjectPage() {
  const { id } = useParams();
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    fetch(`/api/works/${id}`)
      .then((r) => {
        if (r.status === 404) {
          setNotFound(true);
          setLoading(false);
          return null;
        }
        return r.json();
      })
      .then((data) => {
        if (data && !data.error) {
          const fallback = FALLBACK_PROJECTS.find((p) => p.id === id) || {};
          setProject({ ...fallback, ...data });
          setLoading(false);
        } else {
          setNotFound(true);
          setLoading(false);
        }
      })
      .catch(() => {
        setNotFound(true);
        setLoading(false);
      });
  }, [id]);

  useEffect(() => {
    if (!project) return;
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    gsap.from(".proj-hero-text", { y: 40, opacity: 0, duration: 0.75, ease: "power4.out", delay: 0.15, clearProps: "transform" });
    gsap.from(".proj-body", { y: 30, opacity: 0, duration: 0.65, ease: "power3.out", delay: 0.3, clearProps: "transform" });
  }, [project]);

  const servicesData = project?.tech || project?.services;
  let stackItems = [];
  if (Array.isArray(servicesData)) {
    stackItems = servicesData;
  } else if (typeof servicesData === "string") {
    stackItems = servicesData.split(/[·,;]/).map((s) => s.trim()).filter(Boolean);
  }

  let gallery = [];
  if (project?.gallery) {
    if (Array.isArray(project.gallery)) {
      gallery = project.gallery;
    } else if (typeof project.gallery === "string") {
      try {
        gallery = JSON.parse(project.gallery);
      } catch {
        gallery = [];
      }
    }
  }

  const currentIdx = FALLBACK_PROJECTS.findIndex((p) => p.id === id);
  const nextProject =
    FALLBACK_PROJECTS[(currentIdx >= 0 ? currentIdx + 1 : 0) % FALLBACK_PROJECTS.length];

  return (
    <PageShell>
      <div className="min-h-screen bg-transparent text-white">
        {loading && (
          <div className="flex items-center justify-center min-h-screen">
            <div className="w-6 h-6 border-2 border-white/20 border-t-[#ff6b1a] rounded-full animate-spin" />
          </div>
        )}

        {notFound && (
          <div className="flex flex-col items-center justify-center min-h-screen gap-6">
            <p className="text-white/30 text-sm tracking-widest uppercase">Project not found</p>
            <Link href="/projects" className="text-[#ff6b1a] text-[11px] tracking-[0.4em] uppercase hover:opacity-70 transition-opacity">
              Back to projects
            </Link>
          </div>
        )}

        {project && (
          <>
            {/* ── HERO ── */}
            <div className="relative w-full h-[60vh] md:h-[70vh] overflow-hidden">
              {project.image_url || project.mobile_image_url ? (
                project.image_url?.includes(".mp4") ||
                project.image_url?.includes(".webm") ||
                project.image_url?.includes(".mov") ? (
                  <video src={project.image_url} className="absolute inset-0 w-full h-full object-cover" muted loop playsInline autoPlay />
                ) : (
                  <picture>
                    {project.mobile_image_url && <source media="(max-width: 767px)" srcSet={project.mobile_image_url} />}
                    <img
                      src={project.image_url || project.mobile_image_url}
                      alt={project.title}
                      className="absolute inset-0 w-full h-full object-cover object-[50%_56%]"
                    />
                  </picture>
                )
              ) : (
                <div className="absolute inset-0 bg-gradient-to-br from-[#1a1a1a] to-[#080808]" />
              )}
              <div className="absolute inset-0 bg-black/50" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-transparent to-transparent" />

              <div className="absolute bottom-0 left-0 right-0 px-6 md:px-16 pb-10 md:pb-14">
                <div className="proj-hero-text max-w-5xl">
                  {project.category && (
                    <span className="inline-block text-[10px] text-[#ff6b1a] tracking-[0.45em] uppercase font-semibold mb-3 border border-[#ff6b1a]/30 bg-black/50 backdrop-blur-sm px-3.5 py-1 rounded-full">
                      {project.category}
                    </span>
                  )}
                  <h1
                    className="font-black tracking-tighter leading-[0.9] text-white"
                    style={{ fontSize: "clamp(2.2rem, 5.5vw, 4.75rem)" }}
                  >
                    {project.title}
                  </h1>
                  {(project.client || project.year) && (
                    <div className="flex flex-wrap items-center gap-6 mt-4 text-white/55 text-sm">
                      {project.client && <span>{project.client}</span>}
                      {project.year && <span className="font-mono text-xs text-white/40">{project.year}</span>}
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* ── BODY ── */}
            <div className="proj-body px-6 md:px-16 py-16 md:py-20 max-w-7xl mx-auto">
              <div className="grid md:grid-cols-[1fr_290px] gap-12 md:gap-14">
                {/* LEFT — Architecture, Flowchart, Diagram & Metrics */}
                <div>
                  {project.description && (
                    <>
                      <h2 className="font-black text-xl text-white mb-4 tracking-tight">Overview & Architecture</h2>
                      <p className="text-white/65 text-base md:text-lg font-light leading-relaxed mb-10">
                        {project.description}
                      </p>
                    </>
                  )}

                  {project.review && (
                    <div className="rounded-2xl border border-[#ff6b1a]/25 bg-[#ff6b1a]/[0.04] p-6 mb-10">
                      <p className="text-[10px] text-[#ff6b1a] tracking-[0.4em] uppercase font-bold mb-2">
                        Key Metrics & Outcomes
                      </p>
                      <p className="text-white/85 text-sm md:text-base font-medium leading-relaxed">
                        {project.review}
                      </p>
                    </div>
                  )}

                  <ProjectVisuals project={project} />

                  {(project.desktop_view_url || project.phone_view_url) && (
                    <div className="mb-12">
                      <h2 className="font-black text-xl text-white mb-6 tracking-tight">Previews</h2>
                      <div className="flex flex-col gap-6">
                        {project.desktop_view_url && (
                          <div className="w-full rounded-2xl overflow-hidden bg-white/5 border border-white/10">
                            <img src={project.desktop_view_url} alt="Desktop Preview" className="w-full object-cover" />
                          </div>
                        )}
                        {project.phone_view_url && (
                          <div className="w-full max-w-sm mx-auto rounded-2xl overflow-hidden bg-white/5 border border-white/10">
                            <img src={project.phone_view_url} alt="Phone Preview" className="w-full object-cover" />
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                  {gallery && gallery.length > 0 && (
                    <div>
                      <h2 className="font-black text-xl text-white mb-6 tracking-tight">Gallery</h2>
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                        {gallery.map((url, i) => (
                          <div key={i} className="aspect-video rounded-xl overflow-hidden bg-white/5">
                            {url.includes(".mp4") || url.includes(".webm") || url.includes(".mov") ? (
                              <video src={url} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" muted loop playsInline autoPlay />
                            ) : (
                              <img src={url} alt={`${project.title} ${i + 1}`} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* RIGHT — Tech Stack Sidebar */}
                <div className="md:pt-1">
                  <div className="bg-[#111] border border-white/10 rounded-2xl p-6 md:sticky md:top-28 flex flex-col gap-6">
                    <h3 className="font-bold text-white text-base tracking-tight">Build Details</h3>

                    {project.client && (
                      <div>
                        <p className="text-[9px] text-white/35 tracking-[0.4em] uppercase mb-1.5">Context</p>
                        <p className="text-white text-sm font-medium">{project.client}</p>
                      </div>
                    )}

                    {project.year && (
                      <div>
                        <p className="text-[9px] text-white/35 tracking-[0.4em] uppercase mb-1.5">Timeline</p>
                        <p className="text-white text-sm font-medium">{project.year}</p>
                      </div>
                    )}

                    {project.category && (
                      <div>
                        <p className="text-[9px] text-white/35 tracking-[0.4em] uppercase mb-1.5">Domain</p>
                        <p className="text-white/80 text-sm">{project.category}</p>
                      </div>
                    )}

                    {stackItems.length > 0 && (
                      <div>
                        <p className="text-[9px] text-white/35 tracking-[0.4em] uppercase mb-2.5">Tech Stack</p>
                        <div className="flex flex-wrap gap-1.5">
                          {stackItems.map((s) => (
                            <span
                              key={s}
                              className="px-2.5 py-1 rounded-full bg-white/[0.04] border border-white/10 text-[10px] text-white/75 tracking-wide"
                            >
                              {s}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {project.link && (
                      <a
                        href={safeUrl(project.link)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-1 w-full flex items-center justify-center gap-2 bg-[#ff6b1a] text-black font-bold py-3 rounded-xl text-[11px] uppercase tracking-widest hover:bg-[#ff8c42] transition-colors duration-300"
                      >
                        {project.link.includes("github.com") ? "View Repository" : "View Live Demo"}
                        <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                          <path d="M2 8L8 2M8 2H4M8 2v4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
                        </svg>
                      </a>
                    )}

                    {project.github && project.github !== project.link && (
                      <a
                        href={safeUrl(project.github)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full flex items-center justify-center gap-2 border border-white/15 text-white/75 font-bold py-3 rounded-xl text-[11px] uppercase tracking-widest hover:border-[#ff6b1a] hover:text-[#ff6b1a] transition-colors duration-300"
                      >
                        GitHub Source
                        <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                          <path d="M2 8L8 2M8 2H4M8 2v4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
                        </svg>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* ── CUSTOM FOOTER BAND: NEXT PROJECT + DIRECT ENGINEERING CTA ── */}
            <div className="border-t border-white/10 px-6 md:px-16 py-16 md:py-20 max-w-7xl mx-auto">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Next Project Card */}
                {nextProject && (
                  <Link
                    href={`/project/${nextProject.id}`}
                    className="group relative flex items-center gap-5 p-6 rounded-3xl bg-[#0e0e0e] border border-white/10 hover:border-[#ff6b1a]/45 transition-all duration-300"
                  >
                    <div className="w-28 h-24 rounded-2xl overflow-hidden bg-black shrink-0 border border-white/10">
                      <img
                        src={nextProject.image_url}
                        alt={nextProject.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-[9px] text-[#ff6b1a] tracking-[0.4em] uppercase font-bold mb-1">
                        Next Project · {nextProject.category}
                      </p>
                      <h3 className="text-xl md:text-2xl font-black text-white tracking-tight truncate group-hover:text-[#ff6b1a] transition-colors">
                        {nextProject.title}
                      </h3>
                      <p className="text-white/40 text-xs mt-1 truncate">{nextProject.client}</p>
                    </div>
                    <span className="text-white/30 group-hover:text-[#ff6b1a] group-hover:translate-x-1 transition-all pr-1">
                      →
                    </span>
                  </Link>
                )}

                {/* Manthan Availability & Direct Actions */}
                <div className="flex flex-col justify-between p-6 md:p-7 rounded-3xl bg-[#0e0e0e] border border-white/10">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                    <span className="inline-flex items-center gap-2 text-[10px] text-[#ff6b1a] tracking-[0.3em] uppercase font-bold">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#25D366]" />
                      Available Immediately
                    </span>
                    <span className="text-[10px] text-white/35 tracking-[0.2em] uppercase">
                      Pune · Mumbai · Remote
                    </span>
                  </div>

                  <p className="text-white/75 text-sm leading-relaxed mb-5">
                    Open to <strong className="text-white">AI Engineer</strong>,{" "}
                    <strong className="text-white">ML Engineer</strong>, and{" "}
                    <strong className="text-white">GenAI Engineer</strong> roles—plus custom RAG, Agentic AI &amp; full-stack builds.
                  </p>

                  <div className="flex flex-wrap items-center gap-3">
                    <Link
                      href="/contact"
                      className="px-5 py-2.5 bg-[#ff6b1a] text-black font-bold rounded-full text-[10px] uppercase tracking-[0.22em] hover:bg-white transition-colors"
                    >
                      Contact Manthan
                    </Link>
                    <Link
                      href="/resume"
                      className="px-5 py-2.5 border border-white/15 text-white/75 hover:text-white rounded-full text-[10px] font-bold uppercase tracking-[0.22em] transition-colors"
                    >
                      Resume
                    </Link>
                    <a
                      href="https://github.com/manthnnnn"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2.5 text-white/45 hover:text-[#ff6b1a] text-[10px] font-bold uppercase tracking-[0.22em] transition-colors"
                    >
                      GitHub ↗
                    </a>
                    <a
                      href="https://www.linkedin.com/in/manthan-kadam06"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2.5 text-white/45 hover:text-[#ff6b1a] text-[10px] font-bold uppercase tracking-[0.22em] transition-colors"
                    >
                      LinkedIn ↗
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </PageShell>
  );
}
