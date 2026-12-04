
import React, { useEffect, useState } from 'react';
import { Check, Copy, Printer, X, ArrowUpRight } from 'lucide-react';

import {
  CAPABILITIES,
  CANDIDATE_PROFILE,
  EDUCATION_LIST,
  CERTIFICATIONS,
  PROJECTS,
} from '../data/portfolioData';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!isOpen) return;

    const originalTitle = document.title;

    document.title = `${CANDIDATE_PROFILE.name} - Resume`;

    return () => {
      document.title = originalTitle;
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(
        CANDIDATE_PROFILE.email
      );

      setCopied(true);

      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div
      className="resume-modal fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 sm:p-6 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      onClick={onClose}
    >
      <div
        className="resume-paper relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-white/10 bg-[#2B2B2E] text-[#F4F3F6] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Toolbar */}
        <div className="no-print sticky top-0 z-10 flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#2B2B2E]/95 px-6 py-4 backdrop-blur-sm">

          <span className="text-xs font-medium text-[#B3A4C4]">
            Student Resume
          </span>

          <div className="flex flex-wrap items-center gap-2">

            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 px-3 py-2 text-xs font-medium text-[#F4F3F6] transition-colors hover:bg-white/10"
            >
              {copied ? (
                <Check className="h-3.5 w-3.5 text-[#E0B94A]" />
              ) : (
                <Copy className="h-3.5 w-3.5" />
              )}

              {copied ? 'Email Copied' : 'Copy Email'}
            </button>

            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#E0B94A] px-3.5 py-2 text-xs font-semibold text-[#1E1E22] transition-colors hover:bg-[#EBD07A]"
            >
              <Printer className="h-3.5 w-3.5" />
              Save as PDF
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-[#C5C2CE] transition-colors hover:bg-white/10 hover:text-[#F4F3F6]"
            >
              <X className="h-4 w-4" />
            </button>

          </div>
        </div>

        {/* Printable Resume Content */}
        <div id="printable-resume" className="resume-content space-y-7 p-6 sm:p-8">

          {/* Personal Information */}
          <header className="border-b border-white/10 pb-5">

            <h2
              id="resume-modal-title"
              className="font-display text-2xl font-semibold tracking-tight sm:text-3xl"
            >
              {CANDIDATE_PROFILE.name}
            </h2>

            <p className="mt-1 text-sm text-[#B3A4C4]">
              {CANDIDATE_PROFILE.title}
            </p>

            <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-[#C9C6D1]">
              <span>{CANDIDATE_PROFILE.email}</span>
              <span>{CANDIDATE_PROFILE.location}</span>
            </div>

            <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs">
              <a
                href={CANDIDATE_PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#E0B94A] hover:underline"
              >
                GitHub
              </a>

              <a
                href={CANDIDATE_PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#E0B94A] hover:underline"
              >
                LinkedIn
              </a>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-[#D8D5E0]">
              {CANDIDATE_PROFILE.lead}
            </p>

          </header>

          {/* Education */}
          <section className="space-y-3">

            <h3 className="resume-heading font-display text-base font-semibold text-[#E0B94A]">
              Education
            </h3>

            <div className="divide-y divide-white/10">

              {EDUCATION_LIST.map((item) => (
                <div
                  key={item.period + item.title}
                  className="resume-entry py-3 first:pt-0 last:pb-0"
                >

                  <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">

                    <div className="text-sm font-medium">
                      {item.title}
                    </div>

                    <div className="font-mono text-xs text-[#A29EAD]">
                      {item.period}
                    </div>

                  </div>

                  <p className="mt-1 text-xs text-[#B3A4C4]">
                    {item.institution} · {item.detail}
                  </p>

                  <p className="mt-1.5 text-xs leading-relaxed text-[#C9C6D1]">
                    {item.highlight}
                  </p>

                </div>
              ))}

            </div>
          </section>

          {/* Certifications */}
          <section className="space-y-3 border-t border-white/10 pt-5">

            <h3 className="resume-heading font-display text-base font-semibold text-[#E0B94A]">
              Certifications & Credentials
            </h3>

            <div className="grid grid-cols-1 gap-x-6 gap-y-3 sm:grid-cols-2">

              {CERTIFICATIONS.map((certificate) => (
                <div
                  key={certificate.title}
                  className="resume-entry space-y-1"
                >

                  <h4 className="text-xs font-semibold leading-relaxed text-[#F4F3F6]">
                    {certificate.title}
                  </h4>

                  <p className="text-xs text-[#B3A4C4]">
                    {certificate.issuer} · {certificate.year}
                  </p>

                  <a
                    href={certificate.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="no-print inline-flex items-center gap-1 text-xs text-[#E0B94A] hover:underline"
                  >
                    View Credential
                    <ArrowUpRight className="h-3 w-3" />
                  </a>

                  <p className="print-only text-xs text-zinc-600">
                    Credential: {certificate.credentialUrl}
                  </p>

                </div>
              ))}

            </div>
          </section>

          {/* Projects */}
          <section className="space-y-3 border-t border-white/10 pt-5">

            <h3 className="resume-heading font-display text-base font-semibold text-[#E0B94A]">
              Selected Projects
            </h3>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

              {PROJECTS.map((project) => (
                <div
                  key={project.id}
                  className="resume-entry space-y-1"
                >

                  <h4 className="text-sm font-semibold text-[#F4F3F6]">
                    {project.title}
                  </h4>

                  <p className="text-xs text-[#B3A4C4]">
                    {project.category} · {project.term}
                  </p>

                  <p className="text-xs text-[#C9C6D1]">
                    {project.course}
                  </p>

                  <p className="text-xs leading-relaxed text-[#C9C6D1]">
                    {project.summary}
                  </p>

                  <p className="text-xs leading-relaxed text-[#B3A4C4]">
                    Technologies: {project.stack.join(', ')}
                  </p>

                </div>
              ))}

            </div>
          </section>

          {/* Technical Skills */}
          <section className="space-y-3 border-t border-white/10 pt-5">

            <h3 className="resume-heading font-display text-base font-semibold text-[#E0B94A]">
              Technical Skills
            </h3>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">

              {CAPABILITIES.map((group) => (
                <div
                  key={group.title}
                  className="space-y-2"
                >

                  <h4 className="text-xs font-semibold text-[#F4F3F6]">
                    {group.title}
                  </h4>

                  <p className="text-xs leading-relaxed text-[#C9C6D1]">
                    {group.items.join(' · ')}
                  </p>

                </div>
              ))}

            </div>
          </section>

          {/* Footer */}
          <footer className="border-t border-white/10 pt-4 text-center text-xs text-[#A29EAD]">
            {CANDIDATE_PROFILE.name} · Student Digital Portfolio · 2026
          </footer>

        </div>
      </div>
    </div>
  );
};
