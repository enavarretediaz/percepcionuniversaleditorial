import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowUpRight,
  BookOpen,
  Check,
  Copy,
  Mail,
  Menu,
  Moon,
  Pause,
  Play,
  RotateCcw,
  Sun,
  X,
} from 'lucide-react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import {
  ACTOS_NAV,
  EJES_LECTURA,
  OBRAS,
  PRINCIPIOS_MANIFIESTO,
  type ObraEditorial,
} from './data/editorial';
import { ObraMotifSvg, SolarEyeEmblem } from './components/BrandEmblem';
import { MasterBookCanvas } from './components/MasterBookCanvas';
import { ObraModal } from './components/ObraModal';
import { ContactoModal } from './components/ContactoModal';

type ThemeMode = 'dark' | 'light';

interface EditorialPanelProps {
  children: React.ReactNode;
  className?: string;
}

const EditorialPanel: React.FC<EditorialPanelProps> = ({
  children,
  className = '',
}) => {
  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = `${((e.clientX - rect.left) / Math.max(rect.width, 1)) * 100}%`;
    const y = `${((e.clientY - rect.top) / Math.max(rect.height, 1)) * 100}%`;
    e.currentTarget.style.setProperty('--mx', x);
    e.currentTarget.style.setProperty('--my', y);
  };

  return (
    <div
      onPointerMove={handlePointerMove}
      className={`pu-spotlight-panel pointer-events-auto border border-[var(--pu-border)] p-7 sm:p-10 lg:p-12 transition-colors duration-300 ${className}`}
      style={{
        backgroundColor: 'var(--pu-panel)',
        boxShadow: 'var(--pu-shadow-panel)',
      }}
    >
      {children}
    </div>
  );
};

export default function App() {
  const [theme, setTheme] = useState<ThemeMode>('dark');
  const [activeObra, setActiveObra] = useState<ObraEditorial>(OBRAS[0]);
  const [activeManifestoPage, setActiveManifestoPage] = useState<number | null>(
    null
  );
  const [activeEjeId, setActiveEjeId] = useState<string>(EJES_LECTURA[0].id);
  const [motionPaused, setMotionPaused] = useState(false);
  const [resetSignal, setResetSignal] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [modalObra, setModalObra] = useState<ObraEditorial | null>(null);
  const [contactoOpen, setContactoOpen] = useState(false);
  const [contactoAsunto, setContactoAsunto] = useState('Consulta editorial');
  const [correoCopiadoFooter, setCorreoCopiadoFooter] = useState(false);

  // Live telemetry from 3D stage
  const [bookAngleDeg, setBookAngleDeg] = useState(0);
  const [currentActIndex, setCurrentActIndex] = useState(0);

  const progressBarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.setAttribute(
      'data-motion',
      motionPaused ? 'paused' : 'active'
    );
  }, [motionPaused]);

  // Top scroll progress bar + masked headline reveals
  useEffect(() => {
    const updateProgress = () => {
      if (!progressBarRef.current) return;
      const maxScroll = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1
      );
      const pct = Math.min(Math.max(window.scrollY / maxScroll, 0), 1);
      progressBarRef.current.style.transform = `scaleX(${pct})`;
    };

    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress, { passive: true });

    const reveals = Array.from(
      document.querySelectorAll<HTMLElement>('.pu-mask-reveal')
    );
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReduced || !('IntersectionObserver' in window)) {
      reveals.forEach((el) => el.setAttribute('data-visible', 'true'));
      return () => {
        window.removeEventListener('scroll', updateProgress);
        window.removeEventListener('resize', updateProgress);
      };
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.setAttribute('data-visible', 'true');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14 }
    );
    reveals.forEach((el) => observer.observe(el));

    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
      observer.disconnect();
    };
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const scrollToAct = (id: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectObra = (obra: ObraEditorial) => {
    setActiveObra(obra);
    setActiveEjeId(obra.ejeId);
  };

  const copiarCorreoFooter = async () => {
    try {
      await navigator.clipboard.writeText('enavarretediaz@gmail.com');
      setCorreoCopiadoFooter(true);
      window.setTimeout(() => setCorreoCopiadoFooter(false), 2400);
    } catch {
      setCorreoCopiadoFooter(false);
    }
  };

  const activeEje =
    EJES_LECTURA.find((e) => e.id === activeEjeId) || EJES_LECTURA[0];
  const ejeObras = OBRAS.filter((o) => activeEje.obrasIds.includes(o.id));
  const ejeNuance =
    theme === 'dark' ? activeEje.nuanceDark : activeEje.nuanceLight;

  return (
    <MotionConfig reducedMotion={motionPaused ? 'always' : 'user'}>
      <div className="relative min-h-screen bg-[var(--pu-bg)] text-[var(--pu-ink)]">
        {/* ESCENARIO 3D PERSISTENTE A PANTALLA COMPLETA */}
        <MasterBookCanvas
          theme={theme}
          activeObra={activeObra}
          activeManifestoPage={activeManifestoPage}
          motionPaused={motionPaused}
          resetSignal={resetSignal}
          onTelemetryChange={(deg, actIdx) => {
            setBookAngleDeg(deg);
            setCurrentActIndex(actIdx);
          }}
        />

        {/* BARRA SUPERIOR CONTINUA DE PROGRESO */}
        <div
          className="pointer-events-none fixed top-0 left-0 right-0 z-50 h-[2px] bg-transparent"
          aria-hidden="true"
        >
          <div
            ref={progressBarRef}
            className="h-full w-full origin-left bg-[var(--pu-accent)]"
            style={{ transform: 'scaleX(0)' }}
          />
        </div>

        {/* CABECERA FIJA MINIMALISTA */}
        <header
          className="fixed top-0 left-0 right-0 z-40 border-b border-[var(--pu-border)] transition-colors duration-300"
          style={{ backgroundColor: 'var(--pu-header-bg)' }}
        >
          <div className="mx-auto flex h-16 sm:h-[70px] max-w-[1440px] items-center justify-between gap-6 px-5 sm:px-10">
            {/* Zona 1: Marca PU. · PERCEPCIÓN UNIVERSAL */}
            <a
              href="#acto-1"
              onClick={(e) => {
                e.preventDefault();
                scrollToAct('acto-1');
              }}
              className="inline-flex items-center gap-3 text-[var(--pu-ink-strong)] whitespace-nowrap shrink-0"
            >
              <SolarEyeEmblem size={28} className="text-[var(--pu-accent)]" />
              <span className="text-xs sm:text-sm font-bold tracking-[0.18em] uppercase">
                PU. · PERCEPCIÓN UNIVERSAL
              </span>
            </a>

            {/* Zona 2: Enlaces de los 6 actos */}
            <nav
              aria-label="Navegación por actos"
              className="hidden xl:flex items-center gap-6 text-[11px] font-bold tracking-[0.14em] uppercase text-[var(--pu-ink-secondary)]"
            >
              {ACTOS_NAV.map((acto, idx) => (
                <a
                  key={acto.id}
                  href={`#${acto.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToAct(acto.id);
                  }}
                  data-active={currentActIndex === idx ? 'true' : 'false'}
                  className="nav-underline py-1 hover:text-[var(--pu-ink-strong)] transition-colors whitespace-nowrap shrink-0"
                >
                  {acto.etiquetaNav}
                </a>
              ))}
            </nav>

            {/* Zona 3: Conmutador de tema (#191919 / #FFFFFF) + menú móvil */}
            <div className="flex items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={toggleTheme}
                aria-label={
                  theme === 'dark'
                    ? 'Cambiar a modo claro (#FFFFFF)'
                    : 'Cambiar a modo oscuro (#191919)'
                }
                className="pu-magnetic inline-flex items-center gap-2 border border-[var(--pu-border)] bg-[var(--pu-panel-solid)] px-3.5 py-2 text-[11px] font-bold tracking-[0.13em] uppercase text-[var(--pu-ink-strong)] hover:border-[var(--pu-accent)] cursor-pointer whitespace-nowrap shrink-0"
              >
                {theme === 'dark' ? (
                  <>
                    <Sun
                      className="h-3.5 w-3.5 text-[var(--pu-accent)]"
                      aria-hidden="true"
                    />
                    <span className="hidden sm:inline">Oscuro · #191919</span>
                  </>
                ) : (
                  <>
                    <Moon
                      className="h-3.5 w-3.5 text-[var(--pu-accent)]"
                      aria-hidden="true"
                    />
                    <span className="hidden sm:inline">Claro · #FFFFFF</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => setMobileMenuOpen((v) => !v)}
                aria-expanded={mobileMenuOpen}
                aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
                className="xl:hidden inline-flex h-10 w-10 items-center justify-center border border-[var(--pu-border)] text-[var(--pu-ink-strong)] cursor-pointer"
              >
                {mobileMenuOpen ? (
                  <X className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Menu className="h-4 w-4" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>

          {/* Drawer móvil / tablet */}
          <AnimatePresence>
            {mobileMenuOpen && (
              <motion.nav
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                aria-label="Menú por actos"
                className="xl:hidden overflow-hidden border-t border-[var(--pu-border)] bg-[var(--pu-bg)] px-6 py-5 flex flex-col gap-3"
              >
                {ACTOS_NAV.map((acto) => (
                  <a
                    key={acto.id}
                    href={`#${acto.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToAct(acto.id);
                    }}
                    className="py-2 text-xs font-bold tracking-[0.16em] uppercase text-[var(--pu-ink-strong)] border-b border-[var(--pu-border)]"
                  >
                    {acto.etiquetaNav}
                  </a>
                ))}
              </motion.nav>
            )}
          </AnimatePresence>
        </header>

        {/* INDICADOR LATERAL DERECHO DE PROGRESO POR ACTOS */}
        <aside
          aria-label="Progreso por actos"
          className="pointer-events-auto fixed right-5 top-1/2 -translate-y-1/2 z-30 hidden md:flex flex-col items-end gap-3"
        >
          {ACTOS_NAV.map((acto, idx) => {
            const isCurrent = currentActIndex === idx;
            return (
              <button
                key={acto.id}
                type="button"
                onClick={() => scrollToAct(acto.id)}
                className="group flex items-center gap-2.5 text-right cursor-pointer py-0.5"
                aria-label={`Ir a ${acto.etiquetaNav}`}
              >
                <span
                  className={`text-[10px] font-bold tracking-[0.18em] uppercase transition-opacity duration-200 ${
                    isCurrent
                      ? 'opacity-100 text-[var(--pu-accent)]'
                      : 'opacity-0 group-hover:opacity-80 text-[var(--pu-ink-secondary)]'
                  }`}
                >
                  {acto.romano} · {acto.nombreActo}
                </span>
                <span
                  className={`block h-[1px] transition-all duration-300 ${
                    isCurrent
                      ? 'w-7 bg-[var(--pu-accent)]'
                      : 'w-3 bg-[var(--pu-border-strong)] group-hover:w-5'
                  }`}
                />
              </button>
            );
          })}
        </aside>

        {/* TELEMETRÍA DISCRETA DEL ÁNGULO 3D + CONTROLES FLOTANTES */}
        <div className="pointer-events-none fixed bottom-5 left-5 right-5 sm:left-10 sm:right-10 z-30 flex flex-wrap items-center justify-between gap-3">
          <div
            className="pointer-events-auto inline-flex items-center gap-3 border border-[var(--pu-border)] px-3.5 py-2 text-[10px] font-bold tracking-[0.16em] uppercase text-[var(--pu-ink-muted)]"
            style={{ backgroundColor: 'var(--pu-panel)' }}
          >
            <span className="text-[var(--pu-accent)]">
              Acto {ACTOS_NAV[currentActIndex]?.romano || 'I'}
            </span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums text-[var(--pu-ink-strong)]">
              Ángulo {String(bookAngleDeg).padStart(3, '0')}°
            </span>
            <span className="hidden sm:inline" aria-hidden="true">
              ·
            </span>
            <AnimatePresence mode="wait">
              <motion.span
                key={activeObra.id}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.22 }}
                className="hidden sm:inline truncate max-w-[180px]"
              >
                {activeObra.titulo}
              </motion.span>
            </AnimatePresence>
          </div>

          <div className="pointer-events-auto flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setResetSignal((n) => n + 1);
                setActiveManifestoPage(null);
              }}
              className="pu-magnetic inline-flex items-center gap-1.5 border border-[var(--pu-border)] px-3 py-2 text-[10px] font-bold tracking-[0.14em] uppercase text-[var(--pu-ink-secondary)] hover:text-[var(--pu-ink-strong)] hover:border-[var(--pu-border-strong)] cursor-pointer whitespace-nowrap"
              style={{ backgroundColor: 'var(--pu-panel)' }}
            >
              <RotateCcw className="h-3 w-3" aria-hidden="true" />
              <span>Restablecer 3D</span>
            </button>

            <button
              type="button"
              onClick={() => setMotionPaused((p) => !p)}
              aria-pressed={motionPaused}
              className="pu-magnetic inline-flex items-center gap-1.5 border border-[var(--pu-border)] px-3 py-2 text-[10px] font-bold tracking-[0.14em] uppercase text-[var(--pu-ink-secondary)] hover:text-[var(--pu-ink-strong)] hover:border-[var(--pu-border-strong)] cursor-pointer whitespace-nowrap"
              style={{ backgroundColor: 'var(--pu-panel)' }}
            >
              {motionPaused ? (
                <>
                  <Play className="h-3 w-3" aria-hidden="true" />
                  <span>Reanudar</span>
                </>
              ) : (
                <>
                  <Pause className="h-3 w-3" aria-hidden="true" />
                  <span>Pausar</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* RECORRIDO NARRATIVO EN 6 ACTOS SOBRE EL ESCENARIO 3D */}
        <main
          id="scroll-story-container"
          className="relative z-10 pointer-events-none"
        >
          {/* ACTO I — PORTADA */}
          <section
            id="acto-1"
            className="min-h-[100svh] flex items-center pt-24 pb-20 px-5 sm:px-10"
          >
            <div className="mx-auto w-full max-w-[1440px]">
              <EditorialPanel className="max-w-xl">
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  className="flex items-center gap-3 text-[11px] font-bold tracking-[0.22em] uppercase text-[var(--pu-accent)]"
                >
                  <SolarEyeEmblem size={26} animate />
                  <span>ACTO I · PORTADA</span>
                </motion.div>

                <motion.h1
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.72,
                    delay: 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="mt-6 text-balance text-3xl sm:text-5xl lg:text-[3.35rem] font-black tracking-[-0.025em] leading-[1.04] text-[var(--pu-ink-strong)]"
                >
                  Lecturas para habitar el presente y expandir la consciencia.
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.72,
                    delay: 0.16,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="mt-6 text-base sm:text-lg font-light leading-relaxed text-[var(--pu-ink-secondary)]"
                >
                  Percepción Universal es un espacio editorial dedicado a explorar la relación entre mente, emoción, vínculo y realidad. Libros que invitan a observar lo que pasa por dentro, soltar el piloto automático y vivir con mayor claridad.
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.68,
                    delay: 0.24,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="mt-8 flex flex-wrap items-center gap-4"
                >
                  <button
                    type="button"
                    onClick={() => scrollToAct('acto-3')}
                    className="pu-magnetic inline-flex items-center gap-2.5 bg-[var(--pu-ink-strong)] px-6 py-3.5 text-xs font-bold tracking-[0.16em] uppercase text-[var(--pu-bg)] hover:bg-[var(--pu-accent)] hover:text-[#191919] cursor-pointer whitespace-nowrap"
                  >
                    <span>Explorar las obras</span>
                    <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={() => scrollToAct('acto-2')}
                    className="pu-magnetic inline-flex items-center gap-2 border border-[var(--pu-border-strong)] px-5 py-3.5 text-xs font-bold tracking-[0.16em] uppercase text-[var(--pu-ink-strong)] hover:border-[var(--pu-accent)] hover:text-[var(--pu-accent)] cursor-pointer whitespace-nowrap"
                  >
                    <span>Leer el manifiesto</span>
                  </button>
                </motion.div>

                <p className="mt-7 pt-5 border-t border-[var(--pu-border)] text-[11px] font-bold tracking-[0.14em] uppercase text-[var(--pu-ink-muted)]">
                  Arrastra el libro 3D en cualquier momento · Edición activa:{' '}
                  {activeObra.titulo}
                </p>
              </EditorialPanel>
            </div>
          </section>

          {/* ACTO II — MANIFIESTO EDITORIAL (APERTURA DE PÁGINAS 3D) */}
          <section
            id="acto-2"
            className="min-h-[125svh] flex items-center py-28 px-5 sm:px-10"
          >
            <div className="mx-auto w-full max-w-[1440px]">
              <EditorialPanel className="max-w-2xl">
                <span className="block text-[11px] font-bold tracking-[0.22em] uppercase text-[var(--pu-accent)]">
                  ACTO II · MANIFIESTO EDITORIAL
                </span>

                <h2 className="pu-mask-reveal mt-5 text-balance text-2xl sm:text-4xl lg:text-[2.65rem] font-black tracking-[-0.02em] leading-[1.08] text-[var(--pu-ink-strong)]">
                  No se trata de escapar del mundo, sino de aprender a mirarlo distinto
                </h2>

                <div
                  className="pu-mask-reveal mt-6 space-y-4 text-sm sm:text-base font-light leading-relaxed text-[var(--pu-ink-secondary)]"
                  style={{ '--reveal-delay': '100ms' } as React.CSSProperties}
                >
                  <p>
                    En Percepción Universal entendemos la escritura como un puente entre la experiencia humana real y una mirada más amplia de la existencia. Creemos que los grandes cambios no nacen de fórmulas mágicas ni de promesas lejanas, sino de la atención puesta en lo cotidiano: en cómo pensamos, cómo sentimos, cómo amamos y cómo habitamos cada instante.
                  </p>
                  <p>
                    Nuestros textos cruzan introspección, filosofía, vínculos, tiempo, energía y conciencia desde un lugar honesto y cercano. No buscan darte respuestas cerradas, sino abrir preguntas que te devuelvan a tu propio eje.
                  </p>
                </div>

                {/* Tres principios interactivos que voltean las 3 páginas interiores 3D */}
                <div className="mt-8 pt-7 border-t border-[var(--pu-border)] space-y-3">
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-[11px] font-bold tracking-[0.18em] uppercase text-[var(--pu-ink-muted)]">
                      Hojear los tres principios en el libro 3D
                    </span>
                    {activeManifestoPage !== null && (
                      <button
                        type="button"
                        onClick={() => setActiveManifestoPage(null)}
                        className="text-[11px] font-bold tracking-[0.14em] uppercase text-[var(--pu-accent)] hover:underline cursor-pointer"
                      >
                        Sincronizar con scroll
                      </button>
                    )}
                  </div>

                  <div className="space-y-2.5">
                    {PRINCIPIOS_MANIFIESTO.map((p) => {
                      const selected = activeManifestoPage === p.index;
                      return (
                        <button
                          key={p.numero}
                          type="button"
                          onClick={() => setActiveManifestoPage(p.index)}
                          className="relative w-full text-left border border-[var(--pu-border)] p-4 transition-colors duration-200 cursor-pointer hover:border-[var(--pu-border-strong)]"
                        >
                          {selected && (
                            <motion.div
                              layoutId="manifesto-active-highlight"
                              transition={{
                                type: 'spring',
                                stiffness: 320,
                                damping: 32,
                              }}
                              className="pointer-events-none absolute inset-0 border border-[var(--pu-accent)] bg-[var(--pu-accent-soft)]"
                            />
                          )}
                          <div className="relative z-10 flex items-center justify-between gap-3">
                            <span className="text-xs font-bold tracking-[0.14em] uppercase text-[var(--pu-ink-strong)]">
                              <span className="text-[var(--pu-accent)] tabular-nums mr-2">
                                {p.numero}
                              </span>
                              {p.titulo}
                            </span>
                            <span className="text-[10px] font-bold tracking-[0.14em] uppercase text-[var(--pu-ink-muted)] whitespace-nowrap">
                              {selected ? 'Página abierta' : 'Voltear página'}
                            </span>
                          </div>
                          <p className="relative z-10 mt-2 text-xs sm:text-sm leading-relaxed text-[var(--pu-ink-secondary)]">
                            {p.descripcion}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </EditorialPanel>
            </div>
          </section>

          {/* ACTO III — DISEÑO DEL LOMO (90°) & CATÁLOGO EN VIVO (PANEL A LA DERECHA) */}
          <section
            id="acto-3"
            className="min-h-[125svh] flex items-center py-28 px-5 sm:px-10"
          >
            <div className="mx-auto w-full max-w-[1440px] flex justify-end">
              <EditorialPanel className="w-full max-w-2xl">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="text-[11px] font-bold tracking-[0.22em] uppercase text-[var(--pu-accent)]">
                    ACTO III · LOMO Y CATÁLOGO DE OBRAS
                  </span>
                  <span className="text-[11px] font-bold tracking-[0.14em] uppercase text-[var(--pu-ink-muted)]">
                    5 ediciones · Cambio 3D en vivo
                  </span>
                </div>

                <h2 className="pu-mask-reveal mt-5 text-balance text-2xl sm:text-4xl font-black tracking-[-0.02em] leading-[1.08] text-[var(--pu-ink-strong)]">
                  Cinco obras para vestir el libro y explorar por dentro.
                </h2>

                <p
                  className="pu-mask-reveal mt-3 text-sm leading-relaxed text-[var(--pu-ink-secondary)]"
                  style={{ '--reveal-delay': '90ms' } as React.CSSProperties}
                >
                  Selecciona cualquier título para transformar en tiempo real la portada, el lomo y la contraportada del volumen 3D, o abre su ficha completa.
                </p>

                <div className="mt-7 divide-y divide-[var(--pu-border)] border-y border-[var(--pu-border)]">
                  {OBRAS.map((obra) => {
                    const isActive = obra.id === activeObra.id;
                    return (
                      <div key={obra.id} className="relative py-4 sm:py-5">
                        {isActive && (
                          <motion.div
                            layoutId="obra-active-bg"
                            transition={{
                              type: 'spring',
                              stiffness: 300,
                              damping: 32,
                            }}
                            className="pointer-events-none absolute inset-y-0 -inset-x-3 bg-[var(--pu-accent-soft)]"
                          />
                        )}
                        <div className="relative z-10 flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                          <button
                            type="button"
                            onClick={() => handleSelectObra(obra)}
                            className="text-left flex-1 cursor-pointer group"
                          >
                            <div className="flex items-center gap-2.5 text-[11px] font-bold tracking-[0.16em] uppercase text-[var(--pu-ink-muted)]">
                              <span className="tabular-nums text-[var(--pu-accent)]">
                                {obra.numero}
                              </span>
                              <span aria-hidden="true">·</span>
                              <span>{obra.coleccion}</span>
                              {isActive && (
                                <>
                                  <span aria-hidden="true">·</span>
                                  <span className="text-[var(--pu-ink-strong)]">
                                    En escena 3D
                                  </span>
                                </>
                              )}
                            </div>
                            <h3 className="mt-1.5 text-lg sm:text-xl font-bold tracking-[-0.015em] text-[var(--pu-ink-strong)] group-hover:text-[var(--pu-accent)] transition-colors">
                              {obra.titulo}
                            </h3>
                            <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-[var(--pu-ink-secondary)]">
                              {obra.sinopsis}
                            </p>
                          </button>

                          <div className="flex sm:flex-col items-center sm:items-end gap-2 shrink-0 pt-1">
                            <button
                              type="button"
                              onClick={() => {
                                handleSelectObra(obra);
                                setModalObra(obra);
                              }}
                              className="pu-magnetic inline-flex items-center gap-1.5 border border-[var(--pu-border-strong)] px-3 py-2 text-[10px] font-bold tracking-[0.14em] uppercase text-[var(--pu-ink-strong)] hover:border-[var(--pu-accent)] hover:text-[var(--pu-accent)] cursor-pointer whitespace-nowrap"
                            >
                              <BookOpen
                                className="h-3 w-3"
                                aria-hidden="true"
                              />
                              <span>Leer ficha</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </EditorialPanel>
            </div>
          </section>

          {/* ACTO IV — PERSPECTIVA ORBITAL Y EJES DE LECTURA */}
          <section
            id="acto-4"
            className="min-h-[115svh] flex items-center py-28 px-5 sm:px-10"
          >
            <div className="mx-auto w-full max-w-[1440px]">
              <EditorialPanel className="max-w-2xl">
                <span className="block text-[11px] font-bold tracking-[0.22em] uppercase text-[var(--pu-accent)]">
                  ACTO IV · ÓRBITA EDITORIAL Y EJES DE LECTURA
                </span>

                <h2 className="pu-mask-reveal mt-5 text-balance text-2xl sm:text-4xl font-black tracking-[-0.02em] leading-[1.08] text-[var(--pu-ink-strong)]">
                  Territorios temáticos que orbitan una misma pregunta.
                </h2>

                {/* Tabs de los 4 ejes */}
                <div className="mt-7 grid grid-cols-2 gap-2">
                  {EJES_LECTURA.map((eje) => {
                    const selected = eje.id === activeEje.id;
                    return (
                      <button
                        key={eje.id}
                        type="button"
                        onClick={() => {
                          setActiveEjeId(eje.id);
                          const firstObra = OBRAS.find(
                            (o) => o.id === eje.obrasIds[0]
                          );
                          if (firstObra) setActiveObra(firstObra);
                        }}
                        className="relative text-left border border-[var(--pu-border)] p-3.5 transition-colors duration-200 cursor-pointer hover:border-[var(--pu-border-strong)]"
                      >
                        {selected && (
                          <motion.div
                            layoutId="eje-active-highlight"
                            transition={{
                              type: 'spring',
                              stiffness: 340,
                              damping: 34,
                            }}
                            className="pointer-events-none absolute inset-0 border border-[var(--pu-accent)] bg-[var(--pu-accent-soft)]"
                          />
                        )}
                        <span className="relative z-10 block text-[10px] font-bold tracking-[0.18em] uppercase text-[var(--pu-accent)] tabular-nums">
                          Eje {eje.numero}
                        </span>
                        <span className="relative z-10 mt-1 block text-xs sm:text-sm font-bold text-[var(--pu-ink-strong)] truncate">
                          {eje.titulo}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Detalle del eje seleccionado + obras vinculadas */}
                <div className="mt-6 pt-6 border-t border-[var(--pu-border)]">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeEje.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{
                        duration: 0.28,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="space-y-4"
                    >
                      <div className="flex items-center justify-between gap-4">
                        <div
                          className="flex flex-wrap items-center gap-3 text-xs font-bold tracking-[0.16em] uppercase"
                          style={{ color: ejeNuance }}
                        >
                          <span>{activeEje.titulo}</span>
                          <span aria-hidden="true">·</span>
                          <span className="text-[var(--pu-ink-muted)]">
                            {activeEje.subtitulo}
                          </span>
                        </div>
                        <ObraMotifSvg
                          motif={ejeObras[0]?.motif || 'espejo'}
                          size={34}
                          className="text-[var(--pu-accent)] opacity-80 shrink-0"
                        />
                      </div>

                      <p className="text-sm sm:text-base font-light leading-relaxed text-[var(--pu-ink-secondary)]">
                        {activeEje.descripcion}
                      </p>

                      <div className="pt-2 space-y-2">
                        <span className="block text-[10px] font-bold tracking-[0.18em] uppercase text-[var(--pu-ink-muted)]">
                          Obras vinculadas a este eje
                        </span>
                        <div className="flex flex-wrap gap-2.5">
                          {ejeObras.map((obra) => (
                            <button
                              key={obra.id}
                              type="button"
                              onClick={() => {
                                handleSelectObra(obra);
                                setModalObra(obra);
                              }}
                              className="pu-magnetic inline-flex items-center gap-2 border border-[var(--pu-border-strong)] px-3.5 py-2 text-xs font-bold text-[var(--pu-ink-strong)] hover:border-[var(--pu-accent)] hover:text-[var(--pu-accent)] cursor-pointer whitespace-nowrap"
                            >
                              <span>{obra.titulo}</span>
                              <ArrowUpRight
                                className="h-3.5 w-3.5"
                                aria-hidden="true"
                              />
                            </button>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </EditorialPanel>
            </div>
          </section>

          {/* ACTO V — CONTRAPORTADA (180°) & SOBRE EL AUTOR Y EL PROYECTO */}
          <section
            id="acto-5"
            className="min-h-[115svh] flex items-center py-28 px-5 sm:px-10"
          >
            <div className="mx-auto w-full max-w-[1440px]">
              <EditorialPanel className="max-w-xl">
                <span className="block text-[11px] font-bold tracking-[0.22em] uppercase text-[var(--pu-accent)]">
                  ACTO V · SOBRE EL AUTOR Y EL PROYECTO
                </span>

                <h2 className="pu-mask-reveal mt-5 text-balance text-3xl sm:text-4xl lg:text-5xl font-black tracking-[-0.025em] leading-[1.06] text-[var(--pu-ink-strong)]">
                  La voz detrás de los textos
                </h2>

                <p
                  className="pu-mask-reveal mt-6 text-base sm:text-lg font-light leading-relaxed text-[var(--pu-ink-secondary)]"
                  style={{ '--reveal-delay': '100ms' } as React.CSSProperties}
                >
                  Las obras de Percepción Universal nacen de la escritura personal, la observación y el aprendizaje continuo de{' '}
                  <span className="font-bold text-[var(--pu-ink-strong)]">
                    Erick Navarrete
                  </span>
                  . Cada libro parte de preguntas reales, búsquedas propias y vivencias transformadas en palabras para acompañar a otros en su propio camino.
                </p>

                <AnimatePresence mode="wait">
                  <motion.blockquote
                    key={activeObra.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.28 }}
                    className="mt-7 py-5 border-y border-[var(--pu-border)] text-base font-light italic leading-relaxed text-[var(--pu-ink)]"
                  >
                    {activeObra.citaContraportada}
                  </motion.blockquote>
                </AnimatePresence>

                <div className="mt-5 flex items-center justify-between text-xs text-[var(--pu-ink-muted)]">
                  <span className="font-bold tracking-[0.14em] uppercase text-[var(--pu-accent)]">
                    Erick Navarrete · Dirección Editorial
                  </span>
                  <span>Contraportada en escena (180°)</span>
                </div>
              </EditorialPanel>
            </div>
          </section>

          {/* ACTO VI — CIERRE / INVITACIÓN (REGRESO FRONTAL 360°) */}
          <section
            id="acto-6"
            className="min-h-[100svh] flex items-center py-28 px-5 sm:px-10"
          >
            <div className="mx-auto w-full max-w-[1440px]">
              <EditorialPanel className="max-w-xl">
                <div className="flex items-center gap-3 text-[11px] font-bold tracking-[0.22em] uppercase text-[var(--pu-accent)]">
                  <SolarEyeEmblem size={26} animate />
                  <span>ACTO VI · INVITACIÓN</span>
                </div>

                <h2 className="pu-mask-reveal mt-6 text-balance text-3xl sm:text-5xl font-black tracking-[-0.025em] leading-[1.05] text-[var(--pu-ink-strong)]">
                  Habitar tu vida con más presencia
                </h2>

                <p
                  className="pu-mask-reveal mt-6 text-base sm:text-lg font-light leading-relaxed text-[var(--pu-ink-secondary)]"
                  style={{ '--reveal-delay': '100ms' } as React.CSSProperties}
                >
                  Si estas páginas resuenan contigo, quédate a explorar el catálogo, lee con calma y haz tuyas las ideas que te sirvan para habitar tu vida con más presencia.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => {
                      setContactoAsunto(`Consulta sobre ${activeObra.titulo}`);
                      setContactoOpen(true);
                    }}
                    className="pu-magnetic inline-flex items-center gap-2.5 bg-[var(--pu-ink-strong)] px-6 py-3.5 text-xs font-bold tracking-[0.16em] uppercase text-[var(--pu-bg)] hover:bg-[var(--pu-accent)] hover:text-[#191919] cursor-pointer whitespace-nowrap"
                  >
                    <span>Escribir a la editorial</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>

                  <a
                    href="mailto:enavarretediaz@gmail.com"
                    className="pu-magnetic inline-flex items-center gap-2 border border-[var(--pu-border-strong)] px-5 py-3.5 text-xs font-bold tracking-[0.12em] text-[var(--pu-ink-strong)] hover:border-[var(--pu-accent)] hover:text-[var(--pu-accent)] whitespace-nowrap"
                  >
                    <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>enavarretediaz@gmail.com</span>
                  </a>
                </div>
              </EditorialPanel>
            </div>
          </section>
        </main>

        {/* PIE DE PÁGINA EN ESPAÑOL */}
        <footer
          className="relative z-20 border-t border-[var(--pu-border)] py-14 sm:py-16 px-5 sm:px-10"
          style={{ backgroundColor: 'var(--pu-bg)' }}
        >
          <div className="mx-auto max-w-[1440px] space-y-8">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 pb-8 border-b border-[var(--pu-border)]">
              <div className="space-y-3 max-w-xl">
                <div className="inline-flex items-center gap-3 text-[var(--pu-ink-strong)]">
                  <SolarEyeEmblem size={28} className="text-[var(--pu-accent)]" />
                  <span className="text-xs font-bold tracking-[0.2em] uppercase">
                    PU. · PERCEPCIÓN UNIVERSAL
                  </span>
                </div>
                <p className="text-sm leading-relaxed text-[var(--pu-ink-secondary)]">
                  Percepción Universal — Editorial independiente de lectura, consciencia y transformación interior.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href="mailto:enavarretediaz@gmail.com"
                  className="pu-magnetic inline-flex items-center gap-2 border border-[var(--pu-border)] bg-[var(--pu-panel-solid)] px-4 py-2.5 text-xs font-bold text-[var(--pu-ink-strong)] hover:border-[var(--pu-accent)] transition-colors"
                >
                  <Mail
                    className="h-3.5 w-3.5 text-[var(--pu-accent)]"
                    aria-hidden="true"
                  />
                  <span>enavarretediaz@gmail.com</span>
                </a>

                <button
                  type="button"
                  onClick={copiarCorreoFooter}
                  className="pu-magnetic inline-flex items-center gap-1.5 border border-[var(--pu-border)] px-4 py-2.5 text-xs font-bold tracking-[0.12em] uppercase text-[var(--pu-ink-secondary)] hover:text-[var(--pu-ink-strong)] hover:border-[var(--pu-border-strong)] cursor-pointer whitespace-nowrap"
                >
                  {correoCopiadoFooter ? (
                    <>
                      <Check
                        className="h-3.5 w-3.5 text-[var(--pu-accent)]"
                        aria-hidden="true"
                      />
                      <span>Correo copiado</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copiar correo</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[var(--pu-ink-muted)]">
              <p className="font-light italic">
                Cada palabra está compartida desde la experiencia y el respeto por el proceso de quien lee.
              </p>
              <p className="whitespace-nowrap">
                © 2026 Percepción Universal · Erick Navarrete.
              </p>
            </div>
          </div>
        </footer>

        {/* MODALES EN ESPAÑOL */}
        <ObraModal
          obra={modalObra}
          onClose={() => setModalObra(null)}
          onVestir3D={(obra) => handleSelectObra(obra)}
          onConsultar={(obra) => {
            setModalObra(null);
            setContactoAsunto(`Consulta sobre "${obra.titulo}"`);
            setContactoOpen(true);
          }}
        />

        <ContactoModal
          open={contactoOpen}
          asuntoInicial={contactoAsunto}
          onClose={() => setContactoOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}
