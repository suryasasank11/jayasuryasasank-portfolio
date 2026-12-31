import type { Project } from "../types";

const tosRepo = "https://github.com/suryasasank11/ToS-Risk-Analyzer";

export const others: Project[] = [
  {
    slug: "sales-platform",
    name: "Multi-Store Sales Management Platform",
    kind: "Reporting for a nine-store retailer",
    purpose:
      "Replaces a retailer's daily Excel workflow with one web app, where each store enters its sales and the owner sees every store together.",
    status: "Private client project; not in active use",
    categories: ["Software Engineering"],
    stack: ["FastAPI", "PostgreSQL", "React", "Docker Compose"],
    metrics: [],
    sourceNote: "Client work, so the code is private.",
    evidence: [],
    sections: [
      {
        id: "problem",
        title: "The problem",
        blocks: [
          {
            type: "text",
            paragraphs: [
              "A retailer with nine stores in the Richmond area tracked daily sales in Excel. I designed and built the replacement on my own, from the schema to the Docker Compose setup.",
            ],
          },
        ],
      },
      {
        id: "design",
        title: "What I built",
        blocks: [
          {
            type: "flow",
            stages: [
              [{ label: "Store staff", detail: "Enter the day's figures." }],
              [{ label: "Access check", detail: "Role plus store: staff see only their own store." }],
              [{ label: "Reconciliation", detail: "Flags totals that don't add up." }],
              [{ label: "Owner reports", detail: "All stores, compared across periods." }],
            ],
            caption: "The daily path from a store's numbers to the owner's view.",
          },
          {
            type: "points",
            items: [
              { term: "Access by role and store", detail: "Permissions check both what a person may do and which stores they may do it for." },
              { term: "Installable web app", detail: "It ships as a PWA, so stores can use it on a phone without an app store." },
            ],
          },
        ],
      },
      {
        id: "limits",
        title: "Where it stands",
        blocks: [
          {
            type: "text",
            paragraphs: ["The client later chose a different service, so it isn't running today. I haven't published any usage or business-impact figures because I don't have verified ones."],
          },
        ],
      },
    ],
  },
  {
    slug: "tos-risk-analyzer",
    name: "Terms-of-Service Risk Analyzer",
    kind: "Clause extraction with source checks",
    purpose:
      "Reads a terms-of-service agreement and reports its risky clauses, dropping any clause whose quote isn't word for word in the document.",
    status: "Working web app, API and CLI; browser extension planned",
    categories: ["AI Engineering"],
    stack: ["Python", "Claude API", "Pydantic", "FastAPI"],
    result: "77% recall on 65 labeled clauses across 9 agreements",
    metrics: [
      { value: "77%", label: "of labeled clauses found", detail: "50 of 65 clauses across 9 agreements" },
      { value: "57%", label: "precision", detail: "It reports more clauses than the labels contain" },
      { value: "88 of 88", label: "reported quotes were verbatim", detail: "After the source check drops failures" },
    ],
    source: { label: "Source on GitHub", href: tosRepo },
    evidence: [
      { label: "Full evaluation", href: `${tosRepo}/blob/main/tos-eval-kit/results/results_full.md` },
      { label: "Labeled clauses", href: `${tosRepo}/blob/main/tos-eval-kit/gold_labels.json` },
    ],
    sections: [
      {
        id: "design",
        title: "Two separate guarantees",
        blocks: [
          {
            type: "flow",
            stages: [
              [{ label: "Agreement" }],
              [{ label: "Extract clauses", detail: "Structured output fixes the shape of the report." }],
              [{ label: "Check each quote", detail: "Code looks for the exact text in the source." }],
              [{ label: "Retry once", detail: "Failed quotes go back to the model, then get dropped." }],
              [{ label: "Report", detail: "Every clause links to its place in the text." }],
            ],
            caption: "A schema can guarantee the format of an answer, but not that it's true. The quote check covers that part.",
          },
        ],
      },
      {
        id: "evaluation",
        title: "What it gets right and wrong",
        blocks: [
          {
            type: "text",
            paragraphs: [
              "It finds most labeled clauses, and it over-reports. Social media terms scored well (86% F1). PayPal and LinkedIn scored badly (24% and 27%).",
              "The 100% quote match shows that the filter works. It isn't an accuracy score.",
            ],
          },
          {
            type: "bars",
            title: "F1 score by type of service",
            series: ["F1"],
            max: 100,
            groups: [
              { label: "Privacy (1 document)", bars: [{ series: 0, value: 91, display: "91%" }] },
              { label: "Social (2)", bars: [{ series: 0, value: 86, display: "86%" }] },
              { label: "AI and search (2)", bars: [{ series: 0, value: 70, display: "70%" }] },
              { label: "Gaming (2)", bars: [{ series: 0, value: 67, display: "67%" }] },
              { label: "Professional (1)", bars: [{ series: 0, value: 27, display: "27%" }] },
              { label: "Fintech (1)", bars: [{ series: 0, value: 24, display: "24%" }] },
            ],
            caption: "Nine documents in total, so treat each category as an example rather than a trend.",
          },
        ],
      },
      {
        id: "limits",
        title: "Limits",
        blocks: [
          {
            type: "text",
            paragraphs: ["This was a three-person course project in human–AI interaction. Risk ratings are a model's judgment, not legal advice, and they matched the labels 72% of the time."],
          },
        ],
      },
    ],
  },
  {
    slug: "job-outreach",
    name: "Job Outreach Pipeline",
    kind: "Personal workflow automation",
    purpose:
      "Turns application-confirmation emails into a tracked list, and flags the few applications where contacting someone is worth the time.",
    status: "Personal tool",
    categories: ["Data Engineering", "Software Engineering"],
    stack: ["Python", "Gmail API", "GitHub Actions"],
    metrics: [],
    sourceNote: "The repository holds my own application data, so I don't link it here.",
    evidence: [],
    sections: [
      {
        id: "design",
        title: "How it works",
        blocks: [
          {
            type: "flow",
            stages: [
              [{ label: "Gmail", detail: "Read confirmation and rejection emails." }],
              [{ label: "Parse", detail: "Company, role, date and status." }],
              [{ label: "Classify", detail: "Track, location and level." }],
              [{ label: "Score", detail: "High, medium, low or skip." }],
              [{ label: "Tracker", detail: "Updated list, plus what changed." }],
            ],
            caption: "A scheduled GitHub Actions job can run it every two days.",
          },
          {
            type: "points",
            items: [
              { term: "Safe to rerun", detail: "Records are keyed by Gmail message ID, so reading the same email again updates its row instead of adding another." },
              { term: "Status changes carry through", detail: "A later rejection updates the original application instead of adding a new row." },
              { term: "One step stays manual", detail: "Looking people up on LinkedIn is done by hand, because automating a logged-in account breaks its terms." },
            ],
          },
        ],
      },
    ],
  },
  {
    slug: "sign-language-recognition",
    name: "Sign Language Recognition",
    kind: "Published computer vision research",
    purpose:
      "Recognizes Indian Sign Language letters from a webcam in real time, by finding the hand first and then classifying its shape.",
    status: "Published at IEEE ICISS 2025",
    categories: ["Research", "AI Engineering"],
    stack: ["YOLOv11", "Bi-LSTM", "TensorFlow", "MediaPipe", "OpenCV"],
    result: "94.1% accuracy reported in the published study",
    metrics: [
      { value: "94.1%", label: "accuracy", detail: "Reported in the published study" },
      { value: "96.4%", label: "precision", detail: "Reported in the published study" },
    ],
    source: { label: "Source on GitHub", href: "https://github.com/suryasasank11/SignLanguageDetector" },
    evidence: [{ label: "Paper on IEEE Xplore", href: "https://ieeexplore.ieee.org/document/11076386" }],
    sections: [
      {
        id: "approach",
        title: "Approach",
        blocks: [
          {
            type: "flow",
            stages: [
              [{ label: "Webcam frame" }],
              [{ label: "YOLOv11", detail: "Finds the hand sign and draws a box around it." }],
              [{ label: "MediaPipe", detail: "Locates 21 hand joints as 42 coordinates." }],
              [{ label: "Bi-LSTM", detail: "Classifies the gesture from the joints." }],
              [{ label: "Letter", detail: "Shown on screen, A to Z." }],
            ],
            caption: "The application pipeline. It runs on a CPU.",
          },
          {
            type: "text",
            paragraphs: ["Classifying joint positions instead of raw pixels means the second model sees the shape of the hand, not the background behind it."],
          },
        ],
      },
      {
        id: "limits",
        title: "Limits",
        blocks: [
          {
            type: "text",
            paragraphs: ["The application recognizes single letters, not continuous signing. The accuracy and precision figures are the paper's, and I haven't re-measured them on new signers."],
          },
        ],
      },
    ],
  },
  {
    slug: "academic-management",
    name: "Academic Management System",
    kind: "Five-person team project",
    purpose: "One place for enrollment, assignments, grading and attendance, with separate views for students, professors and administrators.",
    status: "Completed team project",
    categories: ["Software Engineering"],
    stack: ["Django", "Python", "SQL", "Bootstrap"],
    metrics: [],
    source: { label: "Source on GitHub", href: "https://github.com/suryasasank11/AcademicSystem" },
    evidence: [],
    sections: [
      {
        id: "design",
        title: "What we built",
        blocks: [
          {
            type: "table",
            head: ["Role", "Can do"],
            rows: [
              ["Student", "Enroll in courses, submit assignments, see grades and attendance"],
              ["Professor", "Manage courses, grade, take attendance"],
              ["Administrator", "Manage users and departments, override grades"],
            ],
            caption: "Access is decided by role at login.",
          },
          {
            type: "text",
            paragraphs: ["The team's database schema has 15 linked tables. Relationships such as enrollment and grading are enforced by foreign keys in the database, not only by form validation."],
          },
        ],
      },
    ],
  },
];
