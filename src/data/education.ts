export interface TimelineEntry {
  when: string;
  badge?: string;
  title: string;
  subtitle: string;
  initials: string;
  color: string;
  gpa?: string;
  points: string[];
}

export const education: TimelineEntry[] = [
  {
    when: "Aug 2025 — Dec 2026",
    title: "Virginia Commonwealth University",
    subtitle: "Master of Science, Computer Science",
    initials: "VCU",
    color: "linear-gradient(135deg,#f5b301,#1d1d1d)",
    gpa: "GPA 3.875 / 4.0",
    points: [
      "Graduate coursework in machine learning, graph neural networks, and data systems",
      "Research: empirical analysis of over-smoothing in deep GNNs (GCN · SGC · PairNorm · DropEdge)",
    ],
  },
  {
    when: "Oct 2021 — Mar 2025",
    title: "Prasad V. Potluri Siddhartha Institute of Technology",
    subtitle: "B.Tech, Computer Science & Engineering (Honors)",
    initials: "PVP",
    color: "linear-gradient(135deg,#3b5bdb,#0b1957)",
    gpa: "CGPA 8.78 / 10",
    points: [
      "Honors track in CSE with a focus on AI and software systems",
      "IEEE publication on sign-language recognition during undergrad",
    ],
  },
];