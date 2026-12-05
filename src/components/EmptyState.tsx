import { Plus, RotateCcw, SearchX } from 'lucide-react';

interface EmptyStateProps {
  variant: 'no-notes' | 'no-results';
  searchQuery?: string;
  activeCategoryLabel?: string;
  onCreateNote: () => void;
  onClearFilters?: () => void;
  onRestoreSamples?: () => void;
}

export function EmptyState({
  variant,
  searchQuery,
  activeCategoryLabel,
  onCreateNote,
  onClearFilters,
  onRestoreSamples,
}: EmptyStateProps) {
  if (variant === 'no-results') {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-[#E6E0F8] bg-white px-6 py-14 text-center">
        <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F5F3FF] text-[#6D28D9]">
          <SearchX className="h-7 w-7" aria-hidden="true" />
        </div>
        <h2 className="font-display text-lg font-semibold text-[#1E192B]">
          No matching notes found
        </h2>
        <p className="mt-1.5 max-w-md text-sm text-[#4A425D]">
          {searchQuery
            ? `No notes matched "${searchQuery}"${activeCategoryLabel ? ` in ${activeCategoryLabel}` : ''}.`
            : `There are no notes saved under ${activeCategoryLabel || 'this view'} yet.`}
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          {onClearFilters && (
            <button
              type="button"
              onClick={onClearFilters}
              className="inline-flex h-10 items-center justify-center rounded-xl border border-[#E6E0F8] bg-[#F7F5FF] px-4 text-sm font-medium text-[#4A425D] hover:bg-[#EFEAFF] hover:text-[#1E192B] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6D28D9]"
            >
              Reset Filters
            </button>
          )}
          <button
            type="button"
            onClick={onCreateNote}
            className="inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-[#6D28D9] px-4 text-sm font-medium text-white hover:bg-[#5B21B6] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6D28D9]"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>New Note</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-[#E6E0F8] bg-white px-6 py-16 text-center">
      <svg
        width="88"
        height="88"
        viewBox="0 0 88 88"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="mb-5"
      >
        <rect
          x="14"
          y="16"
          width="48"
          height="58"
          rx="10"
          fill="#F5F3FF"
          stroke="#D8CCF8"
          strokeWidth="1.5"
        />
        <rect
          x="26"
          y="12"
          width="48"
          height="58"
          rx="10"
          fill="#FFFFFF"
          stroke="#CBBBF6"
          strokeWidth="1.5"
        />
        <line
          x1="36"
          y1="28"
          x2="62"
          y2="28"
          stroke="#6D28D9"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <line
          x1="36"
          y1="39"
          x2="64"
          y2="39"
          stroke="#CBBBF6"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <line
          x1="36"
          y1="49"
          x2="56"
          y2="49"
          stroke="#E2D9FA"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>

      <h2 className="font-display text-xl font-semibold text-[#1E192B]">
        Your workspace is ready
      </h2>
      <p className="mt-2 max-w-md text-sm leading-relaxed text-[#4A425D]">
        Capture lecture notes, project briefs, personal reflections, and creative ideas. Everything stays organized and saved in your browser.
      </p>

      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={onCreateNote}
          className="inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-[#6D28D9] px-5 text-sm font-medium text-white shadow-sm hover:bg-[#5B21B6] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6D28D9]"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          <span>Create First Note</span>
        </button>

        {onRestoreSamples && (
          <button
            type="button"
            onClick={onRestoreSamples}
            className="inline-flex h-10 items-center justify-center gap-2 rounded-xl border border-[#E6E0F8] bg-[#F7F5FF] px-4 text-sm font-medium text-[#4A425D] hover:bg-[#EFEAFF] hover:text-[#1E192B] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6D28D9]"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>Load Sample Notes</span>
          </button>
        )}
      </div>
    </div>
  );
}
