'use strict';
// =====================================================================
// CONTENUS DE LA VERSION TELEPHONE : textes a modifier ici.
// Repris de la borne PC 3.7.7 (decembre 2026), sans aucun nom de personne.
// Les noms d'icones sont ceux de js/icones.js (Lucide).
// =====================================================================

const PARCOURS = {
  sc: {
    nom: 'Organisation et Supply Chain',
    court: 'Supply Chain',
    ic: 'truck',
    couleur: '#f26b1d',
    img: 'img/photo-supply.jpg',
    pitch: 'Organiser les flux de la chaîne logistique globale, du fournisseur jusqu\'au client, et piloter la performance par les indicateurs.',
    metiers: ['Responsable de plateforme logistique', 'Planificateur supply chain', 'Supply chain manager', 'Responsable de production']
  },
  qse: {
    nom: 'Qualité et Management Intégré',
    court: 'Qualité & QHSE',
    ic: 'shield-check',
    couleur: '#12a46f',
    img: 'img/photo-qualite.jpg',
    pitch: 'Faire progresser l\'entreprise en qualité, hygiène, sécurité, santé, environnement et développement durable, jusqu\'à la certification.',
    metiers: ['Animateur QHSE', 'Chargé d\'affaires QHSE', 'Conseiller prévention des risques', 'Responsable environnement / RSE']
  },
  num: {
    nom: 'Management de la Transformation Digitale',
    court: 'Digitalisation',
    ic: 'cpu',
    couleur: '#2f6fed',
    img: 'img/photo-digital.jpg',
    pitch: 'Accompagner l\'usine connectée (cobotique, IA, data, réalité augmentée, ERP) en gardant l\'humain au centre de l\'organisation.',
    metiers: ['Paramétreur ERP', 'Data manager', 'Chef de projet informatique', 'Coordinateur des processus numériques']
  }
};

const POINTS_FORTS = [
  {
    ic: 'briefcase',
    t: 'L\'apprentissage dès la 1re année',
    d: 'Rythme 2 semaines à l\'IUT / 2 semaines en entreprise dès le BUT 1 : un salaire, une formation financée et 3 ans d\'expérience professionnelle au moment du diplôme.'
  },
  {
    ic: 'shield-check',
    t: 'Une expertise Qualité',
    d: 'Maîtrise des procédés, métrologie, outils de résolution de problèmes, management de la qualité, audits et normes ISO.'
  },
  {
    ic: 'truck',
    t: 'Une expertise Supply Chain',
    d: 'Gestion des stocks et des approvisionnements, planification, ordonnancement, entreposage et chaîne logistique globale.'
  },
  {
    ic: 'cpu',
    t: 'Une expertise Digitalisation',
    d: 'ERP, WMS, MES, données de production, simulation de flux, réalité augmentée : les outils de l\'industrie 4.0.'
  },
  {
    ic: 'factory',
    t: 'Une usine pédagogique 4.0',
    d: 'Zone de production, entrepôt d\'environ 600 articles, robot mobile AIV et systèmes d\'information connectés, au cœur de l\'IUT.'
  },
  {
    ic: 'target',
    t: 'Une approche par compétences',
    d: 'Vous êtes évalué(e) sur des mises en situation professionnelle (SAÉ) réalisées directement dans l\'usine 4.0.'
  },
  {
    ic: 'hard-hat',
    t: 'Des industriels en 3e année',
    d: 'En BUT 3, une grande partie des cours est assurée par des professionnels de l\'industrie et de la logistique.'
  }
];

const ATOUTS_UNIV = [
  {
    ic: 'coins',
    n: '549 k€',
    t: 'investis dans l\'usine',
    d: '549 660 € investis dans l\'usine pédagogique 4.0 : du matériel 100 % professionnel, comme en entreprise.'
  },
  {
    ic: 'graduation-cap',
    n: 'Bac+3',
    t: 'diplôme national',
    d: 'Le BUT est un diplôme d\'État au grade de licence, reconnu en France et en Europe (180 ECTS).'
  },
  {
    ic: 'euro',
    n: '0 €',
    t: 'en apprentissage',
    d: 'Frais d\'inscription universitaires modérés en formation initiale ; en apprentissage, la formation est financée et rémunérée.'
  },
  {
    ic: 'train-front',
    n: '150 m',
    t: 'du RER D : un site facile d\'accès',
    d: 'Campus au centre d\'Évry-Courcouronnes : gare RER D à 150 m (environ 35 min de Paris), 18 lignes de bus à moins de 200 m, accès direct par l\'A6 et la Francilienne (N104).'
  },
  {
    ic: 'cpu',
    n: '4.0',
    t: 'Industrie du Futur',
    d: 'L\'Industrie du Futur est un axe stratégique de l\'université : robots, données, réalité augmentée, usine connectée.'
  },
  {
    ic: 'rocket',
    n: 'Bac+5',
    t: 'école d\'ingénieurs ou master',
    d: 'Après le BUT : insertion professionnelle directe ou poursuite d\'études en master, en école d\'ingénieurs ou à l\'étranger.'
  }
];

const QUOTIDIEN = [
  {
    ic: 'smartphone',
    t: 'Un smartphone',
    q: 'Comment 200 composants venus de 15 pays arrivent-ils au bon endroit, au bon moment ?',
    p: 'sc',
    m: 'Supply chain manager',
    r: 'Il organise les flux mondiaux de composants pour que l\'usine ne s\'arrête jamais.'
  },
  {
    ic: 'package',
    t: 'Un colis livré en 24 h',
    q: 'Qui fait en sorte qu\'il quitte l\'entrepôt en moins d\'une heure ?',
    p: 'sc',
    m: 'Responsable d\'entrepôt',
    r: 'Il organise la préparation de milliers de commandes par jour, avec des robots et un WMS.'
  },
  {
    ic: 'footprints',
    t: 'Une paire de baskets',
    q: 'Pourquoi la semelle ne se décolle-t-elle pas au bout d\'une semaine ?',
    p: 'qse',
    m: 'Technicien qualité',
    r: 'Il contrôle, mesure et fait corriger les défauts avant qu\'ils n\'arrivent chez le client.'
  },
  {
    ic: 'pizza',
    t: 'Un produit surgelé',
    q: 'Qui garantit qu\'il est sain, du champ au congélateur ?',
    p: 'qse',
    m: 'Responsable hygiène et sécurité alimentaire',
    r: 'Il fait respecter les normes d\'hygiène et la traçabilité de chaque ingrédient.'
  },
  {
    ic: 'car',
    t: 'Une voiture électrique',
    q: 'Comment une usine produit-elle un véhicule toutes les 60 secondes ?',
    p: 'num',
    m: 'Chef de projet industrie 4.0',
    r: 'Il connecte robots, capteurs et logiciels pour piloter l\'usine en temps réel.'
  },
  {
    ic: 'gamepad-2',
    t: 'Une console de jeu',
    q: 'Comment l\'usine sait-elle combien en fabriquer pour les fêtes ?',
    p: 'num',
    m: 'Data manager',
    r: 'Il analyse les données de ventes et de production pour prévoir et décider.'
  },
  {
    ic: 'pill',
    t: 'Un médicament',
    q: 'Qui vérifie que chaque boîte est conforme et traçable ?',
    p: 'qse',
    m: 'Auditeur qualité',
    r: 'Il vérifie que l\'entreprise respecte des référentiels très stricts (ISO, BPF).'
  },
  {
    ic: 'globe',
    t: 'L\'environnement',
    q: 'Qui réduit les camions à vide et les déchets industriels ?',
    p: 'qse',
    m: 'Responsable RSE / environnement',
    r: 'Il mesure et réduit l\'impact environnemental de l\'entreprise.'
  }
];

const JOURNEES = [
  {
    p: 'sc',
    m: 'Planificatrice supply chain, 24 ans',
    h: [
      ['8h30', 'coffee', 'Point d\'équipe : un conteneur de pièces est bloqué au port.'],
      ['9h30', 'calculator', 'Replanification de la production dans l\'ERP pour tenir les délais.'],
      ['11h', 'phone', 'Échange avec un fournisseur italien pour accélérer une livraison.'],
      ['14h', 'factory', 'Tour d\'atelier avec le chef d\'équipe.'],
      ['16h', 'chart-line', 'Mise à jour des indicateurs : 97 % de livraisons à l\'heure.']
    ]
  },
  {
    p: 'qse',
    m: 'Animateur qualité QHSE, 23 ans',
    h: [
      ['8h', 'hard-hat', 'Tour sécurité de l\'atelier avec les opérateurs.'],
      ['9h', 'search', 'Réclamation client : lancement d\'une analyse Ishikawa.'],
      ['11h', 'ruler', 'Contrôle dimensionnel de pièces au laboratoire de métrologie.'],
      ['14h', 'users', 'Animation d\'un chantier 5S avec l\'équipe de production.'],
      ['16h', 'clipboard-check', 'Préparation de l\'audit ISO 9001 du mois suivant.']
    ]
  },
  {
    p: 'num',
    m: 'Chargée de transformation numérique, 25 ans',
    h: [
      ['8h30', 'monitor', 'Lecture du tableau de bord temps réel de l\'usine.'],
      ['10h', 'bot', 'Essai d\'un robot mobile qui approvisionne les postes.'],
      ['11h30', 'glasses', 'Démonstration de réalité augmentée pour guider le montage.'],
      ['14h', 'puzzle', 'Paramétrage d\'un module ERP avec les utilisateurs.'],
      ['16h', 'graduation-cap', 'Formation des opérateurs à la nouvelle tablette de poste.']
    ]
  }
];

const QUIZ_PROFIL = [
  {
    q: 'Dans un projet de groupe, vous êtes plutôt la personne qui…',
    r: [
      { t: 'Établit le planning et répartit les tâches', p: { sc: 3 } },
      { t: 'Vérifie que tout est rigoureux avant de rendre', p: { qse: 3 } },
      { t: 'Trouve l\'outil numérique qui simplifie le travail', p: { num: 3 } },
      { t: 'Fait le lien entre tous les membres', p: { sc: 1, qse: 2 } }
    ],
    e: '👥📋'
  },
  {
    q: 'Un colis commandé en ligne arrive en 24 h. Vous vous demandez…',
    r: [
      { t: 'Comment il a pu voyager aussi vite', p: { sc: 3 } },
      { t: 'Comment l\'entreprise évite les erreurs de commande', p: { qse: 3 } },
      { t: 'Quel logiciel a organisé l\'entrepôt', p: { num: 3 } }
    ],
    e: '📦⚡'
  },
  {
    q: 'Votre matière ou activité de prédilection ?',
    r: [
      { t: 'Les mathématiques et les problèmes d\'optimisation', p: { sc: 2, num: 1 } },
      { t: 'Les sciences et l\'environnement', p: { qse: 3 } },
      { t: 'L\'informatique et les technologies', p: { num: 3 } },
      { t: 'L\'économie et le fonctionnement des entreprises', p: { sc: 2, qse: 1 } }
    ],
    e: '📚🔬'
  },
  {
    q: 'Dans un jeu de gestion, ce qui vous plaît le plus…',
    r: [
      { t: 'Optimiser les itinéraires et les livraisons', p: { sc: 3 } },
      { t: 'Garantir la sécurité et la satisfaction des habitants', p: { qse: 3 } },
      { t: 'Automatiser la production', p: { num: 3 } }
    ],
    e: '🎮🏗️'
  },
  {
    q: 'En stage, quelle mission choisiriez-vous ?',
    r: [
      { t: 'Réorganiser le magasin pour gagner de la place', p: { sc: 3 } },
      { t: 'Réduire les accidents du travail dans l\'atelier', p: { qse: 3 } },
      { t: 'Déployer des tablettes connectées sur la ligne', p: { num: 3 } }
    ],
    e: '🧳🏢'
  },
  {
    q: 'Le développement durable, pour vous, c\'est d\'abord…',
    r: [
      { t: 'Moins de camions qui roulent à vide', p: { sc: 2, qse: 1 } },
      { t: 'Déchets, énergie et santé des salariés', p: { qse: 3 } },
      { t: 'Des capteurs et des données pour consommer moins', p: { num: 2, qse: 1 } }
    ],
    e: '🌱🌍'
  },
  {
    q: 'Vous préférez travailler…',
    r: [
      { t: 'Sur le terrain, en mouvement', p: { sc: 2, qse: 1 } },
      { t: 'Entre terrain et bureau, au contact des équipes', p: { qse: 2, sc: 1 } },
      { t: 'Sur écran, avec des données', p: { num: 3 } }
    ],
    e: '🤝💻'
  },
  {
    q: 'Une machine tombe en panne. Votre premier réflexe ?',
    r: [
      { t: 'Replanifier la production pour livrer malgré tout', p: { sc: 3 } },
      { t: 'Rechercher la cause racine pour éviter que cela se reproduise', p: { qse: 3 } },
      { t: 'Analyser les données de la machine', p: { num: 3 } }
    ],
    e: '⚙️💥'
  },
  {
    q: 'Le mot qui vous correspond le mieux ?',
    r: [
      { t: 'Flux', p: { sc: 3 } },
      { t: 'Fiabilité', p: { qse: 3 } },
      { t: 'Innovation', p: { num: 3 } },
      { t: 'Efficacité', p: { sc: 1, qse: 1, num: 1 } }
    ],
    e: '🏷️💬'
  },
  {
    q: 'Dans 10 ans, vous vous voyez…',
    r: [
      { t: 'Diriger une plateforme logistique', p: { sc: 3 } },
      { t: 'Responsable qualité / RSE d\'une grande entreprise', p: { qse: 3 } },
      { t: 'Piloter la transformation digitale d\'une usine', p: { num: 3 } },
      { t: 'Je préfère garder toutes les portes ouvertes', p: { sc: 1, qse: 1, num: 1 } }
    ],
    e: '🔭🚀'
  }
];

const METIERS = [
  {
    t: 'Supply chain manager',
    img: 'img/photo-formation.jpg',
    jour: [
      'Anime les réunions avec achats, production et transport',
      'Surveille les indicateurs : délais, coûts, stocks',
      'Décide quand un client urgent passe en priorité'
    ],
    ic: 'globe',
    p: 'sc',
    d: 'Pilote toute la chaîne : achats, production, stocks, transport, jusqu\'au client.'
  },
  {
    t: 'Responsable d\'entrepôt',
    img: 'img/photo-entrepot.jpg',
    jour: ['Organise les équipes de préparation du jour', 'Vérifie que les camions partent à l\'heure', 'Réorganise les allées pour gagner du temps'],
    ic: 'warehouse',
    p: 'sc',
    d: 'Organise réception, stockage et expéditions de milliers de colis par jour.'
  },
  {
    t: 'Planificateur / ordonnanceur',
    img: 'img/photo-planning.jpg',
    jour: ['Construit le planning de la semaine', 'Réagit quand une machine tombe en panne', 'Négocie les priorités avec les clients'],
    ic: 'calendar-clock',
    p: 'sc',
    d: 'Décide quoi produire, quand et sur quelle machine pour livrer à l\'heure.'
  },
  {
    t: 'Approvisionneur',
    img: 'img/photo-supply.jpg',
    jour: ['Calcule les quantités à commander', 'Relance les fournisseurs en retard', 'Évite la rupture comme le surstock'],
    ic: 'shopping-cart',
    p: 'sc',
    d: 'Commande au bon moment pour éviter la rupture sans surcharger les stocks.'
  },
  {
    t: 'Responsable transport',
    img: 'img/photo-port.jpg',
    jour: ['Choisit le transporteur et le trajet', 'Remplit les camions au maximum', 'Réduit les kilomètres à vide et le CO₂'],
    ic: 'truck',
    p: 'sc',
    d: 'Optimise tournées et chargements, réduit les kilomètres à vide.'
  },
  {
    t: 'Technicien qualité',
    img: 'img/photo-qualite.jpg',
    jour: ['Mesure les pièces avec des instruments précis', 'Cherche la cause d\'un défaut', 'Met en place la solution et vérifie qu\'elle marche'],
    ic: 'search',
    p: 'qse',
    d: 'Contrôle, mesure, analyse les défauts et propose des améliorations.'
  },
  {
    t: 'Animateur QHSE',
    img: 'img/photo-hse.jpg',
    jour: ['Fait le tour de l\'atelier pour repérer les risques', 'Forme les équipes à la sécurité', 'Suit les déchets et la consommation d\'énergie'],
    ic: 'hard-hat',
    p: 'qse',
    d: 'Fait vivre la sécurité, la qualité et l\'environnement au quotidien avec les équipes.'
  },
  {
    t: 'Auditeur qualité',
    img: 'img/photo-audit.jpg',
    jour: ['Prépare une liste de points à vérifier', 'Interroge les équipes sur le terrain', 'Rédige un rapport avec des pistes de progrès'],
    ic: 'clipboard-check',
    p: 'qse',
    d: 'Vérifie qu\'une entreprise respecte les normes (ISO 9001, ISO 14001…).'
  },
  {
    t: 'Responsable RSE',
    img: 'img/photo-usine.jpg',
    jour: ['Mesure l\'empreinte carbone de l\'entreprise', 'Lance des projets écologiques et solidaires', 'Rend des comptes aux clients et à la direction'],
    ic: 'leaf',
    p: 'qse',
    d: 'Réduit l\'impact environnemental et social de l\'entreprise.'
  },
  {
    t: 'Responsable amélioration continue',
    img: 'img/photo-equipe.jpg',
    jour: ['Observe un poste et chronomètre', 'Anime un chantier avec les opérateurs', 'Affiche les résultats sur un tableau visuel'],
    ic: 'trending-up',
    p: 'qse',
    d: 'Traque les gaspillages avec les méthodes Lean et anime les chantiers.'
  },
  {
    t: 'Paramétreur ERP',
    img: 'img/photo-erp.jpg',
    jour: ['Configure le logiciel de gestion de l\'entreprise', 'Forme les utilisateurs', 'Corrige les bugs avec l\'équipe informatique'],
    ic: 'puzzle',
    p: 'num',
    d: 'Configure le logiciel qui pilote l\'entreprise : stocks, ventes, production.'
  },
  {
    t: 'Data manager',
    img: 'img/photo-digital.jpg',
    jour: ['Récupère les données des machines', 'Construit des tableaux de bord', 'Aide la direction à décider avec des chiffres'],
    ic: 'database',
    p: 'num',
    d: 'Collecte et exploite les données de production pour mieux décider.'
  },
  {
    t: 'Chef de projet industrie 4.0',
    img: 'img/photo-robot.jpg',
    jour: ['Choisit un robot ou des capteurs connectés', 'Pilote l\'installation avec les fournisseurs', 'Accompagne les opérateurs au changement'],
    ic: 'bot',
    p: 'num',
    d: 'Déploie cobots, capteurs connectés et réalité augmentée dans l\'usine.'
  },
  {
    t: 'Responsable jumeau numérique',
    img: 'img/photo-tablette.jpg',
    jour: ['Reproduit l\'usine en 3D sur ordinateur', 'Teste un nouvel agencement en virtuel', 'Prouve le gain avant d\'investir'],
    ic: 'layers-2',
    p: 'num',
    d: 'Simule l\'usine en virtuel pour tester les changements avant de les réaliser.'
  },
  {
    t: 'Responsable de production',
    img: 'img/lignes-karting.jpg',
    jour: ['Lance la production du jour avec son équipe', 'Garantit quantité, qualité et délais', 'Règle les problèmes au pied de la machine'],
    ic: 'factory',
    p: 'sc',
    d: 'Manage une équipe et garantit la production : quantité, qualité, délais.'
  },
  {
    t: 'Consultant Lean',
    img: 'img/photo-lean.jpg',
    jour: ['Arrive dans une nouvelle entreprise chaque mois', 'Repère les gaspillages avec les équipes', 'Fait gagner du temps et de l\'argent'],
    ic: 'zap',
    p: 'qse',
    d: 'Intervient dans de nombreuses entreprises pour améliorer leur performance.'
  }
];

const SITUATIONS_LEAN = [
  { t: 'Une boulangerie fabrique 200 croissants alors qu\'elle n\'en vend que 120.', ok: 'surprod', e: '🥐🥐🥐' },
  { t: 'Un opérateur attend 20 minutes que le poste précédent lui transmette les pièces.', ok: 'attente', e: '🧍⏳' },
  { t: 'Les pièces font trois allers-retours entre deux bâtiments avant d\'être assemblées.', ok: 'transport', e: '🚚🔁' },
  { t: 'On polit à la main l\'intérieur d\'une pièce que personne ne verra jamais.', ok: 'surtrait', e: '✨🔧' },
  { t: 'L\'entrepôt contient deux ans de cartons d\'emballage d\'avance.', ok: 'stock', e: '📦📦📦' },
  { t: 'Le préparateur parcourt 8 km par jour : les articles les plus demandés sont au fond.', ok: 'mouvement', e: '🏃💨' },
  { t: 'Un vélo sur dix doit être démonté car les freins sont mal montés.', ok: 'defaut', e: '🚲🔧' },
  { t: 'Un opérateur a une idée pour gagner du temps, mais personne ne sollicite son avis.', ok: 'competence', e: '💡🙊' },
  { t: 'Au restaurant d\'entreprise, les plateaux sont à l\'opposé des couverts.', ok: 'mouvement', e: '🍽️↔️' },
  { t: 'Chaque rapport est imprimé en cinq exemplaires « au cas où ».', ok: 'surprod', e: '🖨️📄📄' },
  { t: 'Un camion attend deux heures à quai : le bon de livraison n\'est pas prêt.', ok: 'attente', e: '🚛⏰' },
  { t: 'Un simple bon de commande nécessite quatre signatures différentes.', ok: 'surtrait', e: '✍️✍️✍️' },
  { t: 'Une commande en ligne est expédiée avec le mauvais article.', ok: 'defaut', e: '📦❌' },
  { t: 'Le magasin conserve 500 coques pour un modèle de téléphone qui ne se vend plus.', ok: 'stock', e: '📱📦' }
];

const EMO_MUDA = {
  surprod: ['🏭', 'Produire trop', 'Plus que ce que le client demande'],
  attente: ['⏳', 'Attendre', 'Les gens ou les machines patientent'],
  transport: ['🚚', 'Transporter pour rien', 'Les objets voyagent inutilement'],
  surtrait: ['💎', 'En faire trop', 'Du travail que le client ne voit pas'],
  stock: ['📦', 'Trop de stock', 'Des objets qui dorment'],
  mouvement: ['🏃', 'Gestes inutiles', 'Marcher, chercher, se pencher'],
  defaut: ['❌', 'Erreurs', 'Ce qu\'il faut refaire'],
  competence: ['🧠', 'Idées perdues', 'Personne n\'écoute les équipes']
};

const ISHIKAWA = {
  probleme: 'Le café du distributeur est servi froid',
  branches: [
    { id: 'mat', t: 'Matière', ic: 'box' },
    { id: 'mil', t: 'Milieu', ic: 'thermometer' },
    { id: 'meth', t: 'Méthode', ic: 'file-text' },
    { id: 'mach', t: 'Machine', ic: 'cog' },
    { id: 'mo', t: 'Main-d\'œuvre', ic: 'user' }
  ],
  causes: [
    { t: 'Résistance chauffante usée', ok: 'mach' },
    { t: 'Eau du réservoir trop froide', ok: 'mat' },
    { t: 'Courant d\'air dans le hall', ok: 'mil' },
    { t: 'Aucune procédure de détartrage', ok: 'meth' },
    { t: 'Technicien non formé au réglage', ok: 'mo' },
    { t: 'Thermostat mal réglé', ok: 'mach' },
    { t: 'Gobelets trop fins', ok: 'mat' },
    { t: 'Bâtiment à 5 °C en hiver', ok: 'mil' }
  ]
};

const OUTILS = [
  { id: 'pareto', ic: 'chart-column', t: 'Diagramme de Pareto', s: 'Identifier les causes prioritaires' },
  { id: 'ishikawa', ic: 'fish', t: 'Ishikawa (5M)', s: 'Structurer les causes d\'un problème' },
  { id: 'pdca', ic: 'refresh-cw', t: 'Roue PDCA', s: 'Le cycle de l\'amélioration continue' },
  { id: 'pourquoi', ic: 'circle-help', t: '5 Pourquoi', s: 'Remonter à la cause racine' },
  { id: '5s', ic: 'sparkles', t: 'Méthode 5S', s: 'Organiser un poste de travail' },
  { id: 'kanban', ic: 'kanban', t: 'Kanban', s: 'Produire au rythme de la demande' },
  { id: 'usine', ic: 'factory', t: 'Usine 4.0 d\'Évry', s: 'Visite interactive de la halle' },
  { id: 'apps', ic: 'monitor', t: 'Applications du département', s: 'Les logiciels développés pour les TP' }
];

const PDCA = [
  {
    l: 'P',
    t: 'Plan · Planifier',
    d: 'Définir le problème, l\'objectif et le plan d\'action. Exemple : passer de 85 % à 95 % de livraisons à l\'heure.',
    c: '#ea580c'
  },
  {
    l: 'D',
    t: 'Do · Réaliser',
    d: 'Tester la solution à petite échelle. Exemple : préparer les commandes urgentes en priorité sur une seule équipe.',
    c: '#be185d'
  },
  {
    l: 'C',
    t: 'Check · Vérifier',
    d: 'Mesurer les résultats avec des indicateurs. Exemple : 93 % de livraisons à l\'heure en deux semaines.',
    c: '#2563eb'
  },
  {
    l: 'A',
    t: 'Act · Agir',
    d: 'Généraliser et standardiser ce qui fonctionne, puis relancer un nouveau cycle : c\'est le principe du Kaizen.',
    c: '#059669'
  }
];

const POURQUOI = {
  probleme: 'Livraison en retard chez un client',
  etapes: [
    'Pourquoi ? Le camion est parti avec 2 heures de retard.',
    'Pourquoi ? La commande n\'était pas prête à l\'heure.',
    'Pourquoi ? Une référence était introuvable dans l\'entrepôt.',
    'Pourquoi ? Elle avait été rangée au mauvais emplacement.',
    'Pourquoi ? Les emplacements ne sont pas contrôlés à la réception.'
  ],
  solution: 'Cause racine : absence de contrôle à la réception. Action : scan systématique de l\'emplacement lors du rangement.'
};

const CINQ_S = [
  { j: 'Seiri', f: 'Trier', d: 'Ne conserver que ce qui est réellement utile.', ic: 'trash-2' },
  { j: 'Seiton', f: 'Ranger', d: 'Une place pour chaque chose, chaque chose à sa place.', ic: 'folder-tree' },
  { j: 'Seiso', f: 'Nettoyer', d: 'Un poste propre rend les anomalies visibles immédiatement.', ic: 'spray-can' },
  { j: 'Seiketsu', f: 'Standardiser', d: 'Formaliser les bonnes pratiques pour que chacun les applique.', ic: 'ruler' },
  { j: 'Shitsuke', f: 'Pérenniser', d: 'En faire une habitude, vérifiée par des audits réguliers.', ic: 'repeat' }
];

const PARETO_DATA = [
  { c: 'Rayures', n: 12 },
  { c: 'Étiquetage', n: 58 },
  { c: 'Colis abîmé', n: 31 },
  { c: 'Pièce manquante', n: 9 },
  { c: 'Quantité', n: 64 },
  { c: 'Retard', n: 6 },
  { c: 'Autre', n: 4 }
];

const USINE_HOTSPOTS = [
  { x: 57.3, y: 57.6, t: 'Pilotage · MES CIMAG', d: 'Tout part d\'ici. La commande est saisie dans le MES CIMAG, qui lance les ordres de fabrication sur les bons postes et suit l\'avancement en temps réel.' },
  { x: 68, y: 30.5, t: 'Entrepôt · BEXT', d: 'Environ 600 articles réels. Le logiciel BEXT connaît le stock et l\'emplacement de chaque article : chaque mouvement est scanné et tracé.' },
  { x: 40.4, y: 26.7, t: 'Magasin · Kardex', d: 'Les livraisons sont contrôlées puis rangées dans le stockeur vertical Kardex : c\'est le produit qui vient à l\'opérateur, à hauteur de travail.' },
  { x: 51, y: 33.3, t: 'Robots mobiles Omron', d: 'Ces robots autonomes (AIV) livrent les bacs aux postes, sans rail ni bande au sol. Ils se repèrent avec leur lidar et partagent les allées avec les personnes.' },
  { x: 16.7, y: 29.8, t: 'Préparation des bruts', d: 'Débit des barres brutes à la scie et préparation de la matière avant fabrication.' },
  { x: 12, y: 58.6, t: 'Production', d: 'Presse, centre d\'usinage et tour à commande numérique. L\'état des machines remonte au MES : on suit le TRS et les arrêts en direct.' },
  { x: 13.7, y: 37.5, t: 'Impression 3D', d: 'Du fichier numérique à la pièce : prototypes, gabarits et outillages fabriqués à la demande.' },
  { x: 29.9, y: 28.3, t: 'Contrôle qualité', d: 'Les pièces sont mesurées et comparées au plan. Les résultats sont enregistrés dans le MES.' },
  { x: 67.1, y: 21.7, t: 'Prison', d: 'Les pièces non conformes sont bloquées ici, en attente d\'une décision qualité. Elles ne peuvent plus partir chez le client.' },
  { x: 10.4, y: 85.7, t: 'Assemblage · DIOTA', d: 'La réalité augmentée DIOTA affiche chaque étape de montage directement sur le produit : l\'opérateur est guidé et les erreurs sont évitées.' },
  { x: 71.2, y: 52.8, t: 'ACE · Analytics Center of Excellence', d: 'On y analyse les données du MES et de BEXT : tableaux de bord, indicateurs, optimisation. On s\'y initie aussi à la robotique avec les cobots Niryo.' },
  { x: 35.2, y: 51, t: 'Lean Lab', neuf: true, d: 'Une ligne d\'assemblage modulable, sur roulettes. Les étudiants testent plusieurs implantations, mesurent leurs propres indicateurs et appliquent le Lean.' }
];

const APPS_MAISON = [
  {
    t: 'PL4NNING',
    ic: 'calendar-range',
    d: 'Ordonnancement de la production de l\'usine pédagogique : quelle tâche, sur quelle machine, à quel moment.'
  },
  { t: 'IMPL4NTATION', ic: 'drafting-compass', d: 'Conception du plan de masse d\'un atelier pour réduire les déplacements.' },
  { t: 'OMRON OPER4TOR', ic: 'bot', d: 'Création et suivi des missions du robot mobile autonome de la halle.' },
  { t: 'Fiches suiveuses', ic: 'clipboard-list', d: 'Suivi de fabrication d\'un produit, pièce par pièce, comme en entreprise.' },
  { t: 'ProdLab', ic: 'flask-conical', d: 'Le laboratoire de production qui réunit les outils des travaux pratiques.' }
];

const ACTIVITES = [
  { id: 'evry', t: 'QLIO Évry, chez nous', ic: 'map-pin', s: 'Usine 4.0, apprentis, diplômés' },
  { id: 'decouvrir', t: 'Les métiers au quotidien', ic: 'lightbulb', s: 'Les métiers QLIO derrière vos objets' },
  { id: 'planete', t: 'Usine verte', ic: 'leaf', s: 'Chassez le gaspillage en 30 secondes' },
  { id: 'profil', t: 'Test d\'orientation', ic: 'compass', s: '10 questions, l\'option qui vous ressemble' },
  { id: 'metiers', t: 'Explorateur de métiers', ic: 'users', s: 'Gardez les métiers qui vous plaisent' },
  { id: 'eclair', t: 'Quiz QLIO Évry', ic: 'zap', s: 'Connaissez-vous notre formation ?' },
  { id: 'qualite', t: 'Chasse aux défauts', ic: 'scan-search', s: 'Écartez les pièces défectueuses' },
  { id: 'lean', t: 'Traque au gaspillage', ic: 'filter', s: 'Chaque carte dans le bon bac' },
  { id: 'stock', t: 'Zéro rupture', ic: 'boxes', s: 'Ni client déçu, ni stock qui dort' },
  { id: 'picking', t: 'Course en entrepôt', ic: 'package-check', s: 'Préparez 3 commandes au chrono' },
  { id: 'outils', t: 'Les outils des pros', ic: 'wrench', s: 'Pareto, PDCA, 5S, Kanban…' },
  { id: 'competences', t: 'Ce que vous apprendrez', ic: 'target', s: 'Trois savoir-faire, expliqués simplement' }
];

const COMPETENCES = [
  {
    id: 'qualite',
    n: '1',
    t: 'Piloter l\'entreprise par la qualité',
    ic: 'shield-check',
    c: '#12a46f',
    outils: ['PDCA', 'Pareto', 'Ishikawa', '5 Pourquoi', 'Métrologie', 'Audit', 'ISO 9001', 'Cartes de contrôle'],
    simple: {
      titre: 'Faire du travail impeccable',
      accroche: 'Un défaut sur une pièce d\'avion ou sur un médicament, ce n\'est pas permis. Vous apprendrez à le repérer, à comprendre d\'où il vient et à l\'empêcher de revenir.',
      savoir: [
        'Vérifier qu\'un produit est conforme, avec les bons instruments de mesure',
        'Trouver la vraie cause d\'un problème, sans accuser au hasard',
        'Proposer une amélioration et vérifier qu\'elle marche'
      ],
      vrai: [
        ['search', 'Enquêter sur un défaut', 'Comme un détective, dans l\'usine 4.0 de l\'IUT'],
        ['clipboard-check', 'Auditer un poste de travail', 'Observer, noter, proposer mieux'],
        ['building-2', 'Une semaine en entreprise', 'Voir la qualité en vrai dès la 1re année']
      ],
      ex: 'Exemple : pourquoi 3 % des colis arrivent abîmés ? Vous trouvez la cause et vous la supprimez.'
    }
  },
  {
    id: 'flux',
    n: '2',
    t: 'Gérer les flux physiques et les flux d\'information',
    ic: 'truck',
    c: '#f26b1d',
    outils: ['Point de commande', 'Kanban', 'MRP', 'Prévision de la demande', 'ERP', 'WMS', 'Gantt', 'FIFO / LIFO'],
    simple: {
      titre: 'Faire circuler les produits',
      accroche: 'Du fournisseur jusqu\'à votre porte, des millions de produits voyagent chaque jour. Vous apprendrez à tout faire arriver au bon endroit, au bon moment, sans gaspiller.',
      savoir: [
        'Calculer combien commander et quand, pour ne jamais être en rupture',
        'Planifier la production de la semaine',
        'Piloter les flux sur les logiciels des entreprises (ERP, WMS)'
      ],
      vrai: [
        ['boxes', 'Gérer un vrai stock', '600 articles dans l\'entrepôt de l\'IUT'],
        ['calendar-clock', 'Planifier une production', 'Et la lancer dans l\'usine 4.0'],
        ['building-2', 'Immersion en logistique', 'Découvrir une plateforme en vrai']
      ],
      ex: 'Exemple : Noël approche, les ventes de trottinettes vont tripler. Combien en commander, et quand ?'
    }
  },
  {
    id: 'orga',
    n: '3',
    t: 'Organiser des activités de production',
    ic: 'factory',
    c: '#e0a100',
    outils: ['5S', 'Muda / gaspillages', 'Chronométrage / MTM', 'Implantation', 'Diagramme spaghetti', 'Takt time', 'Équilibrage', 'PERT'],
    simple: {
      titre: 'Organiser le travail',
      accroche: 'Une usine efficace, c\'est une usine où personne ne court partout et où rien n\'attend. Vous apprendrez à organiser les postes, les équipes et les projets.',
      savoir: [
        'Réorganiser un atelier pour éviter les déplacements inutiles',
        'Repérer et supprimer les gaspillages',
        'Mener un petit projet du début à la fin, en équipe'
      ],
      vrai: [
        ['factory', 'Organiser une production', 'Sur la ligne de l\'usine 4.0'],
        ['route', 'Réimplanter un atelier', 'Plans, flux et chronométrages'],
        ['users', 'Projet en équipe', 'Comme en entreprise, avec un vrai client']
      ],
      ex: 'Exemple : un opérateur marche 4 km par jour dans l\'atelier. Vous réorganisez son poste : il n\'en fait plus que 1.'
    }
  }
];

const FAMILLES_OUTILS = [
  { id: 'qualite', t: 'Qualité et résolution de problèmes', c: '#12a46f', ic: 'shield-check' },
  { id: 'flux', t: 'Flux et supply chain', c: '#f26b1d', ic: 'truck' },
  { id: 'orga', t: 'Lean et organisation', c: '#e0a100', ic: 'factory' },
  { id: 'num', t: 'Numérique et industrie 4.0', c: '#2f6fed', ic: 'cpu' },
  { id: 'qhse', t: 'QHSE et RSE', c: '#0f9fae', ic: 'leaf' },
  { id: 'projet', t: 'Projet et management', c: '#7a8394', ic: 'kanban' }
];

const CATALOGUE = [
  ['PDCA', 'qualite', 'Roue de l\'amélioration continue : planifier, réaliser, vérifier, agir.'],
  ['Pareto', 'qualite', 'Classer les causes pour traiter d\'abord les 20 % qui pèsent 80 %.'],
  ['Ishikawa', 'qualite', 'Diagramme en arête de poisson : ranger les causes selon les 5M.'],
  ['5 Pourquoi', 'qualite', 'Se demander « pourquoi ? » cinq fois pour trouver la cause racine.'],
  ['AMDEC', 'qualite', 'Anticiper les défaillances possibles et leur criticité avant qu\'elles n\'arrivent.'],
  ['8D', 'qualite', 'Méthode en 8 étapes pour traiter une réclamation client en équipe.'],
  ['Poka-Yoke', 'qualite', 'Détrompeur : rendre l\'erreur impossible dès la conception du poste.'],
  ['Métrologie', 'qualite', 'Mesurer juste : instruments, incertitudes, étalonnage.'],
  ['Cartes de contrôle', 'qualite', 'Suivre un procédé dans le temps et réagir avant de produire des défauts (MSP).'],
  ['Capabilité', 'qualite', 'Vérifier qu\'une machine sait produire dans les tolérances demandées.'],
  ['Audit', 'qualite', 'Vérifier sur le terrain que ce qui est écrit est réellement appliqué.'],
  ['ISO 9001', 'qualite', 'La norme internationale du management de la qualité.'],
  ['Six Sigma / DMAIC', 'qualite', 'Réduire la variabilité d\'un procédé avec des données et des statistiques.'],
  ['Kanban', 'flux', 'Produire au rythme de la demande grâce à des étiquettes qui déclenchent la fabrication.'],
  ['Point de commande', 'flux', 'Le niveau de stock qui déclenche une nouvelle commande au fournisseur.'],
  ['MRP', 'flux', 'Calculer les besoins en composants à partir du plan de production.'],
  ['Prévision de la demande', 'flux', 'Anticiper les ventes à partir de l\'historique et des tendances.'],
  ['PIC / PDP', 'flux', 'Plans de production à moyen et court terme, en lien avec les ventes.'],
  ['Ordonnancement', 'flux', 'Décider quel ordre de fabrication passe sur quelle machine, et quand.'],
  ['Gantt', 'flux', 'Planning en barres pour visualiser les tâches dans le temps.'],
  ['FIFO / LIFO', 'flux', 'Règles de sortie des stocks : premier entré, premier sorti, ou l\'inverse.'],
  ['DDMRP', 'flux', 'Planification pilotée par la demande réelle avec des stocks tampons.'],
  ['VSM', 'flux', 'Cartographier toute la chaîne de valeur pour voir les attentes et les stocks.'],
  ['WMS', 'flux', 'Logiciel de gestion d\'entrepôt : emplacements, préparation, expédition.'],
  ['DRP', 'flux', 'Planifier la distribution entre entrepôts et points de vente.'],
  ['5S', 'orga', 'Trier, ranger, nettoyer, standardiser, pérenniser : un poste de travail efficace.'],
  ['Lean', 'orga', 'Faire mieux avec moins en supprimant tout ce qui n\'apporte pas de valeur.'],
  ['Muda / gaspillages', 'orga', 'Les 8 gaspillages à traquer : attentes, stocks, transports, défauts…'],
  ['SMED', 'orga', 'Réduire le temps de changement de série d\'une machine.'],
  ['TPM', 'orga', 'Maintenance productive : les équipes entretiennent leurs machines.'],
  ['Takt time', 'orga', 'Le rythme auquel il faut produire pour suivre la demande client.'],
  ['Équilibrage', 'orga', 'Répartir le travail entre les postes pour éviter les goulots.'],
  ['Chronométrage / MTM', 'orga', 'Mesurer et standardiser les temps de travail.'],
  ['Implantation', 'orga', 'Disposer les machines pour réduire les déplacements et les transferts.'],
  ['Diagramme spaghetti', 'orga', 'Tracer les déplacements réels d\'un opérateur pour révéler les gaspillages.'],
  ['Kaizen', 'orga', 'Amélioration continue par petits pas, avec ceux qui font le travail.'],
  ['Management visuel', 'orga', 'Rendre la performance visible d\'un coup d\'œil, sur le terrain.'],
  ['Gemba', 'orga', '« Le lieu réel » : aller voir sur le terrain avant de décider.'],
  ['ERP', 'num', 'Progiciel qui relie achats, stocks, production, ventes et comptabilité.'],
  ['MES', 'num', 'Logiciel qui pilote et trace la production en temps réel dans l\'atelier.'],
  ['GMAO', 'num', 'Logiciel de gestion de la maintenance des équipements.'],
  ['IoT / RFID', 'num', 'Capteurs et étiquettes connectées pour suivre produits et machines.'],
  ['Jumeau numérique', 'num', 'Copie virtuelle de l\'usine pour tester avant de changer le réel.'],
  ['Simulation de flux', 'num', 'Modéliser une ligne pour trouver ses goulots et l\'optimiser.'],
  ['Robotique / cobot', 'num', 'Robots qui travaillent à côté des opérateurs, en sécurité.'],
  ['Chariots autonomes (AGV)', 'num', 'Robots mobiles qui approvisionnent les postes, comme l\'AIV de l\'usine 4.0.'],
  ['Réalité augmentée', 'num', 'Informations affichées sur le réel pour guider l\'opérateur.'],
  ['Intelligence artificielle', 'num', 'Prévoir, détecter des défauts, optimiser à partir des données.'],
  ['Tableaux de bord / KPI', 'num', 'Indicateurs clés pour piloter la performance.'],
  ['Bases de données / SQL', 'num', 'Stocker et interroger les données de l\'entreprise.'],
  ['ISO 14001', 'qhse', 'La norme du management environnemental.'],
  ['ISO 45001', 'qhse', 'La norme du management de la santé et de la sécurité au travail.'],
  ['Document unique', 'qhse', 'L\'inventaire obligatoire des risques professionnels de l\'entreprise.'],
  ['Ergonomie', 'qhse', 'Adapter le poste à l\'humain pour préserver sa santé.'],
  ['Bilan carbone', 'qhse', 'Mesurer les émissions de gaz à effet de serre d\'une activité.'],
  ['Analyse de cycle de vie', 'qhse', 'Évaluer l\'impact d\'un produit de sa fabrication à sa fin de vie.'],
  ['Écoconception', 'qhse', 'Concevoir des produits qui consomment moins de ressources.'],
  ['RSE / ISO 26000', 'qhse', 'Responsabilité sociétale : social, environnement, éthique.'],
  ['Cahier des charges', 'projet', 'Décrire précisément le besoin avant de lancer un projet.'],
  ['PERT', 'projet', 'Réseau des tâches d\'un projet pour trouver le chemin critique.'],
  ['Matrice RACI', 'projet', 'Qui fait quoi : réalise, approuve, est consulté, est informé.'],
  ['SWOT', 'projet', 'Forces, faiblesses, opportunités, menaces d\'une situation.'],
  ['A3', 'projet', 'Toute la résolution d\'un problème sur une seule feuille.'],
  ['Méthodes agiles', 'projet', 'Avancer par courtes itérations avec le client.'],
  ['Conduite du changement', 'projet', 'Embarquer les équipes dans une nouvelle organisation.'],
  ['Obeya', 'projet', 'La « grande salle » où l\'équipe pilote visuellement un projet.']
];

const EVRY = {
  usine: [
    ['cog', 'Centre d\'usinage et tour à commande numérique'],
    ['scan-search', 'Postes de contrôle et d\'assemblage'],
    ['refresh-cw', 'Stockeur vertical Kardex et Lean Lab modulable'],
    ['boxes', 'Entrepôt d\'environ 600 articles réels'],
    ['cpu', 'ERP, WMS et MES connectés'],
    ['glasses', 'Réalité augmentée et réalité virtuelle'],
    ['bot', 'Robot mobile autonome (AIV)']
  ],
  equipe: [
    ['10', 'enseignants permanents', 'dont des enseignants-chercheurs du domaine'],
    ['3', 'professionnels associés', 'des cadres d\'entreprise dans l\'équipe (PAST)'],
    ['~10', 'intervenants industriels', 'surtout en 3e année'],
    ['6', 'salles informatiques', 'ERP, MES, WMS, simulation de flux, CAO']
  ],
  entreprises: [
    'Safran',
    'Air France Industries',
    'Sanofi',
    'Carrefour',
    'GXO',
    'ID Logistics',
    'Eiffage Énergie Systèmes',
    'Hutchinson',
    'Westinghouse',
    'X-FAB',
    'Smurfit Westrock',
    'Vernet',
    'Motherson',
    'Micronique',
    'Plastuni',
    'Daregal',
    'ECF Group',
    'Durieu',
    'Aérométrologie',
    'Cougnaud',
    'Préfecture de police'
  ],
  ecoles: [
    'Polytech',
    'EPF École d\'ingénieurs',
    'CESI École d\'ingénieurs',
    'Université Gustave Eiffel',
    'Université Paris-Panthéon-Assas',
    'Kedge Business School',
    'EMLV'
  ],
  chiffres: [
    ['93 %', 'en apprentissage', 'parmi les diplômés 2025 interrogés'],
    ['100 %', 'en CDI', 'parmi les diplômés 2025 en emploi'],
    ['30 à 36 k€', 'brut par an', 'premiers salaires déclarés (2025)'],
    ['21', 'poursuites d\'études', 'sur deux promotions, dont 4 en école d\'ingénieurs'],
    ['8,2/10', 'recommandent QLIO Évry', 'note moyenne donnée par les diplômés']
  ],
  vie: [
    ['party-popper', 'Journée d\'intégration', 'Chaque rentrée, un événement pour souder la promo'],
    ['users', 'BDE et vie de campus', 'Grand campus universitaire, CROUS, associations'],
    ['plane', 'Ouverture internationale', 'Partenariat avec le Cégep de Trois-Rivières, au Québec'],
    ['door-open', 'Journée d\'immersion', 'Venez suivre une journée de cours avec nos étudiants']
  ],
  source: 'Sources : département QLIO de l\'IUT d\'Évry, présentation JPO 2026 ; enquêtes auprès des diplômés 2024 (18 réponses) et 2025 (14 réponses).'
};

const CONCLUSIONS = {
  qualite: 'Repérer un défaut avant qu\'il parte chez le client, c\'est le cœur du métier de technicien qualité. En QLIO, vous le faites avec de vrais instruments de mesure, dans l\'usine 4.0.',
  picking: 'Préparer vite et sans erreur, c\'est le défi quotidien des entrepôts. En QLIO, vous préparez de vraies commandes dans notre entrepôt de 600 articles, piloté par un WMS.',
  stock: 'Ni rupture, ni stock qui dort : c\'est le travail de l\'approvisionneur. En QLIO, vous apprenez à calculer quand et combien commander, sur les logiciels des entreprises.',
  lean: 'Supprimer ce qui ne sert à rien, c\'est le Lean. En QLIO, vous menez de vrais chantiers d\'amélioration, comme les consultants que les entreprises s\'arrachent.',
  planete: 'Trier, recycler, réduire les déchets et l\'énergie : c\'est le quotidien de l\'animateur QHSE et du responsable RSE. En QLIO, l\'option Qualité et Management Intégré vous y prépare.',
  eclair: 'Apprentissage dès la 1re année, usine 4.0, trois options, des pros en BUT 3 : maintenant, vous savez pourquoi QLIO Évry est une formation à part !'
};

const REGLES = {
  qualite: [
    ['eye', 'Des pièces défilent sur le tapis.'],
    ['hand', 'Touchez celles qui ont un défaut : fissure, rouille ou déformation.'],
    ['shield-check', 'Laissez passer les pièces parfaites !']
  ],
  picking: [
    ['clipboard-list', 'Lisez le bon de commande.'],
    ['hand', 'Touchez les bons articles dans les casiers de l\'entrepôt.'],
    ['timer', 'Le plus vite possible : chaque erreur coûte 3 secondes.']
  ],
  stock: [
    ['store', 'Vous tenez un magasin de trottinettes.'],
    ['truck', 'Chaque semaine, commandez : le camion livre avant l\'ouverture.'],
    ['smile', 'Servez tous les clients, sans remplir la réserve pour rien !']
  ],
  lean: [
    ['eye', 'Lisez la carte : une situation dans une entreprise.'],
    ['hand', 'Touchez le bac du gaspillage qui correspond.'],
    ['zap', 'Vite et bien : bonus de rapidité !']
  ],
  planete: [
    ['eye', 'Choisissez un secteur : industrie, santé ou événementiel.'],
    ['hand', 'Touchez les 6 gaspillages : 3, puis encore 3.'],
    ['timer', '30 secondes ! Ne touchez pas ce qui est déjà bien fait.']
  ],
  eclair: [
    ['graduation-cap', '8 questions sur la formation QLIO Évry.'],
    ['hand', 'Touchez la bonne réponse.'],
    ['flame', 'Enchaînez les bonnes réponses pour un bonus !']
  ]
};

const SECTEURS_VERTS = {
  industrie: {
    t: 'Industrie',
    e: '🏭',
    lieu: 'L\'USINE',
    fuites: [
      { e: '💡🌙', t: 'Atelier vide, lumières allumées toute la nuit', fix: 'Détecteurs de présence' },
      { e: '🚪🥶', t: 'Porte du quai grande ouverte, chauffage à fond', fix: 'Porte rapide qui se referme seule' },
      { e: '💨🔧', t: 'Un tuyau d\'air comprimé qui siffle', fix: 'Réparer la fuite : l\'air comprimé coûte très cher' },
      { e: '🚚🫥', t: 'Un camion qui part à moitié vide', fix: 'Regrouper les livraisons' },
      { e: '⚙️💤', t: 'Machine qui tourne à vide pendant la pause', fix: 'Mise en veille automatique' },
      { e: '🖨️📚', t: 'Tout est imprimé, même ce que personne ne lit', fix: 'Passer au numérique' },
      { e: '🚰💧', t: 'Un robinet qui goutte depuis des semaines', fix: 'Réparer tout de suite' }
    ],
    vertueux: [
      { e: '☀️🔋', t: 'Panneaux solaires sur le toit' },
      { e: '🚲😀', t: 'Des salariés venus à vélo' },
      { e: '♻️📦', t: 'Cartons réutilisés pour les envois' },
      { e: '🌡️✅', t: 'Chauffage réglé à 19 °C' },
      { e: '🚆📦', t: 'Livraison par le train' },
      { e: '💡✅', t: 'Éclairage LED' },
      { e: '🌳🏭', t: 'Arbres plantés autour du parking' }
    ]
  },
  sante: {
    t: 'Santé',
    e: '🏥',
    lieu: 'L\'HÔPITAL',
    fuites: [
      { e: '🩺📦', t: 'Kits stériles jetés car périmés dans la réserve', fix: 'Gestion des stocks « premier périmé, premier sorti »' },
      { e: '💡🌙', t: 'Bloc opératoire vide, éclairé et climatisé la nuit', fix: 'Mise en veille programmée hors activité' },
      { e: '🚑🔁', t: 'Navette qui fait 5 allers-retours presque vide', fix: 'Planifier des tournées regroupées' },
      {
        e: '🗑️☣️',
        t: 'Déchets ordinaires jetés dans la poubelle à risque infectieux',
        fix: 'Bien trier : le traitement des déchets à risque coûte très cher'
      },
      { e: '🖨️📄', t: 'Dossiers patients imprimés en 3 exemplaires', fix: 'Dossier patient informatisé' },
      { e: '🪟🔥', t: 'Fenêtres ouvertes, radiateurs à fond', fix: 'Thermostats et sensibilisation' },
      { e: '🥤🚫', t: 'Gobelets jetables à chaque pause', fix: 'Tasses réutilisables' }
    ],
    vertueux: [
      { e: '♻️🩹', t: 'Dispositifs médicaux réutilisables stérilisés' },
      { e: '☀️🔋', t: 'Panneaux solaires sur le parking' },
      { e: '🥗🌱', t: 'Repas avec produits locaux' },
      { e: '💡✅', t: 'Éclairage LED dans les couloirs' },
      { e: '🚲🩺', t: 'Soignants venus à vélo' },
      { e: '📱✅', t: 'Rendez-vous et ordonnances en ligne' },
      { e: '🌳🏥', t: 'Jardin thérapeutique' }
    ]
  },
  evenement: {
    t: 'Événementiel',
    e: '🎪',
    lieu: 'LE FESTIVAL',
    fuites: [
      { e: '🔊🌙', t: 'Scène éclairée et sono allumée sans public', fix: 'Couper entre les concerts' },
      { e: '🥤🗑️', t: 'Gobelets jetables distribués à chaque boisson', fix: 'Gobelets consignés réutilisables' },
      { e: '🍔🗑️', t: 'Repas commandés en trop, jetés le soir', fix: 'Prévoir la demande avec la billetterie' },
      { e: '⛽🔌', t: 'Groupes électrogènes au fioul toute la nuit', fix: 'Raccordement au réseau électrique' },
      { e: '🚗👤', t: 'Tous les festivaliers viennent seuls en voiture', fix: 'Navettes et covoiturage' },
      { e: '🎟️🖨️', t: 'Billets et programmes imprimés pour tous', fix: 'Billet et programme sur le téléphone' },
      { e: '🚚🫥', t: 'Camion de matériel qui fait le trajet à moitié vide', fix: 'Optimiser le chargement' }
    ],
    vertueux: [
      { e: '🚰✅', t: 'Fontaines à eau gratuites' },
      { e: '♻️🎪', t: 'Décors réutilisés d\'une édition à l\'autre' },
      { e: '🌱🍽️', t: 'Restauration locale et de saison' },
      { e: '🚆🎟️', t: 'Billet de train à prix réduit' },
      { e: '🗑️✅', t: 'Points de tri bien indiqués' },
      { e: '💡✅', t: 'Éclairage de scène LED' },
      { e: '🚲🅿️', t: 'Parking à vélos gardé' }
    ]
  }
};

const EMO_ARTICLES = ['🔧', '🔨', '🪛', '🔋', '🔌', '💡', '🧲', '📦', '📏', '⛑️', '⚙️', '✂️', '🪣', '🔦', '🎧', '🖱️', '⌨️', '🧯', '⚓', '🪓', '🧵', '🌡️', '🔑', '🧪'];

const QUIZ_QLIO = [
  { e: '💼🎓', q: 'À QLIO Évry, on peut être apprenti(e)…', r: ['Dès la 1re année', 'Seulement en 3e année', 'Jamais', 'Après le diplôme'], ok: 0 },
  {
    e: '🏭💶',
    q: 'Combien a été investi dans l\'usine pédagogique 4.0 de l\'IUT ?',
    r: ['Environ 550 000 €', '5 000 €', '50 €', 'Rien, elle est virtuelle'],
    ok: 0
  },
  { e: '🔀🎯', q: 'Combien d\'options QLIO Évry propose-t-il ?', r: ['3 : Supply Chain, Qualité, Digital', 'Une seule', 'Dix', 'Aucune'], ok: 0 },
  {
    e: '👷‍♀️🎤',
    q: 'En BUT 3, quelle part des cours est assurée par des professionnels ?',
    r: ['60 %', '0 %', '5 %', '100 %, les profs sont en vacances'],
    ok: 0
  },
  {
    e: '🏎️⚡',
    q: 'Le grand défi de 3e année consiste à fabriquer…',
    r: ['4 kartings électriques en 8 heures', 'Une fusée', 'Un gâteau de 3 mètres', 'Un robot qui danse la salsa'],
    ok: 0
  },
  { e: '📦🔢', q: 'Combien d\'articles réels dans l\'entrepôt de l\'usine 4.0 ?', r: ['Environ 600', 'Trois', 'Aucun', 'Un million'], ok: 0 },
  { e: '🤝🏢', q: 'Parmi nos diplômés 2025 interrogés, quelle part étaient apprentis ?', r: ['93 %', '7 %', 'Aucun', '50 %'], ok: 0 },
  {
    e: '🚆📍',
    q: 'Pour venir à l\'IUT d\'Évry depuis Paris, le plus simple ?',
    r: ['Le RER D', 'Le téléphérique', 'Le bateau', 'Le jet privé'],
    ok: 0
  },
  { e: '🎓3️⃣', q: 'Le BUT QLIO, c\'est…', r: ['3 ans, Bac+3, grade licence', '1 an, Bac+1', '5 ans, Bac+5', '6 mois en ligne'], ok: 0 },
  {
    e: '🚀🎓',
    q: 'Après le BUT QLIO, on peut poursuivre…',
    r: ['En école d\'ingénieurs ou en master', 'Nulle part', 'Seulement en CAP', 'En maternelle'],
    ok: 0
  },
  {
    e: '💻🏭',
    q: 'Quels logiciels de pros utilise-t-on dans l\'usine 4.0 ?',
    r: ['ERP, WMS et MES', 'Des jeux vidéo uniquement', 'Aucun', 'Un tableur de 1995'],
    ok: 0
  },
  {
    e: '✈️🌍',
    q: 'Peut-on partir à l\'étranger pendant le BUT QLIO ?',
    r: ['Oui : stage ou semestre, jusqu\'au Québec', 'Non, jamais', 'Seulement pendant les vacances', 'Uniquement en Essonne'],
    ok: 0
  },
  {
    e: '✅🦺',
    q: 'Animateur QHSE : c\'est un métier de quelle option ?',
    r: ['Qualité et Management Intégré', 'Supply Chain', 'Aucune', 'Option pâtisserie'],
    ok: 0
  },
  {
    e: '📊💻',
    q: 'Data manager : c\'est un métier de quelle option ?',
    r: ['Management de la Transformation Digitale', 'Qualité', 'Aucune', 'Option magie'],
    ok: 0
  },
  {
    e: '🚚🌐',
    q: 'Supply chain manager : c\'est un métier de quelle option ?',
    r: ['Organisation et Supply Chain', 'Qualité', 'Transformation digitale', 'Option surf'],
    ok: 0
  },
  { e: '⭐📝', q: 'Nos diplômés recommandent QLIO Évry avec une note moyenne de…', r: ['8,2 sur 10', '2 sur 10', '5 sur 10', '0 sur 10'], ok: 0 },
  {
    e: '🤝😊',
    q: 'Qui aide les BUT 1 à bien démarrer ?',
    r: ['Des mentors de BUT 2 et une happiness manager', 'Personne', 'Un robot', 'Le chef de la cantine'],
    ok: 0
  },
  {
    e: '📈💼',
    q: 'D\'ici 2030, les métiers visés par QLIO devraient recruter…',
    r: ['24 % de plus', 'Moins qu\'aujourd\'hui', 'Plus du tout', 'Uniquement sur la Lune'],
    ok: 0
  },
  {
    e: '🔬👩‍🏫',
    q: 'Dans l\'équipe QLIO, il y a aussi…',
    r: ['Des enseignants-chercheurs du domaine', 'Des astronautes', 'Des magiciens', 'Personne'],
    ok: 0
  },
  {
    e: '💶🧾',
    q: 'Premiers salaires déclarés par nos diplômés 2025 ?',
    r: ['30 à 36 k€ brut par an', '5 k€ par an', '200 k€ par an', 'Payés en bonbons'],
    ok: 0
  },
  {
    e: '📐🏭',
    q: 'Quelle surface pour l\'usine pédagogique de l\'IUT ?',
    r: ['Environ 300 m²', '3 m²', '30 000 m²', 'Elle tient dans un placard'],
    ok: 0
  },
  {
    e: '🗣️🇬🇧',
    q: 'En BUT 3, la soutenance finale peut se faire…',
    r: ['En anglais', 'En morse', 'En langue des signes des dauphins', 'En silence'],
    ok: 0
  }
];

const BRAVO_QUIZ = ['😎 La classe !', '🤩 Génie de l\'industrie !', '🚀 Fusée !', '🏆 Pro validé !', '🧠 Cerveau turbo !', '🔥 Ça chauffe !'];

const RATE_QUIZ = ['🙈 Oups !', '🤯 Raté…', '🐌 Presque !', '😅 On révise ?', '🙃 Pas grave !'];

// Liens et contacts officiels, releves le 15/12/2026 sur les deux fiches Parcoursup de QLIO Evry.
// Uniquement des contacts generiques : pas d'adresse personnelle.
const CONTACT = {
  initial: 'https://dossier.parcoursup.fr/Candidats/public/fiches/afficherFicheFormation?g_ta_cod=10959',
  apprentissage: 'https://dossier.parcoursup.fr/Candidats/public/fiches/afficherFicheFormation?g_ta_cod=10962',
  mail: 'secretariat-qlio@iut.univ-evry.fr',
  tel: '01 69 47 73 08',
  site: 'https://www.iut-evry.fr',
  // Comptes de l'universite, releves sur univ-evry.fr (QLIO Evry n'en a pas)
  instagram: 'https://www.instagram.com/univevry/',
  linkedin: 'https://www.linkedin.com/school/659197/',
  // Prochaine porte ouverte (jpo.iut-evry.fr) : la carte disparait toute seule apres cette date
  jpo: { fin: '2027-01-30T17:00:00+01:00', t: 'Porte ouverte le 30 janvier 2027', s: 'De 10 h à 17 h, sur place', url: 'https://jpo.iut-evry.fr/' },
  adresse: 'Cours Monseigneur Roméro, 91000 Évry-Courcouronnes'
};
