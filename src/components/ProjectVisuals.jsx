"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

/**
 * Lightweight GPU-accelerated 3D tilt container with subtle spotlight border sheen.
 */
function TiltCard({ children, className = "", active = false }) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, hovered: false });

  function handleMouseMove(e) {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * 7,
      ry: (px - 0.5) * 7,
      gx: px * 100,
      gy: py * 100,
      hovered: true,
    });
  }

  function handleMouseLeave() {
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50, hovered: false });
  }

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(1100px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateZ(0)`,
        transition: tilt.hovered ? "transform 120ms ease-out" : "transform 420ms cubic-bezier(0.22, 1, 0.36, 1)",
      }}
      className={`relative rounded-2xl border transition-colors duration-300 ${
        active
          ? "border-[#ff6b1a]/55 bg-[#120d0a]"
          : "border-white/10 bg-[#0d0d0d] hover:border-white/25"
      } ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-2xl transition-opacity duration-300"
        style={{
          opacity: tilt.hovered ? 1 : 0,
          background: `radial-gradient(380px circle at ${tilt.gx}% ${tilt.gy}%, rgba(255,107,26,0.12), transparent 65%)`,
        }}
      />
      <div className="relative z-10">{children}</div>
    </div>
  );
}

/**
 * Animated SVG Split Ring + 0.96 R2 Gauge + 5-Model Benchmark for ML evaluation projects.
 */
function MlBenchmarkChart({ chart }) {
  const radius = 50;
  const circumference = 2 * Math.PI * radius;
  const trainDash = circumference * 0.8;
  const gaugeRadius = 46;
  const gaugeArc = Math.PI * gaugeRadius;
  const r2Value = Number(chart?.r2Best ?? 0.96);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
      {/* Left: 80/20 Split Donut + Breakdown */}
      <TiltCard className="p-6">
        <div className="flex items-center justify-between mb-5">
          <div>
            <p className="text-[10px] font-mono uppercase tracking-[0.35em] text-[#ff6b1a]">
              Dataset Split
            </p>
            <h4 className="text-base font-bold text-white mt-1">80 / 20 Train–Test Partition</h4>
          </div>
          <span className="px-2.5 py-1 rounded-full bg-white/[0.05] border border-white/10 text-[10px] font-mono text-white/60">
            10,000 Flights
          </span>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-6">
          <div className="relative w-36 h-36 shrink-0 flex items-center justify-center">
            <svg viewBox="0 0 132 132" className="w-full h-full -rotate-90">
              <circle
                cx="66"
                cy="66"
                r={radius}
                fill="none"
                stroke="rgba(255,255,255,0.1)"
                strokeWidth="12"
              />
              <motion.circle
                cx="66"
                cy="66"
                r={radius}
                fill="none"
                stroke="#ff6b1a"
                strokeWidth="12"
                strokeLinecap="round"
                strokeDasharray={circumference}
                initial={{ strokeDashoffset: circumference }}
                whileInView={{ strokeDashoffset: circumference - trainDash }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.9, ease: "easeOut" }}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
              <span className="text-xl font-black text-white tracking-tight">10K</span>
              <span className="text-[9px] font-mono uppercase tracking-widest text-white/45">
                Records
              </span>
            </div>
          </div>

          <div className="w-full space-y-3">
            <div className="p-3 rounded-xl bg-white/[0.03] border border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#ff6b1a]" />
                <div>
                  <p className="text-xs font-semibold text-white">Training Split (80%)</p>
                  <p className="text-[11px] text-white/45">Model fitting & ensemble training</p>
                </div>
              </div>
              <span className="font-mono text-sm font-bold text-[#ff6b1a]">
                {chart.split?.train?.toLocaleString() || "8,000"}
              </span>
            </div>

            <div className="p-3 rounded-xl bg-white/[0.03] border border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="w-2.5 h-2.5 rounded-full bg-white/30" />
                <div>
                  <p className="text-xs font-semibold text-white">Holdout Split (20%)</p>
                  <p className="text-[11px] text-white/45">Unseen flight evaluation set</p>
                </div>
              </div>
              <span className="font-mono text-sm font-bold text-white/80">
                {chart.split?.test?.toLocaleString() || "2,000"}
              </span>
            </div>
          </div>
        </div>
      </TiltCard>

      {/* Right: 0.96 R2 Semi-Gauge + 5 Ensemble Models */}
      <TiltCard className="p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="text-[10px] font-mono uppercase tracking-[0.35em] text-[#ff6b1a]">
              Best Model Fit
            </p>
            <h4 className="text-base font-bold text-white mt-1">5-Model Ensemble Arena</h4>
          </div>
          <span className="px-2.5 py-1 rounded-full bg-[#ff6b1a]/15 border border-[#ff6b1a]/30 text-[10px] font-mono text-[#ff6b1a]">
            SHAP Enabled
          </span>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-5 mb-4">
          <div className="relative w-36 h-24 shrink-0 flex flex-col items-center justify-end">
            <svg viewBox="0 0 120 72" className="w-full h-full overflow-visible">
              <path
                d="M 14 62 A 46 46 0 0 1 106 62"
                fill="none"
                stroke="rgba(255,255,255,0.1)"
                strokeWidth="10"
                strokeLinecap="round"
              />
              <motion.path
                d="M 14 62 A 46 46 0 0 1 106 62"
                fill="none"
                stroke="#ff6b1a"
                strokeWidth="10"
                strokeLinecap="round"
                strokeDasharray={gaugeArc}
                initial={{ strokeDashoffset: gaugeArc }}
                whileInView={{ strokeDashoffset: gaugeArc * (1 - r2Value) }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 1, ease: "easeOut" }}
              />
            </svg>
            <div className="text-center -mt-9">
              <p className="text-2xl font-black text-white leading-none">{r2Value}</p>
              <p className="text-[9px] font-mono uppercase tracking-[0.25em] text-[#ff6b1a] mt-1">
                R-Squared
              </p>
            </div>
          </div>

          <div className="w-full grid grid-cols-1 gap-1.5">
            {(chart.models || []).map((model) => (
              <div
                key={model.name}
                className={`px-3 py-1.5 rounded-lg border flex items-center justify-between text-xs ${
                  model.highlight
                    ? "bg-[#ff6b1a]/12 border-[#ff6b1a]/40 text-white"
                    : "bg-white/[0.02] border-white/10 text-white/70"
                }`}
              >
                <span className="font-semibold">{model.name}</span>
                <span
                  className={`font-mono text-[10px] ${
                    model.highlight ? "text-[#ff6b1a] font-bold" : "text-white/40"
                  }`}
                >
                  {model.scoreLabel}
                </span>
              </div>
            ))}
          </div>
        </div>
      </TiltCard>
    </div>
  );
}

/**
 * Animated horizontal telemetry/pipeline comparison bar chart for factual system metrics.
 */
function TelemetryBarChart({ chart }) {
  return (
    <TiltCard className="p-6 md:p-7">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
        <div>
          <p className="text-[10px] font-mono uppercase tracking-[0.35em] text-[#ff6b1a]">
            Verified Data & Telemetry Chart
          </p>
          <h4 className="text-lg font-bold text-white mt-1">{chart.title}</h4>
          {chart.subtitle && (
            <p className="text-xs text-white/50 mt-1 max-w-2xl">{chart.subtitle}</p>
          )}
        </div>
      </div>

      <div className="space-y-4">
        {(chart.metrics || []).map((item, idx) => {
          const pct = item.max > 0 ? Math.min(100, Math.round((item.value / item.max) * 100)) : 0;
          const displayPct = item.value === 0 ? 4 : Math.max(8, pct);

          return (
            <div
              key={item.label}
              className="rounded-xl bg-white/[0.025] border border-white/10 p-4"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2.5">
                <span className="text-sm font-semibold text-white">{item.label}</span>
                <div className="flex items-baseline gap-1.5 font-mono">
                  <span className="text-base font-black text-[#ff6b1a]">{item.value}</span>
                  <span className="text-[11px] uppercase tracking-wider text-white/45">
                    {item.unit}
                  </span>
                </div>
              </div>

              <div className="relative h-2.5 w-full rounded-full bg-white/[0.06] overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${displayPct}%` }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{ duration: 0.75, delay: idx * 0.08, ease: "easeOut" }}
                  className={`h-full rounded-full ${
                    item.value === 0
                      ? "bg-emerald-400/70"
                      : "bg-gradient-to-r from-[#ff6b1a] to-[#ff985c]"
                  }`}
                />
              </div>

              {item.note && <p className="text-[11px] text-white/45 mt-2">{item.note}</p>}
            </div>
          );
        })}
      </div>

      {chart.breakdown && chart.breakdown.length > 0 && (
        <div className="mt-6 pt-5 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {chart.breakdown.map((b) => (
            <div key={b.label} className="rounded-xl bg-white/[0.02] border border-white/10 p-3">
              <p className="text-[9px] font-mono uppercase tracking-[0.3em] text-white/40 mb-1">
                {b.label}
              </p>
              <p className="text-xs font-semibold text-white/85">{b.value}</p>
            </div>
          ))}
        </div>
      )}
    </TiltCard>
  );
}

/**
 * Rich, non-messy 3D interactive architecture breakdown:
 * Highlights, Problem/Approach/Impact, Interactive Execution Flowchart,
 * Layered System Diagram, and Verified Metric Chart.
 */
export default function ProjectVisuals({ project }) {
  const flowchart = project?.flowchart || [];
  const diagram = project?.diagram || null;
  const chart = project?.chart || null;
  const highlights = project?.highlights || [];
  const arch = project?.architectureSummary || null;

  const [activeStepIdx, setActiveStepIdx] = useState(0);
  const currentStep = flowchart[activeStepIdx] || flowchart[0] || null;

  if (!highlights.length && !arch && !flowchart.length && !diagram && !chart) {
    return null;
  }

  return (
    <div className="space-y-12 mb-12">
      {/* 1. VERIFIED HIGHLIGHTS STRIP */}
      {highlights.length > 0 && (
        <section>
          <div className="flex items-center justify-between mb-4">
            <p className="text-[10px] font-mono uppercase tracking-[0.4em] text-[#ff6b1a] font-bold">
              System Snapshot
            </p>
            <span className="text-[10px] font-mono uppercase tracking-widest text-white/35">
              Verified Specifications
            </span>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
            {highlights.map((item) => (
              <TiltCard key={item.label} className="p-4 md:p-5">
                <p className="text-[9px] font-mono uppercase tracking-[0.28em] text-white/40 mb-2">
                  {item.label}
                </p>
                <p className="text-xl md:text-2xl font-black text-white tracking-tight">
                  <span className="text-[#ff6b1a]">{item.value}</span>
                </p>
                <p className="text-[11px] text-white/50 mt-1">{item.sub}</p>
              </TiltCard>
            ))}
          </div>
        </section>
      )}

      {/* 2. PROBLEM / APPROACH / OUTCOME */}
      {arch && (
        <section>
          <h3 className="font-black text-xl text-white tracking-tight mb-4">
            Engineering Breakdown
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { tag: "01 · Problem", body: arch.problem, accent: false },
              { tag: "02 · Engineering Approach", body: arch.approach, accent: true },
              { tag: "03 · Delivered Outcome", body: arch.impact, accent: false },
            ].map((card) => (
              <TiltCard key={card.tag} active={card.accent} className="p-5 h-full">
                <p
                  className={`text-[10px] font-mono uppercase tracking-[0.3em] mb-2.5 ${
                    card.accent ? "text-[#ff6b1a]" : "text-white/45"
                  }`}
                >
                  {card.tag}
                </p>
                <p className="text-sm text-white/75 font-light leading-relaxed">{card.body}</p>
              </TiltCard>
            ))}
          </div>
        </section>
      )}

      {/* 3. INTERACTIVE EXECUTION FLOWCHART */}
      {flowchart.length > 0 && currentStep && (
        <section>
          <div className="flex flex-wrap items-end justify-between gap-4 mb-5">
            <div>
              <p className="text-[10px] font-mono uppercase tracking-[0.4em] text-[#ff6b1a] font-bold mb-1">
                Execution Flowchart
              </p>
              <h3 className="font-black text-xl text-white tracking-tight">
                Step-by-Step Pipeline Walkthrough
              </h3>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  setActiveStepIdx((i) => (i - 1 + flowchart.length) % flowchart.length)
                }
                aria-label="Previous pipeline step"
                className="px-3 py-1.5 rounded-full border border-white/15 text-xs font-mono text-white/70 hover:border-[#ff6b1a] hover:text-[#ff6b1a] transition-colors cursor-pointer"
              >
                Prev
              </button>
              <span className="text-[11px] font-mono text-white/40 px-1.5">
                {activeStepIdx + 1} / {flowchart.length}
              </span>
              <button
                type="button"
                onClick={() => setActiveStepIdx((i) => (i + 1) % flowchart.length)}
                aria-label="Next pipeline step"
                className="px-3 py-1.5 rounded-full border border-white/15 text-xs font-mono text-white/70 hover:border-[#ff6b1a] hover:text-[#ff6b1a] transition-colors cursor-pointer"
              >
                Next
              </button>
            </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-[#0b0b0b] p-5 md:p-6">
            {/* Step Nodes Rail */}
            <div className="flex flex-wrap items-center gap-2 pb-5 border-b border-white/10">
              {flowchart.map((node, idx) => {
                const isActive = idx === activeStepIdx;
                return (
                  <div key={node.step} className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setActiveStepIdx(idx)}
                      className={`relative px-3.5 py-2 rounded-xl border text-left transition-all duration-200 cursor-pointer ${
                        isActive
                          ? "border-[#ff6b1a] bg-[#ff6b1a]/15 text-white shadow-[0_0_24px_rgba(255,107,26,0.18)]"
                          : "border-white/10 bg-white/[0.025] text-white/60 hover:border-white/25 hover:text-white"
                      }`}
                    >
                      <span
                        className={`block text-[9px] font-mono tracking-widest ${
                          isActive ? "text-[#ff6b1a]" : "text-white/35"
                        }`}
                      >
                        STEP {node.step}
                      </span>
                      <span className="block text-xs font-semibold whitespace-nowrap">
                        {node.title}
                      </span>
                    </button>

                    {idx < flowchart.length - 1 && (
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 16 16"
                        fill="none"
                        className="hidden sm:block shrink-0 text-white/25"
                      >
                        <path
                          d="M3 8h10M10 4.5L13.5 8 10 11.5"
                          stroke={idx < activeStepIdx ? "#ff6b1a" : "currentColor"}
                          strokeWidth="1.4"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    )}
                  </div>
                );
              })}
            </div>

            {/* 3D Step Inspector */}
            <AnimatePresence mode="wait">
              <motion.div
                key={currentStep.step}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.24, ease: "easeOut" }}
                className="pt-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <div className="flex items-center gap-2.5">
                    <span className="px-2.5 py-1 rounded-md bg-[#ff6b1a] text-black font-mono text-[10px] font-bold">
                      {currentStep.step}
                    </span>
                    <h4 className="text-base md:text-lg font-bold text-white">
                      {currentStep.title}
                    </h4>
                  </div>
                  <span className="px-3 py-1 rounded-full border border-white/15 bg-white/[0.03] text-[10px] font-mono uppercase tracking-wider text-[#ff6b1a]">
                    {currentStep.layer}
                  </span>
                </div>

                {/* Input -> Process -> Output Flowchart Row */}
                <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1.35fr_auto_1fr] gap-3 items-stretch">
                  <div className="rounded-xl bg-white/[0.03] border border-white/10 p-4">
                    <p className="text-[9px] font-mono uppercase tracking-[0.3em] text-white/40 mb-1.5">
                      Input
                    </p>
                    <p className="text-sm font-semibold text-white">{currentStep.input}</p>
                  </div>

                  <div className="hidden md:flex items-center justify-center text-[#ff6b1a]">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                      <path
                        d="M5 12h14M13 6l6 6-6 6"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>

                  <div className="rounded-xl bg-[#ff6b1a]/[0.07] border border-[#ff6b1a]/35 p-4">
                    <p className="text-[9px] font-mono uppercase tracking-[0.3em] text-[#ff6b1a] mb-1.5">
                      Stage Operation
                    </p>
                    <p className="text-xs md:text-sm text-white/85 leading-relaxed">
                      {currentStep.detail}
                    </p>
                  </div>

                  <div className="hidden md:flex items-center justify-center text-[#ff6b1a]">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                      <path
                        d="M5 12h14M13 6l6 6-6 6"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>

                  <div className="rounded-xl bg-white/[0.03] border border-white/10 p-4">
                    <p className="text-[9px] font-mono uppercase tracking-[0.3em] text-white/40 mb-1.5">
                      Output
                    </p>
                    <p className="text-sm font-semibold text-white">{currentStep.output}</p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </section>
      )}

      {/* 4. SYSTEM ARCHITECTURE DIAGRAM */}
      {diagram && diagram.lanes?.length > 0 && (
        <section>
          <div className="mb-5">
            <p className="text-[10px] font-mono uppercase tracking-[0.4em] text-[#ff6b1a] font-bold mb-1">
              Architecture Diagram
            </p>
            <h3 className="font-black text-xl text-white tracking-tight">
              Component Layers & Data Flow
            </h3>
            {diagram.subtitle && (
              <p className="text-xs text-white/50 mt-1">{diagram.subtitle}</p>
            )}
          </div>

          <div
            className="rounded-3xl border border-white/10 bg-[#090909] p-5 md:p-6 relative overflow-hidden"
            style={{
              backgroundImage:
                "radial-gradient(rgba(255,255,255,0.07) 1px, transparent 1px)",
              backgroundSize: "20px 20px",
            }}
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 relative z-10">
              {diagram.lanes.map((lane, laneIdx) => (
                <div key={lane.name} className="relative flex flex-col">
                  {/* Connector pill between layers on desktop */}
                  {laneIdx < diagram.lanes.length - 1 && (
                    <div
                      aria-hidden="true"
                      className="hidden xl:flex items-center justify-center absolute -right-3 top-1/2 -translate-y-1/2 z-20 w-5 h-5 rounded-full bg-[#161616] border border-[#ff6b1a]/40 text-[#ff6b1a]"
                    >
                      <svg width="10" height="10" viewBox="0 0 12 12" fill="none">
                        <path
                          d="M2.5 6h7M6.5 3L9.5 6l-3 3"
                          stroke="currentColor"
                          strokeWidth="1.4"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </div>
                  )}

                  <TiltCard className="p-4 h-full bg-[#0e0e0e]">
                    <p className="text-[9px] font-mono uppercase tracking-[0.28em] text-[#ff6b1a] pb-3 mb-3 border-b border-white/10">
                      {lane.name}
                    </p>

                    <div className="space-y-3">
                      {lane.nodes.map((node) => (
                        <div
                          key={node.title}
                          className="rounded-xl bg-[#141414] border border-white/10 p-3 hover:border-[#ff6b1a]/40 transition-colors duration-200"
                        >
                          <div className="flex items-start justify-between gap-2 mb-1">
                            <span className="text-xs font-bold text-white leading-snug">
                              {node.title}
                            </span>
                            <span className="shrink-0 px-2 py-0.5 rounded bg-[#ff6b1a]/15 text-[9px] font-mono text-[#ff6b1a]">
                              {node.tech}
                            </span>
                          </div>
                          <p className="text-[11px] text-white/50 leading-relaxed">{node.role}</p>
                        </div>
                      ))}
                    </div>
                  </TiltCard>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 5. VERIFIED CHART & BENCHMARK */}
      {chart && (
        <section>
          <div className="mb-5">
            <p className="text-[10px] font-mono uppercase tracking-[0.4em] text-[#ff6b1a] font-bold mb-1">
              Metrics & Visual Analytics
            </p>
            <h3 className="font-black text-xl text-white tracking-tight">{chart.title}</h3>
          </div>

          {chart.kind === "ml-benchmark" ? (
            <MlBenchmarkChart chart={chart} />
          ) : (
            <TelemetryBarChart chart={chart} />
          )}
        </section>
      )}
    </div>
  );
}
