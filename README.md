# Aarush Roy — Software Engineer & CS Portfolio (`aarush-roy-portfolio`)

Personal portfolio and developer dashboard for **Aarush Roy**, B.Tech in Computer Science and Engineering (Core) student at **Kalinga Institute of Industrial Technology (KIIT)**.

---

## 1. Overview & Features

- **Dual-Profile GitHub REST API Integration**: Automatically retrieves, paginates, deduplicates (by `full_name`), and classifies public repositories from both [`@Aarushroy2007`](https://github.com/Aarushroy2007) and [`@Rikverse`](https://github.com/Rikverse).
- **Verified Project Classification**: Organizes repositories into `LIVE`, `WORKING`, `IN DEVELOPMENT`, and `ARCHIVED` tiers, prioritizing verified HTTP 200 live deployments (`FlowPilot`, `Birthday Interactive Web Experience`, `Project Horizon`) and functional working builds in the Featured Projects showcase.
- **Live LeetCode Statistics Dashboard**: Displays real problem-solving metrics, difficulty distribution (Easy / Medium / Hard), language breakdown, monthly submission cadence, recent accepted solutions, and earned badges for [`@Aarush2025`](https://leetcode.com/u/Aarush2025/).
- **Interactive Academic Timeline**: Chronological 5-stage Education Journey from Anandamarg, Kendriya Vidyalaya Tarakeswar, Gospel Home School Rishra, and Vivekananda Academy Serampore to KIIT.
- **Editorial Design & Motion Architecture**:
  - **Typography**: `Space Grotesk` (display), `Inter` (body), and `JetBrains Mono` (labels) with fluid `clamp()` sizing.
  - **Three Signature GSAP + ScrollTrigger Moments**:
    1. Hero text mask reveal (`yPercent: 108 -> 0`).
    2. Desktop-only (`>= 1024px`) pinned horizontal-scroll project gallery (with instant toggle to Bento Grid and automatic `gsap.matchMedia()` fallback on mobile/tablet).
    3. Scroll-drawn vertical timeline progress line (`scaleY: 0 -> 1`).
  - **Motion Library**: `motion/react` used exclusively for the mobile navigation drawer and theme toggle transition.
  - **Accessibility & Dual Theme**: WCAG AA (`>= 4.5:1`) contrast in both dark obsidian (`#0a0b10`) and warm off-white (`#f6f5f1`) themes, synchronous flash-free theme hydration in `index.html`, Skip-to-Content link, keyboard focus trap in mobile navigation, and `prefers-reduced-motion` support.

---

## 2. Tech Stack

- **Framework**: React 19 + TypeScript + Vite 6
- **Styling**: Tailwind CSS v4 + CSS custom property design tokens (`src/index.css`)
- **Scroll Animation**: GSAP 3 + ScrollTrigger (`src/animations/`)
- **Micro-Interactions**: `motion/react` (mobile menu drawer & theme toggle)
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

# 4. Build for production
npm run build
```

---

## 4. How to Edit Content in `src/data/`

All portfolio copy, curated projects, academic records, skills, and placeholder slots are stored in `src/data/` and decoupled from UI components:

| File | Purpose |
| :--- | :--- |
| `src/data/personal.ts` | Name, role, degree, KIIT affiliation, contact links, About narrative, and coding milestones. |
| `src/data/education.ts` | Chronological 5-stage education history (Anandamarg, Kendriya Vidyalaya, Gospel Home School, Vivekananda Academy, KIIT). |
| `src/data/skills.ts` | Categorized engineering stack across Programming Languages, Frontend, Backend & Database (`Node.js`, `Rust`, `React`, `SQL`), and Tools. |
| `src/data/featuredProjects.ts` | Curated Featured Projects manifest (`CURATED_FEATURED_PROJECTS`) mapping verified live URLs and architecture highlights to `@Aarushroy2007` and `@Rikverse` repositories. |
| `src/data/leetcode.ts` | Verified LeetCode GraphQL snapshot and configuration for `@Aarush2025`. |
| `src/data/codingStats.ts` | Top-level 4 coding statistic cards (Problems Solved, Core Languages, Topics Explored, Coding Milestones). |
| `src/data/achievements.ts` | Academic, technical, and certification entries. Unfilled slots use the explicit `[ADD: ...]` format so no facts are fabricated. |

You can also edit data directly in the browser via the **Customize** studio modal and click **Copy JSON Config** to paste updated values back into `src/data/`.

---

## 5. Deployment Notes

- Build output is generated in `dist/` via `npm run build`.
- Compatible with static hosts (Vercel, Netlify, Cloudflare Pages, GitHub Pages).
- No private API keys are required in client code; GitHub repositories are fetched via public REST endpoints with `localStorage` caching (`30 min` TTL) and graceful offline fallback.
