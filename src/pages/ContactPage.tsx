import React from "react";
import { Contact } from "../sections/Contact";
import { PageHeaderBand } from "../components/PageHeaderBand";
import { MarqueeStrip } from "../components/MarqueeStrip";
import { NextPageStrip } from "../components/NextPageStrip";
import { usePortfolioData } from "../hooks/usePortfolioData";

export const ContactPage: React.FC = () => {
  const { personal } = usePortfolioData();
  const upperEmail = personal.email.toUpperCase();

  return (
    <div className="pt-28">
      <PageHeaderBand
        index="06 / CONTACT"
        titlePrefix="Direct Contact &"
        titleItalic="Engineering"
        titleSuffix="Collaboration"
        description="Connect directly via electronic mail or through my public developer profiles on GitHub and LeetCode."
        metaRight={upperEmail}
      />

      <Contact />

      {/* Slow Transform-Only Marquee Strip on Contact Page */}
      <MarqueeStrip
        items={[
          upperEmail,
          "AVAILABLE FOR INTERNSHIPS & COLLABORATIONS",
          "GITHUB @AARUSHROY2007 · @RIKVERSE",
          "LEETCODE @AARUSH2025",
          "B.TECH CSE · KIIT UNIVERSITY",
        ]}
        ariaLabel="Contact availability marquee"
      />

      <NextPageStrip
        kicker="02 / EXPLORE WORK"
        title="Return to Featured Projects"
        description="Browse the full editorial showcase of live web deployments and functional repositories."
        to="/projects"
        ctaLabel="Explore Projects"
      />
    </div>
  );
};

export default ContactPage;
