"use client";
import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import gsap from "gsap";
import ProfileCard from "@/components/ProfileCard";
import {
  SECTION,
  HEADING,
  BIO,
  RESUME_URL,
  TECH,
  CREATIVE,
  EXPERIENCE,
  EDUCATION,
  CERTIFICATIONS,
  ACHIEVEMENTS,
} from "@/app/about/content";

const renderParsedText = (text) => {
  if (!text) return "";
  const parts = text.split(/\*([^*]+)\*/g);
  return parts.map((part, index) => {
    if (index % 2 === 1) {
      return (
        <span key={index} className="font-serif italic text-white/90">
          {part}
        </span>
      );
    }
    return part;
  });
};

export default function AboutPage() {
  const ref = useRef(null);
  const router = useRouter();

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".ap-label", { y: 20, opacity: 0, duration: 0.5, delay: 0.3 });
      gsap.from(".ap-h", { y: 55, opacity: 0, duration: 0.8, ease: "power4.out", delay: 0.5 });
      gsap.from(".ap-bio", { y: 25, opacity: 0, duration: 0.6, delay: 0.7 });
      gsap.from(".ap-skill", { x: -10, opacity: 0, stagger: 0.04, duration: 0.4, delay: 0.9 });
      gsap.from(".ap-img", { scale: 1.04, opacity: 0, duration: 1.4, ease: "power3.out", delay: 0.1 });
      gsap.from(".ap-card", { scale: 0.95, opacity: 0, duration: 1.2, ease: "power4.out", delay: 0.2 });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} className="relative w-full min-h-dvh overflow-y-auto">
      {/* Ambient dark obsidian glow background (no person photo) */}
      <div className="ap-img absolute inset-0 z-0 pointer-events-none">
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 22% 35%, rgba(255,107,26,0.14) 0%, rgba(255,107,26,0.03) 38%, rgba(8,8,8,0) 70%)",
          }}
        />
      </div>

      {/* ── MOBILE LAYOUT ── */}
      <div className="flex flex-col px-5 pt-28 pb-14 relative z-10 md:hidden min-h-dvh">
        <p className="ap-label text-[10px] text-[#ff6b1a] tracking-[0.5em] uppercase mb-4 font-medium">
          {SECTION.label}
        </p>
        <h1 className="ap-h font-black text-3xl tracking-tighter leading-none mb-6">
          <span className="block text-white">{HEADING.line1}</span>
          <span className="block text-white">{HEADING.line2}</span>
          <span className="block ghost">{HEADING.line3}</span>
        </h1>

        <div className="ap-card flex justify-center my-6">
          <ProfileCard
            name="Manthan Kadam"
            title="AI & ML Engineer · Founder, SubmitKit"
            handle="manthnnnn"
            status="Available Immediately"
            avatarUrl="/photo/mk-card.png"
            miniAvatarUrl="/photo/mk-card.png"
            showUserInfo={true}
            enableTilt={false}
            enableMobileTilt={false}
            onContactClick={() => router.push("/contact")}
          />
        </div>

        {BIO.map((text, i) => (
          <p key={i} className="ap-bio text-[13px] text-white/50 mb-3 font-light leading-relaxed">
            {renderParsedText(text)}
          </p>
        ))}

        <div className="ap-bio flex flex-wrap gap-2.5 mb-7">
          <a
            href={RESUME_URL}
            className="inline-flex items-center gap-2 px-5 py-2.5 border border-[#ff6b1a]/30 text-[#ff6b1a] text-[10px] font-bold uppercase tracking-widest rounded-full hover:bg-[#ff6b1a] hover:text-black transition-colors duration-300"
          >
            View Resume
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
          </a>
          <a
            href="/Manthan_Arjun_Kadam_Resume.pdf"
            download="Manthan_Arjun_Kadam_Resume.pdf"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#ff6b1a] text-black text-[10px] font-bold uppercase tracking-widest rounded-full hover:bg-white transition-colors duration-300"
          >
            Download PDF
          </a>
        </div>

        <div className="space-y-4">
          <div>
            <p className="ap-bio text-[9px] tracking-[0.4em] uppercase mb-3 text-white/45">Engineering & Full-Stack</p>
            <div className="flex gap-1.5 overflow-x-auto pb-2 -mx-5 px-5 scrollbar-none">
              {TECH.map((s) => (
                <span key={s.name} className="ap-skill flex-shrink-0 px-3 py-1 flex items-center gap-1 bg-white/95 rounded-full text-[8px] text-black tracking-wider uppercase font-medium">
                  <s.icon className="w-2.5 h-2.5" />{s.name}
                </span>
              ))}
            </div>
          </div>
          <div>
            <p className="ap-bio text-[9px] tracking-[0.4em] uppercase mb-3 text-white/45">GenAI, LLM & ML Stack</p>
            <div className="flex gap-1.5 overflow-x-auto pb-2 -mx-5 px-5 scrollbar-none">
              {CREATIVE.map((s) => (
                <span key={s.name} className="ap-skill flex-shrink-0 px-3 py-1 flex items-center gap-1 bg-white/10 rounded-full text-[8px] text-white tracking-wider uppercase">
                  <s.icon className="w-2.5 h-2.5 text-[#ff6b1a]" />{s.name}
                </span>
              ))}
            </div>
          </div>
          <div className="pt-2">
            <p className="ap-bio text-[9px] tracking-[0.4em] uppercase mb-3 text-white/45">Experience</p>
            <div className="space-y-2.5">
              {EXPERIENCE.map((s) => (
                <div key={s.role} className="ap-skill border-l border-[#ff6b1a]/30 pl-3 py-0.5">
                  <h4 className="text-[10px] text-white font-medium tracking-wide uppercase">{s.role}</h4>
                  <p className="text-[8px] text-white/45 uppercase tracking-widest">{s.period}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="pt-2">
            <p className="ap-bio text-[9px] tracking-[0.4em] uppercase mb-2 text-white/45">Education</p>
            <div className="border-l border-[#ff6b1a]/30 pl-3 py-0.5">
              <h4 className="text-[10px] text-white font-medium">{EDUCATION.degree}</h4>
              <p className="text-[9px] text-white/45 mt-0.5">{EDUCATION.college}</p>
              <p className="text-[9px] text-[#ff6b1a] mt-0.5 font-semibold">{EDUCATION.period} · CGPA {EDUCATION.cgpa}</p>
            </div>
          </div>
        </div>
      </div>

      {/* ── DESKTOP LAYOUT ── */}
      <div className="hidden md:flex flex-col max-w-[1250px] mx-auto px-14 lg:px-16 pt-[12vh] pb-24 relative z-10 gap-16">
        <div className="grid grid-cols-[1fr_1.1fr] gap-16 items-start">
          {/* Left: Interactive 3D Studio Card (Sticky) */}
          <div className="ap-card flex justify-center items-start sticky top-[15vh]">
            <ProfileCard
              name="Manthan Kadam"
              title="AI & ML Engineer · Founder, SubmitKit"
              handle="manthnnnn"
              status="Available Immediately"
              avatarUrl="/photo/mk-card.png"
              miniAvatarUrl="/photo/mk-card.png"
              showUserInfo={true}
              enableTilt={true}
              enableMobileTilt={false}
              onContactClick={() => router.push("/contact")}
            />
          </div>

          {/* Right: Text Info */}
          <div className="flex flex-col items-start text-left">
            <p className="ap-label text-[10px] text-[#ff6b1a] tracking-[0.5em] uppercase mb-4 font-medium">
              {SECTION.label}
            </p>
            <h1 className="ap-h font-black tracking-tighter leading-[0.88] mb-8" style={{ fontSize: "clamp(2.2rem, 4.5vw, 4.5rem)" }}>
              <span className="block text-white">{HEADING.line1}</span>
              <span className="block text-white">{HEADING.line2}</span>
              <span className="block ghost">{HEADING.line3}</span>
            </h1>
            <div className="space-y-5 text-sm text-white/50 font-light leading-relaxed mb-8 pr-4">
              {BIO.map((text, i) => (
                <p key={i}>{renderParsedText(text)}</p>
              ))}
            </div>
            <div className="ap-bio flex flex-wrap gap-3">
              <a
                href={RESUME_URL}
                className="inline-flex items-center gap-2 px-6 py-3 border border-[#ff6b1a]/30 text-[#ff6b1a] text-[10px] font-bold uppercase tracking-widest rounded-full hover:bg-[#ff6b1a] hover:text-black transition-colors duration-300"
              >
                View Resume
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
              </a>
              <a
                href="/Manthan_Arjun_Kadam_Resume.pdf"
                download="Manthan_Arjun_Kadam_Resume.pdf"
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#ff6b1a] text-black text-[10px] font-bold uppercase tracking-widest rounded-full hover:bg-white transition-colors duration-300"
              >
                Download PDF
              </a>
            </div>
          </div>
        </div>

        {/* Bottom: Skills & Experience Grid */}
        <div className="grid grid-cols-3 gap-12 pt-12 border-t border-white/10">
          <div>
            <p className="text-[10px] tracking-[0.4em] uppercase mb-4 text-[#ff6b1a]/80 font-medium">Engineering & Full-Stack</p>
            <div className="flex gap-2 flex-wrap">
              {TECH.map((s) => (
                <span key={s.name} className="ap-skill px-3 py-1 flex items-center gap-1.5 bg-white/90 rounded-full text-[9px] text-black tracking-wider uppercase font-medium">
                  <s.icon className="w-2.5 h-2.5" />{s.name}
                </span>
              ))}
            </div>
          </div>
          <div>
            <p className="text-[10px] tracking-[0.4em] uppercase mb-4 text-[#ff6b1a]/80 font-medium">GenAI, LLM & ML Stack</p>
            <div className="flex gap-2 flex-wrap">
              {CREATIVE.map((s) => (
                <span key={s.name} className="ap-skill px-3 py-1 flex items-center gap-1.5 bg-white/10 rounded-full text-[9px] text-white tracking-wider uppercase font-medium border border-white/10">
                  <s.icon className="w-2.5 h-2.5 text-[#ff6b1a]" />{s.name}
                </span>
              ))}
            </div>
          </div>
          <div>
            <p className="text-[10px] tracking-[0.4em] uppercase mb-4 text-[#ff6b1a]/80 font-medium">Experience</p>
            <div className="flex flex-col gap-4">
              {EXPERIENCE.map((exp, i) => (
                <div key={i} className="ap-skill border-l-2 border-[#ff6b1a]/30 pl-4 py-1">
                  <p className="text-white/85 text-[12px] font-semibold tracking-wide uppercase">{exp.role}</p>
                  <p className="text-white/40 text-[9px] tracking-widest uppercase mt-0.5">{exp.period}</p>
                  {exp.detail && <p className="text-white/35 text-[11px] font-light mt-1.5 leading-relaxed">{exp.detail}</p>}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Education, Certifications & Achievements */}
        <div className="grid grid-cols-3 gap-12 pt-10 border-t border-white/10">
          <div>
            <p className="text-[10px] tracking-[0.4em] uppercase mb-4 text-[#ff6b1a]/80 font-medium">Education</p>
            <div className="border-l-2 border-[#ff6b1a]/30 pl-4 py-1">
              <p className="text-white/85 text-sm font-semibold">{EDUCATION.degree}</p>
              <p className="text-white/45 text-xs mt-1 leading-relaxed">{EDUCATION.college}</p>
              <p className="text-[#ff6b1a] text-[10px] tracking-widest uppercase font-bold mt-2">
                {EDUCATION.period} · CGPA {EDUCATION.cgpa}
              </p>
              <p className="text-white/35 text-[11px] mt-2 leading-relaxed">
                Core: {EDUCATION.subjects.join(" · ")}
              </p>
            </div>
          </div>

          <div>
            <p className="text-[10px] tracking-[0.4em] uppercase mb-4 text-[#ff6b1a]/80 font-medium">Certifications</p>
            <div className="flex flex-col gap-2.5">
              {CERTIFICATIONS.map((c) => (
                <div key={c.name} className="flex items-baseline justify-between gap-4 border-b border-white/5 pb-2">
                  <span className="text-white/75 text-xs font-medium">{c.name}</span>
                  <span className="text-white/35 text-[10px] uppercase tracking-wider shrink-0">{c.issuer} · {c.year}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <p className="text-[10px] tracking-[0.4em] uppercase mb-4 text-[#ff6b1a]/80 font-medium">Achievements & Languages</p>
            <ul className="flex flex-col gap-2.5">
              {ACHIEVEMENTS.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-white/55 text-xs leading-relaxed">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#ff6b1a] mt-1.5 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
