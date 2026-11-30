# Aarush Roy — Software Engineer & CS Portfolio (`aarush-roy-portfolio`)

Personal portfolio and developer dashboard for **Aarush Roy**, B.Tech in Computer Science and Engineering (Core) student at **Kalinga Institute of Industrial Technology (KIIT)**.

- **Primary Production URL (Vercel)**: [`https://portfolio-phi-rosy-naxk1nm8m0.vercel.app/`](https://portfolio-phi-rosy-naxk1nm8m0.vercel.app/)
- **GitHub Pages Mirror**: [`https://aarushroy2007.github.io/portfolio/`](https://aarushroy2007.github.io/portfolio/)
- **Source Repository**: [`https://github.com/Aarushroy2007/portfolio`](https://github.com/Aarushroy2007/portfolio)

---

## 1. Overview & Features

- **Dual-Profile GitHub REST API Integration**: Automatically retrieves, paginates (`per_page=100`), deduplicates (by `full_name`), and classifies all 20 public repositories from both [`@Aarushroy2007`](https://github.com/Aarushroy2007) and [`@Rikverse`](https://github.com/Rikverse) while preserving original owner attribution.
- **Verified Project Classification**: Organizes repositories into `LIVE`, `WORKING`, `IN DEVELOPMENT`, `EXPERIMENTAL`, and `ARCHIVED` tiers, prioritizing verified HTTP 200 live deployments (`Mausam — Smart Weather Intelligence Platform`, `Athenaeum Digital Library System`, `Remix AI Concept Lab`, `Aarush Roy — Personal Developer Portfolio`, `Roy Family Tree & Lineage Visualizer`) and functional working builds (`FlowPilot`, `AI Agent Workflow Platform`, `Operon`, `CodeLens`) in the Featured Projects showcase.
- **Live LeetCode Statistics Dashboard**: Displays real problem-solving metrics (`95` solved: `32 Easy`, `52 Medium`, `11 Hard`, `56.3%` acceptance rate across `215` submissions, `54` active days, `12`-day max streak, and `50 Days Badge 2026`) for [`@Aarush2025`](https://leetcode.com/u/Aarush2025/).
- **Interactive Academic Timeline**: Chronological 5-stage Education Journey from Anandamarg, Tarakeswar (`2010–2013`), Kendriya Vidyalaya, Tarakeswar (`2013–2016`), Gospel Home School, Rishra (`2016–2023`), and Vivekananda Academy, Serampore (`2023–2025`) to KIIT (`B.Tech CSE (Core), currently pursuing`).
- **Editorial Design & Layered Background System**:
  - **Typography**: `Space Grotesk` (display), `Inter` (body), and `JetBrains Mono` (labels) with fluid `clamp()` sizing.
  - **6-Layer Lightweight Background System (`src/components/LayeredBackground.tsx`)**: Base vertical gradient canvas, slow `48s–56s` transform-only ambient radial glows, radial-masked `1px` dot grid + `3.5%` film grain, RAF-driven desktop cursor spotlight (`useMotionValue` + `useSpring`), section-reactive color mood transitions, and top/bottom edge vignette maintaining `>= 4.5:1` WCAG AA contrast in both dark (`#0a0b10`) and light (`#f6f5f1`) themes.
  - **Floating Cursor Target (`src/components/CursorFloatingTarget.tsx`)**: Spring-driven 3-layer corner-bracket cursor target over project and repository cards on fine-pointer desktop viewports.

---

## 2. Tech Stack

- **Framework**: React 19 + TypeScript + Vite 6
- **Styling**: Tailwind CSS v4 + CSS custom property design tokens (`src/index.css`)
- **Scroll Animation**: GSAP 3 + ScrollTrigger (`src/animations/`)
- **Micro-Interactions**: `motion/react` (mobile menu drawer, theme toggle, floating cursor target, and background cursor spotlight)
- **Icons**: `lucide-react`

---

## 3. Getting Started Locally

```bash
# 1. Install dependencies
npm install

# 2. Start the development server on port 3000
npm run dev

# 3. Type-check with TypeScript
npm run lint

# 4. Build for production (Vercel root base '/')
npm run build

# 5. Build for GitHub Pages ('/portfolio/' base)
GITHUB_PAGES=true npm run build
```

---

## 4. How to Edit Content in `src/data/`

All portfolio copy, curated projects, academic records, skills, and placeholder slots are stored in `src/data/` and decoupled from UI components:

| File | Purpose |
| :--- | :--- |
| `src/data/personal.ts` | Name, role, degree, KIIT affiliation, verified contact links, About narrative, and coding milestones. |
| `src/data/education.ts` | Chronological 5-stage education history (Anandamarg, Kendriya Vidyalaya, Gospel Home School, Vivekananda Academy, KIIT). |
| `src/data/skills.ts` | Categorized engineering stack across **01 / Comfortable with**, **02 / Currently learning**, and **03 / Exploring**. |
| `src/data/featuredProjects.ts` | Curated Featured Projects manifest (`CURATED_FEATURED_PROJECTS`) mapping verified live URLs and architecture highlights to `@Aarushroy2007` and `@Rikverse` repositories. |
| `src/data/leetcode.ts` | Verified LeetCode GraphQL snapshot and configuration for `@Aarush2025`. |
| `src/data/codingStats.ts` | Top-level 4 coding statistic cards (Problems Solved, Core Languages, Topics Explored, Coding Milestones). |
| `src/data/achievements.ts` | Academic, technical, and certification entries. Unfilled slots use the explicit `[ADD: ...]` format so no facts are fabricated. |
