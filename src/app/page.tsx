'use client';

import React, { useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  BookOpen,
  CheckSquare,
  Download,
  Layers,
  PenTool,
  ShieldAlert,
  Sparkles,
  Timer,
  Trash2,
  Upload,
} from 'lucide-react';
import { useProgress } from '@/context/ProgressContext';
import { COURSE_CHAPTERS, THEME_LABELS } from '@/data/allCourses';
import { QCM_BANK } from '@/data/qcmBank';
import { FLASHCARDS_BANK } from '@/data/pcgAndFlashcards';
import type { ExamTheme } from '@/types/accounting';

const THEMES: ExamTheme[] = ['T1', 'T2', 'T3'];

export default function DashboardPage() {
  const { state, hydrated, exportProgressJson, importProgressJson, resetAllProgress } = useProgress();
  const [resetArmed, setResetArmed] = useState(false);
  const [importMsg, setImportMsg] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const themeStats = useMemo(() => {
    return THEMES.map((t) => {
      const chapters = COURSE_CHAPTERS.filter((c) => c.theme === t);
      const doneChapters = chapters.filter((c) => state.completedChapters.includes(c.id)).length;
      const bank = QCM_BANK.filter((q) => q.theme === t);
      const attempts = Object.values(state.qcmHistory).filter((h) => h.theme === t);
      const success = attempts.filter((h) => h.lastCorrect).length;
      const qcmRate = attempts.length ? Math.round((success / attempts.length) * 100) : 0;
      const chapterRate = chapters.length ? Math.round((doneChapters / chapters.length) * 100) : 0;
      const errors = state.errors.filter((e) => !e.resolved && e.theme === t).length;
      const mastery = Math.round(chapterRate * 0.4 + qcmRate * 0.6);
      return { t, chapters, doneChapters, bankSize: bank.length, attempts: attempts.length, qcmRate, errors, mastery };
    });
  }, [state]);

  const weakest = [...themeStats].sort((a, b) => a.mastery - b.mastery)[0];
  const activeErrors = state.errors.filter((e) => !e.resolved);
  const dueCards = FLASHCARDS_BANK.filter((c) => {
    const s = state.flashcardsSrs[c.id];
    return !s || s.nextReviewAt <= Date.now();
  }).length;
  const lastExams = state.mockExams.slice(0, 5);
  const nextChapter = COURSE_CHAPTERS.find((c) => !state.completedChapters.includes(c.id));

  const recommendation = (() => {
    if (state.activeExam) {
      return { title: 'Reprendre votre partiel blanc en cours', text: 'Votre épreuve est sauvegardée : le chronomètre reprend là où vous l’avez laissé.', href: '/partiel', cta: 'Reprendre l’épreuve' };
    }
    if (activeErrors.length >= 5) {
      return { title: `Corriger vos ${activeErrors.length} erreurs actives`, text: 'Vous perdez des points sur des erreurs déjà commises. Une série ciblée sur vos erreurs est le meilleur investissement de temps.', href: '/qcm?mode=errors', cta: 'Lancer la série « mes erreurs »' };
    }
    if (nextChapter && state.completedChapters.length < 4) {
      return { title: `Étudier le chapitre ${nextChapter.number}`, text: nextChapter.title, href: `/cours/${nextChapter.slug}`, cta: 'Ouvrir le cours' };
    }
    if (dueCards > 15) {
      return { title: `${dueCards} flashcards à réviser`, text: 'La répétition espacée ancre définitivement les comptes, les règles et les pièges.', href: '/comptes?tab=flashcards', cta: 'Réviser les cartes' };
    }
    if (weakest) {
      return { title: `Renforcer votre point faible : ${weakest.t}`, text: `${THEME_LABELS[weakest.t]} — maîtrise estimée ${weakest.mastery} %.`, href: `/qcm?theme=${weakest.t}`, cta: 'Série de QCM ciblée' };
    }
    return { title: 'Passer un partiel blanc complet', text: '30 questions, 1h30, sans document ni calculatrice.', href: '/partiel', cta: 'Démarrer' };
  })();

  const handleExport = () => {
    const blob = new Blob([exportProgressJson()], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `progression_compta_sorbonne_${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (!f) return;
    const ok = importProgressJson(await f.text());
    setImportMsg(ok ? 'Progression importée avec succès.' : 'Fichier invalide.');
    e.target.value = '';
  };

  if (!hydrated) {
    return <div className="sorbonne-panel p-6 text-sm text-[var(--ink-muted)]">Chargement de votre progression…</div>;
  }

  return (
    <div className="space-y-6">
      {/* Hero */}
      <section className="sorbonne-card p-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-3">
          <div className="text-xs font-bold uppercase tracking-widest text-[var(--brass)]">
            Comptabilité financière — L1 Gestion • Partiel : 1h30 • 30 QCM • tout ou rien
          </div>
          <h2 className="font-serif-title text-2xl sm:text-3xl">Votre parcours de révision</h2>
          <p className="text-sm text-[var(--ink-muted)] max-w-2xl">
            Comprendre avant de mémoriser : chaque cours, exercice et QCM suit fidèlement le programme de Paris 1 Panthéon-Sorbonne
            (réforme PCG 2025, inventaire, analyse financière et normes IFRS). Votre progression est sauvegardée automatiquement dans ce navigateur.
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
            <Kpi label="Chapitres maîtrisés" value={`${state.completedChapters.length} / ${COURSE_CHAPTERS.length}`} />
            <Kpi label="QCM tentés" value={`${Object.keys(state.qcmHistory).length}`} />
            <Kpi label="Erreurs actives" value={`${activeErrors.length}`} tone={activeErrors.length ? 'crimson' : 'teal'} />
            <Kpi label="Dernier partiel" value={lastExams[0] ? `${lastExams[0].gradeOn20.toFixed(1)} / 20` : '—'} />
          </div>
        </div>

        <div className="rounded border border-[var(--brass)] bg-[var(--brass-soft)] p-5 flex flex-col justify-between gap-3">
          <div>
            <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[var(--amber)]">
              <Sparkles className="w-4 h-4" /> Prochaine activité recommandée
            </div>
            <div className="font-serif-title text-lg mt-2">{recommendation.title}</div>
            <p className="text-xs text-[var(--ink-muted)] mt-1">{recommendation.text}</p>
          </div>
          <Link
            href={recommendation.href}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded bg-[#14213d] text-[#f7f4ec] text-xs font-bold uppercase tracking-wider hover:bg-[#1e325c]"
          >
            {recommendation.cta} <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* Themes */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {themeStats.map((s) => (
          <div key={s.t} className="sorbonne-card p-5 space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-mono-num text-xs font-bold px-2 py-0.5 rounded bg-[#14213d] text-[#f7f4ec]">{s.t}</span>
              <span className="font-mono-num text-2xl font-semibold">{s.mastery} %</span>
            </div>
            <div className="text-sm font-semibold">{THEME_LABELS[s.t]}</div>
            <div className="h-2 rounded bg-[var(--surface)] overflow-hidden">
              <div className="h-full bg-[var(--brass)]" style={{ width: `${s.mastery}%` }} />
            </div>
            <ul className="text-xs text-[var(--ink-muted)] space-y-0.5">
              <li>Chapitres : {s.doneChapters} / {s.chapters.length}</li>
              <li>QCM : {s.attempts} tentés • {s.qcmRate} % de réussite ({s.bankSize} en banque)</li>
              <li>Erreurs actives : {s.errors}</li>
            </ul>
            <div className="flex flex-wrap gap-2 pt-1">
              <Link href={`/cours?theme=${s.t}`} className="text-xs font-semibold px-2.5 py-1.5 rounded bg-[var(--surface)] hover:bg-[var(--surface-high)]">Cours</Link>
              <Link href={`/qcm?theme=${s.t}`} className="text-xs font-semibold px-2.5 py-1.5 rounded bg-[var(--surface)] hover:bg-[var(--surface-high)]">Série QCM</Link>
            </div>
          </div>
        ))}
      </section>

      {/* Parcours */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 sorbonne-card p-5">
          <h3 className="font-serif-title text-lg mb-3">Parcours des 13 chapitres</h3>
          <div className="divide-y divide-[var(--border)]">
            {COURSE_CHAPTERS.map((c) => {
              const done = state.completedChapters.includes(c.id);
              const quiz = state.chapterQuizScores[c.id];
              return (
                <Link key={c.id} href={`/cours/${c.slug}`} className="flex items-center justify-between gap-3 py-2.5 hover:bg-[var(--surface)]/40 px-2 rounded">
                  <div className="flex items-center gap-3 min-w-0">
                    <span className={`w-7 h-7 shrink-0 rounded-full flex items-center justify-center text-xs font-mono-num font-bold ${done ? 'bg-[var(--teal)] text-white' : 'bg-[var(--surface)]'}`}>
                      {c.number}
                    </span>
                    <div className="min-w-0">
                      <div className="text-sm font-medium truncate">{c.title}</div>
                      <div className="text-[11px] text-[var(--ink-muted)]">{c.theme} • {c.estimatedMinutes} min</div>
                    </div>
                  </div>
                  <span className="text-[11px] font-mono-num text-[var(--ink-muted)] shrink-0">
                    {quiz !== undefined ? `Quiz ${quiz} %` : done ? 'Maîtrisé' : 'À étudier'}
                  </span>
                </Link>
              );
            })}
          </div>
        </div>

        <div className="space-y-4">
          <div className="sorbonne-card p-5 space-y-2">
            <h3 className="font-serif-title text-lg">Accès rapides</h3>
            {[
              { href: '/comprendre', icon: Sparkles, label: 'Je ne comprends pas…' },
              { href: '/exercices', icon: PenTool, label: 'Écritures au journal' },
              { href: '/comptes', icon: Layers, label: `Flashcards (${dueCards} à revoir)` },
              { href: '/qcm', icon: CheckSquare, label: 'Banque de QCM & pièges' },
              { href: '/erreurs', icon: ShieldAlert, label: 'Mon carnet d’erreurs' },
              { href: '/partiel', icon: Timer, label: 'Partiel blanc 1h30' },
              { href: '/documents', icon: BookOpen, label: 'Mes documents de cours' },
            ].map((l) => (
              <Link key={l.href} href={l.href} className="flex items-center gap-2 text-sm px-2 py-1.5 rounded hover:bg-[var(--surface)]">
                <l.icon className="w-4 h-4 text-[var(--brass)]" /> {l.label}
              </Link>
            ))}
          </div>

          <div className="sorbonne-card p-5 space-y-2">
            <h3 className="font-serif-title text-lg">Historique des partiels blancs</h3>
            {lastExams.length === 0 ? (
              <p className="text-xs text-[var(--ink-muted)]">Aucun partiel blanc terminé pour l’instant.</p>
            ) : (
              <ul className="text-xs space-y-1.5">
                {lastExams.map((e) => (
                  <li key={e.id} className="flex justify-between gap-2">
                    <span className="truncate">{new Date(e.date).toLocaleDateString('fr-FR')} — {e.examTitle}</span>
                    <span className="font-mono-num font-bold">{e.gradeOn20.toFixed(1)} / 20</span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="sorbonne-card p-5 space-y-2">
            <h3 className="font-serif-title text-lg">Sauvegarde</h3>
            <div className="flex flex-wrap gap-2">
              <button type="button" onClick={handleExport} className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-2 rounded bg-[var(--surface)] hover:bg-[var(--surface-high)] cursor-pointer">
                <Download className="w-3.5 h-3.5" /> Exporter
              </button>
              <button type="button" onClick={() => fileRef.current?.click()} className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-2 rounded bg-[var(--surface)] hover:bg-[var(--surface-high)] cursor-pointer">
                <Upload className="w-3.5 h-3.5" /> Importer
              </button>
              <input ref={fileRef} type="file" accept="application/json" className="hidden" onChange={handleImport} />
              <button
                type="button"
                onClick={() => {
                  if (resetArmed) {
                    resetAllProgress();
                    setResetArmed(false);
                  } else {
                    setResetArmed(true);
                    setTimeout(() => setResetArmed(false), 4000);
                  }
                }}
                className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-2 rounded cursor-pointer ${resetArmed ? 'bg-[var(--crimson)] text-white' : 'bg-[var(--crimson-bg)] text-[var(--crimson)]'}`}
              >
                <Trash2 className="w-3.5 h-3.5" /> {resetArmed ? 'Confirmer la remise à zéro' : 'Réinitialiser'}
              </button>
            </div>
            {importMsg && <p className="text-xs text-[var(--teal)]">{importMsg}</p>}
          </div>
        </div>
      </section>
    </div>
  );
}

function Kpi({ label, value, tone }: { label: string; value: string; tone?: 'crimson' | 'teal' }) {
  return (
    <div className="rounded border border-[var(--border)] bg-[var(--surface-low)] p-3">
      <div className="text-[10px] uppercase tracking-wider text-[var(--ink-muted)]">{label}</div>
      <div className={`font-mono-num text-lg font-bold ${tone === 'crimson' ? 'text-[var(--crimson)]' : tone === 'teal' ? 'text-[var(--teal)]' : ''}`}>{value}</div>
    </div>
  );
}
