export type Language = 'es' | 'en';
export type ThemeMode = 'dark' | 'light';

export interface EditorialSection {
  id: string;
  label: string;
  shortTitle: string;
}

export type ArticleBlock =
  | { type: 'paragraph'; text: string }
  | { type: 'heading'; text: string }
  | { type: 'quote'; text: string }
  | {
      type: 'image';
      src: string;
      alt: string;
      caption?: string;
      width?: number;
      height?: number;
    }
  | { type: 'list'; items: string[] };

export interface PostItem {
  id: string;
  slug: string;
  canonicalSlug: string;
  category: string;
  readTime: string;
  date: string;
  publishedAt: string;
  displayDate: string;
  coverImage: string;
  coverAlt: string;
  coverCaption?: string;
  title: string;
  subtitle: string;
  metaDescription: string;
  content: ArticleBlock[];
}

export const BLOG_POST_SLUGS: Record<string, string> = {
  'post-01': 'por-que-dos-personas-viven-el-mismo-hecho-de-formas-opuestas',
  'post-02': 'la-atencion-como-recurso-escaso-en-la-era-del-ruido-digital',
  'post-03': 'preguntas-incomodas-para-reevaluar-tus-certezas-cotidianas',
};

export function getPostPath(postId: string): string {
  const slug = BLOG_POST_SLUGS[postId];
  return slug ? `/blog/${slug}/` : '/blog/';
}

export function getPostIdBySlug(slug: string): string | null {
  const match = Object.entries(BLOG_POST_SLUGS).find(([, s]) => s === slug);
  return match ? match[0] : null;
}

export interface LegalDocument {
  id: 'privacidad' | 'aviso-legal' | 'sitemap';
  eyebrow: string;
  title: string;
  updatedAt: string;
  sections: {
    heading: string;
    paragraphs: string[];
    list?: string[];
  }[];
}

export interface LocalizedContent {
  meta: {
    brandLabel: string;
    homeAriaLabel: string;
    skipLabel: string;
    dotNavAria: string;
    dotNavGoTo: string;
    headerNavLeftAria: string;
    headerNavRightAria: string;
    mobileNavAria: string;
    openMenu: string;
    closeMenu: string;
    langSwitchAria: string;
    themeToLight: string;
    themeToDark: string;
  };
  nav: {
    blog: string;
    pillars: string;
    book: string;
    project: string;
    community: string;
    bookFull: string;
  };
  sections: EditorialSection[];
  hero: {
    eyebrow: string;
    titleStart: string;
    titleAccent: string;
    lead: string;
    ctaPrimary: string;
    ctaSecondary: string;
    scrollAria: string;
    scrollLabel: string;
    isotipoAlt: string;
  };
  blog: {
    eyebrow: string;
    titleStart: string;
    titleAccent: string;
    lead: string;
    viewAll: string;
    readEssay: string;
    allCategories: string;
    archiveEyebrow: string;
    archiveTitleStart: string;
    archiveTitleAccent: string;
    archiveLead: string;
    archiveMetaTitle: string;
    archiveMetaDescription: string;
    breadcrumbHome: string;
    breadcrumbBlog: string;
    backToBlog: string;
    backToHome: string;
    emptyCategory: string;
  };
  pillars: {
    id: string;
    eyebrow: string;
    title: string;
    titleAccent: string;
    copy: string;
  }[];
  book: {
    eyebrow: string;
    titleStart: string;
    titleAccent: string;
    lead: string;
    copy: string;
    cta: string;
    coverAria: string;
    coverTop: string;
    coverLines: [string, string, string];
    coverBottom: string;
  };
  tiktok: {
    eyebrow: string;
    titleStart: string;
    titleAccent: string;
    copy: string;
    cta: string;
  };
  project: {
    eyebrow: string;
    titleStart: string;
    titleAccent: string;
    copy: string;
  };
  start: {
    eyebrow: string;
    titleStart: string;
    titleAccent: string;
    copyStart: string;
    copyBook: string;
    copyEnd: string;
    ctaPrimary: string;
    ctaSecondary: string;
  };
  community: {
    eyebrow: string;
    titleStart: string;
    titleAccent: string;
    copy: string;
    placeholder: string;
    emailAria: string;
    cta: string;
    errorInvalid: string;
    successPrefix: string;
    successSuffix: string;
  };
  drawer: {
    readerAria: string;
    close: string;
    interestedTitle: string;
    readBookCta: string;
    nextEssay: string;
  };
  footer: {
    logoAria: string;
    tagline: string;
    exploreTitle: string;
    exploreHome: string;
    exploreBlog: string;
    exploreConcepts: string;
    exploreBook: string;
    connectTitle: string;
    connectTiktok: string;
    connectAmazon: string;
    connectWaitlist: string;
    legalTitle: string;
    legalPrivacy: string;
    legalNotice: string;
    legalSitemap: string;
    rights: string;
    backToTop: string;
    backToTopAria: string;
  };
  posts: PostItem[];
  legalDocs: Record<'privacidad' | 'aviso-legal' | 'sitemap', LegalDocument>;
}

export const SITE_DATA = {
  brandName: 'Percepción Universal',
  domain: 'percepcionuniversal.com',
  url: 'https://percepcionuniversal.com',
  email: 'contacto@percepcionuniversal.com',
  year: 2026,
  tiktokHandle: '@percepcionuniversal',
  links: {
    tiktok: 'https://www.tiktok.com/@percepcionuniversal',
    amazonBook: 'https://www.amazon.com/dp/B000000000', // Reemplazar con el enlace real de Amazon
    amazonAuthor: 'https://www.amazon.com/stores/author/B000000000', // Reemplazar con el perfil de autor en Amazon
  },
  assets: {
    darkHorizontal: '/assets/aistudio/image_06103fe9.png',
    darkStacked: '/assets/aistudio/image_bc21009e.png',
    darkIsotipo: '/assets/aistudio/image_44904c40.png',
    lightStacked: '/assets/aistudio/image_c119dd71.png',
    lightIsotipo: '/assets/aistudio/image_1be2b500.png',
  },
} as const;

const ES_POSTS: PostItem[] = [
  {
    id: 'post-01',
    slug: 'por-que-dos-personas-viven-el-mismo-hecho-de-formas-opuestas',
    canonicalSlug: 'por-que-dos-personas-viven-el-mismo-hecho-de-formas-opuestas',
    category: 'Percepción',
    readTime: '5 min',
    date: 'Ensayo 01',
    publishedAt: '2026-12-10',
    displayDate: '10 dic 2026',
    coverImage: '/src/assets/images/essay_perception_cover_1797799691999.jpg',
    coverAlt: 'Composición minimalista en blanco y negro sobre la percepción humana',
    coverCaption: 'Un mismo estímulo proyectado en dos marcos internos distintos.',
    title: 'Por qué dos personas viven el mismo hecho de formas opuestas',
    subtitle:
      'Los hechos rara vez llegan desnudos: antes de convertirse en experiencia, atraviesan nuestra memoria, nuestro cansancio y las historias que ya creemos.',
    metaDescription:
      'Descubre por qué dos personas interpretan un mismo hecho de forma opuesta y cómo detectar el filtro invisible de tu percepción cotidiana.',
    content: [
      {
        type: 'paragraph',
        text: 'Dos personas comparten la misma conversación, la misma sala y exactamente las mismas palabras. Una sale aliviada, con la sensación de haber sido escuchada. La otra regresa a casa con un nudo en la garganta, convencida de haber recibido un reproche velado. Si el acontecimiento fue idéntico, ¿dónde ocurrió la divergencia?',
      },
      {
        type: 'paragraph',
        text: 'Solemos imaginar los sentidos como cámaras neutras que registran la realidad tal cual es. Pero la mente humana no funciona como un archivo pasivo, sino como un traductor incansable. Cada frase, gesto o silencio se interpreta en cuestión de milisegundos según un mapa privado construido durante años de experiencias, temores y expectativas.',
      },
      {
        type: 'heading',
        text: 'El filtro que no vemos',
      },
      {
        type: 'paragraph',
        text: 'La parte más compleja de la percepción es que tiende a esconder su propio mecanismo. Cuando reaccionamos con enfado, sospecha o desánimo, casi nunca pensamos: "estoy interpretando esto desde mi historia". Pensamos: "esto es así, cualquiera lo vería". Esa confusión entre el hecho y el relato es lo que nos atrapa en el piloto automático.',
      },
      {
        type: 'quote',
        text: 'No discutimos tanto por lo que sucedió, sino por la versión que cada mente consideró obvia.',
      },
      {
        type: 'paragraph',
        text: 'Cuando observamos el estado interno con el que entramos a una escena —si venimos cansados, a la defensiva o con prisa— el color emocional del entorno cambia por completo. Una misma interrupción resulta manejable en calma y devastadora al límite de nuestra paciencia.',
      },
      {
        type: 'heading',
        text: 'Una pregunta útil antes de reaccionar',
      },
      {
        type: 'paragraph',
        text: 'No se trata de negar lo que sientes ni de forzar una lectura ingenua de los hechos. Se trata de introducir una pequeña pausa entre el estímulo y la conclusión. Preguntarte con honestidad: "¿qué parte de esto ocurrió realmente y qué parte la estoy añadiendo yo?"',
      },
      {
        type: 'paragraph',
        text: 'En esa grieta de unos segundos aparece la libertad real. Empiezas a notar que no siempre tienes que obedecer al primer impulso, y que comprender tu filtro transforma tu forma de escuchar, decidir y habitar tus vínculos.',
      },
    ],
  },
  {
    id: 'post-02',
    slug: 'la-atencion-como-recurso-escaso-en-la-era-del-ruido-digital',
    canonicalSlug: 'la-atencion-como-recurso-escaso-en-la-era-del-ruido-digital',
    category: 'Consciencia',
    readTime: '4 min',
    date: 'Ensayo 02',
    publishedAt: '2026-12-15',
    displayDate: '15 dic 2026',
    coverImage: '/src/assets/images/essay_attention_cover_1797799694056.jpg',
    coverAlt: 'Luz y sombra geométrica minimalista simbolizando el foco de atención',
    coverCaption: 'Entre estímulos constantes, sostener la atención es un acto deliberado.',
    title: 'La atención como recurso escaso en la era del ruido digital',
    subtitle:
      'Aquello que ocupa tus minutos repetidos termina dando forma a tu estado interno, incluso cuando crees que solo estás mirando de pasada.',
    metaDescription:
      'Reflexión sobre la atención como recurso escaso en el entorno digital y prácticas concretas para recuperar claridad mental y foco diario.',
    content: [
      {
        type: 'paragraph',
        text: 'Decimos que no tenemos tiempo, pero pocas veces revisamos en qué se nos escapa la atención. El tiempo avanza al mismo ritmo para todos; la atención, en cambio, se fragmenta, se alquila y se entrega cada día sin que mediemos un contrato consciente.',
      },
      {
        type: 'paragraph',
        text: 'Vivimos rodeados de estímulos diseñados para interrumpir cualquier silencio. Notificaciones, opiniones polarizadas, ráfagas de imágenes que prometen urgencia. En ese entorno, sostener un pensamiento propio durante diez minutos seguidos empieza a sentirse casi como un acto de resistencia.',
      },
      {
        type: 'heading',
        text: 'Donde va la atención, se instala tu realidad',
      },
      {
        type: 'paragraph',
        text: 'Tu mente se moldea con aquello que consumes de manera sostenida. Si pasas horas expuesto a la comparación constante o al alarmismo, no te sorprendas si al cerrar la pantalla tu cuerpo permanece tenso y tu mirada hacia el futuro se vuelve estrecha. No es debilidad: es fisiología básica de la atención.',
      },
      {
        type: 'quote',
        text: 'La claridad mental rara vez llega sumando información; casi siempre aparece restando ruido.',
      },
      {
        type: 'paragraph',
        text: 'Practicar consciencia en este contexto no exige retirarse a una montaña. Empieza con gestos modestos: elegir cuándo abres el teléfono, terminar un párrafo sin saltar a otra pestaña, notar tu respiración antes de responder un mensaje que te inquieta.',
      },
      {
        type: 'heading',
        text: 'Recuperar la autoría de tu foco',
      },
      {
        type: 'paragraph',
        text: 'Cada vez que notas que tu atención se fue y la traes de vuelta sin regañarte, entrenas un músculo silencioso. Con el tiempo, descubres que el mundo no cambió tanto como tu capacidad de elegir a qué le concedes peso dentro de ti.',
      },
    ],
  },
  {
    id: 'post-03',
    slug: 'preguntas-incomodas-para-reevaluar-tus-certezas-cotidianas',
    canonicalSlug: 'preguntas-incomodas-para-reevaluar-tus-certezas-cotidianas',
    category: 'Espiritualidad',
    readTime: '6 min',
    date: 'Ensayo 03',
    publishedAt: '2026-12-20',
    displayDate: '20 dic 2026',
    coverImage: '/src/assets/images/essay_questions_cover_1797799693325.jpg',
    coverAlt: 'Arquitectura minimalista en escala de grises evocando preguntas esenciales',
    coverCaption: 'Las preguntas honestas abren espacio donde las certezas rígidas se cierran.',
    title: 'Preguntas incómodas para reevaluar tus certezas cotidianas',
    subtitle:
      'Una espiritualidad con los pies en la tierra no busca respuestas que calmen el ego, sino preguntas capaces de abrir espacio.',
    metaDescription:
      'Tres preguntas incómodas y honestas para revisar tus metas, tu diálogo interno y tus decisiones desde una espiritualidad práctica.',
    content: [
      {
        type: 'paragraph',
        text: 'Muchas veces confundimos crecer interiormente con acumular conceptos bonitos. Leemos frases inspiradoras, repetimos ideas que suenan profundas y, sin embargo, seguimos tomando las mismas decisiones por los mismos miedos de siempre.',
      },
      {
        type: 'paragraph',
        text: 'La espiritualidad práctica empieza exactamente donde terminan los discursos cómodos. No pide creer a ciegas ni adoptar un lenguaje especial; pide mirar la vida cotidiana con honestidad suficiente como para cuestionar las inercias que ya damos por sentadas.',
      },
      {
        type: 'heading',
        text: 'Tres preguntas para revisar tu brújula',
      },
      {
        type: 'paragraph',
        text: 'La primera: ¿cuántas de las metas que persigo hoy las elegí de verdad y cuántas nacieron para demostrar algo o evitar sentir insuficiencia? Esta pregunta suele incomodar porque desmonta la prisa antes de ofrecer un reemplazo.',
      },
      {
        type: 'paragraph',
        text: 'La segunda: ¿cómo me hablo cuando me equivoco en privado? La calidad de nuestra vida interior no se mide en los días luminosos, sino en el tono con el que nos tratamos cuando las cosas no salen como esperábamos.',
      },
      {
        type: 'quote',
        text: 'Una certeza heredada sin revisión termina pareciéndose más a una jaula que a una convicción.',
      },
      {
        type: 'paragraph',
        text: 'La tercera: ¿qué conversación o decisión vengo posponiendo porque sé que asumirla me obligaría a cambiar de lugar? A menudo buscamos señales afuera cuando la claridad lleva meses esperando nuestra valentía.',
      },
      {
        type: 'heading',
        text: 'Habitar la duda sin dramatismo',
      },
      {
        type: 'paragraph',
        text: 'No todas las preguntas deben resolverse esta semana. Algunas funcionan mejor cuando las llevas contigo en silencio durante días, observando cómo se transforman tus actos pequeños. Allí, en lo concreto, es donde la filosofía y la espiritualidad se vuelven reales.',
      },
    ],
  },
];

const EN_POSTS: PostItem[] = [
  {
    id: 'post-01',
    slug: 'why-two-people-experience-the-same-event-differently',
    canonicalSlug: 'por-que-dos-personas-viven-el-mismo-hecho-de-formas-opuestas',
    category: 'Perception',
    readTime: '5 min',
    date: 'Essay 01',
    publishedAt: '2026-12-10',
    displayDate: 'Dec 10, 2026',
    coverImage: '/src/assets/images/essay_perception_cover_1797799691999.jpg',
    coverAlt: 'Minimalist monochrome composition illustrating human perception',
    coverCaption: 'A single stimulus projected through two distinct inner frames.',
    title: 'Why two people live the exact same event in opposite ways',
    subtitle:
      'Facts rarely arrive naked: before becoming experience, they pass through our memory, our fatigue, and the stories we already believe.',
    metaDescription:
      'Explore why two people interpret the same event differently and how to recognize the invisible filter shaping everyday perception.',
    content: [
      {
        type: 'paragraph',
        text: 'Two people share the same conversation, the same room, and the exact same words. One walks away relieved, feeling genuinely heard. The other drives home with a knot in their throat, convinced they just received a veiled criticism. If the event was identical, where did the split happen?',
      },
      {
        type: 'paragraph',
        text: 'We like to picture our senses as neutral cameras recording reality as it is. Yet the human mind does not act as a passive archive—it acts as a tireless translator. Every sentence, gesture, or silence is interpreted in milliseconds through a private map built over years of experience, fear, and expectation.',
      },
      {
        type: 'heading',
        text: 'The filter we do not see',
      },
      {
        type: 'paragraph',
        text: 'The hardest part of perception is that it hides its own mechanism. When we react with anger, suspicion, or discouragement, we rarely think: "I am interpreting this through my history." We think: "This is simply how it is—anyone would see it." That confusion between fact and story keeps us locked on autopilot.',
      },
      {
        type: 'quote',
        text: 'We rarely argue over what happened, only over the version each mind considered obvious.',
      },
      {
        type: 'paragraph',
        text: 'When we notice the internal state we bring into a scene—whether we arrive exhausted, defensive, or rushed—the emotional color of the room shifts completely. The same interruption feels effortless in calm and overwhelming at the edge of our patience.',
      },
      {
        type: 'heading',
        text: 'A useful question before reacting',
      },
      {
        type: 'paragraph',
        text: 'The goal is not to deny what you feel or force a naive reading of events. The goal is to introduce a small pause between stimulus and conclusion. Ask honestly: "What part of this actually happened, and what part am I adding?"',
      },
      {
        type: 'paragraph',
        text: 'Inside that brief gap of a few seconds lies real freedom. You begin to realize you do not have to obey the first impulse, and understanding your filter transforms how you listen, decide, and inhabit your relationships.',
      },
    ],
  },
  {
    id: 'post-02',
    slug: 'attention-as-a-scarce-resource-in-the-age-of-digital-noise',
    canonicalSlug: 'la-atencion-como-recurso-escaso-en-la-era-del-ruido-digital',
    category: 'Consciousness',
    readTime: '4 min',
    date: 'Essay 02',
    publishedAt: '2026-12-15',
    displayDate: 'Dec 15, 2026',
    coverImage: '/src/assets/images/essay_attention_cover_1797799694056.jpg',
    coverAlt: 'Minimalist geometric light and shadow representing focused attention',
    coverCaption: 'Amid constant stimuli, sustaining focus is a deliberate act.',
    title: 'Attention as a scarce resource in the age of digital noise',
    subtitle:
      'Whatever fills your repeated minutes quietly shapes your inner state, even when you think you are only glancing in passing.',
    metaDescription:
      'An essay on attention as a scarce resource in the digital era and grounded practices to reclaim mental clarity and daily focus.',
    content: [
      {
        type: 'paragraph',
        text: 'We say we have no time, yet we rarely examine where our attention leaks away. Time advances at the same pace for everyone; attention, by contrast, is fragmented, rented, and surrendered every single day without a conscious signature.',
      },
      {
        type: 'paragraph',
        text: 'We live surrounded by stimuli engineered to interrupt silence. Notifications, polarized takes, bursts of imagery promising urgency. In that climate, holding a single original thought for ten consecutive minutes starts to feel like an act of quiet defiance.',
      },
      {
        type: 'heading',
        text: 'Where attention goes, your reality settles',
      },
      {
        type: 'paragraph',
        text: 'Your mind takes the shape of what you consistently consume. If you spend hours exposed to constant comparison or alarmism, do not be surprised when you close the screen with tense shoulders and a narrowed view of the future. It is not weakness—it is basic physiology of attention.',
      },
      {
        type: 'quote',
        text: 'Mental clarity rarely arrives by adding information; it almost always appears by subtracting noise.',
      },
      {
        type: 'paragraph',
        text: 'Practicing consciousness here does not require retreating to a mountain. It begins with modest gestures: choosing when to unlock your phone, finishing a paragraph without opening another tab, noticing your breath before answering a message that unsettled you.',
      },
      {
        type: 'heading',
        text: 'Reclaiming authorship of your focus',
      },
      {
        type: 'paragraph',
        text: 'Every time you catch your attention drifting and guide it back without scolding yourself, you train a quiet muscle. Over time, you discover the world changed far less than your capacity to choose what carries weight inside you.',
      },
    ],
  },
  {
    id: 'post-03',
    slug: 'uncomfortable-questions-to-reexamine-daily-certainties',
    canonicalSlug: 'preguntas-incomodas-para-reevaluar-tus-certezas-cotidianas',
    category: 'Spirituality',
    readTime: '6 min',
    date: 'Essay 03',
    publishedAt: '2026-12-20',
    displayDate: 'Dec 20, 2026',
    coverImage: '/src/assets/images/essay_questions_cover_1797799693325.jpg',
    coverAlt: 'Minimalist monochrome architecture evoking essential questions',
    coverCaption: 'Honest questions open space where rigid certainties close in.',
    title: 'Uncomfortable questions to re-examine your everyday certainties',
    subtitle:
      'Grounded spirituality does not hunt for answers that soothe the ego, but for questions capable of creating space.',
    metaDescription:
      'Three uncomfortable questions to examine your goals, inner dialogue, and postponed choices through practical spirituality.',
    content: [
      {
        type: 'paragraph',
        text: 'We often confuse inner growth with collecting elegant concepts. We read inspiring lines, repeat ideas that sound profound, and yet keep making the very same choices driven by the very same fears.',
      },
      {
        type: 'paragraph',
        text: 'Practical spirituality begins precisely where comforting speeches end. It does not ask for blind belief or special vocabulary; it asks us to look at daily life honestly enough to question the momentum we take for granted.',
      },
      {
        type: 'heading',
        text: 'Three questions to recalibrate your compass',
      },
      {
        type: 'paragraph',
        text: 'First: how many of the goals I pursue today did I genuinely choose, and how many were born to prove something or avoid feeling insufficient? This question feels uncomfortable because it dismantles urgency before offering a replacement.',
      },
      {
        type: 'paragraph',
        text: 'Second: how do I speak to myself when I make a mistake in private? The quality of our inner life is not measured on luminous days, but in the tone we use when things fall short of expectations.',
      },
      {
        type: 'quote',
        text: 'An inherited certainty left unexamined ends up resembling a cage more than a conviction.',
      },
      {
        type: 'paragraph',
        text: 'Third: what conversation or decision have I been postponing because I know facing it would force me to move? Often we search for external signs when clarity has been waiting months for our courage.',
      },
      {
        type: 'heading',
        text: 'Living inside doubt without drama',
      },
      {
        type: 'paragraph',
        text: 'Not every question needs an answer this week. Some work best when carried quietly for days, watching how they gently alter your smallest actions. There, in the concrete, is where philosophy and spirituality become real.',
      },
    ],
  },
];

export const CONTENT: Record<Language, LocalizedContent> = {
  es: {
    meta: {
      brandLabel: 'Percepción Universal',
      homeAriaLabel: 'Percepción Universal Inicio',
      skipLabel: 'Saltar al contenido',
      dotNavAria: 'Navegación de pantallas',
      dotNavGoTo: 'Ir a',
      headerNavLeftAria: 'Navegación principal',
      headerNavRightAria: 'Controles y comunidad',
      mobileNavAria: 'Navegación móvil',
      openMenu: 'Abrir menú',
      closeMenu: 'Cerrar menú',
      langSwitchAria: 'Cambiar idioma',
      themeToLight: 'Cambiar a tema claro',
      themeToDark: 'Cambiar a tema oscuro',
    },
    nav: {
      blog: 'Blog',
      pillars: 'Pilares',
      book: 'Libro',
      project: 'Proyecto',
      community: 'Comunidad',
      bookFull: 'La clave de la vibración',
    },
    sections: [
      { id: 'inicio', label: 'Inicio', shortTitle: 'Inicio' },
      { id: 'blog', label: 'Blog / Ensayos', shortTitle: 'Blog' },
      { id: 'pilar-percepcion', label: '01 · Percepción', shortTitle: 'Percepción' },
      { id: 'juego-percepcion', label: 'Juego · Percepción', shortTitle: 'Juego' },
      { id: 'pilar-consciencia', label: '02 · Consciencia', shortTitle: 'Consciencia' },
      {
        id: 'pilar-espiritualidad',
        label: '03 · Espiritualidad práctica',
        shortTitle: 'Espiritualidad',
      },
      { id: 'libro', label: 'La clave de la vibración', shortTitle: 'Libro' },
      { id: 'tiktok', label: 'TikTok', shortTitle: 'TikTok' },
      { id: 'proyecto', label: 'El proyecto', shortTitle: 'Proyecto' },
      { id: 'empieza', label: 'Empieza hoy', shortTitle: 'Empieza' },
      { id: 'comunidad', label: 'Comunidad', shortTitle: 'Comunidad' },
      { id: 'footer', label: 'Pie editorial', shortTitle: 'Cierre' },
    ],
    hero: {
      eyebrow: 'Bitácora editorial',
      titleStart: 'No vemos la realidad tal como es; la vemos tal como la ',
      titleAccent: 'interpretamos.',
      lead: 'Un archivo vivo de ensayos, notas y preguntas sobre percepción, consciencia y espiritualidad práctica. Cada texto nace para leerse con calma y cuestionar el piloto automático.',
      ctaPrimary: 'Explorar artículos',
      ctaSecondary: 'La clave de la vibración',
      scrollAria: 'Desplazar hacia abajo',
      scrollLabel: 'Scroll',
      isotipoAlt: 'Isotipo oficial de Percepción Universal',
    },
    blog: {
      eyebrow: 'Archivo / Bitácora',
      titleStart: 'Últimas ',
      titleAccent: 'publicaciones',
      lead: 'Reflexiones diseñadas para profundizar en los temas que abrimos en video y responder a las búsquedas reales sobre cómo funciona la mente.',
      viewAll: 'Ver todos los ensayos →',
      readEssay: 'Leer ensayo',
      allCategories: 'Todos',
      archiveEyebrow: 'Bitácora editorial',
      archiveTitleStart: 'Ensayos y ',
      archiveTitleAccent: 'publicaciones.',
      archiveLead: 'Un archivo ordenado de textos con texto e imagen sobre percepción, consciencia y espiritualidad práctica. Cada ensayo vive en su propia página para leerse con calma.',
      archiveMetaTitle: 'Blog y ensayos — Percepción Universal',
      archiveMetaDescription:
        'Archivo de ensayos sobre percepción, consciencia y espiritualidad práctica. Lee cada publicación completa en percepcionuniversal.com/blog/.',
      breadcrumbHome: 'Inicio',
      breadcrumbBlog: 'Blog',
      backToBlog: 'Ver todos los ensayos',
      backToHome: 'Volver al inicio',
      emptyCategory: 'Aún no hay ensayos en esta categoría.',
    },
    pillars: [
      {
        id: 'pilar-percepcion',
        eyebrow: '01 / PILAR FUNDAMENTAL',
        title: 'Percepción',
        titleAccent: '.',
        copy: 'No es solo lo que entra por los sentidos, sino el filtro invisible con el que traducimos el mundo. Entender cómo percibimos es el primer paso para dejar de reaccionar por inercia y empezar a elegir con criterio.',
      },
      {
        id: 'pilar-consciencia',
        eyebrow: '02 / PILAR FUNDAMENTAL',
        title: 'Consciencia',
        titleAccent: '.',
        copy: 'La capacidad de darnos cuenta de lo que estamos pensando, sintiendo y haciendo mientras ocurre. Salir del ruido mental para habitar el presente con mayor claridad y honestidad.',
      },
      {
        id: 'pilar-espiritualidad',
        eyebrow: '03 / PILAR FUNDAMENTAL',
        title: 'Espiritualidad ',
        titleAccent: 'práctica.',
        copy: 'Bajar los conceptos profundos a la vida diaria: cómo te hablas, cómo tomas decisiones, cómo sostienes tus vínculos y qué sentido le das a lo que te pasa, sin dogmas ni fórmulas mágicas.',
      },
    ],
    book: {
      eyebrow: 'Obra destacada',
      titleStart: 'La clave de la ',
      titleAccent: 'vibración',
      lead: 'Un punto de partida para comprender la relación entre tu estado interno, la forma en que percibes tu entorno y la experiencia que construyes.',
      copy: 'En esta publicación exploramos la vibración lejos del cliché: no como una promesa vacía, sino como una herramienta práctica para afinar tu atención, ordenar tu mundo interior y transformar tu relación con la realidad.',
      cta: 'Ver en Amazon →',
      coverAria: 'Portada 3D de La clave de la vibración',
      coverTop: 'Percepción Universal · Libro 01',
      coverLines: ['La clave', 'de la', 'vibración'],
      coverBottom: 'Edición Amazon',
    },
    tiktok: {
      eyebrow: 'En video',
      titleStart: 'Ideas breves para el ',
      titleAccent: 'día a día.',
      copy: 'Antes de convertirse en ensayo, muchas preguntas nacen frente a la cámara. En TikTok comparto cápsulas directas sobre percepción, atención y espiritualidad aplicada para interrumpir el scroll con algo que sí valga la pena pensar.',
      cta: `Seguir a ${SITE_DATA.tiktokHandle} en TikTok →`,
    },
    project: {
      eyebrow: 'El proyecto',
      titleStart: 'Sobre Percepción ',
      titleAccent: 'Universal.',
      copy: 'Percepción Universal nace como un espacio editorial independiente para investigar cómo construimos nuestra realidad. En una época saturada de respuestas rápidas, preferimos hacer mejores preguntas: unir el análisis lúcido, la observación cotidiana y la espiritualidad con los pies en la tierra en un solo lugar.',
    },
    start: {
      eyebrow: 'Empieza hoy',
      titleStart: 'Empieza por una ',
      titleAccent: 'pregunta distinta.',
      copyStart: 'Recorre el archivo de artículos para profundizar a tu ritmo, o llévate ',
      copyBook: 'La clave de la vibración',
      copyEnd: ' y da el primer paso hacia una forma más consciente de mirar tu vida.',
      ctaPrimary: 'Ir al blog',
      ctaSecondary: 'Adquirir el libro',
    },
    community: {
      eyebrow: 'Próximamente',
      titleStart: 'Un espacio para ',
      titleAccent: 'pensar juntos.',
      copy: 'Estamos construyendo una comunidad para quienes no se conforman con consumir contenido en solitario. Muy pronto abriremos un lugar donde compartir lecturas, debatir ensayos sin el ruido de las redes y explorar estas ideas en conjunto.',
      placeholder: 'tu@correo.com',
      emailAria: 'Correo electrónico',
      cta: 'Unirme a la lista',
      errorInvalid: 'Por favor, introduce un correo electrónico válido.',
      successPrefix: '¡Gracias!',
      successSuffix: 'ya está en la lista de espera de la comunidad.',
    },
    drawer: {
      readerAria: 'Lector editorial',
      close: 'Cerrar ✕',
      interestedTitle: '¿Te interesó esta idea?',
      readBookCta: 'Leer "La clave de la vibración" →',
      nextEssay: 'Siguiente ensayo',
    },
    footer: {
      logoAria: 'Volver al inicio de Percepción Universal',
      tagline:
        'Ensayos, libros y perspectivas sobre percepción, consciencia y espiritualidad práctica.',
      exploreTitle: 'Explorar',
      exploreHome: 'Inicio',
      exploreBlog: 'Blog / Ensayos',
      exploreConcepts: 'Conceptos base',
      exploreBook: 'La clave de la vibración',
      connectTitle: 'Conectar',
      connectTiktok: 'TikTok',
      connectAmazon: 'Amazon Author',
      connectWaitlist: 'Lista de espera',
      legalTitle: 'Legal / Técnico',
      legalPrivacy: 'Política de Privacidad',
      legalNotice: 'Aviso Legal',
      legalSitemap: 'Sitemap',
      rights: 'Todos los derechos reservados.',
      backToTop: 'Volver arriba',
      backToTopAria: 'Volver al inicio de la página',
    },
    posts: ES_POSTS,
    legalDocs: {
      privacidad: {
        id: 'privacidad',
        eyebrow: 'Documento legal',
        title: 'Política de privacidad',
        updatedAt: 'Última actualización: 2026',
        sections: [
          {
            heading: '1. Responsable del tratamiento',
            paragraphs: [
              'En cumplimiento del Reglamento (UE) 2016/679 (RGPD) y la Ley Orgánica 3/2018 de Protección de Datos Personales y garantía de los derechos digitales (LOPDGDD), se informa que los datos personales recogidos a través del sitio web percepcionuniversal.com serán tratados bajo la responsabilidad de:',
            ],
            list: [
              'Titular / Razón social: [NOMBRE COMPLETO O RAZÓN SOCIAL DEL PROPIETARIO]',
              'NIF / CIF / Identificación fiscal: [NÚMERO DE IDENTIFICACIÓN FISCAL]',
              'Domicilio: [DIRECCIÓN POSTAL COMPLETA, CIUDAD, PAÍS]',
              'Correo electrónico de contacto: contacto@percepcionuniversal.com',
            ],
          },
          {
            heading: '2. Finalidad del tratamiento de datos',
            paragraphs: [
              'Los datos personales facilitados voluntariamente por la persona usuaria (como la dirección de correo electrónico en el formulario de lista de espera de la comunidad o en comunicaciones directas) se utilizarán exclusivamente para:',
            ],
            list: [
              'Gestionar la inscripción y el envío de avisos informativos relacionados con la futura comunidad y novedades editoriales de Percepción Universal.',
              'Atender consultas, solicitudes o mensajes remitidos a través del correo electrónico de contacto.',
              'Cumplir con las obligaciones legales aplicables al titular del sitio web.',
            ],
          },
          {
            heading: '3. Legitimación',
            paragraphs: [
              'La base jurídica para el tratamiento de sus datos es el consentimiento expreso prestado por la persona usuaria al introducir su correo electrónico y aceptar voluntariamente la inscripción en la lista de espera o al enviar una comunicación a nuestro correo de contacto (art. 6.1.a del RGPD). El consentimiento puede retirarse en cualquier momento sin que ello afecte a la licitud del tratamiento previo.',
            ],
          },
          {
            heading: '4. Conservación de los datos',
            paragraphs: [
              'Los datos personales proporcionados para la lista de espera se conservarán mientras exista interés mutuo en recibir información sobre el lanzamiento de la comunidad y hasta que la persona interesada solicite su baja o supresión. Los mensajes enviados por correo electrónico se conservarán durante el tiempo estrictamente necesario para atender la solicitud y cumplir posibles responsabilidades legales.',
            ],
          },
          {
            heading: '5. Destinatarios y transferencias internacionales',
            paragraphs: [
              'Percepción Universal no vende, alquila ni cede datos personales a terceros con fines comerciales. Únicamente podrán acceder a los datos proveedores tecnológicos imprescindibles para la prestación del servicio (por ejemplo, alojamiento web o servicio de envío de correos electrónicos [INDICAR PROVEEDOR DE EMAIL MARKETING, SI APLICA]), con los que se habrán suscrito los correspondientes acuerdos de encargo de tratamiento y garantías adecuadas.',
            ],
          },
          {
            heading: '6. Derechos de las personas interesadas (ARCO / RGPD)',
            paragraphs: [
              'Cualquier persona tiene derecho a obtener confirmación sobre si en Percepción Universal estamos tratando datos personales que le conciernen, así como a ejercer los siguientes derechos:',
            ],
            list: [
              'Acceso a sus datos personales.',
              'Rectificación de los datos inexactos o incompletos.',
              'Supresión (derecho al olvido) cuando los datos ya no sean necesarios.',
              'Limitación del tratamiento en determinadas circunstancias.',
              'Oposición al tratamiento de sus datos.',
              'Portabilidad de sus datos en un formato estructurado y de uso común.',
            ],
          },
          {
            heading: '7. Cómo ejercer sus derechos',
            paragraphs: [
              'Para ejercer cualquiera de estos derechos, puede enviar una solicitud por escrito a contacto@percepcionuniversal.com indicando el derecho que desea ejercer y acreditando su identidad. Si considera que el tratamiento de sus datos vulnera la normativa vigente, también tiene derecho a presentar una reclamación ante la autoridad de control competente en su país (en España, la Agencia Española de Protección de Datos — www.aepd.es).',
            ],
          },
          {
            heading: '8. Seguridad y cookies',
            paragraphs: [
              'Se aplican medidas técnicas y organizativas razonables para proteger los datos frente a accesos no autorizados, pérdida o alteración. En su versión actual, este sitio web no utiliza cookies publicitarias ni de seguimiento invasivo. En caso de incorporarse herramientas analíticas o de terceros en el futuro, se habilitará el aviso y panel de consentimiento correspondiente.',
              'En esta demostración editorial, el envío del formulario de lista de espera se almacena de forma local en su navegador y no se transmite a servidores externos hasta conectar el proveedor de correo definitivo [INDICAR PROVEEDOR Y POLÍTICA DE ALMACENAMIENTO].',
            ],
          },
          {
            heading: '9. Modificaciones de esta política',
            paragraphs: [
              'Percepción Universal se reserva el derecho a modificar la presente Política de privacidad para adaptarla a novedades legislativas, jurisprudenciales o cambios en el proyecto editorial. La versión vigente estará siempre disponible en esta misma sección.',
            ],
          },
        ],
      },
      'aviso-legal': {
        id: 'aviso-legal',
        eyebrow: 'Documento legal',
        title: 'Aviso legal',
        updatedAt: 'Última actualización: 2026',
        sections: [
          {
            heading: '1. Datos identificativos',
            paragraphs: [
              'En cumplimiento de la Ley 34/2002, de 11 de julio, de Servicios de la Sociedad de la Información y de Comercio Electrónico (LSSI-CE) y normativa concordante, se informa de los datos del titular del sitio web percepcionuniversal.com:',
            ],
            list: [
              'Titular: [NOMBRE COMPLETO O RAZÓN SOCIAL DEL PROPIETARIO]',
              'NIF / CIF: [NÚMERO DE IDENTIFICACIÓN FISCAL]',
              'Domicilio: [DIRECCIÓN POSTAL COMPLETA, CIUDAD, PAÍS]',
              'Correo electrónico: contacto@percepcionuniversal.com',
              'Dominio principal: https://percepcionuniversal.com',
            ],
          },
          {
            heading: '2. Objeto y ámbito de aplicación',
            paragraphs: [
              'El presente Aviso legal regula el acceso, la navegación y el uso del sitio web editorial percepcionuniversal.com, así como las responsabilidades derivadas de la utilización de sus contenidos (ensayos, artículos, textos divulgativos, enlaces a publicaciones y recursos gráficos).',
              'El acceso a este sitio web atribuye la condición de persona usuaria e implica la aceptación de las condiciones recogidas en este documento.',
            ],
          },
          {
            heading: '3. Propiedad intelectual e industrial',
            paragraphs: [
              'Todos los textos, ensayos, estructura editorial, identidad visual, isotipo, diseño, código fuente y demás contenidos publicados en percepcionuniversal.com son titularidad de [NOMBRE COMPLETO O RAZÓN SOCIAL DEL PROPIETARIO] o de sus legítimos titulares, y están protegidos por la normativa nacional e internacional sobre propiedad intelectual e industrial.',
              'Queda prohibida la reproducción, distribución, comunicación pública, transformación o cualquier otra forma de explotación total o parcial de estos contenidos sin autorización previa y por escrito del titular, salvo los usos permitidos por ley (como citas breves con mención expresa a la fuente y enlace al sitio original).',
            ],
          },
          {
            heading: '4. Condiciones de uso y naturaleza de los contenidos',
            paragraphs: [
              'La persona usuaria se compromete a hacer un uso adecuado y lícito del sitio web y a no emplearlo para actividades ilícitas o contrarias a la buena fe. Los ensayos y reflexiones sobre percepción, consciencia y espiritualidad práctica publicados en Percepción Universal tienen un carácter estrictamente editorial, divulgativo y reflexivo.',
              'En ningún caso estos contenidos constituyen ni sustituyen asesoramiento médico, psicológico, psiquiátrico, legal o financiero profesional.',
            ],
          },
          {
            heading: '5. Exclusión de garantías y responsabilidad',
            paragraphs: [
              'Percepción Universal procura mantener la información actualizada y el sitio disponible de forma continua, aunque no garantiza la ausencia absoluta de errores técnicos, interrupciones puntuales o inexactitudes. El titular no se hace responsable de los daños derivados del uso inadecuado del sitio ni de eventuales incidencias ajenas a su control técnico.',
            ],
          },
          {
            heading: '6. Enlaces externos',
            paragraphs: [
              'Este sitio web incluye enlaces a plataformas de terceros como TikTok y Amazon (para la adquisición de la obra "La clave de la vibración"). Dichos sitios externos operan bajo sus propias condiciones de uso y políticas de privacidad, sobre las cuales Percepción Universal no ejerce control ni asume responsabilidad alguna.',
            ],
          },
          {
            heading: '7. Legislación aplicable y jurisdicción',
            paragraphs: [
              'La relación entre el titular del sitio web y la persona usuaria se regirá por la normativa vigente en [PAÍS / JURISDICCIÓN APLICABLE, EJ. ESPAÑA]. Para la resolución de cualquier controversia que pudiera surgir, las partes se someterán a los juzgados y tribunales competentes de [CIUDAD / PARTIDO JUDICIAL], salvo que la normativa de protección de consumidores disponga otro fuero.',
            ],
          },
        ],
      },
      sitemap: {
        id: 'sitemap',
        eyebrow: 'Índice del sitio',
        title: 'Sitemap editorial',
        updatedAt: 'percepcionuniversal.com',
        sections: [
          {
            heading: 'Secciones principales',
            paragraphs: ['Estructura completa de navegación de Percepción Universal:'],
            list: [
              'Inicio — Hero monumental y pieza orbital (#inicio)',
              'Blog / Últimas publicaciones — Archivo de ensayos (#blog)',
              '01 · Percepción — Pilar fundamental (#pilar-percepcion)',
              '02 · Consciencia — Pilar fundamental (#pilar-consciencia)',
              '03 · Espiritualidad práctica — Pilar fundamental (#pilar-espiritualidad)',
              'La clave de la vibración — Publicación destacada (#libro)',
              'TikTok — Cápsulas en video (#tiktok)',
              'Sobre Percepción Universal — El proyecto (#proyecto)',
              'Empieza hoy — Siguiente paso (#empieza)',
              'Comunidad — Lista de espera (#comunidad)',
            ],
          },
          {
            heading: 'Ensayos publicados',
            paragraphs: ['Lecturas con URL propia en /blog/ y optimizadas para lectura e indexación:'],
            list: ES_POSTS.map(
              (post) => `${post.category} · ${post.displayDate} — ${post.title} (/blog/${post.canonicalSlug}/)`
            ),
          },
          {
            heading: 'Documentación legal',
            paragraphs: [
              'Política de privacidad (/politica-de-privacidad/) y Aviso legal (/aviso-legal/) accesibles desde el pie de página de percepcionuniversal.com.',
            ],
          },
        ],
      },
    },
  },
  en: {
    meta: {
      brandLabel: 'Percepción Universal',
      homeAriaLabel: 'Percepción Universal Home',
      skipLabel: 'Skip to content',
      dotNavAria: 'Section navigation',
      dotNavGoTo: 'Go to',
      headerNavLeftAria: 'Primary navigation',
      headerNavRightAria: 'Controls and community',
      mobileNavAria: 'Mobile navigation',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
      langSwitchAria: 'Switch language',
      themeToLight: 'Switch to light theme',
      themeToDark: 'Switch to dark theme',
    },
    nav: {
      blog: 'Blog',
      pillars: 'Pillars',
      book: 'Book',
      project: 'Project',
      community: 'Community',
      bookFull: 'The Key to Vibration',
    },
    sections: [
      { id: 'inicio', label: 'Home', shortTitle: 'Home' },
      { id: 'blog', label: 'Blog / Essays', shortTitle: 'Blog' },
      { id: 'pilar-percepcion', label: '01 · Perception', shortTitle: 'Perception' },
      { id: 'juego-percepcion', label: 'Perception Game', shortTitle: 'Game' },
      { id: 'pilar-consciencia', label: '02 · Consciousness', shortTitle: 'Consciousness' },
      {
        id: 'pilar-espiritualidad',
        label: '03 · Practical Spirituality',
        shortTitle: 'Spirituality',
      },
      { id: 'libro', label: 'La clave de la vibración', shortTitle: 'Book' },
      { id: 'tiktok', label: 'TikTok', shortTitle: 'TikTok' },
      { id: 'proyecto', label: 'The Project', shortTitle: 'Project' },
      { id: 'empieza', label: 'Start Today', shortTitle: 'Start' },
      { id: 'comunidad', label: 'Community', shortTitle: 'Community' },
      { id: 'footer', label: 'Footer', shortTitle: 'End' },
    ],
    hero: {
      eyebrow: 'Editorial Journal',
      titleStart: 'We do not see reality as it is; we see it as we ',
      titleAccent: 'interpret it.',
      lead: 'A living archive of essays, field notes, and questions on perception, consciousness, and practical spirituality. Each piece is written to be read slowly and to question autopilot.',
      ctaPrimary: 'Explore essays',
      ctaSecondary: 'La clave de la vibración',
      scrollAria: 'Scroll down',
      scrollLabel: 'Scroll',
      isotipoAlt: 'Official Percepción Universal emblem',
    },
    blog: {
      eyebrow: 'Archive / Journal',
      titleStart: 'Latest ',
      titleAccent: 'publications',
      lead: 'Reflections crafted to go deeper into the themes we open on video and answer real questions about how the mind shapes experience.',
      viewAll: 'View all essays →',
      readEssay: 'Read essay',
      allCategories: 'All',
      archiveEyebrow: 'Editorial Journal',
      archiveTitleStart: 'Essays and ',
      archiveTitleAccent: 'publications.',
      archiveLead: 'A curated archive of essays combining text and photography on perception, consciousness, and practical spirituality. Each piece lives on its own page.',
      archiveMetaTitle: 'Blog & Essays — Percepción Universal',
      archiveMetaDescription:
        'An archive of essays on perception, consciousness, and practical spirituality. Read every complete piece at percepcionuniversal.com/blog/.',
      breadcrumbHome: 'Home',
      breadcrumbBlog: 'Blog',
      backToBlog: 'View all essays',
      backToHome: 'Back to home',
      emptyCategory: 'There are no essays in this category yet.',
    },
    pillars: [
      {
        id: 'pilar-percepcion',
        eyebrow: '01 / CORE PILLAR',
        title: 'Perception',
        titleAccent: '.',
        copy: 'Not merely what enters through the senses, but the invisible filter through which we translate the world. Understanding how we perceive is the first step to stop reacting out of inertia and start choosing with clarity.',
      },
      {
        id: 'pilar-consciencia',
        eyebrow: '02 / CORE PILLAR',
        title: 'Consciousness',
        titleAccent: '.',
        copy: 'The capacity to notice what we are thinking, feeling, and doing as it unfolds. Stepping out of mental noise to inhabit the present moment with greater honesty and composure.',
      },
      {
        id: 'pilar-espiritualidad',
        eyebrow: '03 / CORE PILLAR',
        title: 'Practical ',
        titleAccent: 'spirituality.',
        copy: 'Bringing profound concepts down into daily life: how you speak to yourself, how you make choices, how you hold relationships, and what meaning you give to events—free of dogma or magic formulas.',
      },
    ],
    book: {
      eyebrow: 'Featured Publication',
      titleStart: 'La clave de la ',
      titleAccent: 'vibración',
      lead: 'A starting point for understanding the link between your internal state, the way you perceive your surroundings, and the experience you build.',
      copy: 'In this book we explore vibration far from cliché: not as an empty promise, but as a practical tool to sharpen your attention, bring order to your inner world, and transform your relationship with reality.',
      cta: 'View on Amazon →',
      coverAria: '3D hardcover of La clave de la vibración',
      coverTop: 'Percepción Universal · Book 01',
      coverLines: ['La clave', 'de la', 'vibración'],
      coverBottom: 'Amazon Edition',
    },
    tiktok: {
      eyebrow: 'On Video',
      titleStart: 'Brief ideas for ',
      titleAccent: 'everyday life.',
      copy: 'Before becoming an essay, many questions are born in front of the camera. On TikTok I share direct capsules on perception, attention, and applied spirituality to interrupt the scroll with something worth thinking about.',
      cta: `Follow ${SITE_DATA.tiktokHandle} on TikTok →`,
    },
    project: {
      eyebrow: 'The Project',
      titleStart: 'About Percepción ',
      titleAccent: 'Universal.',
      copy: 'Percepción Universal began as an independent editorial space dedicated to investigating how we construct reality. In an era crowded with fast answers, we prefer better questions—uniting lucid analysis, daily observation, and grounded spirituality in one quiet place.',
    },
    start: {
      eyebrow: 'Start Today',
      titleStart: 'Begin with a ',
      titleAccent: 'different question.',
      copyStart: 'Browse the essay archive to reflect at your own pace, or pick up ',
      copyBook: 'La clave de la vibración',
      copyEnd: ' and take the first step toward a more conscious way of seeing your life.',
      ctaPrimary: 'Go to blog',
      ctaSecondary: 'Get the book',
    },
    community: {
      eyebrow: 'Coming Soon',
      titleStart: 'A space to ',
      titleAccent: 'think together.',
      copy: 'We are building a community for those who are not satisfied with consuming ideas alone. Soon we will open a calm place to share readings, discuss essays beyond social media noise, and explore these questions collectively.',
      placeholder: 'you@email.com',
      emailAria: 'Email address',
      cta: 'Join the waitlist',
      errorInvalid: 'Please enter a valid email address.',
      successPrefix: 'Thank you!',
      successSuffix: 'is now on the community waitlist.',
    },
    drawer: {
      readerAria: 'Editorial reader',
      close: 'Close ✕',
      interestedTitle: 'Did this idea resonate?',
      readBookCta: 'Read "La clave de la vibración" →',
      nextEssay: 'Next essay',
    },
    footer: {
      logoAria: 'Back to top of Percepción Universal',
      tagline:
        'Essays, books, and perspectives on perception, consciousness, and practical spirituality.',
      exploreTitle: 'Explore',
      exploreHome: 'Home',
      exploreBlog: 'Blog / Essays',
      exploreConcepts: 'Core concepts',
      exploreBook: 'La clave de la vibración',
      connectTitle: 'Connect',
      connectTiktok: 'TikTok',
      connectAmazon: 'Amazon Author',
      connectWaitlist: 'Waitlist',
      legalTitle: 'Legal / Technical',
      legalPrivacy: 'Privacy Policy',
      legalNotice: 'Legal Notice',
      legalSitemap: 'Sitemap',
      rights: 'All rights reserved.',
      backToTop: 'Back to top',
      backToTopAria: 'Scroll back to top',
    },
    posts: EN_POSTS,
    legalDocs: {
      privacidad: {
        id: 'privacidad',
        eyebrow: 'Legal Document',
        title: 'Privacy Policy',
        updatedAt: 'Last updated: 2026',
        sections: [
          {
            heading: '1. Data Controller',
            paragraphs: [
              'In compliance with Regulation (EU) 2016/679 (GDPR) and applicable data protection regulations, personal data collected through percepcionuniversal.com is processed under the responsibility of:',
            ],
            list: [
              'Owner / Legal entity: [FULL NAME OR COMPANY NAME OF THE OWNER]',
              'Tax ID: [TAX IDENTIFICATION NUMBER]',
              'Address: [FULL POSTAL ADDRESS, CITY, COUNTRY]',
              'Contact email: contacto@percepcionuniversal.com',
            ],
          },
          {
            heading: '2. Purpose of Data Processing',
            paragraphs: [
              'Personal data voluntarily provided by the user (such as an email address submitted to the community waitlist form or direct correspondence) will be used exclusively to:',
            ],
            list: [
              'Manage registration and send informational updates related to the upcoming Percepción Universal community and editorial releases.',
              'Respond to inquiries, requests, or messages sent to the contact email address.',
              'Comply with applicable legal obligations.',
            ],
          },
          {
            heading: '3. Legal Basis',
            paragraphs: [
              'The legal basis for processing your data is explicit consent granted when submitting your email address to join the waitlist or initiating contact (Art. 6.1.a GDPR). Consent may be withdrawn at any time without affecting the lawfulness of prior processing.',
            ],
          },
          {
            heading: '4. Data Retention',
            paragraphs: [
              'Waitlist data will be retained for as long as mutual interest exists regarding the community launch and until the user requests removal or deletion. Direct emails are kept only for the period needed to resolve the inquiry and fulfill potential legal duties.',
            ],
          },
          {
            heading: '5. Recipients & Transfers',
            paragraphs: [
              'Percepción Universal does not sell, rent, or transfer personal data to third parties for commercial purposes. Only essential technical service providers (such as web hosting or email delivery [SPECIFY EMAIL MARKETING PROVIDER, IF APPLICABLE]) may access data under appropriate processing agreements.',
            ],
          },
          {
            heading: '6. User Rights (GDPR)',
            paragraphs: [
              'You have the right to confirm whether we process your personal data and to exercise the following rights:',
            ],
            list: [
              'Access to your personal data.',
              'Rectification of inaccurate or incomplete data.',
              'Erasure (right to be forgotten) when data is no longer needed.',
              'Restriction of processing under certain circumstances.',
              'Objection to processing.',
              'Data portability in a structured, commonly used format.',
            ],
          },
          {
            heading: '7. Exercising Your Rights',
            paragraphs: [
              'To exercise any of these rights, write to contacto@percepcionuniversal.com specifying the right you wish to exercise along with proof of identity. You also have the right to lodge a complaint with your national supervisory authority (in Spain, the Agencia Española de Protección de Datos — www.aepd.es).',
            ],
          },
          {
            heading: '8. Security & Cookies',
            paragraphs: [
              'Reasonable technical and organizational measures are applied to protect data against unauthorized access, loss, or alteration. In its current edition, this website does not use advertising or invasive tracking cookies.',
              'In this editorial showcase, waitlist form submissions are stored locally in your browser and are not transmitted to external servers until the final email provider is connected [SPECIFY PROVIDER & STORAGE POLICY].',
            ],
          },
          {
            heading: '9. Changes to This Policy',
            paragraphs: [
              'Percepción Universal reserves the right to update this Privacy Policy to reflect legislative changes or updates to the editorial project. The current version will always remain available in this section.',
            ],
          },
        ],
      },
      'aviso-legal': {
        id: 'aviso-legal',
        eyebrow: 'Legal Document',
        title: 'Legal Notice',
        updatedAt: 'Last updated: 2026',
        sections: [
          {
            heading: '1. Owner Identification',
            paragraphs: [
              'In compliance with Law 34/2002 on Information Society Services and Electronic Commerce (LSSI-CE) and applicable regulations, the owner details for percepcionuniversal.com are:',
            ],
            list: [
              'Owner: [FULL NAME OR COMPANY NAME OF THE OWNER]',
              'Tax ID: [TAX IDENTIFICATION NUMBER]',
              'Address: [FULL POSTAL ADDRESS, CITY, COUNTRY]',
              'Email: contacto@percepcionuniversal.com',
              'Primary domain: https://percepcionuniversal.com',
            ],
          },
          {
            heading: '2. Scope & Acceptance',
            paragraphs: [
              'This Legal Notice governs access, browsing, and use of the editorial website percepcionuniversal.com and the responsibilities arising from the use of its essays, articles, links, and graphic assets.',
              'Accessing this site confers user status and implies acceptance of the terms stated in this notice.',
            ],
          },
          {
            heading: '3. Intellectual Property',
            paragraphs: [
              'All texts, essays, editorial architecture, visual identity, emblem, design, source code, and other materials published on percepcionuniversal.com belong to [FULL NAME OR COMPANY NAME OF THE OWNER] or their rightful holders and are protected under national and international intellectual property laws.',
              'Reproduction, distribution, public communication, transformation, or commercial exploitation in whole or in part is prohibited without prior written authorization, except for legally permitted uses such as brief quotations with clear attribution and a link to the source.',
            ],
          },
          {
            heading: '4. Conditions of Use & Editorial Nature',
            paragraphs: [
              'Users agree to make lawful and appropriate use of the website. Essays and reflections on perception, consciousness, and practical spirituality are strictly editorial, educational, and reflective in nature.',
              'Under no circumstances do these contents constitute or replace professional medical, psychological, psychiatric, legal, or financial advice.',
            ],
          },
          {
            heading: '5. Limitation of Liability',
            paragraphs: [
              'Percepción Universal strives to keep content accurate and accessible, though uninterrupted availability or absence of technical errors cannot be guaranteed. The owner is not liable for damages arising from misuse or technical incidents beyond reasonable control.',
            ],
          },
          {
            heading: '6. External Links',
            paragraphs: [
              'This site links to third-party platforms such as TikTok and Amazon (for acquiring "La clave de la vibración"). Those external sites operate under their own terms and privacy policies, over which Percepción Universal exercises no control.',
            ],
          },
          {
            heading: '7. Governing Law & Jurisdiction',
            paragraphs: [
              'The relationship between the owner and the user shall be governed by the laws of [COUNTRY / JURISDICTION, E.G. SPAIN]. Any dispute shall be submitted to the competent courts of [CITY / JUDICIAL DISTRICT], unless consumer protection laws establish another venue.',
            ],
          },
        ],
      },
      sitemap: {
        id: 'sitemap',
        eyebrow: 'Site Index',
        title: 'Editorial Sitemap',
        updatedAt: 'percepcionuniversal.com',
        sections: [
          {
            heading: 'Main Sections',
            paragraphs: ['Complete navigation architecture of Percepción Universal:'],
            list: [
              'Home — Monumental hero and orbital emblem (#inicio)',
              'Blog / Latest publications — Essay archive (#blog)',
              '01 · Perception — Core pillar (#pilar-percepcion)',
              '02 · Consciousness — Core pillar (#pilar-consciencia)',
              '03 · Practical spirituality — Core pillar (#pilar-espiritualidad)',
              'La clave de la vibración — Featured book (#libro)',
              'TikTok — Short-form video notes (#tiktok)',
              'About Percepción Universal — The project (#proyecto)',
              'Start today — Next step (#empieza)',
              'Community — Waitlist (#comunidad)',
            ],
          },
          {
            heading: 'Published Essays',
            paragraphs: ['Each essay lives on its own dedicated URL under /blog/:'],
            list: EN_POSTS.map(
              (post) => `${post.category} · ${post.displayDate} — ${post.title} (/blog/${post.canonicalSlug}/)`
            ),
          },
          {
            heading: 'Legal Documentation',
            paragraphs: [
              'Privacy Policy (/politica-de-privacidad/) and Legal Notice (/aviso-legal/) are accessible from the footer of percepcionuniversal.com.',
            ],
          },
        ],
      },
    },
  },
};
