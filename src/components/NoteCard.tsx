import { Pencil, Trash2 } from 'lucide-react';
import { CATEGORY_META, Note } from '../types/note';
import { formatNoteDate } from '../utils/storage';

interface NoteCardProps {
  note: Note;
  onView: (note: Note) => void;
  onEdit: (note: Note) => void;
  onDelete: (note: Note) => void;
}

export function NoteCard({ note, onView, onEdit, onDelete }: NoteCardProps) {
  const categoryMeta = CATEGORY_META[note.category];

  return (
    <article
      onClick={() => onView(note)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onView(note);
        }
      }}
      tabIndex={0}
      role="button"
      aria-label={`Open note: ${note.title}`}
      className="group flex flex-col justify-between rounded-2xl border border-[#E6E0F8] bg-white p-5 text-left transition-all duration-150 ease-out hover:-translate-y-0.5 hover:border-[#CBBBF6] hover:shadow-[0_12px_28px_-14px_rgba(109,40,217,0.18)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6D28D9] cursor-pointer"
    >
      <div>
        <div className="mb-2.5 flex items-center gap-2 text-xs text-[#756B8A]">
          <span className={`font-medium ${categoryMeta.accentText}`}>
            {note.category}
          </span>
          <span aria-hidden="true">·</span>
          <time dateTime={note.updatedAt} className="tabular-nums">
            {formatNoteDate(note.updatedAt)}
          </time>
        </div>

        <h3 className="font-display text-base font-semibold leading-snug text-[#1E192B] line-clamp-2 group-hover:text-[#5B21B6] transition-colors">
          {note.title}
        </h3>

        <p className="mt-2.5 text-sm leading-relaxed text-[#4A425D] line-clamp-3 whitespace-pre-line">
          {note.content}
        </p>
      </div>

      <div className="mt-5 flex items-center justify-between pt-3.5 border-t border-[#F1ECFC]">
        <span className="text-xs font-medium text-[#756B8A] group-hover:text-[#6D28D9] transition-colors">
          Read note
        </span>

        <div
          className="flex items-center gap-1"
          onClick={(e) => e.stopPropagation()}
        >
          <button
            type="button"
            onClick={() => onEdit(note)}
            aria-label={`Edit ${note.title}`}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg px-2.5 text-xs font-medium text-[#4A425D] hover:bg-[#F5F3FF] hover:text-[#5B21B6] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6D28D9]"
          >
            <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Edit</span>
          </button>

          <button
            type="button"
            onClick={() => onDelete(note)}
            aria-label={`Delete ${note.title}`}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg px-2.5 text-xs font-medium text-[#756B8A] hover:bg-[#FEF2F2] hover:text-[#DC2626] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DC2626]"
          >
            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Delete</span>
          </button>
        </div>
      </div>
    </article>
  );
}
