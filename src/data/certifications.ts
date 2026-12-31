export interface Certification {
  title: string;
  issuer: string;
  date?: string;
  initials: string;
  color: string;
  /** Public verification URL. Without one, no button is rendered. */
  url?: string;
}

export const certifications: { group: string; items: Certification[] }[] = [
  {
    group: "Professional certification",
    items: [
      { title: "PCEP — Certified Entry-Level Python Programmer", issuer: "Python Institute", date: "March 2026", initials: "Py", color: "linear-gradient(135deg,#306998,#ffd43b)" },
    ],
  },
  {
    group: "Course certificates",
    items: [
      { title: "RAG and Agentic AI Professional Certificate", issuer: "IBM", date: "October 2026", initials: "IBM", color: "linear-gradient(135deg,#0530ad,#1f70c1)" },
      { title: "Google AI Professional Certificate", issuer: "Google", date: "2026", initials: "G", color: "linear-gradient(135deg,#4285f4,#ea4335)" },
      { title: "Building LLM Applications with Prompt Engineering", issuer: "NVIDIA", initials: "N", color: "linear-gradient(135deg,#76b900,#3d6000)" },
      { title: "CS50x: Introduction to Computer Science", issuer: "HarvardX", initials: "H", color: "linear-gradient(135deg,#a51c30,#5e0f1b)" },
    ],
  },
  {
    group: "Virtual program",
    items: [
      { title: "Developer Virtual Internship", issuer: "Salesforce", initials: "S", color: "linear-gradient(135deg,#00a1e0,#005fb2)" },
    ],
  },
];
