import Link from "next/link";
import PageShell from "@/components/PageShell";
import PrintResumeButton from "@/components/PrintResumeButton";

export const metadata = {
  title: "Resume — Manthan Arjun Kadam",
  description:
    "Single-page ATS-friendly resume of Manthan Arjun Kadam — AI & ML Engineer, Founder of SubmitKit, and former Full-Stack AI Engineer Intern at Serein Cloud LLP.",
};

export default function ResumePage() {
  return (
    <PageShell>
      <style>{`
        @page { size: A4; margin: 0.32in 0.44in; }
        @media print {
          html, body, main {
            background: #ffffff !important;
            color: #111111 !important;
            height: auto !important;
            min-height: 0 !important;
          }
          .grain-overlay, .bottom-blur, nav, footer { display: none !important; }
          .resume-wrap {
            padding: 0 !important;
            min-height: 0 !important;
            background: #ffffff !important;
          }
          .resume-sheet {
            box-shadow: none !important;
            border: none !important;
            padding: 0 !important;
            margin: 0 !important;
            max-width: 100% !important;
            border-radius: 0 !important;
            font-size: 11px !important;
            line-height: 1.32 !important;
          }
          .resume-sheet h1 { font-size: 20px !important; }
          .resume-sheet section { margin-top: 8px !important; }
          .resume-sheet section h2 { font-size: 10px !important; margin-bottom: 4px !important; }
        }
      `}</style>

      <div className="resume-wrap min-h-screen bg-transparent px-4 md:px-10 pt-28 pb-20">
        {/* Top Action Bar */}
        <div className="max-w-[820px] mx-auto mb-6 flex flex-wrap items-center justify-between gap-4 print:hidden">
          <div>
            <p className="text-[10px] text-[#ff6b1a] tracking-[0.4em] uppercase font-bold">
              ATS-Friendly · Single Page
            </p>
            <p className="text-white/45 text-xs mt-1">
              Clean single-column layout ready for recruiter ATS parsers and 1-page PDF printing.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href="/Manthan_Arjun_Kadam_Resume.pdf"
              download="Manthan_Arjun_Kadam_Resume.pdf"
              className="px-5 py-2.5 bg-[#ff6b1a] text-black rounded-full text-[11px] font-bold uppercase tracking-widest hover:bg-white transition-colors"
            >
              Download Resume (PDF)
            </a>
            <PrintResumeButton />
            <Link
              href="/contact"
              className="px-5 py-2.5 border border-white/15 text-white/75 hover:text-white rounded-full text-[11px] font-bold uppercase tracking-widest transition-colors"
            >
              Contact
            </Link>
          </div>
        </div>

        {/* Single-Page ATS Sheet */}
        <article className="resume-sheet max-w-[820px] mx-auto bg-white text-[#111111] rounded-2xl p-8 md:p-11 shadow-2xl border border-white/15 text-[13px] leading-[1.42]">
          <header className="pb-3 border-b border-[#222222]">
            <h1 className="text-2xl font-extrabold tracking-tight text-black">
              MANTHAN ARJUN KADAM
            </h1>
            <p className="text-[12px] text-[#222222] mt-1">
              Pune, Maharashtra, India | +91 87998 14256 | manthankadam006@gmail.com |{" "}
              <a href="https://www.linkedin.com/in/manthan-kadam06" target="_blank" rel="noopener noreferrer" className="underline">
                linkedin.com/in/manthan-kadam06
              </a>{" "}
              |{" "}
              <a href="https://github.com/manthnnnn" target="_blank" rel="noopener noreferrer" className="underline">
                github.com/manthnnnn
              </a>
            </p>
          </header>

          <section className="mt-3">
            <h2 className="text-[11px] font-bold uppercase tracking-wider border-b border-[#333333] pb-0.5 mb-1.5 text-black">
              Summary
            </h2>
            <p className="text-[#1a1a1a]">
              AI &amp; Machine Learning Engineer building end-to-end AI systems across LLM-powered
              document intelligence, agentic monitoring and predictive machine learning. Founder of a live AI product
              with prior Full-Stack AI Engineering internship experience. Available immediately for AI, ML, and GenAI Engineer roles.
            </p>
          </section>

          <section className="mt-3">
            <h2 className="text-[11px] font-bold uppercase tracking-wider border-b border-[#333333] pb-0.5 mb-1.5 text-black">
              Technical Skills
            </h2>
            <div className="space-y-0.5 text-[12.5px] text-[#1a1a1a]">
              <p><strong>Programming Languages:</strong> Python, JavaScript / TypeScript, SQL (also C, C++, Java, MySQL)</p>
              <p><strong>GenAI / LLM Engineering:</strong> LLMs, RAG, prompt engineering, agentic AI, vLLM, Qdrant, Redis, OpenAI API, hybrid search, semantic caching, FAISS, ChromaDB</p>
              <p><strong>Machine Learning:</strong> scikit-learn, CatBoost, XGBoost, LightGBM, pandas, NumPy, SHAP</p>
              <p><strong>Backend / Development:</strong> FastAPI, React, Next.js, Node.js, Supabase, Tailwind CSS, Pydantic, REST APIs</p>
              <p><strong>Tools / Infrastructure:</strong> Docker, Git, GitHub, SQLite, AWS S3, Streamlit</p>
            </div>
          </section>

          <section className="mt-3">
            <h2 className="text-[11px] font-bold uppercase tracking-wider border-b border-[#333333] pb-0.5 mb-1.5 text-black">
              Experience
            </h2>
            <div className="space-y-2">
              <div>
                <div className="flex justify-between gap-2 font-bold text-black">
                  <span>SubmitKit — Founder &amp; Product Developer</span>
                  <span className="font-normal text-[#333333] shrink-0">Jun 2026 – Present</span>
                </div>
                <p className="text-[11.5px] text-[#444444]">submitkit.in</p>
                <ul className="list-disc pl-4 mt-0.5 text-[#1a1a1a]">
                  <li>Built and shipped SubmitKit end to end: a Next.js + Supabase storefront selling 11 ready-made project kits (Rs. 299/499) and custom builds in 48–72 hours, with Razorpay payments, AWS S3 file delivery, and an LLM-powered project planner (Gemini/OpenAI).</li>
                </ul>
              </div>

              <div>
                <div className="flex justify-between gap-2 font-bold text-black">
                  <span>Serein Cloud LLP — Full-Stack AI Engineer Intern</span>
                  <span className="font-normal text-[#333333] shrink-0">Jun 2026 – Sep 2026</span>
                </div>
                <p className="text-[11.5px] text-[#444444]">Pune | Work from Home</p>
                <ul className="list-disc pl-4 mt-0.5 text-[#1a1a1a]">
                  <li>Built document intelligence pipelines: asynchronous parsing and chunking of PDF, TXT, and Markdown documents; dense-vector embedding and RAG retrieval; FastAPI and Node.js endpoints.</li>
                </ul>
              </div>

              <div>
                <div className="flex justify-between gap-2 font-bold text-black">
                  <span>Technical Project Lead &amp; Peer Mentor — Dr. D. Y. Patil College, Pimpri</span>
                  <span className="font-normal text-[#333333] shrink-0">Jan 2025 – Present</span>
                </div>
                <ul className="list-disc pl-4 mt-0.5 text-[#1a1a1a]">
                  <li>Leads college AI/ML technical projects and mentors peers on end-to-end project development.</li>
                </ul>
              </div>
            </div>
          </section>

          <section className="mt-3">
            <h2 className="text-[11px] font-bold uppercase tracking-wider border-b border-[#333333] pb-0.5 mb-1.5 text-black">
              Projects
            </h2>
            <div className="space-y-2">
              <div>
                <div className="flex justify-between gap-2 font-bold text-black">
                  <span>VLLM-RAG — Enterprise Document Intelligence</span>
                  <span className="font-normal text-[#333333] shrink-0">Nov 2026</span>
                </div>
                <p className="text-[11.5px] text-[#444444]">Python, vLLM, RAG, FastAPI, Qdrant, Redis, Docker | github.com/manthnnnn/VLLM-RAG</p>
                <ul className="list-disc pl-4 mt-0.5 text-[#1a1a1a]">
                  <li>Enterprise document-intelligence system: ingestion, custom chunking, dense + sparse embeddings, Qdrant hybrid retrieval with RRF and role-based filters, Redis semantic caching, and vLLM inference (Qwen 2.5 7B) producing source-grounded answers with exact citations; async FastAPI services, on-prem Docker deployment.</li>
                </ul>
              </div>

              <div>
                <div className="flex justify-between gap-2 font-bold text-black">
                  <span>Drone Security Monitoring Agent — Autonomous Event Analysis</span>
                  <span className="font-normal text-[#333333] shrink-0">Nov 2026</span>
                </div>
                <p className="text-[11.5px] text-[#444444]">Python (standard library), SQLite, multi-step agent loop, live dashboard | flytbase-two.vercel.app</p>
                <ul className="list-disc pl-4 mt-0.5 text-[#1a1a1a]">
                  <li>Autonomous drone agent watching video feeds &amp; telemetry, logging objects/events, raising rule-based security alerts with cooldowns, and answering plain-English questions from a searchable frame index; 27 frames, 22 events, 3 alerts in a simulated day, 42 automated tests passing.</li>
                </ul>
              </div>

              <div>
                <div className="flex justify-between gap-2 font-bold text-black">
                  <span>AeroFuel AI — Aircraft Fuel Prediction</span>
                  <span className="font-normal text-[#333333] shrink-0">Aug 2026</span>
                </div>
                <p className="text-[11.5px] text-[#444444]">Python, CatBoost, XGBoost, LightGBM, Random Forest, scikit-learn, pandas, SHAP | aerofuelai1.vercel.app</p>
                <ul className="list-disc pl-4 mt-0.5 text-[#1a1a1a]">
                  <li>ML system predicting aircraft fuel consumption from a 10,000-record flight dataset; five models trained and evaluated with an 80/20 split; best R-squared 0.96 (GradientBoosting), with SHAP explanations.</li>
                </ul>
              </div>
            </div>
          </section>

          <section className="mt-3">
            <h2 className="text-[11px] font-bold uppercase tracking-wider border-b border-[#333333] pb-0.5 mb-1.5 text-black">
              Education
            </h2>
            <div className="flex justify-between gap-2 font-bold text-black">
              <span>B.Sc. Artificial Intelligence and Machine Learning</span>
              <span className="font-normal text-[#333333] shrink-0">2024 – 2027</span>
            </div>
            <p className="text-[12px] text-[#333333]">Dr. D. Y. Patil Arts, Commerce and Science College, Pimpri, Pune — Savitribai Phule Pune University</p>
            <p className="text-[#1a1a1a] mt-0.5">CGPA: 8.87 / 10. Core Subjects: Data Structures, Statistics, Deep Learning, NLP, Generative AI, Big Data.</p>
          </section>

          <section className="mt-3">
            <h2 className="text-[11px] font-bold uppercase tracking-wider border-b border-[#333333] pb-0.5 mb-1.5 text-black">
              Achievements and Certifications
            </h2>
            <p className="text-[#1a1a1a]">
              Led team to Round 2, Smart India Hackathon 2026 (internal). Space Shield-AI poster, Avinya Research Project Competition.
              C Programming, 100/100 (2022); Flask 30-hour course (Jan 2026); Udemy Machine Learning A-Z (Aug 2026);
              Google Cloud Introduction to Generative AI (Oct 2025); HP LIFE AI for Beginners (Sep 2025). Languages: English, Hindi, Marathi.
            </p>
          </section>
        </article>
      </div>
    </PageShell>
  );
}
