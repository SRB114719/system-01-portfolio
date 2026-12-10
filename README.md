# SYSTEM / 01 — Engineering Portfolio

Personal engineering workstation and portfolio for **Shrau** — Computer Engineering student focused on **Quality Engineering** and **Data Engineering**.

Built with a restrained dark-forest terminal aesthetic (`#0B0F0E`, `#111917`, `#7FE3B3`, `#F5B041`), accessible keyboard-first navigation, an interactive read-only shell, and a procedural Three.js wireframe terrain with automatic mobile and `prefers-reduced-motion` fallbacks.

---

## Tech Stack

- **Framework**: Next.js 16 (App Router, TypeScript)
- **Styling**: Tailwind CSS v4 + `Inter` & `JetBrains Mono` (`next/font/google`)
- **3D & Motion**: Three.js, React Three Fiber, Drei, Framer Motion
- **Icons**: Lucide React

---

## Routes & Architecture

| Route | Purpose |
| :--- | :--- |
| `/` | Hero with 3D wireframe terrain, ASCII identity, interactive terminal, optional workstation explorer, and featured modules |
| `/projects` | Filterable archive of published engineering systems (`ALL`, `Quality Engineering`, `Data Engineering`, `Other`) |
| `/projects/[slug]` | Statically generated technical case studies (`published: true` only; drafts return `404`) |
| `/skills` | Interactive capability matrix with practical usage context |
| `/about` | Engineering philosophy and vertical education/engineering timeline |
| `/resume` | Role-targeted Quality Engineering & Data Engineering resume tracks with print/save-as-PDF preview |
| `/contact` | Direct channels, one-click email copy, and client-validated `mailto:` quick composer |

---

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the workstation locally.

### Quality Checks

```bash
npm run lint
npm run build
```

---

## Publishing New Projects

All project entries are managed in [`src/data/projects.ts`](./src/data/projects.ts).

1. Add a new `Project` object to the `projects` array with a unique `slug`.
2. Fill in `title`, `category` (`"Quality Engineering" | "Data Engineering" | "Other"`), `description`, `technologies`, `status` (`"In Progress" | "Completed"`), and optional case-study fields (`problem`, `objectives`, `architecture`, `challenges`, `results`, `github`).
3. Set `published: true` to include it in `/projects` and generate `/projects/[slug]` (entries with `published: false` remain hidden and return `404`).
4. Set `featured: true` (alongside `published: true`) to surface it in the `01 // FEATURED_MODULES` section on the home page.

---

## Uploading Resume PDFs

Place PDF files in `public/resume/` using these exact filenames:

- `public/resume/shrau-qe-resume.pdf` (Quality Engineering track)
- `public/resume/shrau-de-resume.pdf` (Data Engineering track)

The `/resume` route automatically detects uploaded PDFs and enables direct downloads, while keeping a print/save-as-PDF preview available at all times.
