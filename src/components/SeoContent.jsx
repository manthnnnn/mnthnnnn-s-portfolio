/**
 * SeoContent — Hidden semantic HTML for search engines & AI crawlers.
 */
export default function SeoContent() {
  return (
    <div
      className="sr-only"
      aria-hidden="false"
      itemScope
      itemType="https://schema.org/Person"
    >
      <h1 itemProp="name">
        Manthan Arjun Kadam — AI & ML Engineer, GenAI Systems & Full-Stack AI Builder
      </h1>

      <p itemProp="description">
        Manthan Arjun Kadam is an AI & ML Engineer from Pune, India (B.Sc. Artificial Intelligence and Machine Learning, CGPA 8.87/10).
        He builds production AI systems end to end: RAG applications with vLLM inference, Qdrant hybrid retrieval, and Redis semantic caching;
        autonomous AI agents; predictive machine learning pipelines with CatBoost, XGBoost, LightGBM, and SHAP; and full-stack AI applications.
        Founder of SubmitKit (submitkit.in) and former Full-Stack AI Engineer Intern at Serein Cloud LLP. Available immediately.
      </p>

      <p itemProp="jobTitle">AI & ML Engineer · Founder of SubmitKit</p>

      <section aria-label="Experience">
        <h2>Experience</h2>
        <article>
          <h3>Founder & Product Developer — SubmitKit (Jun 2026 – Present, Pune)</h3>
          <p>
            Built SubmitKit (submitkit.in) end to end: Next.js + Supabase storefront selling 11 ready-made project kits (₹299/₹499)
            and custom builds in 48–72 hours with Razorpay payments, AWS S3 delivery, and an LLM-powered project planner (Gemini/OpenAI).
          </p>
        </article>
        <article>
          <h3>Full-Stack AI Engineer Intern — Serein Cloud LLP (Jun 2026 – Sep 2026, Pune)</h3>
          <p>
            Built document intelligence pipelines: asynchronous parsing and chunking of PDF, TXT, and Markdown documents;
            dense-vector embedding and RAG retrieval; FastAPI and Node.js endpoints.
          </p>
        </article>
        <article>
          <h3>Technical Project Lead & Peer Mentor — Dr. D. Y. Patil College, Pimpri (Jan 2025 – Present)</h3>
          <p>Leads AI/ML technical projects and mentors peers on project development.</p>
        </article>
      </section>

      <section aria-label="Featured Projects">
        <h2>Projects</h2>
        <ul>
          <li>SubmitKit — Live AI-powered Next.js + Supabase storefront (submitkit.in)</li>
          <li>VLLM-RAG — Enterprise Document Intelligence (vLLM, Qwen 2.5 7B, Qdrant hybrid RRF, Redis semantic caching, FastAPI, Docker)</li>
          <li>Drone Security Monitoring Agent — Autonomous Event Analysis (Python, SQLite frame index, rule-based alerts, 42 tests passing)</li>
          <li>AeroFuel AI — Aircraft Fuel Prediction (10,000-record dataset, CatBoost, XGBoost, LightGBM, Random Forest, R² 0.96, SHAP)</li>
        </ul>
      </section>

      <section aria-label="Technical Skills">
        <h2>Technical Skills</h2>
        <p itemProp="knowsAbout">
          Python, JavaScript, TypeScript, SQL, C, C++, Java, MySQL, LLMs, RAG, Prompt Engineering, Agentic AI,
          vLLM, Qdrant, Redis, OpenAI API, Hybrid Search, Semantic Caching, FAISS, ChromaDB,
          scikit-learn, CatBoost, XGBoost, LightGBM, pandas, NumPy, SHAP,
          FastAPI, React, Next.js, Node.js, Supabase, Tailwind CSS, Pydantic, REST APIs,
          Docker, Git, GitHub, SQLite, AWS S3, Streamlit
        </p>
      </section>

      <section aria-label="Services and Availability">
        <h2>Services & Roles</h2>
        <p>
          Open to AI Engineer, Machine Learning Engineer, and Gen AI Engineer roles (Pune / Mumbai on-site or hybrid, and remote).
          Services: AI Consulting, LLM App Development, RAG Chatbot Development, AI Agent Development, Data Analysis, AI Research, Machine Learning, Computer Vision, Data Science.
        </p>
      </section>

      <section aria-label="Contact">
        <h2>Contact Manthan Arjun Kadam</h2>
        <p>
          <span itemProp="email">manthankadam006@gmail.com</span> |
          <span>+91 87998 14256</span> |
          <span>https://www.linkedin.com/in/manthan-kadam06</span> |
          <span>https://github.com/manthnnnn</span> |
          <span>https://submitkit.in</span>
        </p>
      </section>
    </div>
  );
}
