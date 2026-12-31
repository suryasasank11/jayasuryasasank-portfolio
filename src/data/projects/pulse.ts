import type { Project } from "../types";

const repo = "https://github.com/suryasasank11/Pulse";
const sha = "c400c2c82c15db99d539991604d260fb4f021682";

export const pulse: Project = {
  slug: "pulse",
  name: "Pulse",
  kind: "Job-market data pipeline",
  purpose:
    "Collects postings from three job-market APIs every day, cleans them, and models them into a warehouse that stays correct when a run is repeated, corrected or cut short.",
  status: "Runs locally on PostgreSQL",
  categories: ["Data Engineering"],
  stack: ["Python", "Airflow", "PySpark", "dbt", "PostgreSQL", "AWS S3", "Docker"],
  result: "30.8% faster clean load in a 100,000-row synthetic benchmark",
  metrics: [
    { value: "−30.8%", label: "end-to-end clean load time", detail: "103.01 s to 71.25 s, 100,000 synthetic rows" },
    { value: "45 s → 6 s", label: "median warehouse load", detail: "Same benchmark, using batched PostgreSQL COPY" },
    { value: "40 of 40", label: "timed runs matched expected data", detail: "Zero missing or duplicate keys" },
  ],
  source: { label: "Source on GitHub", href: repo },
  evidence: [
    { label: "Warehouse benchmark report", href: `${repo}/blob/${sha}/docs/WAREHOUSE_BENCHMARK.md` },
    { label: "Retry and recovery report", href: `${repo}/blob/${sha}/docs/WAREHOUSE_RETRIES.md` },
    { label: "PostgreSQL branch", href: `${repo}/tree/feature/postgres-migration` },
  ],
  featured: {
    problem:
      "Job feeds repeat postings, revise salaries and arrive late. Pulse has to end up with the same correct rows no matter how often a day is rerun or where the last run stopped.",
    outcome: "30.8% less end-to-end clean-load time in a 100,000-row local synthetic benchmark.",
  },
  sections: [
    {
      id: "architecture",
      title: "Architecture",
      blocks: [
        {
          type: "flow",
          stages: [
            [{ label: "RemoteOK" }, { label: "Adzuna" }, { label: "USAJobs" }],
            [{ label: "Bronze", detail: "Raw JSON, kept exactly as received." }],
            [{ label: "Silver", detail: "PySpark: one schema, one winning version, extracted skills." }],
            [{ label: "PostgreSQL", detail: "Manifest-checked load in one transaction." }],
            [{ label: "Gold", detail: "dbt star schema with 25 tests." }],
          ],
          caption: "One Airflow DAG of nine tasks: three extracts, three Spark jobs, a load, a dbt build and a dbt test.",
        },
        {
          type: "table",
          head: ["", "Original", "Current"],
          rows: [
            ["Warehouse", "Snowflake", "PostgreSQL 16 in Docker"],
            ["Loading", "Snowflake COPY from S3", "Batched PostgreSQL COPY"],
            ["Data lake", "AWS S3", "AWS S3, or local files for the benchmark"],
            ["Reproducible locally", "No, needs cloud accounts", "Yes, warehouse and benchmark"],
          ],
          caption: "I moved to PostgreSQL when my Snowflake trial ended, which also means anyone can now rebuild the warehouse. Every benchmark below is from the PostgreSQL version.",
        },
      ],
    },
    {
      id: "benchmark",
      title: "Removing the slowest stage",
      blocks: [
        {
          type: "text",
          paragraphs: [
            "Timing each stage showed that loading the warehouse took 45 of 103 seconds, more than Spark. Rows were going in through batched INSERT statements. Switching to COPY, inside the same transaction, cut that stage to 6 seconds.",
          ],
        },
        {
          type: "bars",
          title: "Median seconds at 100,000 input rows",
          series: ["INSERT", "COPY"],
          max: 110,
          groups: [
            { label: "Warehouse load", bars: [{ series: 0, value: 45, display: "45.00" }, { series: 1, value: 6, display: "6.00" }] },
            { label: "Whole clean load", bars: [{ series: 0, value: 103.01, display: "103.01" }, { series: 1, value: 71.25, display: "71.25" }] },
            { label: "Identical replay", bars: [{ series: 0, value: 103.56, display: "103.56" }, { series: 1, value: 68.04, display: "68.04" }] },
          ],
          caption:
            "Lower is better. Five runs each on one laptop. Clean load fell 30.8% and replay fell 34.3%. Synthetic data: 80,000 unique postings and 235,000 posting–skill pairs.",
        },
        {
          type: "text",
          paragraphs: [
            "Speed only counts if the rows are right. The generator writes the expected answer before the pipeline runs, and every run is compared with it. All 40 timed operations matched on salaries and exact skill sets.",
          ],
        },
      ],
    },
    {
      id: "correctness",
      title: "Staying correct when things go wrong",
      blocks: [
        {
          type: "points",
          items: [
            { term: "Deterministic versions", detail: "When a posting appears twice, a fixed order picks the winner: update time, first landing time, run date, then a content hash." },
            { term: "Idempotent replay", detail: "Raw files are stored by content hash. Sending identical data again reuses the same batch." },
            { term: "All or nothing", detail: "Postings and skills for a day are replaced in a single database transaction." },
            { term: "Incomplete data is caught", detail: "Spark publishes a manifest only after both outputs finish. The loader checks files, columns and row counts against it before touching the warehouse." },
            { term: "Crash recovery", detail: "A test stops after the raw load commits, reconnects, retries, and checks the final tables." },
            { term: "Quality gates", detail: "25 dbt tests cover uniqueness, nulls and relationships. All passed on every benchmark run." },
          ],
        },
      ],
    },
    {
      id: "limits",
      title: "Limits",
      blocks: [
        {
          type: "points",
          items: [
            { term: "Synthetic volume", detail: "The 100,000 rows are generated. They aren't real traffic or customer data." },
            { term: "One machine", detail: "Timings come from a single laptop and one simulated source. They compare two loaders; they don't predict cloud performance." },
            { term: "No gain on small runs", detail: "At 10,000 rows the clean run was about two seconds slower overall, because Spark and dbt time dominated." },
          ],
        },
      ],
    },
  ],
};
