import type { TimelineEntry } from "./education";

export const experience: TimelineEntry[] = [
  {
    when: "Feb 2025 — Jun 2025",
    badge: "Data Engineering",
    title: "Data Engineer Intern",
    subtitle: "Accenture · Hyderabad, India",
    initials: "A",
    color: "linear-gradient(135deg,#a100ff,#5b00b3)",
    points: [
      "Built Python and SQL ETL workflows in Snowflake for recurring client datasets",
      "Scheduled daily summary-table refreshes with Snowflake Tasks, removing the manual reruns",
      "Wrote SQL checks for schema drift, duplicates and malformed records, and revised recurring transformations to avoid repeated computation",
    ],
  },
  {
    when: "Jun 2024 — Aug 2024",
    badge: "Full Stack",
    title: "Full Stack Developer Intern",
    subtitle: "Food Integrity India · Remote",
    initials: "F",
    color: "linear-gradient(135deg,#0aa574,#04543b)",
    points: [
      "Built the client-facing React website with reusable navigation and routed pages for auditing, consulting and customer inquiries",
      "Connected the inquiry form to FormSubmit over HTTP POST and configured Firebase Hosting so direct links open the correct React page",
    ],
  },
];