export type ExamTheme = 'T1' | 'T2' | 'T3';

export type ErrorCategory =
  | 'Erreur de connaissance'
  | 'Mauvaise compréhension'
  | 'Mauvais choix de compte'
  | 'Inversion débit/crédit'
  | 'Erreur de calcul'
  | 'Confusion entre deux notions'
  | 'Lecture trop rapide'
  | "Mauvaise interprétation d'une proposition";

export interface JournalRow {
  date: string;
  compte: string;
  intitule: string;
  debit?: string | number;
  credit?: string | number;
  note?: string;
}

export interface ChapterQuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface CourseChapter {
  id: string;
  slug: string;
  number: number;
  theme: ExamTheme;
  themeLabel: string;
  title: string;
  subtitle: string;
  estimatedMinutes: number;
  sourceDocs: string[];
  relatedAccounts: string[];
  // 11 pedagogical blocks
  introduction: string;
  definition: string;
  simpleExplanation: string;
  accountingMechanism: string[];
  companyExample: {
    company: string;
    context: string;
    steps: string[];
  };
  journalEntries: {
    title: string;
    rows: JournalRow[];
  }[];
  commonMistakes: string[];
  examTraps: string[];
  summaryPoints: string[];
  // 3 Fiche formats
  ficheSynthetique: {
    rules: string[];
    formulas: string[];
    mustMemorize: string[];
  };
  ficheExpress: {
    reflexes: string[];
    goldenRule: string;
    ultimateTrap: string;
  };
  checkQuestions: ChapterQuizQuestion[];
}

export interface SyllabusMapItem {
  theme: ExamTheme;
  notion: string;
  status: 'Indispensable' | 'Secondaire' | 'Hors programme';
  detail: string;
  sourceRef: string;
}

export interface PcgAccount {
  code: string;
  label: string;
  classe: 1 | 2 | 3 | 4 | 5 | 6 | 7;
  statement: 'Bilan — Actif' | 'Bilan — Passif' | 'Bilan — Actif soustractif' | 'Compte de résultat — Charges' | 'Compte de résultat — Produits';
  tier: 1 | 2 | 3; // 1 = Indispensable (classes/racines), 2 = Comptes fréquents TD, 3 = Spécifiques
  normalBalance: 'Débiteur' | 'Créditeur' | 'Variable (Débiteur ou Créditeur)';
  increasesOn: 'Débit' | 'Crédit';
  mechanism: string;
  exampleUsage: string;
  sampleEntry: JournalRow[];
  associatedAccounts: string[];
  examFormulation: string; // How Cloet-Lefrancq write it in QCMs!
}

export interface PcgClassInfo {
  classe: 1 | 2 | 3 | 4 | 5 | 6 | 7;
  title: string;
  statement: 'Bilan' | 'Compte de résultat';
  nature: string;
  rule: string;
  typicalOperations: string[];
  differencesAndTraps: string;
  recognitionTip: string;
}

export interface FlashcardItem {
  id: string;
  category:
    | 'Définitions'
    | 'Classes comptables'
    | 'Comptes usuels'
    | 'Débit / Crédit'
    | 'Principes comptables'
    | 'Formules financières'
    | "Règles d'inventaire"
    | 'Normes IFRS'
    | 'Pièges classiques';
  theme: ExamTheme;
  format: string;
  front: string;
  back: string;
  detail: string;
}

export interface TutorTopic {
  id: string;
  theme: ExamTheme;
  question: string;
  tags: string[];
  simpleExplanation: string;
  exactRule: string;
  logicalReasoning: string[];
  concreteExample: {
    scenario: string;
    calculation: string;
  };
  journalEntry?: {
    title: string;
    rows: JournalRow[];
  };
  methodSteps: string[];
  altExplanation: {
    analogyTitle: string;
    analogyText: string;
    secondExample: string;
  };
  miniCheck: {
    prompt: string;
    options: string[];
    correctIndex: number;
    feedback: string;
  };
}

export interface QcmOption {
  letter: 'a' | 'b' | 'c' | 'd' | 'e';
  text: string;
  isCorrect: boolean;
  explanation: string;
}

export interface QcmQuestion {
  id: string;
  theme: ExamTheme;
  chapterId: string;
  difficulty: 1 | 2 | 3; // 1 = Fondamentaux, 2 = Application, 3 = Piège du professeur
  formatTag:
    | 'Définition'
    | 'Compréhension'
    | 'Raisonnement'
    | 'Écriture comptable'
    | 'Calcul sans calculatrice'
    | 'Règle & Norme'
    | 'Piège du professeur';
  source: string; // e.g., 'Annale Partiel 2025', 'Annale CC1 2026', 'Annale Inventaire 2026', 'Entraînement Sorbonne'
  isObservedProfessorTrap: boolean;
  stem: string;
  options: QcmOption[];
  ruleSummary: string;
  trapWordOrDetail: string;
  howToSpotNextTime: string;
  defaultErrorCategory: ErrorCategory;
}

export interface ProfessorTrapItem {
  id: string;
  theme: ExamTheme;
  title: string;
  origin: 'Observé dans les annales Sorbonne' | 'Piège pédagogique complémentaire';
  sourceRef: string;
  triggerWords: string[];
  whatStudentThinks: string;
  correctReasoning: string;
  mirrorComparison: {
    formulationA: string;
    answerA: string;
    formulationB: string;
    answerB: string;
  };
}

export interface ErrorRecord {
  id: string;
  sourceType: 'qcm' | 'exercice' | 'partiel' | 'calcul';
  questionId: string;
  theme: ExamTheme;
  chapterId?: string;
  title: string;
  userAnswerSummary: string;
  correctAnswerSummary: string;
  explanation: string;
  ruleToRetain: string;
  category: ErrorCategory;
  count: number;
  lastFailedAt: string;
  resolved: boolean;
}

export interface FlashcardSrsState {
  box: 1 | 2 | 3 | 4 | 5; // Leitner boxes
  nextReviewAt: number; // timestamp ms
  reviewCount: number;
  lapses: number;
}

export interface MockExamResult {
  id: string;
  examTitle: string;
  date: string;
  scoreOn30: number;
  gradeOn20: number;
  totalQuestions: number;
  durationSeconds: number;
  themeScores: {
    T1: { correct: number; total: number };
    T2: { correct: number; total: number };
    T3: { correct: number; total: number };
  };
  missedQuestionIds: string[];
}

export interface ActiveExamSession {
  examId: string;
  examTitle: string;
  mode: 'partiel' | 'sprint';
  questions: QcmQuestion[];
  answers: Record<string, number[]>; // questionId -> selected option indices (0..4)
  flagged: Record<string, boolean>;
  currentIndex: number;
  remainingSeconds: number;
  totalDurationSeconds: number;
  timePerQuestion: Record<string, number>;
  startedAt: number;
}
