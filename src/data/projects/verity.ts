import type { Project } from "../types";

const repo = "https://github.com/suryasasank11/verity";

export const verity: Project = {
  slug: "verity",
  name: "Verity",
  kind: "Document search and answers with checked citations",
  purpose:
    "Answers questions about your documents, and refuses when it can't back an answer with a quote that really appears in them. Retrieval quality is measured on public benchmarks.",
  status: "Working service with CI; runs locally",
  categories: ["AI Engineering", "Software Engineering"],
  stack: ["Python", "FastAPI", "Qdrant", "PyTorch", "BM25", "LoRA", "Docker"],
  result: "10.5% relative improvement in nDCG@10 on NFCorpus",
  metrics: [
    { value: "+10.5%", label: "relative nDCG@10 on NFCorpus", detail: "0.3228 to 0.3566 over 323 test queries" },
    { value: "0.7316", label: "nDCG@10 on SciFact", detail: "Recall@10 of 0.8512 over 300 test queries" },
    { value: "No gain", label: "from LoRA fine-tuning on FiQA", detail: "648 held-out queries; not adopted" },
  ],
  source: { label: "Source on GitHub", href: repo },
  evidence: [
    { label: "NFCorpus measurement log", href: `${repo}/blob/main/GAPS.md` },
    { label: "Benchmark protocol and splits", href: `${repo}/blob/main/docs/beir-breadth.md` },
    { label: "Reranker evaluation", href: `${repo}/blob/main/docs/retrieval-evaluation.md` },
  ],
  featured: {
    problem:
      "A search-and-answer system can sound right while quoting something the document never said. Verity checks every quote against its source and measures retrieval separately from the writing.",
    outcome: "10.5% relative improvement in nDCG@10 on NFCorpus, from 0.3228 to 0.3566.",
  },
  sections: [
    {
      id: "architecture",
      title: "Architecture",
      blocks: [
        {
          type: "flow",
          stages: [
            [{ label: "Question" }],
            [
              { label: "Dense search", detail: "bge-small embeddings in Qdrant. Finds similar meaning." },
              { label: "BM25 search", detail: "Stemmed keywords. Finds exact terms." },
            ],
            [{ label: "Rank fusion", detail: "Reciprocal rank fusion merges both lists by position." }],
            [{ label: "Generate", detail: "The model returns an answer with chunk IDs and quotes." }],
            [{ label: "Check quotes", detail: "Keep a citation only if the quote is in the chunk." }],
          ],
          caption: "An optional cross-encoder reranker sits between fusion and generation. If no citation survives, the answer is a refusal.",
        },
        {
          type: "points",
          items: [
            { term: "Why two searches", detail: "Dense search handles paraphrase and BM25 handles rare exact terms. Their scores aren't comparable, so fusion uses rank instead." },
            { term: "Citation validation", detail: "Each quote must appear in the chunk it names, after case and whitespace are normalized." },
            { term: "Grounding and refusal", detail: "Malformed output, or an answer with no surviving citation, becomes “I couldn't find this in the provided documents.”" },
          ],
        },
      ],
    },
    {
      id: "nfcorpus",
      title: "Finding the 10.5%",
      blocks: [
        {
          type: "text",
          paragraphs: [
            "The first hybrid benchmark scored below dense search alone. The cause was tokenization: the benchmark split text on whitespace, while the running service used a different rule. Neither stemmed words or dropped stopwords, so BM25 was dragging the fused ranking down.",
            "I gave the service and the benchmark one shared tokenizer with stemming and stopword removal, and reran it. Dense search was the control, and it didn't move.",
          ],
        },
        {
          type: "bars",
          title: "NFCorpus nDCG@10, before and after the shared tokenizer",
          series: ["Before", "After"],
          max: 0.4,
          groups: [
            { label: "BM25", bars: [{ series: 0, value: 0.2682, display: "0.2682" }, { series: 1, value: 0.3295, display: "0.3295" }] },
            { label: "Dense (control)", bars: [{ series: 0, value: 0.3371, display: "0.3371" }, { series: 1, value: 0.3371, display: "0.3371" }] },
            { label: "Hybrid", bars: [{ series: 0, value: 0.3228, display: "0.3228" }, { series: 1, value: 0.3566, display: "0.3566" }] },
          ],
          caption: "323 test queries over 3,633 documents. Higher is better. No reranking or generation involved.",
        },
      ],
    },
    {
      id: "fine-tuning",
      title: "The fine-tune I didn't ship",
      blocks: [
        {
          type: "text",
          paragraphs: [
            "I trained a LoRA adapter on the reranker using FiQA's training split, then scored it against the pretrained model on 648 held-out queries. Both models reordered the same candidates.",
          ],
        },
        {
          type: "table",
          head: ["Reranker", "nDCG@10 on FiQA"],
          rows: [
            ["Pretrained", "0.325907"],
            ["With LoRA adapter", "0.327577"],
          ],
          caption: "A difference of 0.0017. The paired 95% bootstrap interval spans zero.",
        },
        {
          type: "text",
          paragraphs: [
            "The second number is higher, but on a different sample of queries it could easily be lower. Shipping it would add an artifact to version, load and retrain in exchange for a gain I can't show exists. Rejecting it was the useful result. The evaluation exists to stop changes like this one, and it did.",
          ],
        },
      ],
    },
    {
      id: "method",
      title: "How it's evaluated",
      blocks: [
        {
          type: "points",
          items: [
            { term: "Retrieval on its own", detail: "Ranking is scored without a language model, so a fluent answer can't hide a bad search." },
            { term: "Uncertainty reported", detail: "Queries are resampled 2,000 times for 95% intervals. Model comparisons are paired on the same queries." },
            { term: "Splits kept apart", detail: "Fine-tuning uses train and dev queries only. The scorer checks that no test question appears in either." },
            { term: "Offline tests in CI", detail: "An in-memory Qdrant and stub models let the whole API run without keys or network." },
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
            { term: "A real quote isn't proof", detail: "Validation shows the quote exists. It doesn't show that the quote supports every claim in the answer." },
            { term: "Answer quality lags retrieval", detail: "On a 14-question local set with a small model, it refused all 5 unanswerable questions but grounded only 5 of 9 answerable ones." },
            { term: "Wide intervals", detail: "With 323 queries, the 95% interval for the 0.3566 score runs from 0.3222 to 0.3932." },
            { term: "Two reports pending", detail: "The NFCorpus log and the test protocols are in the repository. The SciFact and FiQA test reports are from my local runs and haven't been committed yet." },
          ],
        },
      ],
    },
  ],
};
