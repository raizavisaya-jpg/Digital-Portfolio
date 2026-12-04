import React from 'react';
import { CANDIDATE_PROFILE } from '../data/portfolioData';

interface NavbarProps {
  onOpenResume: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenResume }) => {
  return (
    <header className="no-print sticky top-0 z-40 border-b border-white/10 bg-[#242428]/92 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-6 lg:px-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#top"
          className="font-display text-lg font-semibold tracking-tight text-[#F4F3F6] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E0B94A] rounded-sm"
        >
          {CANDIDATE_PROFILE.name}
        </a>

        {/* Zone 2: 4 concise single-line nav links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#C5C2CE]"
        >
          <a
            href="#work"
            className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#F4F3F6] hover:underline underline-offset-4 decoration-[#E0B94A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E0B94A] rounded-sm"
          >
            Activities
          </a>
          <a
            href="#education"
            className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#F4F3F6] hover:underline underline-offset-4 decoration-[#E0B94A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E0B94A] rounded-sm"
          >
            Education
          </a>
          <a
            href="#skills"
            className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#F4F3F6] hover:underline underline-offset-4 decoration-[#E0B94A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E0B94A] rounded-sm"
          >
            Skills
          </a>
          <a
            href="#contact"
            className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#F4F3F6] hover:underline underline-offset-4 decoration-[#E0B94A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E0B94A] rounded-sm"
          >
            Contact
          </a>
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onOpenResume}
            className="px-4 py-2 text-sm font-semibold text-[#1E1E22] bg-[#E0B94A] rounded-lg transition-colors duration-150 hover:bg-[#EBD07A] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4F3F6] focus-visible:ring-offset-2 focus-visible:ring-offset-[#242428]"
          >
            Resume
          </button>
        </div>
      </div>
    </header>
  );
};
