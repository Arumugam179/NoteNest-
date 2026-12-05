export type NoteCategory = 'Personal' | 'Academic' | 'Work' | 'Ideas';

export type ActiveView = 'dashboard' | 'all' | NoteCategory;

export type SortOption = 'updated-desc' | 'created-desc' | 'title-asc';

export interface Note {
  id: string;
  title: string;
  content: string;
  category: NoteCategory;
  createdAt: string;
  updatedAt: string;
}

export interface NoteFormData {
  title: string;
  content: string;
  category: NoteCategory;
}

export interface CategoryMeta {
  name: NoteCategory;
  description: string;
  accentText: string;
  surfaceTint: string;
}

export const CATEGORIES: readonly NoteCategory[] = [
  'Personal',
  'Academic',
  'Work',
  'Ideas',
] as const;

export const CATEGORY_META: Record<NoteCategory, CategoryMeta> = {
  Academic: {
    name: 'Academic',
    description: 'Course lectures, research outlines, and study plans',
    accentText: 'text-[#5B21B6]',
    surfaceTint: 'bg-[#F3EEFF]',
  },
  Work: {
    name: 'Work',
    description: 'Sprint briefs, meeting takeaways, and project specs',
    accentText: 'text-[#4338CA]',
    surfaceTint: 'bg-[#EEF2FF]',
  },
  Personal: {
    name: 'Personal',
    description: 'Daily reflections, reading lists, and routines',
    accentText: 'text-[#7E22CE]',
    surfaceTint: 'bg-[#FAF5FF]',
  },
  Ideas: {
    name: 'Ideas',
    description: 'Portfolio concepts, product sketches, and drafts',
    accentText: 'text-[#6D28D9]',
    surfaceTint: 'bg-[#F5F3FF]',
  },
};
