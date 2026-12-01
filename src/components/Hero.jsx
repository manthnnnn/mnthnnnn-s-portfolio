"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import BlurText from "./BlurText";

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const ref = useRef(null);
  const title3DRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".hero-label", { y: 20, opacity: 0, duration: 0.8, ease: "power3.out", delay: 0.3 });
      gsap.from(".hero-line", { y: 70, opacity: 0, rotateX: -25, duration: 1.0, ease: "power4.out", delay: 0.45 });

      gsap.from(".hero-letter", {
        y: 80,
        opacity: 0,
        rotateX: -45,
        stagger: 0.05,
        duration: 1.1,
        ease: "power4.out",
        delay: 0.55,
      });

      gsap.from(".hero-sub", { y: 28, opacity: 0, duration: 0.85, ease: "power3.out", delay: 1.1 });

      gsap.to(ref.current, {
        scrollTrigger: {
          trigger: ref.current,
          start: "bottom 65%",
          end: "bottom 10%",
          scrub: 0.8,
        },
        opacity: 0,
        y: -40,
      });
    }, ref);

    const onMove = (e) => {
      if (!title3DRef.current) return;
      const rx = ((e.clientY / window.innerHeight) - 0.5) * -10;
      const ry = ((e.clientX / window.innerWidth) - 0.5) * 12;
      title3DRef.current.style.transform = `perspective(1200px) rotateX(${rx}deg) rotateY(${ry}deg)`;
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    return () => {
      ctx.revert();
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <section
      ref={ref}
      className="relative min-h-[128vh] flex flex-col justify-center px-10 md:px-24 overflow-hidden"
    >
      <div className="relative z-10 max-w-5xl">
        <p className="hero-label text-[10px] md:text-xs text-[#ff6b1a] tracking-[0.2em] uppercase font-bold mb-6">
          AI & ML Engineer · GenAI Systems Builder
        </p>

        <div
          ref={title3DRef}
          className="hero-perspective transition-transform duration-300 ease-out will-change-transform"
        >
          <h1 className="font-black tracking-tighter leading-[0.82] mb-10 flex flex-col relative z-10 hero-clamp-text">
            <span className="hero-line block ghost z-0">Hey, I'm</span>
            <span className="block text-white -mt-1 md:-mt-3 z-10">
              {"Manthan.".split("").map((char, index) => (
                <span key={index} className="hero-letter inline-block">
                  {char === " " ? "\u00A0" : char}
                </span>
              ))}
            </span>
          </h1>
        </div>

        <div className="max-w-lg hero-sub flex flex-col gap-5">
          <BlurText
            text="I build *production* AI systems end to end—spanning *LLM-powered* document intelligence, *agentic* monitoring, and *predictive* machine learning. My work blends deep *AI engineering* with *full-stack* product execution."
            delay={25}
            animateBy="words"
            direction="bottom"
            stepDuration={0.2}
            className="text-base md:text-[17px] text-white/65 font-medium leading-[1.6]"
          />
          <BlurText
            text="I specialize in *vLLM*, *RAG*, *Qdrant* hybrid retrieval, *Redis* semantic caching, *FastAPI*, and *Next.js*—turning complex models into fast, reliable products."
            delay={18}
            animateBy="words"
            direction="bottom"
            stepDuration={0.18}
            className="text-xs md:text-sm text-white/45 font-light leading-relaxed"
          />
          <BlurText
            text="Founder of *SubmitKit* (submitkit.in) and former Full-Stack AI Engineer Intern at *Serein* *Cloud* *LLP*. Based in *Pune*, pursuing B.Sc. AI & ML (*8.87* CGPA) and *available* *immediately*."
            delay={14}
            animateBy="words"
            direction="bottom"
            stepDuration={0.16}
            className="text-xs md:text-sm text-white/35 font-light leading-relaxed"
          />

          <p className="mt-6 text-[10px] text-white/40 tracking-[0.4em] uppercase font-medium">
            Explore ↓
          </p>
        </div>
      </div>
    </section>
  );
}
