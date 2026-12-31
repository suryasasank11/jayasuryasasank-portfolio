import type { Project } from "../types";

const repo = "https://github.com/suryasasank11/triage-agent";

export const harbor: Project = {
  slug: "harbor",
  name: "Harbor",
  kind: "Support triage agent",
  purpose:
    "Reads a support ticket, looks up the relevant policy and drafts a reply. Plain Python code, not the model, decides whether that reply can go out or needs a person.",
  status: "Working prototype; replies go to a local outbox",
  categories: ["AI Engineering", "Software Engineering"],
  stack: ["Python", "LangGraph", "MCP", "SQLite", "Claude API"],
  result: "12 of 12 correct routing decisions in an offline replay",
  metrics: [
    { value: "12/12", label: "correct routing decisions", detail: "Offline replay of 12 fixed, labeled tickets" },
    { value: "5 of 5", label: "required escalations caught", detail: "The other 7 were correctly approved to send" },
    { value: "11/12", label: "correct classifications", detail: "The one miss was still routed correctly" },
  ],
  source: { label: "Source on GitHub", href: repo },
  evidence: [
    { label: "Trace of all 12 decisions", href: `${repo}/blob/main/eval/last_run_trace.jsonl` },
    { label: "Ticket labels", href: `${repo}/blob/main/data/gold.jsonl` },
    { label: "Approval and restart tests", href: `${repo}/blob/main/tests/test_human_approval.py` },
  ],
  featured: {
    problem:
      "A support agent that answers everything will eventually promise a refund it shouldn't. Harbor lets the model write, and keeps the decision to send in ordinary, testable code.",
    outcome: "12 of 12 routing decisions correct in an offline replay, including all five required escalations.",
  },
  sections: [
    {
      id: "workflow",
      title: "Who decides what",
      blocks: [
        {
          type: "decision",
          caption: "The model classifies, drafts and reviews. The gate is plain Python with fixed rules, so the same inputs always give the same decision.",
        },
      ],
    },
    {
      id: "design",
      title: "How it works",
      blocks: [
        {
          type: "points",
          items: [
            { term: "LangGraph orchestration", detail: "Each step is a node in a graph with explicit routes, retries capped at two attempts, and saved state." },
            { term: "MCP tools", detail: "Policy search, customer history and decision recording are exposed by a small Model Context Protocol server I wrote." },
            { term: "Policy retrieval", detail: "Retrieved passages travel with the draft, so the reviewer sees the same evidence the writer saw." },
            { term: "Evidence-aware review", detail: "The review lists unsupported claims and missing evidence. A gap can trigger one more targeted lookup." },
            { term: "Conditional routing", detail: "Refunds, billing and health or safety always go to a person, however confident the model is." },
          ],
        },
      ],
    },
    {
      id: "review",
      title: "Pausing for a person, and surviving a restart",
      blocks: [
        {
          type: "text",
          paragraphs: [
            "An escalated ticket pauses the graph and saves a checkpoint to SQLite. The reviewer can close everything, come back later, and approve, edit or reject the same draft.",
            "Each ticket has one decision key. Replaying an approval produces one audit record and one queued reply, not two. The audit log also records whether the reply was approved as written or edited.",
          ],
        },
      ],
    },
    {
      id: "evaluation",
      title: "Evaluation",
      blocks: [
        {
          type: "table",
          head: ["Routing decision", "Correct", "Total"],
          rows: [
            ["Escalate to a person", "5", "5"],
            ["Approve to send", "7", "7"],
            ["Ticket category", "11", "12"],
          ],
          caption: "Offline replay on fixed tickets, scored against labels written in advance. This isn't a live production evaluation.",
        },
        {
          type: "text",
          paragraphs: [
            "The error I care about most is a sensitive ticket sent without review. There were none. The one classification miss labeled a shipping issue as a return, and both categories follow the same route.",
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
            { term: "Twelve tickets", detail: "That's enough to catch a regression. It isn't enough to estimate an error rate." },
            { term: "Fictional company", detail: "Harbor Goods, its policies and its customers are made up for the project." },
            { term: "Nothing is emailed", detail: "“Send” means writing to a local outbox. Connecting a real inbox would need monitoring and rate limits first." },
          ],
        },
      ],
    },
  ],
};
