import React, { useState, useEffect, useRef } from "react";
import {
  Mail,
  Github,
  Linkedin,
  ArrowUpRight,
  Copy,
  Check,
  Send,
  Code,
} from "lucide-react";
import { usePortfolioData } from "../hooks/usePortfolioData";
import { animateSectionReveal } from "../animations/scrollAnimations";

export const Contact: React.FC = () => {
  const { personal } = usePortfolioData();
  const sectionRef = useRef<HTMLElement>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [showMailFallback, setShowMailFallback] = useState(false);
  const [senderName, setSenderName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [subject, setSubject] = useState(
    "Software Engineering / Project Collaboration"
  );
  const [message, setMessage] = useState("");
  const [submittedNotice, setSubmittedNotice] = useState(false);

  useEffect(() => {
    return animateSectionReveal(sectionRef.current);
  }, []);

  const encodedTo = encodeURIComponent(personal.email);
  const mailtoUrl = `mailto:${personal.email}`;
  const gmailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodedTo}`;
  const outlookComposeUrl = `https://outlook.live.com/mail/0/deeplink/compose?to=${encodedTo}`;

  const composedSubject = `${subject} — from ${senderName || "Portfolio Visitor"}`;
  const composedBody = `Hello Aarush,\n\n${message}\n\nBest regards,\n${senderName}\n${senderEmail}`;
  const composedMailtoUrl = `mailto:${personal.email}?subject=${encodeURIComponent(
    composedSubject
  )}&body=${encodeURIComponent(composedBody)}`;
  const composedGmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodedTo}&su=${encodeURIComponent(
    composedSubject
  )}&body=${encodeURIComponent(composedBody)}`;
  const composedOutlookUrl = `https://outlook.live.com/mail/0/deeplink/compose?to=${encodedTo}&subject=${encodeURIComponent(
    composedSubject
  )}&body=${encodeURIComponent(composedBody)}`;

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(personal.email);
      } else {
        throw new Error("Clipboard API unavailable");
      }
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = personal.email;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand("copy");
      } finally {
        document.body.removeChild(textarea);
      }
    }
    setCopiedEmail(true);
    window.setTimeout(() => setCopiedEmail(false), 2500);
  };

  const handleLaunchMailClick = () => {
    // Allow the native mailto: navigation to proceed while revealing webmail
    // options for browsers or preview frames without a registered mail client.
    setShowMailFallback(true);
  };

  const handleComposeEmail = (e: React.FormEvent) => {
    e.preventDefault();
    const link = document.createElement("a");
    link.href = composedMailtoUrl;
    link.style.display = "none";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setSubmittedNotice(true);
  };

  const inputClass =
    "min-h-[44px] w-full px-3.5 py-2.5 text-sm rounded-xs border border-hairline bg-canvas text-ink placeholder:text-muted";

  return (
    <section
      id="contact"
      ref={sectionRef}
      aria-labelledby="contact-heading"
      className="pb-20 pt-8 border-b border-hairline"
    >
      <div className="container-1200 space-y-14">
        {/* STEP 3: Oversized Editorial Email Link Band */}
        <div
          data-gsap-reveal
          className="card-surface p-7 sm:p-10 lg:p-12 space-y-5"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-hairline pb-4">
            <div className="mono-kicker text-accent-text font-semibold flex items-center gap-2">
              <span
                aria-hidden="true"
                className="inline-block w-2 h-2 rounded-full bg-ember"
              />
              <span>01 / DIRECT ELECTRONIC MAIL</span>
            </div>
            <span className="text-xs font-mono text-muted">
              AVAILABLE FOR INTERNSHIPS & COLLABORATIONS
            </span>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="min-w-0">
              <h2 id="contact-heading" className="sr-only">
                Direct Email and Contact Form
              </h2>
              <a
                href={mailtoUrl}
                onClick={handleLaunchMailClick}
                className="group inline-flex items-baseline gap-2.5 font-display text-2xl sm:text-4xl md:text-5xl lg:text-[3.35rem] xl:text-6xl text-ink hover:text-accent-text transition-colors leading-none break-all sm:break-normal"
              >
                <span>{personal.email}</span>
                <ArrowUpRight
                  className="w-6 h-6 sm:w-8 sm:h-8 text-accent-text shrink-0 transition-transform duration-150 group-hover:translate-x-1 group-hover:-translate-y-1"
                  aria-hidden="true"
                />
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="btn-secondary cursor-pointer"
              >
                {copiedEmail ? (
                  <>
                    <Check
                      className="w-3.5 h-3.5 text-accent-text"
                      aria-hidden="true"
                    />
                    <span>Copied to Clipboard</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Copy Address</span>
                  </>
                )}
              </button>

              <a
                href={mailtoUrl}
                onClick={handleLaunchMailClick}
                className="btn-primary group cursor-pointer"
              >
                <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Launch Mail App</span>
              </a>
            </div>
          </div>

          {showMailFallback && (
            <div
              role="status"
              aria-live="polite"
              className="pt-4 border-t border-hairline flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs font-mono"
            >
              <span className="text-muted">
                Mail app didn&apos;t open? Compose directly in your browser:
              </span>
              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={gmailComposeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[36px] px-3 inline-flex items-center gap-1.5 rounded-xs border border-hairline bg-canvas text-ink hover:border-ink hover:text-accent-text transition-colors"
                >
                  <span>Open in Gmail</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
                <a
                  href={outlookComposeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[36px] px-3 inline-flex items-center gap-1.5 rounded-xs border border-hairline bg-canvas text-ink hover:border-ink hover:text-accent-text transition-colors"
                >
                  <span>Open in Outlook</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          )}
        </div>

        {/* Two-Column Split: Developer Profiles Ledger + Direct Message Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Developer Profiles */}
          <div
            data-gsap-reveal
            className="lg:col-span-5 flex flex-col justify-between space-y-8"
          >
            <div className="space-y-4">
              <div className="mono-kicker text-accent-text font-semibold">
                02 / PUBLIC DEVELOPER PROFILES
              </div>

              <div className="space-y-3">
                <a
                  href="https://github.com/Aarushroy2007"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[60px] flex items-center justify-between p-4 card-interactive group"
                >
                  <div className="flex items-center gap-3.5">
                    <Github
                      className="w-5 h-5 text-accent-text shrink-0"
                      aria-hidden="true"
                    />
                    <div>
                      <div className="text-xl font-display text-ink">
                        GitHub · @Aarushroy2007
                      </div>
                      <div className="text-xs font-mono text-muted">
                        Primary GitHub profile & repositories
                      </div>
                    </div>
                  </div>
                  <ArrowUpRight
                    className="w-4 h-4 text-muted group-hover:text-ink transition-colors"
                    aria-hidden="true"
                  />
                </a>

                <a
                  href="https://github.com/Rikverse"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[60px] flex items-center justify-between p-4 card-interactive group"
                >
                  <div className="flex items-center gap-3.5">
                    <Github
                      className="w-5 h-5 text-accent-text shrink-0"
                      aria-hidden="true"
                    />
                    <div>
                      <div className="text-xl font-display text-ink">
                        GitHub · @Rikverse
                      </div>
                      <div className="text-xs font-mono text-muted">
                        Secondary GitHub profile & experimental builds
                      </div>
                    </div>
                  </div>
                  <ArrowUpRight
                    className="w-4 h-4 text-muted group-hover:text-ink transition-colors"
                    aria-hidden="true"
                  />
                </a>

                <a
                  href={personal.leetcodeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[60px] flex items-center justify-between p-4 card-interactive group"
                >
                  <div className="flex items-center gap-3.5">
                    <Code
                      className="w-5 h-5 text-accent-text shrink-0"
                      aria-hidden="true"
                    />
                    <div>
                      <div className="text-xl font-display text-ink">
                        LeetCode · @Aarush2025
                      </div>
                      <div className="text-xs font-mono text-muted">
                        Algorithmic problem solving & DSA ledger
                      </div>
                    </div>
                  </div>
                  <ArrowUpRight
                    className="w-4 h-4 text-muted group-hover:text-ink transition-colors"
                    aria-hidden="true"
                  />
                </a>

                {personal.linkedinUrl && (
                  <a
                    href={personal.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[60px] flex items-center justify-between p-4 card-interactive group"
                  >
                    <div className="flex items-center gap-3.5">
                      <Linkedin
                        className="w-5 h-5 text-accent-text shrink-0"
                        aria-hidden="true"
                      />
                      <div>
                        <div className="text-xl font-display text-ink">
                          LinkedIn
                        </div>
                        <div className="text-xs font-mono text-muted">
                          Academic & professional network
                        </div>
                      </div>
                    </div>
                    <ArrowUpRight
                      className="w-4 h-4 text-muted group-hover:text-ink transition-colors"
                      aria-hidden="true"
                    />
                  </a>
                )}
              </div>
            </div>

            <div className="pt-6 border-t border-hairline text-xs font-mono text-muted space-y-1">
              <div className="font-semibold text-ink">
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
              className="card-surface p-6 sm:p-8 space-y-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-hairline">
                <div>
                  <div className="mono-kicker text-accent-text font-semibold">
                    03 / MESSAGE COMPOSER
                  </div>
                  <h3 className="text-2xl font-display text-ink mt-1">
                    Send a Direct Message
                  </h3>
                </div>
                <span className="text-xs font-mono text-muted">
                  OPENS MAIL CLIENT
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-mono uppercase tracking-[0.08em] text-muted mb-1.5"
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
                    className={inputClass}
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-mono uppercase tracking-[0.08em] text-muted mb-1.5"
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
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-mono uppercase tracking-[0.08em] text-muted mb-1.5"
                >
                  Topic
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  required
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className={inputClass}
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-mono uppercase tracking-[0.08em] text-muted mb-1.5"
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
                  className="w-full px-3.5 py-2.5 text-sm rounded-xs border border-hairline bg-canvas text-ink placeholder:text-muted"
                />
              </div>

              <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="submit"
                  className="btn-primary group cursor-pointer"
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                  <span>Compose & Send Email</span>
                </button>

                <a
                  href={mailtoUrl}
                  onClick={handleLaunchMailClick}
                  className="min-h-[44px] inline-flex items-center gap-1.5 text-xs font-mono text-muted hover:text-ink"
                >
                  <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Or launch default email app</span>
                </a>
              </div>

              {submittedNotice && (
                <div
                  role="status"
                  aria-live="polite"
                  className="pt-3 border-t border-hairline flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs font-mono"
                >
                  <span className="text-accent-text">
                    Opening email addressed to {personal.email}. Or send via:
                  </span>
                  <div className="flex flex-wrap items-center gap-2">
                    <a
                      href={composedGmailUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[34px] px-2.5 inline-flex items-center gap-1 rounded-xs border border-hairline bg-canvas text-ink hover:border-ink hover:text-accent-text transition-colors"
                    >
                      <span>Gmail</span>
                      <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                    </a>
                    <a
                      href={composedOutlookUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[34px] px-2.5 inline-flex items-center gap-1 rounded-xs border border-hairline bg-canvas text-ink hover:border-ink hover:text-accent-text transition-colors"
                    >
                      <span>Outlook</span>
                      <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
