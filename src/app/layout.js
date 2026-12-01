import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import TrackVisit from "@/components/TrackVisit";
import { Analytics } from "@vercel/analytics/next";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const playfair = Playfair_Display({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

const BASE = process.env.NEXT_PUBLIC_SITE_URL || "https://submitkit.in";

export const viewport = {
  themeColor: "#ff6b1a",
};

export const metadata = {
  metadataBase: new URL(BASE),

  title: {
    default: "Manthan Arjun Kadam — AI & ML Engineer, GenAI Systems & Full-Stack AI Builder",
    template: "%s — Manthan Arjun Kadam | AI & ML Engineer",
  },
  description:
    "AI & ML Engineer from Pune, India building production RAG systems with vLLM, Qdrant hybrid retrieval and Redis semantic caching, autonomous AI agents, predictive ML pipelines, and full-stack AI products like SubmitKit.",
  keywords: [
    "Manthan Arjun Kadam",
    "AI Engineer",
    "Machine Learning Engineer",
    "GenAI Engineer",
    "LLM Engineer",
    "RAG Developer",
    "vLLM",
    "Qdrant",
    "Agentic AI",
    "FastAPI",
    "Next.js AI Developer",
    "SubmitKit",
    "AI Engineer Pune",
  ],
  authors: [{ name: "Manthan Arjun Kadam", url: "https://github.com/manthnnnn" }],
  creator: "Manthan Arjun Kadam",
  publisher: "Manthan Arjun Kadam",

  openGraph: {
    type: "website",
    locale: "en_US",
    url: BASE,
    siteName: "Manthan Arjun Kadam — AI & ML Engineer",
    title: "Manthan Arjun Kadam — AI & ML Engineer & GenAI Systems Builder",
    description:
      "Building end-to-end AI systems across LLM document intelligence, agentic monitoring, predictive machine learning, and full-stack AI products.",
    images: [
      {
        url: "/photo/mk-card.png",
        width: 900,
        height: 1200,
        alt: "Manthan Arjun Kadam — AI & ML Engineer",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Manthan Arjun Kadam — AI & ML Engineer",
    description:
      "Building end-to-end AI systems across LLM document intelligence, agentic monitoring, predictive ML, and full-stack AI products.",
    images: ["/photo/mk-card.png"],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  icons: {
    icon: [{ url: "/photo/favicon.png", type: "image/png" }],
    apple: "/photo/favicon.png",
    shortcut: "/photo/favicon.png",
  },

  manifest: "/manifest.json",

  alternates: { canonical: BASE },

  category: "technology",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${BASE}/#person`,
      name: "Manthan Arjun Kadam",
      url: BASE,
      email: "manthankadam006@gmail.com",
      telephone: "+91-8799814256",
      jobTitle: "AI & ML Engineer",
      description:
        "AI & ML Engineer (CGPA 8.87/10, B.Sc. Artificial Intelligence & Machine Learning) in Pune, India building end-to-end AI systems across vLLM RAG, autonomous AI agents, predictive machine learning, and full-stack AI applications.",
      knowsAbout: [
        "Python", "JavaScript", "TypeScript", "SQL", "LLMs", "RAG", "Prompt Engineering",
        "Agentic AI", "vLLM", "Qdrant", "Redis", "OpenAI API", "Hybrid Search",
        "Semantic Caching", "FAISS", "ChromaDB", "scikit-learn", "CatBoost", "XGBoost",
        "LightGBM", "pandas", "NumPy", "SHAP", "FastAPI", "React", "Next.js", "Node.js",
        "Supabase", "Tailwind CSS", "Pydantic", "REST APIs", "Docker", "Git", "SQLite",
        "AWS S3", "Streamlit",
      ],
      hasOccupation: [
        {
          "@type": "Occupation",
          name: "Founder & Product Developer — SubmitKit",
          occupationLocation: { "@type": "City", name: "Pune" },
          skills: "Next.js, Supabase, Razorpay, AWS S3, Gemini, OpenAI",
        },
        {
          "@type": "Occupation",
          name: "Full-Stack AI Engineer Intern — Serein Cloud LLP",
          skills: "FastAPI, Node.js, RAG, Dense Embeddings, Document Intelligence",
        },
        {
          "@type": "Occupation",
          name: "Technical Project Lead & Peer Mentor",
          skills: "AI/ML Systems, Python, Machine Learning",
        },
      ],
      makesOffer: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "AI Consulting & LLM App Development",
            description: "Production LLM applications, vLLM inference, and custom GenAI workflows.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "RAG Chatbot & Document Intelligence",
            description: "Hybrid dense + sparse retrieval with Qdrant RRF, Redis semantic caching, and exact source citations.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "AI Agent Development & Predictive ML",
            description: "Autonomous monitoring agents, multi-step agent loops, and gradient-boosted ML models with SHAP explainability.",
          },
        },
      ],
      sameAs: [
        "https://www.linkedin.com/in/manthan-kadam06",
        "https://github.com/manthnnnn",
        "https://submitkit.in",
      ],
    },
    {
      "@type": "ProfessionalService",
      "@id": `${BASE}/#localbusiness`,
      name: "Manthan Arjun Kadam — AI & ML Engineer",
      image: `${BASE}/photo/mk-card.png`,
      url: BASE,
      telephone: "+91-8799814256",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Pune",
        addressRegion: "Maharashtra",
        addressCountry: "IN",
      },
      priceRange: "$$",
      description: "AI Consulting, LLM App Development, RAG Systems, Agentic AI, and Machine Learning Engineering.",
      founder: { "@id": `${BASE}/#person` },
    },
    {
      "@type": "WebSite",
      "@id": `${BASE}/#website`,
      url: BASE,
      name: "Manthan Arjun Kadam — AI & ML Engineer",
      description:
        "Portfolio of Manthan Arjun Kadam, building production AI systems, RAG pipelines, autonomous agents, and full-stack AI products.",
      publisher: { "@id": `${BASE}/#person` },
      inLanguage: "en-US",
    },
    {
      "@type": "ProfilePage",
      "@id": `${BASE}/#profilepage`,
      url: BASE,
      name: "Manthan Arjun Kadam — AI & ML Engineer Portfolio",
      isPartOf: { "@id": `${BASE}/#website` },
      about: { "@id": `${BASE}/#person` },
      mainEntity: { "@id": `${BASE}/#person` },
      breadcrumb: {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: BASE },
          { "@type": "ListItem", position: 2, name: "Projects", item: `${BASE}/projects` },
          { "@type": "ListItem", position: 3, name: "About", item: `${BASE}/about` },
          { "@type": "ListItem", position: 4, name: "Contact", item: `${BASE}/contact` },
        ],
      },
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "What does Manthan Arjun Kadam specialize in?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Manthan specializes in GenAI and LLM engineering (RAG with vLLM, Qdrant hybrid retrieval, Redis semantic caching), autonomous AI agents, predictive machine learning (CatBoost, XGBoost, LightGBM, SHAP), and full-stack AI applications using FastAPI, Next.js, and Supabase.",
          },
        },
        {
          "@type": "Question",
          name: "Is Manthan available for AI/ML roles or consulting?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Manthan is available immediately for AI Engineer, Machine Learning Engineer, and Gen AI Engineer roles (Pune/Mumbai on-site or hybrid, and remote), as well as AI consulting and custom LLM/RAG product builds.",
          },
        },
        {
          "@type": "Question",
          name: "What live products and systems has Manthan built?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Manthan founded SubmitKit (submitkit.in), engineered document intelligence pipelines at Serein Cloud LLP, and built VLLM-RAG, Drone Security Monitoring Agent, and AeroFuel AI.",
          },
        },
      ],
    },
    {
      "@type": "WebPage",
      "@id": `${BASE}/#webpage`,
      url: BASE,
      name: "Manthan Arjun Kadam — AI & ML Engineer",
      isPartOf: { "@id": `${BASE}/#website` },
      about: { "@id": `${BASE}/#person` },
      description:
        "Portfolio of Manthan Arjun Kadam — AI & ML Engineer building RAG systems, autonomous agents, predictive ML models, and full-stack AI applications.",
      inLanguage: "en-US",
      speakable: {
        "@type": "SpeakableSpecification",
        cssSelector: ["h1", "h2", ".hero-tagline", ".about-summary", "article p"],
      },
    },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <head>
        <link rel="dns-prefetch" href="https://images.unsplash.com" />
        <link rel="dns-prefetch" href="https://ip-api.com" />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />

        <link rel="alternate" type="text/plain" href="/llms.txt" title="LLM-readable site info" />
        <link rel="search" type="application/xml" href="/searchwords.xml" title="Search Keywords" />

        {process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION && (
          <meta name="google-site-verification" content={process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION} />
        )}
        {process.env.NEXT_PUBLIC_BING_VERIFICATION && (
          <meta name="msvalidate.01" content={process.env.NEXT_PUBLIC_BING_VERIFICATION} />
        )}
      </head>
      <body>
        <TrackVisit />
        <div className="bottom-blur" aria-hidden="true" />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
