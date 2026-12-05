import { FormEvent, useEffect, useState } from 'react';
import { Pencil, Trash2, X } from 'lucide-react';
import {
  CATEGORIES,
  CATEGORY_META,
  Note,
  NoteCategory,
  NoteFormData,
} from '../types/note';
import { formatNoteTimestamp } from '../utils/storage';

export type NoteModalMode = 'create' | 'edit' | 'view';

interface NoteModalProps {
  isOpen: boolean;
  mode: NoteModalMode;
  note: Note | null;
  defaultCategory?: NoteCategory;
  onClose: () => void;
  onSave: (data: NoteFormData, existingId?: string) => void;
  onSwitchToEdit: () => void;
  onRequestDelete: (note: Note) => void;
}

interface ValidationErrors {
  title?: string;
  content?: string;
}

export function NoteModal({
  isOpen,
  mode,
  note,
  defaultCategory = 'Personal',
  onClose,
  onSave,
  onSwitchToEdit,
  onRequestDelete,
}: NoteModalProps) {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [category, setCategory] = useState<NoteCategory>(defaultCategory);
  const [errors, setErrors] = useState<ValidationErrors>({});

  useEffect(() => {
    if (!isOpen) return;

    if ((mode === 'edit' || mode === 'view') && note) {
      setTitle(note.title);
      setContent(note.content);
      setCategory(note.category);
    } else {
      setTitle('');
      setContent('');
      setCategory(defaultCategory);
    }
    setErrors({});
  }, [isOpen, mode, note, defaultCategory]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const trimmedContent = content.trim();
  const wordCount = trimmedContent ? trimmedContent.split(/\s+/).length : 0;

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();

    const nextErrors: ValidationErrors = {};
    if (!title.trim()) {
      nextErrors.title = 'Please enter a note title before saving.';
    }
    if (!content.trim()) {
      nextErrors.content = 'Please write some content for your note.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    onSave(
      {
        title: title.trim(),
        content: content.trim(),
        category,
      },
      mode === 'edit' && note ? note.id : undefined
    );
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="note-modal-title"
    >
      <div
        className="fixed inset-0 bg-[#1E192B]/35 backdrop-blur-[2px]"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-2xl rounded-2xl border border-[#E6E0F8] bg-white shadow-2xl animate-modal-in overflow-hidden">
        {mode === 'view' && note ? (
          <div className="flex max-h-[88vh] flex-col">
            <div className="flex items-start justify-between gap-4 border-b border-[#F1ECFC] px-6 py-5">
              <div className="min-w-0">
                <div className="mb-2 flex flex-wrap items-center gap-2 text-xs text-[#756B8A]">
                  <span
                    className={`font-medium ${CATEGORY_META[note.category].accentText}`}
                  >
                    {note.category}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">
                    Updated {formatNoteTimestamp(note.updatedAt)}
                  </span>
                </div>
                <h2
                  id="note-modal-title"
                  className="font-display text-xl font-semibold text-[#1E192B] leading-snug"
                >
                  {note.title}
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close note"
                className="flex h-9 w-9 items-center justify-center rounded-xl text-[#756B8A] hover:bg-[#F7F5FF] hover:text-[#1E192B] transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6D28D9]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-6">
              <p className="text-[15px] leading-7 text-[#342D46] whitespace-pre-wrap">
                {note.content}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#F1ECFC] bg-[#FCFBFF] px-6 py-4">
              <span className="text-xs text-[#756B8A] tabular-nums">
                Created {formatNoteTimestamp(note.createdAt)}
              </span>

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => onRequestDelete(note)}
                  className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-[#FEE2E2] bg-white px-3.5 text-sm font-medium text-[#DC2626] hover:bg-[#FEF2F2] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DC2626]"
                >
                  <Trash2 className="h-4 w-4" aria-hidden="true" />
                  <span>Delete</span>
                </button>

                <button
                  type="button"
                  onClick={onSwitchToEdit}
                  className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-[#6D28D9] px-4 text-sm font-medium text-white shadow-sm hover:bg-[#5B21B6] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6D28D9]"
                >
                  <Pencil className="h-4 w-4" aria-hidden="true" />
                  <span>Edit Note</span>
                </button>
              </div>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="flex max-h-[90vh] flex-col">
            <div className="flex items-center justify-between border-b border-[#F1ECFC] px-6 py-4">
              <h2
                id="note-modal-title"
                className="font-display text-lg font-semibold text-[#1E192B]"
              >
                {mode === 'edit' ? 'Edit Note' : 'Create New Note'}
              </h2>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close editor"
                className="flex h-9 w-9 items-center justify-center rounded-xl text-[#756B8A] hover:bg-[#F7F5FF] hover:text-[#1E192B] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6D28D9]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="flex-1 space-y-5 overflow-y-auto px-6 py-5">
              <div>
                <label
                  htmlFor="note-title-input"
                  className="mb-1.5 block text-sm font-medium text-[#1E192B]"
                >
                  Title
                </label>
                <input
                  id="note-title-input"
                  type="text"
                  value={title}
                  autoFocus
                  maxLength={140}
                  onChange={(e) => {
                    setTitle(e.target.value);
                    if (errors.title) {
                      setErrors((prev) => ({ ...prev, title: undefined }));
                    }
                  }}
                  placeholder="Enter a clear title for your note"
                  aria-invalid={Boolean(errors.title)}
                  aria-describedby={errors.title ? 'note-title-error' : undefined}
                  className={`h-11 w-full rounded-xl border bg-white px-3.5 text-sm text-[#1E192B] placeholder:text-[#8E84A3] transition-colors focus:outline-none focus:ring-2 ${
                    errors.title
                      ? 'border-[#DC2626] focus:border-[#DC2626] focus:ring-[#DC2626]/20'
                      : 'border-[#E6E0F8] focus:border-[#7C3AED] focus:ring-[#6D28D9]/20'
                  }`}
                />
                {errors.title && (
                  <p
                    id="note-title-error"
                    role="alert"
                    className="mt-1.5 text-xs font-medium text-[#DC2626]"
                  >
                    {errors.title}
                  </p>
                )}
              </div>

              <div>
                <span className="mb-1.5 block text-sm font-medium text-[#1E192B]">
                  Category
                </span>
                <div
                  role="radiogroup"
                  aria-label="Note category"
                  className="grid grid-cols-2 sm:grid-cols-4 gap-2 rounded-xl bg-[#F7F5FF] p-1.5 border border-[#E6E0F8]"
                >
                  {CATEGORIES.map((item) => {
                    const selected = category === item;
                    return (
                      <button
                        key={item}
                        type="button"
                        role="radio"
                        aria-checked={selected}
                        onClick={() => setCategory(item)}
                        className={`h-9 rounded-lg px-3 text-xs font-medium transition-all whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6D28D9] ${
                          selected
                            ? 'bg-white text-[#5B21B6] shadow-sm border border-[#E6E0F8]'
                            : 'text-[#4A425D] hover:text-[#1E192B] border border-transparent'
                        }`}
                      >
                        {item}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <div className="mb-1.5 flex items-center justify-between gap-2">
                  <label
                    htmlFor="note-content-input"
                    className="block text-sm font-medium text-[#1E192B]"
                  >
                    Content
                  </label>
                  <span className="text-xs text-[#756B8A] tabular-nums">
                    {wordCount} {wordCount === 1 ? 'word' : 'words'} · {content.length} chars
                  </span>
                </div>
                <textarea
                  id="note-content-input"
                  rows={8}
                  value={content}
                  onChange={(e) => {
                    setContent(e.target.value);
                    if (errors.content) {
                      setErrors((prev) => ({ ...prev, content: undefined }));
                    }
                  }}
                  placeholder="Write your notes, key takeaways, or action items here..."
                  aria-invalid={Boolean(errors.content)}
                  aria-describedby={
                    errors.content ? 'note-content-error' : undefined
                  }
                  className={`w-full resize-y rounded-xl border bg-white p-3.5 text-sm leading-relaxed text-[#1E192B] placeholder:text-[#8E84A3] transition-colors focus:outline-none focus:ring-2 ${
                    errors.content
                      ? 'border-[#DC2626] focus:border-[#DC2626] focus:ring-[#DC2626]/20'
                      : 'border-[#E6E0F8] focus:border-[#7C3AED] focus:ring-[#6D28D9]/20'
                  }`}
                />
                {errors.content && (
                  <p
                    id="note-content-error"
                    role="alert"
                    className="mt-1.5 text-xs font-medium text-[#DC2626]"
                  >
                    {errors.content}
                  </p>
                )}
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 border-t border-[#F1ECFC] bg-[#FCFBFF] px-6 py-4">
              <button
                type="button"
                onClick={onClose}
                className="inline-flex h-10 items-center justify-center rounded-xl border border-[#E6E0F8] bg-white px-4 text-sm font-medium text-[#4A425D] hover:bg-[#F7F5FF] hover:text-[#1E192B] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6D28D9]"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="inline-flex h-10 items-center justify-center rounded-xl bg-[#6D28D9] px-5 text-sm font-medium text-white shadow-sm hover:bg-[#5B21B6] active:scale-[0.99] transition-all whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6D28D9]"
              >
                {mode === 'edit' ? 'Save Changes' : 'Save Note'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
