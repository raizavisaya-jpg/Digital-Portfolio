
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  Mail,
} from 'lucide-react';

import { CaseStudyModal } from './components/CaseStudyModal';
import { Navbar } from './components/Navbar';
import { ResumeModal } from './components/ResumeModal';

import {
  CAPABILITIES,
  CANDIDATE_PROFILE,
  EDUCATION_LIST,
  CERTIFICATIONS,
  PROJECTS,
  ProjectCaseStudy,
  ProjectCategory,
} from './data/portfolioData';

type FilterOption = 'All Projects' | ProjectCategory;

const FILTER_OPTIONS: FilterOption[] = [
  'All Projects',
  'Web Application',
  'Desktop Application',
  'Mobile Application',
  'Personal Website',
];

export default function App() {
  const [activeFilter, setActiveFilter] =
    useState<FilterOption>('All Projects');

  const [selectedProject, setSelectedProject] =
    useState<ProjectCaseStudy | null>(null);

  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);

  // Recruiter inquiry form state
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [senderMessage, setSenderMessage] = useState('');

  const [formStatus, setFormStatus] =
    useState<'idle' | 'error' | 'sent'>('idle');

  const [formError, setFormError] = useState('');

  // Filter projects
  const filteredProjects = useMemo(() => {
    if (activeFilter === 'All Projects') {
      return PROJECTS;
    }

    return PROJECTS.filter(
      (project) => project.category === activeFilter
    );
  }, [activeFilter]);

  // Copy email address
  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(
        CANDIDATE_PROFILE.email
      );

      setEmailCopied(true);

      setTimeout(() => {
        setEmailCopied(false);
      }, 2200);
    } catch {
      setEmailCopied(false);
    }
  };

  // Recruiter inquiry form
  const handleInquirySubmit = (
    event: React.FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    if (
      !senderName.trim() ||
      !senderEmail.trim() ||
      !senderMessage.trim()
    ) {
      setFormStatus('error');
      setFormError(
        'Please complete your name, email address, and a brief note.'
      );
      return;
    }

    if (!senderEmail.includes('@')) {
      setFormStatus('error');
      setFormError(
        'Please enter a valid work or recruiter email address.'
      );
      return;
    }

    setFormStatus('sent');
    setFormError('');

    setSenderName('');
    setSenderEmail('');
    setSenderMessage('');
  };

  return (
    <div
      id="top"
      className="min-h-screen bg-[#242428] text-[#F4F3F6]"
    >
      <Navbar
        onOpenResume={() => setIsResumeOpen(true)}
      />

      <main className="no-print">

        {/* Hero Section */}
        <section className="mx-auto max-w-6xl px-6 pt-14 pb-16 lg:px-8 lg:pt-20 lg:pb-20">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">

            {/* Left Column: Introduction */}
            <div className="flex flex-col justify-between lg:col-span-7">
              <div className="space-y-6">

                <p className="text-xs font-medium tracking-wide text-[#B3A4C4]">
                  BS Information Technology Aspiring Cybersecurity & UI Developer
                </p>

                <h1 className="font-display text-4xl font-semibold tracking-tight text-[#F4F3F6] sm:text-5xl lg:text-[3.4rem] lg:leading-[1.06] [text-wrap:balance]">
                  {CANDIDATE_PROFILE.headline}
                </h1>

                <p className="max-w-xl text-base leading-relaxed text-[#C9C6D1] sm:text-lg">
                  {CANDIDATE_PROFILE.lead}
                </p>

                <div className="flex flex-wrap items-center gap-4 pt-2">

                  <a
                    href="#work"
                    className="inline-flex items-center gap-2 rounded-lg bg-[#E0B94A] px-5 py-3 text-sm font-semibold text-[#1E1E22] transition-colors duration-150 hover:bg-[#EBD07A] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4F3F6]"
                  >
                    View Projects
                    <ArrowRight className="h-4 w-4" />
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-[#2B2B2E] px-4 py-3 text-sm font-medium text-[#F4F3F6] transition-colors duration-150 hover:border-[#6B5B7B] hover:bg-[#323237] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E0B94A]"
                  >
                    {emailCopied ? (
                      <>
                        <Check className="h-4 w-4 text-[#E0B94A]" />
                        <span>Email Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4 text-[#B3A4C4]" />
                        <span>Copy Email</span>
                      </>
                    )}
                  </button>

                </div>
              </div>

              <div className="mt-10 pt-6 border-t border-white/10 text-xs text-[#B3A4C4]">
                {CANDIDATE_PROFILE.availability}
              </div>
            </div>

            {/* Right Column: Profile Photo */}
            <div className="lg:col-span-5 flex flex-col items-center justify-center">

              <div className="relative flex items-center justify-center">

                <div
                  className="absolute inset-[-12px] rounded-full border border-[#6B5B7B]/45"
                  aria-hidden="true"
                />

                <div className="relative h-64 w-64 sm:h-72 sm:w-72 lg:h-80 lg:w-80 overflow-hidden rounded-full border-2 border-[#E0B94A]/85 bg-gradient-to-b from-[#3A3444] via-[#2B2B2E] to-[#222225] shadow-2xl">

                  <img
                    src="/assets/aistudio/assets/profile.jpg"
                    alt={`${CANDIDATE_PROFILE.name} formal portrait`}
                    className="h-full w-full object-cover object-top"
                  />

                </div>
              </div>

              <div className="mt-5 text-center">
                <span className="text-xs text-[#B3A4C4]">
                  {CANDIDATE_PROFILE.name}
                </span>
              </div>

            </div>
          </div>

          {/* Recruiter Snapshot */}
          <div className="mt-12 grid grid-cols-2 gap-6 border-y border-white/10 py-6 sm:grid-cols-4">

            {CANDIDATE_PROFILE.snapshotMetrics.map((metric) => (
              <div
                key={metric.label}
                className="space-y-1"
              >
                <div className="font-display text-2xl font-semibold tracking-tight tabular-nums text-[#E0B94A]">
                  {metric.value}
                </div>

                <div className="text-xs text-[#B8B5C2]">
                  {metric.label}
                </div>
              </div>
            ))}

          </div>
        </section>

        {/* Featured Projects Section */}
        <section
          id="work"
          className="mx-auto max-w-6xl px-6 py-14 lg:px-8 lg:py-20"
        >

          <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-6 md:flex-row md:items-end">

            <div className="space-y-2">

              <h2 className="font-display text-2xl font-semibold tracking-tight text-[#F4F3F6] sm:text-3xl">
                Featured Projects
              </h2>

              <p className="max-w-xl text-sm text-[#B8B5C2]">
                A collection of application development projects and personal work showcasing my technical skills and continuous learning.
              </p>

            </div>

            {/* Project Filters */}
            <div
              role="tablist"
              aria-label="Filter projects by category"
              className="flex flex-wrap items-center gap-1 rounded-lg border border-white/10 bg-[#2B2B2E] p-1"
            >

              {FILTER_OPTIONS.map((option) => {
                const isActive = activeFilter === option;

                return (
                  <button
                    key={option}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveFilter(option)}
                    className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E0B94A] ${
                      isActive
                        ? 'bg-[#6B5B7B] text-[#F4F3F6]'
                        : 'text-[#B8B5C2] hover:text-[#F4F3F6]'
                    }`}
                  >
                    {option}
                  </button>
                );
              })}

            </div>
          </div>

          {/* Project Grid */}
          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">

            {filteredProjects.map((project) => (
              <article
                key={project.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#2B2B2E] transition-colors duration-150 hover:border-[#6B5B7B]"
              >

                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="flex flex-1 flex-col text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#E0B94A]"
                >

                  {/* Actual Project Screenshot */}
                  <div className="relative h-56 w-full overflow-hidden border-b border-white/10 bg-[#242428]">
                    <img
                      src={project.image}
                      alt={`${project.title} screenshot`}
                      className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                      onError={(event) => {
                        event.currentTarget.style.display = 'none';
                      }}
                    />
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-6">

                    <div className="space-y-3">

                      <div className="flex items-center justify-between gap-3 text-xs text-[#B3A4C4]">

                        <span>
                          {project.activityLabel} · {project.category} ·{' '}
                          <span className="font-mono tabular-nums">
                            {project.term}
                          </span>
                        </span>

                        <span className="font-mono text-[#E0B94A] whitespace-nowrap">
                          {project.outcomeHighlight}
                        </span>

                      </div>

                      <h3 className="font-display text-xl font-semibold tracking-tight text-[#F4F3F6] group-hover:text-[#E0B94A] transition-colors duration-150">
                        {project.title}
                      </h3>

                      <p className="text-sm leading-relaxed text-[#C9C6D1]">
                        {project.summary}
                      </p>

                    </div>

                    <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4 text-xs">

                      <span className="text-[#A29EAD] truncate pr-4">
                        {project.course}
                      </span>

                      <span className="inline-flex items-center gap-1 font-medium text-[#F4F3F6] group-hover:text-[#E0B94A] whitespace-nowrap shrink-0 transition-colors duration-150">
                        View Project
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </span>

                    </div>
                  </div>
                </button>
              </article>
            ))}

          </div>
        </section>

        {/* Education Section */}
        <section
          id="education"
          className="mx-auto max-w-6xl px-6 py-14 lg:px-8 lg:py-20 border-t border-white/10"
        >

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">

            {/* Education Introduction */}
            <div className="lg:col-span-4 space-y-3">

              <h2 className="font-display text-2xl font-semibold tracking-tight text-[#F4F3F6] sm:text-3xl">
                Education
              </h2>

              <p className="text-sm leading-relaxed text-[#B8B5C2]">
                Academic background, certifications, and professional learning achievements.
              </p>

              <button
                type="button"
                onClick={() => setIsResumeOpen(true)}
                className="inline-flex items-center gap-1.5 pt-2 text-sm font-medium text-[#E0B94A] hover:underline underline-offset-4 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E0B94A] rounded-sm"
              >
                Open Full Resume
                <ArrowUpRight className="h-4 w-4" />
              </button>

            </div>

            {/* Education and Certifications */}
            <div className="lg:col-span-8 space-y-10 border-t border-white/10 pt-6 lg:border-t-0 lg:pt-0">

              {/* Academic Background */}
              <div className="space-y-5">

                <h3 className="text-sm font-semibold uppercase tracking-wider text-[#B3A4C4]">
                  Academic Background
                </h3>

                {EDUCATION_LIST.map((item) => (
                  <div
                    key={item.period + item.title}
                    className="grid grid-cols-1 gap-3 border-b border-white/10 pb-6 sm:grid-cols-12 sm:gap-6"
                  >

                    <div className="space-y-1 sm:col-span-4">

                      <div className="font-mono text-xs tabular-nums text-[#E0B94A]">
                        {item.period}
                      </div>

                      <div className="text-xs text-[#B3A4C4]">
                        {item.institution} · {item.detail}
                      </div>

                    </div>

                    <div className="space-y-1.5 sm:col-span-8">

                      <h4 className="font-display text-base font-semibold text-[#F4F3F6]">
                        {item.title}
                      </h4>

                      <p className="text-sm leading-relaxed text-[#C9C6D1]">
                        {item.highlight}
                      </p>

                    </div>
                  </div>
                ))}

              </div>

              {/* Certifications */}
              <div className="space-y-5">

                <div className="flex items-center justify-between gap-3">

                  <h3 className="text-sm font-semibold uppercase tracking-wider text-[#B3A4C4]">
                    Certifications & Credentials
                  </h3>

                  <span className="font-mono text-xs text-[#E0B94A] whitespace-nowrap">
                    {CERTIFICATIONS.length} Credentials
                  </span>

                </div>

                <div className="divide-y divide-white/10 border-t border-white/10">

                  {CERTIFICATIONS.map((certificate) => (
                    <div
                      key={certificate.title}
                      className="flex flex-col justify-between gap-3 py-5 sm:flex-row sm:items-center"
                    >

                      <div className="space-y-1.5">

                        <h4 className="text-sm font-semibold leading-relaxed text-[#F4F3F6]">
                          {certificate.title}
                        </h4>

                        <p className="text-xs text-[#B3A4C4]">
                          {certificate.issuer} · {certificate.year}
                        </p>

                      </div>

                      <a
                        href={certificate.credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex w-fit shrink-0 items-center gap-1.5 text-xs font-medium text-[#E0B94A] transition-colors hover:text-[#EBD07A] hover:underline underline-offset-4"
                      >
                        View Credential
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>

                    </div>
                  ))}

                </div>

              </div>

            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section
          id="skills"
          className="mx-auto max-w-6xl px-6 py-14 lg:px-8 lg:py-20 border-t border-white/10"
        >

          <div className="space-y-2 mb-10">

            <h2 className="font-display text-2xl font-semibold tracking-tight text-[#F4F3F6] sm:text-3xl">
              Skills & Coursework Focus
            </h2>

            <p className="max-w-xl text-sm text-[#B8B5C2]">
              Core tools and habits practiced across my academic projects and lab activities.
            </p>

          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">

            {CAPABILITIES.map((group) => (
              <div
                key={group.number}
                className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#2B2B2E] p-6 space-y-6"
              >

                <div className="space-y-2">

                  <span className="font-mono text-xs tabular-nums text-[#E0B94A]">
                    {group.number}
                  </span>

                  <h3 className="font-display text-lg font-semibold text-[#F4F3F6]">
                    {group.title}
                  </h3>

                  <p className="text-sm leading-relaxed text-[#B8B5C2]">
                    {group.description}
                  </p>

                </div>

                <ul className="space-y-2.5 border-t border-white/10 pt-5 text-sm text-[#E2E0E8]">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="leading-snug"
                    >
                      {item}
                    </li>
                  ))}

                </ul>

              </div>
            ))}

          </div>
        </section>

        {/* Contact Section */}
        <section
          id="contact"
          className="mx-auto max-w-6xl px-6 py-14 lg:px-8 lg:py-20 border-t border-white/10"
        >

          <div className="grid grid-cols-1 gap-10 rounded-2xl border border-white/10 bg-[#2B2B2E] p-6 sm:p-10 lg:grid-cols-12">

            <div className="lg:col-span-5 flex flex-col justify-between space-y-6">

              <div className="space-y-3">

                <p className="text-xs font-medium text-[#B3A4C4]">
                  Internship & Entry-Level Inquiries
                </p>

                <h2 className="font-display text-2xl font-semibold tracking-tight text-[#F4F3F6] sm:text-3xl [text-wrap:balance]">
                  Eager to learn, build, and support your engineering team.
                </h2>

                <p className="text-sm leading-relaxed text-[#C9C6D1]">
                  Open to Frontend Internships, Junior UI Developer, and Design Technologist roles. I reply promptly to interview invitations.
                </p>

              </div>

              <div className="space-y-3 pt-4 border-t border-white/10">

                <div className="flex items-center gap-2 text-sm text-[#F4F3F6]">

                  <Mail className="h-4 w-4 text-[#E0B94A]" />

                  <a
                    href={`mailto:${CANDIDATE_PROFILE.email}`}
                    className="hover:underline underline-offset-4"
                  >
                    {CANDIDATE_PROFILE.email}
                  </a>

                </div>

                <div className="flex flex-wrap items-center gap-3 pt-1">

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 px-3.5 py-2 text-xs font-medium text-[#F4F3F6] transition-colors duration-150 hover:bg-white/10 whitespace-nowrap cursor-pointer"
                  >
                    {emailCopied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#E0B94A]" />
                        Copied to Clipboard
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5 text-[#B3A4C4]" />
                        Copy Email Address
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => setIsResumeOpen(true)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#6B5B7B] bg-[#6B5B7B]/25 px-3.5 py-2 text-xs font-medium text-[#F4F3F6] transition-colors duration-150 hover:bg-[#6B5B7B]/45 whitespace-nowrap cursor-pointer"
                  >
                    View Printable Resume
                  </button>

                </div>
              </div>
            </div>

            {/* Inquiry Form */}
            <form
              onSubmit={handleInquirySubmit}
              noValidate
              className="lg:col-span-7 space-y-4"
            >

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

                <div className="space-y-1.5">

                  <label
                    htmlFor="recruiter-name"
                    className="block text-xs font-medium text-[#C5C2CE]"
                  >
                    Your Name
                  </label>

                  <input
                    id="recruiter-name"
                    type="text"
                    value={senderName}
                    onChange={(e) => {
                      setSenderName(e.target.value);

                      if (formStatus !== 'idle') {
                        setFormStatus('idle');
                      }
                    }}
                    placeholder="Alex Morgan"
                    className="w-full rounded-lg border border-white/10 bg-[#242428] px-3.5 py-2.5 text-sm text-[#F4F3F6] placeholder-[#787485] focus:border-[#E0B94A] focus:outline-none focus:ring-1 focus:ring-[#E0B94A]"
                  />

                </div>

                <div className="space-y-1.5">

                  <label
                    htmlFor="recruiter-email"
                    className="block text-xs font-medium text-[#C5C2CE]"
                  >
                    Email Address
                  </label>

                  <input
                    id="recruiter-email"
                    type="email"
                    value={senderEmail}
                    onChange={(e) => {
                      setSenderEmail(e.target.value);

                      if (formStatus !== 'idle') {
                        setFormStatus('idle');
                      }
                    }}
                    placeholder="alex@company.com"
                    className="w-full rounded-lg border border-white/10 bg-[#242428] px-3.5 py-2.5 text-sm text-[#F4F3F6] placeholder-[#787485] focus:border-[#E0B94A] focus:outline-none focus:ring-1 focus:ring-[#E0B94A]"
                  />

                </div>
              </div>

              <div className="space-y-1.5">

                <label
                  htmlFor="recruiter-message"
                  className="block text-xs font-medium text-[#C5C2CE]"
                >
                  Role or Interview Details
                </label>

                <textarea
                  id="recruiter-message"
                  rows={4}
                  value={senderMessage}
                  onChange={(e) => {
                    setSenderMessage(e.target.value);

                    if (formStatus !== 'idle') {
                      setFormStatus('idle');
                    }
                  }}
                  placeholder="Share internship details, junior role focus, or interview schedule..."
                  className="w-full rounded-lg border border-white/10 bg-[#242428] px-3.5 py-2.5 text-sm text-[#F4F3F6] placeholder-[#787485] focus:border-[#E0B94A] focus:outline-none focus:ring-1 focus:ring-[#E0B94A]"
                />

              </div>

              {formStatus === 'error' && (
                <p
                  role="alert"
                  className="text-xs text-[#F29B9B]"
                >
                  {formError}
                </p>
              )}

              {formStatus === 'sent' && (
                <div
                  role="status"
                  className="flex items-center gap-2 rounded-lg border border-[#6B5B7B] bg-[#6B5B7B]/20 px-4 py-3 text-xs text-[#F4F3F6]"
                >
                  <Check className="h-4 w-4 shrink-0 text-[#E0B94A]" />

                  <span>
                    Note recorded. You can also reach me directly at {CANDIDATE_PROFILE.email}.
                  </span>
                </div>
              )}

              <div className="flex justify-end pt-1">

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#E0B94A] px-5 py-2.5 text-sm font-semibold text-[#1E1E22] transition-colors duration-150 hover:bg-[#EBD07A] whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4F3F6]"
                >
                  Send Message
                  <ArrowRight className="h-4 w-4" />
                </button>

              </div>
            </form>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="no-print border-t border-white/10">

        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-6 py-8 text-xs text-[#A29EAD] sm:flex-row sm:items-center lg:px-8">

          <span>
            © <span className="font-mono tabular-nums">2026</span>{' '}
            {CANDIDATE_PROFILE.name} · Student Digital Portfolio
          </span>

          <div className="flex items-center gap-6">

            <a
              href="#work"
              className="hover:text-[#F4F3F6] transition-colors"
            >
              Projects
            </a>

            <a
              href="#education"
              className="hover:text-[#F4F3F6] transition-colors"
            >
              Education
            </a>

            <a
              href={CANDIDATE_PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#F4F3F6] transition-colors"
            >
              GitHub
            </a>

            <a
              href={CANDIDATE_PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#F4F3F6] transition-colors"
            >
              LinkedIn
            </a>

          </div>
        </div>
      </footer>

      {/* Modals */}
      <CaseStudyModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      <ResumeModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
      />

    </div>
  );
}
