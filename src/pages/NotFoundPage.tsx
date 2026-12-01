import React from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Compass, FolderGit2, Github, Code } from "lucide-react";
import { PageHeaderBand } from "../components/PageHeaderBand";

export const NotFoundPage: React.FC = () => {
  return (
    <div className="pt-28 pb-24">
      <PageHeaderBand
        index="404 / NOT FOUND"
        titlePrefix="Requested Route"
        titleItalic="Not"
        titleSuffix="Found"
        description="The route you requested does not exist in this portfolio. Use the links below to return home or inspect verified sections."
      />

      <div className="container-1200">
        <div className="card-surface p-8 sm:p-14 max-w-2xl mx-auto text-center space-y-6">
          <div className="w-12 h-12 rounded-xs bg-raised border border-hairline text-accent-text flex items-center justify-center mx-auto">
            <Compass className="w-6 h-6" aria-hidden="true" />
          </div>

          <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
            <Link to="/" className="btn-primary">
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Back to Home</span>
            </Link>

            <Link to="/projects" className="btn-secondary">
              <FolderGit2 className="w-4 h-4" aria-hidden="true" />
              <span>Featured Projects</span>
            </Link>

            <Link to="/github" className="btn-secondary">
              <Github className="w-4 h-4" aria-hidden="true" />
              <span>GitHub Archive</span>
            </Link>

            <Link to="/leetcode" className="btn-secondary">
              <Code className="w-4 h-4" aria-hidden="true" />
              <span>LeetCode</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotFoundPage;
