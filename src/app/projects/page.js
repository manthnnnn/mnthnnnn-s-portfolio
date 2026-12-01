import { Suspense } from "react";
import PageShell from "@/components/PageShell";
import ProjectsPage from "@/views/projects";

const BASE = process.env.NEXT_PUBLIC_SITE_URL || "https://submitkit.in";

export const metadata = {
  title: "Projects — VLLM-RAG, Drone Security Agent, AeroFuel AI & SubmitKit",
  description:
    "Explore Manthan Arjun Kadam's core AI projects: VLLM-RAG (Enterprise Document Intelligence), Drone Security Monitoring Agent, AeroFuel AI, and SubmitKit.",
  keywords: ["VLLM-RAG", "Drone Security Monitoring Agent", "AeroFuel AI", "SubmitKit", "AI Engineer portfolio"],
  alternates: { canonical: `${BASE}/projects` },
  openGraph: {
    title: "Projects — Manthan Arjun Kadam | AI & ML Systems",
    description:
      "Production GenAI, RAG, autonomous agents, predictive ML models, and full-stack AI applications built by Manthan Arjun Kadam.",
  },
};

export default function Page() {
  return (
    <PageShell>
      <Suspense fallback={<div className="min-h-screen bg-[#080808]" />}>
        <ProjectsPage />
      </Suspense>
    </PageShell>
  );
}
