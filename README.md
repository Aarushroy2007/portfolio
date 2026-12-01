# Aarush Roy — Software Engineer & CS Portfolio (`aarush-roy-portfolio`)

Personal portfolio and multi-page engineering ledger for **Aarush Roy**, B.Tech in Computer Science and Engineering (Core) student at **Kalinga Institute of Industrial Technology (KIIT)**.

- **Primary Production URL (Vercel)**: [`https://portfolio-phi-rosy-naxk1nm8m0.vercel.app/`](https://portfolio-phi-rosy-naxk1nm8m0.vercel.app/)
- **GitHub Pages Static Mirror**: [`https://aarushroy2007.github.io/portfolio/`](https://aarushroy2007.github.io/portfolio/)
- **Source Repository**: [`https://github.com/Aarushroy2007/portfolio`](https://github.com/Aarushroy2007/portfolio)

---

## 1. Multi-Page Architecture & Route List

The portfolio is structured as a multi-page React Router application with route-level code splitting (`React.lazy` + `Suspense`), per-route SEO metadata (`title`, `description`, `og:*`, `twitter:*`, and `rel="canonical"`), and a short ~350ms accent page wipe:

| Route | Component | Description |
| :--- | :--- | :--- |
| `/` | `src/pages/HomePage.tsx` | Editorial Hero, short About intro, 3 featured-project teasers, compact skills strip, 6 directory teaser cards, marquee strip, and Contact CTA. |
| `/about` | `src/pages/AboutPage.tsx` | Asymmetric two-column layout with sticky index labels: About & KIIT academic profile (`01`), Education Ledger (`02`), Categorized Technical Stack (`03`), and Development Journey Timeline (`04`). |
| `/projects` | `src/pages/ProjectsPage.tsx` | Full-width alternating editorial rows for all 9 curated featured projects with category filtering (`LIVE`, `WORKING`) and architectural blueprint previews. |
| `/projects/:slug` | `src/pages/ProjectDetailPage.tsx` | Dedicated case-study page for each project (`sih`, `digital-library`, `flow-pilot`, `data-forge`, `wcc-coders`, `operon`, `tiral`, `portfolio`, `roy-family-wheel`) with live/source links, architecture breakdown, and previous/next project navigation. |
| `/github` | `src/pages/GitHubPage.tsx` | Dual-profile GitHub dashboard (`@Aarushroy2007` and `@Rikverse`), 12-month contribution heatmap, and searchable 20-repository archive with language, account, and status filters. |
| `/leetcode` | `src/pages/LeetCodePage.tsx` | Terminal/ledger analytics for `@Aarush2025` (`95` solved: `32 Easy`, `52 Medium`, `11 Hard`, `56.3%` acceptance rate, segmented difficulty bars, 23 DSA topic tags, languages, badges, and milestones). |
| `/achievements` | `src/pages/AchievementsPage.tsx` | Ledger table of academic, technical, competition, hackathon, and certification records with category filter and accessible certificate preview lightbox. |
| `/contact` | `src/pages/ContactPage.tsx` | Oversized Instrument Serif direct email link (`aarushroy2023@gmail.com`), one-click clipboard copy, verified profile cards, and interactive message composer. |
| `*` | `src/pages/NotFoundPage.tsx` | Custom 404 page with recovery links to `/` and `/projects`. |

---

## 2. Visual Theme & Semantic Tokens ("Graphite & Acid" / "Paper")

Defined in `src/index.css` and exposed to Tailwind CSS v4 via `@theme inline`. Components use semantic token utilities exclusively (zero hard-coded hex values in components):

| Semantic Token / Utility | Dark Default ("Graphite & Acid") | Light Theme ("Paper") | Purpose |
| :--- | :--- | :--- | :--- |
| `bg-canvas` (`--bg-canvas`) | `#0d0d0f` | `#f2f0e8` | Page background canvas |
| `bg-surface` (`--bg-surface`) | `#151518` | `#fbfaf6` | Primary card and ledger surface |
| `bg-raised` (`--bg-raised`) | `#1d1d21` | `#e9e6dc` | Elevated interactive or code surface |
| `border-hairline` (`--border-hairline`) | `rgba(255, 255, 255, 0.09)` | `rgba(13, 13, 15, 0.12)` | Crisp `1px solid` architectural grid hairlines |
| `text-ink` (`--text-ink`) | `#f2f1ec` | `#121212` | Primary high-contrast foreground text |
| `text-muted` (`--text-muted`) | `#a1a19a` | `#55554f` | Secondary metadata and body prose |
| `bg-accent` (`--bg-accent`) | `#c8ff3d` | `#b6f01f` | Acid-lime accent fills, rules, and highlights |
| `text-on-accent` (`--text-on-accent`) | `#0d0d0f` | `#121212` | High-contrast text placed on `bg-accent` fills |
| `text-accent-text` (`--text-accent`) | `#c8ff3d` | `#3f6b00` | Accent links, kickers, and italic serif words (≥ 4.5:1 contrast in both themes; lime is never used as small text on light backgrounds) |
| `bg-ember` / `text-ember` (`--accent-ember`) | `#ff6a3d` | `#d94a1a` | Rare warm status dot and secondary highlight |

### Typography (Self-Hosted via Fontsource)
- **Display**: `Instrument Serif` (`@fontsource/instrument-serif`, regular `400` + `italic` for one emphasized word per heading, preloaded in `index.html`)
- **Body**: `Inter Variable` (`@fontsource-variable/inter`)
- **Mono**: `JetBrains Mono Variable` (`@fontsource-variable/jetbrains-mono`, uppercase labels with `+0.08em` tracking and `tabular-nums`)

---

## 3. Vercel API Routes vs. GitHub Pages Mirror Limitation

### Vercel Serverless Endpoints (`api/`)
When deployed on **Vercel** (`https://portfolio-phi-rosy-naxk1nm8m0.vercel.app/`):
1. **`api/repos.ts` (`/api/repos`)**:
   - Server-side proxy that fetches both `@Aarushroy2007` and `@Rikverse` profiles and all public repositories (`per_page=100` pagination).
   - Uses optional `process.env.GITHUB_TOKEN` on Vercel to raise GitHub REST API rate limits from 60 req/hr to 5,000 req/hr.
   - Cached at the Vercel edge for 10 minutes (`Cache-Control: public, s-maxage=600, stale-while-revalidate=3600`).
2. **`api/leetcode.ts` (`/api/leetcode`)**:
   - Server-side proxy that queries `https://leetcode.com/graphql` for the fixed username `Aarush2025`.
   - Returns solved counts, global ranking, submission calendar, languages, DSA topic tags, badges, and recent accepted submissions.
   - Cached at the Vercel edge for 1 hour (`Cache-Control: public, s-maxage=3600, stale-while-revalidate=86400`).

### GitHub Pages Mirror Limitation (`https://aarushroy2007.github.io/portfolio/`)
- **No `/api/*` Runtime**: GitHub Pages is a static file host (`GITHUB_PAGES=true`, `base: '/portfolio/'`) and does **not** execute Vercel serverless functions in `api/`.
- **Automatic Fallback Behavior**:
  - **GitHub data (`src/services/githubApi.ts`)**: When `/api/repos` returns `404` or non-JSON on GitHub Pages, the client automatically falls back to direct browser requests against `https://api.github.com` (with 30-minute `localStorage` caching), and if rate-limited or offline, falls back to the verified 20-repository snapshot in `src/data/featuredRepos.ts`.
  - **LeetCode data (`src/services/leetcodeApi.ts`)**: Because `https://leetcode.com/graphql` blocks direct browser CORS requests and `/api/leetcode` is absent on GitHub Pages, the client immediately falls back to the verified GraphQL snapshot in `src/data/leetcode.ts` (badged in the UI as `"Verified Snapshot (Aarush2025)"`).

---

## 4. Tech Stack & Build Configuration

- **Bundler**: Vite `^8.3.0` (`vite.config.ts` with vendor chunk splitting for `vendor-react`, `vendor-gsap`, and `vendor-motion`, plus `copy-unbundled-src-assets`)
- **UI & Routing**: React `^19.0.1`, TypeScript `^7.0.2`, React Router DOM `^7.18.7`
- **Styling**: Tailwind CSS `^4.3.3` (`@tailwindcss/vite`)
- **Animation**: GSAP `^3.15.1` (`ScrollTrigger`) + Motion `^12.23.24` (`motion/react`)
- **Icons**: `lucide-react` `^0.546.0`

```bash
# 1. Install dependencies
npm install

# 2. Start the development server on port 3000
npm run dev

# 3. Type-check with TypeScript
npm run lint

# 4. Build for production (Vercel root base '/')
npm run build

# 5. Build for GitHub Pages static mirror ('/portfolio/' base)
GITHUB_PAGES=true npm run build
```

---

## 5. How to Edit Content in `src/data/`

All portfolio copy, curated projects, academic records, skills, and placeholder slots live in `src/data/` and are decoupled from presentation components:

| File | How to Edit |
| :--- | :--- |
| `src/data/personal.ts` | Update `defaultPersonalData` for name, role, degree, KIIT affiliation, contact email (`aarushroy2023@gmail.com`), external profile URLs, About narrative, and coding milestones. |
| `src/data/education.ts` | Edit `defaultEducationHistory` (`EducationEntry[]`). Set the optional `hidden: true` flag on any entry (such as the earliest foundation schooling entries `edu-anandamarg` and `edu-kv-tarakeswar`) to hide it from the default timeline view without deleting data. Visitors can still click **Show Early Schooling (+2)** to inspect hidden entries. |
| `src/data/skills.ts` | Edit `defaultSkillCategories` across **01 / Comfortable with**, **02 / Currently learning**, and **03 / Exploring**. |
| `src/data/featuredProjects.ts` | Edit `CURATED_FEATURED_PROJECTS` to update project summaries, architecture highlights, technologies, WebP preview images (`/src/assets/images/*.webp`), and `KNOWN_VERIFIED_DEPLOYMENTS`. Route slugs for `/projects/:slug` are derived automatically via `getProjectSlug(fullName)`. |
| `src/data/featuredRepos.ts` | Contains the verified 20-repository fallback snapshot across `@Aarushroy2007` and `@Rikverse` used when offline or rate-limited. |
| `src/data/leetcode.ts` | Update `VERIFIED_LEETCODE_DATA` when refreshing the static fallback snapshot for `@Aarush2025`. |
| `src/data/codingStats.ts` | Edit `defaultCodingStats` for top-level summary cards. |
| `src/data/achievements.ts` | Edit `defaultAchievements` and `defaultTimeline`. Unfilled certificate or competition slots use the explicit `[ADD: ...]` format with `isPlaceholder: true` so no facts are fabricated. Replace `[ADD: ...]` and set `isPlaceholder: false` as new certificates are earned. |

---

## 6. Portrait Image Assets (`src/assets/images/aarush-roy*.webp`)

The Hero (`src/sections/Hero.tsx`), Home Bento About card (`src/pages/HomePage.tsx`), and About introduction (`src/sections/About.tsx`) load the 4:5 portrait from:

- `src/assets/images/aarush-roy.webp` (`1200x1500` WebP, 4:5 aspect ratio, under `150 KB`, EXIF metadata stripped)
- `src/assets/images/aarush-roy-600.webp` (`600x750` WebP, 4:5 aspect ratio, under `150 KB`, EXIF metadata stripped)

> **Note**: When replacing or updating your portrait photo, keep the exact file paths (`src/assets/images/aarush-roy.webp` at `1200x1500` and `src/assets/images/aarush-roy-600.webp` at `600x750`), encode as WebP under `150 KB`, and strip EXIF metadata (`convert input.jpg -auto-orient -strip -resize 1200x1500^ -gravity North -extent 1200x1500 -quality 82 src/assets/images/aarush-roy.webp`).

