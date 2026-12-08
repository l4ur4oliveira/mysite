<div align="center">
  <div style="background-color: #0E0E0E; padding: 14px 24px; border-radius: 12px; display: inline-block;">
    <img src="public/logo-lauoliveira.svg" alt="Laura de Oliveira" width="200" />
  </div>

  <p><strong>Personal website, portfolio, blog, and printable résumé — built with Astro and Tailwind CSS.</strong></p>

  <p>
    <img src="https://img.shields.io/badge/astro-7-BC52EE?logo=astro&logoColor=white" alt="Astro 7" />
    <img src="https://img.shields.io/badge/tailwind-4-06B6D4?logo=tailwindcss&logoColor=white" alt="Tailwind CSS 4" />
    <img src="https://img.shields.io/badge/react-19-61DAFB?logo=react&logoColor=black" alt="React 19" />
    <img src="https://img.shields.io/badge/typescript-5.9-3178C6?logo=typescript&logoColor=white" alt="TypeScript 5.9" />
  </p>

  <a href="#-features">Features</a> •
  <a href="#-routes--content">Routes & Content</a> •
  <a href="#-getting-started">Getting Started</a> •
  <a href="#-project-structure">Project Structure</a> •
  <a href="#-tech-stack">Tech Stack</a>

</div>

My personal corner of the Internet — a fast, content-driven site bringing together my background in software engineering and leadership, featured projects, technical articles, and print-ready résumé variants.

🌐 [**Visit Live Site**](https://www.oliveilaura.com.br)

---

## ✨ Features

| Feature | Description |
| --- | --- |
| **🎨 Animated Hero** | Staggered entrance animations, floating avatar, and custom background styling |
| **💼 About & Experience** | Markdown-driven career and education overview with direct link to the full résumé |
| **🧩 Project Showcase** | Responsive card grid with interactive detail modals (goals, stack tags, previews, and links) |
| **✍️ Blog / Posts** | Markdown articles grouped by year, with show-more toggle on the homepage and dedicated post pages |
| **📄 Printable Résumé** | Multiple résumé variants generated from Markdown with print-optimized CSS and download button |
| **🌗 Light & Dark Theme** | Automatic OS color-scheme detection with manual toggle persisted in `localStorage` |
| **🕹️ Easter Egg (`/favorites`)** | Konami Code listener (`↑ ↑ ↓ ↓ ← → ← → B A`) with a live key-progress tray leading to a hidden favorites page |
| **🔍 SEO & Analytics** | Open Graph / Twitter cards, dynamic sitemap, `robots.txt`, IndieAuth `Link` headers, and Vercel Analytics & Speed Insights |

---

## 🗺️ Routes & Content

All content lives as Markdown files inside `src/content/` and is compiled at build time into static pages:

| Route | Source | Purpose |
| --- | --- | --- |
| `/` | `src/pages/index.astro` | Homepage (Hero, About, Projects, Posts, Contact) |
| `/posts/[slug]` | `src/content/posts/*.md` | Individual blog posts |
| `/resume` | `src/content/resume.md` | Default résumé (PT-BR) |
| `/resume/[variant]` | `src/content/resume-*.md` | Résumé variants (`en`, `em`, `em-en`) — excluded from sitemap & search crawlers |
| `/favorites` | `src/content/favorites.md` | Hidden favorites page (games, music, anime) unlocked via Konami Code |
| `404` | `src/pages/404.astro` | Custom not-found page |

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** (LTS recommended) and **npm**

### Installation

```bash
# Clone the repository
git clone git@github.com:l4ur4oliveira/mysite.git
cd mysite

# Install dependencies
npm install

# Start the development server
npm run dev
```

Open [http://localhost:4321](http://localhost:4321) in your browser.

### Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start local development server (`localhost:4321`) |
| `npm run build` | Build production static site to `./dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint and Astro type checks (`eslint . && astro check`) |
| `npm run lint:eslint` | Run ESLint across the repository |
| `npm run lint:ts` | Run Astro & TypeScript diagnostics (`astro check`) |
| `npm run lint:fix` | Auto-fix ESLint issues |
| `npm run astro ...` | Run Astro CLI commands (e.g. `astro add`, `astro --help`) |

---

## 📁 Project Structure

```text
my-site/
├── public/
│   ├── thumbs/                       # Thumbnails for projects, posts, and favorites
│   ├── logo-lauoliveira.svg          # Navbar brand wordmark
│   ├── olive-leaf.svg                # Favicon and footer emblem
│   ├── robots.txt                    # Crawler rules (hides /favorites and /resume/* variants)
│   └── social-preview.jpg            # Open Graph / Twitter social preview image
├── src/
│   ├── components/
│   │   ├── BaseHead.astro            # Meta tags, SEO, analytics, and theme initialization
│   │   ├── Hero.astro                # Hero section with staggered intro and avatar
│   │   ├── HeroBackground.astro      # Decorative hero background
│   │   ├── Navbar.astro              # Responsive navbar, and theme toggle
│   │   ├── ProjectCard.astro         # Project card item
│   │   ├── ProjectModal.astro        # Project details modal
│   │   └── SEO.astro                 # Open Graph and Twitter metadata
│   ├── content/
│   │   ├── posts/                    # Blog articles in Markdown
│   │   ├── about-and-work.md         # Experience and education content
│   │   ├── favorites.md              # Favorites page items
│   │   ├── hero.md                   # Hero bio and avatar config
│   │   ├── projects.md               # Projects catalog
│   │   └── resume*.md                # Résumé variants (resume.md, resume-en.md, etc)
│   ├── lib/
│   │   └── format-date.ts            # Date formatting helpers for posts
│   ├── pages/
│   │   ├── posts/[slug].astro        # Dynamic blog post pages
│   │   ├── resume/[...variant].astro # Dynamic résumé pages
│   │   ├── 404.astro                 # Custom 404 page
│   │   ├── favorites.astro           # Favorites page
│   │   └── index.astro               # Main landing page
│   └── styles/
│       └── global.css                # Tailwind v4 theme tokens, fonts, and custom animations
├── astro.config.mjs
├── eslint.config.js
├── package.json
├── tsconfig.json
└── vercel.json
```

---

## 🛠 Tech Stack

- **Framework:** [Astro 7](https://astro.build/) + [React 19](https://react.dev/) integration
- **Styling:** [Tailwind CSS 4](https://tailwindcss.com/) (`@tailwindcss/vite`) with `Oxygen Mono` & `Open Sans`
- **Icons & Markdown:** [Phosphor Icons](https://phosphoricons.com/) (`phosphor-astro`) and [`marked`](https://marked.js.org/)
- **SEO & Hosting:** `@astrojs/sitemap`, Vercel hosting, `@vercel/analytics`, and `@vercel/speed-insights`
- **Tooling:** TypeScript, ESLint (`eslint-plugin-astro`), Prettier, and `@astrojs/check`

---

<div align="center">
  Made with 💚 by <a href="https://github.com/l4ur4oliveira">Laura de Oliveira</a>
</div>
