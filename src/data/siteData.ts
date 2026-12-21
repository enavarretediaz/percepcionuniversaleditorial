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
  'post-03': 'experimentamos-la-realidad-o-la-interpretamos',
  'post-04': 'el-silencio-como-herramienta-para-escuchar-lo-que-ya-piensas',
  'post-05': 'memoria-selectiva-como-editamos-el-pasado-sin-darnos-cuenta',
  'post-06': 'habitar-el-presente-cuando-la-mente-siempre-se-adelanta',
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

export type PillarSlug = 'percepcion' | 'consciencia' | 'responsabilidad';

export interface SplitText {
  start: string;
  accent: string;
}

export interface DimensionPageContent {
  slug: PillarSlug;
  metaTitle: string;
  metaDescription: string;
  breadcrumbLabel: string;
  eyebrow: string;
  titleStart: string;
  titleAccent: string;
  subtitle: string;
  blocks: {
    headingStart: string;
    headingAccent: string;
    body: string;
  }[];
  exploreHeadingStart: string;
  exploreHeadingAccent: string;
  exploreCopy: string;
  topicsLabel: string;
  topics: string;
  exploreCta: string;
  nextHeading: string;
  nextCopy: string;
  nextCta: string;
  nextRoute: 'consciencia' | 'responsabilidad' | 'home';
  nextAnchor?: string;
}

export interface LocalizedContent {
  meta: {
    homeMetaTitle: string;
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
    home: string;
    explore: string;
    blog: string;
    aboutErick: string;
    aboutProject: string;
    community: string;
    perception: string;
    consciousness: string;
    responsibility: string;
    works: string;
    experiments: string;
    bookFull: string;
    purposeLabel: string;
    pathLabel: string;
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
  purpose: {
    eyebrow: string;
    titleStart: string;
    titleAccent: string;
    paragraphs: string[];
    cta: string;
  };
  awakeningPath: {
    titleStart: string;
    titleAccent: string;
    paragraphs: string[];
  };
  pillars: {
    id: string;
    routeSlug: PillarSlug;
    num: string;
    eyebrow: string;
    titleStart: string;
    titleAccent: string;
    copy: string;
    topicsLabel: string;
    topics: string[];
    cta: string;
  }[];
  pillar3Experiment: {
    eyebrow: string;
    titleStart: string;
    titleAccent: string;
    copy: string;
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
    archiveAllFilter: string;
    archiveFilters: string[];
    archiveLatestTitleStart: string;
    archiveLatestTitleAccent: string;
    archiveLatestCopy: string;
    archiveLatestCta: string;
    archiveClosingTitleStart: string;
    archiveClosingTitleAccent: string;
    archiveClosingCopy: string;
    archiveClosingCta: string;
    archiveMetaTitle: string;
    archiveMetaDescription: string;
    breadcrumbHome: string;
    breadcrumbBlog: string;
    backToBlog: string;
    backToHome: string;
    emptyCategory: string;
    featuredLabel: string;
    previewLabel: string;
    archiveCountLabel: string;
  };
  book: {
    eyebrow: string;
    titleStart: string;
    titleAccent: string;
    subtitle: string;
    lead: string;
    copy: string;
    highlights: [string, string, string];
    cta: string;
    ctaSecondary: string;
    coverAria: string;
    coverAlt: string;
  };
  author: {
    eyebrow: string;
    titleStart: string;
    titleAccent: string;
    role: string;
    p1Paragraphs: string[];
    p2: string;
    ctaAbout: string;
    ctaAuthor: string;
    ctaTiktok: string;
    isotipoAlt: string;
  };
  start: {
    eyebrow: string;
    titleStart: string;
    titleAccent: string;
    copy: string;
    channels: {
      id: 'tiktok' | 'instagram' | 'youtube';
      eyebrow: string;
      title: string;
      copy: string;
      cta: string;
      href: string;
    }[];
  };
  community: {
    eyebrow: string;
    titleStart: string;
    titleAccent: string;
    copy: string;
    placeholder: string;
    emailAria: string;
    cta: string;
    secondaryCta: string;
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
    connectTitle: string;
    connectTiktok: string;
    connectAmazon: string;
    connectWaitlist: string;
    legalTitle: string;
    legalPrivacy: string;
    legalNotice: string;
    legalSitemap: string;
    bottomLinePrefix: string;
    designedByLabel: string;
    backToTop: string;
    backToTopAria: string;
  };
  pages: {
    projectPage: {
      metaTitle: string;
      metaDescription: string;
      breadcrumbLabel: string;
      eyebrow: string;
      titleStart: string;
      titleAccent: string;
      subtitle: string;
      whatIsTitleStart: string;
      whatIsTitleAccent: string;
      whatIsParagraphs: string[];
      pathTitleStart: string;
      pathTitleAccent: string;
      pathParagraphs: string[];
      foundationsTitleStart: string;
      foundationsTitleAccent: string;
      foundations: {
        num: string;
        routeSlug: PillarSlug;
        title: string;
        body: string;
      }[];
      sharedTitleStart: string;
      sharedTitleAccent: string;
      sharedParagraphs: string[];
      ctaPrimary: string;
      ctaSecondary: string;
    };
    aboutErick: {
      metaTitle: string;
      metaDescription: string;
      breadcrumbLabel: string;
      eyebrow: string;
      titleStart: string;
      titleAccent: string;
      subtitle: string;
      intro: string;
      portraitAlt: string;
      sections: {
        headingStart: string;
        headingAccent: string;
        paragraphs: string[];
      }[];
      closingHeadingStart: string;
      closingHeadingAccent: string;
      closingCopy: string;
      ctaPrimary: string;
      ctaSecondary: string;
      signatureName: string;
      signatureRole: string;
    };
    dimensions: Record<PillarSlug, DimensionPageContent>;
    worksIndex: {
      metaTitle: string;
      metaDescription: string;
      breadcrumbLabel: string;
      eyebrow: string;
      titleStart: string;
      titleAccent: string;
      subtitle: string;
      publishedHeadingStart: string;
      publishedHeadingAccent: string;
      publishedLead: string;
      bookTitle: string;
      bookSubtitle: string;
      ctaDiscover: string;
      ctaBuyAmazon: string;
      closingNote: string;
      additionalBooks: {
        id: 'ego' | 'permanece';
        eyebrow: string;
        titleStart: string;
        titleAccent: string;
        subtitle?: string;
        coverImage: string;
        coverAlt: string;
        coverAria: string;
        amazonUrl: string;
        lead: string;
        introParagraphs: string[];
        bulletsTitle?: string;
        bullets?: string[];
        bridgeParagraphs?: string[];
        idealTitle?: string;
        idealItems?: string[];
        closingParagraphs: string[];
      }[];
    };
    bookLanding: {
      metaTitle: string;
      metaDescription: string;
      breadcrumbWorks: string;
      eyebrow: string;
      titleStart: string;
      titleAccent: string;
      titlePlain: string;
      subtitle: string;
      intro: string;
      ctaBuy: string;
      beyondTitleStart: string;
      beyondTitleAccent: string;
      beyondParagraphs: string[];
      insideTitleStart: string;
      insideTitleAccent: string;
      insideItems: {
        num: string;
        title: string;
        desc: string;
      }[];
      closingTitleStart: string;
      closingTitleAccent: string;
      closingCopy: string;
      closingCta: string;
    };
    communityPage: {
      metaTitle: string;
      metaDescription: string;
      eyebrow: string;
      titleStart: string;
      titleAccent: string;
      copy: string;
      surveyEyebrow: string;
      surveyTitleStart: string;
      surveyTitleAccent: string;
      stepLabel: string;
      ofLabel: string;
      prev: string;
      next: string;
      submit: string;
      submitting: string;
      step1: {
        title: string;
        hint: string;
        options: string[];
        errorEmpty: string;
      };
      step2: {
        title: string;
        hint: string;
        options: string[];
        errorEmpty: string;
      };
      step3: {
        title: string;
        hint: string;
        placeholder: string;
        optionalTag: string;
      };
      step4: {
        title: string;
        hint: string;
        nameLabel: string;
        namePlaceholder: string;
        emailLabel: string;
        emailPlaceholder: string;
        consentPrefix: string;
        consentLink: string;
        consentSuffix: string;
        errorName: string;
        errorEmail: string;
        errorConsent: string;
      };
      success: {
        eyebrow: string;
        titleStart: string;
        titleAccent: string;
        message: string;
        backHome: string;
        goBlog: string;
      };
      errorSubmit: string;
    };
    experimentsPage: {
      metaTitle: string;
      metaDescription: string;
      breadcrumbLabel: string;
      eyebrow: string;
      titleStart: string;
      titleAccent: string;
      copy: string;
      cards: {
        num: string;
        title: string;
        desc: string;
      }[];
      ctaStart: string;
      activeBadge: string;
    };
  };
  posts: PostItem[];
  legalDocs: Record<'privacidad' | 'aviso-legal' | 'sitemap', LegalDocument>;
}

// Clave de Web3Forms (reemplazar o definir VITE_WEB3FORMS_KEY en entorno)
export const WEB3FORMS_ACCESS_KEY: string =
  import.meta.env?.VITE_WEB3FORMS_KEY || 'TU_ACCESS_KEY_DE_WEB3FORMS';

export const SITE_DATA = {
  brandName: 'Percepción Universal',
  domain: 'percepcionuniversal.com',
  url: 'https://percepcionuniversal.com',
  email: 'contacto@percepcionuniversal.com',
  year: 2026,
  tiktokHandle: '@percepcionuniversal',
  links: {
    tiktok: 'https://www.tiktok.com/@percepcionuniversal',
    instagram: 'https://www.instagram.com/percepcionuniversal',
    youtube: 'https://www.youtube.com/@percepcionuniversal',
    amazonBook:
      'https://www.amazon.com.au/CLAVE-VIBRACI%C3%93N-CONCIENCIA-CREACI%C3%93N-CONSCIENTE-ebook/dp/B0FXNC6ZQC?ref_=ast_author_mpb',
    amazonBookEgo:
      'https://www.amazon.com.br/dp/B0F3685PWR?lv=shuf&channelId=425&plpRedirect=mhFallback',
    amazonBookPermanece:
      'https://www.amazon.com.br/Todo-lo-que-permance-Spanish-ebook/dp/B0F9R55FLZ?ref_=ast_author_dp&th=1&psc=1',
    amazonAuthor:
      'https://www.amazon.com.au/stores/Erick-Navarrete/author/B0F9SJG9Y8?ref=ap_rdr&shoppingPortalEnabled=true',
    erickWebsite: 'https://www.ericknavarrete.com',
  },
  assets: {
    darkHorizontal: '/assets/brand/logo-dark-horizontal.png',
    darkStacked: '/assets/brand/logo-dark-stacked.png',
    darkIsotipo: '/assets/brand/isotipo-dark.png',
    lightStacked: '/assets/brand/logo-light-stacked.png',
    lightIsotipo: '/assets/brand/isotipo-light.png',
    bookCover: 'https://m.media-amazon.com/images/I/61QvVXCq8IL._SL1500_.jpg',
    bookCoverEgo: '/assets/aistudio/image_39a9d109.png',
    bookCoverPermanece: '/assets/aistudio/image_8ca8588b.png',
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
    slug: 'experimentamos-la-realidad-o-la-interpretamos',
    canonicalSlug: 'experimentamos-la-realidad-o-la-interpretamos',
    category: 'Espiritualidad',
    readTime: '6 min',
    date: 'Ensayo 03',
    publishedAt: '2026-12-20',
    displayDate: '20 dic 2026',
    coverImage: '/src/assets/images/essay_questions_cover_1797799693325.jpg',
    coverAlt: 'Arquitectura minimalista en escala de grises evocando preguntas esenciales',
    coverCaption: 'Las preguntas honestas abren espacio donde las certezas rígidas se cierran.',
    title: '¿Experimentamos la realidad o la interpretamos?',
    subtitle: 'Lorem ipsum',
    metaDescription:
      '¿Experimentamos la realidad o la interpretamos? Tres preguntas incómodas y honestas para revisar tus metas, tu diálogo interno y tus decisiones desde una espiritualidad práctica.',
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
  {
    id: 'post-04',
    slug: 'el-silencio-como-herramienta-para-escuchar-lo-que-ya-piensas',
    canonicalSlug: 'el-silencio-como-herramienta-para-escuchar-lo-que-ya-piensas',
    category: 'Consciencia',
    readTime: '5 min',
    date: 'Ensayo 04',
    publishedAt: '2026-12-18',
    displayDate: '18 dic 2026',
    coverImage: '/src/assets/images/essay_silence_cover_1797801561061.jpg',
    coverAlt: 'Superficie de agua oscura en calma con una sola onda concéntrica bajo la luna',
    coverCaption: 'En el agua quieta se aprecia cualquier movimiento mínimo.',
    title: 'El silencio como herramienta para escuchar lo que ya piensas',
    subtitle:
      'Quitar el ruido externo no siempre trae paz de inmediato: primero revela la conversación que ya ocurría en segundo plano.',
    metaDescription:
      'Por qué evitamos el silencio y cómo usarlo como una herramienta práctica para observar pensamientos repetitivos con mayor claridad.',
    content: [
      {
        type: 'paragraph',
        text: 'Basta apagar la música, soltar el teléfono y esperar tres minutos en una habitación callada para notar una inquietud sutil. No es aburrimiento: es el sonido de una mente que lleva horas sin espacio para terminar una idea propia.',
      },
      {
        type: 'paragraph',
        text: 'Rellenamos los huecos pequeños con audio, noticias o conversaciones rápidas porque el silencio nos devuelve frente a nosotros mismos sin intermediarios. Sin embargo, evitar esa escucha no apaga el ruido interno; solo lo vuelve menos visible.',
      },
      {
        type: 'heading',
        text: 'Lo primero que aparece en la calma',
      },
      {
        type: 'paragraph',
        text: 'Mucha gente abandona el silencio porque espera serenidad instantánea y encuentra pendientes, juicios o cansancio acumulado. Esa primera ola no significa que estés haciendo algo mal: es exactamente el motivo por el que necesitabas detenerte.',
      },
      {
        type: 'quote',
        text: 'El silencio no inventa tus pensamientos; simplemente baja el volumen de todo lo que los tapaba.',
      },
      {
        type: 'heading',
        text: 'Tres gestos breves para practicarlo hoy',
      },
      {
        type: 'list',
        items: [
          'Caminar los primeros diez minutos del trayecto sin auriculares.',
          'Dejar un minuto de pausa real antes de encender la pantalla al despertar.',
          'Escuchar a alguien sin preparar mentalmente tu respuesta mientras habla.',
        ],
      },
      {
        type: 'paragraph',
        text: 'Con la práctica, el silencio deja de sentirse vacío y se convierte en un filtro fino: te permite distinguir qué pensamientos merecen dirección y cuáles solo repetían una costumbre vieja.',
      },
    ],
  },
  {
    id: 'post-05',
    slug: 'memoria-selectiva-como-editamos-el-pasado-sin-darnos-cuenta',
    canonicalSlug: 'memoria-selectiva-como-editamos-el-pasado-sin-darnos-cuenta',
    category: 'Percepción',
    readTime: '6 min',
    date: 'Ensayo 05',
    publishedAt: '2026-12-12',
    displayDate: '12 dic 2026',
    coverImage: '/src/assets/images/essay_memory_cover_1797801559616.jpg',
    coverAlt: 'Paneles de vidrio traslúcidos entre niebla suave generando reflejos superpuestos',
    coverCaption: 'Cada recuerdo es una capa translúcida reinterpretada desde el presente.',
    title: 'Memoria selectiva: cómo editamos el pasado sin darnos cuenta',
    subtitle:
      'No recordamos las escenas como archivos intactos; cada vez que evocamos una etapa la volvemos a escribir desde lo que sentimos hoy.',
    metaDescription:
      'Explora cómo funciona la memoria selectiva y por qué revisar las historias que cuentas sobre tu pasado libera tu percepción actual.',
    content: [
      {
        type: 'paragraph',
        text: 'Cada persona guarda una versión editada de su propia historia. Cuando atravesamos un periodo difícil, los recuerdos parecen alinearse para confirmar que todo siempre fue igual de incierto; en un día sereno, esas mismas escenas se ven más matizadas.',
      },
      {
        type: 'paragraph',
        text: 'Solemos creer que la memoria actúa como un disco duro fiel. Pero recordar es reconstruir: al sacar un recuerdo a la superficie, lo mezclamos con el estado de ánimo actual, las palabras que escuchamos ayer y la identidad que defendemos ahora.',
      },
      {
        type: 'heading',
        text: 'Cuando el relato se vuelve identidad',
      },
      {
        type: 'paragraph',
        text: 'El problema no es recordar mal, sino repetir un resumen rígido sobre nosotros mismos: "siempre me pasa lo mismo", "nunca supe elegir bien", "yo no soy capaz de cambiar". Con el tiempo, la mente descarta los ejemplos que contradicen esa etiqueta.',
      },
      {
        type: 'quote',
        text: 'Revisar un recuerdo con honestidad no cambia lo que ocurrió, pero sí cambia el peso que le concedes hoy.',
      },
      {
        type: 'paragraph',
        text: 'Cuando abres tu historia a una segunda mirada, aparecen detalles olvidados: ayudas inesperadas, aprendizajes que pasaron desapercibidos y momentos en los que supiste sostenerte mucho mejor de lo que tu relato actual admite.',
      },
    ],
  },
  {
    id: 'post-06',
    slug: 'habitar-el-presente-cuando-la-mente-siempre-se-adelanta',
    canonicalSlug: 'habitar-el-presente-cuando-la-mente-siempre-se-adelanta',
    category: 'Espiritualidad',
    readTime: '5 min',
    date: 'Ensayo 06',
    publishedAt: '2026-12-08',
    displayDate: '8 dic 2026',
    coverImage: '/src/assets/images/essay_presence_cover_1797801560670.jpg',
    coverAlt: 'Un haz de luz natural descendiendo en una estancia minimalista de piedra en penumbra',
    coverCaption: 'La presencia no exige perfección; solo atención concreta al instante real.',
    title: 'Habitar el presente cuando la mente siempre se adelanta',
    subtitle:
      'La mayor parte del agotamiento diario no nace de lo que ocurre ahora, sino de ensayar diez escenarios futuros antes de que exista el primero.',
    metaDescription:
      'Cómo volver al presente con sencillez cuando la mente anticipa escenarios sin descanso, desde una espiritualidad práctica y realista.',
    content: [
      {
        type: 'paragraph',
        text: 'Planificar es útil; vivir permanentemente tres semanas por delante es agotador. Muchas veces el cuerpo está sentado en una silla tranquila mientras la mente ya discute una conversación hipotética o resuelve un problema que quizá nunca llegue.',
      },
      {
        type: 'paragraph',
        text: 'Ese adelantamiento constante se disfraza de prudencia. Nos hace sentir que estamos preparando el terreno, cuando en realidad solo estamos perdiendo energía frente a una película imaginaria que cambia cada cinco minutos.',
      },
      {
        type: 'heading',
        text: 'Volver al cuerpo como ancla',
      },
      {
        type: 'paragraph',
        text: 'Una espiritualidad aterrizada no combate los pensamientos futuros a la fuerza. Usa puntos de retorno simples y verificables: la temperatura de la taza entre tus manos, el peso de los pies sobre el suelo, el ritmo natural de tu próxima exhalación.',
      },
      {
        type: 'quote',
        text: 'El futuro pide dirección; solo el presente admite acción real.',
      },
      {
        type: 'paragraph',
        text: 'Cuando distingues entre preparar el siguiente paso y sufrir por anticipado, recuperas algo valioso: la serenidad de resolver lo que sí existe hoy y dejar descansar lo que todavía no ha nacido.',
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
    slug: 'do-we-experience-reality-or-interpret-it',
    canonicalSlug: 'experimentamos-la-realidad-o-la-interpretamos',
    category: 'Spirituality',
    readTime: '6 min',
    date: 'Essay 03',
    publishedAt: '2026-12-20',
    displayDate: 'Dec 20, 2026',
    coverImage: '/src/assets/images/essay_questions_cover_1797799693325.jpg',
    coverAlt: 'Minimalist monochrome architecture evoking essential questions',
    coverCaption: 'Honest questions open space where rigid certainties close in.',
    title: 'Do we experience reality or interpret it?',
    subtitle: 'Lorem ipsum',
    metaDescription:
      'Do we experience reality or interpret it? Three uncomfortable questions to examine your goals, inner dialogue, and postponed choices through practical spirituality.',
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
  {
    id: 'post-04',
    slug: 'silence-as-a-tool-to-hear-what-you-already-think',
    canonicalSlug: 'el-silencio-como-herramienta-para-escuchar-lo-que-ya-piensas',
    category: 'Consciousness',
    readTime: '5 min',
    date: 'Essay 04',
    publishedAt: '2026-12-18',
    displayDate: 'Dec 18, 2026',
    coverImage: '/src/assets/images/essay_silence_cover_1797801561061.jpg',
    coverAlt: 'Still dark water surface with a single concentric ripple under soft moonlight',
    coverCaption: 'On quiet water, even the smallest movement becomes visible.',
    title: 'Silence as a tool to hear what you already think',
    subtitle:
      'Removing external noise rarely brings instant peace: first it reveals the conversation that was already running in the background.',
    metaDescription:
      'Why we avoid silence and how to use quiet pauses as a practical tool to observe recurring thoughts with greater clarity.',
    content: [
      {
        type: 'paragraph',
        text: 'Turn off the music, set down your phone, and wait three minutes in a quiet room—almost immediately a subtle restlessness rises. It is not boredom; it is the sound of a mind that has gone hours without room to finish a single thought of its own.',
      },
      {
        type: 'paragraph',
        text: 'We fill every small gap with audio, feeds, or quick chatter because silence returns us to ourselves without buffers. Yet avoiding that listening does not turn off the inner noise; it only hides it from view.',
      },
      {
        type: 'heading',
        text: 'What arrives first inside stillness',
      },
      {
        type: 'paragraph',
        text: 'Many people abandon silence because they expect instant serenity and meet unfinished tasks, judgments, or stored fatigue instead. That first wave does not mean you are failing—it is precisely why you needed to pause.',
      },
      {
        type: 'quote',
        text: 'Silence does not invent your thoughts; it simply lowers the volume of everything covering them.',
      },
      {
        type: 'heading',
        text: 'Three small gestures to practice today',
      },
      {
        type: 'list',
        items: [
          'Walk the first ten minutes of your route without headphones.',
          'Take one full minute of stillness before unlocking your phone in the morning.',
          'Listen to someone without rehearsing your reply while they speak.',
        ],
      },
      {
        type: 'paragraph',
        text: 'With practice, silence stops feeling empty and turns into a fine lens: it helps you tell which thoughts deserve direction and which ones are merely repeating an old habit.',
      },
    ],
  },
  {
    id: 'post-05',
    slug: 'selective-memory-how-we-edit-the-past-without-noticing',
    canonicalSlug: 'memoria-selectiva-como-editamos-el-pasado-sin-darnos-cuenta',
    category: 'Perception',
    readTime: '6 min',
    date: 'Essay 05',
    publishedAt: '2026-12-12',
    displayDate: 'Dec 12, 2026',
    coverImage: '/src/assets/images/essay_memory_cover_1797801559616.jpg',
    coverAlt: 'Translucent vertical glass panels in soft mist with overlapping monochrome reflections',
    coverCaption: 'Every memory is a translucent layer re-interpreted from the present.',
    title: 'Selective memory: how we edit the past without noticing',
    subtitle:
      'We do not retrieve scenes like untouched files; each time we recall a chapter, we rewrite it through what we feel today.',
    metaDescription:
      'Explore how selective memory operates and why re-examining the stories you tell about the past frees your present perception.',
    content: [
      {
        type: 'paragraph',
        text: 'Every person carries an edited cut of their own history. During hard weeks, memories line up to prove everything was always just as uncertain; on calmer days, those exact same scenes feel far more nuanced.',
      },
      {
        type: 'paragraph',
        text: 'We like to treat memory as a faithful archive. Yet remembering is reconstructing: when you pull an event back up, you blend it with your current mood, yesterday’s conversations, and the identity you defend right now.',
      },
      {
        type: 'heading',
        text: 'When a summary becomes identity',
      },
      {
        type: 'paragraph',
        text: 'The issue is not recalling imperfectly, but repeating rigid verdicts about yourself: "this always happens to me," "I never choose well," "I cannot change." Over time, the mind discards evidence that contradicts that label.',
      },
      {
        type: 'quote',
        text: 'Re-examining a memory honestly does not alter what happened, yet it shifts how much weight you give it today.',
      },
      {
        type: 'paragraph',
        text: 'When you invite a second look at your story, overlooked details surface: unexpected kindness, quiet lessons, and moments where you held steady far better than your current narrative admits.',
      },
    ],
  },
  {
    id: 'post-06',
    slug: 'inhabiting-the-present-when-the-mind-keeps-running-ahead',
    canonicalSlug: 'habitar-el-presente-cuando-la-mente-siempre-se-adelanta',
    category: 'Spirituality',
    readTime: '5 min',
    date: 'Essay 06',
    publishedAt: '2026-12-08',
    displayDate: 'Dec 8, 2026',
    coverImage: '/src/assets/images/essay_presence_cover_1797801560670.jpg',
    coverAlt: 'A narrow shaft of natural sunlight descending into a tranquil empty stone room',
    coverCaption: 'Presence does not ask for perfection; only concrete attention to the real moment.',
    title: 'Inhabiting the present when the mind keeps running ahead',
    subtitle:
      'Most daily exhaustion comes not from what is happening now, but from rehearsing ten future scenarios before the first one arrives.',
    metaDescription:
      'Practical ways to return to the present when your mind anticipates endlessly, grounded in realistic everyday spirituality.',
    content: [
      {
        type: 'paragraph',
        text: 'Planning is useful; living permanently three weeks ahead is exhausting. Often the body sits in a quiet chair while the mind is already arguing a hypothetical conversation or solving a crisis that may never materialize.',
      },
      {
        type: 'paragraph',
        text: 'Constant anticipation disguises itself as prudence. It convinces us we are preparing the ground, when in reality we are draining energy on an imaginary film that rewrites itself every five minutes.',
      },
      {
        type: 'heading',
        text: 'Returning to the body as an anchor',
      },
      {
        type: 'paragraph',
        text: 'Grounded spirituality does not fight future thoughts by force. It relies on simple, verifiable return points: the warmth of a cup in your hands, the weight of your feet on the floor, the natural pace of your next exhale.',
      },
      {
        type: 'quote',
        text: 'The future asks for direction; only the present allows real action.',
      },
      {
        type: 'paragraph',
        text: 'Once you separate preparing the next step from suffering in advance, you reclaim something rare: the calm to meet what actually exists today and let the rest wait until it arrives.',
      },
    ],
  },
];

export const CONTENT: Record<Language, LocalizedContent> = {
  es: {
    meta: {
      homeMetaTitle: 'Percepción Universal — Percepción, consciencia y responsabilidad',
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
      home: 'Inicio',
      explore: 'Explorar',
      blog: 'Blog',
      aboutErick: 'Sobre Erick',
      aboutProject: 'El Proyecto',
      community: 'Comunidad',
      perception: 'Percepción',
      consciousness: 'Consciencia',
      responsibility: 'Responsabilidad',
      works: 'Obras',
      experiments: 'Experimentos',
      bookFull: 'La clave de la vibración',
      purposeLabel: 'El Propósito',
      pathLabel: 'El camino del despertar',
    },
    sections: [
      { id: 'inicio', label: 'Inicio', shortTitle: 'Inicio' },
      { id: 'proposito', label: 'Propósito', shortTitle: 'Propósito' },
      { id: 'camino', label: 'Pilares', shortTitle: 'Pilares' },
      { id: 'pilar-percepcion', label: '01 · Percepción', shortTitle: 'Percepción' },
      { id: 'pilar-consciencia', label: '02 · Consciencia', shortTitle: 'Consciencia' },
      { id: 'pilar-responsabilidad', label: '03 · Responsabilidad', shortTitle: 'Responsabilidad' },
      { id: 'experimento-pilar3', label: 'Experimento', shortTitle: 'Experimento' },
      { id: 'blog', label: 'Blog', shortTitle: 'Blog' },
      { id: 'libro', label: 'La clave de la vibración', shortTitle: 'Libro' },
      { id: 'autor', label: 'Sobre el proyecto', shortTitle: 'Autor' },
      { id: 'empieza', label: 'Empieza hoy', shortTitle: 'Empieza hoy' },
      { id: 'comunidad', label: 'Comunidad', shortTitle: 'Comunidad' },
      { id: 'footer', label: 'Pie editorial', shortTitle: 'Cierre' },
    ],
    hero: {
      eyebrow: 'Percepción Universal',
      titleStart: 'La realidad que vemos es solo un reflejo de nuestro ',
      titleAccent: 'estado de consciencia.',
      lead: 'Una exploración de la consciencia, la percepción y las ideas que nos ayudan a comprender nuestra existencia.',
      ctaPrimary: 'Explorar contenido',
      ctaSecondary: 'Conoce el proyecto',
      scrollAria: 'Desplazar hacia abajo',
      scrollLabel: 'Scroll',
      isotipoAlt: 'Isotipo oficial de Percepción Universal',
    },
    purpose: {
      eyebrow: 'El Propósito',
      titleStart: 'La observación de ',
      titleAccent: 'nuestra propia realidad',
      paragraphs: [
        'Vivimos interpretando lo que creemos que vemos del mundo. Lo hacemos a través de nuestros pensamientos, experiencias, emociones, creencias y expectativas. Pero pocas veces nos detenemos a observar cómo construimos esa interpretación.',
        'Percepción Universal nace de esa curiosidad: explorar los mecanismos que condicionan nuestra experiencia, cuestionar aquello que damos por sentado y descubrir nuevas formas de comprendernos a nosotros mismos y al universo que habitamos.',
        'No se trata de encontrar respuestas definitivas, sino de aprender a formular mejores preguntas.',
      ],
      cta: 'Explora el manifiesto completo',
    },
    awakeningPath: {
      titleStart: 'Tres dimensiones de ',
      titleAccent: 'un mismo camino.',
      paragraphs: [
        'El camino del despertar comienza cuando dejamos de dar por sentada nuestra manera de ver el mundo. A través de la percepción, aprendemos a reconocer nuestros propios filtros, que condicionan la manera en la que experimentamos la vida. A través de la consciencia, exploramos aquello que somos más allá de nuestras identificaciones. Y a través de la responsabilidad, llevamos esa comprensión a nuestra manera de vivir.',
        'Tres dimensiones que se complementan en una misma búsqueda: conocernos, comprendernos y transformar nuestra relación con nosotros mismos y con el universo que habitamos.',
      ],
    },
    pillars: [
      {
        id: 'pilar-percepcion',
        routeSlug: 'percepcion',
        num: '01',
        eyebrow: 'PERCEPCIÓN',
        titleStart: 'Descubrir desde dónde ',
        titleAccent: 'estoy observando.',
        copy: 'Nuestra percepción está condicionada por pensamientos, creencias, emociones y experiencias. Explorarla nos permite reconocer los filtros a través de los cuales interpretamos el mundo y a nosotros mismos.',
        topicsLabel: 'TEMAS',
        topics: [
          'Autopercepción',
          'Realidad',
          'Creencias',
          'Psicología',
          'Ego',
          'Sesgos cognitivos',
        ],
        cta: 'Explorar la percepción',
      },
      {
        id: 'pilar-consciencia',
        routeSlug: 'consciencia',
        num: '02',
        eyebrow: 'CONSCIENCIA',
        titleStart: 'Explorar quién está ',
        titleAccent: 'observando todo.',
        copy: 'Una exploración de la mente y la consciencia más allá de nuestras identificaciones habituales. ¿Somos nuestros pensamientos, nuestra historia o aquello que observa toda nuestra experiencia?',
        topicsLabel: 'TEMAS',
        topics: [
          'Observador',
          'Presencia',
          'Ego',
          'Atención',
          'Identidad',
          'Introspección',
        ],
        cta: 'Explorar la consciencia',
      },
      {
        id: 'pilar-responsabilidad',
        routeSlug: 'responsabilidad',
        num: '03',
        eyebrow: 'RESPONSABILIDAD',
        titleStart: 'Hacernos cargo de lo que ',
        titleAccent: 'comprendemos.',
        copy: 'La consciencia implica una responsabilidad sobre nuestra manera de vivir. No basta con comprender conceptos o reconocer nuestros patrones: necesitamos integrarlos, cuestionar nuestras acciones y asumir un papel activo en nuestra propia transformación.',
        topicsLabel: 'TEMAS',
        topics: [
          'Coherencia',
          'Integración',
          'Responsabilidad personal',
          'Desapego',
          'Relaciones',
          'Transformación',
        ],
        cta: 'Explorar la responsabilidad',
      },
    ],
    pillar3Experiment: {
      eyebrow: 'Experimento Interactivo',
      titleStart: 'Todavía ',
      titleAccent: 'no definido',
      copy: 'todavía no definido.',
    },
    blog: {
      eyebrow: 'Blog',
      titleStart: 'Ideas que invitan a mirar de ',
      titleAccent: 'otra manera.',
      lead: 'Ensayos, reflexiones e investigaciones sobre aquello que nos rodea y aquello que sucede dentro de nosotros. Un espacio para profundizar, conectar conceptos y descubrir perspectivas que quizás nunca nos habíamos planteado.',
      viewAll: 'Ver todos los ensayos',
      readEssay: 'Leer más',
      allCategories: 'Todos',
      archiveEyebrow: 'Biblioteca de Percepción Universal',
      archiveTitleStart: 'Ideas para explorar ',
      archiveTitleAccent: 'nuestra existencia.',
      archiveLead: 'Reflexiones, ensayos y preguntas que nacen de la búsqueda por comprender quiénes somos, cómo experimentamos la realidad y cómo podemos vivir desde una mayor consciencia.',
      archiveAllFilter: 'Todas las publicaciones',
      archiveFilters: ['Percepción', 'Consciencia', 'Responsabilidad'],
      archiveLatestTitleStart: 'Últimas ',
      archiveLatestTitleAccent: 'publicaciones',
      archiveLatestCopy: 'Ideas que forman parte de una búsqueda en constante evolución.',
      archiveLatestCta: 'Continuar leyendo',
      archiveClosingTitleStart: 'Algunas preguntas merecen ',
      archiveClosingTitleAccent: 'seguir acompañándonos',
      archiveClosingCopy: 'Si quieres recibir mis próximas reflexiones y publicaciones, podemos seguir explorando juntos.',
      archiveClosingCta: 'Sigamos en contacto',
      archiveMetaTitle: 'Blog / Ensayos — Percepción Universal',
      archiveMetaDescription:
        'Reflexiones, ensayos y preguntas sobre percepción, consciencia y responsabilidad en percepcionuniversal.com/blog/.',
      breadcrumbHome: 'Inicio',
      breadcrumbBlog: 'Blog',
      backToBlog: 'Ver todos los ensayos',
      backToHome: 'Volver al inicio',
      emptyCategory: 'Aún no hay ensayos en esta categoría.',
      featuredLabel: 'Destacado',
      previewLabel: 'En vista previa',
      archiveCountLabel: 'ensayos',
    },
    book: {
      eyebrow: 'Obra destacada',
      titleStart: 'La clave de la ',
      titleAccent: 'vibración',
      subtitle: 'Conciencia, energía y creación consciente de la realidad',
      lead: 'Algunas preguntas necesitan más espacio para desarrollarse. Esta obra reúne exploraciones sobre cómo nuestro estado interno, nuestros pensamientos y nuestra atención influyen en la manera en que experimentamos lo cotidiano.',
      copy: 'Lejos de dogmas o promesas instantáneas, el libro propone observación honesta, pensamiento claro y coherencia entre lo que piensas, sientes y haces.',
      highlights: [
        'Exploración aterrizada sobre estados internos, hábitos mentales y percepción.',
        'La relación cotidiana entre atención, emociones y decisiones.',
        'Coherencia práctica más allá de los clichés espirituales.',
      ],
      cta: 'Ver en Amazon →',
      ctaSecondary: 'Explorar el libro',
      coverAria: 'Comprar La clave de la vibración en Amazon',
      coverAlt:
        'Portada del libro La clave de la vibración: Conciencia, energía y creación consciente de la realidad',
    },
    author: {
      eyebrow: 'Sobre el proyecto',
      titleStart: 'Detrás de cada pregunta hay ',
      titleAccent: 'una búsqueda.',
      role: 'Soy Erick, creador de Percepción Universal',
      p1Paragraphs: [
        'Este proyecto nace de una inquietud que atraviesa muchas de mis preguntas: comprender cómo experimentamos la realidad, qué nos condiciona y qué podemos descubrir cuando aprendemos a observar.',
        'Me interesa conectar ideas de la psicología, la filosofía, la ciencia y la espiritualidad, explorando sus puntos de encuentro sin dejar de cuestionar sus diferencias.',
        'No busco transmitir una verdad absoluta ni ofrecer respuestas prefabricadas. Quiero compartir reflexiones, investigaciones y perspectivas que nos permitan mirar más allá de lo habitual. Percepción Universal es el espacio donde esa búsqueda toma forma.',
      ],
      p2: 'Escribo para ordenar esas preguntas en voz alta y convertir ideas sobre consciencia, energía y espiritualidad práctica en textos claros que puedan acompañarte en lo cotidiano.',
      ctaAbout: 'Sobre Erick →',
      ctaAuthor: 'Perfil en Amazon →',
      ctaTiktok: 'TikTok →',
      isotipoAlt: 'Isotipo oficial de Percepción Universal junto a la biografía de Erick Navarrete',
    },
    start: {
      eyebrow: 'Empieza hoy',
      titleStart: 'Explora más ideas de ',
      titleAccent: 'Percepción Universal',
      copy: 'Algunas reflexiones nacen en un artículo. Otras comienzan con una pregunta, una conversación o una observación cotidiana. Comparto ideas, preguntas y pequeñas exploraciones en diferentes formatos. Si quieres acompañar esta búsqueda, también puedes encontrarme en redes.',
      channels: [
        {
          id: 'tiktok',
          eyebrow: 'Reflexiones y contenido audiovisual',
          title: 'TikTok',
          copy: 'Cápsulas breves sobre percepción, atención y preguntas cotidianas.',
          cta: 'Abrir TikTok →',
          href: SITE_DATA.links.tiktok,
        },
        {
          id: 'instagram',
          eyebrow: 'Ideas, imágenes y publicaciones',
          title: 'Instagram',
          copy: 'Notas visuales, fragmentos de ensayos y apuntes para pensar con calma.',
          cta: 'Explora Instagram',
          href: SITE_DATA.links.instagram,
        },
        {
          id: 'youtube',
          eyebrow: 'Conversaciones y exploraciones en profundidad',
          title: 'Youtube',
          copy: 'Desarrollos extensos sobre consciencia, mente y experiencia humana.',
          cta: 'Explora Youtube',
          href: SITE_DATA.links.youtube,
        },
      ],
    },
    community: {
      eyebrow: 'Comunidad',
      titleStart: 'Si estás aquí, quizás también estés transitando el ',
      titleAccent: 'camino del despertar.',
      copy: 'A mí también me mueve esa búsqueda. Quiero compartir contigo las ideas, reflexiones y descubrimientos que vaya encontrando en el camino. Si te interesa explorar estas preguntas conmigo, déjame tu correo. Quizás tengamos mucho que compartir.',
      placeholder: 'tu@correo.com',
      emailAria: 'Correo electrónico',
      cta: 'Quiero unirme',
      secondaryCta: 'O cuéntanos qué te interesa en la comunidad →',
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
        'Reconocer nuestra percepción. Explorar nuestra consciencia. Asumir la responsabilidad de nuestra transformación.',
      exploreTitle: 'Explorar',
      connectTitle: 'Conectar',
      connectTiktok: 'TikTok',
      connectAmazon: 'Amazon Author',
      connectWaitlist: 'Unirme a la comunidad',
      legalTitle: 'Legal / Técnico',
      legalPrivacy: 'Política de Privacidad',
      legalNotice: 'Aviso Legal',
      legalSitemap: 'Sitemap',
      bottomLinePrefix:
        '© 12.026 Percepción Universal. Todos los derechos reservados · percepcionuniversal.com · ',
      designedByLabel: 'Web diseñada por Erick',
      backToTop: 'Volver arriba',
      backToTopAria: 'Volver al inicio de la página',
    },
    pages: {
      projectPage: {
        metaTitle: 'El Proyecto — Sobre Percepción Universal | Manifiesto',
        metaDescription:
          'Una exploración de cómo nos percibimos a nosotros mismos, cómo interpretamos el universo que nos rodea y cómo podemos vivir desde una mayor consciencia.',
        breadcrumbLabel: 'El Proyecto',
        eyebrow: 'El origen del proyecto',
        titleStart: 'Percepción Universal. ',
        titleAccent: 'Una forma de comprender la existencia.',
        subtitle:
          'Una exploración de cómo nos percibimos a nosotros mismos, cómo interpretamos el universo que nos rodea y cómo podemos vivir desde una mayor consciencia.',
        whatIsTitleStart: '¿Qué es ',
        whatIsTitleAccent: 'Percepción Universal?',
        whatIsParagraphs: [
          'Percepción Universal nace de la inquietud por comprender nuestra propia existencia.',
          'Habitamos una realidad que interpretamos constantemente a través de nuestros pensamientos, emociones, creencias y experiencias. Sin embargo, pocas veces nos detenemos a cuestionar desde dónde estamos observando todo aquello que nos sucede.',
          '¿Qué podemos descubrir sobre nosotros mismos cuando empezamos a observar nuestra realidad desde otra perspectiva?',
          'Esta pregunta es el punto de partida de Percepción Universal.',
          'Un espacio donde la filosofía, la psicología y la espiritualidad se encuentran para explorar la naturaleza de nuestra experiencia.',
        ],
        pathTitleStart: 'El despertar ',
        pathTitleAccent: 'como camino',
        pathParagraphs: [
          'Entiendo el despertar como un proceso de reconocimiento, exploración y transformación.',
          'Comienza cuando comprendemos que nuestra percepción no es necesariamente la realidad absoluta. Continúa cuando exploramos la naturaleza de nuestra consciencia, más allá de aquello que creemos ser. Y adquiere sentido cuando asumimos la responsabilidad de vivir desde esa comprensión.',
          'No es un destino al que llegar. Es una manera de transitar la existencia.',
        ],
        foundationsTitleStart: 'Los fundamentos de ',
        foundationsTitleAccent: 'Percepción Universal',
        foundations: [
          {
            num: '01',
            routeSlug: 'percepcion',
            title: '01 / Percepción',
            body: 'Reconocer desde dónde observamos el mundo y a nosotros mismos.',
          },
          {
            num: '02',
            routeSlug: 'consciencia',
            title: '02 / Consciencia',
            body: 'Explorar aquello que somos más allá de nuestros pensamientos, nuestra historia y nuestra identidad.',
          },
          {
            num: '03',
            routeSlug: 'responsabilidad',
            title: '03 / Responsabilidad',
            body: 'Hacernos cargo de lo que comprendemos y convertirlo en una experiencia vivida.',
          },
        ],
        sharedTitleStart: 'Una búsqueda ',
        sharedTitleAccent: 'compartida',
        sharedParagraphs: [
          'Percepción Universal no pretende establecer una verdad absoluta ni definir cómo debe ser el camino espiritual de cada persona.',
          'Es la expresión de mi propia búsqueda, de las preguntas que me acompañan y de las comprensiones que voy integrando a lo largo de mi existencia.',
          'Si algo de lo que encuentras aquí resuena contigo, quizás tengamos algunas preguntas en común.',
        ],
        ctaPrimary: 'Explorar el camino del despertar',
        ctaSecondary: 'Conocer al creador',
      },
      aboutErick: {
        metaTitle: 'Sobre Erick — Autor y creador | Percepción Universal',
        metaDescription:
          'Soy Erick. También estoy aprendiendo a despertar. Autor y creador de Percepción Universal.',
        breadcrumbLabel: 'Sobre Erick',
        eyebrow: 'Detrás de Percepción Universal',
        titleStart: 'Soy Erick. También estoy ',
        titleAccent: 'aprendiendo a despertar.',
        subtitle: 'Autor y creador de Percepción Universal.',
        intro:
          'Me mueve la curiosidad por comprender quiénes somos, qué significa estar vivos y qué podemos descubrir cuando comenzamos a observar nuestra existencia desde la consciencia.',
        portraitAlt:
          'Isotipo de Percepción Universal — retrato editorial de Erick Navarrete',
        sections: [
          {
            headingStart: 'Una búsqueda ',
            headingAccent: 'personal',
            paragraphs: [
              'Percepción Universal es la expresión de mi propia exploración interior.',
              'Me interesa comprender la relación entre nuestra consciencia y la realidad que experimentamos, cuestionar las creencias que condicionan nuestra percepción y descubrir qué existe más allá de la identidad que hemos construido.',
              'Entiendo la existencia como una oportunidad de aprendizaje. Cada experiencia, cada vínculo y cada pregunta puede convertirse en una posibilidad de conocernos un poco más.',
            ],
          },
          {
            headingStart: 'El universo como espacio ',
            headingAccent: 'de aprendizaje',
            paragraphs: [
              'Me gusta contemplar el universo como una escuela para la consciencia.',
              'Desde esta perspectiva, la vida no es únicamente una sucesión de acontecimientos externos. También es una oportunidad para observar lo que esos acontecimientos despiertan en nosotros, reconocer nuestros patrones y comprender nuestra relación con todo aquello que nos rodea.',
              'Esta es una de las perspectivas que atraviesa mi manera de escribir, reflexionar y experimentar la espiritualidad.',
            ],
          },
          {
            headingStart: 'Compartir lo que ',
            headingAccent: 'voy comprendiendo',
            paragraphs: [
              'Escribo porque poner en palabras lo que experimento me permite observarlo desde otra perspectiva.',
              'A través de mis libros, ensayos y vídeos comparto las ideas que me acompañan, las preguntas que todavía no puedo responder y las comprensiones que intento llevar a mi vida cotidiana.',
              'No comparto desde un lugar de llegada, sino desde un lugar de búsqueda.',
              'Percepción Universal es la casa de todo ese proceso.',
            ],
          },
        ],
        closingHeadingStart: 'Quizás estemos transitando ',
        closingHeadingAccent: 'preguntas similares',
        closingCopy:
          'Si algo de lo que comparto encuentra un lugar dentro de ti, te invito a seguir explorando conmigo.',
        ctaPrimary: 'Encontrarme en TikTok',
        ctaSecondary: 'Explorar mis publicaciones',
        signatureName: 'Erick',
        signatureRole: 'Creador de Percepción Universal.',
      },
      dimensions: {
        percepcion: {
          slug: 'percepcion',
          metaTitle: 'Percepción — 01 / El camino del despertar | Percepción Universal',
          metaDescription:
            'La manera en que percibimos el mundo también nos revela algo sobre nosotros mismos.',
          breadcrumbLabel: 'Percepción',
          eyebrow: '01 / El camino del despertar',
          titleStart: 'Descubrir desde dónde ',
          titleAccent: 'estoy observando.',
          subtitle:
            'La manera en que percibimos el mundo también nos revela algo sobre nosotros mismos.',
          blocks: [
            {
              headingStart: 'La percepción ',
              headingAccent: 'como espejo',
              body: 'Cada persona experimenta la realidad desde un lugar diferente. Nuestra historia, nuestras creencias, nuestros pensamientos y nuestro estado interior intervienen en la manera en que interpretamos aquello que nos rodea. Lo que observamos no solo nos habla del mundo exterior. También puede mostrarnos aquello que habita en nuestro interior. Comprender esta relación es el primer paso del camino.',
            },
            {
              headingStart: 'Cuestionar aquello ',
              headingAccent: 'que creemos ver',
              body: '¿Cuánto de lo que percibes pertenece a lo que está sucediendo y cuánto a la interpretación que construyes sobre ello? Reconocer nuestros filtros nos permite dejar de confundir nuestra perspectiva con una verdad absoluta y comenzar a observar con mayor apertura. No se trata de negar la realidad, sino de comprender nuestra participación en la experiencia que tenemos de ella.',
            },
            {
              headingStart: 'Observar para ',
              headingAccent: 'conocernos',
              body: 'Aquello que nos incomoda, aquello que admiramos, aquello que rechazamos y aquello que buscamos constantemente puede convertirse en una oportunidad de exploración interior. La percepción se transforma así en una herramienta de autoconocimiento.',
            },
          ],
          exploreHeadingStart: 'Explora tu ',
          exploreHeadingAccent: 'percepción',
          exploreCopy:
            'Ensayos, reflexiones y experiencias para comprender cómo interpretamos el mundo y a nosotros mismos.',
          topicsLabel: 'Temas:',
          topics:
            'Autopercepción, realidad, creencias, psicología, proyección, ego y sesgos cognitivos.',
          exploreCta: 'Explorar publicaciones sobre percepción',
          nextHeading: 'Siguiente dimensión / Consciencia',
          nextCopy:
            'Si puedo observar mi propia percepción, ¿quién es aquel que está observando?',
          nextCta: 'Continuar hacia la consciencia',
          nextRoute: 'consciencia',
        },
        consciencia: {
          slug: 'consciencia',
          metaTitle: 'Consciencia — 02 / El camino del despertar | Percepción Universal',
          metaDescription:
            'Más allá de nuestros pensamientos, emociones, recuerdos e identidades, permanece la pregunta sobre quién está experimentando todo aquello que somos capaces de observar.',
          breadcrumbLabel: 'Consciencia',
          eyebrow: '02 / El camino del despertar',
          titleStart: 'Explorar quién está ',
          titleAccent: 'observando todo.',
          subtitle:
            'Más allá de nuestros pensamientos, emociones, recuerdos e identidades, permanece la pregunta sobre quién está experimentando todo aquello que somos capaces de observar.',
          blocks: [
            {
              headingStart: '¿Quién soy más allá ',
              headingAccent: 'de lo que creo ser?',
              body: 'A lo largo de nuestra existencia construimos una identidad. Nos definimos a través de nuestro nombre, nuestra historia, nuestros vínculos, nuestros logros y las experiencias que hemos atravesado. Pero ¿somos únicamente aquello con lo que nos identificamos? Si podemos observar nuestros pensamientos, reconocer nuestras emociones y cuestionar nuestra propia identidad, quizás exista una dimensión de nuestra experiencia que merece ser explorada.',
            },
            {
              headingStart: 'Más allá ',
              headingAccent: 'del ego',
              body: 'Explorar la consciencia no implica rechazar nuestra identidad, sino cuestionar la identificación absoluta con ella. El ego forma parte de nuestra experiencia humana. Sin embargo, cuando dejamos de interpretar toda nuestra existencia exclusivamente desde él, se abre la posibilidad de experimentar una relación diferente con nosotros mismos y con el universo.',
            },
            {
              headingStart: 'La naturaleza ',
              headingAccent: 'de la consciencia',
              body: '¿Qué es la consciencia? ¿Cuál es su relación con el tiempo, el espacio y la materia? ¿Es una expresión de nuestra existencia individual o forma parte de algo que nos trasciende? Estas preguntas atraviesan la filosofía, la ciencia y las tradiciones espirituales. Explorarlas es también una manera de reconocer los límites de aquello que creemos conocer.',
            },
          ],
          exploreHeadingStart: 'Explora tu ',
          exploreHeadingAccent: 'consciencia',
          exploreCopy:
            'Reflexiones sobre la naturaleza del ser, la presencia y el misterio de experimentar la existencia.',
          topicsLabel: 'Temas:',
          topics:
            'Observador, presencia, ego, identidad, tiempo, universo y naturaleza de la consciencia.',
          exploreCta: 'Explorar publicaciones sobre consciencia',
          nextHeading: 'Siguiente dimensión / Responsabilidad',
          nextCopy:
            '¿Qué sentido tiene comprender nuestra consciencia si esa comprensión no transforma nuestra manera de vivir?',
          nextCta: 'Continuar hacia la responsabilidad',
          nextRoute: 'responsabilidad',
        },
        responsabilidad: {
          slug: 'responsabilidad',
          metaTitle: 'Responsabilidad — 03 / El camino del despertar | Percepción Universal',
          metaDescription:
            'La comprensión espiritual adquiere sentido cuando comienza a transformar nuestra manera de experimentar la existencia.',
          breadcrumbLabel: 'Responsabilidad',
          eyebrow: '03 / El camino del despertar',
          titleStart: 'Hacernos cargo de lo que ',
          titleAccent: 'comprendemos.',
          subtitle:
            'La comprensión espiritual adquiere sentido cuando comienza a transformar nuestra manera de experimentar la existencia.',
          blocks: [
            {
              headingStart: 'Comprender no es lo mismo ',
              headingAccent: 'que integrar',
              body: 'Podemos hablar del desapego mientras seguimos aferrándonos a aquello que tememos perder. Podemos comprender el ego mientras continuamos actuando desde la necesidad de reconocimiento. Podemos conocer el significado de la presencia mientras nuestra mente permanece constantemente en el pasado o en el futuro. El conocimiento espiritual no implica necesariamente una transformación de nuestra consciencia. Para ello necesitamos apropiarnos de lo que comprendemos.',
            },
            {
              headingStart: 'La responsabilidad ',
              headingAccent: 'de despertar',
              body: 'Reconocer nuestros patrones, observar nuestras reacciones y comprender nuestras identificaciones nos permite asumir una responsabilidad sobre nuestra manera de vivir. No significa que podamos controlar todo lo que sucede ni que seamos culpables de cada experiencia que atravesamos. Significa reconocer nuestra capacidad de participar conscientemente en la manera en que respondemos, aprendemos y nos relacionamos con aquello que nos sucede.',
            },
            {
              headingStart: 'La espiritualidad como ',
              headingAccent: 'experiencia vivida',
              body: 'La vida cotidiana es el espacio donde podemos integrar aquello que comprendemos. En nuestros vínculos, nuestras decisiones, nuestros conflictos y nuestra relación con nosotros mismos encontramos oportunidades para practicar la consciencia. El verdadero desafío no es hablar de aquello que hemos comprendido, sino aprender a vivir desde esa comprensión.',
            },
          ],
          exploreHeadingStart: 'Explora la ',
          exploreHeadingAccent: 'responsabilidad',
          exploreCopy:
            'Reflexiones, ejercicios y prácticas para integrar la consciencia en nuestra experiencia cotidiana.',
          topicsLabel: 'Temas:',
          topics:
            'Coherencia, integración, desapego, vínculos, presencia, responsabilidad personal y transformación.',
          exploreCta: 'Explorar publicaciones sobre responsabilidad',
          nextHeading: 'El camino continúa',
          nextCopy:
            'Cada experiencia nos ofrece una nueva oportunidad para observar, comprender e integrar. El despertar no termina. Se practica.',
          nextCta: 'Volver al camino del despertar',
          nextRoute: 'home',
          nextAnchor: 'camino',
        },
      },
      worksIndex: {
        metaTitle: 'Obras de Erick — Libros y publicaciones | Percepción Universal',
        metaDescription:
          'Hay preguntas que necesitan tiempo, silencio y espacio para ser exploradas. Descubre los libros de Percepción Universal.',
        breadcrumbLabel: 'Obras',
        eyebrow: 'Obras de Erick',
        titleStart: 'La búsqueda también toma forma ',
        titleAccent: 'en palabras.',
        subtitle:
          'Hay preguntas que necesitan tiempo, silencio y espacio para ser exploradas. Mis libros reúnen reflexiones y comprensiones que forman parte de mi propio camino, con la intención de compartir nuevas perspectivas sobre nuestra consciencia y nuestra relación con la existencia.',
        publishedHeadingStart: 'Obras ',
        publishedHeadingAccent: 'publicadas',
        publishedLead:
          'Explora los libros que forman parte del universo editorial de Percepción Universal.',
        bookTitle: 'La clave de la vibración',
        bookSubtitle: 'Conciencia, energía y creación consciente de la realidad.',
        ctaDiscover: 'Descubrir el libro',
        ctaBuyAmazon: 'Adquirir en Amazon',
        closingNote:
          'Cada obra representa un momento de mi búsqueda. Una forma de observar, comprender y poner en palabras aquello que voy descubriendo.',
        additionalBooks: [
          {
            id: 'ego',
            eyebrow: 'Guía espiritual · Ebook',
            titleStart: 'Tu ego ',
            titleAccent: '¿te está arruinando la vida?',
            subtitle:
              'La guía definitiva para liberarte de tu mente y vivir desde la consciencia y la libertad',
            coverImage: '/assets/aistudio/image_39a9d109.png',
            coverAlt:
              'Portada del libro Tu ego ¿te está arruinando la vida? de Erick Navarrete',
            coverAria:
              'Ver Tu ego ¿te está arruinando la vida? en Amazon',
            amazonUrl:
              'https://www.amazon.com.br/dp/B0F3685PWR?lv=shuf&channelId=425&plpRedirect=mhFallback',
            lead: '¿Y si el mayor obstáculo en tu vida… fueras vos mismo?',
            introParagraphs: [
              '¿Sentís que algo te frena, pero no sabés qué? ¿Repetís los mismos errores en el amor, en tus vínculos o en tus pensamientos… y nada cambia?',
              'Tal vez no es el mundo. Tal vez es tu ego.',
              '¿El ego te está arruinando la vida? es una guía espiritual íntima y transformadora para quienes están listos para mirar hacia adentro. Con un estilo cercano y reflexivo, este ebook te invita a descubrir cómo actúa el ego sin que lo notes:',
            ],
            bullets: [
              'En tus relaciones',
              'En tu necesidad de aprobación',
              'En tus miedos y expectativas',
              'En el juicio constante hacia vos y los demás',
            ],
            bridgeParagraphs: [
              'Este no es un libro técnico. Es una conversación honesta, una pausa consciente, un espejo amoroso. Te acompaña a soltar el control, volver al presente y reconectar con tu verdadero ser.',
            ],
            idealTitle: 'Ideal para quienes buscan:',
            idealItems: [
              'Sanar vínculos desde el amor propio',
              'Comprender el ego sin teorías complejas',
              'Iniciar un camino espiritual sin dogmas',
            ],
            closingParagraphs: [
              'Si sentís que es momento de transformar tu vida desde adentro… este libro es para vos.',
            ],
          },
          {
            id: 'permanece',
            eyebrow: 'Novela poética · Ebook',
            titleStart: 'Todo lo que ',
            titleAccent: 'permanece',
            coverImage: '/assets/aistudio/image_8ca8588b.png',
            coverAlt:
              'Portada del libro Todo lo que permanece de Erick Navarrete',
            coverAria: 'Ver Todo lo que permanece en Amazon',
            amazonUrl:
              'https://www.amazon.com.br/Todo-lo-que-permance-Spanish-ebook/dp/B0F9R55FLZ?ref_=ast_author_dp&th=1&psc=1',
            lead: '¿Y si la muerte no fuera un final, sino un inicio invisible?',
            introParagraphs: [
              'Elías tiene 29 años y una vida aparentemente normal. Pero un día el tiempo se detiene, su mundo se deforma. Una sombra lo sigue. Y todo lo conocido empieza a desvanecerse.',
              'Todo lo que permanece es una novela poética e introspectiva sobre la muerte, la identidad y el despertar espiritual. A través de la escritura, Elías comienza un viaje hacia lo invisible: un tránsito entre lo que fue y lo que aún puede ser.',
              'Si te gustan las historias sobre realidades alteradas, procesos de transformación interna, pérdidas que despiertan y preguntas que incomodan, este libro es para vos.',
            ],
            closingParagraphs: [
              'Una historia sobre lo que se va… y sobre aquello que, en el fondo, nunca deja de estar.',
              'Ideal para lectores de El Principito, Siddhartha o El libro tibetano de la vida y la muerte.',
            ],
          },
        ],
      },
      bookLanding: {
        metaTitle:
          'La clave de la vibración — Una obra de Erick Navarrete | Percepción Universal',
        metaDescription:
          'Conciencia, energía y creación consciente de la realidad. Una exploración de la relación entre nuestro estado interior y la realidad que experimentamos.',
        breadcrumbWorks: 'Obras',
        eyebrow: 'Una obra de Erick Navarrete',
        titleStart: 'La clave de la ',
        titleAccent: 'vibración',
        titlePlain: 'La clave de la vibración',
        subtitle: 'Conciencia, energía y creación consciente de la realidad.',
        intro:
          'Una exploración de la relación entre nuestro estado interior y la realidad que experimentamos.',
        ctaBuy: 'Adquirir en Amazon',
        beyondTitleStart: 'Más allá del concepto ',
        beyondTitleAccent: 'de vibración',
        beyondParagraphs: [
          '¿Qué significa realmente hablar de energía y vibración? ¿Cómo se relacionan estos conceptos con nuestros pensamientos, emociones y experiencias cotidianas?',
          'La clave de la vibración propone una mirada espiritual sobre nuestra relación con la realidad, invitándonos a observar nuestros estados internos y reconocer cómo participan en nuestra manera de experimentar la existencia.',
          'No se trata de perseguir permanentemente estados positivos, sino de comprendernos con mayor honestidad. y desarrollar una relación más consciente con aquello que sentimos, pensamos y hacemos.',
        ],
        insideTitleStart: 'Qué encontrarás ',
        insideTitleAccent: 'en estas páginas',
        insideItems: [
          {
            num: '01',
            title: 'Vibración y energía',
            desc: 'Una exploración de estos conceptos desde la perspectiva espiritual.',
          },
          {
            num: '02',
            title: 'Consciencia y realidad',
            desc: 'La relación entre nuestro estado interior y nuestra manera de experimentar el mundo.',
          },
          {
            num: '03',
            title: 'Pensamientos y emociones',
            desc: 'Reconocer los patrones internos que acompañan nuestra experiencia.',
          },
          {
            num: '04',
            title: 'Coherencia',
            desc: 'Integrar aquello que pensamos, sentimos y hacemos.',
          },
          {
            num: '05',
            title: 'Transformación consciente',
            desc: 'Asumir un papel activo en nuestra propia evolución.',
          },
        ],
        closingTitleStart: 'Una invitación a mirar ',
        closingTitleAccent: 'hacia dentro',
        closingCopy:
          'Quizás comprender nuestra relación con la realidad comience por observar la relación que mantenemos con nosotros mismos.',
        closingCta: 'Comenzar la lectura en Amazon',
      },
      communityPage: {
        metaTitle: 'Comunidad — Un espacio de encuentro | Percepción Universal',
        metaDescription:
          'Quizás tengamos mucho que compartir. Un espacio de encuentro para otras consciencias que están explorando su existencia.',
        eyebrow: 'Un espacio de encuentro',
        titleStart: 'Quizás tengamos mucho ',
        titleAccent: 'que compartir.',
        copy: 'Si estás aquí, quizás también estés transitando el camino del despertar. Percepción Universal nació como una búsqueda personal, pero me gustaría que también pudiera convertirse en un espacio de encuentro para otras consciencias que están explorando su existencia. Todavía no sé exactamente qué forma tendrá ese espacio. Y me gustaría descubrirlo contigo.',
        surveyEyebrow: 'Participar',
        surveyTitleStart: 'Encuesta de ',
        surveyTitleAccent: 'comunidad',
        stepLabel: 'Paso',
        ofLabel: 'de',
        prev: '← Anterior',
        next: 'Siguiente →',
        submit: 'Enviar solicitud →',
        submitting: 'Enviando...',
        step1: {
          title: '¿Qué es lo que más te interesa hacer en la comunidad?',
          hint: 'Puedes seleccionar varias opciones.',
          options: [
            'Clubes de lectura / debatir ensayos',
            'Preguntas y respuestas en directo',
            'Encuentros sobre espiritualidad práctica',
            'Recibir borradores y textos inéditos',
            'Acceso a talleres o dinámicas',
          ],
          errorEmpty: 'Selecciona al menos una opción para continuar.',
        },
        step2: {
          title: '¿A través de qué formato prefieres participar?',
          hint: 'Elige una opción.',
          options: [
            'Grupo de lectura escrito / foro',
            'Directos o videollamadas',
            'Correo / newsletter',
            'Me es indiferente',
          ],
          errorEmpty: 'Selecciona un formato de participación para avanzar.',
        },
        step3: {
          title: '¿Hay algún tema o pregunta que te gustaría que trabajemos juntos?',
          hint: 'Comparte cualquier inquietud sobre percepción, consciencia o la vida cotidiana.',
          placeholder: 'Ej. Cómo sostener la presencia cuando hay presión laboral o incertidumbre...',
          optionalTag: 'Opcional',
        },
        step4: {
          title: 'Tus datos para mantenerte al tanto',
          hint: 'Sin spam ni mensajes automáticos vacíos: solo te avisaremos al abrir el espacio.',
          nameLabel: 'Nombre',
          namePlaceholder: 'Tu nombre',
          emailLabel: 'Correo electrónico',
          emailPlaceholder: 'tu@correo.com',
          consentPrefix: 'He leído y acepto la ',
          consentLink: 'Política de Privacidad',
          consentSuffix:
            ' y doy mi consentimiento para que Percepción Universal me contacte sobre la futura comunidad.',
          errorName: 'Por favor, indica tu nombre.',
          errorEmail: 'Por favor, introduce un correo electrónico válido.',
          errorConsent:
            'Debes aceptar la Política de Privacidad y dar tu consentimiento para continuar.',
        },
        success: {
          eyebrow: 'Registro completado',
          titleStart: 'Gracias por sumar ',
          titleAccent: 'tu mirada.',
          message:
            'Hemos recibido tus respuestas para dar forma a la comunidad de Percepción Universal. Cuando abramos este espacio, te escribiremos.',
          backHome: 'Volver al inicio',
          goBlog: 'Explorar el blog →',
        },
        errorSubmit:
          'No se pudo enviar el formulario en este momento. Comprueba tu conexión o inténtalo de nuevo en unos instantes.',
      },
      experimentsPage: {
        metaTitle: 'Experimentos y prácticas — Del conocimiento a la experiencia | Percepción Universal',
        metaDescription:
          'Este espacio reúne experiencias, ejercicios y prácticas que invitan a observarnos, cuestionar nuestras interpretaciones e integrar nuevas comprensiones.',
        breadcrumbLabel: 'Experimentos',
        eyebrow: 'Del conocimiento a la experiencia',
        titleStart: 'Hay cosas que solo podemos comprender al ',
        titleAccent: 'experimentarlas.',
        copy: 'La exploración de nuestra percepción y nuestra consciencia no termina en la lectura. Este espacio reúne experiencias, ejercicios y prácticas que invitan a observarnos, cuestionar nuestras interpretaciones e integrar nuevas comprensiones en nuestra vida cotidiana.',
        cards: [
          {
            num: '01',
            title: 'Experimentar la percepción',
            desc: 'Descubre cómo tu mente interpreta la información que recibe.',
          },
          {
            num: '02',
            title: 'Explorar la consciencia',
            desc: 'Dedica un momento a observar aquello que sucede dentro de ti.',
          },
          {
            num: '03',
            title: 'Practicar la responsabilidad',
            desc: 'Lleva lo que comprendes a tus decisiones, tus vínculos y tu manera de vivir.',
          },
        ],
        ctaStart: 'Comenzar una experiencia',
        activeBadge: 'Experiencia en curso',
      },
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
              'Inicio — Portada editorial (/)',
              'El Proyecto — Origen y fundamentos (/el-proyecto/)',
              'Sobre Erick — Detrás de Percepción Universal (/sobre-erick/)',
              'Percepción — 01 / El camino del despertar (/percepcion/)',
              'Consciencia — 02 / El camino del despertar (/consciencia/)',
              'Responsabilidad — 03 / El camino del despertar (/responsabilidad/)',
              'Blog — Biblioteca de Percepción Universal (/blog/)',
              'Obras — Libros y publicaciones (/obras/)',
              'La clave de la vibración — Obra individual (/obras/la-clave-de-la-vibracion/)',
              'Comunidad — Un espacio de encuentro (/comunidad/)',
              'Experimentos y prácticas (/experimentos/)',
              'Política de Privacidad (/politica-de-privacidad/)',
              'Aviso Legal (/aviso-legal/)',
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
      homeMetaTitle: 'Percepción Universal — Perception, consciousness and responsibility',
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
      home: 'Home',
      explore: 'Explore',
      blog: 'Blog',
      aboutErick: 'About Erick',
      aboutProject: 'The Project',
      community: 'Community',
      perception: 'Perception',
      consciousness: 'Consciousness',
      responsibility: 'Responsibility',
      works: 'Works',
      experiments: 'Experiments',
      bookFull: 'La clave de la vibración',
      purposeLabel: 'The Purpose',
      pathLabel: 'Path of awakening',
    },
    sections: [
      { id: 'inicio', label: 'Home', shortTitle: 'Home' },
      { id: 'proposito', label: 'Purpose', shortTitle: 'Purpose' },
      { id: 'camino', label: 'Pillars', shortTitle: 'Pillars' },
      { id: 'pilar-percepcion', label: '01 · Perception', shortTitle: 'Perception' },
      { id: 'pilar-consciencia', label: '02 · Consciousness', shortTitle: 'Consciousness' },
      { id: 'pilar-responsabilidad', label: '03 · Responsibility', shortTitle: 'Responsibility' },
      { id: 'experimento-pilar3', label: 'Experiment', shortTitle: 'Experiment' },
      { id: 'blog', label: 'Blog', shortTitle: 'Blog' },
      { id: 'libro', label: 'La clave de la vibración', shortTitle: 'Book' },
      { id: 'autor', label: 'About the project', shortTitle: 'Author' },
      { id: 'empieza', label: 'Start Today', shortTitle: 'Start' },
      { id: 'comunidad', label: 'Community', shortTitle: 'Community' },
      { id: 'footer', label: 'Footer', shortTitle: 'End' },
    ],
    hero: {
      eyebrow: 'Percepción Universal',
      titleStart: 'The reality we see is only a reflection of our ',
      titleAccent: 'state of consciousness.',
      lead: 'An exploration of consciousness, perception, and the ideas that help us understand our existence.',
      ctaPrimary: 'Explore content',
      ctaSecondary: 'Discover the project',
      scrollAria: 'Scroll down',
      scrollLabel: 'Scroll',
      isotipoAlt: 'Official Percepción Universal emblem',
    },
    purpose: {
      eyebrow: 'The Purpose',
      titleStart: 'The observation of ',
      titleAccent: 'our own reality',
      paragraphs: [
        'We live interpreting what we believe we see in the world. We do so through our thoughts, experiences, emotions, beliefs, and expectations. Yet rarely do we pause to observe how we construct that interpretation.',
        'Percepción Universal is born from that curiosity: exploring the mechanisms that condition our experience, questioning what we take for granted, and discovering new ways to understand ourselves and the universe we inhabit.',
        'It is not about finding definitive answers, but about learning to formulate better questions.',
      ],
      cta: 'Explore the full manifesto',
    },
    awakeningPath: {
      titleStart: 'Three dimensions of ',
      titleAccent: 'the same path.',
      paragraphs: [
        'The path of awakening begins when we stop taking our way of seeing the world for granted. Through perception, we learn to recognize our own filters that shape how we experience life. Through consciousness, we explore who we are beyond our identifications. And through responsibility, we bring that understanding into how we live.',
        'Three dimensions that complement one another in one shared inquiry: knowing ourselves, understanding ourselves, and transforming our relationship with ourselves and the universe we inhabit.',
      ],
    },
    pillars: [
      {
        id: 'pilar-percepcion',
        routeSlug: 'percepcion',
        num: '01',
        eyebrow: 'PERCEPTION',
        titleStart: 'Discovering where I am ',
        titleAccent: 'observing from.',
        copy: 'Our perception is conditioned by thoughts, beliefs, emotions, and past experience. Exploring it helps us recognize the filters through which we interpret the world and ourselves.',
        topicsLabel: 'TOPICS',
        topics: [
          'Self-perception',
          'Reality',
          'Beliefs',
          'Psychology',
          'Ego',
          'Cognitive biases',
        ],
        cta: 'Explore perception',
      },
      {
        id: 'pilar-consciencia',
        routeSlug: 'consciencia',
        num: '02',
        eyebrow: 'CONSCIOUSNESS',
        titleStart: 'Exploring who is ',
        titleAccent: 'observing everything.',
        copy: 'An exploration of mind and consciousness beyond habitual identifications. Are we our thoughts, our story, or the awareness observing our entire experience?',
        topicsLabel: 'TOPICS',
        topics: [
          'Observer',
          'Presence',
          'Ego',
          'Attention',
          'Identity',
          'Introspection',
        ],
        cta: 'Explore consciousness',
      },
      {
        id: 'pilar-responsabilidad',
        routeSlug: 'responsabilidad',
        num: '03',
        eyebrow: 'RESPONSIBILITY',
        titleStart: 'Taking ownership of what ',
        titleAccent: 'we understand.',
        copy: 'Consciousness carries responsibility for how we live. Understanding concepts or noticing patterns is not enough: we need to integrate them, question our actions, and take an active role in our own transformation.',
        topicsLabel: 'TOPICS',
        topics: [
          'Coherence',
          'Integration',
          'Personal responsibility',
          'Detachment',
          'Relationships',
          'Transformation',
        ],
        cta: 'Explore responsibility',
      },
    ],
    pillar3Experiment: {
      eyebrow: 'Interactive Experiment',
      titleStart: 'Not yet ',
      titleAccent: 'defined',
      copy: 'Not yet defined.',
    },
    blog: {
      eyebrow: 'Blog',
      titleStart: 'Ideas that invite a ',
      titleAccent: 'different look.',
      lead: 'Essays, reflections, and inquiries into what surrounds us and what unfolds within us. A space to go deeper, connect concepts, and uncover perspectives we may never have considered.',
      viewAll: 'View all essays',
      readEssay: 'Read more',
      allCategories: 'All',
      archiveEyebrow: 'Percepción Universal Library',
      archiveTitleStart: 'Ideas to explore ',
      archiveTitleAccent: 'our existence.',
      archiveLead: 'Reflections, essays, and questions born from the search to understand who we are, how we experience reality, and how we can live with greater consciousness.',
      archiveAllFilter: 'All publications',
      archiveFilters: ['Perception', 'Consciousness', 'Responsibility'],
      archiveLatestTitleStart: 'Latest ',
      archiveLatestTitleAccent: 'publications',
      archiveLatestCopy: 'Ideas that belong to a search in constant evolution.',
      archiveLatestCta: 'Continue reading',
      archiveClosingTitleStart: 'Some questions deserve to ',
      archiveClosingTitleAccent: 'stay with us',
      archiveClosingCopy: 'If you would like to receive my upcoming reflections and essays, we can keep exploring together.',
      archiveClosingCta: 'Stay in touch',
      archiveMetaTitle: 'Blog & Essays — Percepción Universal',
      archiveMetaDescription:
        'Reflections, essays, and questions on perception, consciousness, and responsibility at percepcionuniversal.com/blog/.',
      breadcrumbHome: 'Home',
      breadcrumbBlog: 'Blog',
      backToBlog: 'View all essays',
      backToHome: 'Back to home',
      emptyCategory: 'There are no essays in this category yet.',
      featuredLabel: 'Featured',
      previewLabel: 'Previewing',
      archiveCountLabel: 'essays',
    },
    book: {
      eyebrow: 'Featured Work',
      titleStart: 'La clave de la ',
      titleAccent: 'vibración',
      subtitle: 'Consciousness, energy, and conscious creation of reality',
      lead: 'Some questions require more space to unfold. This book gathers explorations on how our internal state, thoughts, and attention influence the way we experience everyday life.',
      copy: 'Far from dogma or instant promises, the book proposes honest observation, clear thinking, and coherence between what you think, feel, and do.',
      highlights: [
        'Grounded exploration of internal states, mental habits, and perception.',
        'The everyday relationship between attention, emotions, and choices.',
        'Practical coherence beyond spiritual clichés.',
      ],
      cta: 'View on Amazon →',
      ctaSecondary: 'Explore the book',
      coverAria: 'Buy La clave de la vibración on Amazon',
      coverAlt:
        'Book cover of La clave de la vibración: Consciousness, energy, and conscious creation of reality',
    },
    author: {
      eyebrow: 'About the project',
      titleStart: 'Behind every question lies ',
      titleAccent: 'a search.',
      role: 'I am Erick, creator of Percepción Universal',
      p1Paragraphs: [
        'This project grows from a curiosity running through many of my questions: understanding how we experience reality, what conditions us, and what we can discover when we learn to observe.',
        'I enjoy connecting ideas across psychology, philosophy, science, and spirituality—exploring their meeting points without ceasing to question their differences.',
        'I do not aim to hand down absolute truths or prepackaged answers. I want to share reflections, inquiries, and perspectives that invite us to look beyond habit. Percepción Universal is where that search takes shape.',
      ],
      p2: 'I write to organize those questions out loud and turn ideas about consciousness, energy, and practical spirituality into clear pages that can walk beside you daily.',
      ctaAbout: 'About Erick →',
      ctaAuthor: 'Amazon Profile →',
      ctaTiktok: 'TikTok →',
      isotipoAlt: 'Official Percepción Universal emblem alongside Erick Navarrete bio',
    },
    start: {
      eyebrow: 'Start Today',
      titleStart: 'Explore more ideas from ',
      titleAccent: 'Percepción Universal',
      copy: 'Some reflections start in an essay. Others begin with a question, a conversation, or an everyday observation. I share ideas, questions, and small explorations across different formats. If you want to follow this inquiry, you can also find me across channels.',
      channels: [
        {
          id: 'tiktok',
          eyebrow: 'Reflections & short-form video',
          title: 'TikTok',
          copy: 'Brief notes on perception, attention, and everyday questions.',
          cta: 'Open TikTok →',
          href: SITE_DATA.links.tiktok,
        },
        {
          id: 'instagram',
          eyebrow: 'Ideas, visuals & posts',
          title: 'Instagram',
          copy: 'Visual notes, essay excerpts, and prompts for quiet reflection.',
          cta: 'Explore Instagram',
          href: SITE_DATA.links.instagram,
        },
        {
          id: 'youtube',
          eyebrow: 'Conversations & deeper explorations',
          title: 'Youtube',
          copy: 'Long-form explorations of consciousness, mind, and human experience.',
          cta: 'Explore Youtube',
          href: SITE_DATA.links.youtube,
        },
      ],
    },
    community: {
      eyebrow: 'Community',
      titleStart: 'If you are here, you may also be walking the ',
      titleAccent: 'path of awakening.',
      copy: 'That search moves me as well. I want to share with you the ideas, reflections, and discoveries I gather along the way. If you would like to explore these questions with me, leave your email. Perhaps we have much to share.',
      placeholder: 'you@email.com',
      emailAria: 'Email address',
      cta: 'Join now',
      secondaryCta: 'Or tell us what interests you in the community →',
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
        'Recognizing our perception. Exploring our consciousness. Taking responsibility for our transformation.',
      exploreTitle: 'Explore',
      connectTitle: 'Connect',
      connectTiktok: 'TikTok',
      connectAmazon: 'Amazon Author',
      connectWaitlist: 'Join the community',
      legalTitle: 'Legal / Technical',
      legalPrivacy: 'Privacy Policy',
      legalNotice: 'Legal Notice',
      legalSitemap: 'Sitemap',
      bottomLinePrefix:
        '© 12.026 Percepción Universal. All rights reserved · percepcionuniversal.com · ',
      designedByLabel: 'Website designed by Erick',
      backToTop: 'Back to top',
      backToTopAria: 'Scroll back to top',
    },
    pages: {
      projectPage: {
        metaTitle: 'The Project — About Percepción Universal | Manifesto',
        metaDescription:
          'An exploration of how we perceive ourselves, how we interpret the universe around us, and how we can live with greater consciousness.',
        breadcrumbLabel: 'The Project',
        eyebrow: 'Origin of the project',
        titleStart: 'Percepción Universal. ',
        titleAccent: 'A way of understanding existence.',
        subtitle:
          'An exploration of how we perceive ourselves, how we interpret the universe around us, and how we can live with greater consciousness.',
        whatIsTitleStart: 'What is ',
        whatIsTitleAccent: 'Percepción Universal?',
        whatIsParagraphs: [
          'Percepción Universal begins with a quiet urge to understand our own existence.',
          'We inhabit a reality we interpret constantly through thoughts, emotions, beliefs, and lived experience. Yet we rarely pause to question where we are observing everything from.',
          'What can we discover about ourselves once we begin observing our reality from another perspective?',
          'That question is the starting point of Percepción Universal.',
          'A space where philosophy, psychology, and spirituality meet to examine the nature of our experience.',
        ],
        pathTitleStart: 'Awakening ',
        pathTitleAccent: 'as a path',
        pathParagraphs: [
          'I understand awakening as a process of recognition, exploration, and transformation.',
          'It starts when we realize our perception is not necessarily absolute reality. It continues as we examine the nature of consciousness beyond who we assume we are. And it gains meaning when we take responsibility for living from that understanding.',
          'It is not a destination to reach. It is a way of walking through existence.',
        ],
        foundationsTitleStart: 'The foundations of ',
        foundationsTitleAccent: 'Percepción Universal',
        foundations: [
          {
            num: '01',
            routeSlug: 'percepcion',
            title: '01 / Perception',
            body: 'Recognizing where we observe the world and ourselves from.',
          },
          {
            num: '02',
            routeSlug: 'consciencia',
            title: '02 / Consciousness',
            body: 'Exploring what we are beyond our thoughts, our story, and our identity.',
          },
          {
            num: '03',
            routeSlug: 'responsabilidad',
            title: '03 / Responsibility',
            body: 'Taking ownership of what we understand and turning it into lived experience.',
          },
        ],
        sharedTitleStart: 'A shared ',
        sharedTitleAccent: 'search',
        sharedParagraphs: [
          'Percepción Universal does not claim to establish absolute truth or dictate anyone’s spiritual path.',
          'It is the expression of my own inquiry, the questions walking alongside me, and the understandings I gradually integrate.',
          'If something you find here resonates with you, perhaps we share a few questions in common.',
        ],
        ctaPrimary: 'Explore the path of awakening',
        ctaSecondary: 'Meet the creator',
      },
      aboutErick: {
        metaTitle: 'About Erick — Author & Creator | Percepción Universal',
        metaDescription:
          'I am Erick. I am also learning to wake up. Author and creator of Percepción Universal.',
        breadcrumbLabel: 'About Erick',
        eyebrow: 'Behind Percepción Universal',
        titleStart: 'I am Erick. I am also ',
        titleAccent: 'learning to wake up.',
        subtitle: 'Author and creator of Percepción Universal.',
        intro:
          'I am driven by curiosity to understand who we are, what it means to be alive, and what we uncover once we start observing existence through consciousness.',
        portraitAlt:
          'Percepción Universal emblem — editorial portrait of Erick Navarrete',
        sections: [
          {
            headingStart: 'A personal ',
            headingAccent: 'search',
            paragraphs: [
              'Percepción Universal is the expression of my own inner exploration.',
              'I am curious about the link between our consciousness and the reality we experience, questioning the beliefs that condition perception, and discovering what lies beyond the identity we built.',
              'I see existence as a school for learning. Every experience, bond, and question can become an opening to know ourselves a little more.',
            ],
          },
          {
            headingStart: 'The universe as a ',
            headingAccent: 'learning space',
            paragraphs: [
              'I like to regard the universe as a school for consciousness.',
              'From that perspective, life is not simply a chain of external events. It is also an invitation to notice what those events awaken inside us, recognize our patterns, and understand our relationship with everything around us.',
              'This perspective runs throughout the way I write, reflect, and experience spirituality.',
            ],
          },
          {
            headingStart: 'Sharing what I am ',
            headingAccent: 'coming to understand',
            paragraphs: [
              'I write because putting what I experience into words lets me observe it from another vantage point.',
              'Through books, essays, and videos, I share the ideas walking with me, the questions I still cannot answer, and the insights I strive to bring into daily life.',
              'I do not speak from arrival, but from exploration.',
              'Percepción Universal is home to that whole process.',
            ],
          },
        ],
        closingHeadingStart: 'Perhaps we are walking ',
        closingHeadingAccent: 'similar questions',
        closingCopy:
          'If anything I share finds a place inside you, I invite you to keep exploring alongside me.',
        ctaPrimary: 'Find me on TikTok',
        ctaSecondary: 'Explore my publications',
        signatureName: 'Erick',
        signatureRole: 'Creator of Percepción Universal.',
      },
      dimensions: {
        percepcion: {
          slug: 'percepcion',
          metaTitle: 'Perception — 01 / Path of awakening | Percepción Universal',
          metaDescription:
            'The way we perceive the world also reveals something about ourselves.',
          breadcrumbLabel: 'Perception',
          eyebrow: '01 / Path of awakening',
          titleStart: 'Discovering where I am ',
          titleAccent: 'observing from.',
          subtitle:
            'The way we perceive the world also reveals something about ourselves.',
          blocks: [
            {
              headingStart: 'Perception ',
              headingAccent: 'as a mirror',
              body: 'Each person experiences reality from a different place. Our history, beliefs, thoughts, and inner state shape how we interpret our surroundings. What we notice speaks not only of the outer world, but also of what lives inside us. Understanding that relationship is the first step along the path.',
            },
            {
              headingStart: 'Questioning what we ',
              headingAccent: 'think we see',
              body: 'How much of what you perceive belongs to what is occurring, and how much to the interpretation you build around it? Recognizing our filters keeps us from mistaking perspective for absolute truth and opens a wider gaze.',
            },
            {
              headingStart: 'Observing to ',
              headingAccent: 'know ourselves',
              body: 'What unsettles us, what we admire, what we reject, and what we constantly chase can all become avenues for self-inquiry. Perception thus transforms into an instrument of self-knowledge.',
            },
          ],
          exploreHeadingStart: 'Explore your ',
          exploreHeadingAccent: 'perception',
          exploreCopy:
            'Essays, reflections, and experiments to understand how we interpret the world and ourselves.',
          topicsLabel: 'Topics:',
          topics:
            'Self-perception, reality, beliefs, psychology, projection, ego, and cognitive biases.',
          exploreCta: 'Explore publications on perception',
          nextHeading: 'Next dimension / Consciousness',
          nextCopy:
            'If I can observe my own perception, who is the one doing the observing?',
          nextCta: 'Continue toward consciousness',
          nextRoute: 'consciencia',
        },
        consciencia: {
          slug: 'consciencia',
          metaTitle: 'Consciousness — 02 / Path of awakening | Percepción Universal',
          metaDescription:
            'Beyond thoughts, emotions, memories, and identities, there remains the question of who experiences everything we observe.',
          breadcrumbLabel: 'Consciousness',
          eyebrow: '02 / Path of awakening',
          titleStart: 'Exploring who is ',
          titleAccent: 'observing everything.',
          subtitle:
            'Beyond our thoughts, emotions, memories, and identities remains the question of who is experiencing all that we are able to observe.',
          blocks: [
            {
              headingStart: 'Who am I beyond ',
              headingAccent: 'who I think I am?',
              body: 'Throughout life we assemble an identity—through our name, history, ties, achievements, and trials. Yet are we merely what we identify with? If we can watch our thoughts and question our identity, perhaps a deeper dimension deserves exploration.',
            },
            {
              headingStart: 'Beyond ',
              headingAccent: 'the ego',
              body: 'Exploring consciousness does not mean rejecting identity, but questioning total identification with it. Ego belongs to the human journey; stepping outside its monopoly opens a new relationship with ourselves and the universe.',
            },
            {
              headingStart: 'The nature of ',
              headingAccent: 'consciousness',
              body: 'What is consciousness? How does it relate to time, space, and matter? These questions span philosophy, science, and spiritual traditions—and probing them reveals the edges of what we assume we know.',
            },
          ],
          exploreHeadingStart: 'Explore your ',
          exploreHeadingAccent: 'consciousness',
          exploreCopy:
            'Reflections on being, presence, and the mystery of experiencing existence.',
          topicsLabel: 'Topics:',
          topics:
            'Observer, presence, ego, identity, time, universe, and the nature of consciousness.',
          exploreCta: 'Explore publications on consciousness',
          nextHeading: 'Next dimension / Responsibility',
          nextCopy:
            'What meaning does understanding consciousness hold if it does not transform the way we live?',
          nextCta: 'Continue toward responsibility',
          nextRoute: 'responsabilidad',
        },
        responsabilidad: {
          slug: 'responsabilidad',
          metaTitle: 'Responsibility — 03 / Path of awakening | Percepción Universal',
          metaDescription:
            'Spiritual understanding gains meaning when it begins to transform how we experience existence.',
          breadcrumbLabel: 'Responsibility',
          eyebrow: '03 / Path of awakening',
          titleStart: 'Taking ownership of what ',
          titleAccent: 'we understand.',
          subtitle:
            'Spiritual understanding gains meaning when it begins to transform how we experience existence.',
          blocks: [
            {
              headingStart: 'Understanding is not ',
              headingAccent: 'integrating',
              body: 'We can speak of detachment while clinging, discuss the ego while seeking validation, or study presence while living in yesterday and tomorrow. Genuine shift comes from embodying what we grasp.',
            },
            {
              headingStart: 'The responsibility ',
              headingAccent: 'of awakening',
              body: 'Noticing our reactions and patterns allows us to participate consciously in how we respond, learn, and relate—without illusions of total control or self-blame.',
            },
            {
              headingStart: 'Spirituality as ',
              headingAccent: 'lived experience',
              body: 'Everyday life is where understanding becomes real: in relationships, choices, conflict, and how we meet ourselves daily.',
            },
          ],
          exploreHeadingStart: 'Explore ',
          exploreHeadingAccent: 'responsibility',
          exploreCopy:
            'Reflections, exercises, and practices to integrate consciousness into daily experience.',
          topicsLabel: 'Topics:',
          topics:
            'Coherence, integration, detachment, relationships, presence, personal responsibility, and transformation.',
          exploreCta: 'Explore publications on responsibility',
          nextHeading: 'The path continues',
          nextCopy:
            'Each experience offers a fresh chance to observe, understand, and integrate. Awakening does not finish—it is practiced.',
          nextCta: 'Return to the path of awakening',
          nextRoute: 'home',
          nextAnchor: 'camino',
        },
      },
      worksIndex: {
        metaTitle: 'Works by Erick — Books & publications | Percepción Universal',
        metaDescription:
          'Some questions require time, silence, and space to be explored. Discover the books of Percepción Universal.',
        breadcrumbLabel: 'Works',
        eyebrow: 'Works by Erick',
        titleStart: 'The search also takes shape ',
        titleAccent: 'in words.',
        subtitle:
          'Some questions need time, silence, and room to unfold. My books gather reflections and insights from my own path to share fresh perspectives on consciousness and existence.',
        publishedHeadingStart: 'Published ',
        publishedHeadingAccent: 'works',
        publishedLead:
          'Explore the books belonging to the editorial universe of Percepción Universal.',
        bookTitle: 'La clave de la vibración',
        bookSubtitle: 'Consciousness, energy, and conscious creation of reality.',
        ctaDiscover: 'Discover the book',
        ctaBuyAmazon: 'Get it on Amazon',
        closingNote:
          'Each work represents a moment in my search—a way of observing, understanding, and naming what I uncover.',
        additionalBooks: [
          {
            id: 'ego',
            eyebrow: 'Spiritual Guide · Ebook',
            titleStart: 'Tu ego ',
            titleAccent: '¿te está arruinando la vida?',
            subtitle:
              'The definitive guide to freeing yourself from your mind and living from consciousness and freedom',
            coverImage: '/assets/aistudio/image_39a9d109.png',
            coverAlt:
              'Cover of Tu ego ¿te está arruinando la vida? by Erick Navarrete',
            coverAria:
              'View Tu ego ¿te está arruinando la vida? on Amazon',
            amazonUrl:
              'https://www.amazon.com.br/dp/B0F3685PWR?lv=shuf&channelId=425&plpRedirect=mhFallback',
            lead: 'What if the greatest obstacle in your life… were yourself?',
            introParagraphs: [
              'Do you feel something holding you back without quite knowing what it is? Do you repeat the same patterns in love, in your relationships, or in your thoughts… and nothing changes?',
              'Perhaps it is not the world. Perhaps it is your ego.',
              'An intimate and transformative spiritual guide for those ready to look inward. With a warm and reflective voice, this ebook invites you to uncover how the ego operates without you noticing:',
            ],
            bullets: [
              'In your relationships',
              'In your need for approval',
              'In your fears and expectations',
              'In the constant judgment toward yourself and others',
            ],
            bridgeParagraphs: [
              'This is not a technical manual. It is an honest conversation, a conscious pause, a loving mirror guiding you to release control, return to the present, and reconnect with your true self.',
            ],
            idealTitle: 'Ideal for those seeking to:',
            idealItems: [
              'Heal relationships from self-love',
              'Understand the ego without complex theories',
              'Begin a spiritual path without dogma',
            ],
            closingParagraphs: [
              'If you feel it is time to transform your life from within… this book is for you.',
            ],
          },
          {
            id: 'permanece',
            eyebrow: 'Poetic Novel · Ebook',
            titleStart: 'Todo lo que ',
            titleAccent: 'permanece',
            coverImage: '/assets/aistudio/image_8ca8588b.png',
            coverAlt:
              'Cover of Todo lo que permanece by Erick Navarrete',
            coverAria: 'View Todo lo que permanece on Amazon',
            amazonUrl:
              'https://www.amazon.com.br/Todo-lo-que-permance-Spanish-ebook/dp/B0F9R55FLZ?ref_=ast_author_dp&th=1&psc=1',
            lead: 'What if death were not an ending, but an invisible beginning?',
            introParagraphs: [
              'Elías is 29 years old and leads an apparently ordinary life. Yet one day time stops and his world warps. A shadow follows him, and everything familiar begins to dissolve.',
              'Todo lo que permanece is a poetic and introspective novel about death, identity, and spiritual awakening. Through writing, Elías embarks on a journey into the invisible—a crossing between what was and what can still be.',
              'If you are drawn to stories about altered realities, inner transformation, losses that awaken, and unsettling questions, this book is for you.',
            ],
            closingParagraphs: [
              'A story about what slips away… and what, deep down, never ceases to remain.',
              'Ideal for readers of The Little Prince, Siddhartha, or The Tibetan Book of Living and Dying.',
            ],
          },
        ],
      },
      bookLanding: {
        metaTitle:
          'La clave de la vibración — By Erick Navarrete | Percepción Universal',
        metaDescription:
          'Consciousness, energy, and conscious creation of reality. An exploration of the link between inner state and experienced reality.',
        breadcrumbWorks: 'Works',
        eyebrow: 'A work by Erick Navarrete',
        titleStart: 'La clave de la ',
        titleAccent: 'vibración',
        titlePlain: 'La clave de la vibración',
        subtitle: 'Consciousness, energy, and conscious creation of reality.',
        intro:
          'An exploration of the relationship between our inner state and the reality we experience.',
        ctaBuy: 'Get it on Amazon',
        beyondTitleStart: 'Beyond the concept ',
        beyondTitleAccent: 'of vibration',
        beyondParagraphs: [
          'What does it genuinely mean to speak of energy and vibration? How do these concepts relate to our everyday thoughts, emotions, and lived experience?',
          'La clave de la vibración offers a grounded spiritual perspective on reality, inviting us to notice our internal states and see how they participate in what we experience.',
          'It is not about chasing nonstop positivity, but meeting ourselves honestly and cultivating a more conscious relationship with what we feel, think, and do.',
        ],
        insideTitleStart: 'What you will find ',
        insideTitleAccent: 'inside',
        insideItems: [
          {
            num: '01',
            title: 'Vibration & energy',
            desc: 'Exploring these concepts from a grounded spiritual perspective.',
          },
          {
            num: '02',
            title: 'Consciousness & reality',
            desc: 'The relationship between our inner state and how we experience the world.',
          },
          {
            num: '03',
            title: 'Thoughts & emotions',
            desc: 'Recognizing the internal patterns shaping everyday life.',
          },
          {
            num: '04',
            title: 'Coherence',
            desc: 'Integrating what we think, feel, and do.',
          },
          {
            num: '05',
            title: 'Conscious transformation',
            desc: 'Taking an active role in our own evolution.',
          },
        ],
        closingTitleStart: 'An invitation to look ',
        closingTitleAccent: 'within',
        closingCopy:
          'Perhaps understanding our relationship with reality starts by observing the relationship we keep with ourselves.',
        closingCta: 'Start reading on Amazon',
      },
      communityPage: {
        metaTitle: 'Community — A meeting space | Percepción Universal',
        metaDescription:
          'Perhaps we have much to share. A meeting space for curious minds exploring existence together.',
        eyebrow: 'A meeting space',
        titleStart: 'Perhaps we have much ',
        titleAccent: 'to share.',
        copy: 'If you are here, you may also be walking the path of awakening. Percepción Universal began as a personal search, yet I would love for it to become a gathering space for other minds exploring existence. I do not yet know its exact shape—and I would love to discover it with you.',
        surveyEyebrow: 'Join the community',
        surveyTitleStart: 'Help shape ',
        surveyTitleAccent: 'this space',
        stepLabel: 'Step',
        ofLabel: 'of',
        prev: '← Back',
        next: 'Next →',
        submit: 'Submit participation →',
        submitting: 'Sending...',
        step1: {
          title: 'What interests you most in the community?',
          hint: 'Select all options that apply.',
          options: [
            'Reading clubs / discussing essays',
            'Live Q&A sessions',
            'Practical spirituality gatherings',
            'Receiving drafts and unpublished texts',
            'Access to workshops or dynamics',
          ],
          errorEmpty: 'Please select at least one option to continue.',
        },
        step2: {
          title: 'Which format do you prefer for participating?',
          hint: 'Choose one option.',
          options: [
            'Written reading group / forum',
            'Live streams or video calls',
            'Email / newsletter',
            'No preference',
          ],
          errorEmpty: 'Please choose a participation format to continue.',
        },
        step3: {
          title: 'Is there any topic or question you would like us to explore together?',
          hint: 'Share any question on perception, consciousness, or everyday life.',
          placeholder: 'E.g. How to sustain presence during work pressure or uncertainty...',
          optionalTag: 'Optional',
        },
        step4: {
          title: 'Your contact details',
          hint: 'No spam—we will only reach out when we open the community.',
          nameLabel: 'Name',
          namePlaceholder: 'Your name',
          emailLabel: 'Email address',
          emailPlaceholder: 'you@email.com',
          consentPrefix: 'I have read and accept the ',
          consentLink: 'Privacy Policy',
          consentSuffix:
            ' and consent to Percepción Universal contacting me regarding the upcoming community.',
          errorName: 'Please enter your name.',
          errorEmail: 'Please enter a valid email address.',
          errorConsent:
            'You must accept the Privacy Policy and give consent before continuing.',
        },
        success: {
          eyebrow: 'Registration complete',
          titleStart: 'Thank you for sharing ',
          titleAccent: 'your perspective.',
          message:
            'We have received your preferences to help shape the Percepción Universal community. We will write once this space opens.',
          backHome: 'Back to home',
          goBlog: 'Explore the blog →',
        },
        errorSubmit:
          'We could not submit the form right now. Please check your connection or try again shortly.',
      },
      experimentsPage: {
        metaTitle: 'Experiments & Practices — Experience over theory | Percepción Universal',
        metaDescription:
          'Experiences, exercises, and practices inviting self-observation and real integration.',
        breadcrumbLabel: 'Experiments',
        eyebrow: 'From knowledge to experience',
        titleStart: 'Some things can only be understood by ',
        titleAccent: 'experiencing them.',
        copy: 'Exploring perception and consciousness does not stop on the page. This space brings together experiences, exercises, and practices inviting us to observe ourselves, question our interpretations, and integrate new understanding into daily life.',
        cards: [
          {
            num: '01',
            title: 'Experimenting perception',
            desc: 'Discover how your mind interprets the information it receives.',
          },
          {
            num: '02',
            title: 'Exploring consciousness',
            desc: 'Take a quiet moment to notice what unfolds within you.',
          },
          {
            num: '03',
            title: 'Practicing responsibility',
            desc: 'Carry what you understand into your decisions, ties, and way of living.',
          },
        ],
        ctaStart: 'Start an experience',
        activeBadge: 'Live experiment',
      },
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
              'Home — Editorial landing page (/)',
              'The Project — Origin & foundations (/el-proyecto/)',
              'About Erick — Behind Percepción Universal (/sobre-erick/)',
              'Perception — 01 / Path of awakening (/percepcion/)',
              'Consciousness — 02 / Path of awakening (/consciencia/)',
              'Responsibility — 03 / Path of awakening (/responsabilidad/)',
              'Blog — Percepción Universal library (/blog/)',
              'Works — Books & publications (/obras/)',
              'La clave de la vibración — Individual work (/obras/la-clave-de-la-vibracion/)',
              'Community — A meeting space (/comunidad/)',
              'Experiments & practices (/experimentos/)',
              'Privacy Policy (/politica-de-privacidad/)',
              'Legal Notice (/aviso-legal/)',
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
