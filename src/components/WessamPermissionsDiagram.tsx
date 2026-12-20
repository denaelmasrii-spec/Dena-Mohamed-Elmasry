import React from 'react';
import { Lock } from 'lucide-react';

interface WessamPermissionsDiagramProps {
  className?: string;
}

const EXTERNAL_FIRMS = [
  { title: 'Law Firm A', subtitle: 'Isolated bids & assigned cases' },
  { title: 'Law Firm B', subtitle: 'Isolated bids & assigned cases' },
] as const;

const BOUNDARY_GATES = [
  'Role-Scoped Views',
  'Blind Bid Evaluation',
  'Audit Trail',
] as const;

const MINISTRY_ROLES = [
  { title: 'Department Head', subtitle: 'Evaluates & awards bids' },
  { title: 'Case Supervisor', subtitle: 'Reviews deliverables' },
  { title: 'System Admin', subtitle: 'Manages role access' },
] as const;

export function WessamPermissionsDiagram({ className = '' }: WessamPermissionsDiagramProps) {
  return (
    <div
      dir="ltr"
      data-testid="wessam-permissions-diagram"
      className={`w-full h-full bg-white dark:bg-[#0B0B0D] wessam-dot-grid p-6 sm:p-10 flex items-center justify-center font-sans text-[#0D0D0F] dark:text-[#F4F4F5] select-none transition-colors duration-300 ${className}`}
    >
      <div className="w-full grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_44px_minmax(0,1.08fr)_44px_minmax(0,1fr)] items-stretch gap-y-5 md:gap-y-0">
        {/* Column 1: External Firms */}
        <div className="flex flex-col">
          <p className="font-mono-label text-[10px] uppercase tracking-[0.08em] text-[#A1A1AA] dark:text-[#71717A] mb-3 leading-[15px]">
            EXTERNAL FIRMS
          </p>
          <div className="flex-1 flex flex-col justify-between gap-2.5">
            <div className="bg-[#FAFAFA] dark:bg-[#121215] border border-[#E4E4E7] dark:border-[#27272A] rounded-lg px-3.5 py-3 text-left">
              <div className="text-[12px] font-medium text-[#0D0D0F] dark:text-[#F4F4F5] leading-snug">
                {EXTERNAL_FIRMS[0].title}
              </div>
              <div className="text-[11px] text-[#71717A] dark:text-[#A1A1AA] leading-snug mt-0.5">
                {EXTERNAL_FIRMS[0].subtitle}
              </div>
            </div>

            <div className="flex items-center gap-2 py-0.5" aria-hidden="true">
              <span className="h-px flex-1 border-t border-dashed border-[#E4E4E7] dark:border-[#27272A]" />
              <span className="text-[10px] text-[#A1A1AA] dark:text-[#71717A] whitespace-nowrap">
                No cross-firm visibility
              </span>
              <span className="h-px flex-1 border-t border-dashed border-[#E4E4E7] dark:border-[#27272A]" />
            </div>

            <div className="bg-[#FAFAFA] dark:bg-[#121215] border border-[#E4E4E7] dark:border-[#27272A] rounded-lg px-3.5 py-3 text-left">
              <div className="text-[12px] font-medium text-[#0D0D0F] dark:text-[#F4F4F5] leading-snug">
                {EXTERNAL_FIRMS[1].title}
              </div>
              <div className="text-[11px] text-[#71717A] dark:text-[#A1A1AA] leading-snug mt-0.5">
                {EXTERNAL_FIRMS[1].subtitle}
              </div>
            </div>
          </div>
        </div>

        {/* Left -> Center Thin 1px Connectors */}
        <div className="hidden md:flex flex-col" aria-hidden="true">
          <div className="h-[15px] mb-3 shrink-0" />
          <svg
            viewBox="0 0 44 200"
            preserveAspectRatio="none"
            className="w-full flex-1 overflow-visible"
          >
            <path
              d="M 0 32 H 18 Q 22 32 22 36 V 68 Q 22 72 26 72 H 44"
              fill="none"
              className="stroke-[#D4D4D8] dark:stroke-zinc-700"
              strokeWidth="1"
              vectorEffect="non-scaling-stroke"
            />
            <path
              d="M 0 168 H 18 Q 22 168 22 164 V 132 Q 22 128 26 128 H 44"
              fill="none"
              className="stroke-[#D4D4D8] dark:stroke-zinc-700"
              strokeWidth="1"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
        </div>

        {/* Column 2: Permissions Boundary */}
        <div className="flex flex-col">
          <p className="font-mono-label text-[10px] uppercase tracking-[0.08em] text-[#A1A1AA] dark:text-[#71717A] mb-3 leading-[15px] md:text-center">
            PERMISSIONS BOUNDARY
          </p>
          <div className="flex-1 flex flex-col justify-center">
            <div className="border border-indigo-900/20 dark:border-zinc-700 bg-indigo-950/[0.03] dark:bg-[#18181B]/80 rounded-xl p-4">
              <div className="flex items-center justify-center pb-3 border-b border-[#E4E4E7] dark:border-[#27272A]">
                <Lock
                  className="w-[14px] h-[14px] text-[#71717A] dark:text-[#A1A1AA]"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </div>
              <div className="divide-y divide-[#E4E4E7] dark:divide-[#27272A]">
                {BOUNDARY_GATES.map((label, idx) => (
                  <div
                    key={label}
                    className={`text-center text-[12px] font-medium text-[#0D0D0F] dark:text-[#F4F4F5] leading-snug ${
                      idx === BOUNDARY_GATES.length - 1 ? 'pt-3' : 'py-3'
                    }`}
                  >
                    {label}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Center -> Right Thin 1px Connectors */}
        <div className="hidden md:flex flex-col" aria-hidden="true">
          <div className="h-[15px] mb-3 shrink-0" />
          <svg
            viewBox="0 0 44 200"
            preserveAspectRatio="none"
            className="w-full flex-1 overflow-visible"
          >
            <path
              d="M 0 64 H 18 Q 22 64 22 60 V 32 Q 22 28 26 28 H 44"
              fill="none"
              className="stroke-[#D4D4D8] dark:stroke-zinc-700"
              strokeWidth="1"
              vectorEffect="non-scaling-stroke"
            />
            <path
              d="M 0 100 H 44"
              fill="none"
              className="stroke-[#D4D4D8] dark:stroke-zinc-700"
              strokeWidth="1"
              vectorEffect="non-scaling-stroke"
            />
            <path
              d="M 0 136 H 18 Q 22 136 22 140 V 168 Q 22 172 26 172 H 44"
              fill="none"
              className="stroke-[#D4D4D8] dark:stroke-zinc-700"
              strokeWidth="1"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
        </div>

        {/* Column 3: Ministry Roles */}
        <div className="flex flex-col">
          <p className="font-mono-label text-[10px] uppercase tracking-[0.08em] text-[#A1A1AA] dark:text-[#71717A] mb-3 leading-[15px]">
            MINISTRY ROLES
          </p>
          <div className="flex-1 flex flex-col justify-between gap-2.5">
            {MINISTRY_ROLES.map((role) => (
              <div
                key={role.title}
                className="bg-white dark:bg-[#121215] border border-[#E4E4E7] dark:border-[#27272A] rounded-lg px-3.5 py-2.5 text-left"
              >
                <div className="text-[12px] font-medium text-[#0D0D0F] dark:text-[#F4F4F5] leading-snug">
                  {role.title}
                </div>
                <div className="text-[11px] text-[#71717A] dark:text-[#A1A1AA] leading-snug mt-0.5">
                  {role.subtitle}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
