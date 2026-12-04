import React from 'react';
import { ProjectCaseStudy } from '../data/portfolioData';

interface ProjectArtworkProps {
  variant: ProjectCaseStudy['artworkVariant'];
  className?: string;
}

export const ProjectArtwork: React.FC<ProjectArtworkProps> = ({ variant, className = '' }) => {
  if (variant === 'nocturne') {
    return (
      <div
        className={`relative w-full h-full overflow-hidden bg-[#222225] flex items-center justify-center p-6 ${className}`}
        aria-hidden="true"
      >
        <div className="relative w-full max-w-[320px] aspect-[4/3] flex items-center justify-between gap-4">
          <div className="flex flex-col justify-between h-full py-1 z-10">
            <div>
              <span className="block font-display font-bold text-[38px] leading-[0.9] tracking-tight text-[#6B5B7B]">
                NEW
              </span>
              <span className="block font-display font-bold text-[38px] leading-[0.9] tracking-tight text-[#E0B94A]">
                WAX
              </span>
            </div>
            <span className="text-[11px] font-mono tracking-wider text-[#B3A4C4]">
              ACTIVITY 01 · WEB
            </span>
          </div>

          <div className="relative w-36 h-36 shrink-0">
            <div className="absolute right-[-22px] top-1/2 -translate-y-1/2 w-32 h-32 rounded-full bg-[#161619] border border-white/10 flex items-center justify-center">
              <div className="w-10 h-10 rounded-full bg-[#E0B94A] flex items-center justify-center">
                <div className="w-2.5 h-2.5 rounded-full bg-[#161619]" />
              </div>
            </div>
            <div className="relative w-32 h-32 rounded-lg bg-gradient-to-br from-[#7B698D] via-[#5A4C6B] to-[#3B3247] border border-white/15 shadow-xl flex items-center justify-center">
              <div className="w-14 h-14 rounded-full bg-[#E0B94A] shadow-[0_0_28px_rgba(224,185,74,0.45)]" />
              <span className="absolute bottom-2.5 left-3 font-display text-[10px] font-semibold tracking-wider text-[#F4F3F6]/90">
                SLOW BURN
              </span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (variant === 'meridian') {
    return (
      <div
        className={`relative w-full h-full overflow-hidden bg-[#222225] flex items-center justify-center p-6 ${className}`}
        aria-hidden="true"
      >
        <div className="w-full max-w-[340px] rounded-xl bg-[#2B2B2E] border border-white/10 p-4 space-y-3">
          <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
            <span className="text-xs font-medium text-[#F4F3F6]">Weekly Allowance Log</span>
            <span className="text-[11px] font-mono tabular-nums text-[#E0B94A]">$184.50 Left</span>
          </div>
          <div className="space-y-2">
            {[
              { code: 'LAB-01', label: 'Course Textbooks', amt: '-$42.00', accent: true },
              { code: 'LAB-02', label: 'Campus Transit Pass', amt: '-$18.50', accent: false },
              { code: 'LAB-03', label: 'Study Cafe & Print', amt: '-$15.00', accent: false },
            ].map((row) => (
              <div
                key={row.code}
                className="flex items-center justify-between text-xs py-1.5 px-2.5 rounded-md bg-[#242428] border border-white/5"
              >
                <div className="flex items-center gap-2.5">
                  <span className="font-mono text-[11px] text-[#B3A4C4]">{row.code}</span>
                  <span className="text-[#E2E0E8]">{row.label}</span>
                </div>
                <span
                  className={`font-mono tabular-nums text-[11px] ${
                    row.accent ? 'text-[#E0B94A]' : 'text-[#C9C6D1]'
                  }`}
                >
                  {row.amt}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (variant === 'kinetik') {
    return (
      <div
        className={`relative w-full h-full overflow-hidden bg-[#222225] flex items-center justify-center p-6 ${className}`}
        aria-hidden="true"
      >
        <div className="w-full max-w-[320px] rounded-xl bg-[#2B2B2E] border border-white/10 p-4 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-[#F4F3F6]">Campus Clinic Booking</span>
            <span className="font-mono text-[11px] tabular-nums text-[#B3A4C4]">Step 2 of 4</span>
          </div>
          <div className="grid grid-cols-4 gap-1.5">
            <div className="h-1.5 rounded-full bg-[#6B5B7B]" />
            <div className="h-1.5 rounded-full bg-[#E0B94A]" />
            <div className="h-1.5 rounded-full bg-white/10" />
            <div className="h-1.5 rounded-full bg-white/10" />
          </div>
          <div className="space-y-2">
            <div className="h-8 rounded-md bg-[#242428] border border-[#6B5B7B]/60 px-3 flex items-center justify-between">
              <span className="text-[11px] text-[#E2E0E8]">General Checkup</span>
              <span className="text-[11px] text-[#E0B94A] font-medium">Selected</span>
            </div>
            <div className="h-8 rounded-md bg-[#242428] border border-white/10 px-3 flex items-center">
              <span className="text-[11px] text-[#A29EAD]">Student Slot · 10:00 AM</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`relative w-full h-full overflow-hidden bg-[#222225] flex items-center justify-center p-6 ${className}`}
      aria-hidden="true"
    >
      <div className="w-full max-w-[330px] rounded-xl bg-gradient-to-br from-[#35323C] to-[#242428] border border-white/10 p-5 flex flex-col justify-between gap-4">
        <div className="flex items-baseline justify-between border-b border-white/10 pb-3">
          <span className="font-display text-3xl font-bold tracking-tight text-[#F4F3F6]">
            Aa Bb
          </span>
          <span className="font-mono text-[11px] tabular-nums text-[#E0B94A]">AA 8.8:1</span>
        </div>
        <div className="space-y-2">
          <div className="flex items-center justify-between text-[11px] font-mono text-[#B3A4C4]">
            <span>Font Weight Scale</span>
            <span className="tabular-nums">600</span>
          </div>
          <div className="relative h-1.5 rounded-full bg-white/10">
            <div className="h-full w-2/3 rounded-full bg-[#6B5B7B]" />
            <div className="absolute top-1/2 left-2/3 -translate-y-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-[#E0B94A]" />
          </div>
        </div>
      </div>
    </div>
  );
};
