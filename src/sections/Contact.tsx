import React, { useState, useEffect, useRef } from "react";
import { Mail, Github, Linkedin, ArrowUpRight, Copy, Check, Send } from "lucide-react";
import { usePortfolioData } from "../hooks/usePortfolioData";
import { SectionHeading } from "../components/SectionHeading";
import { animateSectionReveal } from "../animations/scrollAnimations";

export const Contact: React.FC = () => {
  const { personal } = usePortfolioData();
  const sectionRef = useRef<HTMLElement>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [senderName, setSenderName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [subject, setSubject] = useState("Software Engineering / Project Collaboration");
  const [message, setMessage] = useState("");
  const [submittedNotice, setSubmittedNotice] = useState(false);

  useEffect(() => {
    return animateSectionReveal(sectionRef.current);
  }, []);

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(personal.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const handleComposeEmail = (e: React.FormEvent) => {
    e.preventDefault();
    const mailtoSubject = encodeURIComponent(
      `${subject} — from ${senderName || "Portfolio Visitor"}`
    );
    const mailtoBody = encodeURIComponent(
      `Hello Aarush,\n\n${message}\n\nBest regards,\n${senderName}\n${senderEmail}`
    );
    window.location.href = `mailto:${personal.email}?subject=${mailtoSubject}&body=${mailtoBody}`;
    setSubmittedNotice(true);
    setTimeout(() => setSubmittedNotice(false), 4000);
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="py-24 sm:py-28 border-b border-slate-200/80 dark:border-slate-800/80"
    >
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading
          index="09"
          kicker="Initiate Dialogue"
          title="Let's Collaborate on Engineering & Digital Products"
          description="Open to software development internships, collaborative engineering projects, hackathon teams, and discussions on web architecture or AI workflows."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          {/* Left Column: Direct Contact Channels */}
          <div
            data-gsap-reveal
            className="lg:col-span-5 flex flex-col justify-between space-y-8"
          >
            <div className="space-y-6">
              <div>
                <div className="text-xs font-mono text-blue-600 dark:text-blue-400 mb-2">
                  Direct Electronic Mail
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={`mailto:${personal.email}`}
                    className="text-lg sm:text-xl font-bold text-slate-950 dark:text-white hover:text-blue-600 dark:hover:text-blue-400 transition-colors break-all"
                  >
                    {personal.email}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:border-blue-500 transition-colors cursor-pointer"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-500" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="pt-6 border-t border-slate-200/80 dark:border-slate-800/80 space-y-4">
                <div className="text-xs font-mono text-slate-500 dark:text-slate-400">
                  Developer Profiles
                </div>

                <div className="space-y-3">
                  <a
                    href="https://github.com/Aarushroy2007"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-4 rounded-xl border border-slate-200/90 dark:border-slate-800/90 bg-white dark:bg-[#0B0F1A] hover:border-blue-500/60 transition-colors group"
                  >
                    <div className="flex items-center gap-3">
                      <Github className="w-5 h-5 text-slate-700 dark:text-slate-300" />
                      <div>
                        <div className="text-sm font-bold text-slate-950 dark:text-white">
                          GitHub · @Aarushroy2007
                        </div>
                        <div className="text-xs font-mono text-slate-500 dark:text-slate-400">
                          Primary GitHub profile & repositories
                        </div>
                      </div>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-blue-500 transition-colors" />
                  </a>

                  <a
                    href="https://github.com/Rikverse"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-4 rounded-xl border border-slate-200/90 dark:border-slate-800/90 bg-white dark:bg-[#0B0F1A] hover:border-blue-500/60 transition-colors group"
                  >
                    <div className="flex items-center gap-3">
                      <Github className="w-5 h-5 text-slate-700 dark:text-slate-300" />
                      <div>
                        <div className="text-sm font-bold text-slate-950 dark:text-white">
                          GitHub · @Rikverse
                        </div>
                        <div className="text-xs font-mono text-slate-500 dark:text-slate-400">
                          Secondary GitHub profile & repositories
                        </div>
                      </div>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-blue-500 transition-colors" />
                  </a>

                  <a
                    href={personal.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-4 rounded-xl border border-slate-200/90 dark:border-slate-800/90 bg-white dark:bg-[#0B0F1A] hover:border-blue-500/60 transition-colors group"
                  >
                    <div className="flex items-center gap-3">
                      <Linkedin className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                      <div>
                        <div className="text-sm font-bold text-slate-950 dark:text-white">
                          LinkedIn
                        </div>
                        <div className="text-xs font-mono text-slate-500 dark:text-slate-400">
                          Academic & professional network
                        </div>
                      </div>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-blue-500 transition-colors" />
                  </a>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-slate-200/80 dark:border-slate-800/80 text-xs text-slate-500 dark:text-slate-400 space-y-1">
              <div className="font-semibold text-slate-800 dark:text-slate-200">
                {personal.name} · {personal.degree}
              </div>
              <div>
                {personal.institution} · {personal.location}
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Direct Message Composer */}
          <div data-gsap-reveal className="lg:col-span-7">
            <form
              onSubmit={handleComposeEmail}
              className="rounded-2xl border border-slate-200/90 dark:border-slate-800/90 bg-white dark:bg-[#0B0F1A] p-6 sm:p-8 space-y-5"
            >
              <div className="flex items-center justify-between pb-4 border-b border-slate-200/80 dark:border-slate-800/80">
                <h3 className="text-lg font-bold text-slate-950 dark:text-white">
                  Send a Direct Message
                </h3>
                <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
                  Opens Mail Client or Direct Copy
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1.5"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    placeholder="e.g. Jane Doe"
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/90 text-slate-900 dark:text-white focus:outline-2 focus:outline-blue-500"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1.5"
                  >
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    placeholder="jane@example.com"
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/90 text-slate-900 dark:text-white focus:outline-2 focus:outline-blue-500"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1.5"
                >
                  Topic
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  required
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/90 text-slate-900 dark:text-white focus:outline-2 focus:outline-blue-500"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1.5"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  placeholder="Share details about a project, opportunity, or collaboration..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/90 text-slate-900 dark:text-white focus:outline-2 focus:outline-blue-500"
                />
              </div>

              <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold rounded-xl bg-blue-600 text-white hover:bg-blue-500 transition-colors cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Compose & Send Email</span>
                </button>

                <a
                  href={`mailto:${personal.email}`}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>Or launch default email app</span>
                </a>
              </div>

              {submittedNotice && (
                <p className="text-xs font-mono text-emerald-600 dark:text-emerald-400 pt-2">
                  Opening your email client addressed to {personal.email}...
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
