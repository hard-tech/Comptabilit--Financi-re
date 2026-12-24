'use client';

import React, { Suspense, useMemo, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { CheckCircle2, Clock, Map, Search } from 'lucide-react';
import { COURSE_CHAPTERS, SYLLABUS_MAP, THEME_LABELS } from '@/data/allCourses';
import { useProgress } from '@/context/ProgressContext';
import type { ExamTheme } from '@/types/accounting';

function CoursList() {
  const params = useSearchParams();
  const initialTheme = (params.get('theme') as ExamTheme | null) ?? 'ALL';
  const [theme, setTheme] = useState<'ALL' | ExamTheme>(initialTheme);
  const [search, setSearch] = useState('');
  const [showMap, setShowMap] = useState(false);
  const { state } = useProgress();

  const chapters = useMemo(() => {
    const q = search.trim().toLowerCase();
    return COURSE_CHAPTERS.filter((c) => {
      if (theme !== 'ALL' && c.theme !== theme) return false;
      if (!q) return true;
      const hay = [c.title, c.subtitle, c.definition, c.simpleExplanation, ...c.relatedAccounts, ...c.examTraps, ...c.summaryPoints]
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    });
  }, [theme, search]);

  return (
    <div className="space-y-6">
      <div className="sorbonne-card p-6 space-y-4">
        <div>
          <div className="text-xs font-bold uppercase tracking-widest text-[var(--brass)]">Cours complets • Fiches • Mini-quiz</div>
          <h2 className="font-serif-title text-2xl sm:text-3xl mt-1">Cours &amp; fiches de révision</h2>
          <p className="text-sm text-[var(--ink-muted)] mt-1 max-w-3xl">
            13 chapitres construits à partir des CM, des TD et des annales. Chaque chapitre propose une fiche complète,
            une fiche synthétique, une fiche express « H-2 » imprimable et un mini-quiz de vérification.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {(['ALL', 'T1', 'T2', 'T3'] as const).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTheme(t)}
              className={`px-3 py-1.5 rounded text-xs font-semibold cursor-pointer ${theme === t ? 'bg-[#14213d] text-[#f7f4ec]' : 'bg-[var(--surface)] text-[var(--ink-muted)]'}`}
            >
              {t === 'ALL' ? 'Tous les thèmes' : THEME_LABELS[t]}
            </button>
          ))}
          <div className="relative ml-auto">
            <Search className="w-3.5 h-3.5 absolute left-2.5 top-2.5 text-[var(--ink-muted)]" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Rechercher : 657, CCA, EBE, IFRS…"
              className="pl-8 pr-3 py-1.5 rounded border border-[var(--border)] bg-[var(--surface-low)] text-xs w-64"
            />
          </div>
          <button
            type="button"
            onClick={() => setShowMap((v) => !v)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded border border-[var(--border)] text-xs font-semibold cursor-pointer"
          >
            <Map className="w-3.5 h-3.5" /> {showMap ? 'Masquer' : 'Voir'} la carte du programme
          </button>
        </div>
      </div>

      {showMap && (
        <div className="sorbonne-card p-5 overflow-x-auto">
          <h3 className="font-serif-title text-lg mb-3">Ce qui est au programme… et ce qui ne l’est pas</h3>
          <table className="journal-table">
            <thead>
              <tr>
                <th>Thème</th>
                <th>Notion</th>
                <th>Statut</th>
                <th>Précision</th>
              </tr>
            </thead>
            <tbody>
              {SYLLABUS_MAP.map((s, i) => (
                <tr key={i}>
                  <td className="font-mono-num">{s.theme}</td>
                  <td className="font-medium">{s.notion}</td>
                  <td>
                    <span
                      className={`px-2 py-0.5 rounded text-[11px] font-bold whitespace-nowrap ${
                        s.status === 'Indispensable'
                          ? 'bg-[var(--teal-bg)] text-[var(--teal)]'
                          : s.status === 'Secondaire'
                          ? 'bg-[var(--amber-bg)] text-[var(--amber)]'
                          : 'bg-[var(--crimson-bg)] text-[var(--crimson)]'
                      }`}
                    >
                      {s.status}
                    </span>
                  </td>
                  <td className="text-xs">
                    {s.detail}
                    <div className="text-[var(--ink-muted)] italic mt-0.5">{s.sourceRef}</div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {chapters.map((c) => {
          const done = state.completedChapters.includes(c.id);
          const quiz = state.chapterQuizScores[c.id];
          return (
            <Link key={c.id} href={`/cours/${c.slug}`} className="sorbonne-card p-5 flex flex-col gap-2 hover:shadow-md transition">
              <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider">
                <span className="text-[var(--brass)]">Chapitre {c.number} • {c.theme}</span>
                {done && (
                  <span className="inline-flex items-center gap-1 text-[var(--teal)]">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Maîtrisé
                  </span>
                )}
              </div>
              <div className="font-serif-title text-lg leading-snug">{c.title}</div>
              <p className="text-xs text-[var(--ink-muted)] line-clamp-3">{c.subtitle}</p>
              <div className="mt-auto pt-2 flex items-center justify-between text-[11px] text-[var(--ink-muted)]">
                <span className="inline-flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" /> {c.estimatedMinutes} min
                </span>
                <span className="font-mono-num">{quiz !== undefined ? `Quiz : ${quiz} %` : `${c.relatedAccounts.length} comptes liés`}</span>
              </div>
            </Link>
          );
        })}
        {chapters.length === 0 && <p className="text-sm text-[var(--ink-muted)]">Aucun chapitre ne correspond à la recherche.</p>}
      </div>
    </div>
  );
}

export default function CoursPage() {
  return (
    <Suspense fallback={<div className="text-sm">Chargement…</div>}>
      <CoursList />
    </Suspense>
  );
}
