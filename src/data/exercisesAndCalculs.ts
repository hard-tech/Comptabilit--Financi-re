import { ExamTheme, JournalRow } from '@/types/accounting';

export interface JournalAccountOption {
  code: string;
  label: string;
  classe: number;
}

export const JOURNAL_SELECT_ACCOUNTS: JournalAccountOption[] = [
  { code: '101', label: 'Capital social', classe: 1 },
  { code: '151', label: 'Provisions pour risques (litiges / garanties)', classe: 1 },
  { code: '164', label: 'Emprunts auprès des établissements de crédit', classe: 1 },
  { code: '201', label: "Frais d'établissement", classe: 2 },
  { code: '205', label: 'Concessions, brevets, licences, logiciels', classe: 2 },
  { code: '207', label: 'Fonds commercial', classe: 2 },
  { code: '213', label: 'Constructions', classe: 2 },
  { code: '215', label: 'Installations techniques, matériel et outillage industriels', classe: 2 },
  { code: '2182', label: 'Matériel de transport', classe: 2 },
  { code: '2183', label: 'Matériel de bureau et matériel informatique', classe: 2 },
  { code: '2184', label: 'Mobilier', classe: 2 },
  { code: '261', label: 'Titres de participation', classe: 2 },
  { code: '272', label: 'Titres immobilisés (droit de créance — obligations)', classe: 2 },
  { code: '273', label: "Titres immobilisés de l'activité de portefeuille (TIAP)", classe: 2 },
  { code: '28', label: 'Amortissements des immobilisations', classe: 2 },
  { code: '29', label: 'Dépréciations des immobilisations', classe: 2 },
  { code: '31', label: 'Stocks de matières premières', classe: 3 },
  { code: '35', label: 'Stocks de produits finis', classe: 3 },
  { code: '37', label: 'Stocks de marchandises', classe: 3 },
  { code: '39', label: 'Dépréciations des stocks', classe: 3 },
  { code: '401', label: "Fournisseurs d'exploitation", classe: 4 },
  { code: '404', label: "Fournisseurs d'immobilisations", classe: 4 },
  { code: '4081', label: 'Fournisseurs — Factures non parvenues (FNP)', classe: 4 },
  { code: '411', label: 'Clients', classe: 4 },
  { code: '416', label: 'Clients douteux ou litigieux', classe: 4 },
  { code: '4181', label: 'Clients — Factures à établir (FAE)', classe: 4 },
  { code: '431', label: 'Sécurité sociale et organismes sociaux', classe: 4 },
  { code: '44551', label: 'TVA à décaisser', classe: 4 },
  { code: '44562', label: 'TVA déductible sur immobilisations', classe: 4 },
  { code: '44566', label: 'TVA déductible sur autres biens et services', classe: 4 },
  { code: '44571', label: 'TVA collectée', classe: 4 },
  { code: '44586', label: 'TVA sur factures non parvenues', classe: 4 },
  { code: '44587', label: 'TVA sur factures à établir', classe: 4 },
  { code: '486', label: "Charges constatées d'avance (CCA)", classe: 4 },
  { code: '487', label: "Produits constatés d'avance (PCA)", classe: 4 },
  { code: '491', label: 'Dépréciations des comptes de clients', classe: 4 },
  { code: '503', label: 'Valeurs mobilières de placement (VMP — Actions)', classe: 5 },
  { code: '512', label: 'Banques', classe: 5 },
  { code: '53', label: 'Caisse', classe: 5 },
  { code: '590', label: 'Dépréciations des VMP', classe: 5 },
  { code: '601', label: 'Achats stockés — Matières premières', classe: 6 },
  { code: '6031', label: 'Variation des stocks de matières premières', classe: 6 },
  { code: '6037', label: 'Variation des stocks de marchandises', classe: 6 },
  { code: '606', label: 'Achats non stockés de matières et fournitures (eau, électricité...)', classe: 6 },
  { code: '607', label: 'Achats de marchandises', classe: 6 },
  { code: '609', label: 'Rabais, remises et ristournes obtenus sur achats', classe: 6 },
  { code: '612', label: 'Redevances de crédit-bail', classe: 6 },
  { code: '613', label: 'Locations', classe: 6 },
  { code: '616', label: "Primes d'assurances", classe: 6 },
  { code: '6225', label: "Rémunérations d'affacturage", classe: 6 },
  { code: '627', label: 'Services bancaires et assimilés', classe: 6 },
  { code: '635', label: 'Autres impôts, taxes et versements assimilés (CET/CFE)', classe: 6 },
  { code: '641', label: 'Rémunérations du personnel (salaires bruts)', classe: 6 },
  { code: '645', label: 'Charges de sécurité sociale et de prévoyance', classe: 6 },
  { code: '654', label: 'Pertes sur créances irrécouvrables', classe: 6 },
  { code: '657', label: "Valeurs comptables des immobilisations incorporelles et corporelles cédées (PCG 2025)", classe: 6 },
  { code: '661', label: "Charges d'intérêts", classe: 6 },
  { code: '667', label: "Charges nettes sur cessions de VMP / éléments financiers", classe: 6 },
  { code: '681', label: "Dotations aux amortissements, dépréciations et provisions — Exploitation", classe: 6 },
  { code: '686', label: 'Dotations aux amortissements, dépréciations et provisions — Charges financières', classe: 6 },
  { code: '695', label: 'Impôts sur les bénéfices (IS)', classe: 6 },
  { code: '701', label: 'Ventes de produits finis', classe: 7 },
  { code: '706', label: 'Prestations de services', classe: 7 },
  { code: '707', label: 'Ventes de marchandises', classe: 7 },
  { code: '708', label: 'Produits des activités annexes (locations reçues...)', classe: 7 },
  { code: '709', label: 'Rabais, remises et ristournes accordés par l’entreprise', classe: 7 },
  { code: '713', label: 'Variation des stocks (en-cours de production, produits finis)', classe: 7 },
  { code: '757', label: "Produits des cessions d'immobilisations incorporelles et corporelles (PCG 2025)", classe: 7 },
  { code: '767', label: 'Produits nets sur cessions de VMP / éléments financiers', classe: 7 },
  { code: '781', label: "Reprises sur amortissements, dépréciations et provisions — Exploitation", classe: 7 },
  { code: '786', label: 'Reprises sur dépréciations et provisions — Produits financiers', classe: 7 },
];

export interface ExpectedJournalLine {
  code: string;
  side: 'D' | 'C';
  amount: number;
  label: string;
}

export interface ParametricJournalExercise {
  id: string;
  level: 3 | 4 | 5;
  theme: ExamTheme;
  chapterId: string;
  title: string;
  variants: number[];
  build: (baseAmount: number) => {
    prompt: string;
    date: string;
    hint: string;
    rule: string;
    commonTrap: string;
    reasoningSteps: string[];
    expectedLines: ExpectedJournalLine[];
  };
}

export const PARAMETRIC_JOURNAL_EXERCISES: ParametricJournalExercise[] = [
  {
    id: 'j_t1_achat_mixte',
    level: 3,
    theme: 'T1',
    chapterId: 'ch4',
    title: 'Achat de marchandises à règlement mixte (TTC → HT)',
    variants: [12000, 24000, 60000, 120000],
    build: (ttc) => {
      const ht = Math.round(ttc / 1.2);
      const tva = ttc - ht;
      const comptant = Math.round(ttc * 0.3);
      const credit = ttc - comptant;
      return {
        prompt: `Le 12 octobre N, la société Alpha achète des marchandises pour ${ttc.toLocaleString('fr-FR')} € TTC (TVA 20 %). Elle règle 30 % immédiatement par virement bancaire et le solde à 30 jours auprès du fournisseur.`,
        date: '12/10/N',
        hint: 'Commencez par convertir le montant TTC en HT (÷ 1,2 ou TVA = TTC ÷ 6). La charge va en 607 pour le HT, tandis que la répartition 30 % / 70 % se calcule sur le TTC !',
        rule: "Les achats s'enregistrent toujours HT en classe 6 (607), la TVA déductible en 44566, et les flux financiers / dettes tiers (512, 401) pour les montants TTC.",
        commonTrap: "Piège classique du partiel 2025 (Q1) : calculer les 70 % de dette fournisseur sur le montant HT au lieu du montant TTC, ou confondre TVA déductible et TVA collectée.",
        reasoningSteps: [
          `Conversion TTC → HT : TVA = ${ttc.toLocaleString('fr-FR')} ÷ 6 = ${tva.toLocaleString('fr-FR')} € ; HT = ${ht.toLocaleString('fr-FR')} €.`,
          `Part réglée au comptant (30 % du TTC) = ${comptant.toLocaleString('fr-FR')} € au crédit de 512 Banques.`,
          `Solde à crédit (70 % du TTC) = ${credit.toLocaleString('fr-FR')} € au crédit de 401 Fournisseurs.`,
          `Vérification de la partie double : Débit (${ht.toLocaleString('fr-FR')} + ${tva.toLocaleString('fr-FR')}) = Crédit (${comptant.toLocaleString('fr-FR')} + ${credit.toLocaleString('fr-FR')}) = ${ttc.toLocaleString('fr-FR')} €.`,
        ],
        expectedLines: [
          { code: '607', side: 'D', amount: ht, label: 'Achats de marchandises' },
          { code: '44566', side: 'D', amount: tva, label: 'TVA déductible sur autres biens et services' },
          { code: '512', side: 'C', amount: comptant, label: 'Banques' },
          { code: '401', side: 'C', amount: credit, label: "Fournisseurs d'exploitation" },
        ],
      };
    },
  },
  {
    id: 'j_t1_avoir_rrr',
    level: 3,
    theme: 'T1',
    chapterId: 'ch4',
    title: 'Facture d’avoir — Rabais accordé hors facture à un client',
    variants: [1000, 2000, 5000, 10000],
    build: (rabaisHt) => {
      const tva = Math.round(rabaisHt * 0.2);
      const ttc = rabaisHt + tva;
      return {
        prompt: `Le 18 mars N, la société Alpha émet une facture d'avoir accordant un rabais de ${rabaisHt.toLocaleString('fr-FR')} € HT (TVA 20 %) à son client Bêta en raison d'un défaut mineur constaté sur une livraison déjà facturée le mois précédent.`,
        date: '18/03/N',
        hint: "Un RRR accordé HORS facture initiale ne vient jamais débiter 707/701 : on utilise le compte à sens inversé 709 (chiffre 9 en 3e position = débit) et on réduit la TVA collectée (44571 au débit).",
        rule: "Chez le vendeur, un RRR sur facture d'avoir s'enregistre au débit de 709 (HT) et au débit de 44571 (TVA collectée annulée) par le crédit de 411 Clients (TTC).",
        commonTrap: "Sur facture initiale, on enregistre directement le net commercial sans 709. Hors facture (avoir), le 709 est OBLIGATOIRE et se DÉBITE bien qu'il appartienne à la classe 7 !",
        reasoningSteps: [
          `Montant du rabais HT = ${rabaisHt.toLocaleString('fr-FR')} € → Débit du compte soustractif 709.`,
          `Régularisation de la TVA collectée (20 %) = ${tva.toLocaleString('fr-FR')} € → Débit de 44571.`,
          `Réduction de la créance sur Bêta = ${ttc.toLocaleString('fr-FR')} € TTC → Crédit de 411 Clients.`,
        ],
        expectedLines: [
          { code: '709', side: 'D', amount: rabaisHt, label: 'RRR accordés par l’entreprise' },
          { code: '44571', side: 'D', amount: tva, label: 'TVA collectée' },
          { code: '411', side: 'C', amount: ttc, label: 'Clients' },
        ],
      };
    },
  },
  {
    id: 'j_t1_affacturage',
    level: 4,
    theme: 'T1',
    chapterId: 'ch5',
    title: 'Cession de créances clients à une société d’affacturage (Factoring)',
    variants: [60000, 100000, 120000, 200000],
    build: (creanceTtc) => {
      const commHt = Math.round(creanceTtc * 0.01);
      const tvaComm = Math.round(commHt * 0.2);
      const interets = Math.round(creanceTtc * 0.015);
      const netBanque = creanceTtc - commHt - tvaComm - interets;
      return {
        prompt: `Le 25 novembre N, la société Alpha cède à son factor un lot de factures clients de ${creanceTtc.toLocaleString('fr-FR')} € TTC. Le factor retient une commission de service d'affacturage de 1 % HT (${commHt.toLocaleString('fr-FR')} € HT, soumise à TVA 20 %) ainsi qu'une commission de financement (intérêts) de 1,5 % (${interets.toLocaleString('fr-FR')} €), et vire immédiatement le solde net sur le compte bancaire d'Alpha.`,
        date: '25/11/N',
        hint: "Distinguez bien la prestation de service du factor (6225 + TVA déductible 44566) de la rémunération financière de l'avance de trésorerie (661, EXONÉRÉE de TVA) !",
        rule: "En affacturage : Crédit 411 Clients (TTC cédé) par le débit de 6225 (commission service HT), 44566 (TVA 20 % uniquement sur 6225), 661 (intérêts sans TVA) et 512 Banques (net encaissé).",
        commonTrap: "Appliquer par erreur 20 % de TVA sur les intérêts financiers (661) ! Les intérêts bancaires et commissions de financement ne supportent jamais de TVA.",
        reasoningSteps: [
          `Sortie des créances cédées : Crédit 411 Clients = ${creanceTtc.toLocaleString('fr-FR')} €.`,
          `Commission de gestion/service : Débit 6225 = ${commHt.toLocaleString('fr-FR')} € HT + Débit 44566 TVA = ${tvaComm.toLocaleString('fr-FR')} €.`,
          `Intérêts de financement (sans TVA) : Débit 661 = ${interets.toLocaleString('fr-FR')} €.`,
          `Virement net reçu : Débit 512 Banques = ${creanceTtc.toLocaleString('fr-FR')} − ${commHt.toLocaleString('fr-FR')} − ${tvaComm.toLocaleString('fr-FR')} − ${interets.toLocaleString('fr-FR')} = ${netBanque.toLocaleString('fr-FR')} €.`,
        ],
        expectedLines: [
          { code: '512', side: 'D', amount: netBanque, label: 'Banques' },
          { code: '6225', side: 'D', amount: commHt, label: "Rémunérations d'affacturage" },
          { code: '44566', side: 'D', amount: tvaComm, label: 'TVA déductible sur autres biens et services' },
          { code: '661', side: 'D', amount: interets, label: "Charges d'intérêts" },
          { code: '411', side: 'C', amount: creanceTtc, label: 'Clients' },
        ],
      };
    },
  },
  {
    id: 'j_t1_immo_mixte',
    level: 3,
    theme: 'T1',
    chapterId: 'ch4',
    title: 'Acquisition d’un véhicule utilitaire (Immobilisation moitié comptant / moitié crédit)',
    variants: [20000, 30000, 50000, 80000],
    build: (ht) => {
      const tva = Math.round(ht * 0.2);
      const ttc = ht + tva;
      const half = ttc / 2;
      return {
        prompt: `Le 20 janvier N, Alpha acquiert un véhicule utilitaire de livraison pour ${ht.toLocaleString('fr-FR')} € HT (TVA déductible 20 %). La moitié est réglée immédiatement par virement bancaire et l'autre moitié à 60 jours auprès du concessionnaire.`,
        date: '20/01/N',
        hint: "Un véhicule utilisé durablement est une immobilisation corporelle (2182), la TVA associée est la TVA sur immobilisations (44562) et le fournisseur d'immobilisations est le compte 404 (et non 401).",
        rule: "Acquisition d'immobilisation : Débit classe 2 (coût d'achat HT) + Débit 44562 (TVA sur immos) / Crédit 512 (acompte ou comptant TTC) et Crédit 404 Fournisseurs d'immobilisations (solde TTC).",
        commonTrap: "Utiliser un compte de charges 607 au lieu de 2182, ou calculer la moitié due au fournisseur sur le montant HT au lieu du TTC.",
        reasoningSteps: [
          `Coût d'entrée à l'actif : Débit 2182 Matériel de transport = ${ht.toLocaleString('fr-FR')} € HT.`,
          `TVA déductible sur immobilisations : Débit 44562 = ${tva.toLocaleString('fr-FR')} €.`,
          `Total TTC = ${ttc.toLocaleString('fr-FR')} €, soit ${half.toLocaleString('fr-FR')} € au crédit de 512 Banques et ${half.toLocaleString('fr-FR')} € au crédit de 404 Fournisseurs d'immobilisations.`,
        ],
        expectedLines: [
          { code: '2182', side: 'D', amount: ht, label: 'Matériel de transport' },
          { code: '44562', side: 'D', amount: tva, label: 'TVA déductible sur immobilisations' },
          { code: '512', side: 'C', amount: half, label: 'Banques' },
          { code: '404', side: 'C', amount: half, label: "Fournisseurs d'immobilisations" },
        ],
      };
    },
  },
  {
    id: 'j_t2_fae',
    level: 4,
    theme: 'T2',
    chapterId: 'ch10',
    title: 'Régularisation d’inventaire : Marchandises livrées fin décembre sans facture (FAE)',
    variants: [36000, 72000, 120000, 180000],
    build: (ttc) => {
      const ht = Math.round(ttc / 1.2);
      const tva = ttc - ht;
      return {
        prompt: `Le 29 décembre N, la société Alpha a livré pour ${ttc.toLocaleString('fr-FR')} € TTC (TVA 20 %) de marchandises à son client Bêta. Au 31 décembre N, la facture n'a toujours pas été émise (elle ne le sera que le 5 janvier N+1). Passez l'écriture d'inventaire au 31/12/N.`,
        date: '31/12/N',
        hint: "La livraison a eu lieu en N : le produit appartient à l'exercice N (spécialisation des exercices). Contrairement aux CCA/PCA, les FAE et FNP comportent TOUJOURS la TVA en attente (44587) !",
        rule: "Produit à recevoir (Facture à établir) : Débit 4181 Clients — Factures à établir (TTC) / Crédit 707 Ventes de marchandises (HT) + Crédit 44587 TVA sur factures à établir.",
        commonTrap: "Piège Annale Inventaire 2026 Q1 : créditer un prétendu compte de classe 4 'Produits à recevoir' au lieu du compte 707 Ventes, ou oublier la TVA à régulariser.",
        reasoningSteps: [
          `Extraction du HT : ${ttc.toLocaleString('fr-FR')} ÷ 1,2 = ${ht.toLocaleString('fr-FR')} € HT ; TVA = ${tva.toLocaleString('fr-FR')} €.`,
          `Constatation du produit acquis en N : Crédit 707 Ventes de marchandises = ${ht.toLocaleString('fr-FR')} €.`,
          `TVA à régulariser : Crédit 44587 TVA sur factures à établir = ${tva.toLocaleString('fr-FR')} €.`,
          `Créance potentielle sur le client : Débit 4181 Clients — Factures à établir = ${ttc.toLocaleString('fr-FR')} €.`,
        ],
        expectedLines: [
          { code: '4181', side: 'D', amount: ttc, label: 'Clients — Factures à établir' },
          { code: '707', side: 'C', amount: ht, label: 'Ventes de marchandises' },
          { code: '44587', side: 'C', amount: tva, label: 'TVA sur factures à établir' },
        ],
      };
    },
  },
  {
    id: 'j_t2_cca',
    level: 3,
    theme: 'T2',
    chapterId: 'ch10',
    title: 'Régularisation d’inventaire : Prime d’assurance à cheval sur N et N+1 (CCA)',
    variants: [18000, 30000, 60000, 90000],
    build: (primeTotale) => {
      const cca = Math.round((primeTotale * 4) / 6);
      return {
        prompt: `Le 1er novembre N, Alpha a payé et comptabilisé en charges sa prime semestrielle d'assurance de ${primeTotale.toLocaleString('fr-FR')} € couvrant la période du 1er novembre N au 30 avril N+1 (6 mois). Passez l'écriture de régularisation au 31 décembre N.`,
        date: '31/12/N',
        hint: "En N, seuls novembre et décembre (2 mois sur 6) ont été consommés. Il faut neutraliser la quote-part appartenant à N+1 (janvier à avril = 4 mois sur 6), SANS aucune TVA !",
        rule: "Charge constatée d'avance (CCA) : Débit 486 CCA / Crédit compte de charge 6xx pour la fraction HT concernant l'exercice N+1 (jamais de TVA dans une écriture 486/487).",
        commonTrap: "Piège Annale Inventaire 2026 Q3 : régulariser les 2 mois de N au lieu des 4 mois de N+1 ! On retire toujours de N ce qui appartient à N+1.",
        reasoningSteps: [
          `Période totale = 6 mois (01/11/N au 30/04/N+1), soit ${(primeTotale / 6).toLocaleString('fr-FR')} € / mois.`,
          `Mois rattachés à N+1 : janvier, février, mars, avril = 4 mois.`,
          `Montant à neutraliser en CCA = ${primeTotale.toLocaleString('fr-FR')} × 4/6 = ${cca.toLocaleString('fr-FR')} €.`,
          `Débit 486 (actif de régularisation) / Crédit 616 Primes d'assurances (diminution des charges de N).`,
        ],
        expectedLines: [
          { code: '486', side: 'D', amount: cca, label: "Charges constatées d'avance" },
          { code: '616', side: 'C', amount: cca, label: "Primes d'assurances" },
        ],
      };
    },
  },
  {
    id: 'j_t2_client_irrecouvrable',
    level: 4,
    theme: 'T2',
    chapterId: 'ch7',
    title: 'Client douteux devenu définitivement insolvable (Perte 654 + TVA récupérée)',
    variants: [36000, 60000, 120000, 180000],
    build: (ttc) => {
      const ht = Math.round(ttc / 1.2);
      const tva = ttc - ht;
      return {
        prompt: `Au 31 décembre N, le client Bêta (déjà reclassé en 416 Clients douteux pour ${ttc.toLocaleString('fr-FR')} € TTC, TVA 20 %) est placé en liquidation judiciaire clôturée pour insuffisance d'actif : la créance est définitivement irrécouvrable. Enregistrez l'écriture constatant la perte définitive et la sortie de la créance (hors écriture séparée de reprise de dépréciation).`,
        date: '31/12/N',
        hint: "L'entreprise ne perd que le montant HT (en 654) car l'État lui permet de récupérer la TVA collectée initialement reversée (débit de 44571). On solde la créance douteuse 416 au crédit pour le TTC.",
        rule: "Insolvabilité définitive : Débit 654 Pertes sur créances irrécouvrables (HT) + Débit 44571 TVA collectée (TVA récupérée) / Crédit 416 Clients douteux (TTC) — suivie de la reprise intégrale 491 à 781 de toute dépréciation antérieure.",
        commonTrap: "Piège Annale Inventaire 2026 Q30 : imputer en 654 seulement la fraction non dépréciée au lieu de la TOTALITÉ du montant HT perdu ! La perte 654 est toujours égale à 100 % du HT impayé (et la dépréciation antérieure est intégralement reprise en 781).",
        reasoningSteps: [
          `Décomposition de la créance TTC (${ttc.toLocaleString('fr-FR')} €) : HT = ${ht.toLocaleString('fr-FR')} € ; TVA = ${tva.toLocaleString('fr-FR')} €.`,
          `Perte d'exploitation réelle = ${ht.toLocaleString('fr-FR')} € au débit de 654.`,
          `Récupération auprès du Trésor de la TVA collectée non encaissée = ${tva.toLocaleString('fr-FR')} € au débit de 44571.`,
          `Extinction de la créance douteuse = ${ttc.toLocaleString('fr-FR')} € au crédit de 416.`,
        ],
        expectedLines: [
          { code: '654', side: 'D', amount: ht, label: 'Pertes sur créances irrécouvrables' },
          { code: '44571', side: 'D', amount: tva, label: 'TVA collectée' },
          { code: '416', side: 'C', amount: ttc, label: 'Clients douteux ou litigieux' },
        ],
      };
    },
  },
  {
    id: 'j_t2_cession_pcg2025',
    level: 5,
    theme: 'T2',
    chapterId: 'ch10',
    title: 'Cession complète d’une immobilisation corporelle (Réforme PCG 2025 : 657 & 757)',
    variants: [100000, 150000, 200000, 300000],
    build: (vbHt) => {
      // Acquis 01/07/N-3, linéaire 5 ans (20%/an), cédé 31/03/N => 2,75 ans = 55% amorti
      const cumulAmort = Math.round(vbHt * 0.55);
      const vnc = vbHt - cumulAmort;
      const prixCessionHt = Math.round(vbHt * 0.5);
      const tvaCession = Math.round(prixCessionHt * 0.2);
      const prixCessionTtc = prixCessionHt + tvaCession;
      return {
        prompt: `Une machine industrielle (compte 215) acquise et mise en service le 1er juillet N-3 pour ${vbHt.toLocaleString('fr-FR')} € HT (amortie linéairement sur 5 ans) est cédée le 31 mars N au comptant par virement bancaire pour ${prixCessionHt.toLocaleString('fr-FR')} € HT (TVA 20 %). La dotation complémentaire des 3 mois de N ayant déjà été passée, le cumul total des amortissements (compte 28) s'élève à ${cumulAmort.toLocaleString('fr-FR')} €. Enregistrez ensemble les deux écritures de cession (sortie du patrimoine + encaissement du prix) selon le PCG 2025.`,
        date: '31/03/N',
        hint: "Réforme PCG 2025 obligatoire à Paris 1 : utilisez 657 (VCEAC en exploitation) pour la VNC et 757 (PCEA en exploitation) pour le prix de cession HT ! N'utilisez jamais les anciens comptes 675/775.",
        rule: "Cession d'immobilisation corporelle (PCG 2025) en 2 écritures : (1) Sortie : Débit 28 (cumul amortissements) + Débit 657 VCEAC (VNC = VB − Cumul) / Crédit 215 (Valeur brute HT). (2) Vente : Débit 512 (Prix TTC) / Crédit 757 PCEA (Prix HT) + Crédit 44571 (TVA collectée 20 %).",
        commonTrap: "Enregistrer directement la plus ou moins-value nette comme pour des VMP, créditer 215 pour la VNC au lieu de la valeur brute, ou classer 657/757 en exceptionnel au lieu du résultat d'exploitation !",
        reasoningSteps: [
          `Vérification du cumul d'amortissement : 6 mois (N-3) + 12 mois (N-2) + 12 mois (N-1) + 3 mois (N) = 33 mois = 2,75 ans sur 5 ans (55 %) → Cumul 28 = ${cumulAmort.toLocaleString('fr-FR')} €.`,
          `Calcul de la VNC : ${vbHt.toLocaleString('fr-FR')} − ${cumulAmort.toLocaleString('fr-FR')} = ${vnc.toLocaleString('fr-FR')} € → Débit 657 VCEAC.`,
          `Sortie de l'actif pour sa valeur brute d'origine : Crédit 215 = ${vbHt.toLocaleString('fr-FR')} €.`,
          `Encaissement du prix de cession : Prix HT = ${prixCessionHt.toLocaleString('fr-FR')} € (Crédit 757) + TVA collectée 20 % = ${tvaCession.toLocaleString('fr-FR')} € (Crédit 44571) = ${prixCessionTtc.toLocaleString('fr-FR')} € TTC (Débit 512).`,
        ],
        expectedLines: [
          { code: '28', side: 'D', amount: cumulAmort, label: 'Amortissements des immobilisations' },
          { code: '657', side: 'D', amount: vnc, label: 'VCEAC (Exploitation — PCG 2025)' },
          { code: '215', side: 'C', amount: vbHt, label: 'Installations techniques, matériel et outillage' },
          { code: '512', side: 'D', amount: prixCessionTtc, label: 'Banques' },
          { code: '757', side: 'C', amount: prixCessionHt, label: 'PCEA (Exploitation — PCG 2025)' },
          { code: '44571', side: 'C', amount: tvaCession, label: 'TVA collectée' },
        ],
      };
    },
  },
  {
    id: 'j_t2_cession_vmp',
    level: 4,
    theme: 'T2',
    chapterId: 'ch10',
    title: 'Cession de Valeurs Mobilières de Placement (VMP — 1 seule écriture nette)',
    variants: [25000, 53000, 80000, 120000],
    build: (achat) => {
      const gain = 2000;
      const prixVente = achat + gain;
      return {
        prompt: `La société Alpha avait acquis en avril N des actions classées en VMP (compte 503) pour ${achat.toLocaleString('fr-FR')} €. Le 27 septembre N, elle les revend en bourse au prix net de ${prixVente.toLocaleString('fr-FR')} € encaissé en banque. Enregistrez la cession.`,
        date: '27/09/N',
        hint: "Contrairement aux immobilisations, la cession de VMP s'enregistre en UNE SEULE écriture faisant apparaître directement le gain net financier (767) ou la perte nette (667), et SANS TVA !",
        rule: "Cession de VMP avec plus-value : Débit 512 Banques (prix de vente) / Crédit 503 VMP (coût d'acquisition) + Crédit 767 Produits nets sur cessions de VMP (plus-value nette).",
        commonTrap: "Piège Annale Inventaire 2026 Q12 : passer par les comptes 657/757 réservés aux immobilisations ! Pour les VMP (classe 5), on solde directement 503 et on constate uniquement le résultat net en 767 (gain) ou 667 (perte).",
        reasoningSteps: [
          `Encaissement en banque : Débit 512 = ${prixVente.toLocaleString('fr-FR')} €.`,
          `Sortie des VMP à leur coût historique d'entrée : Crédit 503 = ${achat.toLocaleString('fr-FR')} €.`,
          `Plus-value financière nette réalisée : ${prixVente.toLocaleString('fr-FR')} − ${achat.toLocaleString('fr-FR')} = +${gain.toLocaleString('fr-FR')} € au crédit de 767.`,
        ],
        expectedLines: [
          { code: '512', side: 'D', amount: prixVente, label: 'Banques' },
          { code: '503', side: 'C', amount: achat, label: 'Valeurs mobilières de placement' },
          { code: '767', side: 'C', amount: gain, label: 'Produits nets sur cessions de VMP' },
        ],
      };
    },
  },
];

export interface QuickDrillExercise {
  id: string;
  level: 1 | 2;
  theme: ExamTheme;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  rule: string;
}

export const LEVEL_1_2_DRILLS: QuickDrillExercise[] = [
  {
    id: 'd1_1',
    level: 1,
    theme: 'T1',
    question: "Dans quelle classe du PCG s'enregistre le remboursement du capital d'un emprunt bancaire ?",
    options: ['Classe 6 — Charges financières', 'Classe 1 — Comptes de capitaux (164)', 'Classe 5 — Comptes financiers', 'Classe 4 — Comptes de tiers'],
    correctIndex: 1,
    explanation: "Rembourser le capital d'un emprunt (amortissement financier) éteint une dette de classe 1 (débit 164) : c'est un emploi réversible, JAMAIS une charge ! Seuls les intérêts payés vont en classe 6 (661).",
    rule: "Emprunt : capital en 164 (Bilan Passif), intérêts en 661 (Charges financières).",
  },
  {
    id: 'd1_2',
    level: 1,
    theme: 'T1',
    question: 'Quelle est la classe comptable de la TVA (collectée comme déductible) ?',
    options: ['Classe 6 ou 7 selon achat/vente', 'Classe 5 — Comptes financiers', 'Classe 4 — Comptes de tiers (État)', 'Classe 3 — Comptes de régularisation'],
    correctIndex: 2,
    explanation: "La TVA est neutre sur le résultat : ce n'est qu'une créance (TVA déductible 4456) ou une dette (TVA collectée 4457) envers l'État (tiers de classe 4).",
    rule: 'TVA = toujours Classe 4 (jamais Classe 6 ni Classe 7).',
  },
  {
    id: 'd1_3',
    level: 1,
    theme: 'T1',
    question: "Où s'enregistre la Cotisation Foncière des Entreprises (CFE / fiscalité locale) ?",
    options: [
      "Classe 6 — Charges d'exploitation (635 Impôts et taxes)",
      'Classe 6 — Charges financières (66)',
      'Classe 6 — Impôt sur les bénéfices en bas du compte de résultat (695)',
      'Classe 4 — Sans impact sur le résultat comme la TVA',
    ],
    correctIndex: 0,
    explanation: "Piège réel du CC1 2026 (Q30) ! La fiscalité locale (CET = CFE + CVAE) est une charge d'exploitation (compte 635, soustraite pour calculer l'EBE), contrairement à l'IS qui est en 695 tout en bas du compte de résultat.",
    rule: "Fiscalité locale (CFE/CVAE) = 635 Exploitation ; Impôt sur les bénéfices (IS) = 695 hors exploitation.",
  },
  {
    id: 'd1_4',
    level: 1,
    theme: 'T2',
    question: "Selon la réforme du PCG 2025, dans quelle rubrique du compte de résultat figurent désormais les cessions d'immobilisations corporelles (657 / 757) ?",
    options: [
      'Dans le Résultat exceptionnel (comme avant 2025)',
      "Dans le Résultat d'exploitation",
      'Dans le Résultat financier',
      'Directement dans les capitaux propres sans passer par le résultat',
    ],
    correctIndex: 1,
    explanation: "Réforme phare de l'ANC 2022-06 (PCG 2025) testée aux QCM 2026 : les comptes 675 et 775 sont supprimés pour les immos incorporelles/corporelles et remplacés par 657 (VCEAC) et 757 (PCEA) dans le RÉSULTAT D'EXPLOITATION !",
    rule: 'Cessions immos incorp./corp. = 657 / 757 en Résultat d’exploitation.',
  },
  {
    id: 'd1_5',
    level: 1,
    theme: 'T2',
    question: "Dans quelle classe s'enregistre la variation des stocks de PRODUITS FINIS fabriqués par l'entreprise ?",
    options: [
      'Classe 6 — Variation des stocks (603)',
      'Classe 7 — Production stockée (713)',
      'Classe 3 — Stocks uniquement, sans compte de gestion',
      'Classe 4 — Régularisation des stocks',
    ],
    correctIndex: 1,
    explanation: "Mémo du Pr Lefrancq : « Dès qu'il y a le mot produit (produits finis, en-cours de production), c'est en Classe 7 — 713 Production stockée ». La classe 6 (603) est réservée aux stocks achetés (matières premières et marchandises).",
    rule: 'Stocks achetés (MP, marchandises) → 603 (Classe 6) ; Stocks fabriqués (PF, en-cours) → 713 (Classe 7).',
  },
  {
    id: 'd1_6',
    level: 1,
    theme: 'T3',
    question: 'En France, quel référentiel comptable une société cotée DOIT-elle utiliser pour ses comptes individuels (sociaux) ?',
    options: [
      'Obligatoirement les normes IFRS',
      'Au choix le PCG français ou les normes IFRS',
      'Obligatoirement le PCG français (les IFRS y sont strictement interdites)',
      'Les normes US GAAP ou IFRS sur option',
    ],
    correctIndex: 2,
    explanation: "Piège fondamental du CM n°12 et des partiels 2023/2024 : en France, les normes IFRS sont STRICTEMENT INTERDITES dans les comptes sociaux (individuels), qui servent de base fiscale et juridique (PCG obligatoire). Les IFRS sont obligatoires uniquement pour les comptes CONSOLIDÉS des groupes cotés sur un marché réglementé.",
    rule: 'Comptes sociaux français = PCG obligatoire (IFRS interdites). Comptes consolidés cotés = IFRS obligatoires.',
  },
  {
    id: 'd2_1',
    level: 2,
    theme: 'T1',
    question: 'Votre relevé bancaire envoyé par BNP Paribas indique « Votre compte est CRÉDITEUR de 15 000 € ». Dans la comptabilité de votre entreprise, le compte 512 Banques a un solde :',
    options: [
      'Créditeur de 15 000 € (au passif)',
      'Débiteur de 15 000 € (à l’actif — emploi disponible)',
      'Nul par compensation',
      'Créditeur en classe 1',
    ],
    correctIndex: 1,
    explanation: "Piège du relevé bancaire en miroir ! Pour la banque, votre argent déposé est une dette envers vous (crédit chez elle). Pour VOTRE entreprise, l'argent disponible en banque est un actif (emploi réversible) : le compte 512 a donc un solde DÉBITEUR de 15 000 € !",
    rule: 'Avoir positif en banque = solde DÉBITEUR du 512 à l’actif. Découvert = solde CRÉDITEUR du 512.',
  },
  {
    id: 'd2_2',
    level: 2,
    theme: 'T1',
    question: 'Une obligation achetée pour être conservée durablement (5 ans) par une entreprise industrielle doit être enregistrée dans :',
    options: [
      '261 — Titres de participation',
      '273 — Titres immobilisés de l’activité de portefeuille (TIAP)',
      '272 — Autres titres immobilisés (droit de créance)',
      '503 — Valeurs mobilières de placement (VMP)',
    ],
    correctIndex: 2,
    explanation: "Les comptes 261 (Participation) et 273 (TIAP) ne peuvent contenir QUE des actions (droits de propriété). Une obligation conservée durablement (> 1 an) va obligatoirement en 272 Autres titres immobilisés.",
    rule: '261 & 273 = actions uniquement. Obligations durables = 272. Placement court terme = 50 VMP.',
  },
  {
    id: 'd2_3',
    level: 2,
    theme: 'T2',
    question: 'Le stock de marchandises passe de 50 000 € au 01/01/N à 65 000 € au 31/12/N (stockage de +15 000 €). Quel est le solde du compte 6037 Variation des stocks de marchandises ?',
    options: [
      'Débiteur de 15 000 € (augmente les charges)',
      'Créditeur de 15 000 € (vient diminuer les achats pour obtenir le CAMV)',
      'Débiteur de 65 000 €',
      'Créditeur de 65 000 €',
    ],
    correctIndex: 1,
    explanation: "On annule SI au débit de 6037 (50 000 €) et on constate SF au crédit de 6037 (65 000 €). Le crédit l'emporte de 15 000 € : le solde est CRÉDITEUR de 15 000 €, ce qui soustrait les marchandises non vendues du coût d'achat des marchandises vendues (CAMV = Achats − 15 000).",
    rule: 'Stockage (SF > SI) → 603 Créditeur (diminue les charges). Déstockage (SF < SI) → 603 Débiteur (augmente les charges).',
  },
  {
    id: 'd2_4',
    level: 2,
    theme: 'T2',
    question: 'Une machine est acquise le 12 septembre N et mise en service le 1er novembre N. Quel est le point de départ de son amortissement ?',
    options: [
      'Le 1er novembre N aussi bien en linéaire qu’en dégressif',
      'Le 12 septembre N en linéaire, et le 1er novembre N en dégressif',
      'Le 1er novembre N en linéaire (mise en service), mais le 1er septembre N en dégressif (1er jour du mois d’acquisition)',
      'Le 1er janvier N dans les deux modes',
    ],
    correctIndex: 2,
    explanation: "Distinction vitale testée dans l'annale Inventaire 2026 (Q2 & Q7) : l'amortissement linéaire démarre au jour exact de MISE EN SERVICE (01/11/N = 2 mois), tandis que le dégressif fiscal démarre au 1er jour du mois d'ACQUISITION (01/09/N = 4 mois entiers) !",
    rule: 'Linéaire = date de mise en service (jours/360). Dégressif = 1er du mois d’acquisition (mois entiers/12).',
  },
  {
    id: 'd2_5',
    level: 2,
    theme: 'T3',
    question: 'Capitaux permanents = 90 000 € (dont 15 000 € de dettes financières arrivant à échéance dans 6 mois). Actif immobilisé net = 67 000 €. Quel est le Fonds de Roulement (FR) en approche LIQUIDITÉ (financière) ?',
    options: ['23 000 €', '8 000 €', '38 000 €', '15 000 €'],
    correctIndex: 1,
    explanation: "Question authentique des partiels Sorbonne (2022 Q18 & 2023 Q23) ! En approche liquidité (+1 an / −1 an), la fraction d'emprunt à moins d'un an (15 000 €) est reclassée en passif à court terme : Ressources à > 1 an = 90 000 − 15 000 = 75 000 €. Donc FR liquidité = 75 000 − 67 000 = 8 000 €.",
    rule: 'Bilan financier (liquidité) : valeurs nettes et reclassement strict par maturité résiduelle (> 1 an vs < 1 an).',
  },
  {
    id: 'd2_6',
    level: 2,
    theme: 'T3',
    question: 'Résultat net = 10 000 €, Dotations aux amortissements = 1 500 €, Loyers annuels payés = 550 €, Impôt sur les bénéfices = 2 000 €. Quelle est la CAF (sans aucune reprise ni cession) ?',
    options: ['11 500 €', '12 050 €', '13 500 €', '9 500 €'],
    correctIndex: 0,
    explanation: "Piège classique des partiels 2023 (Q25) et 2024 (Q4) ! Par la méthode additive, on part du Résultat Net (10 000 €) dans lequel les charges décaissables (loyers 550 € et IS 2 000 €) ont DÉJÀ été normalement déduites. On ne réintègre QUE les charges calculées non décaissables (+ 1 500 € de DADP) → CAF = 11 500 €.",
    rule: 'CAF additive = Résultat net + DADP − RADP + VCEAC (657/667) − PCEA (757/767). Ne jamais toucher aux charges décaissables !',
  },
];

export interface CasAlphaOperation {
  num: number;
  date: string;
  enonce: string;
  trapNote: string;
  noEntry?: boolean;
  rows: JournalRow[];
}

export const CAS_ALPHA_SEANCE_4: CasAlphaOperation[] = [
  {
    num: 1,
    date: '03/01/N',
    enonce: "Signature d'un devis de 15 000 € HT auprès d'un fournisseur pour l'aménagement futur des locaux (aucun acompte versé).",
    trapNote: "Un simple devis, une commande sans acompte ou une autorisation de découvert bancaire ne génèrent AUCUNE écriture comptable car il n'y a pas encore de flux patrimonial ni d'exécution !",
    noEntry: true,
    rows: [],
  },
  {
    num: 2,
    date: '05/01/N',
    enonce: 'Achat à crédit auprès du fournisseur Bêta de marchandises : prix brut 4 000 € HT, remise commerciale sur facture de 5 %, TVA 20 %.',
    trapNote: 'Remise SUR facture initiale = on comptabilise directement le Net commercial HT (4 000 × 0,95 = 3 800 €), jamais de compte 609 !',
    rows: [
      { date: '05/01/N', compte: '607', intitule: 'Achats de marchandises (Net commercial = 4 000 − 5 %)', debit: 3800 },
      { date: '05/01/N', compte: '44566', intitule: 'TVA déductible sur autres biens et services (20 % × 3 800)', debit: 760 },
      { date: '05/01/N', compte: '401', intitule: 'Fournisseurs — Bêta (TTC)', credit: 4560 },
    ],
  },
  {
    num: 3,
    date: '08/01/N',
    enonce: 'Vente de marchandises au client Gamma pour 7 200 € TTC (TVA 20 %), réglée moitié comptant par virement et moitié à 30 jours.',
    trapNote: 'Toujours extraire le HT en premier : 7 200 ÷ 1,2 = 6 000 € HT (TVA = 1 200 €). La moitié réglée se calcule sur le TTC (3 600 €).',
    rows: [
      { date: '08/01/N', compte: '512', intitule: 'Banques (50 % du TTC)', debit: 3600 },
      { date: '08/01/N', compte: '411', intitule: 'Clients — Gamma (50 % du TTC)', debit: 3600 },
      { date: '08/01/N', compte: '707', intitule: 'Ventes de marchandises (HT)', credit: 6000 },
      { date: '08/01/N', compte: '44571', intitule: 'TVA collectée (20 %)', credit: 1200 },
    ],
  },
  {
    num: 4,
    date: '11/01/N',
    enonce: "Facture envoyée au client Delta comprenant la vente d'un équipement commercialisé (5 000 € HT) et sa prestation d'installation/formation (1 000 € HT), TVA 20 %, payable à 30 jours.",
    trapNote: 'Principe de non-compensation et précision des comptes de produits : distinguer 707 (Ventes de marchandises) et 706 (Prestations de services).',
    rows: [
      { date: '11/01/N', compte: '411', intitule: 'Clients — Delta (TTC)', debit: 7200 },
      { date: '11/01/N', compte: '707', intitule: 'Ventes de marchandises', credit: 5000 },
      { date: '11/01/N', compte: '706', intitule: 'Prestations de services', credit: 1000 },
      { date: '11/01/N', compte: '44571', intitule: 'TVA collectée (20 % × 6 000)', credit: 1200 },
    ],
  },
  {
    num: 5,
    date: '14/01/N',
    enonce: "Réception d'une facture d'avoir du fournisseur Bêta suite à un défaut léger sur 10 % des marchandises du 05/01 : rabais supplémentaire de 10 % calculé sur le net commercial initial de 3 800 € HT (soit 380 € HT), TVA 20 %.",
    trapNote: 'Rabais HORS facture (sur avoir) chez l’acheteur → Crédit du compte 609 RRR obtenus sur achats (380 €) + Crédit de 44566 TVA déductible diminuée (76 €) par le Débit de 401 Fournisseurs (456 €).',
    rows: [
      { date: '14/01/N', compte: '401', intitule: 'Fournisseurs — Bêta (réduction de dette TTC)', debit: 456 },
      { date: '14/01/N', compte: '609', intitule: 'RRR obtenus sur achats (10 % × 3 800)', credit: 380 },
      { date: '14/01/N', compte: '44566', intitule: 'TVA déductible sur B&S (régularisation 20 %)', credit: 76 },
    ],
  },
  {
    num: 6,
    date: '17/01/N',
    enonce: 'Prélèvement bancaire comprenant des intérêts de découvert de 90 € et des frais de tenue de compte de 50 € HT (TVA 20 % sur les services bancaires).',
    trapNote: 'Les services bancaires (627) supportent la TVA (10 €), tandis que les intérêts financiers (661) sont TOUJOURS exonérés de TVA !',
    rows: [
      { date: '17/01/N', compte: '661', intitule: "Charges d'intérêts (sans TVA)", debit: 90 },
      { date: '17/01/N', compte: '627', intitule: 'Services bancaires et assimilés (HT)', debit: 50 },
      { date: '17/01/N', compte: '44566', intitule: 'TVA déductible sur services bancaires (20 % × 50)', debit: 10 },
      { date: '17/01/N', compte: '512', intitule: 'Banques', credit: 150 },
    ],
  },
  {
    num: 7,
    date: '20/01/N',
    enonce: "Acquisition d'un véhicule utilitaire pour 20 000 € HT (TVA 20 %), payé moitié par virement et moitié à crédit sur 3 mois auprès du fournisseur d'immobilisations.",
    trapNote: "Utiliser 2182 (immobilisation), 44562 (TVA sur immos) et 404 (Fournisseurs d'immobilisations) pour 50 % du TTC (12 000 €).",
    rows: [
      { date: '20/01/N', compte: '2182', intitule: 'Matériel de transport', debit: 20000 },
      { date: '20/01/N', compte: '44562', intitule: 'TVA déductible sur immobilisations', debit: 4000 },
      { date: '20/01/N', compte: '512', intitule: 'Banques (50 % de 24 000 €)', credit: 12000 },
      { date: '20/01/N', compte: '404', intitule: "Fournisseurs d'immobilisations", credit: 12000 },
    ],
  },
  {
    num: 8,
    date: '24/01/N',
    enonce: "Cession au factor de créances clients de 10 000 € TTC : commission d'affacturage 200 € HT (TVA 20 %), commission de financement (intérêts) 150 €.",
    trapNote: 'TVA uniquement sur la commission de service (20 % × 200 = 40 €). Net encaissé = 10 000 − 200 − 40 − 150 = 9 610 €.',
    rows: [
      { date: '24/01/N', compte: '512', intitule: 'Banques (net encaissé)', debit: 9610 },
      { date: '24/01/N', compte: '6225', intitule: "Rémunérations d'affacturage (HT)", debit: 200 },
      { date: '24/01/N', compte: '44566', intitule: 'TVA déductible sur commission factor', debit: 40 },
      { date: '24/01/N', compte: '661', intitule: "Charges d'intérêts (commission de financement sans TVA)", debit: 150 },
      { date: '24/01/N', compte: '411', intitule: 'Clients (créances TTC transférées)', credit: 10000 },
    ],
  },
  {
    num: 9,
    date: '27/01/N',
    enonce: 'Règlement par virement bancaire du solde dû au fournisseur Bêta (facture du 05/01 diminuée de l’avoir du 14/01).',
    trapNote: 'Ne jamais repasser de charge ni de TVA lors du règlement ! Solde dû = 4 560 − 456 = 4 104 € TTC.',
    rows: [
      { date: '27/01/N', compte: '401', intitule: 'Fournisseurs — Bêta (solde 4 560 − 456)', debit: 4104 },
      { date: '27/01/N', compte: '512', intitule: 'Banques', credit: 4104 },
    ],
  },
  {
    num: 10,
    date: '31/01/N',
    enonce: 'Enregistrement et paiement des salaires de janvier : salaires bruts = 12 000 €, cotisations salariales = 2 600 € (salaires nets payés = 9 400 €), cotisations patronales = 5 000 € (organismes sociaux payés le 15 février).',
    trapNote: 'Coût total employeur en charges = Brut (641 : 12 000 €) + Patronales (645 : 5 000 €) = 17 000 €. Les cotisations salariales ne sont pas une charge supplémentaire, elles sont retenues sur le brut et créditées en 431 avec les patronales (2 600 + 5 000 = 7 600 €).',
    rows: [
      { date: '31/01/N', compte: '641', intitule: 'Rémunérations du personnel (Salaires bruts)', debit: 12000 },
      { date: '31/01/N', compte: '512', intitule: 'Banques (Salaires nets versés aux salariés)', credit: 9400 },
      { date: '31/01/N', compte: '431', intitule: 'Organismes sociaux (Cotisations salariales retenues)', credit: 2600 },
      { date: '31/01/N', compte: '645', intitule: 'Charges de sécurité sociale (Cotisations patronales)', debit: 5000 },
      { date: '31/01/N', compte: '431', intitule: 'Organismes sociaux (Cotisations patronales à payer)', credit: 5000 },
    ],
  },
];

/* =========================================================================
   GÉNÉRATEUR DE CALCULS SANS CALCULATRICE (10 CATÉGORIES)
   ========================================================================= */

export type MentalCalcCategory =
  | 'ALL'
  | 'TVA'
  | 'RRR'
  | 'AMORT_LIN'
  | 'AMORT_DEG'
  | 'DEPR_CLIENT'
  | 'STOCK_CAMV'
  | 'REGUL'
  | 'EMPRUNT'
  | 'FR_BFR_ST'
  | 'TSIG_CAF';

export interface MentalCalcProblem {
  id: string;
  category: Exclude<MentalCalcCategory, 'ALL'>;
  categoryLabel: string;
  prompt: string;
  unit: string;
  expectedAnswer: number;
  dataIdentified: string;
  formula: string;
  substitutedValues: string;
  detailedSteps: string[];
  mentalShortcut: string;
  coherenceCheck: string;
}

export function generateMentalCalcProblem(catFilter: MentalCalcCategory = 'ALL'): MentalCalcProblem {
  const categories: Exclude<MentalCalcCategory, 'ALL'>[] = [
    'TVA',
    'RRR',
    'AMORT_LIN',
    'AMORT_DEG',
    'DEPR_CLIENT',
    'STOCK_CAMV',
    'REGUL',
    'EMPRUNT',
    'FR_BFR_ST',
    'TSIG_CAF',
  ];
  const cat =
    catFilter === 'ALL'
      ? categories[Math.floor(Math.random() * categories.length)]
      : catFilter;
  const uid = `calc_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;

  switch (cat) {
    case 'TVA': {
      const basesHt = [15000, 25000, 40000, 75000, 100000, 125000, 150000, 200000];
      const ht = basesHt[Math.floor(Math.random() * basesHt.length)];
      const tva = Math.round(ht * 0.2);
      const ttc = ht + tva;
      const askHt = Math.random() > 0.35;
      if (askHt) {
        return {
          id: uid,
          category: 'TVA',
          categoryLabel: 'Passage TTC → HT (TVA 20 %)',
          prompt: `Une facture fournisseur s'élève à ${ttc.toLocaleString('fr-FR')} € TTC (taux de TVA normal 20 %). Quel est le montant Hors Taxes (HT) ?`,
          unit: '€',
          expectedAnswer: ht,
          dataIdentified: `Montant TTC = ${ttc.toLocaleString('fr-FR')} € ; Taux de TVA = 20 % (coefficient 1,2).`,
          formula: 'HT = TTC ÷ 1,2  (ou TVA = TTC ÷ 6 puis HT = TTC − TVA)',
          substitutedValues: `TVA = ${ttc.toLocaleString('fr-FR')} ÷ 6 = ${tva.toLocaleString('fr-FR')} € → HT = ${ttc.toLocaleString('fr-FR')} − ${tva.toLocaleString('fr-FR')}`,
          detailedSteps: [
            `À 20 %, TTC = HT + 0,20 × HT = 1,20 × HT = (6/5) × HT.`,
            `La TVA représente donc exactement 1/6 du TTC : ${ttc.toLocaleString('fr-FR')} ÷ 6 = ${tva.toLocaleString('fr-FR')} €.`,
            `On soustrait la TVA du TTC : ${ttc.toLocaleString('fr-FR')} − ${tva.toLocaleString('fr-FR')} = ${ht.toLocaleString('fr-FR')} € HT.`,
          ],
          mentalShortcut: 'Ne retirez JAMAIS 20 % du TTC ! Divisez le TTC par 6 (en divisant par 2 puis par 3) pour trouver la TVA, puis retranchez-la du TTC.',
          coherenceCheck: `20 % de ${ht.toLocaleString('fr-FR')} € = ${(ht / 10 * 2).toLocaleString('fr-FR')} €, et ${ht.toLocaleString('fr-FR')} + ${tva.toLocaleString('fr-FR')} redonne bien ${ttc.toLocaleString('fr-FR')} € TTC.`,
        };
      }
      return {
        id: uid,
        category: 'TVA',
        categoryLabel: 'Extraction de la TVA depuis un TTC',
        prompt: `Une vente de marchandises est conclue pour ${ttc.toLocaleString('fr-FR')} € TTC (TVA 20 %). Quel est le montant exact de la TVA collectée ?`,
        unit: '€',
        expectedAnswer: tva,
        dataIdentified: `Montant TTC = ${ttc.toLocaleString('fr-FR')} € ; TVA = 20 %.`,
        formula: 'TVA = TTC ÷ 6',
        substitutedValues: `TVA = ${ttc.toLocaleString('fr-FR')} ÷ 6`,
        detailedSteps: [
          `Divisez d'abord par 2 : ${ttc.toLocaleString('fr-FR')} ÷ 2 = ${(ttc / 2).toLocaleString('fr-FR')} €.`,
          `Divisez ensuite par 3 : ${(ttc / 2).toLocaleString('fr-FR')} ÷ 3 = ${tva.toLocaleString('fr-FR')} €.`,
        ],
        mentalShortcut: 'TVA à 20 % incluse dans du TTC = TTC ÷ 6 (diviser par 2 puis par 3).',
        coherenceCheck: `La TVA (${tva.toLocaleString('fr-FR')} €) multipliée par 5 donne le HT (${ht.toLocaleString('fr-FR')} €), et HT + TVA = ${ttc.toLocaleString('fr-FR')} €.`,
      };
    }

    case 'RRR': {
      const bruts = [10000, 20000, 40000, 50000, 80000];
      const brut = bruts[Math.floor(Math.random() * bruts.length)];
      const tauxRemise = [5, 10][Math.floor(Math.random() * 2)];
      const remise = Math.round((brut * tauxRemise) / 100);
      const netCom = brut - remise;
      const ttc = Math.round(netCom * 1.2);
      return {
        id: uid,
        category: 'RRR',
        categoryLabel: 'Remise sur facture & Net TTC à payer',
        prompt: `Marchandises facturées au prix brut de ${brut.toLocaleString('fr-FR')} € HT avec une remise commerciale sur facture de ${tauxRemise} %, TVA 20 %. Quel est le montant TTC à porter au compte 411 Clients ?`,
        unit: '€',
        expectedAnswer: ttc,
        dataIdentified: `Prix brut HT = ${brut.toLocaleString('fr-FR')} € ; Remise = ${tauxRemise} % ; TVA = 20 %.`,
        formula: 'Net commercial HT = Brut × (1 − taux) ; TTC = Net commercial HT + 20 %',
        substitutedValues: `Net HT = ${brut.toLocaleString('fr-FR')} − ${remise.toLocaleString('fr-FR')} = ${netCom.toLocaleString('fr-FR')} € ; TTC = ${netCom.toLocaleString('fr-FR')} × 1,2`,
        detailedSteps: [
          `10 % de ${brut.toLocaleString('fr-FR')} € = ${(brut / 10).toLocaleString('fr-FR')} € → ${tauxRemise} % = ${remise.toLocaleString('fr-FR')} €.`,
          `Net commercial HT = ${brut.toLocaleString('fr-FR')} − ${remise.toLocaleString('fr-FR')} = ${netCom.toLocaleString('fr-FR')} €.`,
          `TVA (20 % du Net commercial) = 2 × (10 % de ${netCom.toLocaleString('fr-FR')}) = ${(netCom * 0.2).toLocaleString('fr-FR')} €.`,
          `Montant TTC = ${netCom.toLocaleString('fr-FR')} + ${(netCom * 0.2).toLocaleString('fr-FR')} = ${ttc.toLocaleString('fr-FR')} €.`,
        ],
        mentalShortcut: 'Pour +20 %, prenez 10 % (décalez d’un zéro), doublez-le et additionnez !',
        coherenceCheck: `Le TTC (${ttc.toLocaleString('fr-FR')} €) est légèrement supérieur au brut HT initial (${brut.toLocaleString('fr-FR')} €) puisque +20 % de TVA l'emporte sur −${tauxRemise} % de remise.`,
      };
    }

    case 'AMORT_LIN': {
      const configs = [
        { ttc: 180000, duree: 5, moisMiseService: 9, nomMois: '1er septembre N', nbMois: 4 },
        { ttc: 240000, duree: 5, moisMiseService: 7, nomMois: '1er juillet N', nbMois: 6 },
        { ttc: 120000, duree: 4, moisMiseService: 10, nomMois: '1er octobre N', nbMois: 3 },
        { ttc: 360000, duree: 5, moisMiseService: 4, nomMois: '1er avril N', nbMois: 9 },
      ];
      const cfg = configs[Math.floor(Math.random() * configs.length)];
      const ht = Math.round(cfg.ttc / 1.2);
      const annuitePleine = ht / cfg.duree;
      const dotationN = Math.round((annuitePleine * cfg.nbMois) / 12);
      return {
        id: uid,
        category: 'AMORT_LIN',
        categoryLabel: 'Amortissement linéaire & Prorata temporis',
        prompt: `Un équipement est acquis le 12 mai N pour ${cfg.ttc.toLocaleString('fr-FR')} € TTC (TVA déductible 20 %) et mis en service le ${cfg.nomMois}. Il est amorti linéairement sur ${cfg.duree} ans. Quelle est la dotation aux amortissements de l'exercice N ?`,
        unit: '€',
        expectedAnswer: dotationN,
        dataIdentified: `Coût TTC = ${cfg.ttc.toLocaleString('fr-FR')} € → Base HT = ${ht.toLocaleString('fr-FR')} € ; Durée = ${cfg.duree} ans ; Mise en service = ${cfg.nomMois} (${cfg.nbMois} mois en N).`,
        formula: 'Dotation N = (Valeur brute HT ÷ Durée) × (Mois depuis la mise en service ÷ 12)',
        substitutedValues: `(${ht.toLocaleString('fr-FR')} ÷ ${cfg.duree}) × (${cfg.nbMois} / 12)`,
        detailedSteps: [
          `Piège n°1 déjoué : convertir TTC en HT → ${cfg.ttc.toLocaleString('fr-FR')} ÷ 1,2 = ${ht.toLocaleString('fr-FR')} € HT.`,
          `Piège n°2 déjoué : en linéaire, on ignore la date d'achat (12 mai) et on part de la MISE EN SERVICE (${cfg.nomMois}), soit ${cfg.nbMois} mois sur 12.`,
          `Annuité pleine = ${ht.toLocaleString('fr-FR')} ÷ ${cfg.duree} = ${annuitePleine.toLocaleString('fr-FR')} €/an.`,
          `Prorata N (${cfg.nbMois}/12) = ${annuitePleine.toLocaleString('fr-FR')} × ${cfg.nbMois}/12 = ${dotationN.toLocaleString('fr-FR')} €.`,
        ],
        mentalShortcut: `Simplifiez la fraction ${cfg.nbMois}/12 avant de multiplier (3/12 = ÷4 ; 4/12 = ÷3 ; 6/12 = ÷2 ; 9/12 = ×3÷4) !`,
        coherenceCheck: `La dotation de 1re année (${dotationN.toLocaleString('fr-FR')} €) est bien inférieure à l'annuité pleine (${annuitePleine.toLocaleString('fr-FR')} €).`,
      };
    }

    case 'AMORT_DEG': {
      const configs = [
        { ht: 200000, duree: 10, coeff: 2.25, tauxPct: 22.5, achat: '15 septembre N (mis en service le 1er novembre N)', nbMois: 4 },
        { ht: 100000, duree: 5, coeff: 1.75, tauxPct: 35, achat: '18 juillet N (mis en service le 1er septembre N)', nbMois: 6 },
        { ht: 120000, duree: 4, coeff: 1.25, tauxPct: 31.25, achat: '20 mai N (mis en service le 1er juillet N)', nbMois: 8 },
        { ht: 90000, duree: 4, coeff: 1.25, tauxPct: 31.25, achat: '10 mai N (mis en service le 1er juillet N)', nbMois: 8 },
      ];
      const cfg = configs[Math.floor(Math.random() * configs.length)];
      const dotationN = Math.round(cfg.ht * (cfg.tauxPct / 100) * (cfg.nbMois / 12));
      return {
        id: uid,
        category: 'AMORT_DEG',
        categoryLabel: 'Amortissement dégressif fiscal',
        prompt: `Une machine neuve de ${cfg.ht.toLocaleString('fr-FR')} € HT est acquise le ${cfg.achat}. Elle est amortie en mode dégressif sur ${cfg.duree} ans (coefficient fiscal ${cfg.coeff.toString().replace('.', ',')}). Quelle est la dotation de l'exercice N ?`,
        unit: '€',
        expectedAnswer: dotationN,
        dataIdentified: `Base HT = ${cfg.ht.toLocaleString('fr-FR')} € ; Durée = ${cfg.duree} ans ; Coeff = ${cfg.coeff} → Taux dégressif = ${cfg.tauxPct} % ; Départ = 1er du mois d'achat (${cfg.nbMois} mois entiers).`,
        formula: 'Dotation dégressive N = Base HT × (Taux linéaire × Coeff) × (Mois entiers depuis le 1er du mois d’achat ÷ 12)',
        substitutedValues: `${cfg.ht.toLocaleString('fr-FR')} × ${cfg.tauxPct}% × (${cfg.nbMois} / 12)`,
        detailedSteps: [
          `Taux linéaire = 100 % ÷ ${cfg.duree} = ${100 / cfg.duree} %. Taux dégressif = ${100 / cfg.duree} % × ${cfg.coeff} = ${cfg.tauxPct} %.`,
          `Piège déjoué : en dégressif, on part du 1er JOUR DU MOIS D'ACQUISITION (tout mois commencé compte entier, soit ${cfg.nbMois} mois), pas de la mise en service !`,
          `Calcul : ${cfg.ht.toLocaleString('fr-FR')} × ${cfg.tauxPct / 100} × (${cfg.nbMois}/12) = ${dotationN.toLocaleString('fr-FR')} €.`,
        ],
        mentalShortcut: `Avec 4 ans coeff 1,25, retenez que 1,25 / 4 = 5 / 16 (ou sur 8 mois : 5/16 × 8/12 = 5/24) ! Avec 22,5 % sur 4 mois : 22,5 % × 1/3 = 7,5 %.`,
        coherenceCheck: `La dotation dégressive (${dotationN.toLocaleString('fr-FR')} €) dépasse logiquement ce qu'aurait donné un amortissement linéaire.`,
      };
    }

    case 'DEPR_CLIENT': {
      const ttcs = [60000, 72000, 120000, 180000, 240000];
      const ttc = ttcs[Math.floor(Math.random() * ttcs.length)];
      const ht = Math.round(ttc / 1.2);
      const recouvrablePct = [40, 60, 70, 80][Math.floor(Math.random() * 4)];
      const pertePct = 100 - recouvrablePct;
      const dotation = Math.round((ht * pertePct) / 100);
      return {
        id: uid,
        category: 'DEPR_CLIENT',
        categoryLabel: 'Dépréciation de créance client douteuse',
        prompt: `Alpha détient une créance de ${ttc.toLocaleString('fr-FR')} € TTC (TVA 20 %) sur son client Bêta devenu douteux. À la clôture, Alpha estime ne pouvoir recouvrer que ${recouvrablePct} % de cette créance. Quel montant doit être débité en dotation aux dépréciations (681) ?`,
        unit: '€',
        expectedAnswer: dotation,
        dataIdentified: `Créance TTC = ${ttc.toLocaleString('fr-FR')} € → HT = ${ht.toLocaleString('fr-FR')} € ; Taux de recouvrement = ${recouvrablePct} % → Taux de PERTE probable = ${pertePct} %.`,
        formula: 'Dépréciation = (Créance TTC ÷ 1,2) × (100 % − % recouvrable)',
        substitutedValues: `${ht.toLocaleString('fr-FR')} × ${pertePct} %`,
        detailedSteps: [
          `Piège n°1 : la dépréciation se calcule TOUJOURS sur le montant HT (car la TVA sera récupérée auprès de l'État en cas de défaut). HT = ${ttc.toLocaleString('fr-FR')} ÷ 1,2 = ${ht.toLocaleString('fr-FR')} €.`,
          `Piège n°2 : l'énoncé donne ce qu'on espère RÉCUPÉRER (${recouvrablePct} %). On déprécie ce qu'on risque de PERDRE : 100 % − ${recouvrablePct} % = ${pertePct} %.`,
          `Calcul : ${pertePct} % de ${ht.toLocaleString('fr-FR')} € = ${dotation.toLocaleString('fr-FR')} €.`,
        ],
        mentalShortcut: 'Deux réflexes automatiques : (1) TTC → HT (÷ 1,2) ; (2) % récupéré → % perdu (100 − x).',
        coherenceCheck: `${dotation.toLocaleString('fr-FR')} € + la part HT espérée (${(ht - dotation).toLocaleString('fr-FR')} €) reconstitue bien la créance HT totale de ${ht.toLocaleString('fr-FR')} €.`,
      };
    }

    case 'STOCK_CAMV': {
      const achats = [250000, 400000, 600000, 800000][Math.floor(Math.random() * 4)];
      const si = [50000, 80000, 120000][Math.floor(Math.random() * 3)];
      const delta = [-30000, -15000, 20000, 40000][Math.floor(Math.random() * 4)];
      const sf = si + delta;
      const var6037 = si - sf; // SI - SF
      const camv = achats + var6037;
      return {
        id: uid,
        category: 'STOCK_CAMV',
        categoryLabel: 'Variation des stocks (6037) & CAMV',
        prompt: `Au cours de l'exercice N, Alpha a acheté pour ${achats.toLocaleString('fr-FR')} € HT de marchandises. Son stock initial était de ${si.toLocaleString('fr-FR')} € et son stock final est de ${sf.toLocaleString('fr-FR')} €. Quel est le Coût d'Achat des Marchandises Vendues (CAMV) ?`,
        unit: '€',
        expectedAnswer: camv,
        dataIdentified: `Achats (607) = ${achats.toLocaleString('fr-FR')} € ; SI = ${si.toLocaleString('fr-FR')} € ; SF = ${sf.toLocaleString('fr-FR')} €.`,
        formula: 'CAMV = Achats HT + Variation des stocks (SI − SF)',
        substitutedValues: `${achats.toLocaleString('fr-FR')} + (${si.toLocaleString('fr-FR')} − ${sf.toLocaleString('fr-FR')})`,
        detailedSteps: [
          `Variation comptable de stock (compte 6037) = SI − SF = ${si.toLocaleString('fr-FR')} − ${sf.toLocaleString('fr-FR')} = ${var6037 >= 0 ? '+' : ''}${var6037.toLocaleString('fr-FR')} € (${var6037 >= 0 ? 'solde débiteur = déstockage' : 'solde créditeur = stockage'}).`,
          `CAMV = ${achats.toLocaleString('fr-FR')} ${var6037 >= 0 ? '+' : '−'} ${Math.abs(var6037).toLocaleString('fr-FR')} = ${camv.toLocaleString('fr-FR')} €.`,
        ],
        mentalShortcut: 'Logique physique : si le stock a augmenté (SF > SI), une partie des achats est restée en entrepôt → on la SOUSTRAIT des achats. Si le stock a baissé, on a puisé dans l’ancien stock → on l’AJOUTE !',
        coherenceCheck: sf > si
          ? `Stockage (+${(sf - si).toLocaleString('fr-FR')} €) : le CAMV (${camv.toLocaleString('fr-FR')} €) est logiquement inférieur aux achats de l'année.`
          : `Déstockage (${(si - sf).toLocaleString('fr-FR')} €) : le CAMV (${camv.toLocaleString('fr-FR')} €) est logiquement supérieur aux achats de l'année.`,
      };
    }

    case 'REGUL': {
      const configs = [
        { montantHt: 600000, debut: '1er décembre N', fin: '31 mai N+1', totalMois: 6, moisN1: 5, type: 'PCA (487)' },
        { montantHt: 90000, debut: '1er novembre N', fin: '30 avril N+1', totalMois: 6, moisN1: 4, type: 'CCA (486)' },
        { montantHt: 120000, debut: '1er octobre N', fin: '30 septembre N+1', totalMois: 12, moisN1: 9, type: 'CCA (486)' },
      ];
      const cfg = configs[Math.floor(Math.random() * configs.length)];
      const regul = Math.round((cfg.montantHt * cfg.moisN1) / cfg.totalMois);
      return {
        id: uid,
        category: 'REGUL',
        categoryLabel: `Régularisation au prorata (${cfg.type})`,
        prompt: `Un contrat de ${cfg.montantHt.toLocaleString('fr-FR')} € HT a été intégralement comptabilisé fin N pour une prestation continue allant du ${cfg.debut} au ${cfg.fin} (${cfg.totalMois} mois). Quel montant HT doit être régularisé en ${cfg.type} au 31/12/N ?`,
        unit: '€',
        expectedAnswer: regul,
        dataIdentified: `Montant HT = ${cfg.montantHt.toLocaleString('fr-FR')} € ; Durée totale = ${cfg.totalMois} mois ; Mois situés en N+1 = ${cfg.moisN1} mois.`,
        formula: 'Montant CCA ou PCA (toujours HT) = Montant HT × (Mois courant sur N+1 ÷ Durée totale)',
        substitutedValues: `${cfg.montantHt.toLocaleString('fr-FR')} × (${cfg.moisN1} / ${cfg.totalMois})`,
        detailedSteps: [
          `Valeur mensuelle = ${cfg.montantHt.toLocaleString('fr-FR')} ÷ ${cfg.totalMois} = ${(cfg.montantHt / cfg.totalMois).toLocaleString('fr-FR')} € / mois.`,
          `Nombre de mois appartenant à N+1 (du 01/01/N+1 au ${cfg.fin}) = ${cfg.moisN1} mois.`,
          `Montant à transférer vers N+1 = ${(cfg.montantHt / cfg.totalMois).toLocaleString('fr-FR')} × ${cfg.moisN1} = ${regul.toLocaleString('fr-FR')} € HT (sans jamais ajouter de TVA !).`,
        ],
        mentalShortcut: 'Divisez d’abord par le nombre total de mois pour avoir le tarif mensuel, puis multipliez par les mois de N+1 !',
        coherenceCheck: `Il ne reste ainsi dans le résultat de N que ${cfg.totalMois - cfg.moisN1} mois, soit ${(cfg.montantHt - regul).toLocaleString('fr-FR')} €.`,
      };
    }

    case 'EMPRUNT': {
      const capitals = [200000, 300000, 500000];
      const cap = capitals[Math.floor(Math.random() * capitals.length)];
      const duree = 5;
      const taux = [5, 10][Math.floor(Math.random() * 2)];
      const amortConst = cap / duree;
      // Dernière annuité en amortissement constant : CRD début an 5 = amortConst
      const interetsAn5 = Math.round((amortConst * taux) / 100);
      const derniereAnnuite = amortConst + interetsAn5;
      return {
        id: uid,
        category: 'EMPRUNT',
        categoryLabel: 'Emprunt à amortissement constant',
        prompt: `Un emprunt de ${cap.toLocaleString('fr-FR')} € sur ${duree} ans au taux annuel de ${taux} % est remboursable par AMORTISSEMENT CONSTANT du capital. Quel est le montant total de la DERNIÈRE annuité (année ${duree}) ?`,
        unit: '€',
        expectedAnswer: derniereAnnuite,
        dataIdentified: `Capital = ${cap.toLocaleString('fr-FR')} € ; Durée = ${duree} ans ; Taux = ${taux} %.`,
        formula: 'Amortissement annuel = C ÷ n ; Dernière annuité = Amortissement + (CRD dernière année × taux)',
        substitutedValues: `Amort = ${amortConst.toLocaleString('fr-FR')} € ; Intérêts an 5 = ${amortConst.toLocaleString('fr-FR')} × ${taux}% = ${interetsAn5.toLocaleString('fr-FR')} €`,
        detailedSteps: [
          `Question identique au CC1 2026 (Q24) ! Amortissement annuel constant du capital = ${cap.toLocaleString('fr-FR')} ÷ ${duree} = ${amortConst.toLocaleString('fr-FR')} €.`,
          `Au début de la dernière année (année 5), 4/5 du capital ont déjà été remboursés : le Capital Restant Dû n'est plus que de ${amortConst.toLocaleString('fr-FR')} €.`,
          `Intérêts de la 5e année = ${taux} % de ${amortConst.toLocaleString('fr-FR')} € = ${interetsAn5.toLocaleString('fr-FR')} €.`,
          `Dernière annuité décaissée = ${amortConst.toLocaleString('fr-FR')} + ${interetsAn5.toLocaleString('fr-FR')} = ${derniereAnnuite.toLocaleString('fr-FR')} €.`,
        ],
        mentalShortcut: 'En dernière année d’amortissement constant, le capital restant dû est toujours égal à UNE seule tranche d’amortissement (C/n) !',
        coherenceCheck: `La dernière annuité (${derniereAnnuite.toLocaleString('fr-FR')} €) est nettement inférieure à la 1re annuité (${(amortConst + (cap * taux) / 100).toLocaleString('fr-FR')} €).`,
      };
    }

    case 'FR_BFR_ST': {
      const capPerm = [90000, 150000, 300000][Math.floor(Math.random() * 3)];
      const detteCtIncluse = Math.round(capPerm / 6);
      const immoNettes = Math.round(capPerm * 0.65);
      const frLiq = capPerm - detteCtIncluse - immoNettes;
      return {
        id: uid,
        category: 'FR_BFR_ST',
        categoryLabel: 'Fonds de Roulement en vision Liquidité (+1 an / −1 an)',
        prompt: `Le passif présente ${capPerm.toLocaleString('fr-FR')} € de capitaux permanents (dont une fraction d'emprunt de ${detteCtIncluse.toLocaleString('fr-FR')} € remboursable à moins d'un an). L'actif immobilisé net est de ${immoNettes.toLocaleString('fr-FR')} €. Quel est le Fonds de Roulement (FR) en vision LIQUIDITÉ ?`,
        unit: '€',
        expectedAnswer: frLiq,
        dataIdentified: `Capitaux permanents = ${capPerm.toLocaleString('fr-FR')} € ; Part dette < 1 an = ${detteCtIncluse.toLocaleString('fr-FR')} € ; Immos nettes = ${immoNettes.toLocaleString('fr-FR')} €.`,
        formula: 'FR (liquidité) = (Capitaux permanents − Dettes à moins d’un an) − Actifs à plus d’un an nets',
        substitutedValues: `(${capPerm.toLocaleString('fr-FR')} − ${detteCtIncluse.toLocaleString('fr-FR')}) − ${immoNettes.toLocaleString('fr-FR')}`,
        detailedSteps: [
          `Classique absolu des partiels Sorbonne ! En vision liquidité, toute dette venant à échéance à moins de 12 mois quitte le haut de bilan pour rejoindre le passif à court terme.`,
          `Ressources à plus d'un an = ${capPerm.toLocaleString('fr-FR')} − ${detteCtIncluse.toLocaleString('fr-FR')} = ${(capPerm - detteCtIncluse).toLocaleString('fr-FR')} €.`,
          `FR liquidité = ${(capPerm - detteCtIncluse).toLocaleString('fr-FR')} − ${immoNettes.toLocaleString('fr-FR')} = ${frLiq.toLocaleString('fr-FR')} €.`,
        ],
        mentalShortcut: 'Vision liquidité = échéance résiduelle reine → retirez systématiquement des capitaux permanents la part d’emprunt < 1 an !',
        coherenceCheck: `Le FR liquidité (${frLiq.toLocaleString('fr-FR')} €) est inférieur de ${detteCtIncluse.toLocaleString('fr-FR')} € au calcul brut sans reclassement.`,
      };
    }

    case 'TSIG_CAF':
    default: {
      const rn = [15000, 24000, 40000, 65000][Math.floor(Math.random() * 4)];
      const dadp = [8000, 12000, 15000][Math.floor(Math.random() * 3)];
      const radp = [2000, 5000][Math.floor(Math.random() * 2)];
      const vceac657 = 10000;
      const pcea757 = 14000;
      const loyerPiege = 3500;
      const caf = rn + dadp - radp + vceac657 - pcea757;
      return {
        id: uid,
        category: 'TSIG_CAF',
        categoryLabel: 'Capacité d’Autofinancement (CAF — méthode additive)',
        prompt: `Résultat net = ${rn.toLocaleString('fr-FR')} € ; Dotations (DADP) = ${dadp.toLocaleString('fr-FR')} € ; Reprises (RADP) = ${radp.toLocaleString('fr-FR')} € ; VCEAC (657) = ${vceac657.toLocaleString('fr-FR')} € ; PCEA (757) = ${pcea757.toLocaleString('fr-FR')} € ; Loyers décaissés = ${loyerPiege.toLocaleString('fr-FR')} €. Calculez la CAF.`,
        unit: '€',
        expectedAnswer: caf,
        dataIdentified: `RN = ${rn.toLocaleString('fr-FR')} € ; DADP = ${dadp.toLocaleString('fr-FR')} € ; RADP = ${radp.toLocaleString('fr-FR')} € ; VCEAC = ${vceac657.toLocaleString('fr-FR')} € ; PCEA = ${pcea757.toLocaleString('fr-FR')} € (Loyers = donnée piège inutile !).`,
        formula: 'CAF = Résultat net + DADP − RADP + VCEAC (657) − PCEA (757)',
        substitutedValues: `${rn.toLocaleString('fr-FR')} + ${dadp.toLocaleString('fr-FR')} − ${radp.toLocaleString('fr-FR')} + ${vceac657.toLocaleString('fr-FR')} − ${pcea757.toLocaleString('fr-FR')}`,
        detailedSteps: [
          `Ignorez totalement les loyers (${loyerPiege.toLocaleString('fr-FR')} €) : c'est une charge décaissable normale déjà soustraite dans le Résultat Net !`,
          `Neutralisez les charges/produits calculés : + ${dadp.toLocaleString('fr-FR')} − ${radp.toLocaleString('fr-FR')} = + ${(dadp - radp).toLocaleString('fr-FR')} €.`,
          `Neutralisez la plus-value de cession d'immobilisation (flux d'investissement et non d'activité) : + VCEAC (${vceac657.toLocaleString('fr-FR')}) − PCEA (${pcea757.toLocaleString('fr-FR')}) = − 4 000 €.`,
          `CAF = ${rn.toLocaleString('fr-FR')} + ${(dadp - radp).toLocaleString('fr-FR')} − 4 000 = ${caf.toLocaleString('fr-FR')} €.`,
        ],
        mentalShortcut: 'Groupez mentalement (DADP − RADP) puis retranchez la plus-value de cession (PCEA − VCEAC) !',
        coherenceCheck: `La CAF (${caf.toLocaleString('fr-FR')} €) est supérieure au résultat net car les dotations nettes dépassent la plus-value de cession neutralisée.`,
      };
    }
  }
}
