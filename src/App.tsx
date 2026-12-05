import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUpDown, Plus } from 'lucide-react';
import { DashboardView } from './components/DashboardView';
import { DeleteConfirmModal } from './components/DeleteConfirmModal';
import { EmptyState } from './components/EmptyState';
import { NoteCard } from './components/NoteCard';
import { NoteModal, NoteModalMode } from './components/NoteModal';
import { Sidebar } from './components/Sidebar';
import { Toast, ToastMessage } from './components/Toast';
import { TopBar } from './components/TopBar';
import {
  ActiveView,
  CATEGORIES,
  Note,
  NoteCategory,
  NoteFormData,
  SortOption,
} from './types/note';
import {
  createSampleNotes,
  generateNoteId,
  loadNotes,
  saveNotes,
} from './utils/storage';

export default function App() {
  const [notes, setNotes] = useState<Note[]>(() => loadNotes());
  const [activeView, setActiveView] = useState<ActiveView>('dashboard');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortOption, setSortOption] = useState<SortOption>('updated-desc');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<NoteModalMode>('create');
  const [selectedNote, setSelectedNote] = useState<Note | null>(null);
  const [notePendingDelete, setNotePendingDelete] = useState<Note | null>(null);

  const [toast, setToast] = useState<ToastMessage | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    saveNotes(notes);
  }, [notes]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const showToast = useCallback(
    (text: string, tone: 'success' | 'info' = 'success') => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
      setToast({ id: Date.now(), text, tone });
      toastTimerRef.current = window.setTimeout(() => {
        setToast(null);
        toastTimerRef.current = null;
      }, 3200);
    },
    []
  );

  const categoryCounts = useMemo(() => {
    const counts: Record<NoteCategory, number> = {
      Personal: 0,
      Academic: 0,
      Work: 0,
      Ideas: 0,
    };
    for (const note of notes) {
      counts[note.category] += 1;
    }
    return counts;
  }, [notes]);

  const isCategoryView =
    activeView !== 'dashboard' && activeView !== 'all';

  const filteredNotes = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();

    const matching = notes.filter((note) => {
      if (isCategoryView && note.category !== activeView) {
        return false;
      }
      if (!normalizedQuery) {
        return true;
      }
      return (
        note.title.toLowerCase().includes(normalizedQuery) ||
        note.content.toLowerCase().includes(normalizedQuery)
      );
    });

    return matching.sort((a, b) => {
      if (sortOption === 'title-asc') {
        return a.title.localeCompare(b.title);
      }
      if (sortOption === 'created-desc') {
        return (
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );
      }
      return (
        new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
      );
    });
  }, [notes, activeView, isCategoryView, searchQuery, sortOption]);

  const handleOpenCreate = () => {
    setSelectedNote(null);
    setModalMode('create');
    setModalOpen(true);
  };

  const handleOpenView = (note: Note) => {
    setSelectedNote(note);
    setModalMode('view');
    setModalOpen(true);
  };

  const handleOpenEdit = (note: Note) => {
    setSelectedNote(note);
    setModalMode('edit');
    setModalOpen(true);
  };

  const handleSaveNote = (data: NoteFormData, existingId?: string) => {
    const now = new Date().toISOString();

    if (existingId) {
      setNotes((prev) =>
        prev.map((item) =>
          item.id === existingId
            ? {
                ...item,
                title: data.title,
                content: data.content,
                category: data.category,
                updatedAt: now,
              }
            : item
        )
      );
      setModalOpen(false);
      setSelectedNote(null);
      showToast('Note updated successfully.');
      return;
    }

    const newNote: Note = {
      id: generateNoteId(),
      title: data.title,
      content: data.content,
      category: data.category,
      createdAt: now,
      updatedAt: now,
    };

    setNotes((prev) => [newNote, ...prev]);
    setModalOpen(false);
    setSelectedNote(null);
    showToast('Note saved successfully.');
  };

  const handleConfirmDelete = (note: Note) => {
    setNotes((prev) => prev.filter((item) => item.id !== note.id));
    setNotePendingDelete(null);
    if (selectedNote?.id === note.id) {
      setModalOpen(false);
      setSelectedNote(null);
    }
    showToast('Note deleted.');
  };

  const handleRestoreSamples = () => {
    const samples = createSampleNotes();
    setNotes(samples);
    showToast('Sample notes restored.', 'info');
  };

  const handleClearFilters = () => {
    setSearchQuery('');
    if (isCategoryView) {
      setActiveView('all');
    }
  };

  const showDashboardOverview =
    activeView === 'dashboard' && searchQuery.trim() === '';

  const defaultModalCategory: NoteCategory = isCategoryView
    ? activeView
    : 'Personal';

  return (
    <div className="min-h-screen bg-[#FCFBFF] text-[#1E192B] flex">
      <Sidebar
        activeView={activeView}
        onSelectView={setActiveView}
        onCreateNote={handleOpenCreate}
        totalCount={notes.length}
        categoryCounts={categoryCounts}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <TopBar
          activeView={activeView}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
          onCreateNote={handleOpenCreate}
        />

        <main className="flex-1 px-4 sm:px-8 py-7 pb-24 sm:pb-10">
          <div className="mx-auto max-w-6xl">
            {showDashboardOverview ? (
              <DashboardView
                notes={notes}
                categoryCounts={categoryCounts}
                onSelectView={setActiveView}
                onCreateNote={handleOpenCreate}
                onViewNote={handleOpenView}
                onEditNote={handleOpenEdit}
                onDeleteNote={setNotePendingDelete}
                onRestoreSamples={handleRestoreSamples}
              />
            ) : (
              <div className="space-y-6">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div
                    role="tablist"
                    aria-label="Filter by category"
                    className="flex items-center gap-1 overflow-x-auto rounded-xl border border-[#E6E0F8] bg-[#F7F5FF] p-1"
                  >
                    <button
                      type="button"
                      role="tab"
                      aria-selected={
                        activeView === 'all' || activeView === 'dashboard'
                      }
                      onClick={() => setActiveView('all')}
                      className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-all whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6D28D9] ${
                        activeView === 'all' || activeView === 'dashboard'
                          ? 'bg-white text-[#5B21B6] shadow-sm border border-[#E6E0F8]'
                          : 'text-[#4A425D] hover:text-[#1E192B] border border-transparent'
                      }`}
                    >
                      All ({notes.length})
                    </button>

                    {CATEGORIES.map((category) => {
                      const active = activeView === category;
                      return (
                        <button
                          key={category}
                          type="button"
                          role="tab"
                          aria-selected={active}
                          onClick={() => setActiveView(category)}
                          className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-all whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6D28D9] ${
                            active
                              ? 'bg-white text-[#5B21B6] shadow-sm border border-[#E6E0F8]'
                              : 'text-[#4A425D] hover:text-[#1E192B] border border-transparent'
                          }`}
                        >
                          {category} ({categoryCounts[category]})
                        </button>
                      );
                    })}
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-3">
                    <span className="text-xs text-[#756B8A] tabular-nums whitespace-nowrap">
                      {filteredNotes.length}{' '}
                      {filteredNotes.length === 1 ? 'note' : 'notes'}
                    </span>

                    <div className="relative flex items-center">
                      <ArrowUpDown
                        className="pointer-events-none absolute left-3 h-3.5 w-3.5 text-[#756B8A]"
                        aria-hidden="true"
                      />
                      <select
                        value={sortOption}
                        onChange={(e) =>
                          setSortOption(e.target.value as SortOption)
                        }
                        aria-label="Sort notes"
                        className="h-9 rounded-xl border border-[#E6E0F8] bg-white pl-8 pr-3 text-xs font-medium text-[#4A425D] transition-colors focus:border-[#7C3AED] focus:outline-none focus:ring-2 focus:ring-[#6D28D9]/20"
                      >
                        <option value="updated-desc">Recently updated</option>
                        <option value="created-desc">Newest created</option>
                        <option value="title-asc">Title (A–Z)</option>
                      </select>
                    </div>
                  </div>
                </div>

                {notes.length === 0 ? (
                  <EmptyState
                    variant="no-notes"
                    onCreateNote={handleOpenCreate}
                    onRestoreSamples={handleRestoreSamples}
                  />
                ) : filteredNotes.length === 0 ? (
                  <EmptyState
                    variant="no-results"
                    searchQuery={searchQuery.trim()}
                    activeCategoryLabel={isCategoryView ? activeView : undefined}
                    onCreateNote={handleOpenCreate}
                    onClearFilters={handleClearFilters}
                  />
                ) : (
                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
                    {filteredNotes.map((note) => (
                      <NoteCard
                        key={note.id}
                        note={note}
                        onView={handleOpenView}
                        onEdit={handleOpenEdit}
                        onDelete={setNotePendingDelete}
                      />
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </main>
      </div>

      <button
        type="button"
        onClick={handleOpenCreate}
        aria-label="Create new note"
        className="sm:hidden fixed bottom-5 right-5 z-30 flex h-13 w-13 items-center justify-center rounded-2xl bg-[#6D28D9] text-white shadow-lg hover:bg-[#5B21B6] active:scale-95 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6D28D9] focus-visible:ring-offset-2"
      >
        <Plus className="h-6 w-6" aria-hidden="true" />
      </button>

      <NoteModal
        isOpen={modalOpen}
        mode={modalMode}
        note={selectedNote}
        defaultCategory={defaultModalCategory}
        onClose={() => {
          setModalOpen(false);
          setSelectedNote(null);
        }}
        onSave={handleSaveNote}
        onSwitchToEdit={() => setModalMode('edit')}
        onRequestDelete={(note) => setNotePendingDelete(note)}
      />

      <DeleteConfirmModal
        note={notePendingDelete}
        onCancel={() => setNotePendingDelete(null)}
        onConfirm={handleConfirmDelete}
      />

      <Toast toast={toast} onDismiss={() => setToast(null)} />
    </div>
  );
}
