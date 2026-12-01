// ─────────────────────────────────────────────
//  ABOUT SECTION — Manthan Arjun Kadam
// ─────────────────────────────────────────────

import {
  SiPython, SiJavascript, SiTypescript, SiReact, SiNextdotjs,
  SiNodedotjs, SiFastapi, SiSupabase, SiTailwindcss, SiDocker,
  SiGit, SiGithub, SiRedis, SiSqlite, SiStreamlit,
  SiScikitlearn, SiPandas, SiNumpy, SiOpenai, SiPostgresql,
  SiMysql, SiCplusplus, SiC, SiVercel, SiPydantic, SiFlask,
} from "react-icons/si";
import { FaJava } from "react-icons/fa";
import {
  TbSql, TbBrain, TbRobot, TbDatabase, TbSearch,
  TbCpu, TbSparkles, TbTerminal2, TbCloud,
} from "react-icons/tb";

export const SECTION = {
  label: "About Me",
};

export const HEADING = {
  line1: "Engineering",
  line2: "intelligence",
  line3: "end to end.", // ghost (outline) style
};

// *word* = highlighted/bold in BlurText
export const BIO = [
  "I'm *Manthan Arjun Kadam*, an *AI & ML Engineer* from *Pune, India* pursuing my B.Sc. in Artificial Intelligence and Machine Learning at Dr. D. Y. Patil Arts, Commerce and Science College, Pimpri (*CGPA 8.87/10*). I build production AI systems end to end—across *LLM-powered* document intelligence, *agentic* monitoring, and *predictive* machine learning.",
  "I am the Founder & Product Developer of *SubmitKit* (submitkit.in), a live *Next.js + Supabase* storefront selling 11 ready-made project kits and 48–72 hour custom builds with *Razorpay* payments, *AWS S3* delivery, and an *LLM-powered* project planner (Gemini/OpenAI).",
  "Previously, I worked as a *Full-Stack AI Engineer Intern* at *Serein Cloud LLP*, building asynchronous parsing and chunking of PDF, TXT, and Markdown documents, dense-vector embeddings, *RAG* retrieval, and production *FastAPI* & *Node.js* endpoints.",
  "My core projects span *SubmitKit* (submitkit.in), *VLLM-RAG* (Qwen 2.5 7B, *Qdrant* hybrid RRF retrieval, *Redis* semantic caching, on-prem Docker), *Drone Security Monitoring Agent* (autonomous SQLite frame index, rule-based alerts, 42 tests passing), and *AeroFuel AI* (10,000-record flight ML pipeline achieving *0.96 R²* with *SHAP* explanations).",
  "I also serve as *Technical Project Lead & Peer Mentor* at Dr. D. Y. Patil College, led my team to Round 2 at *Smart India Hackathon 2026*, and presented the *Space Shield-AI* poster at Avinya. Available immediately for *AI Engineer*, *Machine Learning Engineer*, and *Gen AI Engineer* roles (Pune, Mumbai, or remote)."
];

export const RESUME_URL = "/resume";

export const TECH = [
  { name: "Python",       icon: SiPython },
  { name: "TypeScript",   icon: SiTypescript },
  { name: "JavaScript",   icon: SiJavascript },
  { name: "SQL",          icon: TbSql },
  { name: "FastAPI",      icon: SiFastapi },
  { name: "Next.js",      icon: SiNextdotjs },
  { name: "React",        icon: SiReact },
  { name: "Node.js",      icon: SiNodedotjs },
  { name: "Supabase",     icon: SiSupabase },
  { name: "Tailwind CSS", icon: SiTailwindcss },
  { name: "Pydantic",     icon: SiPydantic },
  { name: "Docker",       icon: SiDocker },
  { name: "Redis",        icon: SiRedis },
  { name: "SQLite",       icon: SiSqlite },
  { name: "PostgreSQL",   icon: SiPostgresql },
  { name: "MySQL",        icon: SiMysql },
  { name: "AWS S3",       icon: TbCloud },
  { name: "Streamlit",    icon: SiStreamlit },
  { name: "Flask",        icon: SiFlask },
  { name: "Git",          icon: SiGit },
  { name: "GitHub",       icon: SiGithub },
  { name: "Vercel",       icon: SiVercel },
  { name: "C",            icon: SiC },
  { name: "C++",          icon: SiCplusplus },
  { name: "Java",         icon: FaJava },
];

export const CREATIVE = [
  { name: "LLMs & GenAI",     icon: TbSparkles },
  { name: "RAG Pipelines",    icon: TbBrain },
  { name: "Agentic AI",       icon: TbRobot },
  { name: "vLLM",             icon: TbCpu },
  { name: "Qdrant",           icon: TbDatabase },
  { name: "Hybrid Search",    icon: TbSearch },
  { name: "Semantic Caching", icon: SiRedis },
  { name: "OpenAI API",       icon: SiOpenai },
  { name: "Prompt Eng.",      icon: TbTerminal2 },
  { name: "FAISS & Chroma",   icon: TbDatabase },
  { name: "scikit-learn",     icon: SiScikitlearn },
  { name: "CatBoost / XGB",   icon: TbBrain },
  { name: "LightGBM / SHAP",  icon: TbSparkles },
  { name: "pandas",           icon: SiPandas },
  { name: "NumPy",            icon: SiNumpy },
];

export const EXPERIENCE = [
  {
    role: "Founder & Product Developer — SubmitKit",
    period: "Jun 2026 – Present · Pune (submitkit.in)",
    detail: "Next.js + Supabase storefront, 11 ready-made project kits (₹299/499), 48–72h custom builds, Razorpay, AWS S3, LLM-powered project planner.",
  },
  {
    role: "Full-Stack AI Engineer Intern — Serein Cloud LLP",
    period: "Jun 2026 – Sep 2026 · Pune (Remote)",
    detail: "Built document intelligence pipelines: async PDF/TXT/MD parsing & chunking, dense-vector RAG retrieval, FastAPI & Node.js endpoints.",
  },
  {
    role: "Technical Project Lead & Peer Mentor — Dr. D. Y. Patil College",
    period: "Jan 2025 – Present · Pimpri, Pune",
    detail: "Leads college AI/ML technical projects and mentors peers on end-to-end engineering.",
  },
];

export const EDUCATION = {
  degree: "B.Sc. Artificial Intelligence and Machine Learning",
  college: "Dr. D. Y. Patil Arts, Commerce and Science College, Pimpri, Pune — Savitribai Phule Pune University",
  period: "2024 – 2027",
  cgpa: "8.87 / 10",
  subjects: ["Data Structures", "Statistics", "Deep Learning", "NLP", "Generative AI", "Big Data"],
};

export const CERTIFICATIONS = [
  { name: "Machine Learning A-Z", issuer: "Udemy", year: "Aug 2026" },
  { name: "Flask (30-hour course)", issuer: "Coursework", year: "Jan 2026" },
  { name: "Introduction to Generative AI", issuer: "Google Cloud Skills Boost", year: "Oct 2025" },
  { name: "AI for Beginners", issuer: "HP LIFE", year: "Sep 2025" },
  { name: "C Programming (100/100)", issuer: "Certification", year: "2022" },
];

export const ACHIEVEMENTS = [
  "Led team to Round 2, Smart India Hackathon 2026 (Internal Hackathon)",
  "Presented \"Space Shield-AI\" poster at Avinya Research Project Competition",
  "Languages: English, Hindi, Marathi",
];

export const SERVICES = [
  "AI Consulting",
  "LLM App Development",
  "RAG Chatbot Development",
  "AI Agent Development",
  "Machine Learning",
  "Computer Vision",
  "Data Science & Analysis",
  "AI Research",
];
