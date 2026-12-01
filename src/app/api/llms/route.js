import { NextResponse } from "next/server";

const BASE = process.env.NEXT_PUBLIC_SITE_URL || "https://submitkit.in";

export async function GET() {
  const data = {
    name: "Manthan Arjun Kadam",
    title: "AI & ML Engineer · Founder of SubmitKit",
    website: BASE,
    product: "https://submitkit.in",
    email: "manthankadam006@gmail.com",
    phone: "+91 87998 14256",
    location: "Pune, Maharashtra, India",
    available_immediately: true,
    open_to: ["AI Engineer", "Machine Learning Engineer", "Gen AI Engineer"],
    work_modes: ["Pune / Mumbai (On-site or Hybrid)", "Remote"],
    summary:
      "AI & ML Engineer (CGPA 8.87/10, B.Sc. Artificial Intelligence and Machine Learning) building end-to-end AI systems across LLM-powered document intelligence, agentic monitoring, and predictive machine learning. Founder of SubmitKit and former Full-Stack AI Engineer Intern at Serein Cloud LLP.",

    services: [
      "AI Consulting",
      "LLM App Development",
      "RAG Chatbot Development",
      "AI Agent Development",
      "Data Analysis",
      "AI Research",
      "Machine Learning",
      "Computer Vision",
      "Data Science",
    ],

    skills: {
      languages: ["Python", "JavaScript", "TypeScript", "SQL", "C", "C++", "Java", "MySQL"],
      genai_llm: ["LLMs", "RAG", "Prompt Engineering", "Agentic AI", "vLLM", "Qdrant", "Redis", "OpenAI API", "Hybrid Search", "Semantic Caching", "FAISS", "ChromaDB"],
      machine_learning: ["scikit-learn", "CatBoost", "XGBoost", "LightGBM", "pandas", "NumPy", "SHAP"],
      backend_fullstack: ["FastAPI", "React", "Next.js", "Node.js", "Supabase", "Tailwind CSS", "Pydantic", "REST APIs"],
      tools_infra: ["Docker", "Git", "GitHub", "SQLite", "AWS S3", "Streamlit"],
    },

    experience: [
      {
        role: "Founder & Product Developer — SubmitKit",
        period: "Jun 2026 – Present",
        location: "Pune",
        url: "https://submitkit.in",
        highlights: "Next.js + Supabase storefront, 11 ready-made project kits (₹299/499), 48–72h custom builds, Razorpay, AWS S3, Gemini/OpenAI project planner.",
      },
      {
        role: "Full-Stack AI Engineer Intern — Serein Cloud LLP",
        period: "Jun 2026 – Sep 2026",
        location: "Pune (WFH)",
        highlights: "Built document intelligence pipelines: async PDF/TXT/MD parsing & chunking, dense-vector embeddings, RAG retrieval, FastAPI and Node.js endpoints.",
      },
      {
        role: "Technical Project Lead & Peer Mentor — Dr. D. Y. Patil College, Pimpri",
        period: "Jan 2025 – Present",
        location: "Pune",
        highlights: "Leads AI/ML technical projects and mentors peers on project development.",
      },
    ],

    projects: [
      {
        name: "VLLM-RAG — Enterprise Document Intelligence",
        date: "Nov 2026",
        github: "https://github.com/manthnnnn/VLLM-RAG",
        stack: ["Python", "vLLM", "Qwen 2.5 7B", "RAG", "FastAPI", "Qdrant", "Redis", "Docker"],
      },
      {
        name: "Drone Security Monitoring Agent",
        date: "Nov 2026",
        demo: "https://flytbase-two.vercel.app",
        github: "https://github.com/manthnnnn/Drone-security-system",
        stack: ["Python", "SQLite", "Multi-step Agent Loop", "Live Dashboard"],
      },
      {
        name: "AeroFuel AI — Aircraft Fuel Prediction",
        date: "Aug 2026",
        demo: "https://aerofuelai1.vercel.app",
        github: "https://github.com/manthnnnn/Aerofuel-AI-",
        stack: ["Python", "CatBoost", "XGBoost", "LightGBM", "Random Forest", "scikit-learn", "pandas", "SHAP"],
      },
      {
        name: "SubmitKit",
        date: "Jun 2026 – Present",
        url: "https://submitkit.in",
        stack: ["Next.js", "Supabase", "Razorpay", "AWS S3", "Gemini", "OpenAI"],
      },
    ],

    education: {
      degree: "B.Sc. Artificial Intelligence and Machine Learning",
      college: "Dr. D. Y. Patil Arts, Commerce and Science College, Pimpri, Pune (SPPU)",
      period: "2024 – 2027",
      cgpa: "8.87/10",
    },

    links: {
      linkedin: "https://www.linkedin.com/in/manthan-kadam06",
      github: "https://github.com/manthnnnn",
      submitkit: "https://submitkit.in",
    },
  };

  return NextResponse.json(data, {
    headers: {
      "Cache-Control": "public, max-age=86400, s-maxage=86400",
      "Content-Type": "application/json",
    },
  });
}
