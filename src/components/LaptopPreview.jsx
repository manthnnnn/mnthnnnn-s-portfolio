"use client";

/**
 * Architectural studio frame containing a space-black laptop mockup.
 * Renders both the project poster image and project name directly inside the screen.
 */
export default function LaptopPreview({ project, highlighted = false, compact = false }) {
  return (
    <div
      className={`group relative w-full ${
        compact ? "aspect-[16/11]" : "aspect-[4/4.35]"
      } rounded-2xl overflow-hidden border transition-all duration-300 shadow-[0_28px_75px_rgba(0,0,0,0.88)] flex flex-col justify-between ${
        compact ? "p-3 sm:p-4" : "p-4 sm:p-5"
      } ${
        highlighted
          ? "border-[#ff6b1a]/65 ring-1 ring-[#ff6b1a]/25"
          : "border-white/15 group-hover:border-[#ff6b1a]/45"
      }`}
      style={{
        background:
          "radial-gradient(circle at 22% 18%, rgba(255, 138, 66, 0.24), transparent 52%), linear-gradient(155deg, #1b140f 0%, #110d0a 52%, #08080a 100%)",
      }}
    >
      {/* Subtle architectural diagonal light shafts */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-45"
        style={{
          backgroundImage:
            "repeating-linear-gradient(122deg, rgba(255,190,140,0.06) 0px, rgba(255,190,140,0.06) 18px, transparent 18px, transparent 54px)",
        }}
      />

      {!compact && (
        <div className="relative z-10 flex items-center justify-between">
          <span className="px-2.5 py-0.5 rounded-full bg-black/75 border border-[#ff6b1a]/40 text-[9px] font-mono uppercase tracking-[0.22em] text-[#ff6b1a]">
            {project.num} · {project.category}
          </span>
          {project.year && (
            <span className="text-[9px] font-mono text-white/45 bg-black/50 px-2 py-0.5 rounded-full">
              {project.year}
            </span>
          )}
        </div>
      )}

      {/* Sleek Laptop Hardware Frame */}
      <div className={`relative z-10 my-auto ${compact ? "" : "pt-2"} flex flex-col items-center`}>
        <div className="w-[94%] rounded-t-xl bg-[#0b0b0e] border border-white/20 p-[5px] sm:p-[6px] shadow-[0_18px_40px_rgba(0,0,0,0.85)] group-hover:scale-[1.02] transition-transform duration-500">
          <div className="w-1 h-1 rounded-full bg-white/25 mx-auto mb-[3px]" />

          {/* Inside Laptop Display: Poster + Project Title */}
          <div className="relative w-full aspect-[16/10.5] rounded-[6px] overflow-hidden bg-[#060608] border border-white/10">
            <img
              src={project.image_url}
              alt={project.title}
              draggable={false}
              className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-black/45"
            />

            <div className="absolute top-1.5 left-2 right-2 flex items-center justify-between">
              <div className="flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-white/45" />
                <span className="w-1.5 h-1.5 rounded-full bg-white/30" />
                <span className="w-1.5 h-1.5 rounded-full bg-[#ff6b1a]/80" />
              </div>
              <span className="text-[8px] font-mono uppercase tracking-wider text-white/65 bg-black/60 px-1.5 py-0.5 rounded">
                {project.category}
              </span>
            </div>

            <div className="absolute bottom-2 left-2.5 right-2.5">
              <p className="text-[8px] font-mono uppercase tracking-[0.2em] text-[#ff6b1a] truncate">
                {project.client}
              </p>
              <p className="text-xs sm:text-sm font-black text-white leading-tight truncate drop-shadow">
                {project.title}
              </p>
            </div>
          </div>
        </div>

        {/* Metallic Base Hinge */}
        <div className="relative w-full h-2.5 rounded-b-lg bg-gradient-to-b from-[#45454d] via-[#28282e] to-[#121216] border-t border-white/20 shadow-[0_10px_22px_rgba(0,0,0,0.8)]">
          <div className="mx-auto w-9 h-[3px] rounded-b bg-black/50" />
        </div>
      </div>

      {!compact && (
        <div
          aria-hidden="true"
          className="relative z-0 -mx-5 -mb-5 h-7 bg-gradient-to-t from-black/80 via-[#1f160f]/55 to-transparent border-t border-white/5"
        />
      )}
    </div>
  );
}
