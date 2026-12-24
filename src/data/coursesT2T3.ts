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

  {
    id: 'ch10',
    slug: 'regularisations-cessions-pcg2025',
    number: 10,
    theme: 'T2',
    themeLabel: 'Thème 2 — Opérations d’inventaire',
    title: 'Régularisations (CCA, PCA, FNP, FAE) & Cessions d’actifs (Réforme PCG 2025)',
    subtitle:
      'Appliquer la spécialisation des exercices au 31/12 et maîtriser la réforme majeure PCG 2025 : cessions d’immobilisations en 657/757 dans le résultat d’exploitation.',
    estimatedMinutes: 35,
    sourceDocs: [
      'CM 4.2 — Opérations d’inventaire (suite)',
      'Annale CC2 Inventaire 2026 (Q1, Q3, Q4, Q12, Q14, Q16, Q20, Q24, Q26, Q29)',
      'Règlement ANC 2022-06 (PCG 2025)'
    ],
    relatedAccounts: ['486', '487', '4081', '4181', '44586', '44587', '657', '757', '667', '767', '503'],
    introduction:
      'En fin d’exercice, deux grands chantiers achèvent les travaux d’inventaire : (1) rattacher chaque charge et chaque produit au bon exercice grâce aux quatre écritures de régularisation (CCA, PCA, FNP, FAE), et (2) enregistrer correctement les cessions d’immobilisations et de VMP selon la nouvelle architecture du PCG 2025.',
    definition:
      'Les régularisations mettent en œuvre le principe de spécialisation (indépendance) des exercices : on neutralise ce qui concerne N+1 (CCA 486, PCA 487 — toujours HT sans TVA) et on rattache ce qui appartient à N mais n’est pas encore facturé (FNP 4081, FAE 4181 — avec TVA à régulariser 44586/44587). En PCG 2025, les cessions d’immobilisations incorporelles et corporelles utilisent 657 (VCEAC) et 757 (PCEA) en résultat d’exploitation.',
    simpleExplanation:
      'Pour les régularisations, posez une seule question : « La facture est-elle DÉJÀ passée en comptabilité ? » Si OUI (ex. assurance ou loyer payé d’avance) → c’est une CCA (486) ou un PCA (487) : la TVA a déjà été comptabilisée sur la facture, donc on ne remet JAMAIS de TVA ! Si NON (marchandises livrées ou électricité consommée sans facture) → c’est une FNP (4081) ou une FAE (4181) : la TVA n’a pas encore été enregistrée, donc on la passe en compte d’attente (44586/44587). Pour les cessions : une immobilisation sort en 2 écritures (sortie de la VNC en 657 + prix de vente en 757), alors qu’une VMP (classe 5) se vend en 1 seule écriture nette (767 si gain, 667 si perte) !',
    accountingMechanism: [
      'Charges constatées d’avance (CCA — 486, Actif) : Débit 486 / Crédit 6xx pour la quote-part HT appartenant à N+1 (SANS TVA). Contrepassée le 01/01/N+1.',
      'Produits constatés d’avance (PCA — 487, Passif) : Débit 7xx / Crédit 487 pour la quote-part HT appartenant à N+1 (SANS TVA). Cas fréquent en QCM : vente facturée le 27/12 mais biens encore en stock au 31/12.',
      'Charges à payer / Factures non parvenues (FNP — 4081, Passif) : Débit 6xx (HT) + Débit 44586 TVA sur FNP / Crédit 4081 (TTC). (Sans TVA pour intérêts courus sur emprunt en 1688).',
      'Produits à recevoir / Factures à établir (FAE — 4181, Actif) : Débit 4181 (TTC) / Crédit 70x (HT) + Crédit 44587 TVA sur FAE.',
      'Cession d’immobilisation incorporelle ou corporelle (Réforme PCG 2025) : 0) Dotation complémentaire jusqu’à la cession (681/28) ; 1) Sortie : Débit 28 (cumul amort.) + Débit 657 VCEAC (VNC) / Crédit 20 ou 21 (Valeur brute HT) ; 2) Vente : Débit 512 ou 462 (TTC) / Crédit 757 PCEA (HT) + Crédit 44571 (TVA). Les comptes 657 et 757 figurent désormais dans le RÉSULTAT D’EXPLOITATION (suppression des anciens 675/775) !',
      'Cession d’immobilisations financières (26/27) : 2 écritures sans TVA en 667 (VNC) et 767 (Prix de cession). Cession de VMP (503) : 1 seule écriture sans TVA soldant 503 à son prix d’achat et constatant le résultat net en 767 (plus-value) ou 667 (moins-value).'
    ],
    companyExample: {
      company: 'Société Alpha (Annale Inventaire 2026 — Q4 & Q26)',
      context:
        'Alpha a acquis et mis en service le 01/07/N-3 une immobilisation de 240 000 € TTC (= 200 000 € HT), amortie linéairement sur 5 ans (40 000 €/an). Elle la cède le 31/03/N pour 100 000 € HT (120 000 € TTC) réglé au comptant.',
      steps: [
        'Dotation complémentaire en N (3 mois : janv–mars) : 40 000 × 3/12 = 10 000 € (Débit 681 / Crédit 28).',
        'Cumul total des amortissements au 31/03/N : 6 mois (N-3 = 20 000) + 12 mois (N-2 = 40 000) + 12 mois (N-1 = 40 000) + 3 mois (N = 10 000) = 110 000 €.',
        'Valeur Nette Comptable (VNC) sortie du bilan : 200 000 − 110 000 = 90 000 € (Débit 657 VCEAC en exploitation).',
        'Prix de cession HT : 100 000 € (Crédit 757 PCEA en exploitation) + TVA collectée 20 000 € = 120 000 € encaissés en 512.',
        'Résultat net de cession (calculé par différence, jamais dans un compte dédié) : 100 000 − 90 000 = +10 000 € de plus-value nette en résultat d’exploitation.'
      ]
    },
    journalEntries: [
      {
        title: 'Régularisations au 31/12/N : CCA assurance (40 000 €) et FAE vente livrée (120 000 € TTC)',
        rows: [
          { date: '31/12/N', compte: '486', intitule: 'Charges constatées d’avance (4 mois sur 6, sans TVA)', debit: 40000 },
          { date: '31/12/N', compte: '616', intitule: 'Primes d’assurances', credit: 40000 },
          { date: '31/12/N', compte: '4181', intitule: 'Clients — Factures à établir (TTC)', debit: 120000 },
          { date: '31/12/N', compte: '707', intitule: 'Ventes de marchandises (HT)', credit: 100000 },
          { date: '31/12/N', compte: '44587', intitule: 'TVA sur factures à établir', credit: 20000 }
        ]
      },
      {
        title: 'Cession d’immobilisation corporelle le 31/03/N (PCG 2025 — Résultat d’exploitation)',
        rows: [
          { date: '31/03/N', compte: '28', intitule: 'Amortissements des immobilisations (cumul 2,75 ans)', debit: 110000 },
          { date: '31/03/N', compte: '657', intitule: 'VCEAC (VNC — Exploitation PCG 2025)', debit: 90000 },
          { date: '31/03/N', compte: '215', intitule: 'Immobilisations corporelles (Valeur brute HT)', credit: 200000 },
          { date: '31/03/N', compte: '512', intitule: 'Banques (prix TTC encaissé)', debit: 120000 },
          { date: '31/03/N', compte: '757', intitule: 'PCEA (Prix de cession HT — Exploitation PCG 2025)', credit: 100000 },
          { date: '31/03/N', compte: '44571', intitule: 'TVA collectée (20 %)', credit: 20000 }
        ]
      }
    ],
    commonMistakes: [
      'Mettre de la TVA dans une écriture de CCA (486) ou de PCA (487) : la TVA est déjà enregistrée sur la facture initiale !',
      'Retenir les mois consommés en N au lieu des mois appartenant à N+1 lors du calcul d’une CCA ou d’un PCA.',
      'Classer encore les cessions d’immobilisations (657/757) dans le Résultat exceptionnel : depuis le 1er janvier 2025, elles appartiennent au Résultat d’exploitation !',
      'Passer deux écritures (657/757) pour une cession de VMP (503) au lieu d’une seule écriture au résultat net financier (767 ou 667).'
    ],
    examTraps: [
      'Annale Inventaire 2026 Q1 : piéger en créditant « classe 4 - Produits à recevoir » au lieu de « classe 7 - Ventes de marchandises ».',
      'Annale Inventaire 2026 Q20 & Q26 : opposer « présenté en résultat exceptionnel » (FAUX depuis 2025 !) vs « présenté en résultat d’exploitation » (VRAI !).',
      'Annale Inventaire 2026 Q12 : cession de VMP acquises 53 000 € et revendues 55 000 € → Débit 512 (55 000) / Crédit 503 (53 000) + Crédit 767 (2 000).'
    ],
    summaryPoints: [
      'CCA (486) & PCA (487) = facture déjà enregistrée → régularisation HT SANS TVA pour la part N+1.',
      'FNP (4081) & FAE (4181) = facture non encore reçue/émise → régularisation TTC AVEC TVA (44586/44587).',
      'Cession d’immo corporelle/incorporelle (PCG 2025) = 2 écritures en Exploitation (657 VCEAC et 757 PCEA).',
      'Cession de VMP (503) = 1 seule écriture nette en Financier (767 gain / 667 perte), sans TVA.'
    ],
    ficheSynthetique: {
      rules: [
        'Facture déjà passée → 486 CCA (D 486 / C 6xx) ou 487 PCA (D 7xx / C 487), toujours HT sans TVA.',
        'Facture en attente → 4081 FNP (D 6xx + D 44586 / C 4081) ou 4181 FAE (D 4181 / C 7xx + C 44587).',
        'Cession immo incorp./corp. : D 28 + D 657 / C 2x ; puis D 512 / C 757 + C 44571 (Résultat d’exploitation).',
        'Cession VMP : D 512 (+ D 667 si perte) / C 503 (+ C 767 si gain), sans TVA.'
      ],
      formulas: [
        'VNC = Valeur brute HT − Cumul des amortissements (y compris dotation complémentaire de l’année de cession)',
        'Résultat net de cession d’immo = PCEA (757) − VCEAC (657)'
      ],
      mustMemorize: [
        '486 CCA (Actif) / 487 PCA (Passif) = JAMAIS de TVA.',
        '657 VCEAC & 757 PCEA = RÉSULTAT D’EXPLOITATION (PCG 2025).',
        'VMP = 1 écriture nette (767 ou 667), sans TVA.'
      ]
    },
    ficheExpress: {
      reflexes: [
        'Facture déjà comptabilisée ? → CCA/PCA (HT, 0 TVA, quote-part N+1).',
        'Facture pas encore reçue/émise ? → FNP/FAE (avec 44586/44587).',
        'Cession machine → 2 écritures en 657/757 (Exploitation). Cession VMP → 1 écriture nette 767/667.'
      ],
      goldenRule: 'On ne met JAMAIS de TVA sur une CCA (486) ou un PCA (487), mais on la met sur FNP/FAE.',
      ultimateTrap: 'Cocher « Résultat exceptionnel » pour une cession de machine : c’est FAUX depuis la réforme PCG 2025 (c’est en Résultat d’exploitation) !'
    },
    checkQuestions: [
      {
        question: 'Le 27 décembre N, Alpha facture 150 000 € TTC (125 000 € HT) de marchandises encore en stock au 31/12/N. Quelle écriture passer à l’inventaire ?',
        options: [
          'D 707 (150 000) / C 487 PCA (150 000)',
          'D 707 (125 000) / C 487 PCA (125 000)',
          'D 4181 FAE (150 000) / C 707 (125 000) + C 44587 (25 000)',
          'Aucune écriture nécessaire'
        ],
        correctIndex: 1,
        explanation: 'La facture est déjà comptabilisée en N mais la livraison n’a pas eu lieu : on neutralise la vente HT (125 000 €) au débit de 707 par le crédit de 487 PCA, sans toucher à la TVA.'
      },
      {
        question: 'Depuis le PCG 2025, où figure le compte 757 Produits des cessions d’immobilisations corporelles ?',
        options: [
          'En résultat exceptionnel',
          'En résultat d’exploitation',
          'En résultat financier',
          'Au passif du bilan'
        ],
        correctIndex: 1,
        explanation: 'Le règlement ANC 2022-06 (PCG 2025) a transféré les cessions d’immobilisations incorporelles et corporelles (657/757) dans le résultat d’exploitation.'
      },
      {
        question: 'Alpha cède pour 55 000 € des VMP achetées 53 000 €. Quelle est l’écriture correcte ?',
        options: [
          'D 512 (55 000) / C 503 (53 000) + C 767 (2 000)',
          'D 657 (53 000) / C 503 (53 000) puis D 512 (55 000) / C 757 (55 000)',
          'D 512 (55 000) / C 503 (55 000)',
          'D 512 (55 000) / C 757 (2 000) + C 503 (53 000)'
        ],
        correctIndex: 0,
        explanation: 'La cession de VMP s’enregistre en une seule écriture faisant apparaître la plus-value nette au crédit de 767 Produits nets sur cessions de VMP.'
      }
    ]
  },
  {
    id: 'ch11',
    slug: 'tsig-performance-caf',
    number: 11,
    theme: 'T3',
    themeLabel: 'Thème 3 — Analyse financière & Normes IFRS',
    title: 'Analyse de la Performance (TSIG PCG 2025) & Capacité d’Autofinancement (CAF)',
    subtitle:
      'Construire les 9 soldes intermédiaires de gestion selon la recommandation OEC / PCG 2025 et calculer la CAF par les deux méthodes sans tomber dans les pièges.',
    estimatedMinutes: 35,
    sourceDocs: [
      'CM 5.1 — Analyse financière (Performance & CAF)',
      'TD Séances 10–11 — Cas pratiques TSIG & CAF',
      'Annales Partiels 2023, 2024 et 2025 (Q7, Q8, Q9, Q13, Q22, Q25)'
    ],
    relatedAccounts: ['607', '6037', '635', '641', '657', '681', '707', '713', '72', '74', '757', '781'],
    introduction:
      'Le résultat net seul ne dit pas COMMENT l’entreprise gagne ou perd de l’argent : vit-elle de son activité commerciale, d’un coup financier ponctuel ou d’une cession d’actifs ? Le Tableau des Soldes Intermédiaires de Gestion (TSIG) décompose la formation du résultat en cascade, et la CAF mesure la trésorerie potentielle générée par l’activité.',
    definition:
      'Le TSIG (désormais régi par une recommandation de l’OEC après la suppression provisoire de l’art. 842-1 du PCG) présente 9 soldes successifs : Marge commerciale, Production de l’exercice, Valeur ajoutée (VA), Excédent Brut d’Exploitation (EBE), Résultat d’exploitation (REX), Résultat courant avant impôts (RCAI), Résultat exceptionnel et Résultat net. La Capacité d’Autofinancement (CAF) représente l’excédent des produits encaissables sur les charges décaissables (hors cessions d’immobilisations).',
    simpleExplanation:
      'Pensez au TSIG comme à un entonnoir qui filtre votre chiffre d’affaires étage par étage : d’abord on retire ce qu’on a acheté aux fournisseurs (il reste la Valeur Ajoutée, la richesse créée par l’entreprise) ; ensuite on paie l’État (impôts locaux 63) et les salariés (64), il reste l’EBE (le cash brut opérationnel, cousin normalisé de l’EBITDA) ; ensuite on retire l’usure des machines (dotations 681) et on intègre les cessions 657/757 pour avoir le REX ; enfin on ajoute le financier, l’exceptionnel et l’IS pour obtenir le Résultat Net. La CAF, elle, répond à une question simple : « Combien de trésorerie potentielle mon activité m’a-t-elle vraiment fabriquée cette année ? »',
    accountingMechanism: [
      'Marge commerciale = Ventes de marchandises (707) − CAMV (Achats 607 + Variation stock 6037 [SI − SF]).',
      'Production de l’exercice = Production vendue (701–706) + Production stockée (713 [SF − SI]) + Production immobilisée (72).',
      'Valeur Ajoutée (VA) = Marge commerciale + Production de l’exercice − Consommations de l’exercice en provenance des tiers (Achats MP ± var. stock MP + Autres achats et charges externes 604–606, 61, 62).',
      'EBE = VA + Subventions d’exploitation (74) − Impôts et taxes (63) − Charges de personnel (64). Indicateur roi indépendant de la politique d’amortissement, de provision et de financement (équivalent normalisé de l’EBITDA).',
      'Résultat d’exploitation (REX — PCG 2025) = EBE + Reprises/transferts expl. (781) + Autres produits (75) + PCEA immos incorp./corp. (757) − Dotations expl. (681) − Autres charges (65) − VCEAC immos incorp./corp. (657).',
      'RCAI = REX + Résultat financier (Produits financiers 76/786 − Charges financières 66/686). Résultat exceptionnel = restreint depuis 2025 aux événements majeurs ET inhabituels + écritures fiscales (687/787). Résultat net = RCAI + Résultat exceptionnel − Participation (691) − IS (695).',
      'CAF méthode additive (depuis le RN) = RN + DADP (681, 686, 687) − RADP (781, 786, 787) + VCEAC (657, 6671/2) − PCEA (757, 7671/2). CAF méthode soustractive (depuis l’EBE) = EBE + autres produits encaissables (hors cessions d’immos) − autres charges décaissables (hors cessions d’immos) − Participation − IS. Les deux méthodes donnent TOUJOURS le même montant exact ! Autofinancement = CAF − Dividendes distribués.'
    ],
    companyExample: {
      company: 'Entreprise industrielle Alpha (Partiel 2025 — Q7 & Q8)',
      context:
        'Données en k€ : Ventes de marchandises = 4 000 ; Achats de marchandises = 2 500 ; Variation de stock de marchandises = (300) [créditeur = stockage] ; Production vendue = 1 000 ; Production stockée = 200 ; Production immobilisée = 40.',
      steps: [
        'Chiffre d’affaires (CA) = Ventes de marchandises + Production vendue = 4 000 + 1 000 = 5 000 k€ (ni production stockée ni immobilisée dans le CA !).',
        'CAMV = Achats (2 500) + Variation 6037 (−300) = 2 200 k€.',
        'Marge commerciale = 4 000 − 2 200 = 1 800 k€.',
        'Production de l’exercice = 1 000 + 200 + 40 = 1 240 k€.',
        'Pour la CAF : si RN = 10 000 €, DADP = 1 500 € et Loyers = 550 € → CAF = 10 000 + 1 500 = 11 500 € (on ne réintègre PAS les loyers déjà déduits !).'
      ]
    },
    journalEntries: [],
    commonMistakes: [
      'Ré-additionner les éléments introduits par le mot « dont » (ex. Production de 75 000 € dont 15 000 € de production stockée : les 15 000 € sont DÉJÀ dans les 75 000 € !).',
      'Réintégrer une charge décaissable (loyer, salaire, impôt sur les bénéfices) dans la CAF additive : ces charges sont déjà normalement déduites dans le résultat net.',
      'Croire que la CAF est égale à la trésorerie encaissée : c’est une trésorerie POTENTIELLE (avant prise en compte des décalages clients/fournisseurs du BFR).',
      'Appliquer des retraitements (crédit-bail, intérim) dans le TSIG : aucun retraitement du TSIG n’est pratiqué en L1 Sorbonne.'
    ],
    examTraps: [
      'Partiel 2025 Q13 : piège lexical « produits décaissables et charges encaissables » (inversé !) au lieu de « produits encaissables et charges décaissables ».',
      'Partiel 2025 Q9 : l’EBE est un SOLDE (en euros), pas un ratio ! Et il est indépendant des dotations aux amortissements.',
      'Partiel 2023 Q22 : piège du « dont » sur la production de l’exercice pour calculer la Valeur Ajoutée.',
      'Ne pas oublier que les cessions de VMP (6673/7673) RESTENT dans la CAF (seules les cessions d’immobilisations en sont exclues).'
    ],
    summaryPoints: [
      'EBE = VA + Subventions (74) − Impôts & taxes (63) − Personnel (64) : indicateur clé normalisé équivalent à l’EBITDA.',
      'REX (PCG 2025) intègre désormais 757 PCEA et 657 VCEAC.',
      'CAF additive (depuis RN) = CAF soustractive (depuis EBE) : toujours rigoureusement identiques.',
      'Autofinancement = CAF − Dividendes distribués.'
    ],
    ficheSynthetique: {
      rules: [
        'Aucun retraitement crédit-bail/intérim dans le TSIG en L1 Sorbonne.',
        'Productivité du personnel = VA / Effectif ; Coefficient de capital = Immos brutes expl. / VA ; Poids frais financiers = Frais financiers / EBE.',
        'La CAF exclut les charges/produits calculés (68/78) et les cessions d’immobilisations (657/757/6671/7671).'
      ],
      formulas: [
        'VA = Marge commerciale + Production de l’exercice − Consommations des tiers',
        'EBE = VA + 74 − 63 − 64',
        'CAF = RN + DADP − RADP + VCEAC − PCEA',
        'Autofinancement = CAF − Dividendes'
      ],
      mustMemorize: [
        'Art. 842-1 PCG supprimé → TSIG régi par la recommandation OEC.',
        'Ne jamais réintégrer les loyers ou l’IS dans la CAF additive !',
        'La CAF est un facteur d’augmentation du Fonds de Roulement (FR).'
      ]
    },
    ficheExpress: {
      reflexes: [
        'Repérer le mot « dont » → ne jamais additionner deux fois !',
        'CAF additive : RN + 68 − 78 + 657 − 757 (touchez uniquement aux calculés et aux cessions d’immos).',
        'EBE = performance opérationnelle brute indépendante des amortissements et de la dette.'
      ],
      goldenRule: 'CAF = Produits encaissables − Charges décaissables (hors cessions d’immobilisations) = même résultat par EBE ou par RN.',
      ultimateTrap: 'Lire trop vite « produits décaissables et charges encaissables » ou ajouter l’IS au résultat net dans la CAF !'
    },
    checkQuestions: [
      {
        question: 'Marge commerciale = 725 000 €, Production de l’exercice = 75 000 € (dont 15 000 € de production stockée), Consommations des tiers = 60 000 €. Quelle est la Valeur Ajoutée ?',
        options: ['780 000 €', '755 000 €', '740 000 €', '725 000 €'],
        correctIndex: 2,
        explanation: 'Les 15 000 € de production stockée sont déjà inclus (« dont ») dans les 75 000 €. Donc VA = 725 000 + 75 000 − 60 000 = 740 000 €.'
      },
      {
        question: 'RN = 24 000 €, DADP = 4 000 €, IS = 6 000 € (aucune reprise ni cession). Quelle est la CAF ?',
        options: ['28 000 €', '34 000 €', '22 000 €', '20 000 €'],
        correctIndex: 0,
        explanation: 'L’IS (6 000 €) est une charge décaissable déjà soustraite dans le RN. On réintègre uniquement les DADP : CAF = 24 000 + 4 000 = 28 000 €.'
      },
      {
        question: 'Quelle affirmation sur l’EBE est exacte ?',
        options: [
          'L’EBE est un ratio financier exprimé en pourcentage.',
          'L’EBE est fortement affecté par le choix entre amortissement linéaire et dégressif.',
          'L’EBE est le solde français normalisé le plus proche de l’EBITDA.',
          'L’EBE se calcule en retranchant les dotations aux amortissements de la VA.'
        ],
        correctIndex: 2,
        explanation: 'L’EBE est un solde intermédiaire normalisé (en €), indépendant des dotations aux amortissements et de la structure financière, équivalent français de l’EBITDA.'
      }
    ]
  },
  {
    id: 'ch12',
    slug: 'bilans-financier-fonctionnel-ratios',
    number: 12,
    theme: 'T3',
    themeLabel: 'Thème 3 — Analyse financière & Normes IFRS',
    title: 'Analyse du Bilan (Financier vs Fonctionnel), FR, BFR, ST & Ratios Bancaires',
    subtitle:
      'Maîtriser les deux approches du bilan enseignées à Paris 1, l’identité FR − BFR = ST, les délais de rotation sur 360 jours et la cotation Banque de France.',
    estimatedMinutes: 35,
    sourceDocs: [
      'CM 5.2 — Analyse financière (Structure du bilan & Trésorerie)',
      'Rapports financiers réels : Voyageurs du Monde 2025 & Desjoyaux',
      'Annales Partiels 2022–2025 (Q6, Q10, Q11, Q12, Q14, Q23, Q24)'
    ],
    relatedAccounts: ['101', '151', '164', '28', '37', '401', '411', '486', '487', '503', '512'],
    introduction:
      'Une entreprise rentable peut faire faillite du jour au lendemain si elle se trouve en cessation de paiements (incapacité de faire face au passif exigible avec son actif disponible). L’analyse du bilan permet de diagnostiquer l’équilibre financier entre emplois et ressources.',
    definition:
      'Deux grilles de lecture du bilan coexistent au programme de Paris 1 : (1) le Bilan financier (par liquidité), établi en VALEURS NETTES en classant actifs et passifs par maturité résiduelle (> 1 an vs < 1 an) ; (2) le Bilan fonctionnel, établi en VALEURS BRUTES par cycles économiques (sans retraitement du crédit-bail). Dans les deux approches : FR − BFR = ST (Solde de Trésorerie).',
    simpleExplanation:
      'Imaginez trois réservoirs : le FR (Fonds de Roulement) est votre matelas de ressources longues restantes après avoir payé vos immobilisations ; le BFR (Besoin en Fonds de Roulement) est l’argent immobilisé dans votre cycle quotidien (stocks + clients qui n’ont pas encore payé − fournisseurs que vous n’avez pas encore payés) ; enfin, le ST (Solde de Trésorerie = FR − BFR) est ce qui reste en banque (ou votre découvert si le BFR dépasse le FR !). Dans certains secteurs (grande distribution, voyagistes comme Voyageurs du Monde), les clients paient d’avance (PCA) alors que les fournisseurs sont payés plus tard : le BFR est NÉGATIF, c’est une ressource gratuite !',
    accountingMechanism: [
      'Bilan financier (par liquidité — VALEURS NETTES) : FR = (Capitaux propres + Provisions > 1 an + Dettes > 1 an) − Immobilisations nettes. Attention : la part à MOINS D’UN AN des emprunts quitte les ressources longues pour aller au passif CT !',
      'Bilan fonctionnel (par cycles — VALEURS BRUTES) : FR = (Capitaux propres + TOTAL des Amortissements & Dépréciations de tout l’actif + Provisions totales + Emprunts hors CBC) − Immobilisations brutes. Aucun éclatement +1/-1 an et aucun retraitement du crédit-bail.',
      'BFR = BFRE (Exploitation : Stocks + Clients + Avances versées + CCA expl. − Fournisseurs − Dettes fisc./soc. expl. − Avances reçues − PCA expl.) + BFRHE (Hors exploitation : dont Dettes sur immos, IS, ECA/ECP).',
      'Équation fondamentale vérifiable des deux côtés : ST = FR − BFR = (VMP + Disponibilités) − Concours bancaires courants (CBC / découverts).',
      'Ratios de rotation (base 360 jours — attention HT vs TTC !) : Poids du BFRE = (BFRE / CA HT) × 360 ; Délai clients = (Clients bruts / CA TTC) × 360 ; Délai fournisseurs = (Fournisseurs / Achats TTC hors var. stocks) × 360 ; Rotation stocks = (Stock / Coût d’achat ou production HT) × 360.',
      'Normes bancaires & Cotation : FR > 0 ; Dettes totales / Capitaux propres ≤ 2 ; Dettes MLT / CAF ≤ 3. Sources : SFAF, CFA Institute, Liasse fiscale, URD (sociétés cotées), bases ERICA (comptes consolidés) vs BACH (comptes individuels non consolidés). Cotation Banque de France = Cote d’activité (lettre A à N selon le CA) + Cote de crédit (1+ à 8 sur un horizon de 3 ans).'
    ],
    companyExample: {
      company: 'Cas Partiel Sorbonne (Vision Liquidité) & Voyageurs du Monde',
      context:
        'Capitaux permanents = 90 000 € (dont une dette financière à moins d’un an de 15 000 €). Actifs immobilisés nets = 67 000 €. Par ailleurs, FR = 500 et ST = 100.',
      steps: [
        'En vision liquidité, on retire la dette à moins d’un an des ressources longues : 90 000 − 15 000 = 75 000 €.',
        'FR (liquidité) = 75 000 − 67 000 = 8 000 € (alors que 90 000 − 67 000 = 23 000 € serait le piège sans reclassement).',
        'Si FR = 500 et ST = 100 : comme FR − BFR = ST, on trouve BFR = FR − ST = 500 − 100 = 400 (structure saine : le FR couvre totalement le BFR).',
        'Si le CA croît fortement, le BFRE croît proportionnellement au CA : l’objectif n’est pas de garder un BFRE fixe en euros, mais un ratio BFRE / CA × 360 stable !'
      ]
    },
    journalEntries: [],
    commonMistakes: [
      'Écrire FR + BFR = ST au lieu de FR − BFR = ST.',
      'Oublier de retrancher la part à moins d’un an des emprunts en vision liquidité.',
      'Utiliser le CA HT au lieu du CA TTC pour le délai de règlement clients (les créances 411 au bilan sont TTC !).',
      'Croire qu’en période de forte croissance il faut maintenir un BFRE stable en valeur absolue (il doit rester stable en jours de CA).'
    ],
    examTraps: [
      'Partiel 2023 Q23 & 2022 Q18 : « dont une dette à moins d’un an de 15 000 € » dans les capitaux permanents pour piéger le calcul du FR liquidité.',
      'Partiel 2025 Q10 : « financer la TOTALITÉ des besoins courants par des ressources longues » = FAUX (seule la PARTIE STABLE des besoins courants doit l’être).',
      'Partiel 2023 Q24 : réduire les délais fournisseurs ou écouler les stocks plus lentement AUGMENTE le BFR donc DÉGRADE la trésorerie.'
    ],
    summaryPoints: [
      'Bilan financier = valeurs NETTES, maturité résiduelle (> 1 an / < 1 an). Bilan fonctionnel = valeurs BRUTES, cycles économiques.',
      'FR − BFR = ST = Trésorerie active (VMP + Dispo) − Trésorerie passive (CBC).',
      'Clients et Fournisseurs se rapportent au CA TTC / Achats TTC (× 360 jours).',
      'Normes bancaires : FR > 0, Dettes / CP ≤ 2, Dettes MLT / CAF ≤ 3. Cotation BdF : lettre A–N + chiffre 1+ à 8 (3 ans).'
    ],
    ficheSynthetique: {
      rules: [
        'Bilan fonctionnel : amortissements et dépréciations de tout l’actif ajoutés aux ressources stables ; CBC en trésorerie passive.',
        'Bilan financier : valeurs nettes ; part < 1 an des emprunts et provisions basculée au passif CT.',
        'ERICA = bilans consolidés ; BACH = bilans individuels non consolidés.'
      ],
      formulas: [
        'FR − BFR = ST = (VMP + Dispo) − CBC',
        'Délai clients = (Clients / CA TTC) × 360 ; Délai fournisseurs = (Fournisseurs / Achats TTC) × 360',
        'Dettes totales / CP ≤ 2 ; Dettes MLT / CAF ≤ 3'
      ],
      mustMemorize: [
        'Cotation BdF = Cote d’activité (A–N) + Cote de crédit (1+ à 8, horizon 3 ans).',
        'BFR négatif (ex. Voyageurs du Monde) = ressource en fonds de roulement.',
        'Baisse délai clients → baisse BFR → hausse ST. Baisse délai fournisseurs → hausse BFR → baisse ST.'
      ]
    },
    ficheExpress: {
      reflexes: [
        'Lire « vision liquidité » → sortir la dette < 1 an des ressources stables !',
        'Clients/Fournisseurs sont TTC au bilan → diviser par CA TTC / Achats TTC.',
        'Vérifier toujours les signes dans ST = FR − BFR (surtout si BFR < 0).'
      ],
      goldenRule: 'FR − BFR = ST (Solde de Trésorerie) = (VMP + Disponibilités) − Découverts (CBC).',
      ultimateTrap: 'Confondre FR + BFR = ST ou oublier de retirer la dette < 1 an en approche liquidité !'
    },
    checkQuestions: [
      {
        question: 'Si FR = 500 et ST = 100, quel est le BFR ?',
        options: ['600', '400', '−400', '500'],
        correctIndex: 1,
        explanation: 'FR − BFR = ST donc BFR = FR − ST = 500 − 100 = 400.'
      },
      {
        question: 'Laquelle de ces évolutions DÉGRADE la trésorerie (ST) ?',
        options: [
          'Une augmentation de capital en numéraire',
          'Une réduction du délai de règlement accordé aux clients',
          'Une réduction des délais de paiement accordés par les fournisseurs',
          'Un écoulement plus rapide des stocks'
        ],
        correctIndex: 2,
        explanation: 'Payer les fournisseurs plus vite réduit les dettes fournisseurs, ce qui augmente le BFR et diminue d’autant la trésorerie (ST = FR − BFR).'
      },
      {
        question: 'De quoi est composée la cotation Banque de France ?',
        options: [
          'D’une note unique de AAA à D',
          'D’une cote d’activité (lettre A à N) et d’une cote de crédit (1+ à 8 sur 3 ans)',
          'Du seul ratio Dettes / Capitaux propres',
          'De l’avis de la SFAF et du CFA Institute'
        ],
        correctIndex: 1,
        explanation: 'La cotation BdF associe une cote d’activité (chiffre d’affaires, lettres A à N) et une cote de crédit (capacité à honorer les engagements à 3 ans, 1+ à 8).'
      }
    ]
  },
  {
    id: 'ch13',
    slug: 'normes-internationales-ifrs',
    number: 13,
    theme: 'T3',
    themeLabel: 'Thème 3 — Analyse financière & Normes IFRS',
    title: 'Les Normes Comptables Internationales (IFRS) — CM n°12 Complet',
    subtitle:
      'Gouvernance IASB/IFRS Foundation, homologation UE (EFRAG), champ d’application en France, Cadre conceptuel, Juste valeur, OCI et les 5 états financiers IFRS.',
    estimatedMinutes: 40,
    sourceDocs: [
      'CM n°12 — Transcription intégrale (analyse financiere 2.2.odt)',
      'Annales Partiels 2022, 2023, 2024 et 2025 (Q23, Q26–Q30)'
    ],
    relatedAccounts: ['101', '120', '207'],
    introduction:
      'Les normes IFRS représentent à elles seules environ 5 questions sur 30 au partiel final ! Elles ne constituent pas un « autre plan comptable » mais une philosophie radicalement différente de la comptabilité française, centrée sur l’information des investisseurs de marché.',
    definition:
      'Les normes IFRS (International Financial Reporting Standards, incluant les anciennes normes IAS antérieures à 2001) sont un corpus d’environ 40 normes fondées sur des principes (principles-based), sans plan de comptes numéroté, élaborées par l’IASB (au sein de l’IFRS Foundation) selon un processus public (due process).',
    simpleExplanation:
      'La comptabilité française (PCG) a été bâtie pour protéger les créanciers et calculer l’impôt : elle privilégie le coût historique et une prudence asymétrique (on anticipe les pertes, jamais les gains latents). Les IFRS ont été bâties pour les investisseurs boursiers : elles veulent montrer la valeur économique actuelle du patrimoine (juste valeur pour certains actifs, absence d’amortissement du goodwill) et une prudence réduite à la neutralité.',
    accountingMechanism: [
      'Les 3 conceptions historiques (Jacques Richard) : (1) Statique (XIXe s., créanciers, valeur liquidative) ; (2) Dynamique (Schmalenbach, coût historique, compte de résultat central, résultat moniste = modèle français PCG) ; (3) Actuarielle / futuristique (flux futurs actualisés, bilan central, goodwill non amorti = modèle IFRS).',
      'Clean surplus vs Dirty surplus : en IFRS, certaines variations de juste valeur ne passent pas par le résultat net mais directement en capitaux propres via les Autres Éléments du Résultat Global (OCI — Other Comprehensive Income) = dirty surplus. Résultat global (Comprehensive Income) = Résultat net + OCI (les dividendes n’entrent JAMAIS dans le résultat global).',
      'Gouvernance de l’IFRS Foundation : Monitoring Board (autorités publiques de marché : SEC, IOSCO, Commission UE…) → Trustees (gouvernance/financement, NE rédigent PAS les normes !) → 2 Boards indépendants : IASB (14 membres à temps plein, quotas géographiques + compétence, aucune autre activité sauf enseignement) et ISSB (durabilité, Emmanuel Faber) + IFRIC (interprétations obligatoires).',
      'Due Process 100 % public (légitimité technique et processuelle, à l’opposé de l’ANC dont la légitimité est étatique et non publique) : Agenda Consultation (5 ans) → Discussion Paper (DP) → Exposure Draft (ED) soumis à Comment Letters publiques → vote.',
      'Homologation européenne (Endorsement) : une norme IASB N’EST PAS applicable d’office dans l’UE ! Elle requiert l’avis de l’EFRAG, la proposition de la Commission, le contrôle du Parlement et du Conseil, puis la publication au JOUE. (Attention à l’organisme fictif « ANCUE » inventé dans les QCM !).',
      'Champ d’application en FRANCE (piège majeur) : (a) Comptes sociaux / individuels = PCG OBLIGATOIRE, IFRS STRICTEMENT INTERDITES ! (b) Comptes consolidés des sociétés cotées sur un marché réglementé (Euronext) = IFRS OBLIGATOIRES (depuis 2005, Règlement CE 1606/2002). (c) Comptes consolidés des groupes non cotés ou cotés sur Euronext Growth/Access = IFRS OPTIONNELLES.',
      'Cadre conceptuel IFRS : 2 qualités fondamentales = Pertinence (Relevance, au premier rang, avec Matérialité) et Fidélité (Exhaustivité, Neutralité, Absence d’erreur) ; 4 qualités auxiliaires = Comparabilité, Vérifiabilité, Rapidité, Compréhensibilité ; Contrainte de coût. Prudence IFRS = neutralité (non asymétrique).',
      'Juste valeur (Fair Value) : prix d’échange dans une transaction normale entre parties indépendantes et informées. Critiquée comme procyclique lors de la crise de 2008. ATTENTION : TOUS les actifs ne sont PAS à la juste valeur en IFRS (obligatoire pour produits agricoles et certains instruments financiers ; optionnelle pour immeubles de placement ; rare pour immos corporelles ; les stocks restent au coût !).',
      'Les 5 États financiers IFRS : (1) État de la situation financière (bilan distinguant Non courant > 1 an et Courant < 1 an) ; (2) État du résultat net et des OCI (RUBRIQUE EXCEPTIONNELLE STRICTEMENT INTERDITE ! Évolution IFRS 18 au 01/01/2027) ; (3) Tableau de variation des capitaux propres ; (4) Tableau des flux de trésorerie (3 flux : Activité, Investissement, Financement — jamais « tableau de variation de trésorerie ») ; (5) Notes annexes.'
    ],
    companyExample: {
      company: 'Groupe coté sur Euronext Paris (ex. LVMH ou Unibail-Rodamco-Westfield)',
      context:
        'Obligations de publication d’une société mère française cotée sur le marché réglementé d’Euronext Paris.',
      steps: [
        'Pour ses comptes individuels (sociaux) déposés au greffe et servant au calcul de l’IS : elle DOIT appliquer le PCG français (IFRS interdites).',
        'Pour ses comptes consolidés publiés dans son URD : elle DOIT appliquer les IFRS telles qu’adoptées par l’Union européenne (après avis EFRAG et publication JOUE).',
        'Ses immeubles de placement (cas Unibail) peuvent être évalués à la juste valeur sur option, tandis que ses stocks restent évalués au coût historique (plus faible du coût et de la valeur nette de réalisation).'
      ]
    },
    journalEntries: [],
    commonMistakes: [
      'Croire que les IFRS sont autorisées (ou facultatives) pour les comptes sociaux individuels en France : elles y sont STRICTEMENT INTERDITES.',
      'Croire que TOUS les actifs sont évalués à la juste valeur en IFRS : c’est faux, le coût historique reste majoritaire pour de nombreux postes.',
      'Confondre les rôles : les Trustees ne rédigent pas les normes (c’est l’IASB), et les membres de l’IASB ne représentent pas les États (ils sont indépendants).',
      'Croire qu’il existe un résultat exceptionnel ou un plan de comptes numéroté en IFRS.'
    ],
    examTraps: [
      'Partiel 2023 Q26 & 2024 Q5 : piège de l’organisme fictif « Autorité des normes comptables de l’Union européenne (ANCUE) » → FAUX !',
      'Partiel 2022 Q16 : marché RÉGLEMENTÉ (Euronext → IFRS obligatoires en consolidé) vs marché régulé / Euronext Growth (IFRS optionnelles).',
      'Partiel 2025 Q23 : l’ANC française a bien désormais compétence sur le reporting de durabilité (Commission durabilité), et « tous les actifs sont à la juste valeur » est FAUX.'
    ],
    summaryPoints: [
      'En France : Social = PCG obligatoire (IFRS interdites) ; Consolidé coté marché réglementé = IFRS obligatoires ; Consolidé non coté = IFRS optionnelles.',
      'Gouvernance : Monitoring Board → Trustees → IASB (14 membres indépendants, due process public) + ISSB ; Homologation UE via EFRAG + JOUE.',
      'Cadre conceptuel : Pertinence au 1er rang + Fidélité ; Prudence = neutralité (non asymétrique).',
      '5 états IFRS : Situation financière (courant/non courant), Résultat global (RN + OCI, sans exceptionnel), Variation des CP, Flux de trésorerie (Activité/Investissement/Financement), Notes.'
    ],
    ficheSynthetique: {
      rules: [
        'IAS (avant 2001) et IFRS (après 2001) ont exactement la même valeur normative.',
        'IFRS non appliquées aux États-Unis (US GAAP).',
        '3 conceptions (J. Richard) : Statique, Dynamique (PCG), Actuarielle (IFRS).'
      ],
      formulas: [
        'Résultat global (Comprehensive Income) = Résultat net + OCI (hors dividendes et apports en capital)'
      ],
      mustMemorize: [
        'Comptes sociaux français = IFRS INTERDITES.',
        'Endorsement UE obligatoire (EFRAG → Commission → Parlement/Conseil → JOUE).',
        'Aucun résultat exceptionnel et aucun plan de comptes numéroté en IFRS.'
      ]
    },
    ficheExpress: {
      reflexes: [
        'Voir « comptes sociaux » + « IFRS » → TOUJOURS FAUX (interdites en France).',
        'Voir « tous les actifs à la juste valeur » → TOUJOURS FAUX.',
        'Voir « ANCUE » ou « Trustees rédigent les normes » ou « résultat exceptionnel en IFRS » → TOUJOURS FAUX.'
      ],
      goldenRule: 'IFRS = IASB indépendant + due process public + endorsement UE (EFRAG) + Pertinence + Dirty surplus (OCI) + interdites en social français.',
      ultimateTrap: 'Confondre « facultative en comptes sociaux » (FAUX : interdites !) et « facultative en comptes consolidés non cotés » (VRAI !).'
    },
    checkQuestions: [
      {
        question: 'En France, quelle est la règle concernant l’utilisation des normes IFRS dans les comptes sociaux (individuels) ?',
        options: [
          'Elles sont obligatoires pour les grandes sociétés cotées.',
          'Elles sont facultatives sur option irrévocable.',
          'Elles sont strictement interdites (le PCG est obligatoire).',
          'Elles sont autorisées sur accord de l’EFRAG.'
        ],
        correctIndex: 2,
        explanation: 'En France, les comptes sociaux individuels relèvent obligatoirement du PCG (Règlement 2014-03) : les IFRS y sont interdites.'
      },
      {
        question: 'Une norme adoptée par l’IASB devient-elle immédiatement applicable dans l’Union européenne ?',
        options: [
          'Oui, dès sa publication par l’IASB.',
          'Non, elle doit d’abord être homologuée dans le droit européen (processus d’endorsement après avis de l’EFRAG et publication au JOUE).',
          'Non, elle doit être votée par l’ANCUE.',
          'Oui, mais uniquement pour les sociétés du CAC 40.'
        ],
        correctIndex: 1,
        explanation: 'L’UE applique un mécanisme souverain d’homologation (endorsement) associant l’EFRAG, la Commission, le Parlement et le Conseil avant publication au JOUE.'
      },
      {
        question: 'Quelles sont les trois conceptions historiques de la comptabilité enseignées en CM n°12 (Jacques Richard) ?',
        options: [
          'Libérale, fiscale et écologique',
          'Statique, dynamique et actuarielle',
          'Monétaire, bancaire et boursière',
          'Française, américaine et chinoise'
        ],
        correctIndex: 1,
        explanation: 'Le cours présente les 3 conceptions historiques : Statique (XIXe, créanciers), Dynamique (Schmalenbach / PCG) et Actuarielle (IFRS).'
      }
    ]
  }
];

export const SYLLABUS_MAP: SyllabusMapItem[] = [
  { theme: 'T1', notion: 'Bilan, Compte de résultat, Partie double, Règle SMS & 10 Principes', status: 'Indispensable', detail: 'Fondation testée systématiquement au CC1 et au partiel final.', sourceRef: 'CM 1 & 2.1, TD 1' },
  { theme: 'T1', notion: 'TVA (20 %, neutre, 44566/44562/44571/44551) & Opérations sans TVA', status: 'Indispensable', detail: 'Passage TTC → HT (÷1,2) sans calculatrice incontournable.', sourceRef: 'CM 2.1, TD 2–4, CC1 2026' },
  { theme: 'T1', notion: 'Achats, Ventes, Immobilisations vs Charges & RRR (sur facture vs 609/709)', status: 'Indispensable', detail: 'Distinction nette entre réduction sur facture (net commercial) et avoir.', sourceRef: 'CM 2.1–2.2, Cas Alpha' },
  { theme: 'T1', notion: 'Emprunts (In fine, Amort. constant, Annuités constantes) & Affacturage', status: 'Indispensable', detail: 'L’affacturage (6225 + TVA / 661 sans TVA) remplace l’escompte.', sourceRef: 'CM 2.2, CC1 2026 Q10/18/19/24' },
  { theme: 'T1', notion: 'Portefeuille titres (261, 273 TIAP, 272 Obligations, 503 VMP) & Frais', status: 'Indispensable', detail: 'Option irrévocable sur les frais d’achat (coût d’entrée ou 627).', sourceRef: 'CM 2.2, CC1 2026 Q1/11/25' },
  { theme: 'T1', notion: 'Salaires de base (641 brut, 645 patronales, 431 organismes, 512 net)', status: 'Secondaire', detail: 'Schéma simple vu en TD 1, 2 et 4 (pas de bulletins complexes ni PAS).', sourceRef: 'TD 1, TD 2, Séance 4' },
  { theme: 'T1', notion: 'Escompte financier (665/765) & Effets de commerce (EAR/EAP 413/403)', status: 'Hors programme', detail: 'Explicitement écartés en CM 3 par le Pr Lefrancq (présents uniquement dans d’anciennes annales).', sourceRef: 'Transcription CM 3' },
  { theme: 'T1', notion: 'Emballages consignés & Acomptes sur commandes (écritures)', status: 'Hors programme', detail: 'Non traités en écritures de L1 (les acomptes réapparaissent uniquement dans le BFRE en T3).', sourceRef: 'Transcription CM 4' },
  { theme: 'T2', notion: 'Amortissements Linéaire (mise en service, 360j) & Dégressif (1er mois achat, CGI)', status: 'Indispensable', detail: 'Coefficients 1,25 / 1,75 / 2,25, bascule linéaire et actifs non amortissables.', sourceRef: 'CM 4.1, CC2 2026 Q2/5/7/10/17' },
  { theme: 'T2', notion: 'Dépréciations (VNC vs Valeur actuelle, Fonds commercial) & Clients douteux/654', status: 'Indispensable', detail: 'Reclassement 416 TTC, dotation 491 sur HT, perte 654 HT + TVA 44571.', sourceRef: 'CM 4.1–4.2, CC2 2026 Q8/11/19/30' },
  { theme: 'T2', notion: 'Provisions pour risques et charges (classe 15, > 50 % vs passif éventuel)', status: 'Indispensable', detail: 'Garanties, litiges (estimation avocats), gros entretien.', sourceRef: 'CM 4.2, CC2 2026 Q6/18/23/27' },
  { theme: 'T2', notion: 'Variations des stocks (603 achats vs 713 produits finis)', status: 'Indispensable', detail: 'Inventaire intermittent uniquement ; stockage vs déstockage.', sourceRef: 'CM 4.2, CC2 2026 Q9/25/28' },
  { theme: 'T2', notion: 'Régularisations (CCA 486 / PCA 487 sans TVA vs FNP 4081 / FAE 4181 avec TVA)', status: 'Indispensable', detail: 'Application directe de la spécialisation des exercices.', sourceRef: 'CM 4.2, CC2 2026 Q1/3/14/16/24/29' },
  { theme: 'T2', notion: 'Cessions d’actifs — Réforme PCG 2025 (657/757 en Exploitation vs VMP 1 écriture)', status: 'Indispensable', detail: 'Bannir les anciens comptes 675/775 pour les immos incorp./corp.', sourceRef: 'CM 4.2 & 5.1, CC2 2026 Q4/12/20/26' },
  { theme: 'T2', notion: 'Écritures détaillées d’amortissements dérogatoires (classe 14 / 687)', status: 'Secondaire', detail: 'Notion fiscale présentée au CM ; dotation dégressive passée directement en 68/28 en L1.', sourceRef: 'CM 4.1' },
  { theme: 'T3', notion: 'TSIG (PCG 2025 / OEC : Marge, Production, VA, EBE, REX avec 657/757, RCAI) & CAF', status: 'Indispensable', detail: 'CAF additive et soustractive + Autofinancement (aucun retraitement TSIG).', sourceRef: 'CM 5.1, TD 10–11, Partiel 2025' },
  { theme: 'T3', notion: 'Bilans Financier (net, +1/-1 an) & Fonctionnel (brut), FR − BFR = ST, Ratios & BdF', status: 'Indispensable', detail: 'Délais clients/fournisseurs TTC sur 360j, Dettes/CP ≤ 2, MLT/CAF ≤ 3, ERICA/BACH.', sourceRef: 'CM 5.2, TD 10–11, Partiel 2025' },
  { theme: 'T3', notion: 'Retraitement du crédit-bail au bilan fonctionnel / TSIG', status: 'Hors programme', detail: 'Explicitement non pratiqué en L1 Sorbonne (hors retraitement).', sourceRef: 'CM 5.1–5.2' },
  { theme: 'T3', notion: 'Normes IFRS (IASB, Due Process, EFRAG, Social interdit, Juste valeur, OCI, 5 états)', status: 'Indispensable', detail: 'CM n°12 complet : ~5 questions dédiées sur 30 au partiel final !', sourceRef: 'CM n°12, Partiels 2023–2025' }
];
