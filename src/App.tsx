/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { lazy } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "./context/ThemeContext";
import { PortfolioDataProvider } from "./hooks/usePortfolioData";
import { GitHubDataProvider } from "./hooks/useGitHubData";
import { RouterLayout } from "./components/RouterLayout";

// Lazy-load every route page so only the shell and current route load initially
const HomePage = lazy(() => import("./pages/HomePage"));
const AboutPage = lazy(() => import("./pages/AboutPage"));
const ProjectsPage = lazy(() => import("./pages/ProjectsPage"));
const ProjectDetailPage = lazy(() => import("./pages/ProjectDetailPage"));
const GitHubPage = lazy(() => import("./pages/GitHubPage"));
const LeetCodePage = lazy(() => import("./pages/LeetCodePage"));
const AchievementsPage = lazy(() => import("./pages/AchievementsPage"));
const ContactPage = lazy(() => import("./pages/ContactPage"));
const NotFoundPage = lazy(() => import("./pages/NotFoundPage"));

// Resolve router basename from import.meta.env.BASE_URL so both Vercel ("/")
// and GitHub Pages ("/portfolio/") work seamlessly.
const rawBaseUrl = import.meta.env.BASE_URL || "/";
const routerBasename =
  rawBaseUrl === "/" ? "/" : rawBaseUrl.replace(/\/+$/, "");

export default function App() {
  return (
    <ThemeProvider>
      <PortfolioDataProvider>
        <GitHubDataProvider>
          <BrowserRouter basename={routerBasename}>
            <Routes>
              <Route element={<RouterLayout />}>
                <Route index element={<HomePage />} />
                <Route path="about" element={<AboutPage />} />
                <Route path="projects" element={<ProjectsPage />} />
                <Route path="projects/:slug" element={<ProjectDetailPage />} />
                <Route path="github" element={<GitHubPage />} />
                <Route path="leetcode" element={<LeetCodePage />} />
                <Route path="achievements" element={<AchievementsPage />} />
                <Route path="contact" element={<ContactPage />} />
                <Route path="*" element={<NotFoundPage />} />
              </Route>
            </Routes>
          </BrowserRouter>
        </GitHubDataProvider>
      </PortfolioDataProvider>
    </ThemeProvider>
  );
}
