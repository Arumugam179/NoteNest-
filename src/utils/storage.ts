import { Note } from '../types/note';

const STORAGE_KEY = 'notenest_notes_v1';
const INITIALIZED_KEY = 'notenest_initialized_v1';

export function generateNoteId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `note_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
}

export function createSampleNotes(): Note[] {
  const now = Date.now();
  const hours = (h: number) => new Date(now - h * 60 * 60 * 1000).toISOString();

  return [
    {
      id: 'sample-academic-1',
      title: 'Human-Computer Interaction: Usability Heuristics',
      content:
        'Key principles for evaluating interface clarity:\n\n1. Visibility of system status — always provide clear confirmation after user actions like saving or deleting.\n2. Consistency and standards — maintain predictable navigation and button placement across desktop and mobile.\n3. Error prevention & recovery — validate empty form fields inline and ask for confirmation before destructive actions.',
      category: 'Academic',
      createdAt: hours(72),
      updatedAt: hours(3),
    },
    {
      id: 'sample-work-1',
      title: 'Frontend Architecture Sprint Checklist',
      content:
        'Finalize component separation before Friday code review:\n- Extract Local Storage persistence utilities into a dedicated module\n- Verify keyboard navigation (Tab order and Escape handling on dialogs)\n- Test responsive layout across 375px mobile, 768px tablet, and 1440px desktop viewports',
      category: 'Work',
      createdAt: hours(48),
      updatedAt: hours(8),
    },
    {
      id: 'sample-ideas-1',
      title: 'Portfolio Case Study: NoteNest Design System',
      content:
        'Document the color architecture in the README and case study:\n- 60% crisp off-white canvas (#FCFBFF) for reading comfort\n- 30% soft lavender surfaces (#F7F5FF) with hairline borders\n- 10% deep violet (#6D28D9) reserved strictly for primary actions and active navigation states.',
      category: 'Ideas',
      createdAt: hours(36),
      updatedAt: hours(18),
    },
    {
      id: 'sample-personal-1',
      title: 'Weekend Reading & Deep Focus Routine',
      content:
        'Books to finish this month:\n- The Design of Everyday Things (Chapters 4–6)\n- Designing Interfaces by Jenifer Tidwell\n\nMorning routine: 25 minutes of uninterrupted review with coffee before checking messages.',
      category: 'Personal',
      createdAt: hours(96),
      updatedAt: hours(28),
    },
    {
      id: 'sample-academic-2',
      title: 'Data Structures Review: Hash Tables & Caching',
      content:
        'Compare average O(1) lookup performance vs worst-case collision chains. Remember to review load factor resizing thresholds (typically 0.75) and how browser storage serializes key-value pairs as UTF-16 JSON strings.',
      category: 'Academic',
      createdAt: hours(120),
      updatedAt: hours(54),
    },
  ];
}

export function loadNotes(): Note[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    const initialized = window.localStorage.getItem(INITIALIZED_KEY);

    if (raw === null && !initialized) {
      const samples = createSampleNotes();
      saveNotes(samples);
      window.localStorage.setItem(INITIALIZED_KEY, 'true');
      return samples;
    }

    if (!raw) {
      return [];
    }

    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return [];
    }

    return parsed.filter(isValidNote);
  } catch {
    return [];
  }
}

export function saveNotes(notes: Note[]): boolean {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
    window.localStorage.setItem(INITIALIZED_KEY, 'true');
    return true;
  } catch {
    return false;
  }
}

function isValidNote(item: unknown): item is Note {
  if (typeof item !== 'object' || item === null) return false;
  const candidate = item as Record<string, unknown>;
  return (
    typeof candidate.id === 'string' &&
    typeof candidate.title === 'string' &&
    typeof candidate.content === 'string' &&
    (candidate.category === 'Personal' ||
      candidate.category === 'Academic' ||
      candidate.category === 'Work' ||
      candidate.category === 'Ideas') &&
    typeof candidate.createdAt === 'string' &&
    typeof candidate.updatedAt === 'string'
  );
}

export function formatNoteDate(isoString: string): string {
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) {
    return 'Unknown date';
  }
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(date);
}

export function formatNoteTimestamp(isoString: string): string {
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) {
    return 'Unknown time';
  }
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  }).format(date);
}
