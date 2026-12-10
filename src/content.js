export const links = {
  github: "https://github.com/Kushal-Pathak",
  repositories: "https://github.com/Kushal-Pathak?tab=repositories",
  linkedin: "https://www.linkedin.com/in/kushal-pathak/",
  x: "https://x.com/KushalPathak7",
  email: "mailto:kushalpathak80@gmail.com",
  resume: "/resume.pdf",
};

export const navItems = [
  { id: "experience", label: "Experience" },
  { id: "work", label: "Work" },
  { id: "stack", label: "Stack" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
];

export const technologies = [
  { name: "Python", icon: "python" },
  { name: "React", icon: "react" },
  { name: "Next.js", icon: "nextjs" },
  { name: "TypeScript", icon: "typescript" },
  { name: "Node.js", icon: "nodejs" },
  { name: "MongoDB", icon: "mongodb" },
  { name: "SQL", icon: "sql" },
];

export const experience = [
  {
    organization: "Margintop Solutions Pvt. Ltd.",
    role: "Software Engineer",
    period: "Mar 2023 – Present",
    description:
      "Focus: Python, Full Stack, System Engineering, AI/ML & Data Science",
    highlights: [
      "Build and maintain full-stack web apps with Python, React, TypeScript, and Node.js.",
      "Write backend APIs in Python and Node.js, and design databases with PostgreSQL, MySQL, and MongoDB.",
      "Clean and analyze data with Python (Pandas, NumPy) to support product and business decisions.",
      "Train and test machine learning and computer vision models, and add them to real products.",
      "Set up and maintain servers, Docker containers, and cloud services so apps stay fast and stable.",
      "Fix bugs, test APIs, support deployments, and help junior developers through code reviews.",
    ],
  },
];

export const projects = [
  {
    title: "KnowledgeHub AI – Company Document Q&A (RAG)",
    href: "https://github.com/Kushal-Pathak/knowledgehub-ai",
    tags: [
      "Python",
      "FastAPI",
      "PostgreSQL",
      "pgvector",
      "Sentence Transformers",
      "Ollama",
      "React",
      "Docker",
    ],
    highlights: [
      "Built a full-stack app where users upload company PDFs and ask questions in plain language, getting answers from a local LLM with document and page citations.",
      "Built a background pipeline for PDF reading, chunking, and embeddings, with keyword, semantic, and hybrid search (Reciprocal Rank Fusion).",
      "Added follow-up question handling, citation checks, and safe \"not found\" answers so the app does not make up facts.",
      "Reached 100% Recall@5, 1.0 MRR@5, and 12 ms P95 search time on a 20-question benchmark over 6 test documents.",
    ],
  },
  {
    title: "Ask Your Database – AI Text-to-SQL Platform",
    href: "https://github.com/Kushal-Pathak/ask-your-database",
    tags: [
      "Python",
      "FastAPI",
      "PostgreSQL",
      "Claude API",
      "SQLGlot",
      "React",
      "TypeScript",
      "Docker",
    ],
    highlights: [
      "Built an AI agent that turns plain-language questions into SQL, runs them, and shows results with charts and short business insights.",
      "Added schema discovery, step-by-step query planning, and automatic retry when a query fails.",
      "Kept the database safe with SQL checks (SQLGlot), read-only access, query timeouts, and blocked write operations.",
      "Reached 100% query success and 86% exact result accuracy on a 50-question test set.",
    ],
  },
  {
    title: "AgentOps AI – AI Agent Platform for CRM Tasks",
    href: "https://github.com/Kushal-Pathak/agentops-ai",
    tags: [
      "Python",
      "FastAPI",
      "Pydantic",
      "Ollama",
      "SQLite",
      "React",
      "TypeScript",
      "Playwright",
    ],
    highlights: [
      "Built an AI agent system from scratch that picks and runs tools to complete CRM tasks, with step limits and saved agent state.",
      "Added human approval for risky actions, safe retries, and tool-level rules to stop unwanted data changes.",
      "Built a dashboard to view agent steps, approvals, token use, and response times.",
      "Reached 100% tool success (16/16), 75% task success, and zero unwanted writes across 12 test scenarios, backed by 46 backend tests.",
    ],
  },
  {
    title: "ModelForge AI – LLM Fine-Tuning Platform",
    href: "https://github.com/Kushal-Pathak/modelforge-ai",
    tags: [
      "Python",
      "FastAPI",
      "MLX",
      "MLX-LM",
      "Hugging Face",
      "QLoRA",
      "Scikit-learn",
      "React",
    ],
    highlights: [
      "Fine-tuned a Qwen2.5-0.5B model with QLoRA on Apple Silicon using a 504-sample dataset with separate train, validation, and test sets.",
      "Improved exact-match accuracy from 26.4% to 80.6% and macro-F1 from 0.397 to 0.832 on 72 unseen test samples.",
      "Trained only 0.297% of the model's parameters, producing a small 5.6 MB adapter.",
      "Built a dashboard to track training runs, compare results, and test the model locally.",
    ],
  },
  {
    title: "Nepal ANPR – Number Plate Recognition",
    href: "https://github.com/Kushal-Pathak/nepal-anpr-poc",
    tags: [
      "Python",
      "PyTorch",
      "YOLO",
      "OpenCV",
      "EasyOCR",
      "Hugging Face",
      "Streamlit",
    ],
    highlights: [
      "Built a computer vision tool that finds Nepali vehicle number plates, reads the text, and matches front and rear plates.",
      "Combined YOLO detection, image cleanup, and OCR, with support for Nepali (Devanagari) letters and digits.",
      "Found plates in all 8 images (4 vehicle pairs) and built a Streamlit app to try the model.",
    ],
  },
  {
    title: "Sales & Field Ops OS – CRM and Workflow Platform",
    href: "https://github.com/Kushal-Pathak/sales-and-fields-ops-os-front",
    repos: [
      {
        label: "Frontend",
        href: "https://github.com/Kushal-Pathak/sales-and-fields-ops-os-front",
      },
      {
        label: "Backend",
        href: "https://github.com/Kushal-Pathak/sales-and-fields-ops-os-back",
      },
    ],
    tags: [
      "React",
      "TypeScript",
      "Hono",
      "Cloudflare Workers",
      "Supabase",
      "PostgreSQL",
      "TanStack Query",
      "Tailwind CSS",
    ],
    highlights: [
      "Built a full-stack CRM to manage leads, sales pipelines, tasks, quotations, and appointments.",
      "Built a serverless REST API on Cloudflare Workers with Hono, organized by feature with type-safe database access.",
      "Added login with Supabase, role-based access, and per-company data security with PostgreSQL Row-Level Security.",
      "Wrote 183 backend tests (unit, database, and integration) running on GitHub Actions CI.",
    ],
  },
];

export const toolkit = [
  {
    title: "Languages",
    items: "Python, TypeScript, JavaScript, SQL, C/C++, R",
  },
  {
    title: "AI & LLMs",
    items:
      "RAG, AI Agents, Text-to-SQL, Prompt Engineering, Fine-Tuning (QLoRA, PEFT), Claude API, Ollama, Hugging Face, MLX",
  },
  {
    title: "Machine Learning & Data",
    items:
      "PyTorch, Scikit-learn, Sentence Transformers, YOLO, OpenCV, EasyOCR, Pandas, NumPy, Streamlit",
  },
  {
    title: "Backend",
    items: "FastAPI, Pydantic, Node.js, Express.js, Hono, REST APIs",
  },
  {
    title: "Frontend",
    items: "React, Next.js, TypeScript, TanStack Query, Tailwind CSS",
  },
  {
    title: "Databases",
    items: "PostgreSQL, pgvector, Supabase, SQLite, MySQL, MongoDB, Redis",
  },
  {
    title: "DevOps & Testing",
    items:
      "Docker, Cloudflare Workers, GitHub Actions, Pytest, Playwright, Git, Linux",
  },
];

export const education = [
  {
    degree: "Master's in Data Science",
    meta: "School of Mathematical Sciences, Tribhuvan University · 2026 – Present",
  },
  {
    degree: "AI Fellowship",
    meta: "Fusemachines · 2026 – Present",
  },
  {
    degree:
      "B.Sc. in Computer Science and Information Technology (B.Sc. CSIT)",
    meta: "Birendra Multiple Campus, Tribhuvan University · 2021 – 2024",
  },
];

export const leadership = [
  {
    role: "President, Open Source Community",
    meta: "Leadership · Tribhuvan University",
    highlights: [
      "Lead the university open source community and help students learn tools like Linux, Git, and GitHub.",
      "Run workshops and events that help students make their first open source contributions.",
    ],
  },
];

export const contactLinks = [
  { label: "Email", href: links.email },
  { label: "LinkedIn", href: links.linkedin },
  { label: "GitHub", href: links.github },
  { label: "X", href: links.x },
  { label: "Resume", href: links.resume },
];
