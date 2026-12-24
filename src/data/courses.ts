import type { CourseChapter } from '@/types/accounting';

export const CHAPTERS_T1: CourseChapter[] = [
  // ============================================================================
  // THÈME 1 — FONDEMENTS & ÉCRITURES COURANTES (CHAPITRES 1 À 5)
  // ============================================================================
  {
    id: 'ch1',
    slug: 'fondements-bilan-resultat',
    number: 1,
    theme: 'T1',
    themeLabel: 'Thème 1 — Fondements & Écritures courantes',
    title: 'Fondements, Patrimoine (Bilan), Performance (Résultat) & Partie double',
    subtitle:
      'Comprendre pourquoi la comptabilité existe, distinguer ce que l’entreprise possède de ce qu’elle gagne, et maîtriser la mécanique universelle Débit = Crédit.',
    estimatedMinutes: 30,
    sourceDocs: [
      'CM n°1 — Introduction à la comptabilité financière (Prof. S. Lefrancq)',
      'TD n°1 — Patrimoine, activité et partie double',
      'PCG 2025 — Art. 111-1 et 112-1'
    ],
    relatedAccounts: ['101', '120', '129', '164', '215', '2182', '370', '401', '411', '512', '607', '613', '641', '707'],
    introduction:
      'Avant d’apprendre le moindre numéro de compte, il faut comprendre la grammaire de la comptabilité financière. Une entreprise réalise chaque jour des dizaines d’opérations : acheter un camion, payer un loyer, emprunter à sa banque, vendre des produits à crédit. Sans système rigoureux, impossible de savoir si elle s’enrichit réellement ou si elle vit simplement à crédit. La comptabilité financière répond à deux questions vitales mais totalement distinctes : « Quel est l’état de mon patrimoine à un instant T ? » (le Bilan) et « Mon activité m’a-t-elle enrichi ou appauvri au cours de l’année ? » (le Compte de résultat).',
    definition:
      'Selon le Plan Comptable Général (art. 121-1), la comptabilité est un système d’organisation de l’information financière permettant de saisir, classer, enregistrer des données de base chiffrées et de présenter des états reflétant une image fidèle du patrimoine, de la situation financière et du résultat de l’entité à la date de clôture. Elle repose sur le principe de la partie double : toute opération économique met en jeu au moins deux flux de même montant total — une origine de fonds (Ressource, inscrite au Crédit) et une destination de fonds (Emploi, inscrit au Débit).',
    simpleExplanation:
      'Imaginez votre vie étudiante. Votre Bilan, c’est la photo de votre patrimoine ce soir à minuit : à gauche (Actif), votre ordinateur portable (800 €) et l’argent sur votre compte courant (400 €), soit 1 200 € d’avoirs ; à droite (Passif), le prêt étudiant que vous devez rembourser à la banque (1 000 €) et votre richesse nette personnelle (200 €). Votre Compte de résultat, c’est le film de votre mois : vos revenus définitivement gagnés (jobs étudiants, bourses = Produits) moins vos dépenses définitivement consommées (loyer, repas = Charges). Acheter un ordinateur ne vous appauvrit pas (vous échangez 800 € de cash contre un objet durable de 800 € : c’est réversible, donc au Bilan). En revanche, payer 500 € de loyer fait disparaître 500 € sans créer aucun objet revendable : c’est irréversible, donc une Charge au Compte de résultat !',
    accountingMechanism: [
      'Tout flux économique s’analyse en une RESSOURCE (d’où vient la valeur ? → inscrite au CRÉDIT, colonne de droite) et un EMPLOI (où va la valeur ? → inscrit au DÉBIT, colonne de gauche). Dans chaque écriture : Total des Débits = Total des Crédits.',
      'Les emplois et ressources RÉVERSIBLES (durables ou temporaires, non consommés immédiatement) forment le BILAN (classes 1 à 5). À gauche, l’ACTIF recense les emplois réversibles (immobilisations cl. 2, stocks cl. 3, créances clients cl. 4, trésorerie positive cl. 5) classés par liquidité croissante. À droite, le PASSIF recense les ressources réversibles (capitaux propres et emprunts cl. 1, dettes fournisseurs/fiscales cl. 4, découverts bancaires cl. 5) classés par exigibilité croissante.',
      'Les emplois et ressources IRRÉVERSIBLES (définitivement consommés ou acquis au titre de l’exercice) forment le COMPTE DE RÉSULTAT (classes 6 et 7). Les CHARGES (classe 6) sont des emplois définitifs qui appauvrissent l’entité → elles augmentent au DÉBIT. Les PRODUITS (classe 7) sont des ressources définitives qui enrichissent l’entité → ils augmentent au CRÉDIT.',
      'Pont fondamental entre les deux états financiers : Résultat de l’exercice = Total des Produits (cl. 7) − Total des Charges (cl. 6). Ce même résultat est reporté au Passif du Bilan dans les Capitaux propres : en compte 120 (+ au Passif si Bénéfice) ou en compte 129 (− au Passif si Perte). C’est ce report qui garantit mathématiquement l’égalité permanente Total Actif = Total Passif.',
      'Symétrie du compte 512 Banque : dans la comptabilité de l’entreprise, l’argent disponible en banque est un ACTIF (un emploi de trésorerie). Il augmente donc au DÉBIT (encaissement) et diminue au CRÉDIT (décaissement) — exactement à l’inverse du relevé envoyé par votre banquier, qui tient sa propre comptabilité où votre dépôt est une dette (Passif) de la banque envers vous !'
    ],
    companyExample: {
      company: 'Boulangerie Lutèce SAS',
      context:
        'Création et premier mois d’activité d’une boulangerie artisanale dans le 5e arrondissement de Paris (exercice N, opérations simplifiées hors TVA pour isoler la logique pure de la partie double).',
      steps: [
        '01/09/N — Les associés apportent 30 000 € déposés sur le compte bancaire professionnel : Ressource durable non exigible (Capital 101 au Crédit : 30 000 €) → Emploi réversible en trésorerie (Banque 512 au Débit : 30 000 €).',
        '05/09/N — La banque accorde et verse un emprunt de 20 000 € : Ressource réversible exigible (Emprunt 164 au Crédit : 20 000 €) → Emploi réversible (Banque 512 au Débit : 20 000 €). La trésorerie atteint 50 000 €, mais l’entreprise ne s’est enrichie d’aucun euro : son actif de 50 000 € répond à 30 000 € de capital et 20 000 € de dette.',
        '10/09/N — Achat d’un four professionnel pour 25 000 € payé par virement : Ressource = sortie de banque (512 au Crédit : 25 000 €) → Emploi réversible durable = outil de travail (Matériel industriel 215 au Débit : 25 000 €). Simple transformation d’un actif liquide en actif immobilisé : impact nul sur le résultat !',
        '20/09/N — Paiement du loyer mensuel de la boutique (3 000 €) et achat de farine consommée dans le mois payée à crédit au meunier (4 000 €) : deux emplois IRRÉVERSIBLES (Loyer 613 Débit 3 000 € par Crédit 512 ; Achats 601 Débit 4 000 € par Crédit 401 Fournisseurs). Les charges totalisent 7 000 €.',
        '30/09/N — Ventes de pains et viennoiseries du mois : 11 000 € encaissés par carte bancaire et 1 000 € facturés à crédit à un restaurant voisin. Ressource IRRÉVERSIBLE (Ventes 701 au Crédit : 12 000 €) → Emplois réversibles (Banque 512 Débit 11 000 € + Clients 411 Débit 1 000 €).',
        'Synthèse au 30/09/N : Résultat = Produits (12 000 €) − Charges (7 000 €) = +5 000 € de bénéfice, bien que la trésorerie finale soit de 30 000 + 20 000 − 25 000 − 3 000 + 11 000 = 33 000 € ! Au Bilan : Actif = Four (25 000) + Créance client (1 000) + Banque (33 000) = 59 000 € ; Passif = Capital (30 000) + Résultat (5 000) + Emprunt (20 000) + Dette fournisseur (4 000) = 59 000 €.'
      ]
    },
    journalEntries: [
      {
        title: 'Apport en capital, emprunt et acquisition d’un équipement durable (Opérations de Bilan)',
        rows: [
          { date: '01/09/N', compte: '512', intitule: 'Banques (encaissement de l’apport)', debit: 30000, note: 'Actif + (Emploi réversible)' },
          { date: '01/09/N', compte: '101', intitule: 'Capital social', credit: 30000, note: 'Passif CP + (Ressource propre)' },
          { date: '05/09/N', compte: '512', intitule: 'Banques (mise à disposition des fonds)', debit: 20000, note: 'Actif +' },
          { date: '05/09/N', compte: '164', intitule: 'Emprunts auprès des établissements de crédit', credit: 20000, note: 'Passif dette +' },
          { date: '10/09/N', compte: '215', intitule: 'Installations techniques, matériel et outillage', debit: 25000, note: 'Actif immobilisé +' },
          { date: '10/09/N', compte: '512', intitule: 'Banques (virement au fournisseur du four)', credit: 25000, note: 'Actif − (sortie de trésorerie)' }
        ]
      },
      {
        title: 'Charges et produits du mois (Opérations de Compte de résultat)',
        rows: [
          { date: '20/09/N', compte: '613', intitule: 'Locations (loyer mensuel boutique)', debit: 3000, note: 'Charge + (Emploi irréversible)' },
          { date: '20/09/N', compte: '512', intitule: 'Banques', credit: 3000, note: 'Actif −' },
          { date: '20/09/N', compte: '601', intitule: 'Achats stockés — Matières premières (farine)', debit: 4000, note: 'Charge +' },
          { date: '20/09/N', compte: '401', intitule: 'Fournisseurs (achat à crédit 30 jours)', credit: 4000, note: 'Passif dette +' },
          { date: '30/09/N', compte: '512', intitule: 'Banques (ventes encaissées CB)', debit: 11000, note: 'Actif +' },
          { date: '30/09/N', compte: '411', intitule: 'Clients (restaurant livré à crédit)', debit: 1000, note: 'Actif créance +' },
          { date: '30/09/N', compte: '701', intitule: 'Ventes de produits finis', credit: 12000, note: 'Produit + (Ressource irréversible)' }
        ]
      }
    ],
    commonMistakes: [
      'Croire que « Débit = moins » et « Crédit = plus » à cause de son relevé bancaire personnel : en comptabilité d’entreprise, le compte 512 Banque est un actif, donc il AUGMENTE au Débit et DIMINUE au Crédit.',
      'Confondre Résultat (enrichissement économique = Produits − Charges) et Trésorerie (argent disponible en banque 512) : une entreprise très rentable qui vend à crédit à 90 jours peut manquer de trésorerie, et une entreprise déficitaire qui vient d’emprunter 100 000 € a beaucoup de cash mais s’appauvrit.',
      'Considérer l’achat d’une machine ou le remboursement du capital d’un emprunt comme une charge : ce sont des mouvements patrimoniaux réversibles de Bilan (classes 2 et 1), sans impact direct sur le résultat au jour du flux.',
      'Croire que le Capital social (101) est une réserve de cash bloquée dans un coffre : le capital est inscrit au Passif (origine historique des fonds apportés par les associés), tandis que l’argent correspondant a déjà été utilisé à l’Actif (machines, stocks, banque).'
    ],
    examTraps: [
      'Piège « Relevé bancaire » : si l’énoncé indique « Le relevé envoyé par la banque BNP affiche un solde créditeur de 15 000 € », cela signifie que l’entreprise possède +15 000 € d’avoirs en banque, soit un solde DÉBITEUR du compte 512 dans la comptabilité de l’entreprise !',
      'Piège « Capitaux propres = dettes exigibles » : bien que figurant au Passif du bilan, les capitaux propres sont des ressources internes NON exigibles (aucune échéance de remboursement tant que la société continue son exploitation).',
      'Piège « Résultat identique aux deux états » : le résultat net calculé au Compte de résultat est toujours rigoureusement égal au résultat inscrit au Passif du Bilan avant affectation ; s’ils diffèrent dans une proposition de QCM, la proposition est fausse.',
      'Piège « Vente à crédit » : une vente livrée aujourd’hui mais payable dans 60 jours est un PRODUIT (707 au Crédit) dès aujourd’hui, même si 0 € n’a été encaissé en banque.'
    ],
    summaryPoints: [
      'Le Bilan photographie le patrimoine cumulé depuis la création (Actif = emplois réversibles ; Passif = ressources réversibles : Capitaux propres + Dettes).',
      'Le Compte de résultat mesure la performance sur un seul exercice (Produits cl. 7 − Charges cl. 6 = Résultat net, remis à zéro au début de chaque nouvel exercice).',
      'Actif et Charges (emplois) augmentent au DÉBIT ; Passif et Produits (ressources) augmentent au CRÉDIT.',
      'Toute écriture comptable respecte l’équilibre strict de la partie double : Somme des Débits = Somme des Crédits.',
      'Le compte 512 Banques fonctionne en miroir inversé du relevé bancaire reçu par l’entreprise.'
    ],
    ficheSynthetique: {
      rules: [
        'Actif (cl. 2, 3, 4-créances, 5-banque+) & Charges (cl. 6) = EMPLOIS → augmentent au DÉBIT, diminuent au CRÉDIT.',
        'Passif (cl. 1, 4-dettes, 5-découvert) & Produits (cl. 7) = RESSOURCES → augmentent au CRÉDIT, diminuent au DÉBIT.',
        'Bilan : classement de l’Actif par liquidité croissante (du haut vers le bas) et du Passif par exigibilité croissante.',
        'Capitaux propres = Capital + Primes + Réserves + Report à nouveau ± Résultat de l’exercice (+ Provisions réglementées / subventions d’investissement).'
      ],
      formulas: [
        'Total Actif = Total Passif (égalité fondamentale permanente du Bilan)',
        'Capitaux Propres (Situation nette) = Total Actif − Total Dettes (& Provisions)',
        'Résultat de l’exercice = Total Produits (classe 7) − Total Charges (classe 6)',
        'Dans toute écriture : ∑ Montants au Débit = ∑ Montants au Crédit'
      ],
      mustMemorize: [
        '120 = Résultat de l’exercice (bénéfice, solde créditeur au Passif) ; 129 = Résultat de l’exercice (perte, solde débiteur venant en moins des Capitaux propres).',
        '512 Banques débiteur = trésorerie positive à l’Actif ; 512 créditeur (ou 519 CBC) = découvert bancaire au Passif.',
        'Emprunter ou rembourser le capital d’un emprunt ne touche ni la classe 6 ni la classe 7 (seuls les intérêts payés en 661 sont une charge).'
      ]
    },
    ficheExpress: {
      reflexes: [
        'Me demander d’abord : « Où va la valeur ? » → je DÉBITE ce compte.',
        'Me demander ensuite : « Grâce à quelle origine / ressource ? » → je CRÉDITE ce compte.',
        'Encaissement sur le compte bancaire → Débit 512 ; Paiement par banque → Crédit 512.'
      ],
      goldenRule: 'Actif & Charges augmentent au DÉBIT (gauche) ; Passif & Produits augmentent au CRÉDIT (droite).',
      ultimateTrap:
        'Un solde « créditeur sur le relevé de la banque » correspond à un solde DÉBITEUR du compte 512 dans le bilan de l’entreprise !'
    },
    checkQuestions: [
      {
        question:
          'Une société achète un ordinateur de bureau durable (1 800 €) payé comptant par virement bancaire (hors TVA). Quel est l’impact immédiat sur son patrimoine et son résultat ?',
        options: [
          'Son résultat diminue de 1 800 € et son total de bilan diminue de 1 800 €.',
          'Son résultat est inchangé et son total de bilan reste strictement identique.',
          'Son résultat augmente de 1 800 € car elle possède un nouvel équipement.',
          'Son passif augmente de 1 800 € et sa trésorerie diminue de 1 800 €.'
        ],
        correctIndex: 1,
        explanation:
          'Il s’agit d’un échange entre deux emplois réversibles d’Actif : +1 800 € au débit de 2183 (Matériel informatique) et −1 800 € au crédit de 512 (Banques). Aucun compte de classe 6 ou 7 n’est mouvementé : le résultat et le total de l’Actif restent inchangés.'
      },
      {
        question:
          'Le relevé bancaire adressé par le Crédit Agricole à la société Alpha indique au 31/12 un « solde débiteur de 4 500 € ». Comment cette situation apparaît-elle dans la comptabilité d’Alpha ?',
        options: [
          'Le compte 512 a un solde débiteur de 4 500 € inscrit à l’actif du bilan.',
          ' Alpha dispose de 4 500 € de trésorerie disponible inscrite en produits financiers.',
          'Le compte 512 a un solde créditeur de 4 500 € traduisant un découvert bancaire au passif.',
          'C’est une charge bancaire irréversible de 4 500 € en classe 6.'
        ],
        correctIndex: 2,
        explanation:
          'Les comptabilités de la banque et de l’entreprise sont symétriques : si votre relevé bancaire est « débiteur », vous devez de l’argent à la banque (découvert). Chez Alpha, le compte 512 présente donc un solde CRÉDITEUR de 4 500 € figurant en concours bancaires courants au Passif.'
      },
      {
        question:
          'Parmi les propositions suivantes concernant les capitaux propres et le résultat, laquelle est exacte ?',
        options: [
          'Les capitaux propres constituent une dette exigible à court terme envers les actionnaires.',
          'Le remboursement d’une échéance de capital d’emprunt diminue le résultat de l’exercice.',
          'Une vente livrée en décembre N mais encaissée en février N+1 augmente le résultat de l’exercice N.',
          'Le capital social inscrit au passif représente le montant d’espèces disponibles sur le compte en banque.'
        ],
        correctIndex: 2,
        explanation:
          'Dès la livraison en décembre N, la ressource irréversible (707 Ventes au crédit) est acquise face à une créance client (411 au débit) : le résultat N augmente immédiatement, indépendamment de la date d’encaissement en N+1.'
      }
    ]
  },

  {
    id: 'ch2',
    slug: 'normalisation-chemin-principes',
    number: 2,
    theme: 'T1',
    themeLabel: 'Thème 1 — Fondements & Écritures courantes',
    title: 'Normalisation, Réforme PCG 2025, Chemin comptable & les 10 Principes',
    subtitle:
      'Qui fixe les règles du jeu en France, comment circule l’information de la facture jusqu’aux états financiers (règle SMS) et quels principes gouvernent chaque écriture.',
    estimatedMinutes: 35,
    sourceDocs: [
      'CM n°2 — Normalisation comptable, PCG 2025 et Principes (Prof. S. Lefrancq)',
      'Règlement ANC n° 2022-06 homologué (applicable au 1er janvier 2025)',
      'Code de commerce — Art. L.123-12 à L.123-22'
    ],
    relatedAccounts: ['101', '120', '215', '2815', '291', '401', '411', '512', '607', '609', '661', '681', '707', '709'],
    introduction:
      'Pour que les comptes d’une PME bretonne, de Cabasse ou de SNCF Réseau puissent être compris par un banquier, contrôlés par un commissaire aux comptes (CAC) et vérifiés par l’administration fiscale, il faut un langage commun obligatoire. En France, contrairement aux pays anglo-saxons, la comptabilité fait partie du droit écrit : le Code de commerce et l’Autorité des Normes Comptables (ANC) imposent un Plan Comptable Général (PCG) profondément modernisé au 1er janvier 2025, un chemin comptable strict à valeur probatoire et dix principes directeurs incontournables aux QCM de Sorbonne.',
    definition:
      'La normalisation comptable française repose sur une hiérarchie juridique : Loi (Code de commerce) → Décrets → Règlements de l’ANC homologués par arrêté ministériel (dont le PCG). Le chemin comptable désigne la chaîne séquentielle obligatoire et irréversible : Pièce justificative → Livre-journal (enregistrement chronologique) → Grand-livre (regroupement par comptes) → Balance générale (contrôle arithmétique selon la règle SMS) → États financiers annuels indissociables (Bilan, Compte de résultat et Annexe).',
    simpleExplanation:
      'Voyez le chemin comptable comme le tri de vos dépenses annuelles : 1) Vous gardez chaque ticket de caisse ou facture pendant 10 ans (la Pièce justificative : sans elle, interdit d’écrire une ligne !). 2) Chaque jour, vous notez l’opération dans un cahier par ordre de date sans blanc ni rature (le Journal). 3) Le logiciel recopie automatiquement chaque montant dans des tiroirs thématiques appelés comptes en T : tiroir Banque 512, tiroir Clients 411, tiroir Ventes 707 (le Grand-livre). 4) En fin de période, vous dressez la liste récapitulative de tous les tiroirs pour vérifier que le total des débits égale le total des crédits (la Balance). 5) Enfin, vous rangez les tiroirs des classes 1 à 5 dans le Bilan et ceux des classes 6 et 7 dans le Compte de résultat, accompagnés d’un mode d’emploi explicatif (l’Annexe) !',
    accountingMechanism: [
      'Spécificité française et Réforme PCG 2025 (Règlement ANC n° 2022-06) : l’existence d’un plan de comptes numéroté et obligatoire est une particularité française (il est facultatif en Allemagne et n’existe ni aux États-Unis en US GAAP ni dans les normes IFRS !). Depuis le 1er janvier 2025, les anciens systèmes abrégé et développé sont supprimés au profit d’un plan de comptes unique modernisé (~1 600 comptes, −20 % de comptes obsolètes), d’états financiers en tableaux modernisés, d’une redéfinition stricte du résultat exceptionnel et du basculement des cessions d’immobilisations (657/757) en exploitation.',
      'Astuces de codification décimale du PCG à connaître absolument : Classes 1 à 5 = Bilan ; Classes 6 et 7 = Compte de résultat (la classe 8 sert aux engagements hors bilan). Un « 6 » en 2e position en gestion signale le caractère FINANCIER (66 Charges financières, 76 Produits financiers, 686/786 Dotations/Reprises financières). Un « 8 » en 2e position en classe 2 signale un AMORTISSEMENT (28xx, actif soustractif créditeur). Un « 9 » en 2e position au bilan signale une DÉPRÉCIATION (29, 39, 49, 59, actif soustractif créditeur). Un « 9 » en 3e position signale un compte fonctionnant EN SENS INVERSE de sa racine (ex. 609 RRR obtenus = créditeur ; 709 RRR accordés = débiteur ; 129 Perte = débiteur ; 409 Fournisseurs débiteurs ; 419 Clients créditeurs).',
      'Le chemin comptable et la Règle SMS dans la Balance : pour tout compte, Solde d’ouverture (S) + Mouvements nets de la période (M) = Solde de clôture (S). En convention informatique signée (Débit = +, Crédit = −), la somme algébrique de tous les soldes de la balance est égale à zéro. Dans une balance à 4 ou 6 colonnes : Total des mouvements Débit = Total des mouvements Crédit (= total du Journal), et Total des soldes débiteurs = Total des soldes créditeurs.',
      'Attention à l’ouverture d’un nouvel exercice (01/01/N+1) : seuls les comptes de BILAN (classes 1 à 5) ont un solde d’ouverture (report « à-nouveau » du bilan de clôture 31/12/N, le résultat N étant basculé en 120/129 puis affecté). Les comptes de GESTION (classes 6 et 7) redémarrent TOUJOURS à zéro au 1er janvier !',
      'Les 10 principes comptables du PCG : 1) Image fidèle, régularité et sincérité (objectif suprême art. 121-1) ; 2) Continuité d’exploitation (évaluation en supposant que l’entité poursuit son activité) ; 3) Indépendance / spécialisation des exercices (rattacher chaque charge/produit à l’exercice de livraison/exécution) ; 4) Prudence asymétrique (constater toute perte latente probable, ignorer tout gain latent) ; 5) Coût historique / nominalisme monétaire (entrée au coût d’acquisition sans correction de l’inflation) ; 6) Permanence des méthodes (comparabilité d’un an sur l’autre, sauf changement exceptionnel justifié en annexe) ; 7) Non-compensation (interdiction de compenser actif/passif ou charge/produit) ; 8) Intangibilité du bilan d’ouverture (Bilan ouverture N+1 = Bilan clôture N) ; 9) Importance relative / matérialité ; 10) Prééminence du droit / propriété juridique au bilan social français (ex. crédit-bail hors bilan).'
    ],
    companyExample: {
      company: 'Atelier Audio Cabasse-Style SARL',
      context:
        'Contrôle du chemin comptable et vérification de la règle SMS sur le compte 411 Clients et le compte 512 Banques au cours du mois de janvier N.',
      steps: [
        '01/01/N (À-nouveaux du Bilan N−1) : le compte 411 Clients affiche un solde d’ouverture débiteur de 18 000 € (factures de décembre N−1 non encore encaissées). Le compte 701 Ventes repart à 0 € (compte de gestion remis à zéro).',
        '12/01/N — Facture de vente n° F-2025-01 émise pour 25 000 € (pièce justificative conservée 10 ans) : écriture au Journal (Débit 411 : 25 000 € / Crédit 701 : 25 000 €), reportée instantanément au Grand-livre dans les comptes 411 et 701.',
        '24/01/N — Relevé d’encaissement virement client n° V-88 de 30 000 € : écriture au Journal (Débit 512 : 30 000 € / Crédit 411 : 30 000 €).',
        '31/01/N — Vérification dans la Balance par la règle SMS sur le compte 411 Clients : Solde d’ouverture (+18 000 € Débit) + Mouvements de janvier (+25 000 € Débit − 30 000 € Crédit = −5 000 €) = Solde de clôture débiteur de +13 000 €.',
        'Respect du principe de non-compensation : si un client particulier a versé un acompte de 2 000 € sur une commande non livrée, Cabasse-Style n’a pas le droit d’afficher 13 000 − 2 000 = 11 000 € à l’actif ; elle maintient 13 000 € de créances à l’Actif (411) et inscrit 2 000 € de dette au Passif (4191 Clients — Avances et acomptes reçus).'
      ]
    },
    journalEntries: [
      {
        title: 'Du Journal au Grand-livre : facturation puis encaissement client',
        rows: [
          { date: '12/01/N', compte: '411', intitule: 'Clients (Facture F-2025-01)', debit: 25000, note: 'Pièce justificative obligatoire' },
          { date: '12/01/N', compte: '701', intitule: 'Ventes de produits finis', credit: 25000, note: 'Produit rattaché à N' },
          { date: '24/01/N', compte: '512', intitule: 'Banques (Avis de virement V-88)', debit: 30000, note: 'Encaissement' },
          { date: '24/01/N', compte: '411', intitule: 'Clients (règlement factures échues)', credit: 30000, note: 'Diminution créance client' }
        ]
      },
      {
        title: 'Illustration de la non-compensation : acompte reçu d’un client (sens inversé avec un 9 en 3e position)',
        rows: [
          { date: '28/01/N', compte: '512', intitule: 'Banques (encaissement acompte commande)', debit: 2000, note: 'Entrée de trésorerie' },
          { date: '28/01/N', compte: '4191', intitule: 'Clients — Avances et acomptes reçus sur commandes', credit: 2000, note: 'Dette au Passif (419 = client créditeur !)' }
        ]
      }
    ],
    commonMistakes: [
      'Confondre l’ANC (Autorité des Normes Comptables, régulateur public français qui rédige le PCG) avec l’IASB (organisme privé international qui rédige les normes IFRS) ou l’OEC (Ordre des Experts-Comptables).',
      'Inverser l’ordre du chemin comptable en plaçant le Grand-livre avant le Journal, ou penser que la Balance est un état financier publié (les 3 seuls états financiers annuels du PCG sont le Bilan, le Compte de résultat et l’Annexe !).',
      'Reporter un solde d’ouverture dans les comptes de classes 6 et 7 dans la balance de l’exercice suivant : seules les classes 1 à 5 ont un à-nouveau.',
      'Croire que la Balance garantit l’absence totale d’erreur comptable : si vous avez débité 607 au lieu de 2183 pour le bon montant, la Balance reste équilibrée alors que le compte choisi est faux !'
    ],
    examTraps: [
      'Piège « Plan de comptes universel » (QCM récurrent de M. Lefrancq) : l’obligation d’utiliser une nomenclature chiffrée officielle (classes 1 à 7) est une SPÉCIFICITÉ FRANÇAISE (et de quelques pays d’influence continentale). Elle n’existe PAS aux États-Unis ni en normes IFRS, et n’est pas obligatoire en Allemagne !',
      'Piège « Prudence asymétrique » : si un immeuble acheté 500 000 € vaut aujourd’hui 900 000 € sur le marché parisien, sa valeur au bilan PCG reste à 500 000 € (coût historique + prudence : gain latent ignoré). S’il tombe à 420 000 €, on DOIT constater une dépréciation de 80 000 € !',
      'Piège « Permanence des méthodes » : il n’est PAS strictement interdit à vie de changer de méthode comptable, mais cela n’est autorisé qu’en cas de changement exceptionnel dans la situation de l’entité ou pour fournir une meilleure information (méthode de référence), avec justification et chiffrage dans l’Annexe.',
      'Piège « Code à chiffre 9 » : un compte commençant par 29, 39, 49 ou 59 n’est jamais une charge ni un passif exigible, c’est une dépréciation figurant dans la colonne Amortissements/Dépréciations à l’ACTIF du bilan en soustraction du brut.'
    ],
    summaryPoints: [
      'En France, l’ANC édicte le PCG (homologué par arrêté) ; la réforme PCG 2025 unifie le plan de comptes (~1 600 comptes) et modernise la lecture de la performance.',
      'Chemin comptable immuable : Pièce justificative (conservée 10 ans) → Journal (chronologique) → Grand-livre (par compte) → Balance (contrôle SMS) → États financiers (Bilan, Compte de résultat, Annexe).',
      'Règle SMS : Solde d’ouverture + Mouvements de la période = Solde de clôture.',
      'Les 10 principes garantissent l’image fidèle : prudence asymétrique, coût historique, indépendance des exercices, continuité d’exploitation, permanence des méthodes, non-compensation et intangibilité du bilan d’ouverture.'
    ],
    ficheSynthetique: {
      rules: [
        'Rôle probatoire : toute écriture s’appuie sur une pièce justificative datée, référencée et archivée 10 ans (art. L.123-22 C. com.).',
        'Codification PCG : 2e chiffre 6 en cl. 6/7 = Financier (66/76) ; 2e chiffre 8 en cl. 2 = Amortissement (28) ; 2e chiffre 9 en cl. 2/3/4/5 = Dépréciation (29..59) ; 3e chiffre 9 = Sens inversé (609, 709, 129, 409, 419).',
        'États financiers légaux = triptyque indissociable Bilan + Compte de résultat + Annexe (la Balance est un outil de contrôle interne, pas un état financier publié).',
        'Prudence PCG = asymétrie stricte (pertes probables comptabilisées, plus-values latentes ignorées).'
      ],
      formulas: [
        'Règle SMS : Solde de clôture = Solde d’ouverture + Mouvements Débit − Mouvements Crédit (en convention Débit +, Crédit −)',
        'Contrôle Balance 1 : ∑ Mouvements Débit = ∑ Mouvements Crédit = Total du Journal',
        'Contrôle Balance 2 : ∑ Soldes Débiteurs = ∑ Soldes Créditeurs'
      ],
      mustMemorize: [
        'ANC = Autorité des Normes Comptables (normalisateur français du PCG).',
        'Spécificité française : plan de comptes chiffré obligatoire (inexistant en IFRS et US GAAP, facultatif en Allemagne).',
        'À l’ouverture N+1 : classes 1 à 5 = report à-nouveau ; classes 6 et 7 = remise à zéro.'
      ]
    },
    ficheExpress: {
      reflexes: [
        'Vérifier l’ordre exact : Pièce → Journal → Grand-livre → Balance → États financiers.',
        'Repérer le chiffre 8 (amortissement), le 9 en 2e position (dépréciation) et le 9 en 3e position (sens inverse).',
        'Dès qu’un énoncé parle de gain potentiel non réalisé en PCG → réponse : aucune écriture (prudence + coût historique).'
      ],
      goldenRule: 'Pas de pièce justificative = pas d’écriture ; un gain latent ne s’enregistre jamais en PCG, une perte probable toujours.',
      ultimateTrap:
        'Croire que la Balance fait partie des états financiers obligatoires ou que le plan de comptes numéroté existe en IFRS/USA !'
    },
    checkQuestions: [
      {
        question: 'Quel est l’ordre exact et obligatoire du chemin comptable ?',
        options: [
          'Pièce justificative → Grand-livre → Journal → États financiers → Balance',
          'Pièce justificative → Journal → Grand-livre → Balance → États financiers (Bilan, Compte de résultat, Annexe)',
          'Journal → Pièce justificative → Balance → Grand-livre → Bilan',
          'Facture → Balance → Journal → Grand-livre → Annexe'
        ],
        correctIndex: 1,
        explanation:
          'L’enregistrement s’appuie d’abord sur une pièce justificative, est saisi chronologiquement au Journal, ventilé par compte au Grand-livre, contrôlé arithmétiquement dans la Balance, puis synthétisé dans les 3 états financiers (Bilan, Compte de résultat, Annexe).'
      },
      {
        question:
          'Au 01/01/N, le compte 401 Fournisseurs présente un solde créditeur de 12 000 €. En N, l’entreprise enregistre 45 000 € d’achats TTC à crédit et règle 39 000 € à ses fournisseurs. Selon la règle SMS, quel est le solde de clôture du compte 401 ?',
        options: [
          'Solde débiteur de 18 000 €',
          'Solde créditeur de 6 000 €',
          'Solde créditeur de 18 000 €',
          'Solde créditeur de 57 000 €'
        ],
        correctIndex: 2,
        explanation:
          'Le compte 401 est un compte de passif (créditeur). À l’ouverture : 12 000 € au Crédit. Les achats à crédit augmentent la dette (+45 000 € au Crédit) et les règlements la diminuent (−39 000 € au Débit). Solde de clôture = 12 000 + 45 000 − 39 000 = 18 000 € créditeur.'
      },
      {
        question: 'Laquelle de ces affirmations sur la normalisation comptable est VRAIE ?',
        options: [
          'Tous les pays occidentaux, y compris les États-Unis, imposent un plan de comptes numéroté officiel aux entreprises.',
          'Le principe de non-compensation autorise à déduire les découverts bancaires de la trésorerie active au bilan.',
          'En France, le Plan Comptable Général est élaboré par l’ANC et réformé depuis le 1er janvier 2025 par le règlement 2022-06.',
          'Le principe de prudence impose de comptabiliser les plus-values latentes sur les terrains dès qu’une expertise immobilière les confirme.'
        ],
        correctIndex: 2,
        explanation:
          'Le plan de comptes numéroté obligatoire est une spécificité française édictée par l’ANC (réforme PCG 2025 issue du règlement ANC n° 2022-06). La non-compensation interdit de compenser actif et passif, et la prudence française interdit de comptabiliser les gains latents.'
      }
    ]
  },

  {
    id: 'ch3',
    slug: 'fiscalite-tva',
    number: 3,
    theme: 'T1',
    themeLabel: 'Thème 1 — Fondements & Écritures courantes',
    title: 'Fiscalité de l’entreprise & Mécanisme complet de la TVA',
    subtitle:
      'Distinguer les impôts-charges (CET/CFE 635, IS 695) de la TVA neutre, maîtriser le HT vs TTC et calculer la déclaration de TVA à décaisser ou le crédit de TVA.',
    estimatedMinutes: 35,
    sourceDocs: [
      'CM n°3 — Fiscalité et Taxe sur la Valeur Ajoutée (Prof. S. Lefrancq)',
      'TD n°2 — Opérations courantes et liquidation de la TVA',
      'Annale Partiel L1 — Piège du règlement partiel TTC'
    ],
    relatedAccounts: ['401', '411', '444', '44551', '44562', '44566', '44567', '44571', '512', '607', '635', '661', '695', '707'],
    introduction:
      'L’entreprise entretient trois relations fiscales très différentes avec l’État qu’un étudiant de L1 ne doit jamais mélanger. D’abord, elle paie des impôts liés à son existence ou ses moyens de production, comme la CET/CFE (charge d’exploitation en classe 63). Ensuite, si elle réalise un bénéfice en fin d’année, elle paie l’Impôt sur les Sociétés (IS en compte 695). Enfin, sur presque chacun de ses achats et de ses ventes, elle manipule la Taxe sur la Valeur Ajoutée (TVA) : or, pour une entreprise assujettie, la TVA n’est NI une charge NI un produit ! L’entreprise n’est qu’un percepteur gratuit pour le compte du Trésor public.',
    definition:
      'La Taxe sur la Valeur Ajoutée (TVA, inventée en France en 1954 par Maurice Lauré ; taux normal actuel : 20 %, taux intermédiaires/réduits : 10 %, 5,5 %, 2,1 %) est un impôt indirect sur la consommation supporté in fine par le consommateur final. Pour l’entreprise assujettie, la TVA est économiquement neutre : la TVA facturée aux clients est une dette envers l’État (44571 TVA collectée), tandis que la TVA payée aux fournisseurs est une créance récupérable sur l’État (44566 TVA déductible sur autres biens et services, ou 44562 TVA déductible sur immobilisations).',
    simpleExplanation:
      'Imaginez un torréfacteur qui achète des grains de café 100 € HT à un importateur : il paie 120 € TTC, dont 20 € de TVA. Ces 20 € ne sont pas perdus : l’État lui doit un « avoir fiscal » de 20 € (créance au Débit du 44566). Le torréfacteur revend ensuite le café moulu 250 € HT à ses clients, soit 300 € TTC : il encaisse 50 € de TVA au nom de l’État (dette au Crédit du 44571). En fin de mois, combien reverse-t-il au Trésor public ? Seulement la différence : 50 € collectés − 20 € déjà avancés = 30 € (ce qui correspond exactement à 20 % de sa valeur ajoutée de 250 − 100 = 150 € !). Dans son Compte de résultat, sa vente vaut 250 € (HT) et son achat vaut 100 € (HT) : sa marge est de 150 €, pas un centime de TVA n’entre dans ses charges ni dans ses produits !',
    accountingMechanism: [
      'Distinction des 3 grandes familles fiscales : 1) Impôts et taxes d’exploitation (635 : CET composée de la CFE et de la CVAE, taxe foncière, taxes sur véhicules de société) → enregistrés dans les charges d’exploitation AVANT l’EBE. 2) Impôt sur les bénéfices (695 IS, contrepartie 444 État — Impôts sur les bénéfices) → calculé en toute fin d’exercice sur le résultat fiscal positif. 3) TVA (comptes 445xx de classe 4 = Bilan uniquement !) → neutralité totale sur le Compte de résultat.',
      'Règle d’or absolue HT vs TTC : les comptes d’Immobilisations (classe 2), de Stocks (classe 3), de Charges (classe 6) et de Produits (classe 7) s’enregistrent TOUJOURS Hors Taxes (HT). Les comptes de Tiers (401 Fournisseurs, 404 Fournisseurs d’immos, 411 Clients) et de Trésorerie (512 Banques, 530 Caisse) s’enregistrent TOUJOURS Toutes Taxes Comprises (TTC = HT × 1,20 au taux normal de 20 % ; inversement HT = TTC / 1,20, et TVA à 20 % = TTC / 6 !).',
      'Deux comptes distincts de TVA déductible à ne jamais confondre au Débit : 44562 « État — TVA déductible sur immobilisations » dès que l’achat entre en classe 2 ; 44566 « État — TVA déductible sur autres biens et services » dès que l’achat entre en classe 6 (marchandises, matières, loyers, honoraires, commissions). Astuce mnémotechnique : 4456 comme classe 6 (achats/entrées) ; 4457 (44571 TVA collectée au Crédit) comme classe 7 (ventes/produits) !',
      'Opérations SANS TVA (exonérées ou hors champ d’application — piège classique des QCM !) : les salaires et charges sociales (641/645), les intérêts d’emprunts ou d’escompte/affacturage et revenus financiers (661, 76), les dividendes, les primes d’assurance, les impôts et taxes, les amendes, ainsi que les exportations hors UE et livraisons intracommunautaires (exonérées chez le vendeur, autoliquidées par l’acheteur professionnel).',
      'Liquidation mensuelle de la TVA (déclaration CA3 en fin de mois M) : on solde les comptes 44571 (au Débit), 44566 et 44562 (au Crédit), ainsi que l’éventuel crédit de TVA du mois précédent (44567 au Crédit). Cas A : TVA collectée > TVA déductible → la différence est créditée en 44551 « TVA à décaisser » (dette payée le mois suivant par 44551 D / 512 C). Cas B : TVA collectée < TVA déductible (ex. gros investissement ou fortes exportations) → la différence est débitée en 44567 « Crédit de TVA à reporter » (créance sur l’État imputable sur le mois suivant ou remboursable).'
    ],
    companyExample: {
      company: 'Maison Lumière Design SAS',
      context:
        'Opérations du mois de mars N soumises au taux normal de TVA de 20 %, suivies de la déclaration mensuelle de TVA au 31/03/N.',
      steps: [
        '04/03/N — Achat d’une découpeuse laser industrielle (immobilisation) pour 15 000 € HT, TVA 20 % = 3 000 €, soit 18 000 € TTC à crédit auprès du fournisseur d’immobilisations (404) : Débit 215 (15 000 €) + Débit 44562 (3 000 €) / Crédit 404 (18 000 €).',
        '12/03/N — Achat de composants électriques (charge) pour 10 000 € HT, TVA 20 % = 2 000 €, soit 12 000 € TTC. Paiement de 30 % au comptant par virement et 70 % à 30 jours : ATTENTION, 30 % de 12 000 € TTC = 3 600 € payés par 512, et 8 400 € au crédit de 401 !',
        '22/03/N — Vente de luminaires à des hôtels français pour 40 000 € HT, TVA collectée 20 % = 8 000 €, soit 48 000 € TTC facturés à crédit (Débit 411 : 48 000 € / Crédit 701 : 40 000 € + Crédit 44571 : 8 000 €).',
        '28/03/N — Paiement par prélèvement bancaire d’intérêts d’emprunt (500 €) et de la cotisation foncière des entreprises CFE (1 200 €) : AUCUNE TVA sur ces deux opérations (Débit 661 : 500 € et Débit 635 : 1 200 € / Crédit 512 : 1 700 €).',
        '31/03/N — Liquidation de la TVA de mars : TVA collectée (8 000 €) − TVA déductible sur immos (3 000 €) − TVA déductible sur B&S (2 000 €) = 3 000 € de TVA à décaisser (compte 44551), réglée au Trésor public le 19/04/N.'
      ]
    },
    journalEntries: [
      {
        title: 'Achats (immobilisation vs biens & services avec règlement partiel TTC) et Vente',
        rows: [
          { date: '04/03/N', compte: '215', intitule: 'Installations techniques, matériel et outillage (HT)', debit: 15000 },
          { date: '04/03/N', compte: '44562', intitule: 'État — TVA déductible sur immobilisations', debit: 3000, note: '44562 réservé à la classe 2 !' },
          { date: '04/03/N', compte: '404', intitule: 'Fournisseurs d’immobilisations (TTC)', credit: 18000 },
          { date: '12/03/N', compte: '601', intitule: 'Achats stockés — Matières premières (HT)', debit: 10000 },
          { date: '12/03/N', compte: '44566', intitule: 'État — TVA déductible sur autres biens et services', debit: 2000 },
          { date: '12/03/N', compte: '512', intitule: 'Banques (30 % du TTC = 30 % × 12 000)', credit: 3600, note: 'Jamais 30 % du HT !' },
          { date: '12/03/N', compte: '401', intitule: 'Fournisseurs (solde 70 % du TTC)', credit: 8400 },
          { date: '22/03/N', compte: '411', intitule: 'Clients (TTC)', debit: 48000 },
          { date: '22/03/N', compte: '701', intitule: 'Ventes de produits finis (HT)', credit: 40000 },
          { date: '22/03/N', compte: '44571', intitule: 'État — TVA collectée', credit: 8000 }
        ]
      },
      {
        title: 'Déclaration (liquidation) de la TVA au 31/03/N puis paiement',
        rows: [
          { date: '31/03/N', compte: '44571', intitule: 'État — TVA collectée (solde du mois)', debit: 8000 },
          { date: '31/03/N', compte: '44562', intitule: 'État — TVA déductible sur immobilisations', credit: 3000 },
          { date: '31/03/N', compte: '44566', intitule: 'État — TVA déductible sur autres biens et services', credit: 2000 },
          { date: '31/03/N', compte: '44551', intitule: 'État — TVA à décaisser (8 000 − 5 000)', credit: 3000, note: 'Dette nette envers le Trésor' },
          { date: '19/04/N', compte: '44551', intitule: 'État — TVA à décaisser (télérèglement)', debit: 3000 },
          { date: '19/04/N', compte: '512', intitule: 'Banques', credit: 3000 }
        ]
      }
    ],
    commonMistakes: [
      'Calculer la TVA à 20 % à partir d’un montant TTC en faisant « TTC × 20 % » : c’est FAUX ! Sur 120 € TTC, 120 × 20 % = 24 € est absurde ; il faut diviser le TTC par 1,20 pour retrouver 100 € HT (ou diviser le TTC par 6 pour obtenir directement les 20 € de TVA !).',
      'Utiliser 44566 pour l’achat d’un camion ou d’un ordinateur immobilisé alors qu’il faut impérativement utiliser 44562 (TVA déductible sur immobilisations).',
      'Rajouter de la TVA sur des intérêts bancaires (661), des salaires (641) ou une prime d’assurance (616).',
      'Classer la TVA à décaisser (44551) dans les charges d’impôts et taxes (635) : la liquidation de TVA ne touche que des comptes de classe 4 (Bilan) !'
    ],
    examTraps: [
      'Piège royal du Partiel Sorbonne (observé en Q1 2025) : « Achat de marchandises 200 000 € HT (TVA 20 %), payé 30 % au comptant et le solde à crédit ». L’étudiant pressé crédite 512 de 30 % × 200 000 = 60 000 €. ERREUR ! Tout paiement se calcule sur le TTC (240 000 € × 30 % = 72 000 € au crédit de 512, et 168 000 € au crédit de 401) !',
      'Piège « Calcul mental sans calculatrice » : pour passer de TTC à HT avec une TVA à 20 %, ne divisez pas péniblement par 1,2 : divisez par 6 pour avoir la TVA, puis multipliez par 5 pour avoir le HT (ex. 2 400 € TTC → 2 400 / 6 = 400 € de TVA et 2 000 € HT en deux secondes !).',
      'Piège « Exportation » : une entreprise française qui exporte 100 % de sa production aux États-Unis ne collecte pas de TVA française (0 € en 44571), mais elle CONSERVE le droit de récupérer toute la TVA déductible sur ses achats en France (elle est donc structurellement en Crédit de TVA 44567 remboursé par l’État).',
      'Piège « Véhicule de tourisme » : sauf exceptions (taxis, auto-écoles, loueurs), la TVA sur l’achat d’une voiture particulière de tourisme n’est fiscalement PAS récupérable ; l’immobilisation entre alors en classe 2 pour son coût TTC !'
    ],
    summaryPoints: [
      'Trois logiques fiscales : 635 (CET/CFE, taxe foncière = charges d’exploitation), 695 (IS = prélèvement final sur le bénéfice), 445xx (TVA = comptes de tiers au bilan, totalement neutres sur le résultat).',
      'Classes 2, 6 et 7 = toujours HT ; Comptes 401, 404, 411 et 512 = toujours TTC.',
      '44566 (TVA déductible sur B&S) et 44562 (TVA déductible sur immos) se débitent ; 44571 (TVA collectée) se crédite.',
      'En fin de mois : TVA à décaisser (44551) = 44571 − (44566 + 44562 + 44567 antérieur). Si le résultat est négatif, naissance d’un Crédit de TVA à reporter (44567 au débit).'
    ],
    ficheSynthetique: {
      rules: [
        'TVA neutre pour l’assujetti : jamais en classe 6 ni en classe 7.',
        'Règlement partiel (x % comptant) : toujours appliquer x % au montant TTC !',
        'Sans TVA : salaires/cotisations (64), intérêts financiers (661/76), assurances (616), impôts (63/695), exportations.',
        'Arrondi lors de la déclaration CA3 : les montants déclarés s’arrondissent à l’euro le plus proche (écart minime soldé en 658/758).'
      ],
      formulas: [
        'TTC = HT × 1,20  |  TVA (à 20 %) = HT × 0,20',
        'Astuce sans calculatrice (taux 20 %) : TVA = TTC / 6  et  HT = TTC − TVA = (TTC / 6) × 5',
        'TVA à décaisser (44551) = TVA collectée (44571) − TVA déductible (44566 + 44562) − Crédit antérieur (44567)'
      ],
      mustMemorize: [
        '44566 = TVA déductible sur biens et services (Débit) | 44562 = TVA déductible sur immobilisations (Débit).',
        '44571 = TVA collectée (Crédit) | 44551 = TVA à décaisser (Crédit) | 44567 = Crédit de TVA à reporter (Débit).',
        '635 = Impôts et taxes d’exploitation (CFE/CVAE) ≠ 695 = Impôts sur les bénéfices (IS).'
      ]
    },
    ficheExpress: {
      reflexes: [
        'Face à un montant TTC à 20 %, je divise immédiatement par 6 pour isoler la TVA sans calculatrice !',
        'J’associe 445-6 aux achats (comme classe 6) et 445-7 aux ventes (comme classe 7) ; si c’est une immo, je mets 4456-2 (comme classe 2) !',
        'Je vérifie qu’il n’y a pas d’intérêts (661) ou d’assurance avant d’appliquer machinalement 20 % de TVA.'
      ],
      goldenRule: 'Charges, Produits et Immos en HT ; Clients, Fournisseurs et Banque en TTC (y compris pour tout paiement partiel en %).',
      ultimateTrap:
        'Appliquer le pourcentage d’un paiement comptant (ex. 40 % payés par chèque) au montant HT au lieu du montant TTC !'
    },
    checkQuestions: [
      {
        question:
          'Une société achète des marchandises pour 15 000 € HT (TVA 20 %). Elle paie 40 % comptant par virement bancaire et le reste à 60 jours. Quel montant est inscrit au crédit du compte 512 Banques ?',
        options: ['6 000 €', '7 200 €', '9 000 €', '10 800 €'],
        correctIndex: 1,
        explanation:
          'Montant TTC de la facture = 15 000 × 1,20 = 18 000 € TTC. Le paiement comptant de 40 % s’applique obligatoirement au TTC : 40 % × 18 000 € = 7 200 € au crédit de 512 (et les 60 % restants, soit 10 800 €, au crédit de 401 Fournisseurs).'
      },
      {
        question:
          'Au titre du mois d’octobre, une entreprise affiche : TVA collectée = 14 000 € ; TVA déductible sur biens et services = 9 000 € ; TVA déductible sur immobilisations = 8 000 €. Que constate-t-elle lors de sa liquidation de TVA au 31/10 ?',
        options: [
          'Une TVA à décaisser (44551 au crédit) de 5 000 €.',
          'Une charge fiscale (635 au débit) de 3 000 €.',
          'Un crédit de TVA à reporter (44567 au débit) de 3 000 €.',
          'Un produit fiscal (771 au crédit) de 3 000 €.'
        ],
        correctIndex: 2,
        explanation:
          'Total TVA déductible = 9 000 + 8 000 = 17 000 €, supérieur à la TVA collectée (14 000 €). L’État doit 3 000 € à l’entreprise : on débite le compte d’actif 44567 « Crédit de TVA à reporter » pour 3 000 € (aucun impact sur les classes 6 ou 7).'
      },
      {
        question: 'Parmi les opérations suivantes réalisées en France, laquelle est soumise à la TVA ?',
        options: [
          'Les intérêts annuels payés à la banque sur un emprunt bancaire.',
          'La commission de service facturée par un expert-comptable ou un factor.',
          'Le versement des salaires bruts et des cotisations patronales URSSAF.',
          'Le paiement de la Cotisation Foncière des Entreprises (CFE).'
        ],
        correctIndex: 1,
        explanation:
          'Les honoraires d’expert-comptable et les commissions de service d’affacturage sont des prestations de services soumises à la TVA (20 %). En revanche, les intérêts financiers, les salaires/charges sociales et les impôts sont hors champ ou exonérés de TVA.'
      }
    ]
  },

  {
    id: 'ch4',
    slug: 'achats-ventes-rrr-immos',
    number: 4,
    theme: 'T1',
    themeLabel: 'Thème 1 — Fondements & Écritures courantes',
    title: 'Achats, Ventes, Charge vs Immobilisation & Réductions commerciales (RRR)',
    subtitle:
      'Savoir trancher entre classe 6 et classe 2 à l’achat, et ne jamais confondre une remise sur facture initiale (net commercial direct) avec un avoir ultérieur (609 / 709).',
    estimatedMinutes: 35,
    sourceDocs: [
      'CM n°3 & n°4 — Opérations d’exploitation courantes (Prof. S. Lefrancq)',
      'TD n°2 & n°3 — Factures de doit, factures d’avoir et immobilisations',
      'PCG 2025 — Art. 211-1, 213-8 et 611-1'
    ],
    relatedAccounts: ['205', '215', '2183', '401', '404', '411', '44562', '44566', '44571', '601', '6063', '607', '609', '615', '701', '706', '707', '7085', '709'],
    introduction:
      'Au quotidien, 80 % des écritures d’une entreprise commerciale ou industrielle portent sur des factures d’achats et de ventes. Deux décisions comptables majeures se posent à la lecture de chaque facture. Premièrement : le bien acheté est-il consommé rapidement par l’activité (Charge, classe 6) ou va-t-il servir durablement d’outil de travail pendant plusieurs années (Immobilisation, classe 2) ? Deuxièmement : comment traiter les réductions commerciales — Rabais, Remises, Ristournes (RRR) — selon qu’elles figurent directement sur la facture d’origine (« facture de doit ») ou sur une facture rectificative envoyée plus tard (« facture d’avoir ») ?',
    definition:
      'Une immobilisation (classe 2) est un actif identifiable, contrôlé par l’entité, destiné à servir de façon durable (> 12 mois) à son activité et porteur d’avantages économiques futurs, par opposition aux charges (classe 6) consommées sur l’exercice. Les réductions commerciales comprennent le Rabais (défaut de qualité ou retard de livraison), la Remise (réduction habituelle liée au volume commandé ou au statut du client) et la Ristourne (réduction calculée en fin de période sur une tranche de chiffre d’affaires cumulé).',
    simpleExplanation:
      'Si un concessionnaire Renault achète une Clio pour la revendre la semaine prochaine dans son showroom, c’est une Marchandise (charge d’achat 607). Si un cabinet d’architectes achète exactement la même Clio pour visiter ses chantiers pendant 4 ans, c’est une Immobilisation corporelle (Matériel de transport 2182) ! Quant aux réductions commerciales, retenez une règle enfantine : quand vous achetez un manteau affiché 200 € soldé à −10 % en caisse, votre ticket indique 180 € ; personne ne s’amuse à enregistrer 200 € puis −20 € : en comptabilité non plus ! Sur une facture initiale, on enregistre directement le Net commercial (180 € HT). Ce n’est que si vous rentrez chez vous, découvrez un bouton cassé et obtenez une semaine plus tard un remboursement partiel (« avoir » de 20 € HT) qu’il faut utiliser un compte spécial de correction (609 chez l’acheteur, 709 chez le vendeur) pour ne pas effacer l’écriture d’origine !',
    accountingMechanism: [
      'Critères Charge (classe 6) vs Immobilisation (classe 2) : 1) Destination et durée d’utilisation > 12 mois → classe 2 (20 Immobilisations incorporelles : logiciels, brevets ; 21 Corporelles : terrains, constructions, machines 215, véhicules 2182, informatique 2183) avec TVA en 44562 et dette en 404. 2) Tolérance fiscale et comptable des biens de faible valeur : les petits matériels, outillages, mobiliers de bureau et logiciels dont la valeur unitaire est ≤ 500 € HT peuvent être enregistrés directement en charges (6063/6064) ! 3) Entretien vs Amélioration : une réparation courante qui maintient le bien en état normal est une charge (615 Entretien et réparations), tandis qu’une dépense qui augmente la capacité de production ou prolonge la durée de vie de l’actif est immobilisée en classe 2.',
      'Nomenclature essentielle des achats et ventes : Marchandises achetées pour être revendues en l’état → Achat en 607 / Vente en 707 (activité de négoce). Matières premières transformées → Achat en 601 / Vente de produits finis en 701 (activité industrielle). Prestations de services vendues → 706. Frais de port refacturés forfaitairement aux clients → 7085 Ports et frais accessoires facturés (soumis à la même TVA que la marchandise transportée !).',
      'Coût d’entrée d’une immobilisation (PCG art. 213-8) : Prix d’achat HT net de RRR + tous les coûts directement attribuables engagés pour mettre l’actif en place et en état de fonctionner (frais de livraison, transport, manutention, installation, montage, droits de douane). Ces frais accessoires entrent dans le compte 21xx lui-même, pas en classe 6 !',
      'RRR figurant SUR LA FACTURE INITIALE (« facture de doit ») : les rabais et remises se calculent « en cascade » (ex. 1 000 € − remise 10 % = 900 €, puis − remise 5 % sur 900 € = 855 €, et JAMAIS −15 % !). Règle cardinale : les RRR sur facture initiale NE SONT JAMAIS COMPTABILISÉS ! On enregistre directement le dernier Net commercial HT en 607 (acheteur) et 707 (vendeur), et la TVA est calculée sur ce Net commercial HT.',
      'Facture d’AVOIR ultérieure : attention à bien distinguer DEUX types d’avoirs ! Cas A : Retour physique de marchandises non conformes → on contre-passe directement les comptes initiaux (Vendeur : Débit 707 HT + Débit 44571 TVA / Crédit 411 TTC ; Acheteur : Débit 401 TTC / Crédit 607 HT + Crédit 44566 TVA). Cas B : RRR accordé HORS facture sans retour de marchandise (rabais après livraison ou ristourne de fin d’année) → interdiction de toucher à 607/707, utilisation obligatoire des comptes à terminaison 9 : chez le vendeur Débit 709 « RRR accordés par l’entreprise » (HT) + Débit 44571 (TVA diminuée) / Crédit 411 (TTC) ; chez l’acheteur Débit 401 (TTC) / Crédit 609 « RRR obtenus sur achats » (HT) + Crédit 44566 (TVA déductible reversée).'
    ],
    companyExample: {
      company: 'Éditions Saint-Michel SAS (Vendeur) & Librairie du Panthéon (Acheteur)',
      context:
        'Suivi en miroir d’une vente de livres avec remises en cascade, frais de port, retour partiel et rabais sur facture d’avoir (taux de TVA normal 20 % retenu pour la clarté des calculs).',
      steps: [
        '10/10/N — Facture de doit n° 410 : prix brut catalogue 10 000 € HT ; 1re remise 10 % (−1 000 € → sous-total 9 000 €) ; 2e remise 5 % sur 9 000 € (−450 €) → Net commercial = 8 550 € HT. Port forfaitaire facturé : +150 € HT. Total HT imposable = 8 700 € HT ; TVA 20 % = 1 740 € ; Net à payer TTC = 10 440 €. Aucune trace des 1 450 € de remises dans les comptes !',
        '14/10/N — La Librairie achète également 3 imprimantes à tickets à 180 € HT l’unité (total 540 € HT, mais valeur unitaire ≤ 500 € HT) : elle utilise la tolérance fiscale et les passe directement en charge 6063 Petit équipement (HT 540 €, TVA 44566 = 108 €) au lieu de les immobiliser.',
        '18/10/N — Facture d’avoir n° AV-12 : 1) Retour de cartons abîmés pour une valeur nette commerciale de 500 € HT (contre-passation directe de 707/607) ; 2) Rabais commercial supplémentaire de 300 € HT sur les livres conservés légèrement cornés (enregistrement obligatoire en 709 chez l’éditeur et en 609 chez le libraire !). Régularisation obligatoire de la TVA (20 % × 800 € = 160 €) et diminution de la créance/dette TTC de 960 €.'
      ]
    },
    journalEntries: [
      {
        title: 'Chez le VENDEUR (Éditions Saint-Michel) : Facture initiale au Net commercial puis Facture d’avoir',
        rows: [
          { date: '10/10/N', compte: '411', intitule: 'Clients — Librairie du Panthéon (TTC)', debit: 10440 },
          { date: '10/10/N', compte: '707', intitule: 'Ventes de marchandises (Net commercial HT : 8 550)', credit: 8550, note: 'Remises jamais comptabilisées !' },
          { date: '10/10/N', compte: '7085', intitule: 'Ports et frais accessoires facturés (HT)', credit: 150 },
          { date: '10/10/N', compte: '44571', intitule: 'État — TVA collectée (20 % × 8 700)', credit: 1740 },
          { date: '18/10/N', compte: '707', intitule: 'Ventes de marchandises (retour physique HT)', debit: 500, note: 'Retour = débit direct de 707' },
          { date: '18/10/N', compte: '709', intitule: 'RRR accordés par l’entreprise (rabais sur avoir HT)', debit: 300, note: 'RRR hors facture = 709 au Débit' },
          { date: '18/10/N', compte: '44571', intitule: 'État — TVA collectée (diminution TVA : 20 % × 800)', debit: 160 },
          { date: '18/10/N', compte: '411', intitule: 'Clients — Librairie du Panthéon (avoir TTC)', credit: 960 }
        ]
      },
      {
        title: 'Chez l’ACHETEUR (Librairie du Panthéon) : Facture initiale puis Facture d’avoir en miroir',
        rows: [
          { date: '10/10/N', compte: '607', intitule: 'Achats de marchandises (Net commercial HT)', debit: 8550 },
          { date: '10/10/N', compte: '6241', intitule: 'Transports sur achats (ou 6087 frais accessoires HT)', debit: 150 },
          { date: '10/10/N', compte: '44566', intitule: 'État — TVA déductible sur autres biens et services', debit: 1740 },
          { date: '10/10/N', compte: '401', intitule: 'Fournisseurs — Éditions Saint-Michel (TTC)', credit: 10440 },
          { date: '18/10/N', compte: '401', intitule: 'Fournisseurs — Éditions Saint-Michel (avoir TTC)', debit: 960 },
          { date: '18/10/N', compte: '607', intitule: 'Achats de marchandises (retour physique HT)', credit: 500 },
          { date: '18/10/N', compte: '609', intitule: 'RRR obtenus sur achats (rabais sur avoir HT)', credit: 300, note: 'RRR hors facture = 609 au Crédit' },
          { date: '18/10/N', compte: '44566', intitule: 'État — TVA déductible sur autres B&S (annulation)', credit: 160 }
        ]
      }
    ],
    commonMistakes: [
      'Additionner deux remises successives de 10 % et 10 % en faisant 20 % : en cascade, 100 × 0,90 × 0,90 = 81 (soit 19 % de réduction réelle, pas 20 % !).',
      'Utiliser les comptes 609 ou 709 pour enregistrer une remise qui figure déjà sur la facture initiale : 609 et 709 sont EXCLUSIVEMENT réservés aux factures d’avoir ultérieures !',
      'Oublier de régulariser la TVA (44566 au crédit chez l’acheteur, 44571 au débit chez le vendeur) lors de l’enregistrement d’une facture d’avoir.',
      'Enregistrer les frais d’installation et de livraison d’une machine industrielle en charges (624/615) alors qu’ils doivent être inclus dans le coût d’acquisition de l’immobilisation (215).'
    ],
    examTraps: [
      'Piège « Retour vs Rabais sur avoir » : un retour de marchandises sur avoir annule la vente/l’achat lui-même (on débite 707 / crédite 607), tandis qu’un RRR accordé après-coup sans retour du bien s’enregistre impérativement en 709 (débit) et 609 (crédit) !',
      'Piège « Seuil des 500 € HT » : le seuil de tolérance fiscale de 500 € s’apprécie PAR BIEN UNITAIRE et HORS TAXES (ex. achat de 10 chaises de bureau à 120 € HT pièce = facture totale de 1 200 € HT, mais prix unitaire 120 € ≤ 500 € HT → passage direct autorisé en charge 6064 !).',
      'Piège « Sens inversé des comptes 609 et 709 » : 609 est en classe 6 mais a un solde CRÉDITEUR (il vient diminuer les achats de l’exercice) ; 709 est en classe 7 mais a un solde DÉBITEUR (il vient diminuer le chiffre d’affaires de l’exercice).',
      'Piège « Escompte financier hors programme » : ne confondez pas une remise commerciale (liée au volume/client) avec un escompte de règlement (lié à un paiement anticipé, comptes 665/765, hors programme de L1 Sorbonne cette année).'
    ],
    summaryPoints: [
      'Une immobilisation (cl. 2) sert durablement (> 12 mois) à l’activité et entre au bilan pour son prix d’achat HT net de RRR + frais directs de mise en service (tolérance en charge cl. 6 si valeur unitaire ≤ 500 € HT).',
      'Sur une facture de doit initiale, les RRR se calculent en cascade et ne se comptabilisent jamais : seul le Net commercial HT est enregistré.',
      'Sur une facture d’avoir ultérieure, un retour s’impute sur 607/707 tandis qu’un RRR hors facture s’enregistre en 609 (crédit acheteur) et 709 (débit vendeur), toujours avec régularisation de la TVA.'
    ],
    ficheSynthetique: {
      rules: [
        'Immobilisation (cl. 2 + TVA 44562 + Tiers 404) ≠ Charge (cl. 6 + TVA 44566 + Tiers 401).',
        'Coût d’entrée immo = Prix d’achat HT net de RRR + Coûts directs d’acheminement et d’installation.',
        'RRR sur facture initiale = invisibles en comptabilité (enregistrement au Net commercial HT).',
        'RRR sur facture d’avoir = 709 au Débit (vendeur) / 609 au Crédit (acheteur) + ajustement TVA.'
      ],
      formulas: [
        'Remises en cascade r1 puis r2 : Net commercial = Brut HT × (1 − r1) × (1 − r2)',
        'Chiffre d’affaires net = Ventes brutes (701..708) − RRR accordés par l’entreprise (709)',
        'Achats nets = Achats bruts (601..607) + Frais accessoires (608) − RRR obtenus sur achats (609)'
      ],
      mustMemorize: [
        '609 = RRR obtenus sur achats (Crédit, diminue les charges) | 709 = RRR accordés (Débit, diminue les produits).',
        'Seuil petits matériels/logiciels en charges (606) : valeur unitaire ≤ 500 € HT.',
        '7085 = Ports et frais accessoires facturés aux clients (soumis à TVA).'
      ]
    },
    ficheExpress: {
      reflexes: [
        'Je regarde d’abord le type de document : « Facture de doit » → j’ignore les lignes de remise et je prends directement le Net commercial HT !',
        'Si le document est une « Facture d’avoir » pour rabais/ristourne → je sors immédiatement 709 (Débit vendeur) ou 609 (Crédit acheteur) + TVA !',
        'Si on achète une machine avec frais de livraison et montage → j’additionne tout en HT dans le compte 215 !'
      ],
      goldenRule: 'Jamais de 609/709 sur une facture initiale ; toujours 609/709 (avec TVA !) pour un RRR sur facture d’avoir.',
      ultimateTrap:
        'Additionner deux pourcentages de remise (10 % + 5 % ≠ 15 %, c’est 14,5 %) ou comptabiliser un compte 709 sur une facture de vente ordinaire !'
    },
    checkQuestions: [
      {
        question:
          'Un fournisseur adresse une facture initiale mentionnant : Marchandises brutes 2 000 € HT, remise 10 %, puis seconde remise 10 %, TVA 20 %. Quel montant est enregistré au débit du compte 607 chez l’acheteur ?',
        options: ['1 600 €', '1 620 €', '1 944 €', '2 000 € avec 380 € au crédit de 609'],
        correctIndex: 1,
        explanation:
          'Calcul en cascade : 1re remise 10 % → 2 000 × 0,90 = 1 800 € ; 2e remise 10 % sur 1 800 € → 1 800 × 0,90 = 1 620 € HT (Net commercial). Sur une facture initiale, on enregistre directement 1 620 € au débit de 607 sans utiliser le compte 609.'
      },
      {
        question:
          'Une usine acquiert un robot d’assemblage facturé 50 000 € HT (remise sur facture 4 %, frais de livraison et d’installation par le constructeur 2 000 € HT, TVA 20 %). Pour quelle valeur brute entre-t-il au débit du compte 215 ?',
        options: ['48 000 €', '50 000 €', '52 000 €', '60 000 €'],
        correctIndex: 1,
        explanation:
          'Coût d’acquisition HT = Prix net commercial (50 000 × 0,96 = 48 000 € HT) + coûts directement attribuables à la mise en état de marche (2 000 € HT) = 50 000 € HT au débit du compte 215 (et 10 000 € de TVA en 44562).'
      },
      {
        question:
          'En fin d’année, un grossiste accorde à son meilleur client une ristourne de fidélité de 1 500 € HT (TVA 20 %) par facture d’avoir. Quelle est l’écriture exacte chez le grossiste (vendeur) ?',
        options: [
          'Débit 707 (1 500 €) et Débit 44571 (300 €) / Crédit 411 (1 800 €)',
          'Débit 709 (1 500 €) et Débit 44571 (300 €) / Crédit 411 (1 800 €)',
          'Débit 411 (1 800 €) / Crédit 709 (1 500 €) et Crédit 44571 (300 €)',
          'Débit 609 (1 500 €) et Débit 44566 (300 €) / Crédit 411 (1 800 €)'
        ],
        correctIndex: 1,
        explanation:
          'Il s’agit d’une ristourne hors facture initiale accordée par le vendeur : on débite 709 « RRR accordés par l’entreprise » (1 500 € HT) et on diminue la TVA collectée au débit de 44571 (300 €), par le crédit de 411 Clients (1 800 € TTC).'
      }
    ]
  },

  {
    id: 'ch5',
    slug: 'financement-affacturage-titres-paie',
    number: 5,
    theme: 'T1',
    themeLabel: 'Thème 1 — Fondements & Écritures courantes',
    title: 'Emprunts, Affacturage, Portefeuille Titres & Paie de base',
    subtitle:
      'Maîtriser les 3 profils d’emprunts, le double prélèvement du factor (avec et sans TVA), les 4 catégories de titres financiers et la structure comptable du coût salarial.',
    estimatedMinutes: 45,
    sourceDocs: [
      'CM n°4 & n°5 — Financement, Trésorerie, Titres et Personnel (Prof. S. Lefrancq)',
      'TD n°3 & n°4 — Emprunts, affacturage, titres et charges de personnel',
      'Annales CC1 & Partiel Sorbonne — Classification des obligations et affacturage'
    ],
    relatedAccounts: ['164', '261', '271', '272', '273', '411', '421', '431', '44566', '467', '503', '506', '512', '612', '6225', '6271', '641', '645', '661', '761', '764'],
    introduction:
      'Au-delà des achats et ventes de marchandises, quatre opérations courantes structurent la vie financière et sociale de toute entreprise — et constituent des mines de QCM au partiel de Paris 1 : 1) Comment l’entreprise se finance-t-elle à long terme (emprunts bancaires selon 3 profils de remboursement, ou crédit-bail) ? 2) Comment mobilise-t-elle immédiatement ses créances clients grâce à l’affacturage (*factoring*) ? 3) Dans quel compte classe-t-elle les actions et obligations qu’elle achète ? 4) Comment comptabilise-t-elle les salaires et les cotisations sociales sans compter deux fois la part salariale ?',
    definition:
      'L’emprunt indivis (164) est une dette financière dont chaque échéance (annuité) comprend une part de remboursement du capital (amortissement financier, qui diminue le compte 164) et une part d’intérêts rémunérant le prêteur (charge financière 661 calculée sur le capital restant dû). L’affacturage est le transfert de propriété de créances commerciales à un établissement financier spécialisé (le Factor) qui en assure le financement immédiat et le recouvrement moyennant commission et intérêts. Les titres financiers sont classés à l’actif (261, 273, 271/272 ou 503/506) exclusivement selon l’intention de détention de l’entreprise et la nature juridique du titre.',
    simpleExplanation:
      '1) Emprunt : rembourser le capital prêté n’est pas une charge (vous rendez juste l’argent qu’on vous avait confié) ; seul l’intérêt payé en plus est une vraie charge (661, sans TVA !). 2) Affacturage : au lieu d’attendre 60 jours que vos clients paient 12 000 € TTC, vous vendez la facture à un Factor qui vous vire le cash tout de suite en retenant deux frais : sa commission de gestion/recouvrement (c’est un service → 6225 AVEC TVA !) et l’intérêt pour l’avance d’argent sur 60 jours (c’est un intérêt financier → 661 SANS TVA !). 3) Titres : tout dépend de « pourquoi » vous achetez ! Pour diriger/contrôler durablement une filiale → 261 ; pour gérer un portefeuille d’actions à long terme sans vous mêler de la gestion → 273 TIAP ; pour garder durablement des obligations → 272 ; pour placer un excédent de cash sur 3 mois → 503/506 VMP ! 4) Paie : le salarié ne « coûte » pas Salaire brut + Cotisations salariales + Cotisations patronales ! Les cotisations salariales sont DÉJÀ dedans le Salaire brut (641) : l’employeur les retient sur la fiche de paie pour les reverser à l’URSSAF avec ses propres cotisations patronales (645).',
    accountingMechanism: [
      'Les 3 modalités de remboursement d’un emprunt (capital C0, taux i, durée n) — comparaison exigée en QCM : 1) Remboursement IN FINE : aucun capital remboursé de l’année 1 à n−1 (Capital restant dû = C0 constant → Intérêts = C0 × i constants chaque année !), puis 100 % du capital C0 remboursé d’un bloc la dernière année n. C’est le mode dont le coût total en intérêts est LE PLUS ÉLEVÉ (car on garde toute la dette jusqu’à la fin). 2) AMORTISSEMENT CONSTANT : chaque année on rembourse la même fraction de capital (A = C0 / n constant) → le capital restant dû baisse régulièrement → les intérêts décroissent → les annuités (Amortissement + Intérêts) DÉCROISSENT. C’est le mode dont le coût total en intérêts est LE PLUS FAIBLE des trois ! 3) ANNUITÉS CONSTANTES : le versement total (Annuité = Amortissement + Intérêts) est FIXE chaque année → comme les intérêts décroissent, la part de capital remboursé (amortissement) CROÎT d’année en année. Coût total d’intérêts intermédiaire. (Rappel Crédit-bail en PCG social : le bien loué n’entre PAS au bilan, chaque loyer passe en 612 Redevances de crédit-bail + TVA).',
      'Affacturage (*Factoring*) : l’entreprise transfère ses factures clients pour leur montant TTC (Crédit 411 Clients TTC). En contrepartie, elle reçoit le virement net en 512 Banques (ou constate une créance sur le factor en 467 avant virement, diminuée d’une éventuelle retenue de garantie) après déduction : a) de la commission d’affacturage HT au Débit de 6225 « Rémunérations d’affacturage » + TVA déductible 20 % au Débit de 44566 ; b) de la commission de financement (intérêts précomptés) au Débit de 661 (ou 668) STRICTEMENT EXONÉRÉE DE TVA !',
      'Classification rigoureuse du portefeuille titres : 1) 261 Titres de participation = actions/parts sociales détenues durablement pour exercer une influence ou un contrôle sur l’émetteur (présomption fiscale/comptable dès 10 % du capital). 2) 273 TIAP (Titres Immobilisés de l’Activité de Portefeuille) = actions/parts détenues à long terme pour en retirer une rentabilité satisfaisante SANS aucune intervention dans la gestion des sociétés cibles. 3) 271 (actions) et 272 (obligations / bons) Autres titres immobilisés = titres que l’entité a l’intention ou l’obligation de conserver durablement sans relever de 261/273. RÈGLE CAPITALE : une OBLIGATION est un titre de créance sans droit de vote ; elle ne peut JAMAIS être en 261 ni en 273 ! Détenue durablement, elle va obligatoirement en 272 ! 4) 503 (actions) et 506 (obligations) Valeurs Mobilières de Placement (VMP, classe 5) = placement de trésorerie à court terme spéculatif et liquide.',
      'Option comptable sur les frais d’acquisition de titres (frais de courtage bancaire à l’achat) : le PCG offre une option globale (permanence des méthodes) — soit incorporer ces frais directement dans le coût d’entrée des titres (débit 261/27x/50x), soit les comptabiliser immédiatement en charges externes au débit de 6271 « Frais sur titres (achat, vente, garde) » (+ TVA 44566 si commission soumise). Les revenus perçus ensuite (dividendes d’actions, coupons d’obligations) s’enregistrent au crédit de 761 (participations), 762 (autres titres immos) ou 764 (VMP), toujours SANS TVA.',
      'Mécanisme de la Paie (coût du facteur travail) : 1) Constatation des salaires bruts : Débit 641 « Rémunérations du personnel » (montant BRUT) par le Crédit de 431 « Sécurité sociale / URSSAF » (pour la part des cotisations SALARIALES retenues à la source) et le Crédit de 421 « Personnel — Rémunérations dues » (ou directement 512 Banques, hors prélèvement à la source) pour le Salaire NET à payer (Net = Brut − Cotisations salariales). 2) Constatation des charges patronales : Débit 645 « Charges de sécurité sociale et de prévoyance » par le Crédit de 431 (pour la part PATRONALE). Au total : Coût global pour l’employeur au Compte de résultat = 641 (Brut) + 645 (Patronales) ; Dette totale envers l’URSSAF (431) = Salariales + Patronales !'
    ],
    companyExample: {
      company: 'TechNova Robotique SAS',
      context:
        'Opérations financières et sociales du mois de novembre N : cession de créances au factor EuroFactor, investissement en titres, échéance d’emprunt et paie mensuelle.',
      steps: [
        '05/11/N — Remise au factor EuroFactor d’un lot de créances clients de 24 000 € TTC. Le factor retient une commission de gestion de 500 € HT (+ 20 % de TVA = 100 €) et un intérêt de financement de 200 € (sans TVA !), puis vire le solde net de 24 000 − 600 − 200 = 23 200 € sur le compte bancaire 512.',
        '12/11/N — Achat en bourse de 100 obligations d’État OAT conservées jusqu’à leur maturité dans 5 ans pour 10 000 € + 50 € HT de frais de courtage (TVA 10 €), l’entreprise ayant choisi l’option d’enregistrement des frais sur titres en charges : les obligations vont impérativement en 272 (10 000 €) et les frais en 6271 (50 €) + 44566 (10 €).',
        '20/11/N — Paiement de la 1re annuité d’un emprunt de 60 000 € sur 3 ans à amortissement constant au taux annuel de 5 % : Amortissement du capital = 60 000 / 3 = 20 000 € (Débit 164) + Intérêts = 60 000 × 5 % = 3 000 € (Débit 661, sans TVA) = Annuité totale prélevée en banque de 23 000 € (Crédit 512). (L’an prochain, l’intérêt ne sera plus que de 40 000 × 5 % = 2 000 € !).',
        '30/11/N — Paie du mois : salaires bruts = 40 000 € ; cotisations salariales = 8 800 € (soit salaires nets versés aux salariés = 31 200 €) ; cotisations patronales = 16 000 €. Le coût total en charges pour TechNova est de 40 000 (641) + 16 000 (645) = 56 000 €, et le virement dû à l’URSSAF (431) sera de 8 800 + 16 000 = 24 800 €.'
      ]
    },
    journalEntries: [
      {
        title: 'Affacturage (commission avec TVA vs intérêt sans TVA) & Achat d’obligations durables',
        rows: [
          { date: '05/11/N', compte: '512', intitule: 'Banques (virement net reçu du factor)', debit: 23200 },
          { date: '05/11/N', compte: '6225', intitule: 'Rémunérations d’affacturage (commission HT)', debit: 500, note: 'Service soumis à TVA' },
          { date: '05/11/N', compte: '44566', intitule: 'État — TVA déductible sur autres B&S (20 % × 500)', debit: 100 },
          { date: '05/11/N', compte: '661', intitule: 'Charges d’intérêts (commission de financement)', debit: 200, note: 'Intérêt : JAMAIS de TVA !' },
          { date: '05/11/N', compte: '411', intitule: 'Clients (créances TTC transférées au factor)', credit: 24000 },
          { date: '12/11/N', compte: '272', intitule: 'Titres immobilisés (droit de créance — obligations)', debit: 10000, note: 'Obligation durable = 272' },
          { date: '12/11/N', compte: '6271', intitule: 'Frais sur titres (option comptabilisation en charges)', debit: 50 },
          { date: '12/11/N', compte: '44566', intitule: 'État — TVA déductible sur autres B&S', debit: 10 },
          { date: '12/11/N', compte: '512', intitule: 'Banques', credit: 10060 }
        ]
      },
      {
        title: 'Échéance annuelle d’emprunt & Comptabilisation complète de la Paie',
        rows: [
          { date: '20/11/N', compte: '164', intitule: 'Emprunts auprès des établ. de crédit (amort. capital)', debit: 20000, note: 'Baisse dette Passif (pas une charge)' },
          { date: '20/11/N', compte: '661', intitule: 'Charges d’intérêts (5 % sur 60 000 restant dus)', debit: 3000, note: 'Vraie charge financière sans TVA' },
          { date: '20/11/N', compte: '512', intitule: 'Banques (annuité prélevée)', credit: 23000 },
          { date: '30/11/N', compte: '641', intitule: 'Rémunérations du personnel (Salaires BRUTS)', debit: 40000, note: 'Inclut déjà la part salariale !' },
          { date: '30/11/N', compte: '645', intitule: 'Charges de sécurité sociale et de prévoyance (Patronales)', debit: 16000 },
          { date: '30/11/N', compte: '431', intitule: 'Sécurité sociale — URSSAF (8 800 sal. + 16 000 pat.)', credit: 24800 },
          { date: '30/11/N', compte: '512', intitule: 'Banques (ou 421 Rémunérations dues : Salaires NETS)', credit: 31200, note: 'Net = 40 000 − 8 800' }
        ]
      }
    ],
    commonMistakes: [
      'Appliquer 20 % de TVA sur la commission de financement (intérêts 661) lors d’une opération d’affacturage : seule la commission de service/gestion (6225) supporte la TVA !',
      'Classer des obligations achetées pour 5 ans en 261 (Titres de participation) ou en 273 (TIAP) : 261 et 273 sont réservés aux ACTIONS/parts sociales ; une obligation durable s’enregistre exclusivement en 272 !',
      'Additionner Salaire Brut + Cotisations salariales + Cotisations patronales pour calculer le coût salarial de l’employeur : c’est compter deux fois les cotisations salariales ! Coût employeur = Brut (641) + Patronales (645).',
      'Débiter un compte de charge pour la totalité de l’annuité d’emprunt : seule la part d’intérêts va en 661, le remboursement du capital débite le compte de bilan 164.'
    ],
    examTraps: [
      'Piège « Comparaison du coût des 3 emprunts » (sans calculatrice) : à capital, taux et durée identiques, le coût total en intérêts vérifie TOUJOURS : Amortissement constant < Annuités constantes < In fine !',
      'Piège « Évolution de la part de capital dans un emprunt à annuités constantes » : l’annuité totale est fixe, les intérêts diminuent chaque année, donc l’amortissement du capital AUGMENTE chaque année !',
      'Piège « 261 vs 273 TIAP vs 503 VMP » : acheter 0,5 % des actions de LVMH pour placer un excédent de trésorerie sur 2 mois = 503 VMP ; acheter 2 % d’actions diversifiées sur 6 ans pour le rendement sans siéger au conseil ni influencer la gestion = 273 TIAP ; acheter 25 % d’un fournisseur stratégique pour peser sur ses décisions = 261 Titres de participation.',
      'Piège « Crédit-bail en comptes sociaux » : en comptabilité individuelle française (PCG), l’entreprise locataire n’est pas juridiquement propriétaire du bien avant la levée d’option finale → 0 € en classe 2 et 0 € d’amortissement, uniquement des loyers en 612 !'
    ],
    summaryPoints: [
      'Emprunts (164) : Annuité = Amortissement du capital (débit 164) + Intérêts (débit 661, sans TVA). Coût total d’intérêts : Amortissement constant < Annuités constantes < In fine.',
      'Affacturage : cession TTC des créances clients (crédit 411) contre cash net de la commission d’affacturage (6225 + TVA 44566) et des intérêts de financement (661 sans TVA).',
      'Titres : 261 Participation (actions, influence durable) ; 273 TIAP (actions, rendement long terme sans intervention) ; 271/272 Autres titres immos (dont toutes les obligations durables en 272) ; 503/506 VMP (placement court terme). Frais d’achat : sur option, incorporés au coût du titre ou en 6271.',
      'Paie : Charges employeur = 641 (Brut) + 645 (Charges patronales) ; Crédit 431 = Salariales + Patronales ; Crédit 512/421 = Salaire Net (Brut − Salariales).'
    ],
    ficheSynthetique: {
      rules: [
        'Intérêts d’emprunt (661) = Capital restant dû en début de période × taux d’intérêt (jamais de TVA).',
        'Factoring : 2 commissions à séparer → gestion/recouvrement (6225 + TVA) vs financement/avance (661 sans TVA).',
        'Obligations durables → toujours 272 (jamais 261 ni 273). Actions court terme → 503 VMP.',
        'Cotisations salariales = prélevées sur le brut du salarié (aucune charge supplémentaire pour l’entreprise au-delà du 641).'
      ],
      formulas: [
        'Annuité d’emprunt = Amortissement du capital + Intérêts de la période',
        'Salaire Net à payer = Salaire Brut (641) − Cotisations salariales',
        'Coût total du personnel pour l’employeur = Salaire Brut (641) + Charges patronales (645)',
        'Total dû aux organismes sociaux (431) = Cotisations salariales + Cotisations patronales'
      ],
      mustMemorize: [
        '261 = Participation | 273 = TIAP | 272 = Obligations immobilisées | 503/506 = VMP.',
        '6225 = Rémunérations d’affacturage (+ TVA) | 6271 = Frais sur titres | 612 = Redevances de crédit-bail.',
        'Hiérarchie du coût total d’un emprunt : Amortissement constant (le moins cher) < Annuités constantes < In fine (le plus cher).'
      ]
    },
    ficheExpress: {
      reflexes: [
        'Affacturage en QCM : je mets la TVA uniquement sur la commission d’affacturage (6225), jamais sur l’intérêt (661) !',
        'Titres en QCM : je vérifie d’abord « Action ou Obligation ? » (Obligation durable = 272 direct), puis « Court terme ou Long terme ? », puis « Influence ou sans intervention ? ».',
        'Paie en QCM : je barre immédiatement toute proposition qui additionne Brut + Salariales + Patronales !'
      ],
      goldenRule: 'Coût employeur = Brut (641) + Patronales (645) ; Intérêts = toujours sans TVA ; Obligations durables = toujours 272.',
      ultimateTrap:
        'Compter les cotisations salariales comme une charge s’ajoutant au salaire brut, ou mettre de la TVA sur les intérêts d’affacturage !'
    },
    checkQuestions: [
      {
        question:
          'Une entreprise cède au factor une créance client de 12 000 € TTC. Le factor prélève une commission d’affacturage de 300 € HT (TVA 20 %) et des intérêts de financement de 150 €. Quel montant net l’entreprise reçoit-elle sur son compte bancaire 512 ?',
        options: ['11 460 €', '11 490 €', '11 550 €', '9 490 €'],
        correctIndex: 1,
        explanation:
          'La commission de service supporte 20 % de TVA : 300 + 60 = 360 € TTC. Les intérêts de financement (150 €) sont exonérés de TVA. Virement net reçu en 512 = 12 000 − 360 − 150 = 11 490 €.'
      },
      {
        question:
          'Une société industrielle achète des obligations émises par EDF avec l’intention de les conserver 7 ans jusqu’à leur remboursement. Dans quel compte du PCG doit-elle les enregistrer ?',
        options: [
          '261 — Titres de participation',
          '273 — Titres immobilisés de l’activité de portefeuille (TIAP)',
          '272 — Titres immobilisés (droit de créance)',
          '506 — Obligations (Valeurs mobilières de placement)'
        ],
        correctIndex: 2,
        explanation:
          'L’intention de détention est durable (7 ans → classe 2, donc pas 506 VMP). Or une obligation est un titre de créance et non un titre de capital : elle ne peut figurer ni en 261 ni en 273, mais obligatoirement en 272.'
      },
      {
        question:
          'Les bulletins de paie du mois indiquent : Salaires bruts = 50 000 €, Cotisations salariales = 11 000 €, Cotisations patronales = 21 000 €. Quel est le montant total des charges de personnel inscrit au Compte de résultat de l’employeur ?',
        options: ['61 000 €', '71 000 €', '82 000 €', '39 000 €'],
        correctIndex: 1,
        explanation:
          'Les cotisations salariales (11 000 €) sont déjà comprises dans les salaires bruts (50 000 € en 641). Les charges de personnel de l’employeur s’élèvent donc à : Salaires bruts (50 000 €) + Cotisations patronales (21 000 € en 645) = 71 000 €.'
      }
    ]
  },
];
