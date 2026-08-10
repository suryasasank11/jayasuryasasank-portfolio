import type { CSSProperties } from "react";

export const site = {
  name: "Jaya Surya Sasank Tumuluri",
  initials: "JT",
  logoMark: { lead: "JS", accent: "T" },
  headline: "MS Computer Science | I build the data infrastructure under AI systems, and the AI systems on top",
  subheading:
    "Grounded RAG, retrieval, and evaluation, sitting on production-shaped data pipelines. I take a product from raw events to a model whose output you can actually trust.",
  availability: "Open to full-time AI / Data Engineer roles · Dec 2026",
  email: "jayasuryasasank@gmail.com",
  phone: "+1-804-292-8565",
  location: "Richmond, Virginia",
  github: "https://github.com/suryasasank11",
  linkedin: "https://linkedin.com/in/surya-sasank",
  resumeUrl: "/resume.pdf",
  typedRoles: [
    "Data Engineering",
    "AI/ML Engineering",
    "Research-Driven Systems",
  ],
  navLinks: [
    "Home",
    "About",
    "Experience",
    "Projects",
    "Research",
    "Certifications",
    "Skills",
    "Contact",
  ],
  stats: [
    { value: 3.875, decimals: 3, suffix: "", label: "GPA / 4.0" },
    { value: 1, decimals: 0, suffix: "", label: "IEEE publication" },
    { value: 7, decimals: 0, suffix: "+", label: "major projects" },
    { value: 2, decimals: 0, suffix: "", label: "internships" },
  ],
  floatingBadges: [
    { label: "Python", style: { top: "2%", left: "2%" }, delay: 0 },
    { label: "Snowflake", style: { top: "12%", right: "-4%" }, delay: 0.8 },
    { label: "PyTorch", style: { top: "38%", left: "-12%" }, delay: 1.6 },
    { label: "FastAPI", style: { top: "60%", right: "-10%" }, delay: 0.4 },
    { label: "Qdrant", style: { bottom: "16%", left: "-2%" }, delay: 2.2 },
    { label: "Airflow", style: { bottom: "2%", right: "8%" }, delay: 1.2 },
    { label: "dbt", style: { top: "-6%", right: "26%" }, delay: 2.8 },
    { label: "LangChain", style: { bottom: "-8%", left: "30%" }, delay: 0.6 },
    { label: "Django", style: { top: "78%", left: "8%" }, delay: 1.9 },
  ] as { label: string; style: CSSProperties; delay: number }[],
  marquee: [
    "Python", "SQL", "PySpark", "Snowflake", "dbt", "Airflow", "AWS S3",
    "Docker", "FastAPI", "PyTorch", "Qdrant", "RAG", "LoRA", "RAGAS",
    "LangChain", "YOLO", "LSTM", "Django", "React", "Git", "Linux",
  ],
};