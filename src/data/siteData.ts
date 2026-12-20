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
    about: string;
    aboutErick: string;
    aboutEditorial: string;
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
    featuredLabel: string;
    previewLabel: string;
    archiveCountLabel: string;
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
    subtitle: string;
    lead: string;
    copy: string;
    highlights: [string, string, string];
    cta: string;
    coverAria: string;
    coverAlt: string;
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
  author: {
    eyebrow: string;
    titleStart: string;
    titleAccent: string;
    role: string;
    p1: string;
    p2: string;
    ctaAuthor: string;
    ctaSite: string;
    isotipoAlt: string;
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
    exploreAboutErick: string;
    exploreEditorial: string;
    exploreCommunity: string;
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
    designerPrefix: string;
    designerName: string;
  };
  pages: {
    aboutErick: {
      metaTitle: string;
      metaDescription: string;
      eyebrow: string;
      titleStart: string;
      titleAccent: string;
      role: string;
      subtitle: string;
      portraitAlt: string;
      portraitNote: string;
      trajectoryEyebrow: string;
      trajectoryTitle: string;
      trajectory: {
        period: string;
        heading: string;
        body: string;
      }[];
      philosophyEyebrow: string;
      philosophyTitle: string;
      philosophyParagraphs: string[];
      philosophyQuote: string;
      ctaBlog: string;
      tiktokEyebrow: string;
      tiktokTitleStart: string;
      tiktokTitleAccent: string;
      tiktokCopy: string;
      tiktokCta: string;
      linkEditorial: string;
      linkBook: string;
      linkCommunity: string;
    };
    editorial: {
      metaTitle: string;
      metaDescription: string;
      eyebrow: string;
      titleStart: string;
      titleAccent: string;
      subtitle: string;
      manifestoEyebrow: string;
      manifestoTitle: string;
      manifestoParagraphs: string[];
      manifestoQuote: string;
      pillarsEyebrow: string;
      pillarsTitle: string;
      pillars: {
        num: string;
        title: string;
        lead: string;
        body: string;
      }[];
      nextStepsEyebrow: string;
      nextStepsTitle: string;
      linkAuthorTitle: string;
      linkAuthorDesc: string;
      linkBookTitle: string;
      linkBookDesc: string;
      linkCommunityTitle: string;
      linkCommunityDesc: string;
    };
    bookLanding: {
      metaTitle: string;
      metaDescription: string;
      eyebrow: string;
      titleStart: string;
      titleAccent: string;
      subtitle: string;
      lead: string;
      ctaBuy: string;
      ctaAuthor: string;
      synopsisEyebrow: string;
      synopsisTitle: string;
      synopsisParagraphs: string[];
      synopsisQuote: string;
      forWhoEyebrow: string;
      forWhoTitle: string;
      forWhoItems: string[];
      insideEyebrow: string;
      insideTitle: string;
      insideItems: {
        num: string;
        title: string;
        desc: string;
      }[];
      closingTitle: string;
      closingCopy: string;
      closingCta: string;
    };
    communityPage: {
      metaTitle: string;
      metaDescription: string;
      eyebrow: string;
      titleStart: string;
      titleAccent: string;
      lead: string;
      stepLabel: string;
      ofLabel: string;
      prev: string;
      next: string;
      submit: string;
      submitting: string;
      step1: {
        eyebrow: string;
        title: string;
        hint: string;
        options: string[];
        errorRequired: string;
      };
      step2: {
        eyebrow: string;
        title: string;
        hint: string;
        options: string[];
        errorRequired: string;
      };
      step3: {
        eyebrow: string;
        title: string;
        hint: string;
        placeholder: string;
        optionalTag: string;
      };
      step4: {
        eyebrow: string;
        title: string;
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
        title: string;
        message: string;
        backHome: string;
        goBlog: string;
      };
      errorSubmit: string;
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
    amazonBook:
      'https://www.amazon.com.au/CLAVE-VIBRACI%C3%93N-CONCIENCIA-CREACI%C3%93N-CONSCIENTE-ebook/dp/B0FXNC6ZQC?ref_=ast_author_mpb',
    amazonAuthor:
      'https://www.amazon.com.au/stores/Erick-Navarrete/author/B0F9SJG9Y8?ref=ap_rdr&shoppingPortalEnabled=true',
  },
  assets: {
    darkHorizontal: '/assets/brand/logo-dark-horizontal.png',
    darkStacked: '/assets/brand/logo-dark-stacked.png',
    darkIsotipo: '/assets/brand/isotipo-dark.png',
    lightStacked: '/assets/brand/logo-light-stacked.png',
    lightIsotipo: '/assets/brand/isotipo-light.png',
    bookCover: 'https://m.media-amazon.com/images/I/61QvVXCq8IL._SL1500_.jpg',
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
      about: 'Sobre',
      aboutErick: 'Sobre Erick',
      aboutEditorial: 'La Editorial',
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
      { id: 'autor', label: 'Erick Navarrete', shortTitle: 'Autor' },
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
      featuredLabel: 'Destacado',
      previewLabel: 'En vista previa',
      archiveCountLabel: 'ensayos',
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
      subtitle: 'Conciencia, energía y creación consciente de la realidad',
      lead: '¿Alguna vez te preguntaste qué significa realmente que “todo vibre”? Lejos de fórmulas mágicas, este libro aterriza la vibración en lo cotidiano: en tus pensamientos repetidos, tus emociones y tus decisiones automáticas.',
      copy: 'No se trata de “vibrar alto” todo el tiempo, sino de comprender cómo tu estado interno influye en la forma en que percibes, reaccionas y construyes tu realidad.',
      highlights: [
        'Vibración y frecuencia vibratoria aplicadas a la vida diaria.',
        'La relación entre energía, pensamientos, emociones y resultados.',
        'Coherencia entre lo que piensas, sientes y haces, desde adentro.',
      ],
      cta: 'Comprar ahora en Amazon →',
      coverAria: 'Comprar La clave de la vibración en Amazon',
      coverAlt:
        'Portada del libro La clave de la vibración: Conciencia, energía y creación consciente de la realidad',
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
    author: {
      eyebrow: 'Sobre el autor',
      titleStart: 'Erick ',
      titleAccent: 'Navarrete.',
      role: 'Autor de La clave de la vibración · Creador de Percepción Universal',
      p1: 'Empecé Percepción Universal por una inquietud sencilla: demasiadas veces vivimos en automático, reaccionando a lo que sentimos sin detenernos a observar el filtro desde el que lo interpretamos.',
      p2: 'Escribo para ordenar esas preguntas en voz alta —sin dogmas ni promesas vacías— y convertir ideas sobre consciencia, energía y espiritualidad práctica en textos claros que puedan acompañarte en lo cotidiano.',
      ctaAuthor: 'Perfil en Amazon →',
      ctaSite: 'ericknavarrete.com →',
      isotipoAlt: 'Isotipo oficial de Percepción Universal junto a la biografía de Erick Navarrete',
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
      exploreAboutErick: 'Sobre Erick',
      exploreEditorial: 'La Editorial',
      exploreCommunity: 'Comunidad',
      connectTitle: 'Conectar',
      connectTiktok: 'TikTok',
      connectAmazon: 'Amazon Author',
      connectWaitlist: 'Unirme a la comunidad',
      legalTitle: 'Legal / Técnico',
      legalPrivacy: 'Política de Privacidad',
      legalNotice: 'Aviso Legal',
      legalSitemap: 'Sitemap',
      rights: 'Todos los derechos reservados.',
      backToTop: 'Volver arriba',
      backToTopAria: 'Volver al inicio de la página',
      designerPrefix: 'Website diseñada por',
      designerName: 'Erick',
    },
    pages: {
      aboutErick: {
        metaTitle: 'Sobre Erick Navarrete — Autor y creador | Percepción Universal',
        metaDescription:
          'Conoce la trayectoria de Erick Navarrete, autor de La clave de la vibración y creador del espacio editorial Percepción Universal.',
        eyebrow: 'Sobre el autor',
        titleStart: 'Erick ',
        titleAccent: 'Navarrete.',
        role: 'Autor de La clave de la vibración · Creador de Percepción Universal',
        subtitle:
          'Escribo para hacer mejores preguntas sobre cómo percibimos, qué nos mueve en automático y cómo construir una relación más honesta con la realidad.',
        portraitAlt:
          'Isotipo de Percepción Universal — espacio reservado para el retrato de Erick Navarrete',
        portraitNote: 'Espacio reservado para retrato editorial [Reemplazar con foto]',
        trajectoryEyebrow: 'Mi trayectoria',
        trajectoryTitle: 'Del observar en silencio a escribir en público',
        trajectory: [
          {
            period: 'Origen',
            heading: 'La pregunta que encendió el proyecto',
            body: '[Añade aquí tu historia personal: el momento, ciudad o etapa vital en la que empezaste a cuestionar por qué dos personas interpretan la misma realidad de maneras distintas.]',
          },
          {
            period: 'Exploración',
            heading: 'De los apuntes privados a la escritura clara',
            body: '[Cuenta aquí qué lecturas, experiencias o disciplinas marcaron tu forma de pensar y por qué decidiste bajar la filosofía, la consciencia y la energía al lenguaje cotidiano.]',
          },
          {
            period: 'Presente',
            heading: 'Libros, ensayos y cápsulas en video',
            body: '[Resume tu etapa actual: el lanzamiento de La clave de la vibración en Amazon, el archivo editorial en percepcionuniversal.com y la comunidad en construcción.]',
          },
        ],
        philosophyEyebrow: 'Filosofía de escritura',
        philosophyTitle: 'Escribir para ordenar la mirada',
        philosophyParagraphs: [
          'No escribo para repetir frases motivacionales ni para ofrecer respuestas cerradas. Escribo porque poner en palabras una inquietud ayuda a distinguir lo que ocurrió de la historia que la mente añadió encima.',
          'Cada ensayo en el blog busca ser una pausa breve frente al ruido: ideas sobre percepción, atención y espiritualidad práctica expresadas con serenidad, rigor y pies en la tierra.',
        ],
        philosophyQuote:
          'Una buena pregunta no calma la prisa: te devuelve el espacio para mirar de nuevo.',
        ctaBlog: 'Leer los ensayos en el blog →',
        tiktokEyebrow: 'En video · @percepcionuniversal',
        tiktokTitleStart: 'Las ideas nacen frente a la ',
        tiktokTitleAccent: 'cámara.',
        tiktokCopy:
          'Antes de convertirse en un ensayo extenso, muchas reflexiones aparecen como cápsulas directas en TikTok. Ahí comparto preguntas breves sobre percepción, atención y consciencia diaria para interrumpir el scroll con algo que sí valga la pena pensar.',
        tiktokCta: `Seguir a ${SITE_DATA.tiktokHandle} en TikTok →`,
        linkEditorial: 'Conocer La Editorial →',
        linkBook: 'Ver La clave de la vibración →',
        linkCommunity: 'Unirme a la comunidad →',
      },
      editorial: {
        metaTitle: 'La Editorial — Percepción Universal | Manifiesto y pilares',
        metaDescription:
          'Descubre el manifiesto de origen de Percepción Universal y los tres pilares editoriales: Percepción, Consciencia y Espiritualidad práctica.',
        eyebrow: 'La Editorial / Proyecto',
        titleStart: 'Sobre Percepción ',
        titleAccent: 'Universal.',
        subtitle:
          'Un espacio editorial independiente dedicado a investigar cómo construimos nuestra realidad — sin ruido, sin dogmas y sin fórmulas rápidas.',
        manifestoEyebrow: 'Manifiesto de origen',
        manifestoTitle: 'Por qué existe este espacio',
        manifestoParagraphs: [
          'Vivimos en una época saturada de respuestas instantáneas, opiniones polarizadas y consejos de treinta segundos. En medio de ese volumen, la capacidad de detenerse a observar qué estamos pensando y por qué reaccionamos como reaccionamos se vuelve escasa.',
          'Percepción Universal nació para ir a contracorriente con calma: reunir ensayos, libros y piezas audiovisuales que unan lucidez analítica, observación cotidiana y una espiritualidad con los pies en la tierra.',
          'No buscamos convencerte de una doctrina ni prometer atajos. Buscamos ofrecer lenguaje limpio, preguntas honestas y lecturas que sigan trabajando en silencio mucho después de cerrar la pestaña.',
        ],
        manifestoQuote:
          'No vemos la realidad tal como es; la vemos tal como la interpretamos.',
        pillarsEyebrow: 'Arquitectura editorial',
        pillarsTitle: 'Los tres pilares que sostienen la obra',
        pillars: [
          {
            num: '01',
            title: 'Percepción',
            lead: 'El filtro invisible con el que traducimos el mundo.',
            body: 'Exploramos cómo la memoria, el estado emocional, los sesgos y las expectativas transforman un hecho neutro en experiencias opuestas. Comprender el mecanismo perceptual permite dejar de confundir interpretación con verdad absoluta.',
          },
          {
            num: '02',
            title: 'Consciencia',
            lead: 'Habitar lo que piensas, sientes y haces mientras ocurre.',
            body: 'La consciencia no es un estado místico reservado a pocos, sino la práctica concreta de recuperar la autoría de tu atención. Implica notar el piloto automático a tiempo y elegir desde dónde respondes en la era del ruido digital.',
          },
          {
            num: '03',
            title: 'Espiritualidad práctica',
            lead: 'Ideas profundas aterrizadas en lo cotidiano.',
            body: 'Traducimos conceptos como coherencia, vibración y presencia a decisiones reales: cómo te hablas en privado, cómo sostienes tus vínculos y qué sentido construyes frente a la incertidumbre, lejos del cliché y de los dogmas.',
          },
        ],
        nextStepsEyebrow: 'Continúa explorando',
        nextStepsTitle: 'Otras puertas dentro de la editorial',
        linkAuthorTitle: 'Sobre Erick Navarrete',
        linkAuthorDesc: 'La historia detrás del proyecto, la filosofía de escritura y el trabajo en video.',
        linkBookTitle: 'La clave de la vibración',
        linkBookDesc: 'Conciencia, energía y creación consciente de la realidad — la primera obra publicada.',
        linkCommunityTitle: 'Comunidad',
        linkCommunityDesc: 'Ayúdanos a dar forma al futuro espacio de lectura, debate y encuentros en directo.',
      },
      bookLanding: {
        metaTitle:
          'La clave de la vibración — Libro de Erick Navarrete | Percepción Universal',
        metaDescription:
          'Descubre La clave de la vibración: conciencia, energía y creación consciente de la realidad. Sinopsis, temas clave y enlace directo a Amazon.',
        eyebrow: 'Libro · Edición publicada',
        titleStart: 'La clave de la ',
        titleAccent: 'vibración',
        subtitle: 'Conciencia, energía y creación consciente de la realidad',
        lead: '¿Alguna vez te preguntaste qué significa realmente que “todo vibre”? Lejos de fórmulas mágicas, este libro aterriza la vibración en lo cotidiano: en tus pensamientos repetidos, tus emociones diarias y las decisiones que tomas en automático.',
        ctaBuy: 'Comprar en Amazon →',
        ctaAuthor: 'Ver perfil de autor',
        synopsisEyebrow: 'Sinopsis y tesis central',
        synopsisTitle: 'La vibración más allá del discurso espiritual',
        synopsisParagraphs: [
          'Se habla de vibración, energía y universo todo el tiempo. Pero casi nunca se explica qué implica eso en la vida real: qué relación guarda con los patrones que repites, con la forma en que reaccionas bajo presión o con los resultados que vuelves a vivir una y otra vez.',
          'Si todo es energía en movimiento, entonces tu estado interno influye directamente en cómo percibes, interpretas y construyes tu realidad. No se trata de forzar un optimismo artificial ni de “vibrar alto” todo el tiempo, sino de comprender tu estado interno con honestidad.',
          'Esta obra propone observación, comprensión y coherencia entre lo que piensas, sientes y haces como base responsable para transformar tu experiencia desde adentro.',
        ],
        synopsisQuote:
          'No ofrece fórmulas rápidas ni soluciones mágicas. Propone comprensión, observación y consciencia.',
        forWhoEyebrow: 'Para quién es este libro',
        forWhoTitle: 'Una lectura pensada para quienes prefieren claridad',
        forWhoItems: [
          'Para quienes sienten que repiten los mismos estados internos y quieren comprender el porqué.',
          'Para quienes desean entender cómo funciona su energía más allá del cliché espiritual.',
          'Para quienes buscan una forma más consciente y serena de habitar su vida cotidiana.',
          'Para lectores que valoran el pensamiento honesto frente a las promesas instantáneas.',
        ],
        insideEyebrow: 'Qué encontrarás en sus páginas',
        insideTitle: 'Seis ejes temáticos esenciales',
        insideItems: [
          {
            num: '01',
            title: 'Vibración en la vida diaria',
            desc: 'Qué significa realmente la vibración y la frecuencia vibratoria aplicadas a tu experiencia concreta.',
          },
          {
            num: '02',
            title: 'Consciencia y universo',
            desc: 'Cómo el grado de atención y consciencia moldea la forma en que experimentas lo que te rodea.',
          },
          {
            num: '03',
            title: 'Pensamientos, emociones y resultados',
            desc: 'La relación práctica entre tus estados internos sostenidos, tus decisiones y tus hábitos.',
          },
          {
            num: '04',
            title: 'Más allá de “vibrar alto”',
            desc: 'Por qué reprimir el malestar no transforma nada y cómo escuchar tu estado interno sin juicio.',
          },
          {
            num: '05',
            title: 'Coherencia interna',
            desc: 'Cómo alinear progresivamente lo que piensas, lo que sientes y las acciones que eliges cada día.',
          },
          {
            num: '06',
            title: 'Transformación responsable',
            desc: 'Una mirada lúcida y realista para asumir tu papel en la construcción de tu propia experiencia.',
          },
        ],
        closingTitle: 'Empieza la lectura hoy',
        closingCopy:
          'Si alguna vez te preguntaste cómo influye tu estado interno en la realidad que vives, este libro puede ayudarte a verlo con mucha mayor claridad.',
        closingCta: 'Adquirir en Amazon →',
      },
      communityPage: {
        metaTitle: 'Comunidad — Percepción Universal | Da forma al próximo espacio',
        metaDescription:
          'Únete a la lista de espera de la comunidad de Percepción Universal y comparte qué formato y temas te gustaría explorar juntos.',
        eyebrow: 'Comunidad en construcción',
        titleStart: 'Pensar juntos, sin ',
        titleAccent: 'ruido.',
        lead: 'Antes de abrir las puertas queremos escuchar a quienes darán sentido a este espacio. Responde 4 pasos breves para ayudarnos a diseñarlo contigo y recibir acceso prioritario.',
        stepLabel: 'Paso',
        ofLabel: 'de',
        prev: '← Anterior',
        next: 'Siguiente →',
        submit: 'Enviar y unirme →',
        submitting: 'Enviando...',
        step1: {
          eyebrow: 'Intereses',
          title: '¿Qué es lo que más te interesa hacer en la comunidad?',
          hint: 'Puedes elegir una o varias opciones.',
          options: [
            'Clubes de lectura / debatir ensayos',
            'Preguntas y respuestas en directo',
            'Encuentros sobre espiritualidad práctica',
            'Recibir borradores y textos inéditos',
            'Acceso a talleres o dinámicas',
          ],
          errorRequired: 'Selecciona al menos una opción para continuar.',
        },
        step2: {
          eyebrow: 'Formato',
          title: '¿A través de qué formato prefieres participar?',
          hint: 'Elige la opción que mejor encaje con tu ritmo.',
          options: [
            'Grupo de lectura escrito / foro',
            'Directos o videollamadas',
            'Correo / newsletter',
            'Me es indiferente',
          ],
          errorRequired: 'Elige un formato preferido para continuar.',
        },
        step3: {
          eyebrow: 'Tu mirada',
          title: '¿Hay algún tema o pregunta que te gustaría que trabajemos juntos?',
          hint: 'Este paso es completamente opcional.',
          placeholder:
            'Escribe aquí una inquietud, libro, ensayo o pregunta sobre percepción, consciencia o espiritualidad práctica...',
          optionalTag: 'Opcional',
        },
        step4: {
          eyebrow: 'Contacto',
          title: '¿Dónde te avisamos cuando abramos?',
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
            'Debes aceptar la Política de Privacidad para poder enviar tu solicitud.',
        },
        success: {
          eyebrow: 'Solicitud recibida',
          title: 'Gracias por formar parte desde el principio.',
          message:
            'Hemos guardado tus respuestas y tu correo. Te avisaremos personalmente antes de abrir la comunidad de Percepción Universal.',
          backHome: 'Volver al inicio',
          goBlog: 'Explorar el blog →',
        },
        errorSubmit:
          'No se pudo enviar el formulario en este momento. Comprueba tu conexión o inténtalo de nuevo en unos instantes.',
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
              'Blog — Archivo de ensayos con destacado (/blog/)',
              'Sobre Erick Navarrete — Trayectoria y filosofía (/sobre-erick/)',
              'La Editorial — Manifiesto y tres pilares (/sobre-percepcion/)',
              'La clave de la vibración — Página dedicada del libro (/libros/la-clave-de-la-vibracion/)',
              'Comunidad — Formulario multi-paso (/comunidad/)',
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
      about: 'About',
      aboutErick: 'About Erick',
      aboutEditorial: 'The Editorial',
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
      { id: 'autor', label: 'Erick Navarrete', shortTitle: 'Author' },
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
      featuredLabel: 'Featured',
      previewLabel: 'Previewing',
      archiveCountLabel: 'essays',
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
      subtitle: 'Consciousness, energy, and conscious creation of reality',
      lead: 'Have you ever wondered what it really means that “everything vibrates”? Far from quick formulas, this book brings vibration down into daily life: your recurring thoughts, your emotions, and your automatic choices.',
      copy: 'It is not about “vibrating high” all the time, but about understanding how your inner state shapes how you perceive, react, and build your reality.',
      highlights: [
        'Vibration and frequency applied to everyday life.',
        'The real link between energy, thoughts, emotions, and outcomes.',
        'Coherence between what you think, feel, and do—from within.',
      ],
      cta: 'Buy now on Amazon →',
      coverAria: 'Buy La clave de la vibración on Amazon',
      coverAlt:
        'Book cover of La clave de la vibración: Consciousness, energy, and conscious creation of reality',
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
    author: {
      eyebrow: 'About the Author',
      titleStart: 'Erick ',
      titleAccent: 'Navarrete.',
      role: 'Author of La clave de la vibración · Creator of Percepción Universal',
      p1: 'I started Percepción Universal out of a simple curiosity: too often we live on autopilot, reacting to what we feel without pausing to notice the filter through which we interpret it.',
      p2: 'I write to organize those questions out loud—without dogma or empty promises—and turn ideas on consciousness, energy, and practical spirituality into clear words you can bring into everyday life.',
      ctaAuthor: 'Amazon Author Profile →',
      ctaSite: 'ericknavarrete.com →',
      isotipoAlt: 'Official Percepción Universal emblem alongside Erick Navarrete bio',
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
      exploreAboutErick: 'About Erick',
      exploreEditorial: 'The Editorial',
      exploreCommunity: 'Community',
      connectTitle: 'Connect',
      connectTiktok: 'TikTok',
      connectAmazon: 'Amazon Author',
      connectWaitlist: 'Join the community',
      legalTitle: 'Legal / Technical',
      legalPrivacy: 'Privacy Policy',
      legalNotice: 'Legal Notice',
      legalSitemap: 'Sitemap',
      rights: 'All rights reserved.',
      backToTop: 'Back to top',
      backToTopAria: 'Scroll back to top',
      designerPrefix: 'Website designed by',
      designerName: 'Erick',
    },
    pages: {
      aboutErick: {
        metaTitle: 'About Erick Navarrete — Author & Creator | Percepción Universal',
        metaDescription:
          'Meet Erick Navarrete, author of La clave de la vibración and founder of the independent editorial space Percepción Universal.',
        eyebrow: 'About the Author',
        titleStart: 'Erick ',
        titleAccent: 'Navarrete.',
        role: 'Author of La clave de la vibración · Creator of Percepción Universal',
        subtitle:
          'I write to ask better questions about how we perceive, what moves us on autopilot, and how to build a more honest relationship with reality.',
        portraitAlt:
          'Percepción Universal emblem — space reserved for Erick Navarrete portrait',
        portraitNote: 'Reserved space for editorial portrait [Replace with photo]',
        trajectoryEyebrow: 'My journey',
        trajectoryTitle: 'From quiet observation to writing in public',
        trajectory: [
          {
            period: 'Origin',
            heading: 'The question that sparked the project',
            body: '[Add your personal story here: the moment, city, or chapter where you first began questioning why two people experience the exact same reality differently.]',
          },
          {
            period: 'Exploration',
            heading: 'From private notes to clear prose',
            body: '[Share which readings, experiences, or disciplines shaped your perspective and why you chose to bring consciousness and energy into everyday language.]',
          },
          {
            period: 'Present',
            heading: 'Books, essays, and short-form video',
            body: '[Summarize your current chapter: releasing La clave de la vibración on Amazon, building the journal on percepcionuniversal.com, and shaping the community.]',
          },
        ],
        philosophyEyebrow: 'Writing philosophy',
        philosophyTitle: 'Writing to bring clarity to the lens',
        philosophyParagraphs: [
          'I do not write to echo motivational slogans or hand out sealed answers. I write because putting an inquiry into words helps separate what actually happened from the story the mind layered on top.',
          'Each essay in the blog aims to be a quiet pause against the noise: ideas on perception, attention, and practical spirituality expressed with honesty and restraint.',
        ],
        philosophyQuote:
          'A good question does not calm the rush—it restores the space to look again.',
        ctaBlog: 'Read essays on the blog →',
        tiktokEyebrow: 'On Video · @percepcionuniversal',
        tiktokTitleStart: 'Ideas are born in front of the ',
        tiktokTitleAccent: 'camera.',
        tiktokCopy:
          'Before turning into a long-form essay, many reflections begin as direct notes on TikTok. There I share brief questions on perception, focus, and daily consciousness to interrupt the scroll with something worth considering.',
        tiktokCta: `Follow ${SITE_DATA.tiktokHandle} on TikTok →`,
        linkEditorial: 'Explore The Editorial →',
        linkBook: 'View La clave de la vibración →',
        linkCommunity: 'Join the community →',
      },
      editorial: {
        metaTitle: 'The Editorial — Percepción Universal | Manifesto & Pillars',
        metaDescription:
          'Read the origin manifesto of Percepción Universal and explore its three editorial pillars: Perception, Consciousness, and Practical Spirituality.',
        eyebrow: 'The Editorial / Project',
        titleStart: 'About Percepción ',
        titleAccent: 'Universal.',
        subtitle:
          'An independent editorial space dedicated to exploring how we construct reality—without noise, dogma, or quick formulas.',
        manifestoEyebrow: 'Origin manifesto',
        manifestoTitle: 'Why this space exists',
        manifestoParagraphs: [
          'We live in an era saturated with instant answers, polarized takes, and thirty-second advice. Amid that volume, the ability to pause and notice what we are thinking—and why we react the way we do—has grown rare.',
          'Percepción Universal began as a calm counterweight: gathering essays, books, and video notes that bridge lucid analysis, daily observation, and grounded spirituality.',
          'We do not aim to persuade anyone into a doctrine or promise shortcuts. We offer clean language, honest questions, and readings that keep working quietly long after you close the tab.',
        ],
        manifestoQuote:
          'We do not see reality as it is; we see it as we interpret it.',
        pillarsEyebrow: 'Editorial architecture',
        pillarsTitle: 'The three pillars holding the work',
        pillars: [
          {
            num: '01',
            title: 'Perception',
            lead: 'The invisible filter through which we translate the world.',
            body: 'We explore how memory, emotional state, bias, and expectation turn a neutral fact into opposite experiences. Understanding perception helps stop mistaking interpretation for absolute truth.',
          },
          {
            num: '02',
            title: 'Consciousness',
            lead: 'Inhabiting what you think, feel, and do as it happens.',
            body: 'Consciousness is not a mystical state reserved for a few, but the concrete practice of reclaiming authorship over your attention—noticing autopilot early and choosing how you respond.',
          },
          {
            num: '03',
            title: 'Practical spirituality',
            lead: 'Profound concepts grounded in daily life.',
            body: 'We translate coherence, vibration, and presence into tangible decisions: how you speak to yourself, how you hold relationships, and what meaning you build amid uncertainty.',
          },
        ],
        nextStepsEyebrow: 'Keep exploring',
        nextStepsTitle: 'Other doors inside the editorial',
        linkAuthorTitle: 'About Erick Navarrete',
        linkAuthorDesc: 'The story behind the project, writing philosophy, and short-form video work.',
        linkBookTitle: 'La clave de la vibración',
        linkBookDesc: 'Consciousness, energy, and conscious creation of reality—the first published book.',
        linkCommunityTitle: 'Community',
        linkCommunityDesc: 'Help shape our upcoming space for shared reading, dialogue, and live sessions.',
      },
      bookLanding: {
        metaTitle:
          'La clave de la vibración — Book by Erick Navarrete | Percepción Universal',
        metaDescription:
          'Discover La clave de la vibración: consciousness, energy, and conscious creation of reality. Full synopsis, core themes, and Amazon link.',
        eyebrow: 'Book · Published Edition',
        titleStart: 'La clave de la ',
        titleAccent: 'vibración',
        subtitle: 'Consciousness, energy, and conscious creation of reality',
        lead: 'Have you ever wondered what it really means that “everything vibrates”? Far from magic formulas, this book grounds vibration in everyday life: your recurring thoughts, daily emotions, and automatic decisions.',
        ctaBuy: 'Buy on Amazon →',
        ctaAuthor: 'View author profile',
        synopsisEyebrow: 'Synopsis & core thesis',
        synopsisTitle: 'Vibration beyond spiritual cliché',
        synopsisParagraphs: [
          'Vibration, energy, and the universe are mentioned constantly—yet rarely explained in terms of daily life: how they connect to repeating patterns, how you react under pressure, or the outcomes you keep revisiting.',
          'If everything is energy in motion, then your internal state directly shapes how you perceive, interpret, and build your reality. The point is not forcing artificial positivity or “vibrating high” all day, but understanding your inner state honestly.',
          'This book proposes observation, comprehension, and coherence between thought, emotion, and action as a responsible foundation to transform your experience from within.',
        ],
        synopsisQuote:
          'No fast formulas or magic fixes—only comprehension, observation, and awareness.',
        forWhoEyebrow: 'Who this book is for',
        forWhoTitle: 'A read designed for those seeking clarity',
        forWhoItems: [
          'Those who notice repeating inner states and want to understand why they persist.',
          'Those wishing to understand energy beyond vague spiritual slogans.',
          'Those looking for a more conscious, calm way to inhabit everyday life.',
          'Readers who value honest inquiry over instant promises.',
        ],
        insideEyebrow: 'What you will find inside',
        insideTitle: 'Six essential thematic axes',
        insideItems: [
          {
            num: '01',
            title: 'Vibration in daily life',
            desc: 'What vibration and frequency genuinely mean when applied to concrete experience.',
          },
          {
            num: '02',
            title: 'Consciousness & the universe',
            desc: 'How attention and awareness shape the way you experience everything around you.',
          },
          {
            num: '03',
            title: 'Thoughts, emotions & outcomes',
            desc: 'The practical link between sustained internal states, choices, and habits.',
          },
          {
            num: '04',
            title: 'Beyond “vibrating high”',
            desc: 'Why suppressing discomfort transforms nothing and how to listen without judgment.',
          },
          {
            num: '05',
            title: 'Inner coherence',
            desc: 'Aligning what you think, what you feel, and what you actually do each day.',
          },
          {
            num: '06',
            title: 'Responsible transformation',
            desc: 'A grounded, realistic perspective on your role in shaping your own experience.',
          },
        ],
        closingTitle: 'Start reading today',
        closingCopy:
          'If you have ever wondered how your internal state influences the reality you live, this book offers a clearer path to seeing it.',
        closingCta: 'Get it on Amazon →',
      },
      communityPage: {
        metaTitle: 'Community — Percepción Universal | Shape the upcoming space',
        metaDescription:
          'Join the Percepción Universal community waitlist and share the formats and topics you would like to explore together.',
        eyebrow: 'Community in progress',
        titleStart: 'Thinking together, without ',
        titleAccent: 'noise.',
        lead: 'Before opening the doors, we want to hear from the readers who will give this space meaning. Complete 4 brief steps to help design it with us and receive priority access.',
        stepLabel: 'Step',
        ofLabel: 'of',
        prev: '← Back',
        next: 'Next →',
        submit: 'Submit & join →',
        submitting: 'Sending...',
        step1: {
          eyebrow: 'Interests',
          title: 'What are you most interested in doing inside the community?',
          hint: 'Select one or more options.',
          options: [
            'Book clubs / essay discussions',
            'Live Q&A sessions',
            'Gatherings on practical spirituality',
            'Early drafts and unpublished texts',
            'Workshops or guided exercises',
          ],
          errorRequired: 'Please select at least one option to continue.',
        },
        step2: {
          eyebrow: 'Format',
          title: 'Which format do you prefer for participating?',
          hint: 'Choose the rhythm that suits you best.',
          options: [
            'Written reading group / forum',
            'Live streams or video calls',
            'Email / newsletter',
            'No preference',
          ],
          errorRequired: 'Please choose a preferred format to continue.',
        },
        step3: {
          eyebrow: 'Your perspective',
          title: 'Is there a topic or question you would love us to explore together?',
          hint: 'This step is completely optional.',
          placeholder:
            'Share a question, book, essay idea, or theme around perception, consciousness, or practical spirituality...',
          optionalTag: 'Optional',
        },
        step4: {
          eyebrow: 'Contact',
          title: 'Where should we reach you when doors open?',
          nameLabel: 'Name',
          namePlaceholder: 'Your name',
          emailLabel: 'Email address',
          emailPlaceholder: 'you@email.com',
          consentPrefix: 'I have read and accept the ',
          consentLink: 'Privacy Policy',
          consentSuffix:
            ' and consent to Percepción Universal contacting me about the upcoming community.',
          errorName: 'Please enter your name.',
          errorEmail: 'Please enter a valid email address.',
          errorConsent:
            'You must accept the Privacy Policy before submitting your request.',
        },
        success: {
          eyebrow: 'Request received',
          title: 'Thank you for being here from the beginning.',
          message:
            'We have saved your preferences and email. We will reach out personally before opening the Percepción Universal community.',
          backHome: 'Back to home',
          goBlog: 'Explore the blog →',
        },
        errorSubmit:
          'We could not submit the form right now. Please check your connection or try again in a moment.',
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
              'Blog — Essay archive with featured stage (/blog/)',
              'About Erick Navarrete — Journey and philosophy (/sobre-erick/)',
              'The Editorial — Manifesto and three pillars (/sobre-percepcion/)',
              'La clave de la vibración — Dedicated book page (/libros/la-clave-de-la-vibracion/)',
              'Community — Multi-step form (/comunidad/)',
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
