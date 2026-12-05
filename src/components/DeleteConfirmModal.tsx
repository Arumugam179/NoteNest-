import { useEffect } from 'react';
import { AlertTriangle, X } from 'lucide-react';
import { Note } from '../types/note';

interface DeleteConfirmModalProps {
  note: Note | null;
  onCancel: () => void;
  onConfirm: (note: Note) => void;
}

export function DeleteConfirmModal({
  note,
  onCancel,
  onConfirm,
}: DeleteConfirmModalProps) {
  useEffect(() => {
    if (!note) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onCancel();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [note, onCancel]);

  if (!note) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="alertdialog"
      aria-modal="true"
      aria-labelledby="delete-dialog-title"
      aria-describedby="delete-dialog-description"
    >
      <div
        className="fixed inset-0 bg-[#1E192B]/35 backdrop-blur-[2px]"
        onClick={onCancel}
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-md rounded-2xl border border-[#E6E0F8] bg-white p-6 shadow-2xl animate-modal-in">
        <div className="flex items-start justify-between gap-4">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FEF2F2] text-[#DC2626] shrink-0">
            <AlertTriangle className="h-5 w-5" aria-hidden="true" />
          </div>

          <button
            type="button"
            onClick={onCancel}
            aria-label="Cancel deletion"
            className="flex h-9 w-9 items-center justify-center rounded-xl text-[#756B8A] hover:bg-[#F7F5FF] hover:text-[#1E192B] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6D28D9]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <h2
          id="delete-dialog-title"
          className="mt-4 font-display text-lg font-semibold text-[#1E192B]"
        >
          Delete this note?
        </h2>
        <p
          id="delete-dialog-description"
          className="mt-2 text-sm leading-relaxed text-[#4A425D]"
        >
          You are about to permanently delete{' '}
          <span className="font-medium text-[#1E192B]">"{note.title}"</span>.
          This action cannot be undone.
        </p>

        <div className="mt-6 flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="inline-flex h-10 items-center justify-center rounded-xl border border-[#E6E0F8] bg-white px-4 text-sm font-medium text-[#4A425D] hover:bg-[#F7F5FF] hover:text-[#1E192B] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6D28D9]"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={() => onConfirm(note)}
            className="inline-flex h-10 items-center justify-center rounded-xl bg-[#DC2626] px-4 text-sm font-medium text-white shadow-sm hover:bg-[#B91C1C] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DC2626]"
          >
            Delete Note
          </button>
        </div>
      </div>
    </div>
  );
}
