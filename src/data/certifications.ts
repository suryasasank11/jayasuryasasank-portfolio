export interface Certification {
  title: string;
  issuer: string;
  initials: string;
  color: string;
  link: string;
}

export const certifications: Certification[] = [
  { title: "Building LLM Applications with Prompt Engineering", issuer: "NVIDIA", initials: "N", color: "linear-gradient(135deg,#76b900,#3d6000)", link: "#" },
  { title: "Google AI Professional Certificate", issuer: "Google", initials: "G", color: "linear-gradient(135deg,#4285f4,#ea4335)", link: "#" },
  { title: "PCEP — Certified Entry-Level Python Programmer", issuer: "Python Institute", initials: "Py", color: "linear-gradient(135deg,#306998,#ffd43b)", link: "#" },
  { title: "CS50x: Introduction to Computer Science", issuer: "HarvardX", initials: "H", color: "linear-gradient(135deg,#a51c30,#5e0f1b)", link: "#" },
  { title: "AI-ML Virtual Internship", issuer: "Google", initials: "G", color: "linear-gradient(135deg,#4285f4,#34a853)", link: "#" },
  { title: "Developer Virtual Internship", issuer: "Salesforce", initials: "S", color: "linear-gradient(135deg,#00a1e0,#005fb2)", link: "#" },
];