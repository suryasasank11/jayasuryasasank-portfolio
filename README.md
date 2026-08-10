# Jaya Surya Sasank Tumuluri — Portfolio

Premium personal portfolio. Next.js 15 (App Router) · TypeScript · Tailwind CSS v4 · Framer Motion · lucide-react · next-themes.

## Quick start

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

## Make it yours (3 steps)

1. **Resume** — replace `public/resume.pdf` with your real resume. All download buttons already point to it.
2. **Links** — in `src/data/projects.ts` and `src/data/certifications.ts`, swap the placeholder `github`/`link` values for real repo and credential URLs.
3. **Deploy** — push to GitHub and import into Vercel. Zero config needed.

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
