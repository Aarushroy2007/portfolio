import React, { useState, useEffect, useRef } from "react";
import { Mail, Github, Linkedin, ArrowUpRight, Copy, Check, Send, Code } from "lucide-react";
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
      aria-labelledby="contact-heading"
      className="section-padding border-b border-slate-200/80 dark:border-slate-800/80"
    >
      <div className="container-1200">
        <SectionHeading
          index="10"
          kicker="Contact"
          title="Let's Collaborate on Engineering & Digital Products"
          description="Open to software development internships, collaborative engineering projects, hackathon teams, and discussions on web architecture or AI workflows."
          align="left"
          headingId="contact-heading"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          {/* Left Column: Direct Contact Channels */}
          <div
            data-gsap-reveal
            className="lg:col-span-5 flex flex-col justify-between space-y-8"
          >
            <div className="space-y-6">
              <div>
                <div className="mono-kicker text-blue-600 dark:text-blue-400 mb-2">
                  Direct Electronic Mail
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={`mailto:${personal.email}`}
                    className="min-h-[44px] inline-flex items-center text-lg sm:text-xl font-bold font-display text-slate-950 dark:text-white hover:text-blue-600 dark:hover:text-blue-400 transition-colors break-all"
                  >
                    {personal.email}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="min-h-[44px] inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg border border-slate-300 dark:border-slate-800 bg-white dark:bg-[#12141c] text-[#111318] dark:text-slate-300 hover:border-blue-500 transition-colors cursor-pointer"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-500" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="pt-6 border-t border-slate-200/80 dark:border-slate-800/80 space-y-4">
                <div className="mono-kicker text-[#525767] dark:text-[#949bb0]">
                  Developer Profiles
                </div>

                <div className="space-y-3">
                  <a
                    href="https://github.com/Aarushroy2007"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[56px] flex items-center justify-between p-4 rounded-xl surface-gradient-border bg-white dark:bg-[#12141c] transition-colors group"
                  >
                    <div className="flex items-center gap-3">
                      <Github className="w-5 h-5 text-[#111318] dark:text-slate-300" aria-hidden="true" />
                      <div>
                        <div className="text-sm font-bold font-display text-slate-950 dark:text-white">
                          GitHub · @Aarushroy2007
                        </div>
                        <div className="text-xs font-mono text-[#525767] dark:text-[#949bb0]">
                          Primary GitHub profile & repositories
                        </div>
                      </div>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-[#525767] dark:text-[#949bb0] group-hover:text-blue-500 transition-colors" aria-hidden="true" />
                  </a>

                  <a
                    href="https://github.com/Rikverse"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[56px] flex items-center justify-between p-4 rounded-xl surface-gradient-border bg-white dark:bg-[#12141c] transition-colors group"
                  >
                    <div className="flex items-center gap-3">
                      <Github className="w-5 h-5 text-[#111318] dark:text-slate-300" aria-hidden="true" />
                      <div>
                        <div className="text-sm font-bold font-display text-slate-950 dark:text-white">
                          GitHub · @Rikverse
                        </div>
                        <div className="text-xs font-mono text-[#525767] dark:text-[#949bb0]">
                          Secondary GitHub profile & repositories
                        </div>
                      </div>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-[#525767] dark:text-[#949bb0] group-hover:text-blue-500 transition-colors" aria-hidden="true" />
                  </a>

                  <a
                    href={personal.leetcodeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[56px] flex items-center justify-between p-4 rounded-xl surface-gradient-border bg-white dark:bg-[#12141c] transition-colors group"
                  >
                    <div className="flex items-center gap-3">
                      <Code className="w-5 h-5 text-blue-600 dark:text-blue-400" aria-hidden="true" />
                      <div>
                        <div className="text-sm font-bold font-display text-slate-950 dark:text-white">
                          LeetCode · @Aarush2025
                        </div>
                        <div className="text-xs font-mono text-[#525767] dark:text-[#949bb0]">
                          Algorithmic problem solving & DSA profile
                        </div>
                      </div>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-[#525767] dark:text-[#949bb0] group-hover:text-blue-500 transition-colors" aria-hidden="true" />
                  </a>

                  {personal.linkedinUrl && (
                    <a
                      href={personal.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[56px] flex items-center justify-between p-4 rounded-xl surface-gradient-border bg-white dark:bg-[#12141c] transition-colors group"
                    >
                      <div className="flex items-center gap-3">
                        <Linkedin className="w-5 h-5 text-blue-600 dark:text-blue-400" aria-hidden="true" />
                        <div>
                          <div className="text-sm font-bold font-display text-slate-950 dark:text-white">
                            LinkedIn
                          </div>
                          <div className="text-xs font-mono text-[#525767] dark:text-[#949bb0]">
                            Academic & professional network
                          </div>
                        </div>
                      </div>
                      <ArrowUpRight className="w-4 h-4 text-[#525767] dark:text-[#949bb0] group-hover:text-blue-500 transition-colors" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-slate-200/80 dark:border-slate-800/80 text-xs text-[#525767] dark:text-[#949bb0] space-y-1">
              <div className="font-semibold text-slate-900 dark:text-slate-200">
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
              className="rounded-xl surface-gradient-border bg-white dark:bg-[#12141c] p-6 sm:p-8 space-y-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-200/80 dark:border-slate-800/80">
                <h3 className="text-lg font-bold font-display text-slate-950 dark:text-white">
                  Send a Direct Message
                </h3>
                <span className="text-xs font-mono text-[#525767] dark:text-[#949bb0]">
                  Opens Mail Client or Direct Copy
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium text-[#525767] dark:text-[#949bb0] mb-1.5"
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
                    className="min-h-[44px] w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 dark:border-slate-800 bg-[#f6f5f1] dark:bg-[#0a0b10] text-slate-900 dark:text-white"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium text-[#525767] dark:text-[#949bb0] mb-1.5"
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
                    className="min-h-[44px] w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 dark:border-slate-800 bg-[#f6f5f1] dark:bg-[#0a0b10] text-slate-900 dark:text-white"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-medium text-[#525767] dark:text-[#949bb0] mb-1.5"
                >
                  Topic
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  required
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="min-h-[44px] w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 dark:border-slate-800 bg-[#f6f5f1] dark:bg-[#0a0b10] text-slate-900 dark:text-white"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-medium text-[#525767] dark:text-[#949bb0] mb-1.5"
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
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 dark:border-slate-800 bg-[#f6f5f1] dark:bg-[#0a0b10] text-slate-900 dark:text-white"
                />
              </div>

              <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="submit"
                  className="min-h-[44px] inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold rounded-lg bg-blue-600 text-white hover:bg-blue-500 transition-colors cursor-pointer"
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                  <span>Compose & Send Email</span>
                </button>

                <a
                  href={`mailto:${personal.email}`}
                  className="min-h-[44px] inline-flex items-center gap-1.5 text-xs font-medium text-[#525767] dark:text-[#949bb0] hover:text-blue-600 dark:hover:text-blue-400"
                >
                  <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Or launch default email app</span>
                </a>
              </div>

              {submittedNotice && (
                <p role="status" className="text-xs font-mono text-emerald-600 dark:text-emerald-400 pt-2">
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
