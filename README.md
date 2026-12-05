# Abdul Khaliq: Portfolio

A dark, teal-accented frontend portfolio built with **React 19, TypeScript, Tailwind CSS v4, Framer Motion and Lucide React** (Vite).

## Run it

```bash
npm install
npm run dev        # development at http://localhost:5173
npm run check      # type-check + production build
npm run preview    # preview the production build
```

Requires Node 20 or newer.

## Deploy (Vercel)

Import the repository on Vercel. It detects Vite automatically (build command `npm run build`, output `dist`). The site uses hash routes (`#/projects`), so no rewrite rules are needed.

## What is on the site

- **Home**: hero, a door-inspired entrance to the project archive (no project names are shown here), skills, development tools, a short journey, about and contact.
- **Project archive** (`#/projects`): one numbered card per project (PROJECT 01, 02, ...) with a description, the technologies used, a live demo link and a GitHub link. It can be refreshed or bookmarked directly.
- **Development tools**: VS Code, Git, GitHub and Vercel in their own section, separate from the technical skills.
- **Contact**: clickable email, phone, WhatsApp, Instagram and GitHub links. There is no contact form.
- No intro loader, no italics, no custom cursor.

## Adding a project

Append one object to `ALL_PROJECTS` in `src/data/projects.ts`. The archive, the numbering and the "Used in N projects" counts in Skills all update by themselves. Entries with `published: false` stay in the file but are not shown.

**Screenshots (optional):** save an image named after the project `id` (for example `supermart.jpg`) in `src/assets/screenshots/`. It is bundled with the site and shown on the card automatically. Without a file the card shows a numbered tile. See `src/assets/screenshots/README.md` for the file names.

## Where things live

```
src/
  data/         profile (text + contact links), projects, skills, tools, journey  <- edit content here
  pages/        ProjectArchive
  sections/     Hero, Work (archive entrance), Skills, Tools, Journey, About, Contact, Footer
  components/   Navbar (single sticky header: logo, PORTFOLIO, menu button), Logo, ProjectCard, Button, SectionHeading, BrandIcons, ...
  animations/   Reveal, shared easing
  hooks/        useActiveSection, useMediaQuery, useLockBodyScroll
  lib/          route (hash router), cn
public/
  favicon.svg, favicon-32.png, apple-touch-icon.png, icon-*.png, og-image.png
  brand/        the AK logo as SVG: black on white (tile and square icon) and the plain black mark
```

## Brand

| Colour | Hex | Use |
| --- | --- | --- |
| Primary Aqua | `#27A390` | main accent: buttons, active states, important highlights |
| Warm White | `#EFEAE9` | text and headings |
| Warm Peach | `#D5A288` | occasional secondary detail, used sparingly |

The interface sits on a dark background. The AK logo is always shown as supplied: black on a clean white background (`src/components/Logo.tsx`, a vector trace of the original image). It is never placed in a coloured shape.

## Notes

- `prefers-reduced-motion` is respected.
- Production URL used for the canonical link and social image: `https://best-portfolio-plum.vercel.app/` (set in `index.html` and `src/data/profile.ts`). Change both if the domain changes.
