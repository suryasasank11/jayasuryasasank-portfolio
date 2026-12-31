# Jaya Surya Sasank Tumuluri — Portfolio

Premium personal portfolio. Next.js 15 (App Router) · TypeScript · Tailwind CSS v4 · Framer Motion · lucide-react · next-themes.

## Quick start

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

## Pages

- `/` — the animated single page: hero, measured results, about, experience, projects (with filters), research, skills, resumes, certifications, education, contact.
- `/projects/<slug>` — one case study per project, built from `src/data/projects/*.ts`. Each block type (text, points, flow, bars, table, shots, compare) is rendered by `src/components/case-study/BlockView.tsx`.

Fonts are self-hosted in `src/fonts` (licenses alongside), so builds don't need a font CDN.

## Make it yours

1. **Resumes** — the three PDFs live in `public/resumes`. `/resume.pdf` is a copy of the AI Engineer one, kept so old links work.
2. **Credential links** — add a `url` to an entry in `src/data/certifications.ts` and a button appears; without one, nothing is rendered.
3. **Portrait** — replace `public/images/portrait.jpg`.
4. **Deploy** — push to GitHub and import into Vercel. Zero config needed.

## Architecture: everything is data

All content lives in `src/data/` — components never hardcode content. To add a future
project, internship, publication, or certification, append one object to the matching array:

| File | Drives |
|---|---|
| `site.ts` | name, headline, contacts, nav, hero stats, floating badges, marquee |
| `about.ts` | About bento cards |
| `education.ts` / `experience.ts` | Timeline sections (shared `Timeline` component) |
| `projects.ts` | Project bento grid (set `span` 3–7 for card width, `featured` for the flagship badge) |
| `research.ts` | IEEE publication card |
| `certifications.ts` | Certification cards |
| `skills.ts` | Skill groups, bars, and clouds |

New section types (blog, talks, achievements) follow the same pattern: add a data file,
compose `Section` + `Reveal` + `SpotlightCard`, drop it into `page.tsx`, and append the
label to `site.navLinks`.

## Component map

```
src/components/
├── backdrop/   Backdrop (aurora blobs, starfield canvas, noise, mouse spotlight), Cursor
├── nav/        Navbar (glass pill, hide-on-scroll, active section), ThemeToggle, CommandPalette (⌘K)
├── sections/   Hero, Marquee, About, Education, Experience, Timeline, Projects,
│               Research, Certifications, Skills, Contact, Footer
└── ui/         Reveal, Section, SpotlightCard, Magnetic, Counter, TypingText,
                ScrollProgress, Loader, Toast, Konami
```

## Built-in details

- Dark mode by default, light toggle (`next-themes`, no flash)
- ⌘K / Ctrl-K command palette with keyboard navigation
- Magnetic buttons, per-card spotlight hover, animated gradient borders
- Scroll progress bar, hide-on-scroll glass navbar with active-section indicator
- Typing-effect headline, animated stat counters, animated skill bars
- Infinite tech marquee (pauses on hover), floating tech badges, orbiting avatar rings
- Konami-code easter egg (↑↑↓↓←→←→BA)
- `prefers-reduced-motion` respected everywhere; custom cursor only on fine pointers
- JSON-LD Person schema, Open Graph metadata, semantic landmarks, focus-visible styles

## Wiring the contact form to a real backend

The form currently opens the visitor's mail client. To switch to an API
(Resend, Formspree, a route handler), replace the `onSubmit` in
`src/components/sections/Contact.tsx`.
