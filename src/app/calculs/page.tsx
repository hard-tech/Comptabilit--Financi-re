'use client';

import React, { useState, useEffect, useRef } from 'react';
import {
  Brain,
  Calculator,
  CheckCircle2,
  Clock,
  Flame,
  HelpCircle,
  Play,
  RefreshCw,
  ShieldCheck,
  XCircle,
  Zap,
} from 'lucide-react';
import {
  generateMentalCalcProblem,
  MentalCalcCategory,
  MentalCalcProblem,
} from '@/data/exercisesAndCalculs';
import { useProgress } from '@/context/ProgressContext';

const CALC_CATEGORIES: { id: MentalCalcCategory; label: string }[] = [
  { id: 'ALL', label: 'Tous les calculs' },
  { id: 'TVA', label: 'TVA & HT ↔ TTC' },
  { id: 'RRR', label: 'Remises & Avoirs' },
  { id: 'AMORT_LIN', label: 'Amort. Linéaire & Prorata' },
  { id: 'AMORT_DEG', label: 'Amort. Dégressif' },
  { id: 'DEPR_CLIENT', label: 'Dépréciation Clients' },
  { id: 'STOCK_CAMV', label: 'Stocks & CAMV' },
  { id: 'REGUL', label: 'CCA & PCA (Prorata)' },
  { id: 'EMPRUNT', label: 'Emprunts & Intérêts' },
  { id: 'FR_BFR_ST', label: 'FR, BFR & Trésorerie' },
  { id: 'TSIG_CAF', label: 'TSIG & CAF' },
];

export default function CalculsAndTimePage() {
  const { state, recordMentalCalcResult, logError } = useProgress();
  const [activeTab, setActiveTab] = useState<'calcul' | 'temps'>('calcul');
  const [category, setCategory] = useState<MentalCalcCategory>('ALL');
  const [problem, setProblem] = useState<MentalCalcProblem | null>(null);
  const [userInput, setUserInput] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [showMethodPeek, setShowMethodPeek] = useState(false);

  // Speed timer state for Gestion des 1h30
  const [chronoActive, setChronoActive] = useState(false);
  const [elapsedSec, setElapsedSec] = useState(0);
  const [historyTimes, setHistoryTimes] = useState<number[]>([]);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const loadNewProblem = (nextCat: MentalCalcCategory = category) => {
    setProblem(generateMentalCalcProblem(nextCat));
    setUserInput('');
    setSubmitted(false);
    setShowMethodPeek(false);
    setElapsedSec(0);
  };

  useEffect(() => {
    loadNewProblem('ALL');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (chronoActive && !submitted) {
      timerRef.current = setInterval(() => {
        setElapsedSec((s) => s + 1);
      }, 1000);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [chronoActive, submitted]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!problem || submitted) return;
    const cleaned = userInput.replace(/\s/g, '').replace(',', '.').replace('€', '');
    const numericVal = Number(cleaned);
    if (Number.isNaN(numericVal)) return;

    const ok = Math.abs(numericVal - problem.expectedAnswer) <= 1;
    setIsCorrect(ok);
    setSubmitted(true);
    recordMentalCalcResult(ok);
    if (chronoActive) {
      setHistoryTimes((prev) => [...prev.slice(-19), elapsedSec]);
    }

    if (!ok) {
      logError({
        sourceType: 'calcul',
        questionId: `mental_${problem.category}`,
        theme:
          problem.category === 'TVA' || problem.category === 'RRR' || problem.category === 'EMPRUNT'
            ? 'T1'
            : problem.category === 'FR_BFR_ST' || problem.category === 'TSIG_CAF'
            ? 'T3'
            : 'T2',
        title: `Calcul sans calculatrice : ${problem.categoryLabel}`,
        userAnswerSummary: `${numericVal.toLocaleString('fr-FR')} ${problem.unit}`,
        correctAnswerSummary: `${problem.expectedAnswer.toLocaleString('fr-FR')} ${problem.unit}`,
        explanation: problem.detailedSteps.join(' '),
        ruleToRetain: `${problem.formula} — Astuce : ${problem.mentalShortcut}`,
        category: 'Erreur de calcul',
      });
    }
  };

  const avgTime =
    historyTimes.length > 0
      ? Math.round(historyTimes.reduce((a, b) => a + b, 0) / historyTimes.length)
      : null;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="sorbonne-card p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="text-xs font-bold uppercase tracking-widest text-[var(--brass)]">
              Conditions Réelles d’Examen • Aucune Calculatrice Autorisée
            </div>
            <h2 className="font-serif-title text-2xl sm:text-3xl mt-1">
              Calculer Sans Calculatrice &amp; Maîtriser les 1h30
            </h2>
            <p className="text-sm text-[var(--ink-muted)] mt-1 max-w-3xl">
              Au partiel de L1 Gestion à Paris 1, les nombres sont calibrés pour se résoudre de tête si vous connaissez les raccourcis arithmétiques. Entraînez vos réflexes de calcul et votre rythme de <strong>3 minutes maximum par question</strong>.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="sorbonne-panel px-4 py-2.5 text-center">
              <div className="text-[10px] uppercase tracking-wider text-[var(--ink-muted)]">Calculs réussis</div>
              <div className="font-mono-num text-xl font-bold text-[var(--navy)]">
                {state.mentalCalcsSolved}
              </div>
            </div>
            <div className="sorbonne-panel px-4 py-2.5 text-center">
              <div className="text-[10px] uppercase tracking-wider text-[var(--ink-muted)] flex items-center gap-1">
                <Flame className="w-3.5 h-3.5 text-[var(--amber)]" /> Série
              </div>
              <div className="font-mono-num text-xl font-bold text-[var(--teal)]">
                {state.mentalCalcStreak}
              </div>
            </div>
          </div>
        </div>

        {/* Sub-navigation */}
        <div className="mt-5 flex flex-wrap gap-2 border-t border-[var(--border)] pt-4">
          <button
            type="button"
            onClick={() => setActiveTab('calcul')}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded text-xs font-bold uppercase tracking-wider cursor-pointer transition ${
              activeTab === 'calcul'
                ? 'bg-[#14213d] text-[#f7f4ec]'
                : 'bg-[var(--surface)] text-[var(--ink-muted)] hover:text-[var(--ink)]'
            }`}
          >
            <Calculator className="w-4 h-4" />
            1. Entraînement aux Calculs à la Main
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('temps')}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded text-xs font-bold uppercase tracking-wider cursor-pointer transition ${
              activeTab === 'temps'
                ? 'bg-[#14213d] text-[#f7f4ec]'
                : 'bg-[var(--surface)] text-[var(--ink-muted)] hover:text-[var(--ink)]'
            }`}
          >
            <Clock className="w-4 h-4" />
            2. Stratégie de Gestion des 1h30 (30 QCM Tout-ou-Rien)
          </button>
        </div>
      </div>

      {activeTab === 'calcul' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Interactive Generator */}
          <div className="lg:col-span-8 space-y-4">
            {/* Category pills */}
            <div className="sorbonne-panel p-3.5 flex flex-wrap gap-1.5">
              {CALC_CATEGORIES.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => {
                    setCategory(c.id);
                    loadNewProblem(c.id);
                  }}
                  className={`px-2.5 py-1.5 rounded text-xs font-semibold transition cursor-pointer ${
                    category === c.id
                      ? 'bg-[#14213d] text-[#f7f4ec]'
                      : 'bg-[var(--surface)] text-[var(--ink-muted)] hover:text-[var(--ink)]'
                  }`}
                >
                  {c.label}
                </button>
              ))}
            </div>

            {problem && (
              <div className="sorbonne-card p-6 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="px-2.5 py-1 rounded text-xs font-bold bg-[var(--brass-soft)] text-[var(--amber)]">
                    {problem.categoryLabel}
                  </span>

                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        setChronoActive((v) => !v);
                        setElapsedSec(0);
                      }}
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded text-xs font-semibold border cursor-pointer ${
                        chronoActive
                          ? 'bg-[var(--amber-bg)] border-[var(--amber)] text-[var(--amber)]'
                          : 'border-[var(--border)] text-[var(--ink-muted)]'
                      }`}
                    >
                      <Play className="w-3 h-3" />
                      {chronoActive ? `Chrono : ${elapsedSec}s (cible < 60s)` : 'Activer chrono 60s'}
                    </button>
                    {avgTime !== null && (
                      <span className="text-xs font-mono-num text-[var(--ink-muted)]">
                        Moyenne : {avgTime}s
                      </span>
                    )}
                  </div>
                </div>

                <p className="text-base sm:text-lg font-medium leading-relaxed text-[var(--ink)]">
                  {problem.prompt}
                </p>

                <form onSubmit={handleSubmit} className="flex flex-wrap items-center gap-3">
                  <div className="relative flex-1 min-w-[200px]">
                    <input
                      type="text"
                      inputMode="decimal"
                      value={userInput}
                      onChange={(e) => setUserInput(e.target.value)}
                      disabled={submitted}
                      placeholder="Saisissez votre résultat calculé à la main..."
                      className="w-full px-4 py-3 rounded border-2 border-[var(--border)] focus:border-[var(--navy)] bg-[var(--surface-low)] font-mono-num text-lg font-semibold"
                    />
                    <span className="absolute right-3.5 top-3.5 font-mono-num text-sm text-[var(--ink-muted)]">
                      {problem.unit}
                    </span>
                  </div>

                  {!submitted ? (
                    <>
                      <button
                        type="submit"
                        className="px-5 py-3 rounded bg-[#14213d] text-[#f7f4ec] font-semibold text-sm hover:bg-[#1e325c] transition cursor-pointer"
                      >
                        Vérifier mon calcul
                      </button>
                      <button
                        type="button"
                        onClick={() => setShowMethodPeek((v) => !v)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-3 rounded border border-[var(--border)] text-xs font-semibold text-[var(--ink-muted)] hover:text-[var(--ink)] cursor-pointer"
                      >
                        <HelpCircle className="w-4 h-4" />
                        Indice formule
                      </button>
                    </>
                  ) : (
                    <button
                      type="button"
                      onClick={() => loadNewProblem(category)}
                      className="inline-flex items-center gap-2 px-5 py-3 rounded bg-[var(--teal)] text-white font-semibold text-sm hover:opacity-90 transition cursor-pointer"
                    >
                      <RefreshCw className="w-4 h-4" />
                      Nouveau calcul avec d’autres chiffres
                    </button>
                  )}
                </form>

                {showMethodPeek && !submitted && (
                  <div className="p-3.5 rounded bg-[var(--amber-bg)] border border-[var(--amber)]/40 text-xs space-y-1">
                    <div className="font-bold text-[var(--amber)]">Formule &amp; Raccourci mental :</div>
                    <div className="font-mono-num font-semibold">{problem.formula}</div>
                    <div>{problem.mentalShortcut}</div>
                  </div>
                )}

                {/* 6-Step Detailed Solution */}
                {submitted && (
                  <div
                    className={`p-5 rounded border space-y-4 ${
                      isCorrect
                        ? 'bg-[var(--teal-bg)]/50 border-[var(--teal)]'
                        : 'bg-[var(--crimson-bg)]/50 border-[var(--crimson)]'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      {isCorrect ? (
                        <CheckCircle2 className="w-6 h-6 text-[var(--teal)] shrink-0" />
                      ) : (
                        <XCircle className="w-6 h-6 text-[var(--crimson)] shrink-0" />
                      )}
                      <div>
                        <div className="font-bold text-base">
                          {isCorrect
                            ? `Exact ! Résultat : ${problem.expectedAnswer.toLocaleString('fr-FR')} ${problem.unit}`
                            : `Résultat attendu : ${problem.expectedAnswer.toLocaleString('fr-FR')} ${problem.unit} (votre saisie : ${userInput})`}
                        </div>
                        <div className="text-xs text-[var(--ink-muted)]">
                          Méthode de résolution complète sans calculatrice en 6 étapes :
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                      <div className="p-3 rounded bg-[var(--surface-low)] border border-[var(--border)]">
                        <span className="font-bold uppercase text-[10px] tracking-wider text-[var(--brass)]">
                          1. Données identifiées
                        </span>
                        <p className="mt-1">{problem.dataIdentified}</p>
                      </div>
                      <div className="p-3 rounded bg-[var(--surface-low)] border border-[var(--border)]">
                        <span className="font-bold uppercase text-[10px] tracking-wider text-[var(--brass)]">
                          2. Formule à choisir
                        </span>
                        <p className="mt-1 font-mono-num font-semibold">{problem.formula}</p>
                      </div>
                    </div>

                    <div className="p-3 rounded bg-[var(--surface-low)] border border-[var(--border)] text-xs">
                      <span className="font-bold uppercase text-[10px] tracking-wider text-[var(--brass)]">
                        3. Remplacement &amp; 4. Étapes détaillées à la main
                      </span>
                      <div className="mt-1 font-mono-num font-semibold text-[var(--navy)]">
                        {problem.substitutedValues}
                      </div>
                      <ol className="mt-2 space-y-1 list-decimal list-inside text-[var(--ink)]">
                        {problem.detailedSteps.map((step, i) => (
                          <li key={i}>{step}</li>
                        ))}
                      </ol>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                      <div className="p-3 rounded bg-[var(--amber-bg)] border border-[var(--amber)]/30">
                        <span className="font-bold uppercase text-[10px] tracking-wider text-[var(--amber)] flex items-center gap-1">
                          <Zap className="w-3.5 h-3.5" /> 5. Astuce de calcul mental
                        </span>
                        <p className="mt-1 font-medium">{problem.mentalShortcut}</p>
                      </div>
                      <div className="p-3 rounded bg-[var(--teal-bg)] border border-[var(--teal)]/30">
                        <span className="font-bold uppercase text-[10px] tracking-wider text-[var(--teal)] flex items-center gap-1">
                          <ShieldCheck className="w-3.5 h-3.5" /> 6. Vérification de cohérence
                        </span>
                        <p className="mt-1">{problem.coherenceCheck}</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Permanent Mental Math Cheat-Sheet */}
          <aside className="lg:col-span-4 sorbonne-card p-5 space-y-4">
            <div className="flex items-center gap-2 border-b border-[var(--border)] pb-3">
              <Brain className="w-5 h-5 text-[var(--brass)]" />
              <h3 className="font-serif-title text-lg font-semibold">
                Boîte à outils Calcul Mental Sorbonne
              </h3>
            </div>

            <div className="space-y-3 text-xs">
              <div className="p-3 rounded bg-[var(--surface)]/60">
                <div className="font-bold text-[var(--navy)]">TVA à 20 % (Règle du ÷ 6)</div>
                <p className="text-[var(--ink-muted)] mt-1">
                  <code className="font-mono-num font-semibold">TTC = 1,2 × HT = (6/5) × HT</code>.
                  Donc <code className="font-mono-num font-semibold">TVA = TTC ÷ 6</code> (divisez par 2 puis par 3) et{' '}
                  <code className="font-mono-num font-semibold">HT = TTC − TVA</code>.
                  <br />
                  <em>Ex : 144 000 € TTC → ÷2 = 72k → ÷3 = 24k TVA → 120 000 € HT !</em>
                </p>
              </div>

              <div className="p-3 rounded bg-[var(--surface)]/60">
                <div className="font-bold text-[var(--navy)]">Fractions de Prorata (360 jours / 12 mois)</div>
                <p className="text-[var(--ink-muted)] mt-1 font-mono-num">
                  • 3 mois = 3/12 = 1/4 (÷ 4)
                  <br />• 4 mois = 4/12 = 1/3 (÷ 3)
                  <br />• 6 mois = 6/12 = 1/2 (÷ 2)
                  <br />• 8 mois = 8/12 = 2/3 (÷ 3 × 2)
                  <br />• 9 mois = 9/12 = 3/4 (÷ 4 × 3)
                </p>
              </div>

              <div className="p-3 rounded bg-[var(--surface)]/60">
                <div className="font-bold text-[var(--navy)]">Taux Dégressifs Classiques (CGI)</div>
                <p className="text-[var(--ink-muted)] mt-1 font-mono-num">
                  • 3 ans (×1,25) → 1,25 / 3 = <strong>5 / 12</strong> !
                  <br />• 4 ans (×1,25) → 31,25 % = <strong>5 / 16</strong> !
                  <br />• 5 ans (×1,75) → <strong>35 %</strong> (30 % + 5 %)
                  <br />• 10 ans (×2,25) → <strong>22,5 %</strong> (20 % + 2,5 %)
                </p>
              </div>

              <div className="p-3 rounded bg-[var(--surface)]/60">
                <div className="font-bold text-[var(--navy)]">Double Identité de Trésorerie</div>
                <p className="text-[var(--ink-muted)] mt-1">
                  Vérifiez toujours vos signes par :
                  <br />
                  <code className="font-mono-num font-semibold">ST = FR − BFR = (VMP + Dispo) − CBC</code>.
                  <br />
                  Attention : si <code className="font-mono-num">BFR = −40</code>, alors{' '}
                  <code className="font-mono-num">FR − (−40) = FR + 40</code> !
                </p>
              </div>
            </div>
          </aside>
        </div>
      ) : (
        /* Gestion des 1h30 Section */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 sorbonne-card p-6 space-y-5">
            <h3 className="font-serif-title text-xl font-semibold">
              La Méthode Spécifique aux 30 QCM « Tout ou Rien » en 90 Minutes
            </h3>
            <p className="text-sm text-[var(--ink-muted)]">
              À Paris 1, une seule case cochée en trop ou oubliée vaut <strong>0 / 1</strong> à la question, sans point négatif. Vous disposez exactement de <strong>3 minutes par question</strong> (report sur grille optique compris).
            </p>

            <div className="space-y-3 text-sm">
              {[
                {
                  step: 'Passe 1 (Minutes 0 à 45) — Les 18 à 20 questions immédiates (< 2 min)',
                  desc: "Traitez d'abord toutes les questions théoriques et calculs simples dont vous êtes sûr. Si un calcul d'amortissement dégressif sur 3 ans ou une cession demande plus de 2 minutes, cochez un repère « À revoir » et passez immédiatement à la suivante.",
                },
                {
                  step: 'Passe 2 (Minutes 45 à 75) — Les 8 à 10 questions chiffrées denses (~ 3 min)',
                  desc: "Posez proprement au brouillon : (1) HT / TVA / TTC ; (2) Date d'achat vs date de mise en service ; (3) Compte + sens Débit/Crédit avant même de lire les propositions a, b, c, d, e ! Lire les propositions avant d'avoir écrit sa propre écriture au brouillon est la cause n°1 de confusion.",
                },
                {
                  step: 'Passe 3 (Minutes 75 à 90) — Audit lexical anti-piège & Grille optique',
                  desc: 'Évaluez CHAQUE proposition a, b, c, d, e comme un Vrai/Faux indépendant. Vérifiez systématiquement les 5 mots-pièges : (1) Classe du compte ; (2) Débité vs Crédité ; (3) HT vs TTC ; (4) Année demandée (N-1, N ou N+1, dotation de l’année vs cumul compte 28) ; (5) Présence de « Aucune des propositions n’est exacte ».',
                },
              ].map((item, idx) => (
                <div key={idx} className="p-4 rounded bg-[var(--surface)]/60 border border-[var(--border)]">
                  <div className="font-bold text-[var(--navy)]">{item.step}</div>
                  <p className="text-xs text-[var(--ink-muted)] mt-1 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 sorbonne-card p-6 space-y-4">
            <h3 className="font-serif-title text-xl font-semibold">
              Checklist de survie devant une proposition douteuse
            </h3>
            <ul className="space-y-2.5 text-xs">
              <li className="p-3 rounded bg-[var(--amber-bg)] border border-[var(--amber)]/30">
                <strong>Mots absolus (« toujours », « jamais », « uniquement », « tous ») :</strong>
                <br />
                Faux dans 80 % des cas en IFRS (ex: « <em>tous</em> les actifs sont à la juste valeur » = FAUX), MAIS vrais sur certaines règles impératives du PCG (ex: « les dépréciations clients sont <em>toujours</em> calculées sur le HT » = VRAI ; « une dépréciation du fonds commercial n’est <em>jamais</em> reprise » = VRAI).
              </li>
              <li className="p-3 rounded bg-[var(--surface)]/60 border border-[var(--border)]">
                <strong>Questions à 5 bonnes réponses sur 5 :</strong>
                <br />
                Oui, cela arrive réellement dans les sujets du Pr Lefrancq ! (Ex : CC1 2026 Q4 sur la TVA, Q9 sur l’ANC, Q18 sur l’emprunt à annuités constantes). Ne décochez jamais une proposition juste sous prétexte que vous en avez déjà coché 4.
              </li>
              <li className="p-3 rounded bg-[var(--crimson-bg)] border border-[var(--crimson)]/30">
                <strong>Option « e. Aucune des propositions n’est exacte » :</strong>
                <br />
                Présente dans ~10 % des questions (Partiel 2025 Q1, Q19 ; CC1 2026 Q30) et régulièrement vraie ! Si 4 propositions d’écriture comportent chacune une micro-anomalie (classe 3 au lieu de 4, HT au lieu de TTC, débit au lieu de crédit), osez cocher « Aucune n’est exacte ».
              </li>
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}
