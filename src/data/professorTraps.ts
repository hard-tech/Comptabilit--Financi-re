import { ProfessorTrapItem } from '@/types/accounting';

export const PROFESSOR_TRAPS: ProfessorTrapItem[] = [
  // ============================================================================
  // THÈME 1 — FONDEMENTS & ÉCRITURES COURANTES (6 PIÈGES)
  // ============================================================================
  {
    id: 'trap-t1-01',
    theme: 'T1',
    title: 'Pourcentage de règlement mixte calculé sur le HT au lieu du TTC (« Aucune exacte »)',
    origin: 'Observé dans les annales Sorbonne',
    sourceRef: 'Partiel janvier 2025 Groupe A (Q1 & Q30) · Partiel Prudence/IFRS (Q4 Librairie Books)',
    triggerWords: [
      'réglé immédiatement à hauteur de 20 %',
      'moitié au comptant, moitié à crédit',
      '10 % en espèces, 70 % par virement',
      'Aucune des propositions n’est exacte',
    ],
    whatStudentThinks:
      "L'étudiant voit « 100 000 € HT » dans l'énoncé et applique directement les 20 % comptant / 80 % à crédit sur 100 000 €, cochera « Fournisseurs crédité de 80 000 € », ou ne verra pas que « 96 000 € » est écrit « débité » au lieu de « crédité ».",
    correctReasoning:
      "Les achats (classe 6 ou 2) et ventes (classe 7) s'enregistrent toujours HT, mais tout paiement (512 Banque, 53 Caisse) et toute créance/dette de tiers (401, 403, 404, 411, 413) portent impérativement sur le montant TTC (HT × 1,20). Sur 100 000 € HT (120 000 € TTC), 80 % à crédit = 96 000 € au CRÉDIT du compte 4 - Fournisseurs. Si la proposition dit « débité de 96 000 € », seule l'option « Aucune des propositions n'est exacte » est vraie !",
    mirrorComparison: {
      formulationA:
        'Achat de 100 000 € HT (TVA 20 %), 20 % par virement et 80 % à 30 jours : « Le compte de classe 4 - Fournisseurs doit être débité de 96 000 €. »',
      answerA:
        'FAUX (inversion débit/crédit : la dette fournisseur augmente au CRÉDIT, conduisant à cocher « Aucune des propositions n’est exacte » au Partiel 2025 Q1).',
      formulationB:
        'Achat de 100 000 € HT (TVA 20 %), 20 % par virement et 80 % à 30 jours : « Le compte de classe 4 - Fournisseurs doit être crédité de 96 000 €. »',
      answerB:
        'VRAI (80 % × 120 000 € TTC = 96 000 € au crédit du compte 401 Fournisseurs).',
    },
  },
  {
    id: 'trap-t1-02',
    theme: 'T1',
    title: 'Réduction commerciale (RRR) portée SUR facture initiale vs HORS facture (avoir)',
    origin: 'Observé dans les annales Sorbonne',
    sourceRef: 'Annale CC1 2026 (Q2 & Q5) · Partiel janvier 2025 Groupe A (Q25)',
    triggerWords: [
      'sur une facture',
      'hors facture',
      'facture d’avoir',
      'classe 7 - Rabais, remises, ristournes accordés',
      'classe 6 - Rabais, remises, ristournes obtenus',
    ],
    whatStudentThinks:
      "Dès qu'il lit le mot « rabais » ou « remise », l'étudiant veut utiliser les comptes spécifiques 709 (chez le vendeur) ou 609 (chez l'acheteur), même lorsque la réduction figure directement sur la facture d'origine.",
    correctReasoning:
      "Une réduction commerciale (rabais, remise, ristourne) portée SUR la facture initiale n'est jamais comptabilisée isolément : on enregistre directement le net commercial HT en 607 (achat) ou 707 (vente). Les comptes à terminaison 9 inversée (609 au crédit chez l'acheteur, 709 au débit chez le vendeur) sont réservés exclusivement aux réductions accordées HORS facture via une facture d'avoir ultérieure.",
    mirrorComparison: {
      formulationA:
        'Rabais de 1 000 € HT accordé SUR une facture de vente de 10 000 € HT : « Le compte de classe 7 - Ventes de marchandises est crédité de 9 000 €. »',
      answerA:
        'VRAI (enregistrement direct au net commercial HT de 9 000 €, sans utiliser le compte 709).',
      formulationB:
        'Rabais de 1 000 € HT accordé HORS facture par émission d’un avoir : « Le compte de classe 7 - Rabais, remises, ristournes accordés est débité de 1 000 €. »',
      answerB:
        'VRAI (sur facture d’avoir, le vendeur débite 709 de 1 000 € et débite 44571 TVA collectée de 200 € par le crédit de 411 Clients pour 1 200 €).',
    },
  },
  {
    id: 'trap-t1-03',
    theme: 'T1',
    title: 'Affacturage : TVA déductible sur la commission de service mais ZÉRO TVA sur les intérêts',
    origin: 'Observé dans les annales Sorbonne',
    sourceRef: 'Annale CC1 2026 (Q10) · Séance TD 4 Cas Alpha',
    triggerWords: [
      'remet à son factor',
      'commission de service HT',
      'intérêts de 1 %',
      'Rémunérations d’affacturage',
    ],
    whatStudentThinks:
      "L'étudiant applique soit 20 % de TVA sur la commission ET sur les intérêts, soit oublie complètement les 200 € de TVA sur la commission de 1 000 € HT au moment de calculer l'encaissement net en banque.",
    correctReasoning:
      "Dans une opération d'affacturage, le factor facture deux éléments au régime TVA opposé : 1) la commission de service (compte 6225), prestation soumise à TVA à 20 % (TVA déductible en 44566) ; 2) la commission de financement / intérêts (compte 661), opération de crédit strictement exonérée de TVA. Le virement reçu en 512 Banque est donc égal à : Créance TTC − Commission HT − TVA sur commission − Intérêts (soit 120 000 − 1 000 − 200 − 1 200 = 117 600 €).",
    mirrorComparison: {
      formulationA:
        'Affacturage de 120 000 € (commission 1 000 € HT, TVA 20 %, intérêts 1 200 €) : « Le compte de classe 5 - Banque est débité de 117 800 €. »',
      answerA:
        'FAUX (oubli des 200 € de TVA déductible prélevés par le factor sur sa commission de service).',
      formulationB:
        'Affacturage de 120 000 € (commission 1 000 € HT, TVA 20 %, intérêts 1 200 €) : « Le compte de classe 5 - Banque est débité de 117 600 €. »',
      answerB:
        'VRAI (120 000 − 1 000 − 200 − 1 200 = 117 600 €, les intérêts de 1 200 € étant exonérés de TVA).',
    },
  },
  {
    id: 'trap-t1-04',
    theme: 'T1',
    title: 'Immobilisations (classe 2) vs Charges (classe 6) : présentoirs de librairie et piège de l’électricité',
    origin: 'Observé dans les annales Sorbonne',
    sourceRef: 'Annale CC1 2026 (Q14 & Q27) · Partiel Prudence/IFRS (Q3, Q4 & Q8 Librairie Books)',
    triggerWords: [
      'étagères et présentoirs',
      'électricité, brevets et marques',
      'logiciel informatique',
      'amortissement d’un emprunt',
    ],
    whatStudentThinks:
      "Comme l'électricité n'est pas palpable physiquement, l'étudiant accepte qu'elle soit glissée dans une liste d'immobilisations incorporelles avec les brevets et les marques ; inversement, pour un petit achat de 5 000 € d'étagères par une librairie, il coche « classe 6 - Charges ».",
    correctReasoning:
      "Une immobilisation (classe 2) est un actif destiné à servir durablement à l'activité sur plusieurs exercices : des étagères et présentoirs d'une librairie sont du Mobilier (compte 2184, classe 2) et un logiciel est une immobilisation incorporelle (compte 205). À l'inverse, l'électricité est immédiatement consommée (emploi irréversible, compte 6061 Achats non stockés) et le remboursement (« amortissement ») d'un emprunt réduit une dette de classe 1 sans toucher aux charges !",
    mirrorComparison: {
      formulationA:
        '« L’électricité, les brevets et les marques sont des immobilisations incorporelles. »',
      answerA:
        'FAUX (l’électricité est un achat non stocké consommé immédiatement en classe 6, jamais un actif durable).',
      formulationB:
        '« Les brevets, les logiciels, les licences et le fonds commercial sont des immobilisations incorporelles. »',
      answerB:
        'VRAI (actifs sans substance physique utilisés durablement par l’entité sur plusieurs exercices, inscrits en classe 20).',
    },
  },
  {
    id: 'trap-t1-05',
    theme: 'T1',
    title: 'Fiscalité locale (63), Impôt sur les bénéfices (69) et TVA (classe 4) — Série à 0 ou 5 bonnes réponses',
    origin: 'Observé dans les annales Sorbonne',
    sourceRef: 'Annale CC1 2026 (Q4, Q9, Q18 & Q30)',
    triggerWords: [
      'fiscalité locale',
      'impôt sur les bénéfices',
      'charge d’exploitation',
      'Aucune des propositions n’est exacte',
    ],
    whatStudentThinks:
      "Par réflexe scolaire, l'étudiant croit qu'un QCM universitaire comporte toujours 1, 2 ou 3 bonnes réponses : il panique devant une question où les 5 propositions sont vraies (Q4 TVA, Q9 ANC, Q18 emprunt) ou devant une question où les 4 premières affirmations fiscales sont fausses (Q30).",
    correctReasoning:
      "Chez Cloet-Lefrancq, une question peut avoir de 1 à 5 réponses exactes ! En fiscalité : la TVA n'est ni une charge ni en classe 5, c'est un compte de tiers (classe 4) neutre sur le résultat ; la fiscalité locale (CET = CFE + CVAE) est une charge d'exploitation (compte 63, pas financière) ; l'Impôt sur les Sociétés (IS) figure au compte 69 tout en bas du compte de résultat (hors exploitation).",
    mirrorComparison: {
      formulationA:
        '« L’impôt sur les bénéfices est enregistré dans un compte de charge d’exploitation et la fiscalité locale est une charge financière. »',
      answerA:
        'FAUX (inversion complète : l’IS est en compte 69 hors exploitation, et la fiscalité locale est en compte 63 d’exploitation).',
      formulationB:
        '« La fiscalité locale (CFE, CVAE) est enregistrée en charges d’exploitation (compte 63), tandis que la TVA est enregistrée en comptes de tiers (classe 4). »',
      answerB:
        'VRAI (seuls les impôts et taxes liés à l’activité courante figurent en compte 63 avant le calcul de l’EBE).',
    },
  },
  {
    id: 'trap-t1-06',
    theme: 'T1',
    title: 'Comptabilité en miroir du relevé bancaire vs Compte 512 Banque de l’entreprise',
    origin: 'Piège pédagogique complémentaire',
    sourceRef: 'Partiel janvier 2025 Groupe A (Q24) · CM 1 & TD 1',
    triggerWords: [
      'relevé bancaire créditeur',
      'solde débiteur du compte 512',
      'découvert bancaire',
      'comptabilité en miroir',
    ],
    whatStudentThinks:
      "Dans la vie courante, « avoir un compte créditeur » signifie avoir de l'argent à la banque. L'étudiant en déduit à tort qu'un solde débiteur du compte 512 - Banque dans la comptabilité de l'entreprise traduit un découvert bancaire.",
    correctReasoning:
      "Le relevé envoyé par la banque exprime le point de vue du banquier (pour qui votre dépôt est une dette, donc au crédit). Dans la comptabilité de l'ENTREPRISE, l'argent disponible en banque est un actif (emploi réversible) : le compte 512 - Banque augmente au DÉBIT et présente un solde DÉBITEUR quand la trésorerie est positive, et un solde CRÉDITEUR en cas de découvert (concours bancaires courants).",
    mirrorComparison: {
      formulationA:
        '« Un solde débiteur du compte 512 - Banque dans les livres de l’entreprise signe l’existence d’un découvert auprès de son banquier. »',
      answerA:
        'FAUX (piège exact du Partiel 2025 Q24d : dans les comptes de l’entreprise, un solde débiteur du 512 signifie que la trésorerie est positive !).',
      formulationB:
        '« Un solde créditeur figurant sur le relevé envoyé par la banque correspond à un solde débiteur du compte 512 - Banque dans la comptabilité de l’entreprise. »',
      answerB:
        'VRAI (comptabilité réciproque dite « en miroir » entre la banque et son client).',
    },
  },

  // ============================================================================
  // THÈME 2 — OPÉRATIONS D'INVENTAIRE (6 PIÈGES)
  // ============================================================================
  {
    id: 'trap-t2-01',
    theme: 'T2',
    title: 'Point de départ de l’amortissement (mise en service vs 1er du mois d’achat) et bascule du dégressif',
    origin: 'Observé dans les annales Sorbonne',
    sourceRef: 'Annale Inventaire 2026 (Q2, Q7, Q13, Q17 & Q20) · Partiel janvier 2025 (Q4 & Q5)',
    triggerWords: [
      'acquis le 15 septembre et mis en service le 1er novembre',
      'amorti en mode dégressif',
      'valeur de 240 000 € TTC',
      'amorti sur 3 ans de manière dégressive',
    ],
    whatStudentThinks:
      "L'étudiant amortit sur le montant TTC au lieu du HT, fait démarrer l'amortissement dégressif à la date de mise en service (ou au jour exact d'achat, ex. 15 juillet), et en année N+1 d'un dégressif sur 3 ans continue d'appliquer 41,67 % sans vérifier la bascule au linéaire.",
    correctReasoning:
      "Trois règles intangibles : 1) La base amortissable est toujours HT (TTC / 1,20). 2) En LINÉAIRE, le prorata démarre à la date de MISE EN SERVICE ; en DÉGRESSIF, il démarre toujours le 1er JOUR DU MOIS D'ACQUISITION (le mois d'achat compte en entier, peu importe la mise en service !). 3) À chaque ouverture d'exercice en dégressif, dès que le taux linéaire sur la durée résiduelle (1 / années restantes) dépasse le taux dégressif, on bascule définitivement en linéaire sur la VNC (ex. sur 3 ans coeff 1,25 : en N+1 il reste 2 ans, 1/2 = 50 % > 41,67 %, d'où 95 000 / 2 = 47 500 € !).",
    mirrorComparison: {
      formulationA:
        'Matériel de 90 000 € HT acquis le 13 mai N, mis en service le 1er juillet N, amorti sur 4 ans en LINÉAIRE : dotation N ?',
      answerA:
        '11 250 € (départ à la mise en service le 1er juillet N : 90 000 × 25 % × 6/12 = 11 250 €).',
      formulationB:
        'Matériel de 90 000 € HT acquis le 13 mai N, mis en service le 1er juillet N, amorti sur 4 ans en DÉGRESSIF (coeff 1,25) : dotation N ?',
      answerB:
        '18 750 € (départ le 1er mai N, 1er jour du mois d’achat, soit 8 mois : 90 000 × 31,25 % × 8/12 = 18 750 € — Annale Inventaire 2026 Q13/Q20).',
    },
  },
  {
    id: 'trap-t2-02',
    theme: 'T2',
    title: 'Sens du solde : Compte 28 - Amortissements (créditeur cumulé) vs Compte 68 (débiteur annuel)',
    origin: 'Observé dans les annales Sorbonne',
    sourceRef: 'Annale Inventaire 2026 (Q10 & Q21) · Partiel janvier 2025 (Q4 & Q5)',
    triggerWords: [
      'le solde du compte de classe 2 - Amortissements est débiteur',
      'le compte 68 - Dotations aux amortissements est créditeur',
      'à la clôture de l’exercice N+2',
    ],
    whatStudentThinks:
      "Après avoir réussi tout le calcul mental (ex. 75 000 + 100 000 + 100 000 = 275 000 €), l'étudiant voit le bon chiffre « 275 000 € » et coche immédiatement la proposition sans lire l'adjectif « débiteur » au lieu de « créditeur ».",
    correctReasoning:
      "Le chiffre 8 (ou 9) en 2e position d'un compte de bilan inverse son sens normal : bien que situé à l'actif en classe 2, le compte 28 - Amortissements (actif soustractif) a TOUJOURS un solde CRÉDITEUR (ou nul) qui cumule les dotations depuis l'origine. À l'inverse, le compte 68 - Dotations aux amortissements est un compte de charge remis à zéro chaque année, dont le solde est TOUJOURS DÉBITEUR. Enfin, le compte 21 d'immobilisation conserve sa valeur brute HT d'origine jusqu'à la sortie du bien.",
    mirrorComparison: {
      formulationA:
        'Actif de 500 000 € HT mis en service le 01/04/N-2 (linéaire 5 ans) : « À la clôture N, le solde du compte de classe 2 - Amortissements est débiteur de 275 000 €. »',
      answerA:
        'FAUX (le montant cumulé 75k + 100k + 100k = 275 000 € est exact, mais le compte 28 est CRÉDITEUR, jamais débiteur ! — Annale 2026 Q10d).',
      formulationB:
        'Actif de 500 000 € HT mis en service le 01/04/N-2 (linéaire 5 ans) : « À la clôture N+2, le solde du compte de classe 2 - Amortissements est créditeur de 475 000 €. »',
      answerB:
        'VRAI (75 000 + 4 × 100 000 = 475 000 € au crédit du compte 28 — Annale 2026 Q10c).',
    },
  },
  {
    id: 'trap-t2-03',
    theme: 'T2',
    title: 'Créances douteuses vs irrécouvrables : Reclassement TTC (416), Dépréciation HT (491) et Perte définitive (654 + TVA)',
    origin: 'Observé dans les annales Sorbonne',
    sourceRef: 'Annale Inventaire 2026 (Q8, Q11, Q19 & Q30) · Partiel janvier 2025 (Q17 & Q18)',
    triggerWords: [
      'estime pouvoir recouvrer 60 %',
      'créance de 180 000 € TTC',
      'définitivement insolvable',
      'Pertes sur créances irrécouvrables',
    ],
    whatStudentThinks:
      "L'étudiant confond le taux de recouvrement espéré (ex. 60 %) avec le taux de perte probable (40 %), calcule la dépréciation sur le TTC au lieu du HT, ou lorsqu'un client devient définitivement insolvable oublie de récupérer la TVA collectée (44571) et de reprendre l'ancienne dépréciation (491).",
    correctReasoning:
      "1) Client douteux : on reclasse toute la créance TTC du crédit de 411 au débit de 416. On calcule la perte probable = (100 % − % recouvrement) × Montant HT, enregistrée par Débit 681 / Crédit 491 (sans toucher à la TVA tant que la perte n'est pas certaine). 2) Client définitivement insolvable : on solde 416 au crédit (TTC) par le débit de 654 Pertes sur créances irrécouvrables (HT) et le débit de 44571 TVA collectée (TVA récupérée auprès du Trésor), PUIS on reprend l'intégralité de la dépréciation antérieure (Débit 491 / Crédit 781).",
    mirrorComparison: {
      formulationA:
        'Créance de 60 000 € TTC (TVA 20 %), client douteux dont on espère recouvrer 60 % : quel montant en Débit 681 / Crédit 491 ?',
      answerA:
        '20 000 € (perte probable de 40 % appliquée au montant HT de 50 000 €, tandis que 416 est débité de 60 000 € TTC — Annale 2026 Q11).',
      formulationB:
        'Créance de 60 000 € TTC (TVA 20 %), client désormais définitivement insolvable : que débite-t-on pour solder 416 ?',
      answerB:
        'Débit 654 Pertes sur créances irrécouvrables pour 50 000 € HT + Débit 44571 TVA collectée pour 10 000 € (et reprise de toute dépréciation 491 existante).',
    },
  },
  {
    id: 'trap-t2-04',
    theme: 'T2',
    title: 'Cession d’immobilisation (PCG 2025 : 657/757 en Exploitation, 2 écritures) vs Cession de VMP (767/667 en 1 écriture nette)',
    origin: 'Observé dans les annales Sorbonne',
    sourceRef: 'Annale Inventaire 2026 (Q4, Q12, Q13, Q20 & Q26) · Partiel janvier 2025 (Q15 & Q16)',
    triggerWords: [
      'Produits des cessions d’éléments d’actif',
      'résultat d’exploitation',
      'résultat exceptionnel',
      'cessions de valeurs mobilières de placement',
    ],
    whatStudentThinks:
      "Soit l'étudiant applique l'ancien PCG d'avant 2025 en mettant les cessions d'immobilisations en résultat exceptionnel (675/775), soit il tente d'enregistrer directement la plus-value nette (+10 000 €) d'une machine dans le compte 757 comme on le fait pour des VMP !",
    correctReasoning:
      "1) Immobilisations (Réforme PCG 2025 obligatoire à la Sorbonne) : la cession s'enregistre TOUJOURS en deux écritures brutes dans le RÉSULTAT D'EXPLOITATION (et non plus exceptionnel) : d'une part le prix de cession HT au crédit du compte 757 (+ TVA collectée 44571), d'autre part la sortie de l'actif en débitant 28 (cumul amortissements) et 657 VCEAC (pour la VNC) par le crédit du compte 2 (valeur brute HT). La plus-value n'a aucun compte dédié ! 2) VMP (classe 50) : la cession s'enregistre à l'inverse en UNE SEULE écriture financière nette, sans TVA, constatant directement le gain net au crédit du 767 (ou la perte nette au débit du 667).",
    mirrorComparison: {
      formulationA:
        'Cession pour 100 000 € HT d’une machine de VNC 90 000 € : « Le compte de classe 7 - Produits des cessions d’éléments d’actif est crédité de 10 000 € en résultat exceptionnel. »',
      answerA:
        'FAUX (double erreur : le compte 757 est crédité du prix de vente total HT de 100 000 € et figure désormais en RÉSULTAT D’EXPLOITATION selon le PCG 2025 — Annale 2026 Q26).',
      formulationB:
        'Cession pour 55 000 € de VMP acquises 53 000 € : « Le compte de classe 7 - Produits nets sur cessions de VMP est crédité de 2 000 € en une seule écriture. »',
      answerB:
        'VRAI (Débit 512 Banque 55 000 € / Crédit 50 VMP 53 000 € et Crédit 767 pour le gain net de 2 000 € — Annale 2026 Q12).',
    },
  },
  {
    id: 'trap-t2-05',
    theme: 'T2',
    title: 'Régularisations d’inventaire : FNP/FAE avec TVA en attente vs CCA/PCA toujours HT sans TVA',
    origin: 'Observé dans les annales Sorbonne',
    sourceRef: 'Annale Inventaire 2026 (Q1, Q3, Q14, Q16, Q18, Q24 & Q29)',
    triggerWords: [
      'facture n’a été émise que le 5 janvier N+1',
      'biens vendus encore en stocks au 31 décembre',
      'prestations continues du 1er décembre N au 31 mai N+1',
      'étaler le coût de travaux de rénovation décidés en N',
    ],
    whatStudentThinks:
      "L'étudiant met du TTC dans les Produits Constatés d'Avance (ex. 720 000 € ou 150 000 € TTC au lieu de 500 000 € ou 125 000 € HT), oublie la TVA sur les FNP/FAE, ou croit que la variation de stocks dispense de passer un PCA sur une vente déjà facturée mais non livrée.",
    correctReasoning:
      "Le fait générateur comptable est la LIVRAISON du bien ou l'exécution du service : 1) Livré en N mais non facturé → FNP (Débit 6xx HT + Débit 44586 TVA / Crédit 4081 TTC) ou FAE (Débit 4181 TTC / Crédit 7xx HT + Crédit 44587 TVA). 2) Déjà facturé en N mais livré/exécuté en N+1 → CCA (Débit 486 Actif / Crédit 6xx) ou PCA (Débit 7xx / Crédit 487 Passif) TOUJOURS pour le montant HT, SANS toucher à la TVA (déjà enregistrée sur la facture !). Par ailleurs, une simple décision interne de travaux de rénovation en N+1 ne peut jamais être provisionnée en N pour étaler la charge.",
    mirrorComparison: {
      formulationA:
        'Marchandises de 150 000 € TTC livrées au client le 29/12/N mais facturées le 05/01/N+1 : quel montant au débit du compte 4181 - Clients, factures à établir ?',
      answerA:
        '150 000 € TTC (par le crédit de 707 Ventes pour 125 000 € HT et de 44587 TVA sur FAE pour 25 000 €).',
      formulationB:
        'Marchandises de 150 000 € TTC facturées le 27/12/N mais non encore livrées au 31/12/N : quel montant au crédit du compte 487 - Produits constatés d’avance ?',
      answerB:
        '125 000 € HT uniquement (par le débit de 707 Ventes pour 125 000 € HT, sans aucune régularisation de TVA — Annale 2026 Q24).',
    },
  },
  {
    id: 'trap-t2-06',
    theme: 'T2',
    title: 'Variations de stocks : Classe 6 (603) vs Classe 7 (713) et inversion du signe Stockage / Déstockage',
    origin: 'Observé dans les annales Sorbonne',
    sourceRef: 'Annale Inventaire 2026 (Q9, Q25 & Q28) · Partiel janvier 2025 (Q7, Q26 & Q27)',
    triggerWords: [
      'stock de produits finis',
      'Production stockée',
      'présente un solde débiteur / créditeur',
      'Variation de stocks : (300)',
    ],
    whatStudentThinks:
      "L'étudiant utilise le compte 603 Variations des stocks pour des produits finis, ou pense que lorsque le stock de marchandises augmente (SF > SI), le compte 603 est débiteur parce que le stock a augmenté.",
    correctReasoning:
      "Mécanique universelle à l'inventaire : on ANNULE le Stock Initial au DÉBIT du compte de variation (par le crédit de la classe 3) et on CONSTATE le Stock Final au CRÉDIT du compte de variation (par le débit de la classe 3). Conséquence : 1) Biens achetés (marchandises, matières premières) → compte 603 (classe 6) : si SF > SI (stockage), le crédit l'emporte, le solde est CRÉDITEUR et vient DIMINUER les charges (CAMV = Achats + SI − SF). 2) Biens fabriqués (produits finis, en-cours) → compte 713 Production stockée (classe 7) : si SF < SI (déstockage, ex. 143k → 140k), le débit l'emporte, le solde est DÉBITEUR de 3 000 € et vient diminuer la production de l'exercice !",
    mirrorComparison: {
      formulationA:
        'Stock de MARCHANDISES passant de 50 000 € (SI) à 60 000 € (SF) : nature du compte de variation et sens de son solde ?',
      answerA:
        'Compte de classe 6 - Variation des stocks (6037) présentant un solde CRÉDITEUR de 10 000 € (stockage diminuant les charges — Annale 2026 Q25).',
      formulationB:
        'Stock de PRODUITS FINIS passant de 143 000 € (SI) à 140 000 € (SF) : nature du compte de variation et sens de son solde ?',
      answerB:
        'Compte de classe 7 - Production stockée (7135) présentant un solde DÉBITEUR de 3 000 € (déstockage diminuant les produits — Annale 2026 Q28).',
    },
  },

  // ============================================================================
  // THÈME 3 — ANALYSE FINANCIÈRE & NORMES IFRS (6 PIÈGES)
  // ============================================================================
  {
    id: 'trap-t3-01',
    theme: 'T3',
    title: 'TSIG : Le piège du « dont » dans la Production de l’exercice et les parenthèses négatives du CAMV',
    origin: 'Observé dans les annales Sorbonne',
    sourceRef: 'Partiel Prudence/IFRS (Q22) · Partiel janvier 2025 Groupe A (Q7) · Banque QCM [cp-T3-026]',
    triggerWords: [
      'production de l’exercice de 75 000 € (dont 15 000 € de production stockée...)',
      'les parenthèses marquent un signe négatif',
      'coût d’achat des marchandises vendues',
    ],
    whatStudentThinks:
      "En lisant « Production de l'exercice de 75 000 € (dont 15 000 € de production stockée et 25 000 € de production immobilisée) », l'étudiant additionne 75 000 + 15 000 + 25 000 = 115 000 € ! Et face à « Achats 2 500 ; Variation de stocks : (300) », il soustrait deux fois ou ajoute 300 dans le mauvais sens.",
    correctReasoning:
      "1) Le mot « DONT » indique que la production stockée et la production immobilisée sont DÉJÀ INCLUSES dans le total de la Production de l'exercice (75 000 €) : il ne faut surtout pas les rajouter une seconde fois pour calculer la Valeur Ajoutée (VA = Marge commerciale + Production totale − Consommations tiers). 2) Dans un tableau comptable, `(300)` sur la ligne Variation de stocks de marchandises (6037) signifie un solde créditeur de −300 (stockage qui réduit les charges) : CAMV = Achats (2 500) + Variation (−300) = 2 200 € !",
    mirrorComparison: {
      formulationA:
        'Marge commerciale 725 000 €, Production VENDUE 75 000 €, Production stockée 15 000 €, Production immobilisée 25 000 €, Consommations tiers 60 000 € : Valeur Ajoutée ?',
      answerA:
        '780 000 € (ici on donne la production VENDUE seule, donc Production totale = 75k + 15k + 25k = 115k ; VA = 725k + 115k − 60k = 780k).',
      formulationB:
        'Marge commerciale 725 000 €, Production DE L’EXERCICE 75 000 € (DONT 15 000 € stockée et 25 000 € immobilisée), Consommations tiers 60 000 € : Valeur Ajoutée ?',
      answerB:
        '740 000 € (75 000 € est déjà le total de la production : VA = 725 000 + 75 000 − 60 000 = 740 000 € — Partiel Sorbonne Q22).',
    },
  },
  {
    id: 'trap-t3-02',
    theme: 'T3',
    title: 'Fonds de Roulement en vision liquidité (retrait de la dette < 1 an) vs Bilan fonctionnel (valeurs brutes & CBC)',
    origin: 'Observé dans les annales Sorbonne',
    sourceRef: 'Partiel Prudence/IFRS (Q23) · Partiel janvier 2025 Groupe A (Q10 & Q12)',
    triggerWords: [
      'en vision liquidité',
      'capitaux permanents de 90 000 €, dont une dette à moins d’un an de 15 000 €',
      'concours bancaires courants',
      'FR + BFR = solde de trésorerie',
    ],
    whatStudentThinks:
      "L'étudiant calcule FR = 90 000 − 67 000 = 23 000 € sans retirer la fraction d'emprunt devenue exigible à moins d'un an, inclut les concours bancaires courants (découverts) dans le BFR, ou tombe dans le piège de signe « FR + BFR = ST ».",
    correctReasoning:
      "En vision LIQUIDITÉ (bilan financier), tout est évalué en valeurs NETTES et classé strictement selon l'échéance à plus ou moins d'un an : une dette à moins d'un an (15 000 €) doit impérativement être retirée des capitaux permanents pour descendre en dettes à court terme (FR liquidité = (90 000 − 15 000) − 67 000 = 8 000 €). En vision FONCTIONNELLE, on retient les valeurs BRUTES (amortissements, dépréciations et provisions ajoutés aux ressources stables) et les concours bancaires courants vont en trésorerie passive (jamais dans le BFR). Dans les deux approches : ST = FR − BFR.",
    mirrorComparison: {
      formulationA:
        'Capitaux permanents 90 000 € (dont 15 000 € de dette financière à moins d’un an), immobilisations nettes 67 000 € : FR en vision LIQUIDITÉ ?',
      answerA:
        '8 000 € (seules les ressources à plus d’un an comptent : 90 000 − 15 000 − 67 000 = 8 000 € — Partiel Sorbonne Q23).',
      formulationB:
        'Capitaux propres + amortissements/provisions + emprunts bancaires hors CBC = 90 000 €, immobilisations BRUTES = 67 000 € : FR en vision FONCTIONNELLE ?',
      answerB:
        '23 000 € (en bilan fonctionnel, un emprunt bancaire stable reste en ressources stables quelle que soit son échéance résiduelle, hors CBC).',
    },
  },
  {
    id: 'trap-t3-03',
    theme: 'T3',
    title: 'CAF additive : Loyers, salaires et IS déjà déduits du Résultat net vs Neutralisation des cessions (657/757) et dividendes',
    origin: 'Observé dans les annales Sorbonne',
    sourceRef: 'Partiel Prudence/IFRS (Q25) · Partiel janvier 2025 Groupe A (Q13)',
    triggerWords: [
      'résultat net (après impôt) de 10 000 €',
      'et des loyers de 550 €',
      'dividendes versés',
      'capacité d’autofinancement',
    ],
    whatStudentThinks:
      "Voyant « et des loyers de 550 € » dans l'énoncé de calcul de la CAF à partir du résultat net, l'étudiant veut « utiliser toutes les données » et soustrait (ou ajoute) les 550 € de loyers, ou soustrait les dividendes de la CAF.",
    correctReasoning:
      "Dans la méthode additive, on part du Résultat net (où toutes les charges décaissables — loyers, salaires, intérêts, IS — ont DÉJÀ été déduites !). On neutralise UNIQUEMENT les charges et produits calculés non monétaires (+ Dotations 68 − Reprises 78 − Quote-part subvention 747) et le résultat de cession d'immobilisations qui relève du cycle d'investissement (+ VCEAC 657 − PCEA 757). Un loyer décaissable ne donne lieu à aucun retraitement ! Et les dividendes ne se retranchent qu'après la CAF pour obtenir l'Autofinancement.",
    mirrorComparison: {
      formulationA:
        'Résultat net 10 000 €, dotations aux amortissements 1 500 €, loyers de l’exercice 550 €, dividendes versés 2 000 € : quelle est la CAF ?',
      answerA:
        '11 500 € (10 000 + 1 500 : les loyers sont déjà déduits du résultat net et les dividendes n’entrent pas dans la CAF — Partiel Sorbonne Q25).',
      formulationB:
        'Mêmes données (CAF = 11 500 €, dividendes distribués au cours de l’exercice = 2 000 €) : quel est l’Autofinancement ?',
      answerB:
        '9 500 € (Autofinancement = CAF − Dividendes distribués = 11 500 − 2 000 = 9 500 €).',
    },
  },
  {
    id: 'trap-t3-04',
    theme: 'T3',
    title: 'Normes IFRS en Europe : Interdiction absolue dans les comptes sociaux français et piège de l’organisme fictif « ANCUE »',
    origin: 'Observé dans les annales Sorbonne',
    sourceRef: 'Partiel Prudence/IFRS (Q26, Q27 & Q30) · Banque QCM [cp-T4-017]',
    triggerWords: [
      'facultative pour l’élaboration des comptes sociaux en France',
      'Autorité des normes comptables de l’Union européenne (ANCUE)',
      's’applique de plein droit',
      'les Trustees participent directement à l’élaboration des normes',
    ],
    whatStudentThinks:
      "L'étudiant croit que les normes IFRS sont obligatoires pour tous les comptes consolidés (même non cotés), facultatives pour les comptes sociaux français, ou se laisse séduire par le nom très officiel mais 100 % inventé « Autorité des normes comptables de l'Union européenne (ANCUE) ».",
    correctReasoning:
      "1) L'« ANCUE » n'existe pas ! Les IFRS sont élaborées par l'IASB (14 experts indépendants ; les Trustees gèrent la Fondation sans rédiger les normes, sous la surveillance du Monitoring Board), puis soumises à la procédure européenne d'endorsement (avis consultatif de l'EFRAG, proposition de la Commission, droit d'opposition du Parlement et du Conseil, publication au JOUE). 2) En France : comptes consolidés des groupes cotés sur un marché réglementé = IFRS OBLIGATOIRES ; comptes consolidés des groupes non cotés (ou Euronext Growth) = IFRS SUR OPTION ; comptes sociaux (individuels) = IFRS STRICTEMENT INTERDITES (PCG de l'ANC obligatoire à cause du lien fiscalité-comptabilité).",
    mirrorComparison: {
      formulationA:
        '« En France, l’application des normes IFRS est facultative pour l’élaboration des comptes sociaux (individuels). »',
      answerA:
        'FAUX (elle est strictement INTERDITE dans les comptes sociaux français, qui relèvent obligatoirement du PCG — Partiel Sorbonne Q26d).',
      formulationB:
        '« En France, l’application des normes IFRS est facultative (sur option) pour les comptes consolidés des groupes non cotés sur un marché réglementé. »',
      answerB:
        'VRAI (obligatoire pour les consolidés cotés sur un marché réglementé, sur option pour les consolidés non cotés).',
    },
  },
  {
    id: 'trap-t3-05',
    theme: 'T3',
    title: 'Prudence asymétrique PCG vs Neutralité IFRS & Périmètre non universel de la Juste Valeur',
    origin: 'Observé dans les annales Sorbonne',
    sourceRef: 'Annale CC1 2026 (Q20 & Q22) · Partiel janvier 2025 (Q23) · Partiel Prudence/IFRS (Q1 & Q28)',
    triggerWords: [
      'principe universel imposant une comptabilisation asymétrique',
      'en normes internationales, tous les actifs sont évalués à la juste valeur',
      'charges latentes peu probables',
    ],
    whatStudentThinks:
      "L'étudiant pense d'une part qu'en vertu de la prudence française il faut comptabiliser même les pertes improbables, et d'autre part qu'en normes IFRS « tous les actifs sont évalués à la juste valeur ».",
    correctReasoning:
      "1) En PCG français, la prudence est ASYMÉTRIQUE (on comptabilise les pertes latentes PROBABLES — jamais celles qui sont peu probables, ce qui fausserait l'image fidèle — et jamais les gains latents). 2) Ce principe asymétrique n'est PAS universel : en IFRS, la prudence est subordonnée à la NEUTRALITÉ de l'information fidèle (tempérer l'optimisme des dirigeants sans biais systématique). 3) Même en IFRS, tous les actifs ne sont PAS à la juste valeur : c'est un système mixte où les stocks (IAS 2) et la majorité des immobilisations corporelles (IAS 16) restent évalués au coût historique / coût amorti !",
    mirrorComparison: {
      formulationA:
        '« Selon les normes internationales IFRS, tous les actifs inscrits au bilan sont évalués à la juste valeur. »',
      answerA:
        'FAUX (piège exact du Partiel 2025 Q23e : les IFRS combinent coût historique/amorti et juste valeur selon les normes et modèles retenus).',
      formulationB:
        '« La juste valeur a pu être considérée comme un facteur procyclique aggravant lors de la crise financière de 2008 et s’écarte de la prudence asymétrique française. »',
      answerB:
        'VRAI (affirmations exactes des Partiels 2025 Q23d et Prudence/IFRS Q28a).',
    },
  },
  {
    id: 'trap-t3-06',
    theme: 'T3',
    title: 'Résultat global IFRS (OCI / Dirty surplus sans dividendes) & Tableau des flux de trésorerie',
    origin: 'Piège pédagogique complémentaire',
    sourceRef: 'Banque QCM Sorbonne [cp-T4-030 & cp-T4-031] · CM 6 Normes IFRS (IAS 1 / IAS 7 / IFRS 18)',
    triggerWords: [
      'résultat global après déduction des dividendes',
      'autres éléments du résultat global (OCI)',
      'tableau de variation de trésorerie',
      'rubrique résultat exceptionnel en IFRS',
    ],
    whatStudentThinks:
      "L'étudiant soustrait les dividendes versés pour calculer le Résultat global IFRS, ajoute les OCI dans le Résultat net, ou coche « Tableau de variation de trésorerie » et « Résultat exceptionnel » parmi les états financiers IFRS.",
    correctReasoning:
      "1) En IFRS (dirty surplus), certaines variations de valeur (réévaluations d'immos, écarts de conversion, couvertures) vont directement en capitaux propres dans les OCI (Autres éléments du résultat global) sans passer par le Résultat net. On a : Résultat global = Résultat net + OCI. Les transactions avec les actionnaires (augmentations de capital, dividendes) modifient les capitaux propres (ΔCP = Résultat global + Apports − Dividendes) mais n'affectent JAMAIS le Résultat global ! 2) Parmi les 5 états financiers IFRS figure le « Tableau des FLUX de trésorerie » (IAS 7, jamais appelé « variation de trésorerie ») et toute rubrique « exceptionnelle / extraordinaire » est strictement interdite en IFRS.",
    mirrorComparison: {
      formulationA:
        'Résultat net 90 000 €, OCI nets +15 000 €, dividendes versés 30 000 € : « Le résultat global du groupe s’élève à 75 000 €. »',
      answerA:
        'FAUX (75 000 € est la variation des capitaux propres ; les dividendes ne diminuent jamais le résultat global ! — Banque QCM [cp-T4-030]).',
      formulationB:
        'Résultat net 90 000 €, OCI nets +15 000 €, dividendes versés 30 000 € : « Le résultat global est de 105 000 € et les capitaux propres augmentent de 75 000 €. »',
      answerB:
        'VRAI (Résultat global = 90 000 + 15 000 = 105 000 € ; ΔCP = 105 000 − 30 000 = +75 000 €).',
    },
  },
];
