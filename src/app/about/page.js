import PageShell from "@/components/PageShell";
import AboutPage from "@/views/about";

const BASE = process.env.NEXT_PUBLIC_SITE_URL || "https://submitkit.in";

export const metadata = {
  title: "About — AI & ML Engineer, GenAI Systems Builder from Pune, India",
  description:
    "Meet Manthan Arjun Kadam — AI & ML Engineer from Pune (B.Sc. AI & ML, CGPA 8.87/10), Founder of SubmitKit, and former Full-Stack AI Engineer Intern at Serein Cloud LLP. Specializing in vLLM, RAG, Qdrant, Agentic AI, FastAPI, and Next.js.",
  keywords: [
    "Manthan Arjun Kadam",
    "AI Engineer Pune",
    "Machine Learning Engineer India",
    "GenAI Engineer",
    "RAG Developer",
    "SubmitKit Founder",
    "Serein Cloud LLP",
  ],
  alternates: { canonical: `${BASE}/about` },
  openGraph: {
    title: "About Manthan Arjun Kadam — AI & ML Engineer",
    description:
      "Building end-to-end AI systems across vLLM RAG, agentic monitoring, predictive ML, and full-stack AI applications. Available immediately.",
  },
};

export default function Page() {
  return (
    <PageShell>
      <style>{`.bottom-blur { display: none !important; }`}</style>
      <AboutPage />
    </PageShell>
  );
}
