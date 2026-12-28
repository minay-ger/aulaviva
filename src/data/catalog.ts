export type Lang = 'es' | 'en' | 'fr';

export type DoorKey = 'areas' | 'tools' | 'games' | 'simulations' | 'resources';

export type BuiltInId =
  | 'word-search'
  | 'math-worksheets'
  | 'handwriting'
  | 'hanoi'
  | 'fast-math'
  | 'memory'
  | 'balance';

export type AgeGroup = 'all' | '3-5' | '6-8' | '9-12' | '12+';

export interface LocalizedText {
  es: string;
  en: string;
  fr: string;
}

export interface CatalogItem {
  id: string;
  builtInId?: BuiltInId;
  title: LocalizedText;
  description: LocalizedText;
  category: 'language' | 'maths' | 'science' | 'logic' | 'classroom' | 'simulations' | 'create' | 'robotics';
  door: DoorKey;
  ages: string;
  ageGroups: Exclude<AgeGroup, 'all'>[];
  badge?: LocalizedText;
  color: string;
  icon:
    | 'pen'
    | 'grid'
    | 'book'
    | 'type'
    | 'calc'
    | 'bar'
    | 'abacus'
    | 'compass'
    | 'layers'
    | 'zap'
    | 'brain'
    | 'scale'
    | 'globe'
    | 'leaf'
    | 'heart'
    | 'orbit'
    | 'bot'
    | 'puzzle'
    | 'file'
    | 'sparkles';
  tags: string[];
  featured?: boolean;
  isNew?: boolean;
  resourceId?: string;
}

export interface ResourceArticle {
  id: string;
  date: LocalizedText;
  category: LocalizedText;
  title: LocalizedText;
  excerpt: LocalizedText;
  readTime: string;
  color: string;
  relatedToolId?: BuiltInId;
  sections: {
    heading: LocalizedText;
    body: LocalizedText;
  }[];
  promptTip: LocalizedText;
}

export const DOOR_CONFIG: {
  key: DoorKey;
  color: string;
  colorDark: string;
  label: LocalizedText;
  subtitle: LocalizedText;
  shortcuts: LocalizedText[];
}[] = [
  {
    key: 'areas',
    color: '#1FAF7A',
    colorDark: '#0B7A53',
    label: { es: 'Áreas', en: 'Subjects', fr: 'Matières' },
    subtitle: {
      es: 'Lengua, Mates, Ciencias e Infantil por nivel',
      en: 'Language, Maths, Science & Early Years',
      fr: 'Langue, Maths, Sciences et Maternelle',
    },
    shortcuts: [
      { es: 'Lengua', en: 'Language', fr: 'Langue' },
      { es: 'Matemáticas', en: 'Maths', fr: 'Maths' },
      { es: 'Ciencias', en: 'Science', fr: 'Sciences' },
    ],
  },
  {
    key: 'tools',
    color: '#FF8A1F',
    colorDark: '#C2410C',
    label: { es: 'Generadores', en: 'Generators', fr: 'Générateurs' },
    subtitle: {
      es: 'Fichas listas para imprimir en PDF en segundos',
      en: 'Ready-to-print PDF worksheets in seconds',
      fr: 'Fiches prêtes à imprimer en PDF en secondes',
    },
    shortcuts: [
      { es: 'Sopa de letras', en: 'Word search', fr: 'Mots mêlés' },
      { es: 'Cálculo', en: 'Maths', fr: 'Calcul' },
      { es: 'Caligrafía', en: 'Handwriting', fr: 'Écriture' },
    ],
  },
  {
    key: 'games',
    color: '#8A5CF6',
    colorDark: '#6D28D9',
    label: { es: 'Juegos', en: 'Games', fr: 'Jeux' },
    subtitle: {
      es: 'Lógica y retos para la pizarra digital',
      en: 'Logic & challenges for the whiteboard',
      fr: 'Logique et défis pour le tableau interactif',
    },
    shortcuts: [
      { es: 'Hanói', en: 'Hanoi', fr: 'Hanoï' },
      { es: 'Cálculo rápido', en: 'Fast maths', fr: 'Calcul rapide' },
      { es: 'Memory', en: 'Memory', fr: 'Mémory' },
    ],
  },
  {
    key: 'simulations',
    color: '#14A3B8',
    colorDark: '#0E7490',
    label: { es: 'Laboratorio', en: 'Lab & Sims', fr: 'Labo & Sims' },
    subtitle: {
      es: 'Simulaciones visuales interactivas y robótica',
      en: 'Interactive visual sims & coding boards',
      fr: 'Simulations visuelles et robotique',
    },
    shortcuts: [
      { es: 'Balanza', en: 'Balance', fr: 'Balance' },
      { es: 'Robótica', en: 'Robotics', fr: 'Robotique' },
      { es: 'Ciencias', en: 'Science', fr: 'Sciences' },
    ],
  },
  {
    key: 'resources',
    color: '#2F8CFF',
    colorDark: '#1F63E0',
    label: { es: 'Recursos', en: 'Resources', fr: 'Ressources' },
    subtitle: {
      es: 'Guías prácticas, dinámicas e ideas para clase',
      en: 'Practical guides, lesson ideas & printables',
      fr: 'Guides pratiques et idées de cours',
    },
    shortcuts: [
      { es: 'Guías PDF', en: 'PDF Guides', fr: 'Guides PDF' },
      { es: 'Ideas aula', en: 'Class ideas', fr: 'Idées classe' },
      { es: 'Inclusión', en: 'Inclusion', fr: 'Inclusion' },
    ],
  },
];

export const CATEGORY_META: Record<
  CatalogItem['category'],
  { label: LocalizedText; color: string }
> = {
  language: {
    label: { es: 'Lengua', en: 'Language', fr: 'Langue' },
    color: '#FF8A1F',
  },
  maths: {
    label: { es: 'Matemáticas', en: 'Maths', fr: 'Maths' },
    color: '#2F8CFF',
  },
  science: {
    label: { es: 'Ciencias', en: 'Science', fr: 'Sciences' },
    color: '#1FAF7A',
  },
  logic: {
    label: { es: 'Lógica', en: 'Logic', fr: 'Logique' },
    color: '#8A5CF6',
  },
  classroom: {
    label: { es: 'Aula', en: 'Classroom', fr: 'Classe' },
    color: '#FF5FA2',
  },
  simulations: {
    label: { es: 'Simulaciones', en: 'Simulations', fr: 'Simulations' },
    color: '#14A3B8',
  },
  create: {
    label: { es: 'Crear e imprimir', en: 'Make & Print', fr: 'Créer & Imprimer' },
    color: '#FF8A1F',
  },
  robotics: {
    label: { es: 'Robótica', en: 'Robotics', fr: 'Robotique' },
    color: '#14A3B8',
  },
};

export const CATALOG_ITEMS: CatalogItem[] = [
  {
    id: 'sopa-de-letras',
    builtInId: 'word-search',
    title: { es: 'Sopa de letras', en: 'Word search', fr: 'Mots mêlés' },
    description: {
      es: 'Genera sopas interactivas y fichas imprimibles con tus propias palabras y solucionario.',
      en: 'Create playable word searches and printable A4 sheets with an instant answer key.',
      fr: 'Créez des grilles interactives et fiches PDF avec vos propres mots et corrigé.',
    },
    category: 'language',
    door: 'tools',
    ages: '6–12',
    ageGroups: ['6-8', '9-12'],
    badge: { es: 'Interactivo + PDF', en: 'Live + PDF', fr: 'Interactif + PDF' },
    color: '#FF8A1F',
    icon: 'grid',
    tags: ['palabras', 'lengua', 'vocabulario', 'pdf', 'imprimir', 'word search', 'mots'],
    featured: true,
    isNew: true,
  },
  {
    id: 'fichas-calculo',
    builtInId: 'math-worksheets',
    title: { es: 'Fichas de cálculo', en: 'Math worksheets', fr: 'Fiches de calcul' },
    description: {
      es: 'Sumas, restas, multiplicaciones y divisiones configurables en vertical u horizontal listas para imprimir.',
      en: 'Customizable addition, subtraction, multiplication and division sheets ready for A4 printing.',
      fr: 'Additions, soustractions, multiplications et divisions configurables prêtes à imprimer.',
    },
    category: 'maths',
    door: 'tools',
    ages: '6–12',
    ageGroups: ['6-8', '9-12'],
    badge: { es: 'Interactivo + PDF', en: 'Live + PDF', fr: 'Interactif + PDF' },
    color: '#2F8CFF',
    icon: 'calc',
    tags: ['calculo', 'sumas', 'restas', 'multiplicar', 'dividir', 'mates', 'pdf', 'math'],
    featured: true,
    isNew: true,
  },
  {
    id: 'caligrafia-punteada',
    builtInId: 'handwriting',
    title: { es: 'Generador de caligrafías', en: 'Handwriting generator', fr: 'Générateur d’écriture' },
    description: {
      es: 'Texto punteado sobre cuadrícula, pauta Montessori o línea simple con control de opacidad y tamaño.',
      en: 'Dotted tracing text on graph grid, Montessori lines, or ruled paper with live SVG preview.',
      fr: 'Lettres pointillées sur quadrillage, réglure Montessori ou ligne simple en direct.',
    },
    category: 'language',
    door: 'tools',
    ages: '3–10',
    ageGroups: ['3-5', '6-8', '9-12'],
    badge: { es: 'Interactivo + PDF', en: 'Live + PDF', fr: 'Interactif + PDF' },
    color: '#FF8A1F',
    icon: 'pen',
    tags: ['caligrafia', 'letra', 'punteada', 'pauta', 'montessori', 'infantil', 'pdf'],
    featured: true,
  },
  {
    id: 'torres-hanoi',
    builtInId: 'hanoi',
    title: { es: 'Torres de Hanói', en: 'Towers of Hanoi', fr: 'Tours de Hanoï' },
    description: {
      es: 'Clásico reto de lógica para la pizarra digital con deshacer, contador óptimo y 3 a 6 discos.',
      en: 'Classic logic puzzle for the whiteboard with undo, optimal move tracker and 3–6 disks.',
      fr: 'Défi de logique pour le tableau interactif avec annuler et compteur optimal.',
    },
    category: 'logic',
    door: 'games',
    ages: '6–16',
    ageGroups: ['6-8', '9-12', '12+'],
    badge: { es: 'Jugable', en: 'Playable', fr: 'Jouable' },
    color: '#8A5CF6',
    icon: 'layers',
    tags: ['hanoi', 'logica', 'torres', 'juego', 'pizarra', 'estrategia'],
    featured: true,
  },
  {
    id: 'calculo-rapido',
    builtInId: 'fast-math',
    title: { es: 'Cálculo rápido: Reto 60s', en: 'Fast maths: 60s Sprint', fr: 'Calcul rapide : Défi 60s' },
    description: {
      es: 'Duelo ágil de cálculo mental por rachas con niveles de dificultad y récord guardado.',
      en: 'Fast mental maths sprint with streak multipliers, difficulty tiers and saved high score.',
      fr: 'Défi de calcul mental avec multiplicateur de série et record sauvegardé.',
    },
    category: 'classroom',
    door: 'games',
    ages: '6–14',
    ageGroups: ['6-8', '9-12', '12+'],
    badge: { es: 'Jugable', en: 'Playable', fr: 'Jouable' },
    color: '#FF5FA2',
    icon: 'zap',
    tags: ['calculo', 'rapido', 'mental', 'juego', 'velocidad', 'sprint'],
    featured: true,
    isNew: true,
  },
  {
    id: 'memory-conceptos',
    builtInId: 'memory',
    title: { es: 'Memory temático', en: 'Concept Memory', fr: 'Mémory thématique' },
    description: {
      es: 'Parejas educativas de fracciones, planetas, animales y geometría con animaciones suaves.',
      en: 'Educational matching decks covering fractions, planets, animals and geometry.',
      fr: 'Paires éducatives : fractions, planètes, animaux et géométrie.',
    },
    category: 'classroom',
    door: 'games',
    ages: '4–12',
    ageGroups: ['3-5', '6-8', '9-12'],
    badge: { es: 'Jugable', en: 'Playable', fr: 'Jouable' },
    color: '#FF5FA2',
    icon: 'brain',
    tags: ['memory', 'parejas', 'memoria', 'infantil', 'animales', 'fracciones'],
    featured: true,
  },
  {
    id: 'balanza-numerica',
    builtInId: 'balance',
    title: { es: 'Balanza numérica', en: 'Number balance', fr: 'Balance numérique' },
    description: {
      es: 'Simulación con inclinación física para comprender igualdades, sumas y comparaciones.',
      en: 'Physics-tilting beam simulation for teaching equivalence, addition and inequalities.',
      fr: 'Simulation à bascule pour comprendre égalités, sommes et comparaisons.',
    },
    category: 'simulations',
    door: 'simulations',
    ages: '5–11',
    ageGroups: ['3-5', '6-8', '9-12'],
    badge: { es: 'Simulación', en: 'Simulation', fr: 'Simulation' },
    color: '#14A3B8',
    icon: 'scale',
    tags: ['balanza', 'simulacion', 'pesas', 'igualdad', 'ecuaciones', 'mates'],
    featured: true,
    isNew: true,
  },
  {
    id: 'comprension-lectora',
    title: { es: 'Comprensión lectora', en: 'Reading comprehension', fr: 'Compréhension écrite' },
    description: {
      es: 'Lecturas graduadas por curso con preguntas literales, inferenciales y rúbrica de aula.',
      en: 'Levelled reading passages with literal, inferential questions and classroom rubrics.',
      fr: 'Lectures graduées par niveau avec questions et grille d’évaluation.',
    },
    category: 'language',
    door: 'areas',
    ages: '6–12',
    ageGroups: ['6-8', '9-12'],
    color: '#FF8A1F',
    icon: 'book',
    tags: ['lectura', 'comprension', 'textos', 'lengua'],
    resourceId: 'guia-comprension',
  },
  {
    id: 'problemas-singapur',
    title: { es: 'Problemas: Método Singapur', en: 'Singapore bar models', fr: 'Modèles en barres' },
    description: {
      es: 'Guía visual de parte-todo, comparación y fracciones usando modelos de barras.',
      en: 'Visual part-whole, comparison and fraction word problems with bar models.',
      fr: 'Problèmes visuels partie-tout et fractions avec modèles en barres.',
    },
    category: 'maths',
    door: 'areas',
    ages: '6–12',
    ageGroups: ['6-8', '9-12'],
    color: '#2F8CFF',
    icon: 'bar',
    tags: ['problemas', 'singapur', 'barras', 'matematicas', 'fracciones'],
    resourceId: 'guia-singapur',
  },
  {
    id: 'ciencias-ecosistemas',
    title: { es: 'Ciencias: Ecosistemas y vida', en: 'Science: Ecosystems', fr: 'Sciences : Écosystèmes' },
    description: {
      es: 'Secuencias didácticas visuales sobre animales, plantas, cuerpo humano y el universo.',
      en: 'Visual lesson sequences on animals, plants, human body and space.',
      fr: 'Séquences visuelles sur les animaux, plantes, corps humain et espace.',
    },
    category: 'science',
    door: 'areas',
    ages: '6–12',
    ageGroups: ['6-8', '9-12'],
    color: '#1FAF7A',
    icon: 'leaf',
    tags: ['ciencias', 'animales', 'plantas', 'naturaleza', 'universo'],
    resourceId: 'guia-ciencias',
  },
  {
    id: 'robotica-tableros',
    title: { es: 'Retos de robótica y bloques', en: 'Robotics & block coding', fr: 'Robotique & blocs' },
    description: {
      es: 'Tableros desenchufados y secuencias algorítmicas para trabajar pensamiento computacional.',
      en: 'Unplugged coding mats and algorithm cards for computational thinking.',
      fr: 'Tapis débranchés et cartes d’algorithmes pour la pensée informatique.',
    },
    category: 'robotics',
    door: 'simulations',
    ages: '4–12',
    ageGroups: ['3-5', '6-8', '9-12'],
    color: '#14A3B8',
    icon: 'bot',
    tags: ['robotica', 'programacion', 'bloques', 'olebot', 'algoritmos'],
    resourceId: 'guia-robotica',
  },
  {
    id: 'inclusion-aula',
    title: { es: 'Apoyos visuales e inclusión', en: 'Visual aids & inclusion', fr: 'Aides visuelles & inclusion' },
    description: {
      es: 'Cómo usar la regla de lectura, alto contraste y tipografía espaciada en el aula.',
      en: 'How to use the reading ruler, high contrast and spaced typography in class.',
      fr: 'Utiliser la règle de lecture, le contraste élevé et les polices espacées.',
    },
    category: 'create',
    door: 'resources',
    ages: '3–16',
    ageGroups: ['3-5', '6-8', '9-12', '12+'],
    color: '#1FAF7A',
    icon: 'sparkles',
    tags: ['inclusion', 'dislexia', 'accesibilidad', 'lectura', 'apoyos'],
    resourceId: 'guia-accesibilidad',
  },
];

export const RESOURCE_ARTICLES: ResourceArticle[] = [
  {
    id: 'guia-comprension',
    date: { es: '14 dic 2026', en: '14 Dec 2026', fr: '14 déc. 2026' },
    category: { es: 'Lengua · Guía práctica', en: 'Language · Guide', fr: 'Langue · Guide' },
    title: {
      es: 'Cómo convertir cualquier sopa de letras en una rutina de vocabulario activo',
      en: 'Turning any word search into an active vocabulary routine',
      fr: 'Transformer des mots mêlés en routine de vocabulaire actif',
    },
    excerpt: {
      es: 'Tres pasos rápidos para pasar de buscar palabras a redactar definiciones, familias léxicas y frases en equipo.',
      en: 'Three quick steps to move from spotting words to writing clues, word families and sentences.',
      fr: 'Trois étapes simples pour passer de la grille à la rédaction de définitions.',
    },
    readTime: '3 min',
    color: '#FF8A1F',
    relatedToolId: 'word-search',
    sections: [
      {
        heading: { es: '1. Calentamiento sin pistas', en: '1. Clueless warm-up', fr: '1. Échauffement' },
        body: {
          es: 'Entrega la sopa generada en PDF ocultando dos palabras de la lista. Los alumnos deducen qué términos faltan a partir del tema de la unidad.',
          en: 'Hand out the printed word search with two words hidden so learners infer the missing topic terms.',
          fr: 'Distribuez la grille en cachant deux mots pour faire déduire les termes de la leçon.',
        },
      },
      {
        heading: { es: '2. Clasificación morfológica', en: '2. Sort and classify', fr: '2. Classer les mots' },
        body: {
          es: 'Una vez rodeadas las palabras, pide que las agrupen con dos colores: sustantivos frente a verbos o adjetivos.',
          en: 'Once words are circled, have students color-code them by part of speech.',
          fr: 'Une fois trouvés, classez les mots selon leur nature grammaticale.',
        },
      },
    ],
    promptTip: {
      es: 'Sugerencia: Genera dos versiones de la misma sopa cambiando el tamaño (8×8 y 12×12) para atender distintos ritmos en el aula.',
      en: 'Tip: Generate two difficulty versions (8×8 and 12×12) for effortless differentiation.',
      fr: 'Astuce : générez deux tailles (8×8 et 12×12) pour différencier facilement.',
    },
  },
  {
    id: 'guia-singapur',
    date: { es: '11 dic 2026', en: '11 Dec 2026', fr: '11 déc. 2026' },
    category: { es: 'Matemáticas · Didáctica', en: 'Maths · Pedagogy', fr: 'Maths · Pédagogie' },
    title: {
      es: 'Equivalencia e igualdades desde 1.º de Primaria con la balanza numérica',
      en: 'Teaching equivalence from Grade 1 with the interactive balance',
      fr: 'Enseigner l’équivalence dès le CP avec la balance numérique',
    },
    excerpt: {
      es: 'Por qué el signo «=» no significa «el resultado es», y cómo corregirlo en 10 minutos manipulando pesos en la pizarra.',
      en: 'Why the equals sign means balance rather than “answer”, and how to show it live on the whiteboard.',
      fr: 'Pourquoi le signe « = » signifie équilibre et comment le montrer au tableau.',
    },
    readTime: '4 min',
    color: '#2F8CFF',
    relatedToolId: 'balance',
    sections: [
      {
        heading: { es: 'El error clásico del signo igual', en: 'The equals-sign misconception', fr: 'L’erreur classique du signe égal' },
        body: {
          es: 'Muchos estudiantes ven 5 + 3 = _ + 2 y escriben 8. Con la balanza interactiva ven al instante que ambos brazos deben pesar exactamente lo mismo.',
          en: 'Many learners fill 5 + 3 = _ + 2 with 8. The tilting balance shows visually that both sides must carry equal weight.',
          fr: 'Beaucoup écrivent 8 dans 5 + 3 = _ + 2. La balance montre visuellement l’équilibre.',
        },
      },
      {
        heading: { es: 'Reto cooperativo en pizarra', en: 'Whiteboard team challenge', fr: 'Défi collectif' },
        body: {
          es: 'Activa el modo Reto en la balanza: un equipo construye el lado izquierdo y el otro debe igualarlo usando pesas distintas.',
          en: 'Switch to Challenge mode: one team loads the left pan, the other balances it using different weights.',
          fr: 'Utilisez le mode Défi : une équipe charge à gauche, l’autre équilibre différemment.',
        },
      },
    ],
    promptTip: {
      es: 'Sugerencia: Combina la sesión de balanza con una ficha de cálculo vertical impresa para consolidar la descomposición numérica.',
      en: 'Tip: Follow the balance demo with a printed math sheet to consolidate number bonds.',
      fr: 'Astuce : complétez avec une fiche de calcul imprimée.',
    },
  },
  {
    id: 'guia-ciencias',
    date: { es: '8 dic 2026', en: '8 Dec 2026', fr: '8 déc. 2026' },
    category: { es: 'Ciencias · Aula', en: 'Science · Classroom', fr: 'Sciences · Classe' },
    title: {
      es: 'Dinámicas de 5 minutos con Memory para fijar conceptos de Ciencias',
      en: '5-minute Memory warm-ups to lock in Science vocabulary',
      fr: 'Échauffements Mémory de 5 minutes pour les Sciences',
    },
    excerpt: {
      es: 'Convierte la pizarra digital en un torneo cooperativo al inicio de clase para repasar planetas, animales y geometría.',
      en: 'Turn your classroom display into a quick cooperative review of planets, animals and geometry.',
      fr: 'Transformez le tableau en révision rapide des planètes, animaux et géométrie.',
    },
    readTime: '3 min',
    color: '#1FAF7A',
    relatedToolId: 'memory',
    sections: [
      {
        heading: { es: 'Justifica tu pareja', en: 'Explain your match', fr: 'Justifiez la paire' },
        body: {
          es: 'Cada vez que un estudiante levanta una pareja válida, aporta un dato adicional antes de sumar el punto para el grupo.',
          en: 'Whenever a student uncovers a matching pair, they share one quick fact to score the team point.',
          fr: 'À chaque paire trouvée, l’élève partage un fait pour gagner le point.',
        },
      },
    ],
    promptTip: {
      es: 'Sugerencia: Prueba el mazo «Fracciones» para enlazar Matemáticas con representación visual rápida.',
      en: 'Tip: Try the Fractions deck for instant visual-numeric fluency.',
      fr: 'Astuce : testez le jeu Fractions pour travailler le visuel.',
    },
  },
  {
    id: 'guia-accesibilidad',
    date: { es: '4 dic 2026', en: '4 Dec 2026', fr: '4 déc. 2026' },
    category: { es: 'Inclusión · Novedad', en: 'Inclusion · New', fr: 'Inclusion · Nouveauté' },
    title: {
      es: 'Ayudas de lectura mejoradas: regla interactiva, espaciado y modo alto contraste',
      en: 'Upgraded reading aids: live ruler, letter spacing & high contrast',
      fr: 'Aides à la lecture améliorées : règle, espacement et contraste',
    },
    excerpt: {
      es: 'A diferencia de las páginas estáticas tradicionales, todas las preferencias de accesibilidad persisten en toda la plataforma.',
      en: 'Every accessibility preference persists smoothly across generators, games and reading guides.',
      fr: 'Toutes les préférences d’accessibilité restent actives sur toute la plateforme.',
    },
    readTime: '2 min',
    color: '#8A5CF6',
    relatedToolId: 'handwriting',
    sections: [
      {
        heading: { es: 'Regla de lectura sin distracciones', en: 'Distraction-free reading ruler', fr: 'Règle de lecture fluide' },
        body: {
          es: 'Pulsa el botón de Accesibilidad en la esquina inferior o desde ⌘K y activa la regla horizontal que sigue suavemente el puntero.',
          en: 'Open Accessibility from the floating trigger or ⌘K and enable the smooth cursor-tracking ruler.',
          fr: 'Ouvrez Accessibilité depuis le bouton ou ⌘K pour activer la règle horizontale.',
        },
      },
    ],
    promptTip: {
      es: 'Sugerencia: En pizarra digital, aumenta el tamaño de fuente al 115% para mejorar la visibilidad desde el fondo del aula.',
      en: 'Tip: On a classroom projector, bump text scale to 115% for back-row legibility.',
      fr: 'Astuce : montez le texte à 115 % au vidéoprojecteur.',
    },
  },
  {
    id: 'guia-robotica',
    date: { es: '1 dic 2026', en: '1 Dec 2026', fr: '1 déc. 2026' },
    category: { es: 'STEAM · Robótica', en: 'STEAM · Robotics', fr: 'STEAM · Robotique' },
    title: {
      es: 'Pensamiento computacional desenchufado: de la cuadrícula al código',
      en: 'Unplugged computational thinking: from grid paper to code',
      fr: 'Pensée informatique débranchée : du quadrillage au code',
    },
    excerpt: {
      es: 'Usa secuencias paso a paso y las Torres de Hanói para enseñar recursividad, planificación y depuración de errores.',
      en: 'Use step-by-step sequences and Towers of Hanoi to teach planning and debugging.',
      fr: 'Utilisez les Tours de Hanoï pour travailler la planification et le débogage.',
    },
    readTime: '3 min',
    color: '#14A3B8',
    relatedToolId: 'hanoi',
    sections: [
      {
        heading: { es: 'De 3 discos a patrones generales', en: 'From 3 disks to general patterns', fr: 'De 3 disques aux motifs' },
        body: {
          es: 'Pide al alumnado anotar cuántos movimientos necesita para 3, 4 y 5 discos y descubrir la relación 2ⁿ − 1.',
          en: 'Have learners record minimum moves for 3, 4 and 5 disks to discover the 2ⁿ − 1 rule.',
          fr: 'Notez les coups pour 3, 4 et 5 disques afin de découvrir la règle 2ⁿ − 1.',
        },
      },
    ],
    promptTip: {
      es: 'Sugerencia: Usa el botón Deshacer para analizar juntos qué movimiento bloqueó la solución óptima.',
      en: 'Tip: Use Undo during whole-class review to debug suboptimal moves.',
      fr: 'Astuce : utilisez Annuler pour analyser ensemble les erreurs.',
    },
  },
];

export const UI_COPY = {
  skip: { es: 'Saltar al contenido', en: 'Skip to content', fr: 'Aller au contenu' },
  nav: {
    areas: { es: 'Áreas', en: 'Subjects', fr: 'Matières' },
    tools: { es: 'Generadores', en: 'Generators', fr: 'Générateurs' },
    games: { es: 'Juegos', en: 'Games', fr: 'Jeux' },
    simulations: { es: 'Laboratorio', en: 'Lab', fr: 'Labo' },
    resources: { es: 'Recursos', en: 'Resources', fr: 'Ressources' },
  },
  favorites: { es: 'Mi Aula', en: 'My Class', fr: 'Ma Classe' },
  searchBtn: { es: 'Buscar…', en: 'Search…', fr: 'Chercher…' },
  heroTitleStart: { es: 'Herramientas,', en: 'Free tools,', fr: 'Outils,' },
  heroTitleMid1: { es: 'juegos', en: 'games', fr: 'jeux' },
  heroTitleAnd: { es: 'y', en: 'and', fr: 'et' },
  heroTitleMid2: { es: 'recursos', en: 'resources', fr: 'ressources' },
  heroTitleEnd: { es: 'para crear y enseñar', en: 'built for class', fr: 'pour la classe' },
  heroLead: {
    es: 'Genera fichas listas para imprimir en segundos, juega en la pizarra digital y usa simulaciones interactivas sin anuncios ni registros.',
    en: 'Build print-ready worksheets in seconds, play on your whiteboard and explore interactive sims with zero ads or sign-ups.',
    fr: 'Créez des fiches prêtes à imprimer, jouez au tableau et explorez des simulations sans publicité ni inscription.',
  },
  heroPlaceholder: {
    es: '¿Qué necesitas hoy? Sopa de letras, cálculo, hanói, balanza…',
    en: 'What do you need? Word search, maths, hanoi, balance…',
    fr: 'De quoi avez-vous besoin ? Mots mêlés, calcul, hanoï…',
  },
  trustLine: {
    es: '0 anuncios · 100% interactivo en la página · Impresión A4 limpia · ES / EN / FR',
    en: '0 ads · 100% interactive in-page · Clean A4 printing · ES / EN / FR',
    fr: '0 pub · 100% interactif · Impression A4 propre · ES / EN / FR',
  },
  studioHeading: {
    es: 'Estudio interactivo',
    en: 'Interactive Studio',
    fr: 'Studio interactif',
  },
  studioSub: {
    es: 'Abre cualquier generador, juego o simulación al instante sin recargar la página.',
    en: 'Launch any generator, game or simulation instantly without leaving the page.',
    fr: 'Lancez n’importe quel générateur, jeu ou simulation instantanément.',
  },
  spotlightHeading: {
    es: 'Destacados del mes',
    en: 'Classroom highlights',
    fr: 'À la une en classe',
  },
  resourcesHeading: {
    es: 'Guías e ideas para el aula',
    en: 'Guides & lesson ideas',
    fr: 'Guides et idées de cours',
  },
  auditBannerTitle: {
    es: 'Rediseñado a partir del análisis técnico con REA',
    en: 'Redesigned from live REA technical analysis',
    fr: 'Repensé grâce à l’analyse technique REA',
  },
  auditBannerDesc: {
    es: 'Mantenemos la calidez visual y la claridad de Olesur, pero eliminamos popups invasivos, bloques publicitarios y recargas PHP: todo funciona en local a 60 FPS.',
    en: 'Keeping the warm visual identity and clarity of Olesur while removing blocking popups, ad slots and slow page reloads — everything runs smoothly in-app.',
    fr: 'La chaleur visuelle d’Olesur, sans popups bloquants ni publicité : tout fonctionne instantanément à 60 FPS.',
  },
  openBtn: { es: 'Abrir ahora', en: 'Open now', fr: 'Ouvrir' },
  readBtn: { es: 'Leer guía', en: 'Read guide', fr: 'Lire' },
  saveTip: { es: 'Guardar en Mi Aula', en: 'Save to My Class', fr: 'Enregistrer' },
  savedTip: { es: 'Guardado en Mi Aula', en: 'Saved in My Class', fr: 'Enregistré' },
  filterAll: { es: 'Todos', en: 'All', fr: 'Tous' },
  filterGenerators: { es: 'Generadores PDF', en: 'PDF Generators', fr: 'Générateurs PDF' },
  filterGames: { es: 'Juegos', en: 'Games', fr: 'Jeux' },
  filterSims: { es: 'Simulaciones', en: 'Simulations', fr: 'Simulations' },
  filterFavs: { es: 'Favoritos', en: 'Favorites', fr: 'Favoris' },
  ageAll: { es: 'Todas las edades', en: 'All ages', fr: 'Tous âges' },
  noResults: {
    es: 'No encontramos herramientas con ese filtro.',
    en: 'No tools match that filter yet.',
    fr: 'Aucun outil ne correspond à ce filtre.',
  },
  resetFilters: { es: 'Limpiar filtros', en: 'Reset filters', fr: 'Réinitialiser' },
  a11yLabel: { es: 'Ayudas de lectura', en: 'Reading aids', fr: 'Aides de lecture' },
  printBtn: { es: 'Imprimir / PDF', en: 'Print / PDF', fr: 'Imprimer / PDF' },
  reaBadge: { es: 'Sin anuncios · 60 FPS', en: 'Ad-free · 60 FPS', fr: 'Sans pub · 60 FPS' },
};
