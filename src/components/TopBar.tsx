import { Menu, Plus, Search, X } from 'lucide-react';
import { ActiveView } from '../types/note';

interface TopBarProps {
  activeView: ActiveView;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  onOpenMobileMenu: () => void;
  onCreateNote: () => void;
}

const VIEW_TITLES: Record<ActiveView, string> = {
  dashboard: 'Dashboard',
  all: 'All Notes',
  Personal: 'Personal Notes',
  Academic: 'Academic Notes',
  Work: 'Work Notes',
  Ideas: 'Ideas & Drafts',
};

export function TopBar({
  activeView,
  searchQuery,
  onSearchChange,
  onOpenMobileMenu,
  onCreateNote,
}: TopBarProps) {
  return (
    <header className="sticky top-0 z-20 bg-[#FCFBFF]/90 backdrop-blur-md border-b border-[#E6E0F8] px-4 sm:px-8 py-3.5">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={onOpenMobileMenu}
            aria-label="Open navigation menu"
            className="lg:hidden flex h-10 w-10 items-center justify-center rounded-xl border border-[#E6E0F8] bg-white text-[#4A425D] hover:bg-[#F7F5FF] hover:text-[#1E192B] transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6D28D9]"
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </button>

          <h1 className="font-display text-lg sm:text-xl font-semibold tracking-tight text-[#1E192B] truncate">
            {VIEW_TITLES[activeView]}
          </h1>
        </div>

        <div className="flex flex-1 items-center justify-end gap-3 max-w-xl">
          <div className="relative flex-1 max-w-md">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#756B8A]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search notes by title or content..."
              aria-label="Search notes by title or content"
              className="h-10 w-full rounded-xl border border-[#E6E0F8] bg-white pl-10 pr-9 text-sm text-[#1E192B] placeholder:text-[#8E84A3] transition-colors focus:border-[#7C3AED] focus:outline-none focus:ring-2 focus:ring-[#6D28D9]/20"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="Clear search"
                className="absolute right-2 top-1/2 -translate-y-1/2 flex h-7 w-7 items-center justify-center rounded-lg text-[#756B8A] hover:bg-[#F7F5FF] hover:text-[#1E192B] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6D28D9]"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={onCreateNote}
            className="hidden sm:inline-flex h-10 items-center gap-2 rounded-xl bg-[#6D28D9] px-4 text-sm font-medium text-white shadow-sm hover:bg-[#5B21B6] active:scale-[0.99] transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6D28D9] focus-visible:ring-offset-2"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>New Note</span>
          </button>
        </div>
      </div>
    </header>
  );
}
