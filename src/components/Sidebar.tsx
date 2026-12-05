import {
  BookOpen,
  Briefcase,
  FolderKanban,
  LayoutDashboard,
  Lightbulb,
  Plus,
  StickyNote,
  User,
  X,
} from 'lucide-react';
import { ActiveView, CATEGORIES, NoteCategory } from '../types/note';

interface SidebarProps {
  activeView: ActiveView;
  onSelectView: (view: ActiveView) => void;
  onCreateNote: () => void;
  totalCount: number;
  categoryCounts: Record<NoteCategory, number>;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

const CATEGORY_ICONS: Record<NoteCategory, typeof User> = {
  Personal: User,
  Academic: BookOpen,
  Work: Briefcase,
  Ideas: Lightbulb,
};

export function Sidebar({
  activeView,
  onSelectView,
  onCreateNote,
  totalCount,
  categoryCounts,
  mobileOpen,
  onCloseMobile,
}: SidebarProps) {
  const handleSelect = (view: ActiveView) => {
    onSelectView(view);
    onCloseMobile();
  };

  const navContent = (
    <div className="flex h-full flex-col bg-[#F7F5FF] border-r border-[#E6E0F8] px-4 py-6">
      <div className="flex items-center justify-between px-2 mb-6">
        <button
          type="button"
          onClick={() => handleSelect('dashboard')}
          className="flex items-center gap-2.5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6D28D9] rounded-lg"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#6D28D9] text-white shadow-sm">
            <StickyNote className="h-4.5 w-4.5" aria-hidden="true" />
          </span>
          <span className="font-display text-lg font-bold tracking-tight text-[#1E192B] whitespace-nowrap shrink-0">
            NoteNest
          </span>
        </button>

        <button
          type="button"
          onClick={onCloseMobile}
          aria-label="Close navigation menu"
          className="lg:hidden flex h-10 w-10 items-center justify-center rounded-lg text-[#4A425D] hover:bg-[#EDE9FE] hover:text-[#1E192B] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6D28D9]"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      <button
        type="button"
        onClick={() => {
          onCloseMobile();
          onCreateNote();
        }}
        className="mb-6 flex w-full items-center justify-center gap-2 rounded-xl bg-[#6D28D9] px-4 py-2.5 text-sm font-medium text-white shadow-sm hover:bg-[#5B21B6] active:scale-[0.99] transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6D28D9] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F7F5FF] whitespace-nowrap shrink-0"
      >
        <Plus className="h-4 w-4" aria-hidden="true" />
        <span>New Note</span>
      </button>

      <nav aria-label="Primary navigation" className="flex-1 space-y-6 overflow-y-auto">
        <div>
          <p className="px-2.5 mb-2 text-xs font-medium text-[#756B8A]">
            Workspace
          </p>
          <ul className="space-y-1">
            <li>
              <button
                type="button"
                onClick={() => handleSelect('dashboard')}
                className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6D28D9] ${
                  activeView === 'dashboard'
                    ? 'bg-white text-[#5B21B6] shadow-[0_1px_3px_rgba(30,25,43,0.06)] border border-[#E6E0F8]'
                    : 'text-[#4A425D] hover:bg-[#EFEAFF] hover:text-[#1E192B] border border-transparent'
                }`}
              >
                <span className="flex items-center gap-2.5 whitespace-nowrap shrink-0">
                  <LayoutDashboard className="h-4 w-4" aria-hidden="true" />
                  <span>Dashboard</span>
                </span>
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => handleSelect('all')}
                className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6D28D9] ${
                  activeView === 'all'
                    ? 'bg-white text-[#5B21B6] shadow-[0_1px_3px_rgba(30,25,43,0.06)] border border-[#E6E0F8]'
                    : 'text-[#4A425D] hover:bg-[#EFEAFF] hover:text-[#1E192B] border border-transparent'
                }`}
              >
                <span className="flex items-center gap-2.5 whitespace-nowrap shrink-0">
                  <FolderKanban className="h-4 w-4" aria-hidden="true" />
                  <span>All Notes</span>
                </span>
                <span className="tabular-nums text-xs text-[#756B8A]">
                  {totalCount}
                </span>
              </button>
            </li>
          </ul>
        </div>

        <div>
          <p className="px-2.5 mb-2 text-xs font-medium text-[#756B8A]">
            Categories
          </p>
          <ul className="space-y-1">
            {CATEGORIES.map((category) => {
              const Icon = CATEGORY_ICONS[category];
              const isActive = activeView === category;
              return (
                <li key={category}>
                  <button
                    type="button"
                    onClick={() => handleSelect(category)}
                    className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6D28D9] ${
                      isActive
                        ? 'bg-white text-[#5B21B6] shadow-[0_1px_3px_rgba(30,25,43,0.06)] border border-[#E6E0F8]'
                        : 'text-[#4A425D] hover:bg-[#EFEAFF] hover:text-[#1E192B] border border-transparent'
                    }`}
                  >
                    <span className="flex items-center gap-2.5 whitespace-nowrap shrink-0">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                      <span>{category}</span>
                    </span>
                    <span className="tabular-nums text-xs text-[#756B8A]">
                      {categoryCounts[category]}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </nav>

      <div className="mt-6 pt-4 border-t border-[#E6E0F8] px-2">
        <p className="text-xs text-[#756B8A] leading-relaxed">
          Saved automatically in browser Local Storage.
        </p>
      </div>
    </div>
  );

  return (
    <>
      <aside className="hidden lg:block lg:w-[260px] lg:shrink-0 lg:sticky lg:top-0 lg:h-screen">
        {navContent}
      </aside>

      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <div
            className="fixed inset-0 bg-[#1E192B]/30 backdrop-blur-[2px]"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <div className="fixed inset-y-0 left-0 z-50 w-[272px] max-w-[85vw] shadow-xl">
            {navContent}
          </div>
        </div>
      )}
    </>
  );
}
