"use client";

export default function PrintResumeButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="px-5 py-2.5 border border-white/15 text-white/80 hover:border-[#ff6b1a] hover:text-[#ff6b1a] rounded-full text-[11px] font-bold uppercase tracking-widest transition-colors"
    >
      Print 1-Page ATS
    </button>
  );
}
