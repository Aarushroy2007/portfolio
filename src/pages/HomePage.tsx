import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  ArrowRight,
  Github,
  Code,
  Award,
  GraduationCap,
  FolderGit2,
  Mail,
} from "lucide-react";
import { Hero } from "../sections/Hero";
import { usePortfolioData } from "../hooks/usePortfolioData";
import { useGitHubData } from "../hooks/useGitHubData";
import { useLeetCodeData } from "../hooks/useLeetCodeData";
import { CURATED_FEATURED_PROJECTS } from "../data/featuredProjects";
import { academics } from "../data/academics";
import { resolveAssetUrl } from "../components/FeaturedGitHubProjectCard";
import {
  gsap,
  ScrollTrigger,
  registerGsapPlugins,
  prefersReducedMotion,
} from "../animations/gsapConfig";

export const HomePage: React.FC = () => {
  const { personal, achievements } = usePortfolioData();
  const { repositories } = useGitHubData();
  const { data: leetCodeData } = useLeetCodeData({ deferUntilIdle: true });
  const pageRef = useRef<HTMLDivElement>(null);
  const aboutThumbRef = useRef<HTMLImageElement>(null);
  const [thumbLoaded, setThumbLoaded] = useState(false);
  const [thumbError, setThumbError] = useState(false);

  useEffect(() => {
    if (
      aboutThumbRef.current?.complete &&
      aboutThumbRef.current?.naturalWidth > 0
    ) {
      setThumbLoaded(true);
    }
  }, []);

  useEffect(() => {
    const container = pageRef.current;
    if (!container) return;
    registerGsapPlugins();
    if (prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const blocks = container.querySelectorAll("[data-home-reveal]");
      blocks.forEach((block) => {
        gsap.fromTo(
          block,
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            ease: "power3.out",
            scrollTrigger: {
              trigger: block,
              start: "top 88%",
              toggleActions: "play none none none",
            },
          }
        );
      });

      const cards = container.querySelectorAll("[data-home-card]");
      if (cards.length > 0) {
        gsap.fromTo(
          cards,
          { y: 32, scale: 0.98, opacity: 0 },
          {
            y: 0,
            scale: 1,
            opacity: 1,
            duration: 0.72,
            stagger: 0.08,
            ease: "power3.out",
            scrollTrigger: {
              trigger: cards[0],
              start: "top 88%",
              toggleActions: "play none none none",
            },
          }
        );
      }
    }, container);

    ScrollTrigger.refresh();
    return () => ctx.revert();
  }, []);

  const photo600 = resolveAssetUrl(
    personal.aboutIntro?.photo600 || "/src/assets/images/aarush-roy-600.webp"
  );
  const photoAlt = personal.aboutIntro?.alt || `Portrait of ${personal.name}`;

  const liveProjectsList = CURATED_FEATURED_PROJECTS.map((project) => {
    const shortTitle = project.displayTitle.split("—")[0].trim();
    return {
      fullName: project.fullName,
      title: shortTitle,
    };
  });

  // Count non-placeholder achievements for plain-language description
  const activeMilestonesCount = achievements.filter(
    (a) => !a.isPlaceholder
  ).length;

  return (
    <div ref={pageRef}>
      {/* 1. Hero Section */}
      <Hero />

      {/* 2. 12-Column Bento Explore Directory (Mobile: 1 col in same order: About, Projects, GitHub, LeetCode, Achievements, Contact) */}
      <section
        id="explore"
        data-route-mood-section="explore"
        aria-labelledby="home-explore-heading"
        className="py-16 md:py-20 border-b border-hairline"
      >
        <div className="container-1200">
          <div data-home-reveal className="mb-10 pb-6 border-b border-hairline">
            <div className="mono-kicker text-xs text-accent-text font-semibold mb-2">
              DIRECTORY
            </div>
            <h2
              id="home-explore-heading"
              className="section-heading-fluid text-ink"
            >
              Explore{" "}
              <em className="italic text-accent-text font-normal">Portfolio</em>{" "}
              Sections
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Card 1: About (7 cols on desktop, includes small portrait crop) */}
            <Link
              to="/about"
              data-home-card
              className="group lg:col-span-7 card-interactive p-6 sm:p-8 flex flex-col justify-between gap-6 focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              <div className="flex items-center justify-between text-xs font-mono text-accent-text">
                <span>ABOUT</span>
                <GraduationCap className="w-4 h-4" aria-hidden="true" />
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center gap-5">
                {/* Small 4:5 Portrait Crop */}
                <div className="photo-frame-animated relative w-20 sm:w-24 aspect-4/5 rounded-xs border border-hairline bg-raised overflow-hidden shrink-0 flex items-center justify-center">
                  {(!thumbLoaded || thumbError) && (
                    <span className="font-display text-2xl text-accent-text select-none">
                      {personal.monogram}
                    </span>
                  )}
                  {!thumbError && (
                    <img
                      ref={aboutThumbRef}
                      src={photo600}
                      width={600}
                      height={750}
                      loading="lazy"
                      decoding="async"
                      alt={photoAlt}
                      onLoad={() => setThumbLoaded(true)}
                      onError={() => setThumbError(true)}
                      data-loaded={thumbLoaded ? "true" : "false"}
                      className="photo-reveal-img w-full h-full object-cover motion-reduce:transition-none"
                    />
                  )}
                </div>

                <div className="space-y-2 min-w-0">
                  <h3 className="text-3xl sm:text-4xl font-display text-ink group-hover:text-accent-text transition-colors leading-none">
                    About, Skills & Journey
                  </h3>
                  <p className="text-sm text-muted leading-relaxed">
                    My background as a B.Tech Computer Science student at KIIT
                    in Bhubaneswar, the languages and tools I work with, and my
                    learning timeline.
                  </p>
                  <div className="pt-1 font-mono text-xs font-semibold text-accent-text tabular-nums">
                    {academics.cgpa} {academics.cgpaLabel}
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-hairline flex items-center justify-between text-xs font-mono uppercase tracking-[0.08em] font-semibold text-ink group-hover:text-accent-text">
                <span>Read Biography & Stack</span>
                <ArrowUpRight
                  className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                  aria-hidden="true"
                />
              </div>
            </Link>

            {/* Card 2: Projects (5 cols, tall, listing the live project names from data with arrows) */}
            <Link
              to="/projects"
              data-home-card
              className="group lg:col-span-5 card-interactive p-6 sm:p-8 flex flex-col justify-between gap-6 focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs font-mono text-accent-text">
                  <span>PROJECTS</span>
                  <FolderGit2 className="w-4 h-4" aria-hidden="true" />
                </div>
                <h3 className="text-3xl sm:text-4xl font-display text-ink group-hover:text-accent-text transition-colors leading-none">
                  Live Web Projects
                </h3>
                <p className="text-sm text-muted leading-relaxed">
                  Selected web apps you can try right in the browser, with notes
                  on how each one was built.
                </p>

                {/* Live Project Names List from Data with Arrows */}
                <ul className="pt-2 divide-y divide-hairline border-t border-hairline">
                  {liveProjectsList.map((proj, idx) => (
                    <li
                      key={proj.fullName}
                      className="py-2 flex items-center justify-between gap-2 text-xs font-mono text-ink"
                    >
                      <span className="truncate">
                        <span className="text-muted tabular-nums mr-2">
                          0{idx + 1}
                        </span>
                        {proj.title}
                      </span>
                      <ArrowRight
                        className="w-3.5 h-3.5 text-accent-text shrink-0 transition-transform duration-150 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-3 border-t border-hairline flex items-center justify-between text-xs font-mono uppercase tracking-[0.08em] font-semibold text-ink group-hover:text-accent-text">
                <span>Browse All Projects</span>
                <ArrowUpRight
                  className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                  aria-hidden="true"
                />
              </div>
            </Link>

            {/* Card 3: GitHub (4 cols, big mono numeral = live repo count from data) */}
            <Link
              to="/github"
              data-home-card
              className="group lg:col-span-4 card-interactive p-6 sm:p-7 flex flex-col justify-between gap-5 focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs font-mono text-accent-text">
                  <span>GITHUB</span>
                  <Github className="w-4 h-4" aria-hidden="true" />
                </div>
                <div className="font-mono text-5xl sm:text-6xl font-semibold text-ink tabular-nums leading-none">
                  {String(repositories.length).padStart(2, "0")}
                </div>
                <h3 className="text-2xl sm:text-3xl font-display text-ink group-hover:text-accent-text transition-colors leading-none">
                  GitHub Repositories
                </h3>
                <p className="text-sm text-muted leading-relaxed">
                  Public code across @Aarushroy2007 and @Rikverse, with a
                  12-month push calendar and search filters.
                </p>
              </div>

              <div className="pt-3 border-t border-hairline flex items-center justify-between text-xs font-mono uppercase tracking-[0.08em] font-semibold text-ink group-hover:text-accent-text">
                <span>Open GitHub</span>
                <ArrowUpRight
                  className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                  aria-hidden="true"
                />
              </div>
            </Link>

            {/* Card 4: LeetCode (4 cols, big mono numeral = total solved from data/leetcode.ts) */}
            <Link
              to="/leetcode"
              data-home-card
              className="group lg:col-span-4 card-interactive p-6 sm:p-7 flex flex-col justify-between gap-5 focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs font-mono text-accent-text">
                  <span>LEETCODE</span>
                  <Code className="w-4 h-4" aria-hidden="true" />
                </div>
                <div className="font-mono text-5xl sm:text-6xl font-semibold text-ink tabular-nums leading-none">
                  {leetCodeData.totalSolved}
                </div>
                <h3 className="text-2xl sm:text-3xl font-display text-ink group-hover:text-accent-text transition-colors leading-none">
                  Problem Solving
                </h3>
                <p className="text-sm text-muted leading-relaxed">
                  {leetCodeData.easySolved} Easy,{" "}
                  {leetCodeData.mediumSolved} Medium, and{" "}
                  {leetCodeData.hardSolved} Hard problems solved
                  in Java, C, and Python across{" "}
                  {leetCodeData.topTopics.length} DSA topics.
                </p>
              </div>

              <div className="pt-3 border-t border-hairline flex items-center justify-between text-xs font-mono uppercase tracking-[0.08em] font-semibold text-ink group-hover:text-accent-text">
                <span>Open LeetCode Stats</span>
                <ArrowUpRight
                  className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                  aria-hidden="true"
                />
              </div>
            </Link>

            {/* Card 5: Achievements (4 cols) */}
            <Link
              to="/achievements"
              data-home-card
              className="group lg:col-span-4 card-interactive p-6 sm:p-7 flex flex-col justify-between gap-5 focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs font-mono text-accent-text">
                  <span>ACHIEVEMENTS</span>
                  <Award className="w-4 h-4" aria-hidden="true" />
                </div>
                <div className="font-mono text-5xl sm:text-6xl font-semibold text-ink tabular-nums leading-none">
                  {String(activeMilestonesCount).padStart(2, "0")}
                </div>
                <h3 className="text-2xl sm:text-3xl font-display text-ink group-hover:text-accent-text transition-colors leading-none">
                  Milestones & Certificates
                </h3>
                <p className="text-sm text-muted leading-relaxed">
                  Coding badges, university coursework milestones, and technical
                  builds organized in a clean ledger.
                </p>
              </div>

              <div className="pt-3 border-t border-hairline flex items-center justify-between text-xs font-mono uppercase tracking-[0.08em] font-semibold text-ink group-hover:text-accent-text">
                <span>Open Achievements</span>
                <ArrowUpRight
                  className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                  aria-hidden="true"
                />
              </div>
            </Link>

            {/* Card 6: Contact (12 cols full-width call-to-action band with the email as a large link) */}
            <Link
              to="/contact"
              data-home-card
              className="group lg:col-span-12 card-interactive p-6 sm:p-9 flex flex-col lg:flex-row lg:items-center justify-between gap-6 focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              <div className="space-y-2.5 min-w-0">
                <div className="flex items-center gap-2 text-xs font-mono text-accent-text">
                  <Mail className="w-4 h-4" aria-hidden="true" />
                  <span>CONTACT</span>
                </div>
                <h3 className="text-3xl sm:text-4xl font-display text-ink group-hover:text-accent-text transition-colors leading-none">
                  Let&apos;s talk about internships or projects
                </h3>
                <p className="text-sm text-muted max-w-2xl leading-relaxed">
                  Open to software development internships, project
                  collaborations, and conversations about web engineering.
                </p>
              </div>

              <div className="flex flex-col lg:items-end justify-between gap-3 shrink-0 lg:border-l border-hairline lg:pl-8">
                <span className="font-display text-2xl sm:text-3xl md:text-4xl text-accent-text group-hover:underline break-all sm:break-normal leading-none">
                  {personal.email}
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-[0.08em] font-semibold text-ink group-hover:text-accent-text">
                  <span>Open Contact Page</span>
                  <ArrowUpRight
                    className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                    aria-hidden="true"
                  />
                </span>
              </div>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
