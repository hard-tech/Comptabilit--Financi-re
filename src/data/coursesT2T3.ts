import type { CourseChapter, SyllabusMapItem } from '@/types/accounting';

export const CHAPTERS_T2T3: CourseChapter[] = [
  // ============================================================================
  // THÈME 2 — OPÉRATIONS D’INVENTAIRE (CHAPITRES 6 À 10)
  // ============================================================================
  {
    id: 'ch6',
    slug: 'amortissements-lineaire-degressif',
    number: 6,
    theme: 'T2',
    themeLabel: 'Thème 2 — Opérations d’inventaire',
    title: 'Amortissements : linéaire, dégressif fiscal \u0026 plan d’amortissement',
    subtitle:
      'Répartir le coût d’une immobilisation sur sa durée d’utilisation : base, point de départ, prorata temporis, coefficients fiscaux et bascule vers le linéaire.',
    estimatedMinutes: 40,
    sourceDocs: [
      'CM n°6 — Opérations d’inventaire : les amortissements (Prof. S. Lefrancq)',
      'TD n°6 — Plans d’amortissement linéaire et dégressif',
      'PCG 2025 — Art. 214-13 et s. ; CGI art. 39 A (amortissement dégressif)'
    ],
    relatedAccounts: ['205', '207', '211', '213', '215', '2182', '2183', '280', '281', '2813', '2815', '2818', '681', '6811', '145', '687', '787'],
    introduction:
      'Une machine achetée 200 000 € ne s’évapore pas le jour de son achat : elle va servir pendant dix ans. Inscrire 200 000 € de charge la première année écraserait artificiellement le résultat, puis les neuf années suivantes paraîtraient anormalement rentables. Le principe d’indépendance des exercices impose donc d’étaler la consommation de l’avantage économique sur la durée d’utilisation : c’est l’amortissement. C’est l’opération d’inventaire la plus fréquente aux partiels de Sorbonne, avec des calculs sans calculatrice sur le prorata temporis et le dégressif.',
    definition:
      'L’amortissement est la répartition systématique du montant amortissable d’un actif (sa valeur brute d’entrée HT, diminuée le cas échéant de sa valeur résiduelle) en fonction de son utilisation, sur sa durée d’utilisation. Il constate la consommation irréversible des avantages économiques attendus de l’actif. Il est enregistré par une dotation (charge 681) en contrepartie d’un compte d’amortissement (28, actif soustractif) : la valeur brute (VB) reste inchangée au compte 2x et la valeur nette comptable (VNC) = VB − cumul des amortissements.',
    simpleExplanation:
      'Pensez à un forfait de ski de 400 € valable 4 semaines que vous achetez le 1er décembre. Chaque semaine utilisée « consomme » 100 € de valeur. Si votre année comptable s’arrête après 2 semaines, vous ne pouvez dire que vous avez dépensé 400 € : vous avez consommé 200 €, et il vous reste un actif de 200 € (VNC). L’amortissement linéaire, c’est exactement cela : une consommation régulière dans le temps. Le dégressif, lui, est un cadeau fiscal : l’État vous autorise à consommer davantage au début (plus de charges, donc moins d’impôt tout de suite) pour encourager l’investissement dans des biens neufs.',
    accountingMechanism: [
      'Biens NON amortissables : les terrains (durée illimitée, sauf terrains de gisement), le fonds commercial (présumé à durée illimitée, sauf exception), les immobilisations financières (titres de participation, prêts, dépôts et cautionnements, classe 27). Ils ne peuvent subir qu’une DÉPRÉCIATION (chapitre 7), jamais un amortissement.',
      'Amortissement LINÉAIRE : base = valeur brute HT (coût d’acquisition : prix d’achat + frais accessoires nécessaires à la mise en état d’utilisation, TVA récupérable exclue). Taux = 100 % / durée d’utilisation. Point de départ = DATE DE MISE EN SERVICE. Prorata temporis calculé en JOURS sur une année commerciale de 360 jours (mois de 30 jours). Formule : Annuité = VB × taux × nombre de jours / 360. La dernière annuité complète le prorata de la première.',
      'Amortissement DÉGRESSIF fiscal (CGI art. 39 A) : réservé aux biens NEUFS, d’une durée d’utilisation d’au moins 3 ans, figurant sur la liste fiscale (matériels industriels, informatiques, etc. ; exclus : biens d’occasion, immeubles d’habitation, véhicules de tourisme). Point de départ = 1er JOUR DU MOIS D’ACQUISITION (mois entiers, prorata en MOIS / 12). Base = VNC de début d’exercice (la VB seulement la première année). Taux dégressif = taux linéaire × coefficient fiscal : 1,25 (durée 3 ou 4 ans), 1,75 (5 ou 6 ans), 2,25 (plus de 6 ans).',
      'Bascule vers le linéaire : dès que le taux linéaire RÉSIDUEL (100 % / nombre d’années restantes à amortir, calculé en début d’exercice) devient SUPÉRIEUR au taux dégressif, on applique le linéaire sur la VNC restante. Exemple durée 10 ans, taux dégressif 22,5 % : il reste 4 ans → 1/4 = 25 % > 22,5 % → bascule ; les 4 dernières annuités sont égales (VNC / 4).',
      'Écriture de dotation au 31/12 : Débit 681 (6811 Dotations aux amortissements sur immobilisations incorporelles et corporelles) / Crédit 28xx (2813 Constructions, 2815 Installations techniques, 2818 Autres immobilisations corporelles…). Aucune TVA, aucun flux de trésorerie : c’est une charge CALCULÉE non décaissable, réintégrée dans la CAF.',
      'Amortissement dérogatoire : si l’amortissement fiscal (dégressif) excède l’amortissement économique (linéaire), l’excédent est comptabilisé en provision réglementée : Débit 687 (Dotations aux amortissements dérogatoires) / Crédit 145 ; les reprises passent par Débit 145 / Crédit 787. Le compte 145 figure dans les capitaux propres (classe 14).'
    ],
    companyExample: {
      company: 'Mécanique de Précision Bièvre SAS',
      context:
        'Acquisition le 15/09/N d’une machine-outil neuve de 200 000 € HT (mise en service le même jour), durée d’utilisation 10 ans, éligible au dégressif (coefficient 2,25). Exercice calé sur l’année civile.',
      steps: [
        'Taux linéaire = 100 % / 10 = 10 %. Taux dégressif = 10 % × 2,25 = 22,5 %.',
        'Option linéaire — N : départ au 15/09/N (mise en service). Du 15/09 au 30/12 = 15 jours (septembre) + 90 jours (oct.-déc.) = 105 jours. Annuité N = 200 000 × 10 % × 105 / 360 = 5 833,33 €. Années N+1 à N+9 : 20 000 € ; N+10 : 20 000 − 5 833,33 = 14 166,67 €.',
        'Option dégressive — N : départ au 1er septembre (mois d’acquisition entier) → septembre, octobre, novembre, décembre = 4 mois. Annuité N = 200 000 × 22,5 % × 4 / 12 = 15 000 €. VNC fin N = 185 000 €.',
        'Option dégressive — N+1 : base = VNC de début d’exercice. Annuité = 185 000 × 22,5 % = 41 625 €. VNC fin N+1 = 143 375 €.',
        'Contrôle de bascule chaque début d’exercice : tant qu’il reste plus de 4 années à amortir, 1 / années restantes ≤ 22,5 % → on reste en dégressif. Lorsque le taux linéaire résiduel atteint 25 % (4 ans restants), on bascule et la VNC est divisée en 4 annuités égales.',
        'Différence fiscale N : 15 000 − 5 833,33 = 9 166,67 € d’amortissement dérogatoire si l’entreprise retient le linéaire comme amortissement économique (D 687 / C 145).'
      ]
    },
    journalEntries: [
      {
        title: 'Acquisition de la machine (15/09/N) puis dotation dégressive au 31/12/N',
        rows: [
          { date: '15/09/N', compte: '215', intitule: 'Installations techniques, matériel et outillage', debit: 200000, note: 'Valeur brute HT' },
          { date: '15/09/N', compte: '44562', intitule: 'TVA déductible sur immobilisations', debit: 40000, note: 'TVA 20 % récupérable' },
          { date: '15/09/N', compte: '404', intitule: 'Fournisseurs d’immobilisations', credit: 240000, note: 'Dette TTC' },
          { date: '31/12/N', compte: '6811', intitule: 'Dotations aux amortissements sur immobilisations corporelles', debit: 15000, note: '200 000 × 22,5 % × 4/12' },
          { date: '31/12/N', compte: '2815', intitule: 'Amortissements des installations techniques, matériel et outillage', credit: 15000, note: 'Actif soustractif' }
        ]
      },
      {
        title: 'Dotation dégressive au 31/12/N+1',
        rows: [
          { date: '31/12/N+1', compte: '6811', intitule: 'Dotations aux amortissements sur immobilisations corporelles', debit: 41625, note: '185 000 × 22,5 %' },
          { date: '31/12/N+1', compte: '2815', intitule: 'Amortissements des installations techniques, matériel et outillage', credit: 41625, note: 'Cumul = 56 625 €' }
        ]
      }
    ],
    commonMistakes: [
      'Calculer l’amortissement sur la valeur TTC : la TVA déductible est récupérée auprès de l’État, la base est toujours HT.',
      'Démarrer le dégressif à la date exacte d’acquisition (15/09) : en dégressif, on part du 1er jour du MOIS d’acquisition et on compte en mois entiers (septembre inclus).',
      'Appliquer le taux dégressif à la valeur brute chaque année : à partir de la 2e année, la base est la VNC de début d’exercice.',
      'Amortir un terrain ou un fonds commercial : ils ne sont pas amortissables (seule une dépréciation est possible).',
      'Créditer directement le compte 215 pour constater l’amortissement : la valeur brute reste intacte, on crédite le compte 2815.'
    ],
    examTraps: [
      'Piège « date d’acquisition vs date de mise en service » : en linéaire, seule compte la mise en service ; si le bien est acheté le 01/03 mais mis en service le 01/06, le prorata part du 01/06.',
      'Piège « bien d’occasion » : un bien d’occasion n’est jamais éligible au dégressif, même si sa durée dépasse 3 ans.',
      'Piège « coefficient » : durée 5 ans → coefficient 1,75 (taux 35 %), pas 2,25. Durée 6 ans → 1,75 également ; c’est à partir de 7 ans que l’on applique 2,25.',
      'Piège « bascule » : on bascule quand le taux linéaire résiduel est STRICTEMENT supérieur au taux dégressif ; en cas d’égalité, les deux méthodes donnent la même annuité.',
      'Piège « construction sur terrain » : dans un immeuble acheté 500 000 € dont 100 000 € de terrain, seuls 400 000 € sont amortissables.'
    ],
    summaryPoints: [
      'Amortissement = consommation des avantages économiques d’un actif ; écriture D 681 / C 28.',
      'Linéaire : base VB HT, départ à la mise en service, prorata en jours / 360.',
      'Dégressif : biens neufs ≥ 3 ans, départ au 1er jour du mois d’acquisition, prorata en mois / 12, base VNC, coefficients 1,25 / 1,75 / 2,25.',
      'Bascule en linéaire dès que 1 / années restantes > taux dégressif.',
      'Terrains, fonds commercial et immobilisations financières ne s’amortissent pas.'
    ],
    ficheSynthetique: {
      rules: [
        'Base amortissable = coût d’acquisition HT (prix + frais accessoires) − valeur résiduelle éventuelle.',
        'Linéaire : départ date de mise en service, année de 360 jours.',
        'Dégressif : biens neufs, durée ≥ 3 ans, départ 1er jour du mois d’acquisition, mois entiers.',
        'Non amortissables : terrains, fonds commercial, immobilisations financières.'
      ],
      formulas: [
        'Annuité linéaire = VB × (1 / n) × jours / 360',
        'Taux dégressif = (1 / n) × coefficient (1,25 si 3-4 ans ; 1,75 si 5-6 ans ; 2,25 si > 6 ans)',
        'Annuité dégressive = VNC début d’exercice × taux dégressif (× mois / 12 la 1re année)',
        'VNC = VB − cumul des amortissements (− dépréciations)'
      ],
      mustMemorize: [
        '681 (6811) Dotations aux amortissements / 28 Amortissements des immobilisations (actif soustractif créditeur).',
        'Amortissement dérogatoire : D 687 / C 145 (provision réglementée en capitaux propres) ; reprise D 145 / C 787.',
        'Exemple de référence : 200 000 € HT, 10 ans, coefficient 2,25, acquis le 15/09 → 15 000 € en N, 41 625 € en N+1.'
      ]
    },
    ficheExpress: {
      reflexes: [
        'Lire : linéaire ou dégressif ? neuf ou occasion ? date d’acquisition ou de mise en service ?',
        'Linéaire → compter les JOURS ; dégressif → compter les MOIS (mois d’acquisition inclus).',
        'Chaque début d’exercice en dégressif : tester 1 / années restantes contre le taux dégressif.'
      ],
      goldenRule: 'Linéaire = VB × taux × jours/360 depuis la mise en service ; dégressif = VNC × taux × coefficient depuis le 1er du mois d’acquisition.',
      ultimateTrap: 'Un bien acquis le 15/09 compte 4 mois en dégressif (septembre entier), mais seulement 105 jours en linéaire !'
    },
    checkQuestions: [
      {
        question:
          'Une machine neuve de 80 000 € HT, durée 5 ans, est acquise et mise en service le 10/04/N. Quelle est l’annuité dégressive N ?',
        options: ['12 000 €', '21 000 €', '28 000 €', '19 444 €'],
        correctIndex: 1,
        explanation:
          'Durée 5 ans → coefficient 1,75 → taux 20 % × 1,75 = 35 %. Départ au 1er avril → 9 mois (avril à décembre). Annuité = 80 000 × 35 % × 9/12 = 21 000 €.'
      },
      {
        question: 'Parmi les éléments suivants, lequel est amortissable ?',
        options: [
          'Un terrain nu servant de parking.',
          'Des titres de participation détenus durablement.',
          'Un logiciel acquis utilisé pendant 3 ans.',
          'Un fonds commercial à durée d’utilisation non limitée.'
        ],
        correctIndex: 2,
        explanation:
          'Le logiciel (compte 205) a une durée d’utilisation limitée et s’amortit (D 6811 / C 2805). Terrains, titres de participation et fonds commercial non limité dans le temps ne s’amortissent pas : ils peuvent seulement être dépréciés.'
      },
      {
        question:
          'Bien amorti en dégressif sur 10 ans (taux 22,5 %). Au début d’un exercice, il reste 4 années à amortir et la VNC est de 60 000 €. Quelle est l’annuité de l’exercice ?',
        options: ['13 500 €', '15 000 €', '6 000 €', '20 000 €'],
        correctIndex: 1,
        explanation:
          'Taux linéaire résiduel = 1/4 = 25 % > 22,5 % : on bascule en linéaire. Annuité = 60 000 / 4 = 15 000 € (contre 13 500 € en dégressif).'
      }
    ]
  },

  {
    id: 'ch7',
    slug: 'depreciations-creances-douteuses',
    number: 7,
    theme: 'T2',
    themeLabel: 'Thème 2 — Opérations d’inventaire',
    title: 'Dépréciations des actifs, des titres \u0026 des créances douteuses',
    subtitle:
      'Constater les pertes de valeur probables à la clôture : test de dépréciation, titres ligne à ligne, clients douteux et créances irrécouvrables.',
    estimatedMinutes: 40,
    sourceDocs: [
      'CM n°7 — Opérations d’inventaire : les dépréciations (Prof. S. Lefrancq)',
      'TD n°7 — Créances douteuses et dépréciation des titres',
      'PCG 2025 — Art. 214-15 à 214-17 (test de dépréciation) et art. 221-6 (titres)'
    ],
    relatedAccounts: ['207', '2907', '261', '2961', '503', '590', '411', '416', '491', '654', '44571', '681', '6816', '6817', '686', '6866', '781', '7816', '7817', '786'],
    introduction:
      'Le principe de prudence interdit de présenter à l’actif un bien pour une valeur supérieure à ce que l’entreprise peut réellement en tirer. Un fonds commercial dont la clientèle s’effondre, des actions cotées dont le cours chute ou un client en redressement judiciaire : à la clôture, la perte n’est pas encore définitive, mais elle est probable. La dépréciation permet de la constater immédiatement, tout en restant réversible si la situation s’améliore.',
    definition:
      'La dépréciation est la constatation que la valeur actuelle d’un actif est devenue inférieure à sa valeur nette comptable. Pour les immobilisations, la valeur actuelle est la plus élevée de la valeur vénale (prix de cession net des coûts de sortie) et de la valeur d’usage (flux futurs attendus de l’utilisation). Contrairement à l’amortissement, la dépréciation est réversible : elle est réajustée à chaque clôture (dotation complémentaire ou reprise).',
    simpleExplanation:
      'Vous avez prêté 1 200 € à un ami qui vient de perdre son emploi. Vous ne le considérez pas encore comme perdu, mais vous estimez honnêtement qu’il ne vous rendra peut-être que la moitié. Dans vos comptes, vous mettez de côté une « perte probable » de 600 €. Si votre ami retrouve un travail l’année suivante, vous annulez cette perte (reprise). S’il disparaît définitivement, vous transformez la perte probable en perte définitive. C’est exactement le mécanisme des créances douteuses.',
    accountingMechanism: [
      'Test de dépréciation des immobilisations : à chaque clôture, s’il existe un indice de perte de valeur, on compare la VNC à la VALEUR ACTUELLE = max(valeur vénale ; valeur d’usage). Si VNC > valeur actuelle, on déprécie de la différence : D 6816 (Dotations aux dépréciations des immobilisations incorporelles et corporelles) / C 29xx. Pour un bien amortissable, le plan d’amortissement futur est recalculé sur la nouvelle base.',
      'Fonds commercial : la dépréciation du fonds commercial (2907) n’est JAMAIS reprise, même si sa valeur se redresse ultérieurement (règle spécifique du PCG).',
      'Titres (participations 261, TIAP, VMP 503) : évaluation LIGNE À LIGNE (titre par titre) SANS COMPENSATION entre plus-values et moins-values latentes. Seules les moins-values latentes sont constatées : D 686 (6866 Dotations aux dépréciations des éléments financiers) / C 2961 (titres de participation) ou C 590 (VMP). Les plus-values latentes sont ignorées (prudence). Une reprise ultérieure (D 29/59 / C 786) est PLAFONNÉE au montant de la dépréciation antérieurement constituée : on ne remonte jamais au-dessus du coût historique.',
      'Créances douteuses — étape 1 : dès qu’un client présente un risque de non-paiement, sa créance est reclassée pour son montant TTC : D 416 Clients douteux ou litigieux / C 411 Clients (simple reclassement de bilan, sans impact sur le résultat).',
      'Créances douteuses — étape 2 : la dépréciation est calculée sur le montant HORS TAXES (la TVA collectée sera récupérée auprès de l’État en cas de perte définitive) : D 6817 (Dotations aux dépréciations des actifs circulants) / C 491 Dépréciations des comptes clients.',
      'Ajustement en N+1 : nouvelle estimation du risque. Si la dépréciation nécessaire augmente → dotation complémentaire (D 6817 / C 491) ; si elle diminue → reprise (D 491 / C 7817). Créance irrécouvrable (perte définitive) : D 654 Pertes sur créances irrécouvrables (HT) + D 44571 TVA collectée (récupération de la TVA) / C 416 (TTC), puis reprise TOTALE de la dépréciation devenue sans objet : D 491 / C 7817.'
    ],
    companyExample: {
      company: 'Distribution Mouffetard SARL',
      context:
        'Le client Boulevard SA doit 12 000 € TTC (10 000 € HT + 2 000 € de TVA à 20 %). Au 31/12/N, il est placé en redressement judiciaire ; risque estimé à 40 %.',
      steps: [
        '31/12/N — Reclassement en clients douteux pour le TTC : D 416 / C 411 : 12 000 €.',
        '31/12/N — Dépréciation sur le HT : 10 000 × 40 % = 4 000 € (D 6817 / C 491).',
        '31/12/N+1 — Le risque passe à 60 % : dépréciation nécessaire = 6 000 € ; existante = 4 000 € → dotation complémentaire de 2 000 €.',
        '15/05/N+2 — Clôture de la procédure pour insuffisance d’actif : la créance est définitivement perdue. Perte 654 = 10 000 € HT ; TVA récupérée 2 000 € ; solde du 416 = 12 000 €.',
        '15/05/N+2 — Reprise de la totalité de la dépréciation (6 000 €) : D 491 / C 7817. Impact net N+2 = −10 000 + 6 000 = −4 000 €, le reste de la perte ayant été anticipé en N et N+1.',
        'Parallèlement, les VMP détenues : action A coût 5 000 €, cours 4 200 € (moins-value latente 800 €) ; action B coût 3 000 €, cours 3 900 € (plus-value latente 900 €). Sans compensation : dépréciation de 800 € (D 6866 / C 590), la plus-value de B est ignorée.'
      ]
    },
    journalEntries: [
      {
        title: 'Constatation d’une créance douteuse au 31/12/N',
        rows: [
          { date: '31/12/N', compte: '416', intitule: 'Clients douteux ou litigieux', debit: 12000, note: 'Reclassement TTC' },
          { date: '31/12/N', compte: '411', intitule: 'Clients', credit: 12000 },
          { date: '31/12/N', compte: '6817', intitule: 'Dotations aux dépréciations des actifs circulants', debit: 4000, note: '10 000 HT × 40 %' },
          { date: '31/12/N', compte: '491', intitule: 'Dépréciations des comptes de clients', credit: 4000 }
        ]
      },
      {
        title: 'Ajustement au 31/12/N+1 puis perte définitive en N+2',
        rows: [
          { date: '31/12/N+1', compte: '6817', intitule: 'Dotations aux dépréciations des actifs circulants', debit: 2000, note: '6 000 − 4 000' },
          { date: '31/12/N+1', compte: '491', intitule: 'Dépréciations des comptes de clients', credit: 2000 },
          { date: '15/05/N+2', compte: '654', intitule: 'Pertes sur créances irrécouvrables', debit: 10000, note: 'Montant HT' },
          { date: '15/05/N+2', compte: '44571', intitule: 'TVA collectée', debit: 2000, note: 'TVA récupérée' },
          { date: '15/05/N+2', compte: '416', intitule: 'Clients douteux ou litigieux', credit: 12000, note: 'Solde TTC' },
          { date: '15/05/N+2', compte: '491', intitule: 'Dépréciations des comptes de clients', debit: 6000, note: 'Reprise totale' },
          { date: '15/05/N+2', compte: '7817', intitule: 'Reprises sur dépréciations des actifs circulants', credit: 6000 }
        ]
      },
      {
        title: 'Dépréciation des valeurs mobilières de placement (ligne à ligne)',
        rows: [
          { date: '31/12/N', compte: '6866', intitule: 'Dotations aux dépréciations des éléments financiers', debit: 800, note: 'Action A uniquement' },
          { date: '31/12/N', compte: '590', intitule: 'Dépréciations des valeurs mobilières de placement', credit: 800, note: 'Pas de compensation avec B' }
        ]
      }
    ],
    commonMistakes: [
      'Calculer la dépréciation d’une créance douteuse sur le TTC : elle se calcule toujours sur le HT.',
      'Oublier le reclassement 411 → 416 avant de déprécier, ou le faire pour le HT au lieu du TTC.',
      'Compenser plus-values et moins-values latentes sur un portefeuille de titres : l’évaluation se fait ligne à ligne.',
      'Passer la perte définitive en 654 sans reprendre la dépréciation antérieure (le 491 resterait indûment au bilan).',
      'Reprendre une dépréciation du fonds commercial parce que sa valeur s’est redressée.'
    ],
    examTraps: [
      'Piège « valeur actuelle » : c’est la plus ÉLEVÉE de la valeur vénale et de la valeur d’usage, pas la plus faible.',
      'Piège « dépréciation et amortissement » : une dépréciation est réversible ; un amortissement ne l’est pas.',
      'Piège « reprise de titres » : si le cours remonte au-dessus du coût d’acquisition, la reprise est plafonnée à la dépréciation existante ; la plus-value latente reste ignorée.',
      'Piège « perte sur client non déprécié » : si la créance n’avait jamais été dépréciée, on passe seulement 654 + 44571 / 411 (ou 416), sans reprise.',
      'Piège « dotation dans la CAF » : les dotations aux dépréciations sont des charges calculées réintégrées dans la CAF, mais pas la perte 654 qui est une charge définitive.'
    ],
    summaryPoints: [
      'Dépréciation si VNC > valeur actuelle = max(valeur vénale ; valeur d’usage).',
      'La dépréciation du fonds commercial n’est jamais reprise.',
      'Titres : ligne à ligne, sans compensation, reprise plafonnée (686 / 29 ou 590 ; reprise 786).',
      'Clients douteux : 416 pour le TTC ; dépréciation 6817 / 491 sur le HT ; ajustement chaque clôture.',
      'Perte définitive : 654 HT + 44571 / 416 TTC, puis reprise totale 491 / 781.'
    ],
    ficheSynthetique: {
      rules: [
        'Indice de perte de valeur → test : VNC comparée à la valeur actuelle.',
        'Dotation : D 681 (exploitation) ou D 686 (financier) / C 29, 39, 49, 59.',
        'Reprise : D 29, 39, 49, 59 / C 781 (exploitation) ou C 786 (financier).',
        'Créances : TTC pour le reclassement, HT pour la dépréciation et la perte.'
      ],
      formulas: [
        'Valeur actuelle = max(valeur vénale ; valeur d’usage)',
        'Dépréciation = VNC − valeur actuelle (si positive)',
        'Dépréciation client = créance HT × % de risque',
        'Ajustement N+1 = dépréciation nécessaire − dépréciation existante (> 0 dotation ; < 0 reprise)'
      ],
      mustMemorize: [
        '416 Clients douteux ; 491 Dépréciations des comptes clients ; 654 Pertes sur créances irrécouvrables.',
        '2961 Dépréciation des titres de participation ; 590 Dépréciation des VMP ; 6866 / 786.',
        'Fonds commercial : dépréciation irréversible.'
      ]
    },
    ficheExpress: {
      reflexes: [
        'Client en difficulté → 416 TTC puis 6817 / 491 sur le HT.',
        'Portefeuille de titres → je traite chaque ligne séparément.',
        'Perte définitive → 654 + 44571 / 416, puis je solde le 491 par une reprise.'
      ],
      goldenRule: 'On reclasse en TTC, on déprécie en HT, on ne compense jamais.',
      ultimateTrap: 'La TVA d’une créance perdue est récupérée (D 44571) : la perte 654 est uniquement HT !'
    },
    checkQuestions: [
      {
        question:
          'Créance de 6 000 € TTC (TVA 20 %) jugée douteuse avec un risque de perte de 50 %. Montant de la dotation ?',
        options: ['3 000 €', '2 500 €', '6 000 €', '5 000 €'],
        correctIndex: 1,
        explanation: 'HT = 6 000 / 1,2 = 5 000 €. Dépréciation = 5 000 × 50 % = 2 500 € (D 6817 / C 491).'
      },
      {
        question:
          'Portefeuille de VMP : titre X (coût 10 000, cours 8 500) et titre Y (coût 4 000, cours 5 200). Quelle écriture au 31/12 ?',
        options: [
          'Aucune, car la plus-value de Y (1 200) compense en partie la moins-value de X.',
          'Dotation de 300 € (1 500 − 1 200).',
          'Dotation de 1 500 € et produit latent de 1 200 €.',
          'Dotation de 1 500 € uniquement (D 6866 / C 590).'
        ],
        correctIndex: 3,
        explanation:
          'Évaluation ligne à ligne sans compensation : seule la moins-value latente de X (1 500 €) est constatée ; la plus-value latente de Y est ignorée par prudence.'
      },
      {
        question: 'Le client Gamma, déprécié à hauteur de 3 000 €, est déclaré irrécouvrable (créance 7 200 € TTC). Quelles écritures ?',
        options: [
          'D 654 7 200 / C 416 7 200 et rien d’autre.',
          'D 654 6 000 + D 44571 1 200 / C 416 7 200 ; puis D 491 3 000 / C 781 3 000.',
          'D 491 3 000 + D 654 4 200 / C 416 7 200.',
          'D 654 6 000 + D 44566 1 200 / C 411 7 200.'
        ],
        correctIndex: 1,
        explanation:
          'Perte HT en 654 (6 000), récupération de la TVA collectée en 44571 (1 200), solde du 416 TTC ; puis la dépréciation devenue sans objet est reprise en totalité (D 491 / C 781).'
      }
    ]
  },

  {
    id: 'ch8',
    slug: 'provisions-risques-charges',
    number: 8,
    theme: 'T2',
    themeLabel: 'Thème 2 — Opérations d’inventaire',
    title: 'Provisions pour risques et charges \u0026 provisions réglementées',
    subtitle:
      'Quand une dette future probable doit-elle être constatée dès aujourd’hui ? Les 3 conditions cumulatives, la meilleure estimation et la frontière avec le passif éventuel.',
    estimatedMinutes: 30,
    sourceDocs: [
      'CM n°8 — Opérations d’inventaire : les provisions (Prof. S. Lefrancq)',
      'TD n°8 — Litiges, garanties et provisions',
      'PCG 2025 — Art. 321-1 à 323-13 (passifs)'
    ],
    relatedAccounts: ['14', '145', '15', '151', '1511', '1512', '158', '681', '6815', '781', '7815', '687', '787'],
    introduction:
      'Un salarié licencié attaque l’entreprise aux prud’hommes, un client réclame des dommages-intérêts, des produits vendus sous garantie risquent de revenir en réparation. À la clôture, rien n’est encore payé, mais l’entreprise sait qu’elle devra probablement sortir de l’argent. La provision pour risques et charges permet de constater dès maintenant ce passif dont l’échéance ou le montant est incertain, afin que le résultat de l’exercice supporte la charge qui lui revient.',
    definition:
      'Une provision est un passif dont l’échéance ou le montant n’est pas fixé de façon précise (PCG art. 321-5). Elle est comptabilisée en classe 15 si et seulement si trois conditions CUMULATIVES sont réunies à la date de clôture : 1) l’entité a une obligation (légale, réglementaire, contractuelle ou implicite) envers un tiers ; 2) il est probable ou certain qu’elle provoquera une sortie de ressources (probabilité > 50 %) ; 3) cette sortie se fera sans contrepartie au moins équivalente attendue du tiers. À défaut, il s’agit d’un passif éventuel, simplement mentionné dans l’annexe.',
    simpleExplanation:
      'Vous avez accroché la voiture d’un voisin en décembre et il vous réclame 5 000 €. Votre assureur et votre avocat estiment que vous paierez plutôt 2 000 €. Au 31 décembre, vous n’avez rien payé, mais vous savez que vous devez quelque chose : vous inscrivez une « dette probable » de 2 000 € (et non 5 000 €, qui est seulement ce que réclame le voisin). Si au contraire il n’y a qu’une chance sur cinq d’être condamné, vous ne provisionnez rien : vous le signalez simplement dans une note.',
    accountingMechanism: [
      'Conditions cumulatives à la clôture : obligation existante (fait générateur passé), sortie de ressources probable (> 50 %), sans contrepartie équivalente. Si une seule condition manque (probabilité faible, montant non estimable de manière fiable, obligation future seulement) → PASSIF ÉVENTUEL : information en annexe, aucune écriture.',
      'Évaluation : la provision correspond à la MEILLEURE ESTIMATION de la sortie de ressources nécessaire pour éteindre l’obligation, appuyée sur l’avis d’experts (avocats, conseils juridiques, statistiques de garantie). Ce n’est JAMAIS automatiquement le montant réclamé par la partie adverse.',
      'Constitution : D 6815 (Dotations aux provisions d’exploitation) / C 1511 Provisions pour litiges, ou C 1512 Provisions pour garanties données aux clients, ou C 158 Autres provisions pour charges. Les provisions à caractère financier passent en 6865 ; aucune TVA.',
      'Ajustement à chaque clôture : augmentation par dotation complémentaire ; diminution ou extinction du risque par reprise D 151x / C 7815 (Reprises sur provisions d’exploitation). Lors du dénouement, la charge réelle est enregistrée dans son compte par nature et la provision est intégralement reprise.',
      'Provisions réglementées (classe 14, notamment 145 Amortissements dérogatoires) : elles ne correspondent à aucun risque réel mais résultent de dispositions fiscales. Elles figurent dans les CAPITAUX PROPRES et sont dotées par D 687 / C 14 et reprises par D 14 / C 787.',
      'Ne pas confondre : provision (passif, classe 15) ≠ dépréciation (correction d’actif, comptes 29, 39, 49, 59) ≠ amortissement (consommation d’actif, compte 28).'
    ],
    companyExample: {
      company: 'Imprimerie Saint-Jacques SA',
      context:
        'En novembre N, un ancien salarié saisit le conseil de prud’hommes et réclame 80 000 €. Au 31/12/N, l’avocat de l’entreprise estime la condamnation probable à 30 000 €. Par ailleurs, une PME cliente menace d’un procès que l’avocat juge très peu fondé (probabilité 15 %).',
      steps: [
        'Litige prud’homal : obligation née d’un fait passé (licenciement), sortie probable, sans contrepartie → provision à la meilleure estimation = 30 000 € (pas 80 000 €).',
        'Menace de la PME : probabilité de 15 % < 50 % → aucune provision, simple mention en annexe (passif éventuel).',
        '31/12/N — D 6815 / C 1511 : 30 000 €. Le résultat N supporte la charge probable.',
        'Juin N+1 — Jugement : l’entreprise est condamnée à verser 25 000 €, payés par virement.',
        'Juin N+1 — Enregistrement de l’indemnité versée (charge par nature) pour 25 000 € et reprise intégrale de la provision devenue sans objet : D 1511 / C 7815 : 30 000 €. Impact net N+1 = +5 000 € (surévaluation de N corrigée).'
      ]
    },
    journalEntries: [
      {
        title: 'Constitution de la provision pour litige au 31/12/N',
        rows: [
          { date: '31/12/N', compte: '6815', intitule: 'Dotations aux provisions d’exploitation', debit: 30000, note: 'Meilleure estimation de l’avocat' },
          { date: '31/12/N', compte: '1511', intitule: 'Provisions pour litiges', credit: 30000, note: 'Passif — classe 15' }
        ]
      },
      {
        title: 'Dénouement du litige en N+1',
        rows: [
          { date: '15/06/N+1', compte: '6414', intitule: 'Indemnités et avantages divers (indemnité prud’homale)', debit: 25000, note: 'Charge réelle par nature' },
          { date: '15/06/N+1', compte: '512', intitule: 'Banques', credit: 25000 },
          { date: '15/06/N+1', compte: '1511', intitule: 'Provisions pour litiges', debit: 30000, note: 'Reprise intégrale' },
          { date: '15/06/N+1', compte: '7815', intitule: 'Reprises sur provisions d’exploitation', credit: 30000 }
        ]
      }
    ],
    commonMistakes: [
      'Provisionner le montant réclamé par l’adversaire au lieu de la meilleure estimation des experts.',
      'Provisionner un risque jugé peu probable : il ne s’agit que d’un passif éventuel, mentionné en annexe.',
      'Classer une provision pour risques dans les capitaux propres : seules les provisions réglementées (classe 14) y figurent.',
      'Imputer directement le paiement final sur le compte 1511 sans reprise : la charge réelle doit apparaître par nature et la provision être reprise en 781.',
      'Confondre provision (passif) et dépréciation (correction de valeur d’un actif).'
    ],
    examTraps: [
      'Piège « conditions cumulatives » : il suffit qu’une seule condition manque pour interdire la provision.',
      'Piège « obligation future » : des dépenses de restructuration simplement envisagées ou des pertes d’exploitation futures ne justifient pas de provision.',
      'Piège « 145 » : l’amortissement dérogatoire est une provision réglementée inscrite en capitaux propres, pas une provision pour risques.',
      'Piège « probabilité » : « possible » ≠ « probable » ; seul le probable (> 50 %) entraîne une provision.',
      'Piège « garantie » : une entreprise qui vend avec garantie et dispose de statistiques de retour doit provisionner (1512), même sans réclamation précise à la clôture.'
    ],
    summaryPoints: [
      'Provision = passif à échéance ou montant incertain (classe 15).',
      '3 conditions cumulatives : obligation à la clôture, sortie probable (> 50 %), sans contrepartie.',
      'Sinon : passif éventuel en annexe, sans écriture.',
      'Évaluation : meilleure estimation (avis d’experts), pas la demande adverse.',
      'Dotation 681 / 151x ; reprise 151x / 781 ; provisions réglementées : classe 14, 687 / 787.'
    ],
    ficheSynthetique: {
      rules: [
        'Obligation + sortie probable + sans contrepartie = provision ; sinon annexe.',
        'Montant = meilleure estimation à la clôture.',
        'Réexamen à chaque clôture : dotation complémentaire ou reprise.',
        'Provisions réglementées (14) en capitaux propres.'
      ],
      formulas: [
        'Ajustement = provision nécessaire − provision existante',
        'Impact du dénouement sur le résultat = reprise − charge réelle',
        'Probabilité > 50 % ⇒ provision ; ≤ 50 % ⇒ passif éventuel'
      ],
      mustMemorize: [
        '1511 Provisions pour litiges ; 1512 Provisions pour garanties données aux clients ; 158 Autres provisions pour charges.',
        '6815 Dotations aux provisions d’exploitation ; 7815 Reprises sur provisions d’exploitation.',
        '145 Amortissements dérogatoires (687 / 787).'
      ]
    },
    ficheExpress: {
      reflexes: [
        'Je vérifie les 3 conditions une par une.',
        'Je retiens l’estimation de l’avocat, pas la réclamation.',
        'Au dénouement : charge réelle + reprise totale de la provision.'
      ],
      goldenRule: 'Pas d’obligation probable à la clôture, pas de provision : l’annexe suffit.',
      ultimateTrap: 'Le salarié réclame 80 000 €, l’avocat estime 30 000 € : on provisionne 30 000 € !'
    },
    checkQuestions: [
      {
        question: 'Laquelle de ces situations justifie une provision au 31/12/N ?',
        options: [
          'Un concurrent pourrait éventuellement engager une action, probabilité estimée à 20 %.',
          'L’entreprise prévoit des pertes d’exploitation en N+1.',
          'Un client a assigné l’entreprise en novembre N ; l’avocat estime une condamnation probable de 12 000 €.',
          'L’entreprise envisage de déménager en N+2.'
        ],
        correctIndex: 2,
        explanation:
          'Seule l’assignation crée une obligation existante à la clôture avec une sortie probable sans contrepartie : provision de 12 000 € (D 6815 / C 1511). Les autres cas sont des passifs éventuels ou des charges futures.'
      },
      {
        question: 'Où figurent les amortissements dérogatoires au bilan ?',
        options: [
          'À l’actif, en diminution des immobilisations.',
          'Dans les capitaux propres, en provisions réglementées.',
          'Dans les provisions pour risques et charges.',
          'Dans les dettes fiscales.'
        ],
        correctIndex: 1,
        explanation:
          'Le compte 145 est une provision réglementée (classe 14) inscrite dans les capitaux propres ; il est doté par D 687 et repris par C 787.'
      },
      {
        question:
          'Provision de 20 000 € constituée en N. En N+1, l’entreprise est condamnée à verser 26 000 €. Impact net sur le résultat N+1 ?',
        options: ['−26 000 €', '−6 000 €', '+20 000 €', '0 €'],
        correctIndex: 1,
        explanation: 'Charge réelle 26 000 € et reprise de la provision 20 000 € : impact net = −6 000 €.'
      }
    ]
  },

  {
    id: 'ch9',
    slug: 'stocks-variations',
    number: 9,
    theme: 'T2',
    themeLabel: 'Thème 2 — Opérations d’inventaire',
    title: 'Stocks, variations de stocks \u0026 coût d’achat des marchandises vendues',
    subtitle:
      'Inventaire intermittent : annuler le stock initial, constater le stock final, et comprendre pourquoi un compte 603 créditeur traduit un stockage.',
    estimatedMinutes: 35,
    sourceDocs: [
      'CM n°9 — Opérations d’inventaire : les stocks (Prof. S. Lefrancq)',
      'TD n°9 — Variations de stocks et calcul du CAMV',
      'PCG 2025 — Art. 213-31 et s. (évaluation des stocks)'
    ],
    relatedAccounts: ['31', '32', '35', '355', '37', '391', '397', '601', '602', '607', '6031', '6032', '6037', '713', '7133', '7135', '6817', '7817'],
    introduction:
      'Pendant l’année, une entreprise en inventaire intermittent enregistre ses achats directement en charges (607, 601) sans suivre les entrées et sorties de son entrepôt. À la clôture, ces achats ne correspondent pas à ce qui a été réellement consommé ou vendu : une partie dort encore en stock, et le stock du début d’année a été vendu entre-temps. Les écritures de variation de stocks corrigent ce décalage pour obtenir la vraie consommation de l’exercice.',
    definition:
      'Les stocks sont des actifs détenus pour être vendus dans le cours normal de l’activité, en cours de production ou destinés à être consommés dans la production (classe 3). En inventaire intermittent, le stock n’est mis à jour qu’à la clôture grâce à l’inventaire physique : on annule le stock initial (SI) et on constate le stock final (SF) en contrepartie d’un compte de variation : 603 pour les stocks achetés (charges), 713 pour les stocks produits (produits).',
    simpleExplanation:
      'Votre frigo contient 20 € de nourriture au 1er janvier. Pendant le mois, vous faites 150 € de courses. Au 31, il reste 26 € dans le frigo. Combien avez-vous réellement mangé ? 20 + 150 − 26 = 144 €. Les achats (150) ne disent pas tout : le frigo s’est rempli de 6 €, c’est un « stockage » qui vient diminuer votre consommation réelle. C’est exactement le calcul du coût d’achat des marchandises vendues (CAMV).',
    accountingMechanism: [
      'Stocks ACHETÉS (marchandises 37, matières premières 31, autres approvisionnements 32) : la variation passe en charges, dans les comptes 6037 (marchandises), 6031 (matières premières) ou 6032 (autres approvisionnements).',
      'Stocks PRODUITS (produits finis 355, produits intermédiaires 351, en-cours 33/34) : la variation passe en produits, dans le compte 713 (7135 Variation des stocks de produits ; 7133 Variation des en-cours). On parle de production stockée.',
      'Étape 1 — annulation du stock initial au 31/12 : D 603x (ou D 713) / C 3x pour le montant du SI. Le stock du début d’exercice a été consommé ou vendu.',
      'Étape 2 — constatation du stock final au 31/12 : D 3x / C 603x (ou C 713) pour le montant du SF issu de l’inventaire physique.',
      'Lecture du solde : 603 = SI − SF. Si SF > SI, le 603 est CRÉDITEUR → STOCKAGE, il vient en diminution des achats. Si SI > SF, le 603 est débiteur → déstockage, il s’ajoute aux achats. Inversement, le 713 = SF − SI : créditeur en cas de production stockée, débiteur en cas de déstockage de production.',
      'Dépréciation des stocks : si la valeur actuelle (prix de vente net des frais de commercialisation) est inférieure au coût, D 6817 / C 39x (391 matières, 397 marchandises) ; reprise à la clôture suivante D 39x / C 7817.'
    ],
    companyExample: {
      company: 'Épicerie fine Contrescarpe SAS',
      context:
        'Exercice N : stock initial de marchandises 20 000 € ; achats de marchandises 150 000 € ; stock final selon inventaire 26 000 €. L’atelier de confiserie a par ailleurs un stock de produits finis de 10 000 € au 01/01 et 14 000 € au 31/12. Une partie des marchandises en stock (valeur 3 000 €) ne pourra être vendue que 1 800 € nets.',
      steps: [
        'Annulation du SI de marchandises : D 6037 / C 37 : 20 000 €.',
        'Constatation du SF de marchandises : D 37 / C 6037 : 26 000 €.',
        'Solde du 6037 = 20 000 − 26 000 = −6 000 € → solde créditeur de 6 000 € (stockage).',
        'CAMV = Achats + SI − SF = 150 000 + 20 000 − 26 000 = 144 000 €.',
        'Produits finis : D 7135 / C 355 : 10 000 € puis D 355 / C 7135 : 14 000 € → 713 créditeur de 4 000 € (production stockée, intégrée à la production de l’exercice).',
        'Dépréciation des marchandises : 3 000 − 1 800 = 1 200 € (D 6817 / C 397).'
      ]
    },
    journalEntries: [
      {
        title: 'Variation des stocks de marchandises au 31/12/N',
        rows: [
          { date: '31/12/N', compte: '6037', intitule: 'Variation des stocks de marchandises', debit: 20000, note: 'Annulation du SI' },
          { date: '31/12/N', compte: '37', intitule: 'Stocks de marchandises', credit: 20000 },
          { date: '31/12/N', compte: '37', intitule: 'Stocks de marchandises', debit: 26000, note: 'Constatation du SF' },
          { date: '31/12/N', compte: '6037', intitule: 'Variation des stocks de marchandises', credit: 26000, note: 'Solde créditeur 6 000 = stockage' }
        ]
      },
      {
        title: 'Variation des stocks de produits finis et dépréciation',
        rows: [
          { date: '31/12/N', compte: '7135', intitule: 'Variation des stocks de produits', debit: 10000, note: 'Annulation du SI' },
          { date: '31/12/N', compte: '355', intitule: 'Produits finis', credit: 10000 },
          { date: '31/12/N', compte: '355', intitule: 'Produits finis', debit: 14000, note: 'Constatation du SF' },
          { date: '31/12/N', compte: '7135', intitule: 'Variation des stocks de produits', credit: 14000, note: 'Production stockée 4 000' },
          { date: '31/12/N', compte: '6817', intitule: 'Dotations aux dépréciations des actifs circulants', debit: 1200 },
          { date: '31/12/N', compte: '397', intitule: 'Dépréciations des stocks de marchandises', credit: 1200 }
        ]
      }
    ],
    commonMistakes: [
      'Passer la variation des produits finis en 603 : les stocks produits varient en 713 (compte de produits).',
      'Croire qu’un 603 créditeur est un produit : c’est une charge négative qui diminue les achats (stockage).',
      'Calculer le CAMV comme Achats − SI + SF (inversion des signes).',
      'Ne passer que la différence SF − SI au lieu des deux écritures (annulation du SI et constatation du SF) quand l’énoncé demande les écritures détaillées.',
      'Oublier que le stock final de N devient le stock initial de N+1.'
    ],
    examTraps: [
      'Piège « 603 créditeur » : un solde créditeur du 6037 signifie SF > SI (stockage), il réduit les charges.',
      'Piège « 713 débiteur » : un déstockage de produits finis diminue la production de l’exercice.',
      'Piège « sens des écritures » : SI → crédit du compte de stock ; SF → débit du compte de stock.',
      'Piège « dépréciation » : on compare le coût d’entrée à la valeur actuelle nette de frais de vente, pas au prix de vente brut.',
      'Piège « CAMV et marge » : Marge commerciale = Ventes de marchandises − CAMV, et non Ventes − Achats.'
    ],
    summaryPoints: [
      'Inventaire intermittent : achats en charges pendant l’année, régularisation des stocks à la clôture.',
      'Stocks achetés → 603 (charges) ; stocks produits → 713 (produits).',
      'Annulation du SI : D variation / C 3x ; constatation du SF : D 3x / C variation.',
      '603 créditeur = stockage ; CAMV = Achats + SI − SF.',
      'Dépréciation des stocks : 6817 / 39 ; reprise 39 / 7817.'
    ],
    ficheSynthetique: {
      rules: [
        '603 = SI − SF (charges) ; 713 = SF − SI (produits).',
        'SI annulé au crédit du compte de stock ; SF constaté au débit.',
        'Stocks évalués au coût (achat ou production), dépréciés si la valeur actuelle est inférieure.',
        'SF de N = SI de N+1.'
      ],
      formulas: [
        'CAMV = Achats de marchandises + SI − SF = Achats + 6037',
        'Consommation de matières = Achats de matières + SI − SF',
        'Production stockée (713) = SF − SI de produits',
        'Marge commerciale = Ventes de marchandises − CAMV'
      ],
      mustMemorize: [
        '37 Stocks de marchandises ; 31 Matières premières ; 355 Produits finis.',
        '6037 / 6031 Variation des stocks achetés ; 7135 Variation des stocks de produits.',
        '397 / 391 Dépréciations des stocks.'
      ]
    },
    ficheExpress: {
      reflexes: [
        'Acheté ou fabriqué ? → 603 ou 713.',
        'Deux écritures : j’annule le SI, je constate le SF.',
        'Solde créditeur du 603 → stockage → moins de charges.'
      ],
      goldenRule: 'CAMV = Achats + SI − SF.',
      ultimateTrap: 'Un 6037 créditeur n’est pas un produit : c’est un stockage qui diminue le coût d’achat des marchandises vendues !'
    },
    checkQuestions: [
      {
        question: 'Achats de marchandises 90 000 € ; SI 12 000 € ; SF 18 000 €. Quel est le CAMV ?',
        options: ['84 000 €', '96 000 €', '90 000 €', '120 000 €'],
        correctIndex: 0,
        explanation: 'CAMV = 90 000 + 12 000 − 18 000 = 84 000 € ; le 6037 est créditeur de 6 000 € (stockage).'
      },
      {
        question: 'Que signifie un solde créditeur du compte 6037 en fin d’exercice ?',
        options: [
          'Le stock final est inférieur au stock initial (déstockage).',
          'L’entreprise a réalisé un produit exceptionnel.',
          'Le stock final est supérieur au stock initial (stockage), ce qui réduit les charges.',
          'Une erreur d’écriture, le 6037 ne peut être que débiteur.'
        ],
        correctIndex: 2,
        explanation: '6037 = SI − SF ; s’il est créditeur, SF > SI : l’entreprise a stocké, ce qui vient en diminution des achats.'
      },
      {
        question: 'Comment enregistre-t-on l’annulation d’un stock initial de produits finis de 8 000 € ?',
        options: [
          'D 6037 / C 37 : 8 000 €.',
          'D 355 / C 7135 : 8 000 €.',
          'D 7135 / C 355 : 8 000 €.',
          'D 355 / C 6031 : 8 000 €.'
        ],
        correctIndex: 2,
        explanation: 'Les stocks produits varient en 713 : l’annulation du SI se fait au débit du 7135 et au crédit du compte de stock 355.'
      }
    ]
  },
