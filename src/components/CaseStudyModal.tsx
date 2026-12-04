
import React, { useEffect } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { ProjectCaseStudy } from '../data/portfolioData';

interface CaseStudyModalProps {
  project: ProjectCaseStudy | null;
  onClose: () => void;
}

export const CaseStudyModal: React.FC<CaseStudyModalProps> = ({
  project,
  onClose,
}) => {
  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="no-print fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 sm:p-6 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-white/10 bg-[#2B2B2E] text-[#F4F3F6] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-white/10 bg-[#2B2B2E]/95 px-6 py-4 backdrop-blur-sm">
          <div className="flex items-center gap-2 text-xs text-[#B3A4C4]">
            <span>{project.activityLabel}</span>
            <span aria-hidden="true">·</span>
            <span>{project.category}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">
              {project.term}
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close activity details"
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 text-[#C5C2CE] transition-colors duration-150 hover:bg-white/10 hover:text-[#F4F3F6] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E0B94A]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Actual Project Screenshot */}
        <div className="h-56 sm:h-64 w-full overflow-hidden border-b border-white/10 bg-[#242428]">
          <img
            src={project.image}
            alt={`${project.title} screenshot`}
            className="h-full w-full object-cover object-top"
          />
        </div>

        {/* Project Details */}
        <div className="space-y-8 p-6 sm:p-8">

          {/* Project Introduction */}
          <div className="space-y-3">
            <h2
              id="case-study-title"
              className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#F4F3F6]"
            >
              {project.title}
            </h2>

            <p className="text-sm text-[#B3A4C4]">
              Course:{' '}
              <span className="text-[#F4F3F6]">
                {project.course}
              </span>

              <span
                className="mx-2 text-white/25"
                aria-hidden="true"
              >
                ·
              </span>

              Duration:{' '}
              <span className="text-[#F4F3F6]">
                {project.duration}
              </span>
            </p>

            <p className="text-base leading-relaxed text-[#D8D5E0]">
              {project.summary}
            </p>
          </div>

          {/* Project Deliverables */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-y border-white/10 py-5">
            {project.deliverables.map((item) => (
              <div
                key={item.label}
                className="space-y-1"
              >
                <div className="font-display text-2xl font-semibold tabular-nums text-[#E0B94A]">
                  {item.value}
                </div>

                <div className="text-xs text-[#B8B5C2]">
                  {item.label}
                </div>
              </div>
            ))}
          </div>

          {/* Objective and Implementation */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-2">
              <h3 className="font-display text-base font-semibold text-[#F4F3F6]">
                Activity Objective
              </h3>

              <p className="text-sm leading-relaxed text-[#C9C6D1]">
                {project.objective}
              </p>
            </div>

            <div className="space-y-2">
              <h3 className="font-display text-base font-semibold text-[#F4F3F6]">
                What I Built
              </h3>

              <p className="text-sm leading-relaxed text-[#C9C6D1]">
                {project.implementation}
              </p>
            </div>
          </div>

          {/* Key Learnings */}
          <div className="space-y-3">
            <h3 className="font-display text-base font-semibold text-[#F4F3F6]">
              Key Learnings
            </h3>

            <ul className="space-y-2 text-sm text-[#D8D5E0]">
              {project.learnings.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-3"
                >
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#6B5B7B]" />

                  <span className="leading-relaxed">
                    {point}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Project Footer */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-white/10 pt-6">
            <div className="text-xs text-[#B3A4C4]">
              <span className="text-[#8E8A99] mr-2">
                Tools:
              </span>

              {project.stack.join(' · ')}
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 px-4 py-2 text-xs font-medium text-[#F4F3F6] transition-colors duration-150 hover:bg-white/10 whitespace-nowrap"
              >
                View Repository
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>

              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center rounded-lg bg-[#E0B94A] px-4 py-2 text-xs font-semibold text-[#1E1E22] transition-colors duration-150 hover:bg-[#EBD07A] whitespace-nowrap cursor-pointer"
              >
                Back to Activities
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
