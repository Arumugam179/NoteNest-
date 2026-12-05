import {
  ArrowRight,
  BookOpen,
  Briefcase,
  Lightbulb,
  User,
} from 'lucide-react';
import {
  ActiveView,
  CATEGORIES,
  CATEGORY_META,
  Note,
  NoteCategory,
} from '../types/note';
import { formatNoteDate } from '../utils/storage';
import { EmptyState } from './EmptyState';
import { NoteCard } from './NoteCard';

interface DashboardViewProps {
  notes: Note[];
  categoryCounts: Record<NoteCategory, number>;
  onSelectView: (view: ActiveView) => void;
  onCreateNote: () => void;
  onViewNote: (note: Note) => void;
  onEditNote: (note: Note) => void;
  onDeleteNote: (note: Note) => void;
  onRestoreSamples: () => void;
}

const CATEGORY_ICONS: Record<NoteCategory, typeof User> = {
  Personal: User,
  Academic: BookOpen,
  Work: Briefcase,
  Ideas: Lightbulb,
};

export function DashboardView({
  notes,
  categoryCounts,
  onSelectView,
  onCreateNote,
  onViewNote,
  onEditNote,
  onDeleteNote,
  onRestoreSamples,
}: DashboardViewProps) {
  const recentNotes = [...notes]
    .sort(
      (a, b) =>
        new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
    )
    .slice(0, 4);

  const activeCategoriesCount = CATEGORIES.filter(
    (category) => categoryCounts[category] > 0
  ).length;

  const latestUpdatedAt =
    recentNotes.length > 0 ? formatNoteDate(recentNotes[0].updatedAt) : '—';

  return (
    <div className="space-y-10">
      <section aria-labelledby="overview-heading">
        <div className="flex flex-col gap-1 mb-5">
          <h2
            id="overview-heading"
            className="font-display text-2xl font-semibold tracking-tight text-[#1E192B] text-balance"
          >
            Notes Overview
          </h2>
          <p className="text-sm text-[#4A425D]">
            Track your saved notes across categories and jump back into recent work.
          </p>
        </div>

        <div className="grid grid-cols-1 divide-y sm:grid-cols-3 sm:divide-x sm:divide-y-0 divide-[#E6E0F8] rounded-2xl border border-[#E6E0F8] bg-white">
          <div className="px-6 py-5">
            <p className="text-xs font-medium text-[#756B8A]">Total Notes</p>
            <p className="mt-1.5 font-display text-3xl font-bold tracking-tight text-[#1E192B] tabular-nums">
              {notes.length}
            </p>
          </div>

          <div className="px-6 py-5">
            <p className="text-xs font-medium text-[#756B8A]">
              Active Categories
            </p>
            <p className="mt-1.5 font-display text-3xl font-bold tracking-tight text-[#1E192B] tabular-nums">
              {activeCategoriesCount}{' '}
              <span className="text-base font-normal text-[#756B8A]">
                / {CATEGORIES.length}
              </span>
            </p>
          </div>

          <div className="px-6 py-5">
            <p className="text-xs font-medium text-[#756B8A]">
              Last Updated
            </p>
            <p className="mt-1.5 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#1E192B] tabular-nums">
              {latestUpdatedAt}
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="categories-heading">
        <div className="mb-4 flex items-center justify-between gap-4">
          <h2
            id="categories-heading"
            className="font-display text-lg font-semibold text-[#1E192B]"
          >
            Category Organisation
          </h2>
          <button
            type="button"
            onClick={() => onSelectView('all')}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#6D28D9] hover:text-[#5B21B6] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6D28D9] rounded-md px-1"
          >
            <span>Browse all</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {CATEGORIES.map((category) => {
            const meta = CATEGORY_META[category];
            const Icon = CATEGORY_ICONS[category];
            const count = categoryCounts[category];

            return (
              <button
                key={category}
                type="button"
                onClick={() => onSelectView(category)}
                className="group flex flex-col items-start justify-between rounded-2xl border border-[#E6E0F8] bg-white p-5 text-left transition-all duration-150 hover:-translate-y-0.5 hover:border-[#CBBBF6] hover:shadow-[0_10px_24px_-14px_rgba(109,40,217,0.16)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6D28D9]"
              >
                <div className="flex w-full items-center justify-between gap-3">
                  <span
                    className={`flex h-10 w-10 items-center justify-center rounded-xl ${meta.surfaceTint} ${meta.accentText}`}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="font-display text-2xl font-bold text-[#1E192B] tabular-nums">
                    {count}
                  </span>
                </div>

                <div className="mt-4">
                  <h3 className="font-display text-base font-semibold text-[#1E192B] group-hover:text-[#5B21B6] transition-colors">
                    {category}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#756B8A]">
                    {meta.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      <section aria-labelledby="recent-notes-heading">
        <div className="mb-4 flex items-center justify-between gap-4">
          <h2
            id="recent-notes-heading"
            className="font-display text-lg font-semibold text-[#1E192B]"
          >
            Recently Updated
          </h2>
          {notes.length > 4 && (
            <button
              type="button"
              onClick={() => onSelectView('all')}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#6D28D9] hover:text-[#5B21B6] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6D28D9] rounded-md px-1"
            >
              <span>View all ({notes.length})</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>

        {recentNotes.length === 0 ? (
          <EmptyState
            variant="no-notes"
            onCreateNote={onCreateNote}
            onRestoreSamples={onRestoreSamples}
          />
        ) : (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {recentNotes.map((note) => (
              <NoteCard
                key={note.id}
                note={note}
                onView={onViewNote}
                onEdit={onEditNote}
                onDelete={onDeleteNote}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
