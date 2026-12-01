// ─────────────────────────────────────────────
//  WORK & PROJECTS — Manthan Arjun Kadam (VLLM-RAG first)
// ─────────────────────────────────────────────

export const SECTION = {
  label: "Selected Work",
  heading: "Projects.",
};

export const FALLBACK_PROJECTS = [
  {
    id: "vllm-rag",
    num: "01",
    category: "GenAI",
    title: "VLLM-RAG",
    client: "Enterprise Document Intelligence",
    year: "Nov 2026",
    image_url: "/projects/vllm-rag.webp",
    shortDescription:
      "Private AI document chatbot using Qwen 2.5 7B on vLLM, Qdrant hybrid retrieval with RRF, Redis semantic caching, and exact source citations.",
    description:
      "Private enterprise document-intelligence pipeline engineered for exact, source-grounded answers. Combines ingestion, custom document chunking, dense + sparse embeddings, Qdrant hybrid retrieval with Reciprocal Rank Fusion (RRF) and role-based filters, Redis semantic caching, and vLLM inference (Qwen 2.5 7B) behind async FastAPI services for on-prem Docker deployment.",
    tech: "Python · vLLM · Qwen 2.5 7B · Qdrant · Redis · FastAPI · Docker",
    services: "RAG Pipeline, Hybrid Search (RRF), Redis Semantic Caching, vLLM Inference, Docker",
    link: "https://github.com/manthnnnn/VLLM-RAG",
    github: "https://github.com/manthnnnn/VLLM-RAG",
    review:
      "Source-grounded citations with role-based access filtering, hybrid dense+sparse retrieval, and Redis semantic caching.",
    gallery: [],
    highlights: [
      { label: "LLM Runtime", value: "Qwen 2.5 7B", sub: "Local vLLM Inference" },
      { label: "Retrieval", value: "Hybrid RRF", sub: "Dense + Sparse Vectors" },
      { label: "Access Control", value: "RBAC Filtered", sub: "Qdrant Payload Filters" },
      { label: "Deployment", value: "On-Prem", sub: "Async FastAPI + Docker" },
    ],
    architectureSummary: {
      problem:
        "Teams handling proprietary knowledge cannot send confidential documents to third-party LLM APIs, and pure dense vector search often misses exact policy IDs or technical tokens.",
      approach:
        "Built a dual-vector ingestion and query pipeline uniting dense semantic embeddings with sparse keyword matching fused via Reciprocal Rank Fusion (RRF), gated by role filters and Redis semantic caching.",
      impact:
        "Produces source-cited answers entirely on-premise inside Docker containers powered by vLLM and async FastAPI.",
    },
    flowchart: [
      {
        step: "01",
        title: "Document Ingestion & Chunking",
        layer: "Ingestion Pipeline",
        input: "Enterprise Docs",
        output: "Metadata Chunks",
        detail:
          "Documents are parsed and split using custom chunking boundaries that keep section headings and role permissions attached to every fragment.",
      },
      {
        step: "02",
        title: "Dense + Sparse Embedding",
        layer: "Vectorizer",
        input: "Metadata Chunks",
        output: "Hybrid Vectors",
        detail:
          "Encodes each chunk into both dense semantic representations and sparse lexical representations so conceptual and exact keyword lookups work together.",
      },
      {
        step: "03",
        title: "Redis Semantic Cache Lookup",
        layer: "Cache Layer",
        input: "User Query",
        output: "Cache Hit / Miss",
        detail:
          "Before running full retrieval or GPU inference, Redis checks semantic similarity against prior verified queries to return repeat answers immediately.",
      },
      {
        step: "04",
        title: "Qdrant Hybrid Search & RRF",
        layer: "Vector Store",
        input: "Query + User Role",
        output: "Ranked Passages",
        detail:
          "Applies role-based payload filtering inside Qdrant, runs parallel dense and sparse searches, and merges rankings through Reciprocal Rank Fusion.",
      },
      {
        step: "05",
        title: "vLLM Local Inference",
        layer: "Qwen 2.5 7B",
        input: "Grounded Context",
        output: "Generated Answer",
        detail:
          "Serves Qwen 2.5 7B locally via vLLM behind async FastAPI endpoints, instructing the model to synthesize strictly from retrieved chunks.",
      },
      {
        step: "06",
        title: "Citation Output & Cache Write",
        layer: "FastAPI Response",
        input: "Answer + Chunks",
        output: "Cited Response",
        detail:
          "Attaches exact source citations back to the originating documents and stores the grounded query-answer pair in Redis for future cache hits.",
      },
    ],
    diagram: {
      subtitle: "Private on-premise data flow inside Docker Compose",
      lanes: [
        {
          name: "01 · Client & Gateway",
          nodes: [
            { title: "User Prompt", tech: "Role Token", role: "Submitted with user permission claims" },
            { title: "Async FastAPI", tech: "REST / Stream", role: "Orchestrates cache, retrieval, and inference" },
          ],
        },
        {
          name: "02 · Cache & Indexing",
          nodes: [
            { title: "Redis Cache", tech: "Semantic Store", role: "Fast-path response on repeated queries" },
            { title: "Custom Chunker", tech: "Dense + Sparse", role: "Splits & embeds private corpus documents" },
          ],
        },
        {
          name: "03 · Retrieval Engine",
          nodes: [
            { title: "Qdrant DB", tech: "RBAC Filters", role: "Enforces role-level document access" },
            { title: "RRF Merger", tech: "Hybrid Fusion", role: "Combines semantic + lexical rankings" },
          ],
        },
        {
          name: "04 · Grounded LLM",
          nodes: [
            { title: "vLLM Server", tech: "Qwen 2.5 7B", role: "High-throughput private generation" },
            { title: "Source Citator", tech: "Audit Trail", role: "Verifies exact document provenance" },
          ],
        },
      ],
    },
    chart: {
      kind: "path-comparison",
      title: "Execution Path & Retrieval Signal Architecture",
      subtitle:
        "Stage breakdown comparing the Redis fast cache hit path against the full 6-stage Qdrant + vLLM retrieval pipeline.",
      metrics: [
        { label: "Fast Path (Redis Cache Hit)", value: 3, max: 6, unit: "stages", note: "Prompt -> FastAPI -> Redis Cache -> Cited Answer" },
        { label: "Full RAG Path (Cold Query)", value: 6, max: 6, unit: "stages", note: "Ingest -> Embed -> Cache Check -> Qdrant RRF -> vLLM -> Cite" },
        { label: "Retrieval Signals Fused (RRF)", value: 2, max: 6, unit: "streams", note: "Dense semantic vectors + Sparse lexical keywords" },
        { label: "External API Exposure", value: 0, max: 6, unit: "calls", note: "100% private on-premise Docker deployment" },
      ],
      breakdown: [
        { label: "Vector Retrieval", value: "Dense + Sparse (RRF)" },
        { label: "Access Enforcement", value: "Qdrant Role Filters" },
        { label: "Model Weights", value: "Qwen 2.5 7B on vLLM" },
        { label: "API Layer", value: "Async FastAPI + Docker" },
      ],
    },
  },
  {
    id: "drone-security-agent",
    num: "02",
    category: "ML & Agents",
    title: "Drone Security Monitoring Agent",
    client: "Autonomous Event Analysis",
    year: "Nov 2026",
    image_url: "/projects/drone-security.webp",
    shortDescription:
      "Autonomous drone agent watching video feeds & telemetry, logging objects/events with cooldown alerts and plain-English frame search.",
    description:
      "Autonomous drone security monitoring agent that watches a property's video feed and telemetry, logs every object and event, raises rule-based security alerts with cooldowns, and answers plain-English questions from a searchable SQLite frame index. Validated with 27 frames, 22 events, and 3 alerts in a simulated day, with 42 automated tests passing.",
    tech: "Python (standard library) · SQLite · Multi-Step Agent Loop · Live Dashboard",
    services: "Autonomous Agent Loop, Telemetry Monitoring, Searchable Frame Index, 42 Tests Passing",
    link: "https://flytbase-two.vercel.app",
    github: "https://github.com/manthnnnn/Drone-security-system",
    review:
      "27 frames · 22 events · 3 rule-based alerts in a simulated day · 42 automated tests passing.",
    gallery: [],
    highlights: [
      { label: "Frames Indexed", value: "27", sub: "Simulated Day Run" },
      { label: "Events Logged", value: "22", sub: "Objects & Activity" },
      { label: "Rule Alerts", value: "3", sub: "Cooldown Protected" },
      { label: "Verification", value: "42 Tests", sub: "All Automated Checks Pass" },
    ],
    architectureSummary: {
      problem:
        "Continuous drone patrols generate raw frames and telemetry that overwhelm human operators unless objects, zone violations, and historical queries are structured automatically.",
      approach:
        "Built a zero-bloat Python standard-library multi-step agent loop that correlates telemetry with video frames, indexes detections in SQLite, applies alert cooldowns, and exposes plain-English search on a live dashboard.",
      impact:
        "Validated end-to-end across a simulated patrol day (27 frames -> 22 structured events -> 3 cooldown-gated alerts) backed by 42 passing tests.",
    },
    flowchart: [
      {
        step: "01",
        title: "Ingest Frame & Telemetry",
        layer: "Patrol Stream",
        input: "Video + GPS/Alt",
        output: "Synchronized Snapshot",
        detail:
          "Reads synchronized drone video frames alongside real-time altitude, battery, heading, and zone coordinates.",
      },
      {
        step: "02",
        title: "Multi-Step Agent Reasoning",
        layer: "Agent Loop",
        input: "Frame + Context",
        output: "Detected Objects",
        detail:
          "Python agent loop evaluates scene contents, identifies entities/vehicles/people, and compares changes against prior frames.",
      },
      {
        step: "03",
        title: "SQLite Frame & Event Index",
        layer: "Persistence",
        input: "Structured Event",
        output: "Indexed Row",
        detail:
          "Writes structured timestamps, detected object labels, telemetry state, and scene summaries into an indexed SQLite database.",
      },
      {
        step: "04",
        title: "Cooldown Alert Evaluator",
        layer: "Rule Engine",
        input: "New Event",
        output: "Alert / Suppress",
        detail:
          "Evaluates security rules (after-hours presence, perimeter zones) and enforces cooldown windows to eliminate duplicate alert spam.",
      },
      {
        step: "05",
        title: "Plain-English Frame Q&A",
        layer: "Search & Dashboard",
        input: "Natural Query",
        output: "Matched Frames",
        detail:
          "Operators ask plain-English questions against the SQLite frame index and inspect live telemetry, event timelines, and triggered alerts.",
      },
    ],
    diagram: {
      subtitle: "Zero-dependency Python stdlib + SQLite autonomous monitoring loop",
      lanes: [
        {
          name: "01 · Telemetry & Feed",
          nodes: [
            { title: "Video Stream", tech: "27 Sim Frames", role: "Patrol imagery captured over property zones" },
            { title: "Drone Telemetry", tech: "Coords + State", role: "Position, altitude, and timestamp sync" },
          ],
        },
        {
          name: "02 · Agent Core",
          nodes: [
            { title: "Multi-Step Loop", tech: "Python stdlib", role: "Stateful scene analysis per patrol tick" },
            { title: "Cooldown Rules", tech: "3 Alerts Fired", role: "Rule triggers with anti-spam cooldowns" },
          ],
        },
        {
          name: "03 · Frame Memory",
          nodes: [
            { title: "SQLite Index", tech: "22 Events", role: "Structured frame, object & alert storage" },
            { title: "QA Retriever", tech: "Plain-English", role: "Translates questions to indexed lookups" },
          ],
        },
        {
          name: "04 · Operator UI",
          nodes: [
            { title: "Live Dashboard", tech: "Vercel Demo", role: "Timeline, alert feed & conversational query" },
            { title: "Test Suite", tech: "42 Tests Pass", role: "Automated checks for agent, DB & cooldowns" },
          ],
        },
      ],
    },
    chart: {
      kind: "telemetry-bars",
      title: "Simulated Patrol Validation & Test Telemetry",
      subtitle:
        "Actual measured output counts from a simulated patrol day plus automated test verification.",
      metrics: [
        { label: "Automated Tests Passing", value: 42, max: 45, unit: "tests", note: "Full behavioral, cooldown, and query coverage" },
        { label: "Patrol Frames Analyzed", value: 27, max: 45, unit: "frames", note: "Synchronized imagery + telemetry ticks" },
        { label: "Events Indexed in SQLite", value: 22, max: 45, unit: "events", note: "Objects & movements logged cleanly" },
        { label: "Security Alerts Raised", value: 3, max: 45, unit: "alerts", note: "Filtered cleanly via alert cooldowns" },
      ],
      breakdown: [
        { label: "Runtime Stack", value: "Python (Standard Library)" },
        { label: "Index Storage", value: "SQLite Frame Index" },
        { label: "Noise Reduction", value: "Rule Cooldowns (22 events -> 3 alerts)" },
        { label: "Validation Status", value: "42 / 42 Tests Passing" },
      ],
    },
  },
  {
    id: "aerofuel-ai",
    num: "03",
    category: "ML & Agents",
    title: "AeroFuel AI",
    client: "Aircraft Fuel Prediction",
    year: "Aug 2026",
    image_url: "/projects/aerofuel-ai.webp",
    shortDescription:
      "ML system predicting aircraft fuel consumption across 10,000 flights using 5 ensemble models—achieving 0.96 R² with SHAP explanations.",
    description:
      "Predictive machine learning system estimating aircraft fuel consumption from a 10,000-record flight dataset. Five models—CatBoost, Random Forest, XGBoost, LightGBM, and GradientBoosting—were trained and evaluated with an 80/20 split, achieving a best R-squared of 0.96 (GradientBoosting) with SHAP explanations.",
    tech: "Python · CatBoost · XGBoost · LightGBM · Random Forest · scikit-learn · pandas · SHAP",
    services: "Predictive ML, 5-Model Benchmarking (R² 0.96), SHAP Explainability, Deployment",
    link: "https://aerofuelai1.vercel.app",
    github: "https://github.com/manthnnnn/Aerofuel-AI-",
    review:
      "10,000-record flight dataset · 5 ensemble models benchmarked · 0.96 R-squared with SHAP explanations.",
    gallery: [],
    highlights: [
      { label: "Best Accuracy", value: "0.96 R²", sub: "GradientBoosting" },
      { label: "Flight Dataset", value: "10,000", sub: "80% Train / 20% Test" },
      { label: "Models Benchmarked", value: "5", sub: "Ensemble Algorithms" },
      { label: "Explainability", value: "SHAP", sub: "Per-Feature Attribution" },
    ],
    architectureSummary: {
      problem:
        "Estimating flight fuel burn requires capturing non-linear interactions across aircraft parameters, route profiles, and operational conditions while staying explainable to aviation analysts.",
      approach:
        "Prepared a 10,000-flight dataset with pandas and scikit-learn using a clean 80/20 train-test split, benchmarked five gradient-boosting and tree ensemble algorithms side by side, and attached SHAP interpretability.",
      impact:
        "GradientBoosting achieved a top R-squared of 0.96 with transparent feature-level fuel drivers exposed in a live web predictor.",
    },
    flowchart: [
      {
        step: "01",
        title: "Flight Dataset Ingestion",
        layer: "10,000 Records",
        input: "Raw Flight CSV",
        output: "Cleaned Frame",
        detail:
          "Loads and cleans 10,000 flight records in pandas, handling units, categorical flight attributes, and numerical bounds.",
      },
      {
        step: "02",
        title: "80 / 20 Train-Test Split",
        layer: "Validation",
        input: "10,000 Flights",
        output: "8,000 Train · 2,000 Test",
        detail:
          "Splits data strictly before fitting scalers/encoders so all 5 candidate models are evaluated on the exact same 2,000 unseen test flights.",
      },
      {
        step: "03",
        title: "5-Model Ensemble Arena",
        layer: "Training",
        input: "8,000 Train Rows",
        output: "5 Trained Ensembles",
        detail:
          "Trains CatBoost, XGBoost, LightGBM, Random Forest, and scikit-learn GradientBoosting under consistent cross-comparable metrics.",
      },
      {
        step: "04",
        title: "R² Champion Selection",
        layer: "GradientBoosting",
        input: "2,000 Test Rows",
        output: "0.96 R² Score",
        detail:
          "Benchmarks test performance across all five models and promotes GradientBoosting as the top performer at 0.96 R-squared.",
      },
      {
        step: "05",
        title: "SHAP Feature Explanations",
        layer: "Explainable AI",
        input: "Predicted Fuel",
        output: "Attribution Plot",
        detail:
          "Computes SHAP values to explain how distance, payload, aircraft configuration, and operating variables push each flight prediction up or down.",
      },
    ],
    diagram: {
      subtitle: "End-to-end 10,000-flight training, 5-model evaluation, and SHAP inference pipeline",
      lanes: [
        {
          name: "01 · Flight Data",
          nodes: [
            { title: "10,000 Records", tech: "pandas + NumPy", role: "Feature engineering & data hygiene" },
            { title: "80 / 20 Split", tech: "8k Train / 2k Test", role: "Leak-free holdout evaluation set" },
          ],
        },
        {
          name: "02 · Ensemble Bench",
          nodes: [
            { title: "GradientBoosting", tech: "0.96 R² Winner", role: "Highest variance explained on holdout" },
            { title: "4 Challengers", tech: "Cat / XG / LGBM / RF", role: "Parallel benchmarked tree ensembles" },
          ],
        },
        {
          name: "03 · Explainability",
          nodes: [
            { title: "SHAP Engine", tech: "Feature Impact", role: "Quantifies drivers behind fuel burn" },
            { title: "Model Artifact", tech: "Serialized Pipe", role: "Consistent inference preprocessing" },
          ],
        },
        {
          name: "04 · Deployed App",
          nodes: [
            { title: "AeroFuel Web UI", tech: "Vercel Deployment", role: "Interactive fuel estimator for flights" },
            { title: "Live Estimates", tech: "Fuel + SHAP View", role: "Instant burn output + explanation" },
          ],
        },
      ],
    },
    chart: {
      kind: "ml-benchmark",
      title: "Dataset Split, Winner R² & 5-Model Benchmark",
      subtitle:
        "Verified 80/20 split across 10,000 flight records, 0.96 best R² score, and the 5 ensemble families evaluated.",
      split: { total: 10000, train: 8000, test: 2000 },
      r2Best: 0.96,
      models: [
        { name: "GradientBoosting", badge: "Best Model", scoreLabel: "0.96 R²", highlight: true },
        { name: "CatBoost", badge: "Benchmarked", scoreLabel: "80/20 Holdout", highlight: false },
        { name: "XGBoost", badge: "Benchmarked", scoreLabel: "80/20 Holdout", highlight: false },
        { name: "LightGBM", badge: "Benchmarked", scoreLabel: "80/20 Holdout", highlight: false },
        { name: "Random Forest", badge: "Benchmarked", scoreLabel: "80/20 Holdout", highlight: false },
      ],
      breakdown: [
        { label: "Training Split (80%)", value: "8,000 Flights" },
        { label: "Holdout Split (20%)", value: "2,000 Flights" },
        { label: "Winning R-Squared", value: "0.96 (GradientBoosting)" },
        { label: "Explainability Layer", value: "SHAP Value Attributions" },
      ],
    },
  },
  {
    id: "submitkit",
    num: "04",
    category: "Full-Stack",
    title: "SubmitKit",
    client: "Live Product · submitkit.in",
    year: "Jun 2026 – Present",
    image_url: "/projects/submitkit.webp",
    shortDescription:
      "Next.js + Supabase storefront selling 11 project kits and 48–72h custom builds with Razorpay, AWS S3 delivery, and an LLM project planner.",
    description:
      "Built and shipped SubmitKit end to end: a Next.js + Supabase storefront selling 11 ready-made project kits (₹299/₹499) and custom builds in 48–72 hours, featuring Razorpay payments, AWS S3 file delivery, and an LLM-powered project planner (Gemini/OpenAI); live at submitkit.in.",
    tech: "Next.js · Supabase · Razorpay · AWS S3 · Gemini · OpenAI · Tailwind CSS",
    services: "Founder & Product Developer, Next.js, Supabase, Razorpay, AWS S3, LLM Planner",
    link: "https://submitkit.in",
    github: "https://github.com/manthnnnn",
    review:
      "11 ready-made project kits · 48–72 hour custom builds · Razorpay + AWS S3 + LLM-powered project planner.",
    gallery: [],
    highlights: [
      { label: "Ready-Made Catalog", value: "11 Kits", sub: "Instant Download" },
      { label: "Kit Tiers", value: "₹299 / ₹499", sub: "Razorpay Checkout" },
      { label: "Custom Delivery", value: "48–72h", sub: "Tailored Build SLA" },
      { label: "AI Planner", value: "Gemini + OpenAI", sub: "Interactive Scoping" },
    ],
    architectureSummary: {
      problem:
        "Builders and engineering teams waste days setting up repetitive boilerplate, cloud delivery, and architecture planning before shipping demos or production launches.",
      approach:
        "Engineered a complete full-stack commerce platform using Next.js and Supabase, integrating Razorpay payment verification, signed AWS S3 bundle delivery, and an LLM project planner powered by Gemini/OpenAI.",
      impact:
        "Ships 11 structured project kits for instant download alongside scoped 48–72 hour custom builds live in production at submitkit.in.",
    },
    flowchart: [
      {
        step: "01",
        title: "Browse Kits or Launch AI Planner",
        layer: "Next.js Storefront",
        input: "User Requirements",
        output: "Kit Match / Scope",
        detail:
          "Visitors explore 11 ready-made project kits or open the LLM-powered planner (Gemini / OpenAI) to scope a tailored build.",
      },
      {
        step: "02",
        title: "Structured Pricing & Cart",
        layer: "₹299 / ₹499 Tiers",
        input: "Selected Product",
        output: "Order Record",
        detail:
          "Locks transparent pricing tiers (₹299 / ₹499 for kits, or custom build specification) and creates a pending order in Supabase.",
      },
      {
        step: "03",
        title: "Razorpay Checkout & Verify",
        layer: "Payments",
        input: "Payment Token",
        output: "Verified Order",
        detail:
          "Processes INR payments via Razorpay and validates payment signatures on the backend before unlocking fulfillment.",
      },
      {
        step: "04",
        title: "Signed AWS S3 Delivery",
        layer: "Cloud Storage",
        input: "Paid Order ID",
        output: "Secure Download",
        detail:
          "Ready-made kits unlock protected AWS S3 bundle URLs immediately, storing entitlement access in Supabase.",
      },
      {
        step: "05",
        title: "48–72h Custom Build Fulfillment",
        layer: "Custom Track",
        input: "LLM Blueprint",
        output: "Delivered Build",
        detail:
          "Custom requests move directly into build execution using the AI-generated blueprint with a 48–72 hour delivery turnaround.",
      },
    ],
    diagram: {
      subtitle: "Production Next.js + Supabase commerce, AI scoping & AWS S3 delivery architecture",
      lanes: [
        {
          name: "01 · Storefront & AI",
          nodes: [
            { title: "Next.js App", tech: "submitkit.in", role: "Storefront, catalog UI & order tracking" },
            { title: "LLM Planner", tech: "Gemini / OpenAI", role: "Turns ideas into structured project specs" },
          ],
        },
        {
          name: "02 · Auth & State",
          nodes: [
            { title: "Supabase DB", tech: "Postgres + Auth", role: "Manages 11 kits, users & build requests" },
            { title: "Order Engine", tech: "₹299 / ₹499", role: "Tracks instant & custom build state" },
          ],
        },
        {
          name: "03 · Payment Gate",
          nodes: [
            { title: "Razorpay", tech: "INR Checkout", role: "Seamless UPI, card & netbanking checkout" },
            { title: "Signature Hook", tech: "Server Verify", role: "Authorizes download only after payment" },
          ],
        },
        {
          name: "04 · Fulfillment",
          nodes: [
            { title: "AWS S3 Buckets", tech: "Instant Kits", role: "Hosts & serves verified downloadable bundles" },
            { title: "Custom Pipeline", tech: "48–72h SLA", role: "Scoped custom delivery workflow" },
          ],
        },
      ],
    },
    chart: {
      kind: "commerce-metrics",
      title: "Product Tracks, Pricing & Fulfillment SLA",
      subtitle:
        "Verified production product catalog counts, kit pricing tiers, and turnaround window at submitkit.in.",
      metrics: [
        { label: "Ready-Made Project Kits", value: 11, max: 12, unit: "kits", note: "Pre-packaged & ready for instant S3 delivery" },
        { label: "Standard Kit Tier", value: 299, max: 550, unit: "INR", note: "Entry ready-made project bundle price" },
        { label: "Pro Kit Tier", value: 499, max: 550, unit: "INR", note: "Extended project kit price" },
        { label: "Custom Build Window", value: 72, max: 72, unit: "hours max", note: "Delivered within 48–72 hours end to end" },
      ],
      breakdown: [
        { label: "Instant Catalog", value: "11 Ready-Made Kits" },
        { label: "Payment Gateway", value: "Razorpay Verified Checkout" },
        { label: "Asset Delivery", value: "AWS S3 Signed Downloads" },
        { label: "AI Scoping", value: "Gemini & OpenAI Planner" },
      ],
    },
  },
];
