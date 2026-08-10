export interface Project {
  span: 3 | 4 | 5 | 7 | 12;
  featured?: boolean;
  glyph: string;
  gradient: string;
  title: string;
  description: string;
  stack: string[];
  github?: string;
  demo?: string;
}

export const projects: Project[] = [
  {
    span: 7,
    featured: true,
    glyph: "Verity",
    gradient: "linear-gradient(135deg,#1a1f4d,#3b1f5e,#6d28d9)",
    title: "Verity — Grounded RAG with Verified Citations",
    description:
      "A production-shaped RAG service where a citation survives only if its quote appears verbatim in a retrieved chunk. Hybrid retrieval (dense plus BM25, fused with RRF), a LoRA fine-tuned cross-encoder reranker, and a first-class evaluation layer measuring MRR, nDCG, and RAGAS faithfulness. Fully tested offline in CI.",
    stack: ["Python", "FastAPI", "Qdrant", "PyTorch", "LoRA/PEFT", "RAGAS", "Docker"],
    github: "https://github.com/suryasasank11/verity",
  },
  {
    span: 5,
    glyph: "ToS",
    gradient: "linear-gradient(135deg,#5e3a1f,#b47a3b)",
    title: "ToS Risk Analyzer",
    description:
      "Turns terms-of-service documents into validated risk reports, treating shape and truth as separate gates: constrained decoding guarantees the schema, then every clause quote is verified verbatim against the source, with a retry-then-drop loop for hallucinated citations.",
    stack: ["Python", "Claude API", "Pydantic v2", "FastAPI"],
    github: "https://github.com/suryasasank11/tos-risk-analyzer",
  },
  {
    span: 5,
    glyph: "Pulse",
    gradient: "linear-gradient(135deg,#1a1f4d,#1b4a6b,#0e5a52)",
    title: "Pulse — AI Job Market Pipeline",
    description:
      "End-to-end lakehouse tracking the AI job market: bronze ingestion to S3, PySpark silver transformations, Snowflake warehousing, a dbt star schema, and a five-router FastAPI service. The data foundation the AI work sits on.",
    stack: ["Python", "PySpark", "Snowflake", "dbt", "Airflow", "AWS S3", "Docker", "FastAPI"],
    github: "https://github.com/suryasasank11/Pulse",
  },
  {
    span: 4,
    glyph: "GNN",
    gradient: "linear-gradient(135deg,#3b1f5e,#6d28d9)",
    title: "Over-Smoothing Analysis in Deep GNNs",
    description:
      "Empirical study separating over-smoothing from over-fitting across Cora and CiteSeer using GCN, SGC, PairNorm, and DropEdge, with the full training pipeline and a NeurIPS-format write-up.",
    stack: ["PyTorch Geometric", "Python", "GNNs"],
    github: "https://github.com/suryasasank11/over_smoothing_gnn",
  },
  {
    span: 4,
    glyph: "ASL",
    gradient: "linear-gradient(135deg,#5e1f2e,#b43b5e)",
    title: "Sign Language Recognizer",
    description:
      "Real-time recognition of sign-language actions with YOLO detection and Bi-Directional LSTMs, the system behind my IEEE publication.",
    stack: ["YOLO", "Bi-LSTM", "Deep Learning"],
    github: "https://github.com/suryasasank11/SignLanguageDetector",
  },
  {
    span: 4,
    glyph: "AMS",
    gradient: "linear-gradient(135deg,#14452f,#1f7a4d)",
    title: "Academic Management System",
    description:
      "Five-person team build of a Django academic platform, deployed to production on PythonAnywhere.",
    stack: ["Django", "SQL", "Bootstrap"],
    github: "https://github.com/suryasasank11/AcademicSystem",
  },
];
