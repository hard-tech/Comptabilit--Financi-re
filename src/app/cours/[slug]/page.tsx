'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Building2,
  CheckCircle2,
  Lightbulb,
  ListChecks,
  Printer,
  Target,
  XCircle,
} from 'lucide-react';
import { COURSE_CHAPTERS, getChapterBySlug, THEME_LABELS } from '@/data/allCourses';
import { PCG_ACCOUNTS } from '@/data/pcgAndFlashcards';
import { JournalTable } from '@/components/JournalTable';
import { useProgress } from '@/context/ProgressContext';

type FicheFormat = 'complete' | 'synthetique' | 'express';

export default function ChapterPage() {
  const params = useParams<{ slug: string }>();
  const chapter = getChapterBySlug(params.slug);
  const { state, toggleChapterCompleted, recordChapterQuiz } = useProgress();
  const [format, setFormat] = useState<FicheFormat>('complete');
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [quizDone, setQuizDone] = useState(false);

  if (!chapter) {
    return (
      <div className="sorbonne-card p-8 text-center space-y-3">
        <p>Chapitre introuvable.</p>
        <Link href="/cours" className="text-sm underline">Retour aux cours</Link>
      </div>
    );
  }

  const idx = COURSE_CHAPTERS.findIndex((c) => c.id === chapter.id);
  const prev = COURSE_CHAPTERS[idx - 1];
  const next = COURSE_CHAPTERS[idx + 1];
  const done = state.completedChapters.includes(chapter.id);
  const related = chapter.relatedAccounts
    .map((code) => PCG_ACCOUNTS.find((a) => a.code === code))
    .filter((a): a is NonNullable<typeof a> => Boolean(a));

  const submitQuiz = () => {
    const good = chapter.checkQuestions.filter((q, i) => answers[i] === q.correctIndex).length;
    const pct = Math.round((good / chapter.checkQuestions.length) * 100);
    recordChapterQuiz(chapter.id, pct);
    setQuizDone(true);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="sorbonne-card p-6 space-y-4">
        <Link href="/cours" className="no-print inline-flex items-center gap-1 text-xs font-semibold text-[var(--ink-muted)] hover:text-[var(--ink)]">
          <ArrowLeft className="w-3.5 h-3.5" /> Tous les chapitres
        </Link>
        <div>
          <div className="text-xs font-bold uppercase tracking-widest text-[var(--brass)]">
            Chapitre {chapter.number} • {THEME_LABELS[chapter.theme]} • {chapter.estimatedMinutes} min
          </div>
          <h2 className="font-serif-title text-2xl sm:text-3xl mt-1">{chapter.title}</h2>
          <p className="text-sm text-[var(--ink-muted)] mt-1 max-w-3xl">{chapter.subtitle}</p>
        </div>
        <div className="no-print flex flex-wrap items-center gap-2">
          {(
            [
              ['complete', 'Fiche complète'],
              ['synthetique', 'Fiche synthétique'],
              ['express', 'Fiche express (H-2)'],
            ] as const
          ).map(([f, label]) => (
            <button
              key={f}
              type="button"
              onClick={() => setFormat(f)}
              className={`px-3 py-1.5 rounded text-xs font-semibold cursor-pointer ${format === f ? 'bg-[#14213d] text-[#f7f4ec]' : 'bg-[var(--surface)] text-[var(--ink-muted)]'}`}
            >
              {label}
            </button>
          ))}
          <button type="button" onClick={() => window.print()} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded border border-[var(--border)] text-xs font-semibold cursor-pointer">
            <Printer className="w-3.5 h-3.5" /> Imprimer
          </button>
          <button
            type="button"
            onClick={() => toggleChapterCompleted(chapter.id)}
            className={`ml-auto inline-flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-bold cursor-pointer ${done ? 'bg-[var(--teal)] text-white' : 'bg-[var(--teal-bg)] text-[var(--teal)]'}`}
          >
            <CheckCircle2 className="w-3.5 h-3.5" /> {done ? 'Chapitre maîtrisé' : 'Marquer comme maîtrisé'}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <article className="lg:col-span-8 space-y-5">
          {format === 'complete' && (
            <>
              <Section icon={<BookOpen className="w-4 h-4" />} title="1. Introduction">
                <p>{chapter.introduction}</p>
              </Section>
              <Section icon={<Target className="w-4 h-4" />} title="2. Définition précise">
                <p className="p-3 rounded bg-[var(--surface)]/60 border-l-4 border-[var(--navy)]">{chapter.definition}</p>
              </Section>
              <Section icon={<Lightbulb className="w-4 h-4" />} title="3. Explication simple">
                <p>{chapter.simpleExplanation}</p>
              </Section>
              <Section icon={<ListChecks className="w-4 h-4" />} title="4. Fonctionnement comptable">
                <ul className="space-y-2 list-disc pl-5">
                  {chapter.accountingMechanism.map((m, i) => (
                    <li key={i}>{m}</li>
                  ))}
                </ul>
              </Section>
              <Section icon={<Building2 className="w-4 h-4" />} title={`5. Exemple d’entreprise — ${chapter.companyExample.company}`}>
                <p className="italic text-[var(--ink-muted)]">{chapter.companyExample.context}</p>
                <ol className="space-y-1.5 list-decimal pl-5 mt-2">
                  {chapter.companyExample.steps.map((s, i) => (
                    <li key={i}>{s}</li>
                  ))}
                </ol>
              </Section>
              {chapter.journalEntries.length > 0 && (
                <Section icon={<BookOpen className="w-4 h-4" />} title="6. Écritures comptables">
                  {chapter.journalEntries.map((je, i) => (
                    <JournalTable key={i} title={je.title} rows={je.rows} />
                  ))}
                </Section>
              )}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Section icon={<XCircle className="w-4 h-4" />} title="7. Erreurs fréquentes" tone="amber">
                  <ul className="space-y-1.5 list-disc pl-5">
                    {chapter.commonMistakes.map((m, i) => (
                      <li key={i}>{m}</li>
                    ))}
                  </ul>
                </Section>
                <Section icon={<AlertTriangle className="w-4 h-4" />} title="8. Pièges d’examen" tone="crimson">
                  <ul className="space-y-1.5 list-disc pl-5">
                    {chapter.examTraps.map((m, i) => (
                      <li key={i}>{m}</li>
                    ))}
                  </ul>
                </Section>
              </div>
              <Section icon={<CheckCircle2 className="w-4 h-4" />} title="9. Résumé à retenir" tone="teal">
                <ul className="space-y-1.5 list-disc pl-5">
                  {chapter.summaryPoints.map((m, i) => (
                    <li key={i}>{m}</li>
                  ))}
                </ul>
              </Section>
            </>
          )}

          {format === 'synthetique' && (
            <>
              <Section title="Règles essentielles">
                <ul className="space-y-1.5 list-disc pl-5">{chapter.ficheSynthetique.rules.map((r, i) => <li key={i}>{r}</li>)}</ul>
              </Section>
              <Section title="Formules">
                <ul className="space-y-1.5">
                  {chapter.ficheSynthetique.formulas.map((r, i) => (
                    <li key={i} className="font-mono-num text-sm p-2 rounded bg-[var(--surface)]/60">{r}</li>
                  ))}
                </ul>
              </Section>
              <Section title="À mémoriser" tone="teal">
                <ul className="space-y-1.5 list-disc pl-5">{chapter.ficheSynthetique.mustMemorize.map((r, i) => <li key={i}>{r}</li>)}</ul>
              </Section>
              {chapter.journalEntries[0] && (
                <Section title="Écriture type">
                  <JournalTable title={chapter.journalEntries[0].title} rows={chapter.journalEntries[0].rows} compact />
                </Section>
              )}
            </>
          )}

          {format === 'express' && (
            <div className="sorbonne-card p-6 space-y-4">
              <div className="text-xs font-bold uppercase tracking-widest text-[var(--brass)]">Fiche express — à relire juste avant l’épreuve</div>
              <ul className="space-y-2">
                {chapter.ficheExpress.reflexes.map((r, i) => (
                  <li key={i} className="flex gap-2 text-sm"><span className="font-mono-num font-bold text-[var(--brass)]">{i + 1}.</span>{r}</li>
                ))}
              </ul>
              <div className="p-4 rounded bg-[var(--teal-bg)] border border-[var(--teal)]/40">
                <div className="text-[11px] font-bold uppercase text-[var(--teal)]">Règle d’or</div>
                <p className="font-semibold mt-1">{chapter.ficheExpress.goldenRule}</p>
              </div>
              <div className="p-4 rounded bg-[var(--crimson-bg)] border border-[var(--crimson)]/40">
                <div className="text-[11px] font-bold uppercase text-[var(--crimson)]">Piège ultime</div>
                <p className="font-semibold mt-1">{chapter.ficheExpress.ultimateTrap}</p>
              </div>
            </div>
          )}

          {/* Quiz */}
          <section className="sorbonne-card p-6 space-y-4 no-print">
            <h3 className="font-serif-title text-xl">10. Questions de vérification</h3>
            {chapter.checkQuestions.map((q, qi) => (
              <div key={qi} className="space-y-2">
                <p className="font-medium text-sm">{qi + 1}. {q.question}</p>
                <div className="grid gap-1.5">
                  {q.options.map((opt, oi) => {
                    const picked = answers[qi] === oi;
                    let cls = 'border-[var(--border)] hover:border-[var(--brass)]';
                    if (quizDone) {
                      if (oi === q.correctIndex) cls = 'border-[var(--teal)] bg-[var(--teal-bg)]/60';
                      else if (picked) cls = 'border-[var(--crimson)] bg-[var(--crimson-bg)]/60';
                    } else if (picked) cls = 'border-[var(--navy)] ring-2 ring-[var(--brass)]';
                    return (
                      <button
                        key={oi}
                        type="button"
                        disabled={quizDone}
                        onClick={() => setAnswers((a) => ({ ...a, [qi]: oi }))}
                        className={`text-left text-sm p-2.5 rounded border bg-[var(--surface-low)] cursor-pointer ${cls}`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
                {quizDone && <p className="text-xs p-2.5 rounded bg-[var(--surface)]/60">{q.explanation}</p>}
              </div>
            ))}
            {!quizDone ? (
              <button
                type="button"
                disabled={Object.keys(answers).length < chapter.checkQuestions.length}
                onClick={submitQuiz}
                className="px-5 py-2.5 rounded bg-[#14213d] text-[#f7f4ec] text-xs font-bold uppercase tracking-wider disabled:opacity-40 cursor-pointer"
              >
                Corriger le mini-quiz
              </button>
            ) : (
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-semibold text-sm">
                  Score : {chapter.checkQuestions.filter((q, i) => answers[i] === q.correctIndex).length} / {chapter.checkQuestions.length}
                </span>
                <button type="button" onClick={() => { setAnswers({}); setQuizDone(false); }} className="text-xs underline cursor-pointer">Recommencer</button>
                <Link href={`/qcm?chapter=${chapter.id}`} className="text-xs font-semibold px-3 py-1.5 rounded bg-[var(--surface)]">QCM type partiel sur ce chapitre →</Link>
              </div>
            )}
          </section>
        </article>

        <aside className="lg:col-span-4 space-y-4 lg:sticky lg:top-4">
          <div className="sorbonne-card p-5 space-y-3">
            <h3 className="font-serif-title text-lg">Comptes PCG liés</h3>
            {related.length === 0 ? (
              <p className="text-xs text-[var(--ink-muted)]">{chapter.relatedAccounts.join(', ')}</p>
            ) : (
              <ul className="space-y-2">
                {related.map((a) => (
                  <li key={a.code} className="text-xs">
                    <span className="font-mono-num font-bold text-[var(--navy)]">{a.code}</span> — {a.label}
                    <div className="text-[var(--ink-muted)]">{a.statement} • augmente au {a.increasesOn}</div>
                  </li>
                ))}
              </ul>
            )}
            <Link href="/comptes" className="text-xs font-semibold underline">Explorer tout le PCG →</Link>
          </div>
          <div className="sorbonne-card p-5 space-y-1.5">
            <h3 className="font-serif-title text-lg">Sources</h3>
            <ul className="text-xs text-[var(--ink-muted)] list-disc pl-4 space-y-1">
              {chapter.sourceDocs.map((s, i) => <li key={i}>{s}</li>)}
            </ul>
          </div>
          <div className="no-print flex justify-between gap-2">
            {prev ? (
              <Link href={`/cours/${prev.slug}`} className="inline-flex items-center gap-1 text-xs font-semibold px-3 py-2 rounded bg-[var(--surface)]">
                <ArrowLeft className="w-3.5 h-3.5" /> Ch. {prev.number}
              </Link>
            ) : <span />}
            {next && (
              <Link href={`/cours/${next.slug}`} className="inline-flex items-center gap-1 text-xs font-semibold px-3 py-2 rounded bg-[var(--surface)]">
                Ch. {next.number} <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}

function Section({ title, icon, children, tone }: { title: string; icon?: React.ReactNode; children: React.ReactNode; tone?: 'amber' | 'crimson' | 'teal' }) {
  const toneCls =
    tone === 'amber'
      ? 'bg-[var(--amber-bg)]/50'
      : tone === 'crimson'
      ? 'bg-[var(--crimson-bg)]/50'
      : tone === 'teal'
      ? 'bg-[var(--teal-bg)]/50'
      : '';
  return (
    <section className={`sorbonne-card p-5 space-y-2 text-sm leading-relaxed ${toneCls}`}>
      <h3 className="font-serif-title text-lg flex items-center gap-2">
        {icon && <span className="text-[var(--brass)]">{icon}</span>}
        {title}
      </h3>
      {children}
    </section>
  );
}
