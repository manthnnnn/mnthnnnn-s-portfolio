import PageShell from "@/components/PageShell";
import ContactPage from "@/views/contact";

const BASE = process.env.NEXT_PUBLIC_SITE_URL || "https://submitkit.in";

export const metadata = {
  title: "Contact — Hire Manthan Arjun Kadam (AI, ML & GenAI Engineer)",
  description:
    "Get in touch with Manthan Arjun Kadam for AI Engineer, Machine Learning Engineer, or GenAI Engineer roles (Pune, Mumbai, or remote), AI consulting, RAG systems, and LLM product builds.",
  keywords: [
    "hire AI engineer",
    "hire ML engineer Pune",
    "GenAI consultant India",
    "RAG chatbot developer",
    "LLM app developer",
    "Manthan Arjun Kadam contact",
  ],
  alternates: { canonical: `${BASE}/contact` },
  openGraph: {
    title: "Hire Manthan Arjun Kadam — AI & ML Engineer",
    description:
      "Available immediately for AI/ML/GenAI engineering roles and custom LLM/RAG product builds. Reach out via email or WhatsApp.",
  },
};

export default function Page() {
  return (
    <PageShell>
      <ContactPage />
    </PageShell>
  );
}
