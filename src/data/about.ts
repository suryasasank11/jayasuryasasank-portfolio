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
    body: "A notebook isn't a system. I ship the whole thing: bronze-to-gold lakehouse layers, dbt star schemas, FastAPI services, and the model on top. Research-grade models sitting on reliable data systems — I take a product from raw events all the way to a model whose output you can actually trust in production.",
  },
  {
    span: 5,
    tag: "flagship · AI",
    title: "Verity — grounded answers, measured retrieval",
    body: "A citation survives only if its quote appears word for word in a retrieved chunk. Dense and BM25 retrieval fused by rank, evaluated on NFCorpus and SciFact with bootstrap intervals. The 10.5% nDCG gain came from fixing tokenization, not from the fine-tune.",
  },
  {
    span: 4,
    tag: "what I pay attention to",
    title: "The cases where things go wrong",
    list: [
      "<b>ValuEye</b>: tests kill the process at 35 points mid-restore and check every byte survives",
      "<b>Verity</b>: a fine-tune scored higher, but not beyond chance, so I left it out",
      "<b>Pulse</b>: every speed-up is checked row by row against a known answer",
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
      "<b>MS CS, VCU</b> · 3.90 GPA · requirements completed Dec 2026",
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
    tag: "flagship · software",
    title: "ValuEye — an offline-first finance app",
    body: "Android app in beta. Money stored as exact integer paise in an SQLCipher database, idempotent writes, and a restore coordinator tested against 70 simulated failures. Play Store release planned.",
  },
];