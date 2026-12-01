"use client";

const ITEMS = [
  { text: "VLLM-RAG", serif: true },
  { text: "SUBMITKIT", serif: false },
  { text: "DRONE SECURITY AGENT", serif: true },
  { text: "AEROFUEL AI", serif: false },
  { text: "QWEN 2.5 7B", serif: true },
  { text: "QDRANT HYBRID RRF", serif: false },
  { text: "FASTAPI + DOCKER", serif: true },
  { text: "SHAP EXPLAINABILITY", serif: false },
  { text: "NEXT.JS + SUPABASE", serif: true },
];

function TrackGroup() {
  return (
    <div className="flex items-center shrink-0">
      {ITEMS.map((item, i) => (
        <div key={`${item.text}-${i}`} className="flex items-center shrink-0">
          <span
            className={`px-6 md:px-10 text-xl sm:text-2xl md:text-3xl tracking-[0.14em] uppercase whitespace-nowrap transition-colors duration-300 ${
              item.serif
                ? "font-serif italic text-white/18 hover:text-[#ff6b1a]/75"
                : "font-sans font-black text-white/22 hover:text-white/65"
            }`}
          >
            {item.text}
          </span>
          <span className="w-1.5 h-1.5 rounded-full bg-[#ff6b1a]/45 shrink-0" />
        </div>
      ))}
    </div>
  );
}

export default function MarqueeStrip() {
  return (
    <section
      aria-label="Core Systems and Technologies"
      className="relative py-16 md:py-24 overflow-hidden select-none"
    >
      {/* Top Intro Copy matching editorial style */}
      <div className="px-6 md:px-20 mb-10 md:mb-12 max-w-xl">
        <p className="text-[10px] font-mono text-[#ff6b1a] tracking-[0.45em] uppercase font-bold mb-3">
          Core Engineering
        </p>
        <p className="text-sm md:text-[15px] text-white/55 font-light leading-relaxed">
          Building{" "}
          <span className="font-serif italic text-white/90">private RAG pipelines</span>,{" "}
          <span className="font-serif italic text-white/90">autonomous AI agents</span>, and{" "}
          <span className="font-serif italic text-white/90">production web products</span>{" "}
          including VLLM-RAG, Drone Security Agent, AeroFuel AI, and SubmitKit.
        </p>
      </div>

      {/* Continuous Rotating Typographic Marquee — clean, zero border lines */}
      <div className="relative w-full overflow-hidden py-5 md:py-6">
        <div
          className="marquee-track flex w-max will-change-transform"
          style={{ transformStyle: "preserve-3d" }}
        >
          <TrackGroup />
          <TrackGroup />
        </div>
      </div>
    </section>
  );
}
