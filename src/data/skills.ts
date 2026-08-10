export interface SkillGroup {
  group: string;
  sub: string;
  color: string;
  bars: [string, number][];
  cloud: string[];
}
export const skillGroups: SkillGroup[] = [
  {
    group: "LLMs & GenAI",
    sub: "retrieval, grounding, evaluation",
    color: "#c4a5ff",
    bars: [["RAG & Hybrid Retrieval", 88], ["Structured Outputs / Grounding", 85], ["LoRA / PEFT Fine-tuning", 80]],
    cloud: ["Qdrant", "BM25 + RRF", "RAGAS", "LangChain", "Claude API", "MRR / nDCG eval"],
  },
  {
    group: "Languages",
    sub: "the daily drivers",
    color: "#8b9dff",
    bars: [["Python", 95], ["SQL", 90], ["C++", 82], ["JavaScript", 78]],
    cloud: [],
  },
  {
    group: "AI / ML",
    sub: "models that ship",
    color: "#a5b4ff",
    bars: [["PyTorch", 88], ["Scikit-learn", 85], ["PyTorch Geometric", 80]],
    cloud: ["YOLO", "Bi-LSTM", "GNNs", "Computer Vision"],
  },
  {
    group: "Data Engineering",
    sub: "pipelines & warehouses",
    color: "#5fe8d0",
    bars: [["Snowflake", 90], ["dbt", 85], ["Airflow", 82]],
    cloud: ["PySpark", "AWS S3", "Docker", "Tableau"],
  },
  {
    group: "Frameworks & Tools",
    sub: "APIs & delivery",
    color: "#7dd3fc",
    bars: [["FastAPI", 88], ["Pydantic", 85], ["Django", 82]],
    cloud: ["Pytest", "GitHub Actions", "REST APIs", "Git", "Linux"],
  },
];