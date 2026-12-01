import React, { useEffect, useRef } from "react";
import { About } from "../sections/About";
import { Education } from "../sections/Education";
import { Skills } from "../sections/Skills";
import { Timeline } from "../sections/Timeline";
import { PageHeaderBand } from "../components/PageHeaderBand";
import { NextPageStrip } from "../components/NextPageStrip";
import { ScrollTrigger, registerGsapPlugins } from "../animations/gsapConfig";

export const AboutPage: React.FC = () => {
  const pageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    registerGsapPlugins();
    const timer = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 120);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div ref={pageRef} className="pt-28">
      <PageHeaderBand
        index="01 / ABOUT"
        titlePrefix="About, Academic Path &"
        titleItalic="Engineering"
        titleSuffix="Journey"
        description="B.Tech Computer Science and Engineering undergraduate at Kalinga Institute of Industrial Technology (KIIT) building web applications and studying data structures, algorithms, and AI systems."
        metaRight="KIIT UNIVERSITY · BHUBANESWAR"
      />

      <About />
      <Education />
      <Skills />
      <Timeline />

      <NextPageStrip
        kicker="02 / NEXT CHAPTER"
        title="Featured Projects & Case Studies"
        description="Inspect verified live deployments and functional repositories across @Aarushroy2007 and @Rikverse."
        to="/projects"
        ctaLabel="Explore Featured Projects"
      />
    </div>
  );
};

export default AboutPage;
