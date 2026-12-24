import type { CourseChapter } from '@/types/accounting';
import { CHAPTERS_T1 } from './courses';
import { CHAPTERS_T2T3, SYLLABUS_MAP } from './coursesT2T3';

export const COURSE_CHAPTERS: CourseChapter[] = [...CHAPTERS_T1, ...CHAPTERS_T2T3].sort(
  (a, b) => a.number - b.number
);

export { SYLLABUS_MAP };

export const THEME_LABELS: Record<'T1' | 'T2' | 'T3', string> = {
  T1: 'Thème 1 — Fondements & Écritures courantes',
  T2: 'Thème 2 — Opérations d’inventaire',
  T3: 'Thème 3 — Analyse financière & Normes IFRS',
};

export function getChapterById(id?: string): CourseChapter | undefined {
  return COURSE_CHAPTERS.find((c) => c.id === id);
}

export function getChapterBySlug(slug: string): CourseChapter | undefined {
  return COURSE_CHAPTERS.find((c) => c.slug === slug);
}
