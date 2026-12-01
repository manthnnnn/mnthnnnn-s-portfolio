"use client";

/**
 * Clean 3D studio frame displaying our sunlit laptop project poster photography
 * without nested hardware chrome or noisy border clutter.
 */
export default function LaptopPreview({ project, highlighted = false, compact = false }) {
  return (
    <div
      className={`group relative w-full ${
        compact ? "aspect-[4/4.3]" : "aspect-[6/7]"
      } rounded-2xl overflow-hidden bg-[#120d0a] transition-all duration-300 shadow-[0_28px_75px_rgba(0,0,0,0.88)] ${
        highlighted
          ? "ring-1 ring-[#ff6b1a]/45"
          : "ring-1 ring-white/10 group-hover:ring-white/25"
      }`}
    >
      <img
        src={project.image_url}
        alt={project.title}
        draggable={false}
        className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
      />

      {!compact && (
        <div className="pointer-events-none absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between">
          <span className="px-2.5 py-0.5 rounded-full bg-black/75 border border-[#ff6b1a]/35 text-[9px] font-mono uppercase tracking-[0.22em] text-[#ff6b1a]">
            {project.num} · {project.category}
          </span>
          {project.year && (
            <span className="text-[9px] font-mono text-white/65 bg-black/60 px-2 py-0.5 rounded-full">
              {project.year}
            </span>
          )}
        </div>
      )}
    </div>
  );
}
