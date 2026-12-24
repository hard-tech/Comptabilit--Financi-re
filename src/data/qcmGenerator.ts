import { ExamTheme, QcmQuestion } from '@/types/accounting';

function fmtEuro(n: number): string {
  const abs = Math.abs(Math.round(n));
  const formatted = abs.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  return `${n < 0 ? '−' : ''}${formatted} €`;
}

function pick<T>(arr: readonly T[], seed: number): T {
  const idx = ((seed % arr.length) + arr.length) % arr.length;
  return arr[idx];
}

type GeneratorFn = (seed: number, uniqueSuffix: string) => QcmQuestion;

// ============================================================================
// 10 GÉNÉRATEURS PARAMÉTRIQUES SANS CALCULATRICE (NOMBRES RONDS SORBONNE)
// ============================================================================

// 1. [T1] Achat de marchandises ou d'immobilisation à paiement mixte (piège HT vs TTC)
const genT1MixedPayment: GeneratorFn = (seed, suffix) => {
  const ttcChoices = [36000, 60000, 72000, 96000, 120000, 144000, 180000] as const;
  const pctChoices = [20, 25, 30, 50] as const;
  const isImmo = seed % 2 === 1;

  const ttc = pick(ttcChoices, seed);
  const ht = ttc / 1.2;
  const tva = ttc - ht;
  const pctCash = pick(pctChoices, Math.floor(seed / 2));
  const pctCredit = 100 - pctCash;

  const cashTTC = (ttc * pctCash) / 100;
  const creditTTC = ttc - cashTTC;
  const wrongCreditHT = (ht * pctCredit) / 100;
  const wrongCashHT = (ht * pctCash) / 100;

  const itemLabel = isImmo
    ? 'une machine-outil industrielle (durée d’utilisation 5 ans)'
    : 'un lot de matières premières';
  const debitAccountText = isImmo
    ? 'Le compte de classe 2 - Immobilisations corporelles'
    : 'Le compte de classe 6 - Achats de matières premières';
  const supplierLabel = isImmo
    ? 'Le compte de classe 4 - Fournisseurs d’immobilisations'
    : 'Le compte de classe 4 - Fournisseurs';

  return {
    id: `DYN-T1-MIX-${suffix}`,
    theme: 'T1',
    chapterId: isImmo ? 'ch3' : 'ch2',
    difficulty: 3,
    formatTag: 'Calcul sans calculatrice',
    source: 'Générateur paramétrique Sorbonne (inspiré Partiel 2025 Q1 & Q2)',
    isObservedProfessorTrap: true,
    stem: `Une entreprise Alpha acquiert ${itemLabel} pour un montant de ${fmtEuro(ht)} HT (TVA à 20 %, soit ${fmtEuro(ttc)} TTC). Le montant est réglé immédiatement par virement bancaire à hauteur de ${pctCash} %, et le solde de ${pctCredit} % sera payé à 30 jours. Sélectionnez la ou les affirmation(s) exacte(s) parmi les propositions suivantes.`,
    options: [
      {
        letter: 'a',
        text: `${debitAccountText} est débité de ${fmtEuro(ht)}.`,
        isCorrect: true,
        explanation: `Exact : le coût d'entrée d'un achat ou d'une immobilisation s'enregistre toujours Hors Taxes (${fmtEuro(ht)}).`,
      },
      {
        letter: 'b',
        text: `${supplierLabel} est crédité de ${fmtEuro(wrongCreditHT)}.`,
        isCorrect: false,
        explanation: `Faux : piège classique du Partiel 2025 Q1 ! ${fmtEuro(wrongCreditHT)} correspond à ${pctCredit} % du HT, or une dette fournisseur se calcule toujours sur le TTC (${fmtEuro(creditTTC)}).`,
      },
      {
        letter: 'c',
        text: `Le compte de classe 5 - Banque est crédité de ${fmtEuro(cashTTC)}.`,
        isCorrect: true,
        explanation: `Exact : le virement immédiat porte sur ${pctCash} % du montant TTC (${fmtEuro(ttc)} × ${pctCash} % = ${fmtEuro(cashTTC)}), et non sur le HT (${fmtEuro(wrongCashHT)}).`,
      },
      {
        letter: 'd',
        text: `${supplierLabel} est crédité de ${fmtEuro(creditTTC)}.`,
        isCorrect: true,
        explanation: `Exact : le solde dû à 30 jours est de ${pctCredit} % × ${fmtEuro(ttc)} TTC = ${fmtEuro(creditTTC)} au crédit du compte de tiers.`,
      },
      {
        letter: 'e',
        text: `Le compte de classe 4 - TVA collectée est débité de ${fmtEuro(tva)}.`,
        isCorrect: false,
        explanation: `Faux : lors d'un achat, l'entreprise enregistre de la TVA DÉDUCTIBLE (44566 ou 44562) au débit, jamais de la TVA collectée.`,
      },
    ],
    ruleSummary:
      "Lors d'un règlement partiel ou mixte, les comptes de gestion/immobilisations (classes 6 et 2) sont au HT, mais les pourcentages de règlement (512) et de dette résiduelle (401/404) s'appliquent impérativement au montant TTC.",
    trapWordOrDetail: `Calculer ${pctCredit} % sur ${fmtEuro(ht)} HT (${fmtEuro(wrongCreditHT)}) au lieu de ${fmtEuro(ttc)} TTC (${fmtEuro(creditTTC)}).`,
    howToSpotNextTime:
      'Convertissez immédiatement le montant HT en TTC (× 1,20) au brouillon avant d’appliquer tout pourcentage de paiement.',
    defaultErrorCategory: 'Erreur de calcul',
  };
};

// 2. [T1] Affacturage (commission soumise à TVA 20 % vs intérêts exonérés de TVA)
const genT1Factoring: GeneratorFn = (seed, suffix) => {
  const ttcChoices = [60000, 84000, 96000, 120000, 150000, 180000] as const;
  const commChoices = [500, 1000, 1500, 2000] as const;
  const intRateChoices = [1, 2] as const;

  const creanceTTC = pick(ttcChoices, seed);
  const commHT = pick(commChoices, Math.floor(seed / 3));
  const tvaComm = commHT * 0.2;
  const intRate = pick(intRateChoices, Math.floor(seed / 5));
  const interets = (creanceTTC * intRate) / 100;
  const netBanque = creanceTTC - commHT - tvaComm - interets;
  const wrongBanqueNoTva = creanceTTC - commHT - interets;

  return {
    id: `DYN-T1-FAC-${suffix}`,
    theme: 'T1',
    chapterId: 'ch3',
    difficulty: 3,
    formatTag: 'Écriture comptable',
    source: 'Générateur paramétrique Sorbonne (inspiré Annale CC1 2026 Q10)',
    isObservedProfessorTrap: true,
    stem: `La société Alpha remet à son factor une facture client d'un montant de ${fmtEuro(creanceTTC)} TTC. Le factor prélève une commission de service de ${fmtEuro(commHT)} HT (TVA à 20 %) ainsi que des intérêts de financement de ${intRate} % du montant de la facture, puis vire le solde en banque. Sélectionnez la ou les affirmation(s) exacte(s).`,
    options: [
      {
        letter: 'a',
        text: `Le compte de classe 6 - Charges financières est débité de ${fmtEuro(interets)}.`,
        isCorrect: true,
        explanation: `Exact : les intérêts de financement (${intRate} % × ${fmtEuro(creanceTTC)} = ${fmtEuro(interets)}) sont débités en compte 661, sans TVA.`,
      },
      {
        letter: 'b',
        text: `Le compte de classe 6 - Rémunérations d'affacturage est débité de ${fmtEuro(commHT)}.`,
        isCorrect: true,
        explanation: `Exact : la commission de service du factor est une charge externe enregistrée HT (${fmtEuro(commHT)}) en compte 6225.`,
      },
      {
        letter: 'c',
        text: `Le compte de classe 4 - TVA déductible est débité de ${fmtEuro(tvaComm + interets * 0.2)}.`,
        isCorrect: false,
        explanation: `Faux : seule la commission de service supporte la TVA (20 % × ${fmtEuro(commHT)} = ${fmtEuro(tvaComm)}). Les intérêts financiers sont exonérés de TVA.`,
      },
      {
        letter: 'd',
        text: `Le compte de classe 5 - Banque est débité de ${fmtEuro(netBanque)}.`,
        isCorrect: true,
        explanation: `Exact : Net encaissé = ${fmtEuro(creanceTTC)} − ${fmtEuro(commHT)} (comm. HT) − ${fmtEuro(tvaComm)} (TVA s/ comm.) − ${fmtEuro(interets)} (intérêts) = ${fmtEuro(netBanque)} (et non ${fmtEuro(wrongBanqueNoTva)}).`,
      },
      {
        letter: 'e',
        text: `Le compte de classe 4 - Clients est crédité de ${fmtEuro(creanceTTC)}.`,
        isCorrect: true,
        explanation: `Exact : la créance client cédée au factor sort de l'actif de l'entreprise pour sa valeur nominale TTC (${fmtEuro(creanceTTC)}).`,
      },
    ],
    ruleSummary:
      "En affacturage, la créance client (411) est créditée TTC ; la commission d'affacturage (6225) supporte 20 % de TVA déductible (44566), tandis que les intérêts financiers (661) sont exonérés de TVA.",
    trapWordOrDetail: `Oublier la TVA de ${fmtEuro(tvaComm)} sur la commission ou appliquer à tort 20 % de TVA sur les intérêts de ${fmtEuro(interets)}.`,
    howToSpotNextTime:
      'Séparez toujours au brouillon : Commission (6225 + TVA 20 %) vs Intérêts (661, 0 % de TVA).',
    defaultErrorCategory: 'Confusion entre deux notions',
  };
};

// 3. [T1] Emprunt bancaire sans calculatrice (Amortissement constant vs In fine)
const genT1Loan: GeneratorFn = (seed, suffix) => {
  const capitalChoices = [100000, 200000, 300000, 400000, 500000] as const;
  const durationChoices = [4, 5] as const;
  const rateChoices = [5, 10] as const;

  const capital = pick(capitalChoices, seed);
  const years = pick(durationChoices, Math.floor(seed / 2));
  const rate = pick(rateChoices, Math.floor(seed / 3));
  const isConstantAmort = seed % 2 === 0;

  const amortAnnual = capital / years;
  const firstInterest = (capital * rate) / 100;

  if (isConstantAmort) {
    const firstAnnuity = amortAnnual + firstInterest;
    const lastRemainingCap = amortAnnual;
    const lastInterest = (lastRemainingCap * rate) / 100;
    const lastAnnuity = amortAnnual + lastInterest;

    return {
      id: `DYN-T1-EMP-${suffix}`,
      theme: 'T1',
      chapterId: 'ch3',
      difficulty: 2,
      formatTag: 'Calcul sans calculatrice',
      source: 'Générateur paramétrique Sorbonne (inspiré Annale CC1 2026 Q24)',
      isObservedProfessorTrap: false,
      stem: `L'entreprise Alpha souscrit un emprunt bancaire à amortissement constant de ${fmtEuro(capital)}, remboursable sur ${years} ans au taux d'intérêt annuel de ${rate} %. L'annuité est payée annuellement à la date anniversaire. Sélectionnez la ou les affirmation(s) exacte(s).`,
      options: [
        {
          letter: 'a',
          text: `Lors du règlement de la première annuité, le compte de classe 6 - Charges d'intérêts est débité de ${fmtEuro(firstInterest)}.`,
          isCorrect: true,
          explanation: `Exact : les intérêts de la 1re année portent sur la totalité du capital emprunté (${fmtEuro(capital)} × ${rate} % = ${fmtEuro(firstInterest)}).`,
        },
        {
          letter: 'b',
          text: `Le montant de la première annuité décaissée est de ${fmtEuro(firstAnnuity)}.`,
          isCorrect: true,
          explanation: `Exact : 1re annuité = Amortissement du capital (${fmtEuro(capital)} / ${years} = ${fmtEuro(amortAnnual)}) + Intérêts (${fmtEuro(firstInterest)}) = ${fmtEuro(firstAnnuity)}.`,
        },
        {
          letter: 'c',
          text: `Lors du règlement de la première annuité, le compte de classe 6 - Charges est débité de ${fmtEuro(firstAnnuity)}.`,
          isCorrect: false,
          explanation: `Faux : seuls les intérêts (${fmtEuro(firstInterest)}) constituent une charge (661) ; le remboursement de capital (${fmtEuro(amortAnnual)}) débite le compte 164 Emprunts au bilan.`,
        },
        {
          letter: 'd',
          text: `Le montant de la dernière annuité (année ${years}) sera de ${fmtEuro(lastAnnuity)}.`,
          isCorrect: true,
          explanation: `Exact : la dernière année, le capital restant dû n'est plus que de ${fmtEuro(lastRemainingCap)}, générant ${fmtEuro(lastInterest)} d'intérêts, soit une annuité de ${fmtEuro(lastAnnuity)}.`,
        },
        {
          letter: 'e',
          text: `L'annuité totale versée à la banque augmente d'année en année.`,
          isCorrect: false,
          explanation: `Faux : l'amortissement du capital étant constant et les intérêts décroissants, l'annuité totale diminue chaque année.`,
        },
      ],
      ruleSummary:
        "Dans un emprunt à amortissement constant, le capital remboursé chaque année est fixe (Capital / Durée, débité en 164) et les intérêts (débités en 661) diminuent proportionnellement au capital restant dû.",
      trapWordOrDetail:
        "Confondre l'annuité totale décaissée avec la charge financière (seuls les intérêts vont en classe 6).",
      howToSpotNextTime:
        'Décomposez toujours Annuité = Remboursement de capital (Débit 164, bilan) + Intérêts (Débit 661, résultat).',
      defaultErrorCategory: 'Confusion entre deux notions',
    };
  }

  // Emprunt in fine
  const firstAnnuityInFine = firstInterest;
  const lastAnnuityInFine = capital + firstInterest;
  return {
    id: `DYN-T1-INF-${suffix}`,
    theme: 'T1',
    chapterId: 'ch3',
    difficulty: 2,
    formatTag: 'Calcul sans calculatrice',
    source: 'Générateur paramétrique Sorbonne (inspiré Annale CC1 2026 Q19)',
    isObservedProfessorTrap: true,
    stem: `L'entreprise Alpha souscrit un emprunt in fine de ${fmtEuro(capital)}, remboursable dans ${years} ans au taux d'intérêt annuel de ${rate} %. L'annuité est réglée chaque année à la date anniversaire. Sélectionnez la ou les affirmation(s) exacte(s).`,
    options: [
      {
        letter: 'a',
        text: `À la mise en place de l'emprunt, le compte de classe 1 - Emprunts est crédité de ${fmtEuro(capital)}.`,
        isCorrect: true,
        explanation: `Exact : l'encaissement des fonds débite le compte 512 Banque et crédite la dette financière en compte 164 pour ${fmtEuro(capital)}.`,
      },
      {
        letter: 'b',
        text: `Lors du règlement de la première annuité, le compte de classe 6 - Charges d'intérêts est crédité de ${fmtEuro(firstInterest)}.`,
        isCorrect: false,
        explanation: `Faux : piège d'inversion débit/crédit (Annale 2026 Q19b) ! Une charge d'intérêts est toujours DÉBITÉE, jamais créditée.`,
      },
      {
        letter: 'c',
        text: `Le montant de la première annuité est de ${fmtEuro(firstAnnuityInFine)}.`,
        isCorrect: true,
        explanation: `Exact : dans un emprunt in fine, aucun capital n'est remboursé avant l'échéance finale ; la 1re annuité ne comprend que les intérêts (${fmtEuro(firstInterest)}).`,
      },
      {
        letter: 'd',
        text: `Le montant de la première annuité est de ${fmtEuro(amortAnnual + firstInterest)}.`,
        isCorrect: false,
        explanation: `Faux : ${fmtEuro(amortAnnual + firstInterest)} correspondrait à un emprunt à amortissement constant, pas à un emprunt in fine.`,
      },
      {
        letter: 'e',
        text: `Le montant de la dernière annuité (année ${years}) est de ${fmtEuro(lastAnnuityInFine)}.`,
        isCorrect: true,
        explanation: `Exact : à la dernière échéance, l'entreprise rembourse l'intégralité du capital (${fmtEuro(capital)}) plus les intérêts annuels (${fmtEuro(firstInterest)}).`,
      },
    ],
    ruleSummary:
      "Dans un emprunt in fine, le capital reste intégralement dû jusqu'à la fin : les annuités 1 à n−1 sont égales aux seuls intérêts constants (Capital × taux), et la dernière annuité vaut Capital + Intérêts.",
    trapWordOrDetail: 'Vérifier le verbe « débité » vs « crédité » sur le compte 661 Charges d’intérêts.',
    howToSpotNextTime:
      'Soulignez le type d’emprunt (« in fine » vs « amortissement constant » vs « annuités constantes ») et le sens débit/crédit.',
    defaultErrorCategory: 'Inversion débit/crédit',
  };
};

// 4. [T2] Amortissement linéaire (décalage date d'achat vs mise en service + base HT + solde 28 créditeur)
const genT2LinearAmort: GeneratorFn = (seed, suffix) => {
  const ttcChoices = [72000, 120000, 144000, 180000, 240000, 360000] as const;
  const durationChoices = [4, 5, 10] as const;
  const serviceOptions = [
    { purchase: '15 février', service: '1er avril', monthsN: 9 },
    { purchase: '12 mai', service: '1er juillet', monthsN: 6 },
    { purchase: '15 juillet', service: '1er septembre', monthsN: 4 },
    { purchase: '10 août', service: '1er octobre', monthsN: 3 },
  ] as const;

  const ttc = pick(ttcChoices, seed);
  const ht = ttc / 1.2;
  const years = pick(durationChoices, Math.floor(seed / 2));
  const sched = pick(serviceOptions, Math.floor(seed / 3));

  // Ensure exact integer arithmetic: pick combinations where annual * monthsN / 12 is integer
  const annualHT = ht / years;
  const dotN = (annualHT * sched.monthsN) / 12;
  const wrongDotTTC = ((ttc / years) * sched.monthsN) / 12;
  const cumulN1 = dotN + annualHT;
  const lastYearComplement = annualHT - dotN;

  return {
    id: `DYN-T2-LIN-${suffix}`,
    theme: 'T2',
    chapterId: 'ch4',
    difficulty: 2,
    formatTag: 'Calcul sans calculatrice',
    source: 'Générateur paramétrique Sorbonne (inspiré Annale Inventaire 2026 Q10 & Q17)',
    isObservedProfessorTrap: true,
    stem: `La société Alpha a acquis le ${sched.purchase} N un équipement industriel pour un montant de ${fmtEuro(ttc)} TTC (TVA déductible à 20 %). Cet actif a été mis en service le ${sched.service} N et est amorti selon le mode linéaire sur ${years} ans. Sélectionnez la ou les affirmation(s) exacte(s).`,
    options: [
      {
        letter: 'a',
        text: `La dotation aux amortissements enregistrée au titre de l'exercice N est de ${fmtEuro(wrongDotTTC)}.`,
        isCorrect: false,
        explanation: `Faux : ${fmtEuro(wrongDotTTC)} est calculé sur le montant TTC (${fmtEuro(ttc)}), alors que la base amortissable est toujours le coût HT (${fmtEuro(ht)}).`,
      },
      {
        letter: 'b',
        text: `La dotation aux amortissements enregistrée au titre de l'exercice N est de ${fmtEuro(dotN)}.`,
        isCorrect: true,
        explanation: `Exact : Base HT = ${fmtEuro(ht)} ; annuité pleine = ${fmtEuro(annualHT)} ; prorata à partir de la mise en service (${sched.service} N, soit ${sched.monthsN} mois) = ${fmtEuro(annualHT)} × ${sched.monthsN}/12 = ${fmtEuro(dotN)}.`,
      },
      {
        letter: 'c',
        text: `À la clôture de l'exercice N+1, le solde du compte de classe 2 - Amortissements est créditeur de ${fmtEuro(cumulN1)}.`,
        isCorrect: true,
        explanation: `Exact : le compte 28 cumule les dotations au crédit : ${fmtEuro(dotN)} (exercice N) + ${fmtEuro(annualHT)} (exercice N+1) = ${fmtEuro(cumulN1)}.`,
      },
      {
        letter: 'd',
        text: `À la clôture de l'exercice N+1, le solde du compte de classe 2 - Amortissements est débiteur de ${fmtEuro(cumulN1)}.`,
        isCorrect: false,
        explanation: `Faux : piège récurrent des annales Sorbonne ! Un compte 28 (actif soustractif) présente toujours un solde CRÉDITEUR, jamais débiteur.`,
      },
      {
        letter: 'e',
        text: `La dotation complémentaire de la dernière année du plan (exercice N+${years}) sera de ${fmtEuro(lastYearComplement)}.`,
        isCorrect: true,
        explanation: `Exact : les ${12 - sched.monthsN} mois manquants de la première année sont amortis sur l'exercice N+${years} (${fmtEuro(annualHT)} − ${fmtEuro(dotN)} = ${fmtEuro(lastYearComplement)}).`,
      },
    ],
    ruleSummary:
      "L'amortissement linéaire se calcule sur le coût d'acquisition HT à compter de la date de MISE EN SERVICE. Le compte 28 cumule l'usure avec un solde toujours créditeur.",
    trapWordOrDetail:
      'Trois pièges cumulés : montant TTC dans l’énoncé, date d’achat différente de la mise en service, et adjectif « débiteur » vs « créditeur » sur le compte 28.',
    howToSpotNextTime:
      'En linéaire : 1) Divisez le TTC par 1,2 ; 2) Rayez la date d’achat et gardez la mise en service ; 3) Vérifiez que 28 est dit « créditeur ».',
    defaultErrorCategory: 'Erreur de calcul',
  };
};

// 5. [T2] Amortissement dégressif (départ 1er jour du mois d'achat + VNC en année 2)
const genT2DecliningAmort: GeneratorFn = (seed, suffix) => {
  const cases = [
    // HT = 200k, 10 ans, coeff 2,25 -> taux 22,5%, achat 15 sept (4 mois) -> N-1 = 15 000, N = 41 625
    {
      ttc: 240000,
      ht: 200000,
      years: 10,
      coeff: '2,25',
      ratePct: '22,5 %',
      rateNum: 0.225,
      purchaseDate: '15 septembre N-1',
      serviceDate: '1er novembre N-1',
      monthsFirst: 4,
      wrongMonthsService: 2,
    },
    // HT = 120k, 5 ans, coeff 1,75 -> taux 35%, achat 18 juillet (6 mois) -> N-1 = 21 000, N = 34 650
    {
      ttc: 144000,
      ht: 120000,
      years: 5,
      coeff: '1,75',
      ratePct: '35 %',
      rateNum: 0.35,
      purchaseDate: '18 juillet N-1',
      serviceDate: '1er septembre N-1',
      monthsFirst: 6,
      wrongMonthsService: 4,
    },
    // HT = 160k, 4 ans, coeff 1,25 -> taux 31,25%, achat 13 mai (8 mois) -> N-1 = 33 333? Wait, let's pick 96k HT (115 200 TTC) or 144k TTC (120k HT): 120 000 * 0.3125 * 8/12 = 25 000! VNC = 95 000 -> N = 95 000 * 0.3125? Wait: on 4 years, remaining 3 years -> 1/3 = 33.33% > 31.25% switch! Let's use 80 000 HT (96 000 TTC) over 5 years coeff 1,75 (35%), purchase 10 avril (9 mois): 80 000 * 0.35 * 9/12 = 21 000! VNC = 59 000, N = 59 000 * 0.35 = 20 650!
    {
      ttc: 96000,
      ht: 80000,
      years: 5,
      coeff: '1,75',
      ratePct: '35 %',
      rateNum: 0.35,
      purchaseDate: '10 avril N-1',
      serviceDate: '1er juillet N-1',
      monthsFirst: 9,
      wrongMonthsService: 6,
    },
    // HT = 400k (480k TTC), 10 ans, coeff 2,25 (22,5%), achat 20 mai (8 mois): 400 000 * 0.225 * 8/12 = 60 000! VNC = 340 000, N = 340 000 * 0.225 = 76 500!
    {
      ttc: 480000,
      ht: 400000,
      years: 10,
      coeff: '2,25',
      ratePct: '22,5 %',
      rateNum: 0.225,
      purchaseDate: '20 mai N-1',
      serviceDate: '1er septembre N-1',
      monthsFirst: 8,
      wrongMonthsService: 4,
    },
  ] as const;

  const c = pick(cases, seed);
  const dotNMinus1 = Math.round(c.ht * c.rateNum * (c.monthsFirst / 12));
  const wrongDotService = Math.round(c.ht * c.rateNum * (c.wrongMonthsService / 12));
  const vncEndNMinus1 = c.ht - dotNMinus1;
  const dotN = Math.round(vncEndNMinus1 * c.rateNum);
  const wrongFullYearOnGross = Math.round(c.ht * c.rateNum);

  return {
    id: `DYN-T2-DEG-${suffix}`,
    theme: 'T2',
    chapterId: 'ch4',
    difficulty: 3,
    formatTag: 'Piège du professeur',
    source: 'Générateur paramétrique Sorbonne (inspiré Annale Inventaire 2026 Q2)',
    isObservedProfessorTrap: true,
    stem: `La société Alpha a acquis le ${c.purchaseDate} et mis en service le ${c.serviceDate} un matériel industriel d'une valeur de ${fmtEuro(c.ttc)} TTC (TVA à 20 %). Il est amorti sur ${c.years} ans selon le mode dégressif (coefficient fiscal ${c.coeff}). Sélectionnez la ou les affirmation(s) exacte(s).`,
    options: [
      {
        letter: 'a',
        text: `Le taux d'amortissement dégressif applicable est de ${c.ratePct} et le calcul démarre au 1er jour du mois d'acquisition.`,
        isCorrect: true,
        explanation: `Exact : taux linéaire (100 % / ${c.years}) × ${c.coeff} = ${c.ratePct}, décompté dès le 1er jour du mois d'achat (${c.monthsFirst} mois en N-1).`,
      },
      {
        letter: 'b',
        text: `Au titre de l'exercice N-1, le compte de classe 6 - Dotations aux amortissements est débité de ${fmtEuro(dotNMinus1)}.`,
        isCorrect: true,
        explanation: `Exact : Base HT (${fmtEuro(c.ht)}) × ${c.ratePct} × (${c.monthsFirst}/12) = ${fmtEuro(dotNMinus1)} (et non ${fmtEuro(wrongDotService)} qui partirait à tort de la mise en service).`,
      },
      {
        letter: 'c',
        text: `Au titre de l'exercice N, le compte de classe 6 - Dotations aux amortissements est débité de ${fmtEuro(wrongFullYearOnGross)}.`,
        isCorrect: false,
        explanation: `Faux : en mode dégressif, l'annuité N se calcule sur la Valeur Nette Comptable d'ouverture (${fmtEuro(vncEndNMinus1)}), jamais sur la valeur brute (${fmtEuro(c.ht)}).`,
      },
      {
        letter: 'd',
        text: `Au titre de l'exercice N, le compte de classe 6 - Dotations aux amortissements est débité de ${fmtEuro(dotN)}.`,
        isCorrect: true,
        explanation: `Exact : VNC fin N-1 (${fmtEuro(c.ht)} − ${fmtEuro(dotNMinus1)} = ${fmtEuro(vncEndNMinus1)}) × ${c.ratePct} = ${fmtEuro(dotN)}.`,
      },
      {
        letter: 'e',
        text: `Le coefficient dégressif de ${c.coeff} est librement fixé par le dirigeant selon le rythme d'usure réel de la machine.`,
        isCorrect: false,
        explanation: `Faux : les coefficients dégressifs (1,25 ; 1,75 ; 2,25) sont fixés impérativement par les règles fiscales selon la durée d'amortissement.`,
      },
    ],
    ruleSummary:
      "En amortissement dégressif : base HT, départ au 1er jour du mois d'ACQUISITION (mois entier), et calcul des annuités suivantes sur la VNC d'ouverture (jusqu'à la bascule au linéaire).",
    trapWordOrDetail: `Ignorer la date de mise en service (${c.serviceDate}) qui est un leurre en mode dégressif, et appliquer le taux de l'année N à la VNC (${fmtEuro(vncEndNMinus1)}) et non au brut.`,
    howToSpotNextTime:
      'Dès que vous lisez « dégressif », entourez le MOIS D’ACHAT (1er jour du mois) et rayez la date de mise en service.',
    defaultErrorCategory: 'Erreur de calcul',
  };
};

// 6. [T2] Créances douteuses (reclassement 416 TTC vs dépréciation 491 sur HT)
const genT2DoubtfulClient: GeneratorFn = (seed, suffix) => {
  const ttcChoices = [36000, 60000, 72000, 96000, 120000, 180000] as const;
  const recoveryChoices = [25, 40, 60, 75, 80] as const;

  const ttc = pick(ttcChoices, seed);
  const ht = ttc / 1.2;
  const recovPct = pick(recoveryChoices, Math.floor(seed / 2));
  const lossPct = 100 - recovPct;

  const deprHT = (ht * lossPct) / 100;
  const wrongDeprTTC = (ttc * lossPct) / 100;
  const wrongRecovHT = (ht * recovPct) / 100;

  return {
    id: `DYN-T2-CLI-${suffix}`,
    theme: 'T2',
    chapterId: 'ch5',
    difficulty: 2,
    formatTag: 'Piège du professeur',
    source: 'Générateur paramétrique Sorbonne (inspiré Annale Inventaire 2026 Q11 & Partiel 2025 Q17)',
    isObservedProfessorTrap: true,
    stem: `La société Alpha détient une créance de ${fmtEuro(ttc)} TTC (TVA à 20 %) sur son client Bêta. À la clôture de l'exercice N, la situation financière de Bêta est dégradée et Alpha estime désormais ne pouvoir recouvrer que ${recovPct} % de cette créance. Sélectionnez la ou les affirmation(s) exacte(s).`,
    options: [
      {
        letter: 'a',
        text: `Le compte de classe 4 - Clients doit être crédité de ${fmtEuro(ttc)} par le débit du compte de classe 4 - Clients douteux pour le même montant.`,
        isCorrect: true,
        explanation: `Exact : le reclassement d'un client ordinaire (411) en client douteux (416) porte toujours sur l'intégralité de la créance TTC (${fmtEuro(ttc)}).`,
      },
      {
        letter: 'b',
        text: `Le compte de classe 4 - Clients doit être crédité de ${fmtEuro(ht)} par le débit du compte de classe 4 - Clients douteux.`,
        isCorrect: false,
        explanation: `Faux : les comptes clients (411 et 416) sont tenus toutes taxes comprises (${fmtEuro(ttc)}), jamais HT.`,
      },
      {
        letter: 'c',
        text: `Le compte de classe 6 - Dotations aux dépréciations doit être débité de ${fmtEuro(wrongDeprTTC)} par le crédit du compte de classe 4 - Dépréciations.`,
        isCorrect: false,
        explanation: `Faux : piège majeur ! ${fmtEuro(wrongDeprTTC)} est calculé sur le TTC. Or la dépréciation est toujours calculée sur le HT car la TVA sera récupérée auprès de l'État en cas d'insolvabilité définitive.`,
      },
      {
        letter: 'd',
        text: `Le compte de classe 6 - Dotations aux dépréciations doit être débité de ${fmtEuro(deprHT)} par le crédit du compte de classe 4 - Dépréciations.`,
        isCorrect: true,
        explanation: `Exact : si Alpha espère recouvrer ${recovPct} %, la perte probable est de ${lossPct} % × ${fmtEuro(ht)} HT = ${fmtEuro(deprHT)} (attention à ne pas utiliser ${recovPct} % qui donnerait ${fmtEuro(wrongRecovHT)}).`,
      },
      {
        letter: 'e',
        text: `Il convient de débiter dès le 31 décembre N le compte de classe 6 - Pertes sur créances irrécouvrables pour ${fmtEuro(deprHT)}.`,
        isCorrect: false,
        explanation: `Faux : tant que la perte n'est que probable (client douteux et non définitivement insolvable), on constate une dépréciation réversible (681 / 491) et non une perte définitive (654).`,
      },
    ],
    ruleSummary:
      "Pour un client douteux : 1) Reclassement 411 → 416 pour 100 % du montant TTC ; 2) Dotation 681 → 491 calculée sur le montant HT à hauteur du pourcentage de PERTE probable (100 % − % recouvrement).",
    trapWordOrDetail: `Ne pas confondre « recouvrer ${recovPct} % » (= perdre ${lossPct} %) et ne jamais appliquer ${lossPct} % au montant TTC.`,
    howToSpotNextTime:
      'Écrivez systématiquement : HT = TTC / 1,20, puis Perte % = 100 % − Recouvrement %.',
    defaultErrorCategory: 'Erreur de calcul',
  };
};

// 7. [T2] Cession d'immobilisation corporelle selon la Réforme PCG 2025 (657/757 en Résultat d'exploitation)
const genT2Disposal2025: GeneratorFn = (seed, suffix) => {
  const cases = [
    // HT = 100k (120k TTC), 5 ans (20k/an), acquis 01/07/N-2 (10k), N-1 (20k), cédé 30/09/N (15k) -> cumul = 45k, VNC = 55k
    {
      ttc: 120000,
      ht: 100000,
      years: 5,
      acqDate: '1er juillet N-2',
      saleDate: '30 septembre N',
      dotSaleYear: 15000,
      cumulAmort: 45000,
      salePriceHT: 65000,
    },
    // HT = 200k (240k TTC), 5 ans (40k/an), acquis 01/07/N-3 (20k), N-2 (40k), N-1 (40k), cédé 31/03/N (10k) -> cumul = 110k, VNC = 90k
    {
      ttc: 240000,
      ht: 200000,
      years: 5,
      acqDate: '1er juillet N-3',
      saleDate: '31 mars N',
      dotSaleYear: 10000,
      cumulAmort: 110000,
      salePriceHT: 100000,
    },
    // HT = 120k (144k TTC), 4 ans (30k/an), acquis 01/04/N-2 (22,5k), N-1 (30k), cédé 30/06/N (15k) -> let's keep integers: acquis 01/07/N-2 (15k), N-1 (30k), cédé 30/06/N (15k) -> cumul = 60k, VNC = 60k, prix = 75k
    {
      ttc: 144000,
      ht: 120000,
      years: 4,
      acqDate: '1er juillet N-2',
      saleDate: '30 juin N',
      dotSaleYear: 15000,
      cumulAmort: 60000,
      salePriceHT: 75000,
    },
    // HT = 150k (180k TTC), 5 ans (30k/an), acquis 01/01/N-2 (30k), N-1 (30k), cédé 30/04/N (10k) -> cumul = 70k, VNC = 80k, prix = 70k (moins-value -10k)
    {
      ttc: 180000,
      ht: 150000,
      years: 5,
      acqDate: '1er janvier N-2',
      saleDate: '30 avril N',
      dotSaleYear: 10000,
      cumulAmort: 70000,
      salePriceHT: 70000,
    },
  ] as const;

  const c = pick(cases, seed);
  const vnc = c.ht - c.cumulAmort;
  const plusMinusValue = c.salePriceHT - vnc;
  const tvaSale = c.salePriceHT * 0.2;

  return {
    id: `DYN-T2-CES-${suffix}`,
    theme: 'T2',
    chapterId: 'ch6',
    difficulty: 3,
    formatTag: 'Règle & Norme',
    source: 'Générateur paramétrique Sorbonne (Réforme PCG 2025 · Annale Inventaire 2026 Q4 & Q26)',
    isObservedProfessorTrap: true,
    stem: `La société Alpha a acquis et mis en service le ${c.acqDate} une machine industrielle d'une valeur de ${fmtEuro(c.ttc)} TTC (TVA à 20 %), amortie linéairement sur ${c.years} ans. Cette machine est cédée le ${c.saleDate} pour un prix de ${fmtEuro(c.salePriceHT)} HT (TVA à 20 %). Sélectionnez la ou les affirmation(s) exacte(s) selon le PCG 2025.`,
    options: [
      {
        letter: 'a',
        text: `Lors de la sortie de l'actif, le compte de classe 6 - Valeurs comptables des éléments d'actif cédés (657) est débité de ${fmtEuro(vnc)} et le compte de classe 2 - Amortissements est débité de ${fmtEuro(c.cumulAmort)}.`,
        isCorrect: true,
        explanation: `Exact : après dotation complémentaire de ${fmtEuro(c.dotSaleYear)} en N, le cumul d'amortissements soldé au débit du 28 est de ${fmtEuro(c.cumulAmort)}, la VNC au débit du 657 est de ${fmtEuro(vnc)}, et le compte 21 est crédité du brut HT (${fmtEuro(c.ht)}).`,
      },
      {
        letter: 'b',
        text: `Les comptes de cession (657 et 757) sont présentés dans le résultat exceptionnel du compte de résultat.`,
        isCorrect: false,
        explanation: `Faux : depuis la réforme du PCG 2025 (Règlement ANC 2022-06), les cessions courantes d'immobilisations corporelles et incorporelles (657 / 757) figurent dans le RÉSULTAT D'EXPLOITATION !`,
      },
      {
        letter: 'c',
        text: `Le compte de classe 7 - Produits des cessions d'éléments d'actif (757) est crédité de ${fmtEuro(c.salePriceHT)} et présenté dans le résultat d'exploitation.`,
        isCorrect: true,
        explanation: `Exact : le prix de vente HT (${fmtEuro(c.salePriceHT)}) est crédité au compte 757 (avec ${fmtEuro(tvaSale)} de TVA collectée au crédit du 44571) au sein du résultat d'exploitation.`,
      },
      {
        letter: 'd',
        text: `Le résultat net de la cession (${fmtEuro(plusMinusValue)}) est directement comptabilisé dans un compte unique de plus ou moins-value.`,
        isCorrect: false,
        explanation: `Faux : contrairement aux VMP (767/667), une cession d'immobilisation ne se comptabilise jamais en net dans un seul compte.`,
      },
      {
        letter: 'e',
        text: `Le compte de classe 2 - Immobilisations corporelles est crédité de ${fmtEuro(c.ttc)} lors de la sortie du patrimoine.`,
        isCorrect: false,
        explanation: `Faux : l'immobilisation était entrée à l'actif pour sa valeur brute HT (${fmtEuro(c.ht)}), elle sort donc au crédit pour ${fmtEuro(c.ht)}.`,
      },
    ],
    ruleSummary:
      "En PCG 2025, la cession d'une immobilisation impose : 1) la dotation complémentaire jusqu'au jour de cession ; 2) la sortie du bien (Débit 28 Cumul + Débit 657 VNC / Crédit 21 Brut HT) ; 3) le prix de vente (Crédit 757 HT + 44571 TVA). Les comptes 657 et 757 relèvent du Résultat d'exploitation.",
    trapWordOrDetail:
      'Classer par habitude la cession d’immobilisation en résultat exceptionnel ou sortir le compte 21 en TTC.',
    howToSpotNextTime:
      'Retenez le réflexe PCG 2025 : Immos cédées = 657 & 757 en EXPLOITATION (jamais en net) ; VMP cédées = 667 ou 767 en FINANCIER (en net).',
    defaultErrorCategory: 'Mauvais choix de compte',
  };
};

// 8. [T3] Cascade TSIG & Résultat d'exploitation PCG 2025 (avec piège du "dont" et cessions 657/757)
const genT3SigRex: GeneratorFn = (seed, suffix) => {
  const cases = [
    {
      margeComm: 400000,
      prodTotale: 150000,
      dontStockee: 20000,
      consoTiers: 130000,
      subv: 10000,
      impots: 30000,
      personnel: 250000,
      dotations: 60000,
      reprises: 15000,
      pcea757: 40000,
      vceac657: 25000,
      chargesFin: 20000,
    },
    {
      margeComm: 725000,
      prodTotale: 75000,
      dontStockee: 15000,
      consoTiers: 60000,
      subv: 0,
      impots: 40000,
      personnel: 500000,
      dotations: 80000,
      reprises: 10000,
      pcea757: 30000,
      vceac657: 20000,
      chargesFin: 15000,
    },
    {
      margeComm: 300000,
      prodTotale: 200000,
      dontStockee: 30000,
      consoTiers: 180000,
      subv: 20000,
      impots: 25000,
      personnel: 195000,
      dotations: 45000,
      reprises: 5000,
      pcea757: 25000,
      vceac657: 15000,
      chargesFin: 12000,
    },
  ] as const;

  const c = pick(cases, seed);
  const va = c.margeComm + c.prodTotale - c.consoTiers;
  const wrongVaDont = va + c.dontStockee;
  const ebe = va + c.subv - c.impots - c.personnel;
  const rex = ebe + c.reprises - c.dotations + c.pcea757 - c.vceac657;
  const wrongRexWithoutCession = ebe + c.reprises - c.dotations;

  return {
    id: `DYN-T3-SIG-${suffix}`,
    theme: 'T3',
    chapterId: 'ch7',
    difficulty: 3,
    formatTag: 'Calcul sans calculatrice',
    source: 'Générateur paramétrique Sorbonne (inspiré Partiel Q22 & Banque QCM [cp-T3-026])',
    isObservedProfessorTrap: true,
    stem: `Une société affiche : Marge commerciale ${fmtEuro(c.margeComm)} ; Production de l'exercice ${fmtEuro(c.prodTotale)} (dont ${fmtEuro(c.dontStockee)} de production stockée) ; Consommations en provenance des tiers ${fmtEuro(c.consoTiers)} ; Subventions d'exploitation ${fmtEuro(c.subv)} ; Impôts et taxes ${fmtEuro(c.impots)} ; Charges de personnel ${fmtEuro(c.personnel)} ; Dotations d'exploitation ${fmtEuro(c.dotations)} ; Reprises d'exploitation ${fmtEuro(c.reprises)} ; Produits de cession d'immobilisations corporelles ${fmtEuro(c.pcea757)} ; VNC des immobilisations cédées ${fmtEuro(c.vceac657)} ; Charges financières ${fmtEuro(c.chargesFin)}. Sélectionnez la ou les affirmation(s) exacte(s).`,
    options: [
      {
        letter: 'a',
        text: `La Valeur Ajoutée (VA) s'élève à ${fmtEuro(wrongVaDont)}.`,
        isCorrect: false,
        explanation: `Faux : piège du mot « dont » ! La production stockée de ${fmtEuro(c.dontStockee)} est déjà comprise dans la Production de l'exercice de ${fmtEuro(c.prodTotale)}.`,
      },
      {
        letter: 'b',
        text: `La Valeur Ajoutée (VA) s'élève à ${fmtEuro(va)}.`,
        isCorrect: true,
        explanation: `Exact : VA = Marge commerciale (${fmtEuro(c.margeComm)}) + Production de l'exercice (${fmtEuro(c.prodTotale)}) − Consommations externes (${fmtEuro(c.consoTiers)}) = ${fmtEuro(va)}.`,
      },
      {
        letter: 'c',
        text: `L'Excédent Brut d'Exploitation (EBE) est égal à ${fmtEuro(ebe)}.`,
        isCorrect: true,
        explanation: `Exact : EBE = VA (${fmtEuro(va)}) + Subventions (${fmtEuro(c.subv)}) − Impôts et taxes (${fmtEuro(c.impots)}) − Charges de personnel (${fmtEuro(c.personnel)}) = ${fmtEuro(ebe)}.`,
      },
      {
        letter: 'd',
        text: `Selon le PCG 2025, le Résultat d'exploitation s'élève à ${fmtEuro(rex)}.`,
        isCorrect: true,
        explanation: `Exact : REX = EBE (${fmtEuro(ebe)}) + Reprises (${fmtEuro(c.reprises)}) − Dotations (${fmtEuro(c.dotations)}) + PCEA 757 (${fmtEuro(c.pcea757)}) − VCEAC 657 (${fmtEuro(c.vceac657)}) = ${fmtEuro(rex)} (hors charges financières).`,
      },
      {
        letter: 'e',
        text: `Le Résultat d'exploitation s'élève à ${fmtEuro(wrongRexWithoutCession)} car les cessions d'immobilisations relèvent toujours du résultat exceptionnel.`,
        isCorrect: false,
        explanation: `Faux : depuis la réforme PCG 2025, les comptes 757 et 657 sont inclus dans le Résultat d'exploitation.`,
      },
    ],
    ruleSummary:
      "Dans le TSIG (PCG 2025) : VA = Marge commerciale + Production totale − Consommations tiers (attention au « dont ») ; EBE = VA + Subventions − Impôts & taxes − Personnel ; REX = EBE + Reprises + 757 + Autres produits − Dotations − 657 − Autres charges.",
    trapWordOrDetail:
      'Ne pas rajouter une composante introduite par « dont », et inclure 757 / 657 dans le Résultat d’exploitation (PCG 2025).',
    howToSpotNextTime:
      'Rayez mentalement toute parenthèse commençant par « (dont ...) » lors d’une addition de soldes.',
    defaultErrorCategory: 'Lecture trop rapide',
  };
};

// 9. [T3] Capacité d'Autofinancement (CAF méthode additive avec piège loyers + cessions + dividendes)
const genT3Caf: GeneratorFn = (seed, suffix) => {
  const rnChoices = [20000, 35000, 50000, 80000] as const;
  const dotChoices = [12000, 15000, 24000, 30000] as const;
  const reprChoices = [3000, 5000, 8000] as const;
  const loyerDistractorChoices = [4000, 6500, 9000] as const;

  const rn = pick(rnChoices, seed);
  const dot = pick(dotChoices, Math.floor(seed / 2));
  const repr = pick(reprChoices, Math.floor(seed / 3));
  const loyer = pick(loyerDistractorChoices, Math.floor(seed / 4));
  const vnc657 = 10000;
  const pcea757 = 16000; // plus-value de 6 000 € à neutraliser
  const dividendes = 10000;

  const caf = rn + dot - repr + vnc657 - pcea757;
  const wrongCafWithLoyer = caf - loyer;
  const autofinancement = caf - dividendes;

  return {
    id: `DYN-T3-CAF-${suffix}`,
    theme: 'T3',
    chapterId: 'ch7',
    difficulty: 3,
    formatTag: 'Piège du professeur',
    source: 'Générateur paramétrique Sorbonne (inspiré Partiel Q25 & Partiel 2025 Q13)',
    isObservedProfessorTrap: true,
    stem: `Au titre de l'exercice N, la société Alpha a dégagé un résultat net (après impôt) de ${fmtEuro(rn)}. Elle a enregistré sur cet exercice : dotations aux amortissements et provisions ${fmtEuro(dot)}, reprises sur dépréciations ${fmtEuro(repr)}, loyers commerciaux ${fmtEuro(loyer)}, produits de cession d'immobilisations (757) ${fmtEuro(pcea757)}, VNC des immobilisations cédées (657) ${fmtEuro(vnc657)}, et a versé ${fmtEuro(dividendes)} de dividendes. Sélectionnez la ou les affirmation(s) exacte(s).`,
    options: [
      {
        letter: 'a',
        text: `La Capacité d'Autofinancement (CAF) de l'exercice s'élève à ${fmtEuro(caf)}.`,
        isCorrect: true,
        explanation: `Exact : CAF = Résultat net (${fmtEuro(rn)}) + Dotations (${fmtEuro(dot)}) − Reprises (${fmtEuro(repr)}) + VCEAC (${fmtEuro(vnc657)}) − PCEA (${fmtEuro(pcea757)}) = ${fmtEuro(caf)}.`,
      },
      {
        letter: 'b',
        text: `La Capacité d'Autofinancement (CAF) s'élève à ${fmtEuro(wrongCafWithLoyer)} après déduction des loyers commerciaux.`,
        isCorrect: false,
        explanation: `Faux : piège classique Sorbonne (Partiel Q25) ! Les loyers (${fmtEuro(loyer)}) sont une charge décaissable qui a DÉJÀ été déduite pour calculer le résultat net.`,
      },
      {
        letter: 'c',
        text: `L'autofinancement de la société Alpha s'élève à ${fmtEuro(autofinancement)}.`,
        isCorrect: true,
        explanation: `Exact : Autofinancement = CAF (${fmtEuro(caf)}) − Dividendes distribués (${fmtEuro(dividendes)}) = ${fmtEuro(autofinancement)}.`,
      },
      {
        letter: 'd',
        text: `Calculée selon la méthode soustractive à partir de l'EBE, la CAF aurait donné un montant supérieur à ${fmtEuro(caf)}.`,
        isCorrect: false,
        explanation: `Faux : la méthode soustractive (depuis l'EBE) et la méthode additive (depuis le résultat net) aboutissent rigoureusement au même montant de CAF (Partiel 2025 Q13e).`,
      },
      {
        letter: 'e',
        text: `La plus-value de cession de ${fmtEuro(pcea757 - vnc657)} est neutralisée (retranchée du résultat net) car elle relève des flux d'investissement.`,
        isCorrect: true,
        explanation: `Exact : ajouter la VNC (${fmtEuro(vnc657)}) et retrancher le prix de cession (${fmtEuro(pcea757)}) revient à retirer la plus-value de ${fmtEuro(pcea757 - vnc657)} de la CAF.`,
      },
    ],
    ruleSummary:
      "Méthode additive : CAF = Résultat net + Dotations (68) − Reprises (78) − Quote-part subventions (747) + VCEAC (657) − PCEA (757). Ni les charges décaissables (déjà dans le RN) ni les dividendes ne modifient la CAF.",
    trapWordOrDetail: `Donnée parasite des loyers (${fmtEuro(loyer)}) déjà déduite du résultat net, et distinction CAF vs Autofinancement.`,
    howToSpotNextTime:
      'En partant du Résultat net, ne touchez JAMAIS aux charges décaissables (loyers, salaires, intérêts, IS) : ne retraitez que les éléments calculés (68/78) et les cessions (657/757).',
    defaultErrorCategory: 'Confusion entre deux notions',
  };
};

// 10. [T3] Équilibre financier liquidité (dette < 1 an retirée) & Résultat global IFRS (sans dividendes)
const genT3LiquidityAndIfrs: GeneratorFn = (seed, suffix) => {
  const isIfrs = seed % 2 === 1;

  if (!isIfrs) {
    const capPermChoices = [120000, 150000, 200000, 240000] as const;
    const shortDebtChoices = [15000, 20000, 30000] as const;
    const immoNetChoices = [85000, 110000, 140000] as const;

    const capPerm = pick(capPermChoices, seed);
    const detteMoins1An = pick(shortDebtChoices, Math.floor(seed / 2));
    const immoNet = pick(immoNetChoices, Math.floor(seed / 3));
    const actifCTHorsTreso = 70000;
    const passifCTInitialHorsCBC = 45000; // auquel s'ajoute la dette < 1 an reclassée !

    const resPlus1An = capPerm - detteMoins1An;
    const frLiquidite = resPlus1An - immoNet;
    const wrongFrBrut = capPerm - immoNet;
    const bfrLiquidite = actifCTHorsTreso - (passifCTInitialHorsCBC + detteMoins1An);
    const st = frLiquidite - bfrLiquidite;

    return {
      id: `DYN-T3-FR-${suffix}`,
      theme: 'T3',
      chapterId: 'ch8',
      difficulty: 3,
      formatTag: 'Piège du professeur',
      source: 'Générateur paramétrique Sorbonne (inspiré Partiel Q23 & Partiel 2025 Q10-Q12)',
      isObservedProfessorTrap: true,
      stem: `Les capitaux permanents d'une société s'élèvent à ${fmtEuro(capPerm)}, dont une dette financière arrivant à échéance dans moins d'un an de ${fmtEuro(detteMoins1An)}. Les actifs immobilisés nets s'élèvent à ${fmtEuro(immoNet)}, les actifs à court terme (hors trésorerie) à ${fmtEuro(actifCTHorsTreso)} et les autres dettes à moins d'un an (hors trésorerie passive) à ${fmtEuro(passifCTInitialHorsCBC)}. Sélectionnez la ou les affirmation(s) exacte(s) en vision liquidité (bilan financier).`,
      options: [
        {
          letter: 'a',
          text: `Le fonds de roulement en vision liquidité est égal à ${fmtEuro(wrongFrBrut)}.`,
          isCorrect: false,
          explanation: `Faux : piège du Partiel Q23 ! En vision liquidité, la dette à moins d'un an (${fmtEuro(detteMoins1An)}) doit être retirée des capitaux permanents.`,
        },
        {
          letter: 'b',
          text: `Le fonds de roulement en vision liquidité est égal à ${fmtEuro(frLiquidite)}.`,
          isCorrect: true,
          explanation: `Exact : Ressources à plus d'un an (${fmtEuro(capPerm)} − ${fmtEuro(detteMoins1An)} = ${fmtEuro(resPlus1An)}) − Immobilisations nettes (${fmtEuro(immoNet)}) = ${fmtEuro(frLiquidite)}.`,
        },
        {
          letter: 'c',
          text: `Le besoin en fonds de roulement (BFR) financier, après reclassement de la dette à moins d'un an, s'établit à ${fmtEuro(bfrLiquidite)}.`,
          isCorrect: true,
          explanation: `Exact : Emplois CT hors tréso (${fmtEuro(actifCTHorsTreso)}) − Passifs à moins d'un an hors CBC (${fmtEuro(passifCTInitialHorsCBC)} + ${fmtEuro(detteMoins1An)}) = ${fmtEuro(bfrLiquidite)}.`,
        },
        {
          letter: 'd',
          text: `Le solde de trésorerie (ST = FR − BFR) est de ${fmtEuro(st)}.`,
          isCorrect: true,
          explanation: `Exact : ST = FR (${fmtEuro(frLiquidite)}) − BFR (${fmtEuro(bfrLiquidite)}) = ${fmtEuro(st)}.`,
        },
        {
          letter: 'e',
          text: `On vérifie toujours la relation fondamentale : FR + BFR = Solde de trésorerie.`,
          isCorrect: false,
          explanation: `Faux : la relation fondamentale d'équilibre financier est FR − BFR = Solde de trésorerie (avec un signe moins !).`,
        },
      ],
      ruleSummary:
        "En approche liquidité (bilan financier), on raisonne en valeurs nettes et par échéance stricte : toute dette à moins d'un an quitte le haut du bilan pour rejoindre le passif à moins d'un an. Toujours : ST = FR − BFR.",
      trapWordOrDetail: `Retirer la dette à moins d'un an (${fmtEuro(detteMoins1An)}) des capitaux permanents avant de calculer le FR liquidité.`,
      howToSpotNextTime:
        'Dès que l’énoncé précise « en vision liquidité », chassez toute échéance « à moins d’un an » cachée dans les capitaux permanents.',
      defaultErrorCategory: 'Lecture trop rapide',
    };
  }

  // IFRS Comprehensive Income (Résultat global & OCI sans dividendes)
  const rnChoices = [60000, 90000, 120000, 150000] as const;
  const reevalChoices = [20000, 25000, 40000] as const;
  const fxLossChoices = [5000, 10000, 15000] as const;
  const divChoices = [20000, 30000, 40000] as const;

  const rn = pick(rnChoices, seed);
  const reeval = pick(reevalChoices, Math.floor(seed / 2));
  const fxLoss = pick(fxLossChoices, Math.floor(seed / 3));
  const div = pick(divChoices, Math.floor(seed / 5));

  const oci = reeval - fxLoss;
  const compIncome = rn + oci;
  const deltaCP = compIncome - div;

  return {
    id: `DYN-T3-IFRS-${suffix}`,
    theme: 'T3',
    chapterId: 'ch10',
    difficulty: 3,
    formatTag: 'Règle & Norme',
    source: 'Générateur paramétrique Sorbonne (inspiré Banque QCM IFRS [cp-T4-030])',
    isObservedProfessorTrap: true,
    stem: `Un groupe établissant ses comptes consolidés en normes IFRS présente en N : résultat net ${fmtEuro(rn)} ; écart de réévaluation positif sur immobilisations imputé directement en capitaux propres ${fmtEuro(reeval)} ; écarts de conversion défavorables imputés en capitaux propres ${fmtEuro(fxLoss)} ; dividendes versés aux actionnaires ${fmtEuro(div)} (aucune augmentation de capital, impôts ignorés). Sélectionnez la ou les affirmation(s) exacte(s).`,
    options: [
      {
        letter: 'a',
        text: `Les autres éléments du résultat global (OCI) s'élèvent à ${fmtEuro(oci)}.`,
        isCorrect: true,
        explanation: `Exact : OCI = +${fmtEuro(reeval)} (réévaluation) − ${fmtEuro(fxLoss)} (écart de conversion défavorable) = ${fmtEuro(oci)}.`,
      },
      {
        letter: 'b',
        text: `Le résultat global (Comprehensive Income) du groupe s'élève à ${fmtEuro(compIncome)}.`,
        isCorrect: true,
        explanation: `Exact : Résultat global = Résultat net (${fmtEuro(rn)}) + Autres éléments du résultat global (${fmtEuro(oci)}) = ${fmtEuro(compIncome)}.`,
      },
      {
        letter: 'c',
        text: `Le résultat global est de ${fmtEuro(deltaCP)} après déduction des dividendes versés.`,
        isCorrect: false,
        explanation: `Faux : les dividendes sont une transaction avec les actionnaires, jamais une composante de la performance (résultat global).`,
      },
      {
        letter: 'd',
        text: `Les capitaux propres du groupe augmentent globalement de ${fmtEuro(deltaCP)} sur l'exercice.`,
        isCorrect: true,
        explanation: `Exact : Variation des capitaux propres = Résultat global (${fmtEuro(compIncome)}) − Dividendes versés (${fmtEuro(div)}) = ${fmtEuro(deltaCP)}.`,
      },
      {
        letter: 'e',
        text: `En conception « dirty surplus », le résultat net IFRS doit être modifié et porté à ${fmtEuro(compIncome)}.`,
        isCorrect: false,
        explanation: `Faux : les OCI transitent directement par les capitaux propres sans modifier le Résultat net (${fmtEuro(rn)}).`,
      },
    ],
    ruleSummary:
      "En normes IFRS : Résultat global = Résultat net + OCI (dirty surplus). Les relations avec les actionnaires (apports de capital, dividendes) modifient les capitaux propres mais n'entrent jamais dans le résultat global.",
    trapWordOrDetail: `Ne jamais soustraire les dividendes (${fmtEuro(div)}) du Résultat global (${fmtEuro(compIncome)}).`,
    howToSpotNextTime:
      'Séparez strictement la création de richesse (Résultat net + OCI = Résultat global) du partage avec les propriétaires (Dividendes / Capital).',
    defaultErrorCategory: 'Confusion entre deux notions',
  };
};

// ============================================================================
// REGISTRE DES 10 GÉNÉRATEURS & API PUBLIQUE
// ============================================================================

const GENERATORS_BY_THEME: Record<ExamTheme, readonly GeneratorFn[]> = {
  T1: [genT1MixedPayment, genT1Factoring, genT1Loan],
  T2: [genT2LinearAmort, genT2DecliningAmort, genT2DoubtfulClient, genT2Disposal2025],
  T3: [genT3SigRex, genT3Caf, genT3LiquidityAndIfrs],
};

const ALL_GENERATORS: readonly GeneratorFn[] = [
  ...GENERATORS_BY_THEME.T1,
  ...GENERATORS_BY_THEME.T2,
  ...GENERATORS_BY_THEME.T3,
];

let internalCounter = 1;

export function generateDynamicQcm(theme?: ExamTheme, seedIndex?: number): QcmQuestion {
  const pool = theme ? GENERATORS_BY_THEME[theme] : ALL_GENERATORS;
  const resolvedSeed =
    typeof seedIndex === 'number'
      ? Math.abs(Math.trunc(seedIndex))
      : Math.floor(Math.random() * 10000) + internalCounter++;

  const genFn = pool[resolvedSeed % pool.length];
  const paramSeed = Math.floor(resolvedSeed / pool.length) + resolvedSeed * 7;
  const uniqueSuffix =
    typeof seedIndex === 'number'
      ? `S${seedIndex}`
      : `${Date.now().toString(36)}-${(internalCounter++).toString(36)}`;

  return genFn(paramSeed, uniqueSuffix);
}

export function generateDynamicQcmBatch(count: number, theme?: ExamTheme): QcmQuestion[] {
  const safeCount = Math.max(0, Math.min(200, Math.trunc(count)));
  const baseOffset = Math.floor(Math.random() * 1000);
  const results: QcmQuestion[] = [];

  for (let i = 0; i < safeCount; i++) {
    const q = generateDynamicQcm(theme, baseOffset + i);
    results.push({
      ...q,
      id: `${q.id}-B${i + 1}`,
    });
  }

  return results;
}
