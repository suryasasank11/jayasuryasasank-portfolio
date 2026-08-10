export interface AboutCard {
  span: 4 | 5 | 7 | 12;
  tag: string;
  title: string;
  body?: string;
  list?: string[]; // supports <b> for emphasis
}

export const aboutCards: AboutCard[] = [
  {
    span: 7,
    tag: "the thesis",
    title: "End-to-end, by default",
    body: "Most students stop at a notebook. I ship the whole system: bronze-to-gold lakehouse layers, dbt star schemas, FastAPI services, and the model on top. Research-grade models sitting on reliable data systems. I can take a product from raw events all the way to a model whose output you can actually trust.",
  },
  {
    span: 5,
    tag: "current focus",
    title: "Verity — Grounded RAG with verified citations",
    body: "A production-shaped retrieval service where a citation survives only if its quote appears verbatim in a source chunk. Hybrid retrieval (dense plus BM25, fused with RRF), a LoRA fine-tuned reranker, and a real evaluation layer measuring MRR, nDCG, and faithfulness. Built like infrastructure, tested in CI.",
  },
  {
    span: 4,
    tag: "where I'm sharp",
    title: "What I'm unusually good at",
    list: [
      "Turning <b>messy raw data</b> into modeled, queryable truth",
      "Making <b>LLM output trustworthy</b> enough to build on",
      "Reading a paper and <b>shipping the idea</b> the same week",
    ],
  },
  {
    span: 4,
    tag: "research dna",
    title: "Published, not just projected",
    body: "IEEE-published in deep learning for accessibility (real-time sign language recognition), plus empirical GNN research separating over-smoothing from over-fitting across Cora and CiteSeer.",
  },
  {
    span: 4,
    tag: "quick facts",
    title: "At a glance",
    list: [
      "<b>MS CS @ VCU</b> · 3.875 GPA · Dec 2026",
      "Ex-<b>Accenture</b> data engineering intern",
      "<b>C++</b> competitive programmer at heart",
      "Based in <b>Richmond, VA</b> · open to relocate",
    ],
  },
  {
    span: 7,
    tag: "the data layer",
    title: "Pulse — AI job-market pipeline",
    body: "A batch data platform tracking the AI job market end to end: PySpark transforms, a Snowflake warehouse modeled with dbt, and a FastAPI serving layer, all orchestrated by Airflow and tested in CI. The foundation the AI work sits on top of.",
  },
  {
    span: 5,
    tag: "up next",
    title: "Warehouse Analyst Agent",
    body: "The system I'm building next: a multi-step agent that answers plain-English questions over a data warehouse. Text-to-SQL, retrieval, and MCP tool use, wrapped in an eval harness that checks its own answers. The whole thesis in one system.",
  },
];