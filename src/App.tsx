/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "./context/ThemeContext";
import { PortfolioDataProvider } from "./hooks/usePortfolioData";
import { GitHubDataProvider } from "./hooks/useGitHubData";
import { RouterLayout } from "./components/RouterLayout";
import HomePage from "./pages/HomePage";
import AboutPage from "./pages/AboutPage";
import ProjectsPage from "./pages/ProjectsPage";
import ProjectDetailPage from "./pages/ProjectDetailPage";
import GitHubPage from "./pages/GitHubPage";
import LeetCodePage from "./pages/LeetCodePage";
import AchievementsPage from "./pages/AchievementsPage";
import ContactPage from "./pages/ContactPage";
import NotFoundPage from "./pages/NotFoundPage";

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
