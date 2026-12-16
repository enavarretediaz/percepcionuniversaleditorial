export type BookMotif =
  | 'espejo'
  | 'cuantico'
  | 'brujula'
  | 'ondas'
  | 'horizonte';

export interface ObraEditorial {
  id: string;
  numero: string;
  titulo: string;
  subtitulo: string;
  coleccion: string;
  ejeId: string;
  formato: string;
  paginas: string;
  dimensiones: string;
  sinopsis: string;
  citaContraportada: string;
  codigoGrafico: string;
  motif: BookMotif;
  coverBg: string;
  spineBg: string;
  foilColor: string;
  coverText: string;
}

export interface PrincipioManifiesto {
  index: number;
  numero: string;
  titulo: string;
  descripcion: string;
  diagramaTitulo: string;
  diagramaSubtitulo: string;
}

export interface EjeLectura {
  id: string;
  numero: string;
  titulo: string;
  subtitulo: string;
  descripcion: string;
  obrasIds: string[];
  nuanceDark: string;
  nuanceLight: string;
}

export interface ActoNav {
  id: string;
  romano: string;
  etiquetaNav: string;
  nombreActo: string;
  anguloObjetivo: number;
}

export const ACTOS_NAV: ActoNav[] = [
  {
    id: 'acto-1',
    romano: 'I',
    etiquetaNav: '01 · Portada',
    nombreActo: 'Portada',
    anguloObjetivo: 0,
  },
  {
    id: 'acto-2',
    romano: 'II',
    etiquetaNav: '02 · Manifiesto',
    nombreActo: 'Manifiesto',
    anguloObjetivo: 28,
  },
  {
    id: 'acto-3',
    romano: 'III',
    etiquetaNav: '03 · Obras',
    nombreActo: 'Lomo y Obras',
    anguloObjetivo: 90,
  },
  {
    id: 'acto-4',
    romano: 'IV',
    etiquetaNav: '04 · Ejes',
    nombreActo: 'Órbita Editorial',
    anguloObjetivo: 135,
  },
  {
    id: 'acto-5',
    romano: 'V',
    etiquetaNav: '05 · Autor',
    nombreActo: 'Contraportada',
    anguloObjetivo: 180,
  },
  {
    id: 'acto-6',
    romano: 'VI',
    etiquetaNav: '06 · Cierre',
    nombreActo: 'Vista Final',
    anguloObjetivo: 360,
  },
];

export const PRINCIPIOS_MANIFIESTO: PrincipioManifiesto[] = [
  {
    index: 0,
    numero: '01',
    titulo: 'Presencia antes que inercia',
    descripcion:
      'Volver al cuerpo, a la respiración y al ahora como el único lugar real donde se transforma la experiencia.',
    diagramaTitulo: 'EL UMBRAL DEL PRESENTE',
    diagramaSubtitulo: 'Cuerpo · Respiración · Atención viva',
  },
  {
    index: 1,
    numero: '02',
    titulo: 'Consciencia en lo cotidiano',
    descripcion:
      'Entender que el propósito, la calma y la coherencia se entrenan en la vida diaria, no lejos de ella.',
    diagramaTitulo: 'EL EJE COTIDIANO',
    diagramaSubtitulo: 'Coherencia · Quietud · Observación',
  },
  {
    index: 2,
    numero: '03',
    titulo: 'Vínculos y transformación',
    descripcion:
      'Mirar nuestras historias, nuestras heridas y los giros de la vida como espejos que nos ayudan a soltar el control y crecer.',
    diagramaTitulo: 'ESPEJOS DEL CAMINO',
    diagramaSubtitulo: 'Vínculo · Soltar el control · Verdad',
  },
];

export const OBRAS: ObraEditorial[] = [
  {
    id: 'amor-liquido',
    numero: '01',
    titulo: 'Amor líquido',
    subtitulo: 'Vínculos, libertad y entrega sin posesión',
    coleccion: 'Vínculos y Espejos',
    ejeId: 'vinculos-espejos',
    formato: 'Tapa dura en lino · Cosido editorial',
    paginas: '208 páginas',
    dimensiones: '14.5 × 21 cm',
    sinopsis:
      'Una historia íntima y desnuda sobre el amor que no se puede poseer ni retener, sino sentir y dejar fluir. A través de reencuentros, distancias, silencios y aprendizajes a lo largo de los años, explora cómo los vínculos funcionan como espejos de nuestras propias defensas, miedos y formas de amar.',
    citaContraportada:
      '«Amar sin pretender fijar el agua entre las manos: ahí comienza la libertad verdadera de todo encuentro.»',
    codigoGrafico: 'PU · SERIE I · EDICIÓN INTEGRAL',
    motif: 'espejo',
    coverBg: '#23201E',
    spineBg: '#191715',
    foilColor: '#D8C29D',
    coverText: '#F7F5F0',
  },
  {
    id: 'el-pensamiento-cuantico',
    numero: '02',
    titulo: 'El pensamiento cuántico',
    subtitulo: 'Observación, ruido mental y consciencia',
    coleccion: 'Observación y Mente',
    ejeId: 'observacion-mente',
    formato: 'Edición en tela editorial · Guardas de algodón',
    paginas: '232 páginas',
    dimensiones: '15 × 22 cm',
    sinopsis:
      'Un recorrido por la relación entre pensamiento, observación, tiempo y consciencia. Invita a cuestionar el ruido mental automático, entender cómo la atención moldea nuestra percepción y descubrir qué ocurre cuando pasamos de reaccionar a observar con presencia.',
    citaContraportada:
      '«Cuando observas el pensamiento sin identificarte con la inercia, la mente deja de ser ruido y se vuelve espacio.»',
    codigoGrafico: 'PU · SERIE II · EDICIÓN INTEGRAL',
    motif: 'cuantico',
    coverBg: '#1E232A',
    spineBg: '#15191F',
    foilColor: '#CED7E2',
    coverText: '#F4F6F9',
  },
  {
    id: 'proposito-universo-cuantico',
    numero: '03',
    titulo: 'El propósito en un Universo Cuántico',
    subtitulo: 'Intuición, caos y camino en movimiento',
    coleccion: 'Propósito e Intuición',
    ejeId: 'proposito-intuicion',
    formato: 'Tapa dura mate · Estampado en oro apagado',
    paginas: '248 páginas',
    dimensiones: '15 × 22 cm',
    sinopsis:
      'Una invitación a dejar atrás la parálisis de buscar "la decisión perfecta" o un destino cerrado. Con historias, ejercicios y miradas sobre el caos, la intuición y el cambio, propone construir el propio camino paso a paso en medio de la incertidumbre.',
    citaContraportada:
      '«El sentido no espera escondido al final del mapa: nace cada vez que das un paso honesto dentro de lo incierto.»',
    codigoGrafico: 'PU · SERIE III · EDICIÓN INTEGRAL',
    motif: 'brujula',
    coverBg: '#272520',
    spineBg: '#1C1A16',
    foilColor: '#E0CBA4',
    coverText: '#F8F5EE',
  },
  {
    id: 'la-clave-de-la-vibracion',
    numero: '04',
    titulo: 'La Clave de la Vibración',
    subtitulo: 'Coherencia, gratitud y respiración consciente',
    coleccion: 'Energía y Presencia',
    ejeId: 'energia-presencia',
    formato: 'Encuadernación flexible · Papel algodón 110 g',
    paginas: '216 páginas',
    dimensiones: '14.5 × 21 cm',
    sinopsis:
      'Un mapa práctico y honesto para sostener la energía en el día a día, incluso cuando el contexto aprieta. Aborda la coherencia entre pensamiento, emoción y cuerpo, la gratitud como entrenamiento cotidiano y la respiración consciente como ancla para volver al presente.',
    citaContraportada:
      '«Sostener el estado interior no es negar la tormenta, sino recordar el pulso tranquilo que siempre respira debajo.»',
    codigoGrafico: 'PU · SERIE IV · EDICIÓN INTEGRAL',
    motif: 'ondas',
    coverBg: '#222825',
    spineBg: '#181D1B',
    foilColor: '#C9D6CA',
    coverText: '#F4F6F3',
  },
  {
    id: 'todo-lo-que-permanece',
    numero: '05',
    titulo: 'Todo lo que permanece',
    subtitulo: 'Fragilidad, memoria y reconstrucción interior',
    coleccion: 'Vínculos y Espejos',
    ejeId: 'vinculos-espejos',
    formato: 'Edición de colección · Lomo entelado',
    paginas: '224 páginas',
    dimensiones: '14.5 × 21 cm',
    sinopsis:
      'Un relato profundo sobre el quiebre, la fragilidad, la memoria y la reconstrucción personal tras un punto de inflexión. A través de los vínculos, la escritura y el silencio, muestra cómo lo esencial se reordena cuando dejamos de vivir de espaldas a lo que sentimos.',
    citaContraportada:
      '«Cuando cae lo que sosteníamos por costumbre, queda al descubierto lo único que nunca dejó de ser verdadero.»',
    codigoGrafico: 'PU · SERIE V · EDICIÓN INTEGRAL',
    motif: 'horizonte',
    coverBg: '#272122',
    spineBg: '#1C1718',
    foilColor: '#DFC7C1',
    coverText: '#F9F4F3',
  },
];

export const EJES_LECTURA: EjeLectura[] = [
  {
    id: 'vinculos-espejos',
    numero: '01',
    titulo: 'Vínculos y Espejos',
    subtitulo: 'Amar, soltar y reconstruirse',
    descripcion:
      'Obras que miran nuestras relaciones, memorias y quiebres con lucidez emocional, entendiendo cada encuentro como una invitación a soltar el control.',
    obrasIds: ['amor-liquido', 'todo-lo-que-permanece'],
    nuanceDark: '#DFC7C1',
    nuanceLight: '#7E544C',
  },
  {
    id: 'observacion-mente',
    numero: '02',
    titulo: 'Observación y Mente',
    subtitulo: 'Consciencia cuántica y atención',
    descripcion:
      'Exploraciones sobre el ruido mental automático, la percepción del tiempo y el giro interior que ocurre al pasar de la reacción a la observación serena.',
    obrasIds: ['el-pensamiento-cuantico'],
    nuanceDark: '#CED7E2',
    nuanceLight: '#42566B',
  },
  {
    id: 'proposito-intuicion',
    numero: '03',
    titulo: 'Propósito e Intuición',
    subtitulo: 'Caminar entre la incertidumbre',
    descripcion:
      'Reflexiones y herramientas para abandonar la parálisis de la certeza absoluta y abrir paso a decisiones vivas guiadas por la intuición.',
    obrasIds: ['proposito-universo-cuantico'],
    nuanceDark: '#D8C29D',
    nuanceLight: '#82673E',
  },
  {
    id: 'energia-presencia',
    numero: '04',
    titulo: 'Energía y Presencia',
    subtitulo: 'Vibración y coherencia cotidiana',
    descripcion:
      'Mapas prácticos para habitar el cuerpo, entrenar la gratitud real y volver a la respiración consciente cuando la vida diaria exige templanza.',
    obrasIds: ['la-clave-de-la-vibracion'],
    nuanceDark: '#C9D6CA',
    nuanceLight: '#47614B',
  },
];
