import type { TimelineEntry } from "./education";

export const experience: TimelineEntry[] = [
  {
    when: "Feb 2025 — Jun 2025",
    badge: "Data Engineering",
    title: "Data Engineer Intern",
    subtitle: "Accenture",
    initials: "A",
    color: "linear-gradient(135deg,#a100ff,#5b00b3)",
    points: [
      "Built Snowflake ETL workflows in SQL and Python, automating daily summary-table refreshes with Snowflake Tasks",
      "Wrote SQL validation logic to catch schema drift and malformed records before they reached downstream analytics",
    ],
  },
  {
    when: "Jun 2024 — Aug 2024",
    badge: "Full Stack",
    title: "Full Stack Developer Intern",
    subtitle: "Food Integrity India",
    initials: "F",
    color: "linear-gradient(135deg,#0aa574,#04543b)",
    points: [
      "Built and deployed a MERN application end-to-end, from REST endpoints to React components",
      "Worked directly with stakeholders to shape features across releases",
    ],
  },
];