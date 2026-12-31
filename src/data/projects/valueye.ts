import type { Project } from "../types";

const shot = (name: string) => `/images/valueye/${name}.webp`;

export const valueye: Project = {
  slug: "valueye",
  name: "ValuEye",
  kind: "Android personal finance app",
  purpose:
    "An offline-first Android personal finance application focused on financial data correctness, secure local storage and reliable transaction processing.",
  status: "Android beta; Play Store release planned",
  categories: ["Software Engineering"],
  stack: ["React Native", "TypeScript", "Kotlin", "SQLCipher", "Android Keystore"],
  result: "212 mobile regression tests passed in local testing",
  metrics: [
    { value: "212", label: "mobile regression tests passed", detail: "Local test run, December 2026" },
    {
      value: "79",
      label: "restore recovery tests passed",
      detail: "Includes 70 simulated failures, run on a host JVM",
    },
    { value: "8 → 3", label: "mandatory onboarding screens", detail: "Phone unlock is one extra step in both" },
  ],
  sourceNote: "Private codebase. I'm happy to walk through it in an interview.",
  evidence: [],
  featured: {
    problem:
      "A money app can't lose a record, count one twice, or drift by a rounding error. ValuEye has to hold to that offline, on a phone that can die halfway through a write.",
    outcome: "212 mobile regression tests and 79 recovery tests passed in local testing.",
  },
  sections: [
    {
      id: "app",
      title: "The app",
      blocks: [
        {
          type: "text",
          paragraphs: [
            "You enter bank and cash balances, income, expenses, savings goals and bills by hand. ValuEye works out what you hold and how it has changed. There's no login, no bank connection and no server in the current build: the data stays on the phone.",
          ],
        },
        {
          type: "shots",
          images: [
            { src: shot("home"), label: "Home", alt: "ValuEye home screen showing recorded money of 465.25 rupees, one recent expense and quick actions" },
            { src: shot("transactions"), label: "Transactions", alt: "ValuEye transactions screen with one food expense of 35.25 rupees" },
            { src: shot("history"), label: "History", alt: "ValuEye financial history screen showing net worth, assets and liabilities" },
            { src: shot("goals-light"), label: "Goals, light theme", alt: "ValuEye savings goals screen in the light theme with a school trip goal in progress" },
          ],
          caption: "Emulator captures of the Android build with made-up test data.",
        },
      ],
    },
    {
      id: "architecture",
      title: "Architecture",
      blocks: [
        {
          type: "flow",
          stages: [
            [{ label: "Screens", detail: "React Native. Hold form and navigation state only." }],
            [{ label: "Use cases", detail: "Accounts, transactions, goals and bills, behind ports." }],
            [{ label: "Domain rules", detail: "Money as bigint, balance and history rules." }],
            [
              { label: "Encrypted storage", detail: "SQLCipher database, opened with a key gated by Android Keystore." },
              { label: "Restore coordinator", detail: "Kotlin module for crash-safe backup restore." },
            ],
          ],
          caption: "Rules about money live outside the UI, so they can be tested without a phone.",
        },
      ],
    },
    {
      id: "transactions",
      title: "Saving a transaction exactly once",
      blocks: [
        {
          type: "flow",
          stages: [
            [{ label: "Tap save", detail: "The save gets one operation ID and keeps it across retries." }],
            [{ label: "Queue the write", detail: "Writes run one at a time, inside a database transaction." }],
            [{ label: "Seen this ID?", detail: "A double tap or retry doesn't insert a second row." }],
            [{ label: "Looks like a repeat?", detail: "Same details within 60 seconds: ask the user first." }],
            [{ label: "Insert", detail: "A unique constraint on the ID is the last line of defense." }],
          ],
          caption:
            "Two coffees at the same price are legitimate, so a likely duplicate prompts a question. A repeated operation ID never is, so it's blocked.",
        },
        {
          type: "points",
          items: [
            { term: "Exact money", detail: "Amounts are stored as whole minor units (paise) and totalled with bigint. Floating point never touches a balance." },
            { term: "Immutable records", detail: "Transactions and balance snapshots are never edited in place. Corrections are added alongside the original, so history stays explainable." },
          ],
        },
      ],
    },
    {
      id: "security",
      title: "Security and data integrity",
      blocks: [
        {
          type: "points",
          items: [
            { term: "Encrypted at rest", detail: "The whole database is encrypted with SQLCipher, not selected fields." },
            { term: "Key behind the lock screen", detail: "Android Keystore releases the key only after phone authentication." },
            { term: "Screenshots blocked", detail: "Current builds set Android's secure window flag, so financial screens come out black in captures and recents." },
            { term: "Backups need a password", detail: "Backup files are encrypted and validated before the app offers to restore anything." },
          ],
        },
      ],
    },
    {
      id: "recovery",
      title: "Testing recovery by breaking it",
      blocks: [
        {
          type: "text",
          paragraphs: [
            "Restoring a backup replaces the live database, so an interruption at the wrong moment could destroy the only copy. The coordinator writes a small checksummed marker at each step and uses it on the next launch to decide which file to trust.",
            "The test suite kills the process at 35 rename and sync boundaries, then injects an I/O error at 35 more. After each one it checks that the surviving file matches byte for byte.",
          ],
        },
        {
          type: "table",
          head: ["If it stops during", "The next launch"],
          rows: [
            ["Staging", "Keeps the original and discards the partial copy"],
            ["Prepared", "Keeps the verified original"],
            ["Swap in progress", "Identifies each file and undoes the uncommitted swap"],
            ["Committed", "Keeps the new file, and cleans up only after it unlocks and passes integrity checks"],
          ],
          caption: "Recovery states recorded by the restore marker.",
        },
      ],
    },
    {
      id: "onboarding",
      title: "Cutting onboarding from eight screens to three",
      blocks: [
        {
          type: "compare",
          before: {
            title: "Before: 8 screens",
            items: ["Welcome", "Priorities", "Appearance", "Country and currency", "Home layout", "Sections and reminders", "Privacy", "Review"],
          },
          after: { title: "After: 3 screens", items: ["Welcome", "Country and currency", "Secure ValuEye"] },
          caption: "The other choices moved into settings with sensible defaults. Phone unlock happens once in both flows.",
        },
        {
          type: "shots",
          images: [1, 2, 4, 5].map((n) => ({
            src: shot(`onboarding-${n}`),
            label: ["", "Priorities", "Appearance", "", "Home layout", "Sections"][n],
            alt: `Former onboarding step ${n} of 7, now optional and found in settings`,
          })),
          caption: "Four of the setup steps a new user no longer has to get through.",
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
            { term: "Not launched", detail: "It's a tested beta APK. There are no public users yet." },
            { term: "Recovery is host-tested", detail: "The 70 failures are simulated on a computer. A real power cut on a real device still needs testing." },
            { term: "Manual entry", detail: "Automatic bank sync is a future idea, not a feature." },
          ],
        },
      ],
    },
  ],
};
