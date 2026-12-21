import { type FormEvent, useCallback, useEffect, useState } from 'react';
import { ArrowRight, ArrowUp } from 'lucide-react';
import { UniverseCanvas } from './components/UniverseCanvas';
import { Header, type HeaderRouteKey } from './components/Header';
import { DotNav } from './components/DotNav';
import {
  AuthorIsotipoFrame,
  FooterStackedLogo,
  HeroOrbitalEye,
} from './components/PercepcionLogo';
import { DimensionSymbol } from './components/DimensionSymbols';
import { BookCover3D } from './components/BookCover3D';
import { LegalPage } from './components/LegalPage';
import { BlogIndexPage } from './components/BlogIndexPage';
import { BlogPostPage } from './components/BlogPostPage';
import { HomeBlogShowcase } from './components/HomeBlogShowcase';
import { AboutErickPage } from './components/AboutErickPage';
import { EditorialPage } from './components/EditorialPage';
import { DimensionPage } from './components/DimensionPage';
import { WorksIndexPage } from './components/WorksIndexPage';
import { BookPage } from './components/BookPage';
import { CommunityPage } from './components/CommunityPage';
import { ExperimentsPage } from './components/ExperimentsPage';
import { type DrawerState, EditorialDrawer } from './components/EditorialDrawer';
import {
  CONTENT,
  getPostIdBySlug,
  getPostPath,
  type Language,
  type PillarSlug,
  type PostItem,
  SITE_DATA,
  type ThemeMode,
} from './data/siteData';

const WAITLIST_STORAGE_KEY = 'pu_waitlist_emails';
const THEME_STORAGE_KEY = 'pu_theme';
const LANG_STORAGE_KEY = 'pu_lang';

function getInitialTheme(): ThemeMode {
  if (typeof window === 'undefined') return 'dark';
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'light' || saved === 'dark') return saved;
  } catch {
    // Ignore storage errors
  }
  return 'dark';
}

function getInitialLang(): Language {
  if (typeof window === 'undefined') return 'es';
  try {
    const saved = localStorage.getItem(LANG_STORAGE_KEY);
    if (saved === 'en' || saved === 'es') return saved;
  } catch {
    // Ignore storage errors
  }
  return 'es';
}

export type AppRoute =
  | 'home'
  | 'el-proyecto'
  | 'sobre-erick'
  | 'percepcion'
  | 'consciencia'
  | 'responsabilidad'
  | 'blog'
  | 'obras'
  | 'obra-vibracion'
  | 'experimentos'
  | 'comunidad'
  | 'privacidad'
  | 'aviso-legal'
  | `post:${string}`;

function getPathForRoute(route: AppRoute): string {
  if (route === 'el-proyecto') return '/el-proyecto/';
  if (route === 'sobre-erick') return '/sobre-erick/';
  if (route === 'percepcion') return '/percepcion/';
  if (route === 'consciencia') return '/consciencia/';
  if (route === 'responsabilidad') return '/responsabilidad/';
  if (route === 'blog') return '/blog/';
  if (route === 'obras') return '/obras/';
  if (route === 'obra-vibracion') return '/obras/la-clave-de-la-vibracion/';
  if (route === 'experimentos') return '/experimentos/';
  if (route === 'comunidad') return '/comunidad/';
  if (route === 'privacidad') return '/politica-de-privacidad/';
  if (route === 'aviso-legal') return '/aviso-legal/';
  if (route.startsWith('post:')) {
    return getPostPath(route.slice(5));
  }
  return '/';
}

function getRouteFromPath(pathname: string): AppRoute {
  const clean = pathname.replace(/\/+$/, '') || '/';
  if (clean === '/el-proyecto' || clean === '/sobre-percepcion') return 'el-proyecto';
  if (clean === '/sobre-erick') return 'sobre-erick';
  if (clean === '/percepcion') return 'percepcion';
  if (clean === '/consciencia') return 'consciencia';
  if (clean === '/responsabilidad') return 'responsabilidad';
  if (clean === '/blog') return 'blog';
  if (clean === '/obras') return 'obras';
  if (
    clean === '/obras/la-clave-de-la-vibracion' ||
    clean === '/libros/la-clave-de-la-vibracion'
  ) {
    return 'obra-vibracion';
  }
  if (clean === '/experimentos') return 'experimentos';
  if (clean === '/comunidad') return 'comunidad';
  if (clean === '/politica-de-privacidad') return 'privacidad';
  if (clean === '/aviso-legal') return 'aviso-legal';
  if (clean.startsWith('/blog/')) {
    const slug = clean.slice('/blog/'.length);
    const postId = getPostIdBySlug(slug);
    return postId ? `post:${postId}` : 'blog';
  }
  return 'home';
}

function getInitialRoute(initialRoute?: AppRoute): AppRoute {
  if (initialRoute) return initialRoute;
  if (typeof window === 'undefined') return 'home';
  return getRouteFromPath(window.location.pathname);
}

interface AppProps {
  initialRoute?: AppRoute;
}

export default function App({ initialRoute }: AppProps = {}) {
  const [route, setRoute] = useState<AppRoute>(() => getInitialRoute(initialRoute));
  const [blogInitialFilter, setBlogInitialFilter] = useState<string | null>(null);
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);
  const [lang, setLang] = useState<Language>(getInitialLang);
  const [activeSection, setActiveSection] = useState<string>('inicio');
  const [drawer, setDrawer] = useState<DrawerState>({ type: 'closed' });
  const [email, setEmail] = useState('');
  const [formMsg, setFormMsg] = useState<{
    kind: 'error' | 'success';
    email?: string;
  } | null>(null);

  const copy = CONTENT[lang];

  // Sync Tailwind v4 `.dark` class on <html> + persist theme
  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', theme === 'dark');
    root.setAttribute('data-theme', theme);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage errors
    }
  }, [theme]);

  // Sync <html lang> + persist language
  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // Ignore storage errors
    }
  }, [lang]);

  const activePostId = route.startsWith('post:') ? route.slice(5) : null;
  const activePost = activePostId
    ? copy.posts.find((p) => p.id === activePostId) ?? null
    : null;

  const activeHeaderPage: HeaderRouteKey =
    route === 'home' ||
    route === 'el-proyecto' ||
    route === 'sobre-erick' ||
    route === 'percepcion' ||
    route === 'consciencia' ||
    route === 'responsabilidad' ||
    route === 'blog' ||
    route === 'obras' ||
    route === 'obra-vibracion' ||
    route === 'experimentos' ||
    route === 'comunidad'
      ? route
      : route === 'privacidad' || route === 'aviso-legal'
        ? 'legal'
        : 'blog';

  // Sync route attribute (disables mandatory scroll-snap on reading/legal pages) and browser title
  useEffect(() => {
    const routeKind =
      route === 'home'
        ? 'home'
        : route === 'privacidad' || route === 'aviso-legal'
          ? 'legal'
          : 'blog';
    document.documentElement.setAttribute('data-route', routeKind);

    if (route === 'privacidad') {
      document.title = `${copy.legalDocs.privacidad.title} — ${SITE_DATA.brandName}`;
    } else if (route === 'aviso-legal') {
      document.title = `${copy.legalDocs['aviso-legal'].title} — ${SITE_DATA.brandName}`;
    } else if (route === 'blog') {
      document.title = copy.blog.archiveMetaTitle;
    } else if (route === 'el-proyecto') {
      document.title = copy.pages.projectPage.metaTitle;
    } else if (route === 'sobre-erick') {
      document.title = copy.pages.aboutErick.metaTitle;
    } else if (
      route === 'percepcion' ||
      route === 'consciencia' ||
      route === 'responsabilidad'
    ) {
      document.title = copy.pages.dimensions[route].metaTitle;
    } else if (route === 'obras') {
      document.title = copy.pages.worksIndex.metaTitle;
    } else if (route === 'obra-vibracion') {
      document.title = copy.pages.bookLanding.metaTitle;
    } else if (route === 'experimentos') {
      document.title = copy.pages.experimentsPage.metaTitle;
    } else if (route === 'comunidad') {
      document.title = copy.pages.communityPage.metaTitle;
    } else if (activePost) {
      document.title = `${activePost.title} — ${SITE_DATA.brandName}`;
    } else {
      document.title = copy.meta.homeMetaTitle;
    }
  }, [route, activePost, copy]);

  // Listen to browser back/forward navigation
  useEffect(() => {
    const onPopState = () => {
      setRoute(getRouteFromPath(window.location.pathname));
      setDrawer({ type: 'closed' });
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Real enter/exit animations (.in-view, .out-up, .out-down) for screens & footer
  useEffect(() => {
    const screens = Array.from(document.querySelectorAll<HTMLElement>('.screen'));
    if (!screens.length) return;

    if (route !== 'home') {
      screens.forEach((s) => {
        s.classList.remove('out-up', 'out-down');
        s.classList.add('in-view');
      });
      return;
    }

    screens[0].classList.add('in-view');
    for (let i = 1; i < screens.length; i++) {
      screens[i].classList.add('out-down');
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const el = entry.target as HTMLElement;
          if (entry.isIntersecting) {
            el.classList.add('in-view');
            el.classList.remove('out-up', 'out-down');
            if (el.id) setActiveSection(el.id);
          } else {
            el.classList.remove('in-view');
            if (entry.boundingClientRect.top < 0) {
              el.classList.add('out-up');
              el.classList.remove('out-down');
            } else {
              el.classList.add('out-down');
              el.classList.remove('out-up');
            }
          }
        });
      },
      { threshold: 0.16 }
    );

    screens.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, [route]);

  const navigateToRoute = useCallback(
    (nextRoute: AppRoute, hash?: string, filterCategory?: string | null) => {
      const routePath = getPathForRoute(nextRoute);
      const targetPath = routePath + (hash ? `#${hash}` : '');
      if (window.location.pathname !== routePath || hash) {
        window.history.pushState({}, '', targetPath);
      }
      setDrawer({ type: 'closed' });
      if (nextRoute === 'blog') {
        setBlogInitialFilter(filterCategory ?? null);
      }
      setRoute(nextRoute);

      if (nextRoute === 'home' && hash) {
        setTimeout(() => {
          const el = document.getElementById(hash);
          if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 60);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    []
  );

  const navigateTo = useCallback(
    (id: string) => {
      if (route !== 'home') {
        if (id === 'inicio') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
          return;
        }
        navigateToRoute('home', id);
        return;
      }
      const target = document.getElementById(id);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    },
    [route, navigateToRoute]
  );

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const openPostById = useCallback(
    (postId: string) => {
      navigateToRoute(`post:${postId}`);
    },
    [navigateToRoute]
  );

  const openPost = useCallback(
    (post: PostItem) => {
      openPostById(post.id);
    },
    [openPostById]
  );

  const closeDrawer = useCallback(() => {
    setDrawer({ type: 'closed' });
  }, []);

  const handleWaitlistSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleaned = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleaned)) {
      setFormMsg({ kind: 'error' });
      return;
    }

    try {
      const saved = localStorage.getItem(WAITLIST_STORAGE_KEY);
      const list = saved ? (JSON.parse(saved) as string[]) : [];
      if (!list.includes(cleaned.toLowerCase())) {
        list.push(cleaned.toLowerCase());
        localStorage.setItem(WAITLIST_STORAGE_KEY, JSON.stringify(list));
      }
    } catch {
      // Ignore storage errors gracefully
    }

    setFormMsg({ kind: 'success', email: cleaned });
    setEmail('');
  };

  return (
    <div
      className="relative min-h-screen overflow-x-clip transition-colors duration-500"
      style={{
        backgroundColor: 'var(--bg-deep)',
        color: 'var(--text-primary)',
      }}
    >
      {/* Universo animado fijo (3 capas parallax + partículas fugaces, sin ruido/grain) */}
      <UniverseCanvas theme={theme} />

      {/* Header simétrico con blur traslúcido, logo, menú central, selector ES|EN, tema y Comunidad */}
      <Header
        activeSection={activeSection}
        activePage={activeHeaderPage}
        onGoHome={() => navigateToRoute('home')}
        onNavigateAnchor={(anchorId) => navigateTo(anchorId)}
        onNavigateDimension={(slug: PillarSlug) => navigateToRoute(slug)}
        onNavigateWorks={() => navigateToRoute('obras')}
        onNavigateExperiments={() => navigateToRoute('experimentos')}
        onNavigateBlog={() => navigateToRoute('blog', undefined, null)}
        onNavigateAboutErick={() => navigateToRoute('sobre-erick')}
        onNavigateProject={() => navigateToRoute('el-proyecto')}
        onNavigateCommunity={() => navigateToRoute('comunidad')}
        lang={lang}
        onChangeLang={setLang}
        theme={theme}
        onToggleTheme={toggleTheme}
        copy={copy}
      />

      {/* Navegador lateral de puntos (solo en portada) */}
      {route === 'home' && (
        <DotNav
          sections={copy.sections}
          activeSection={activeSection}
          onNavigate={navigateTo}
          ariaLabel={copy.meta.dotNavAria}
          goToPrefix={copy.meta.dotNavGoTo}
        />
      )}

      {route === 'privacidad' || route === 'aviso-legal' ? (
        <LegalPage
          doc={copy.legalDocs[route]}
          lang={lang}
          onGoHome={() => navigateToRoute('home')}
          onNavigateLegal={(docId) => navigateToRoute(docId)}
        />
      ) : route === 'el-proyecto' ? (
        <EditorialPage
          copy={copy}
          onGoHome={(anchor) =>
            anchor ? navigateToRoute('home', anchor) : navigateToRoute('home')
          }
          onGoAuthor={() => navigateToRoute('sobre-erick')}
          onGoDimension={(slug) => navigateToRoute(slug)}
        />
      ) : route === 'sobre-erick' ? (
        <AboutErickPage
          theme={theme}
          copy={copy}
          onGoHome={() => navigateToRoute('home')}
          onGoBlog={() => navigateToRoute('blog', undefined, null)}
        />
      ) : route === 'percepcion' ||
        route === 'consciencia' ||
        route === 'responsabilidad' ? (
        <DimensionPage
          dimension={copy.pages.dimensions[route]}
          copy={copy}
          onGoHome={(anchor) =>
            anchor ? navigateToRoute('home', anchor) : navigateToRoute('home')
          }
          onGoBlogWithFilter={(category) =>
            navigateToRoute('blog', undefined, category ?? null)
          }
          onNavigateDimension={(slug) => navigateToRoute(slug)}
        />
      ) : route === 'blog' ? (
        <BlogIndexPage
          posts={copy.posts}
          copy={copy}
          initialFilter={blogInitialFilter}
          onGoHome={() => navigateToRoute('home')}
          onGoCommunity={() => navigateToRoute('comunidad')}
          onSelectPost={openPostById}
        />
      ) : route === 'obras' ? (
        <WorksIndexPage
          theme={theme}
          copy={copy}
          onGoHome={() => navigateToRoute('home')}
          onGoBook={() => navigateToRoute('obra-vibracion')}
        />
      ) : route === 'obra-vibracion' ? (
        <BookPage
          theme={theme}
          copy={copy}
          onGoHome={() => navigateToRoute('home')}
          onGoWorks={() => navigateToRoute('obras')}
        />
      ) : route === 'experimentos' ? (
        <ExperimentsPage
          lang={lang}
          copy={copy}
          onGoHome={() => navigateToRoute('home')}
        />
      ) : route === 'comunidad' ? (
        <CommunityPage
          lang={lang}
          copy={copy}
          onGoHome={() => navigateToRoute('home')}
          onGoBlog={() => navigateToRoute('blog', undefined, null)}
          onGoPrivacy={() => navigateToRoute('privacidad')}
        />
      ) : activePost ? (
        <BlogPostPage
          post={activePost}
          allPosts={copy.posts}
          copy={copy}
          onGoHome={() => navigateToRoute('home')}
          onGoBlog={() => navigateToRoute('blog', undefined, null)}
          onSelectPost={openPostById}
        />
      ) : (
        <main>
          {/* 1. HERO MONUMENTAL (ancho alineado al grid de 1440px) */}
          <section
            id="inicio"
            className="screen in-view pt-24 pb-14 px-5 sm:px-8 lg:px-[4.5vw]"
          >
            <div className="w-full max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-[1.32fr_0.68fr] gap-10 lg:gap-12 items-center text-center lg:text-left">
              <div className="text-layer">
                <span className="eyebrow reveal mb-5">{copy.hero.eyebrow}</span>
                <h1 className="reveal delay-1 title-shadow text-[clamp(2.4rem,4.7vw,4.45rem)] font-black leading-[1.06] tracking-[-0.025em] mb-[26px]">
                  {copy.hero.titleStart}
                  <span className="accent-it">{copy.hero.titleAccent}</span>
                </h1>
                <p
                  className="reveal delay-2 body-shadow text-[clamp(1.02rem,1.55vw,1.2rem)] max-w-[680px] mx-auto lg:mx-0 leading-[1.72] mb-10 font-light"
                  style={{ color: 'var(--text-body)' }}
                >
                  {copy.hero.lead}
                </p>
                <div className="reveal delay-3 flex flex-wrap gap-4 items-center justify-center lg:justify-start">
                  <a
                    href="#blog"
                    onClick={(e) => {
                      e.preventDefault();
                      navigateTo('blog');
                    }}
                    className="btn-pu btn-pu-primary"
                  >
                    {copy.hero.ctaPrimary}
                  </a>
                  <a
                    href="/el-proyecto/"
                    onClick={(e) => {
                      e.preventDefault();
                      navigateToRoute('el-proyecto');
                    }}
                    className="btn-pu btn-pu-ghost"
                  >
                    {copy.hero.ctaSecondary}
                  </a>
                </div>
              </div>

              {/* Isotipo oficial PU orbital */}
              <div className="reveal delay-1 lg:justify-self-end w-full lg:w-[min(460px,100%)]">
                <HeroOrbitalEye theme={theme} alt={copy.hero.isotipoAlt} />
              </div>
            </div>

            <a
              href="#proposito"
              onClick={(e) => {
                e.preventDefault();
                navigateTo('proposito');
              }}
              aria-label={copy.hero.scrollAria}
              className="hidden sm:flex absolute bottom-7 left-1/2 -translate-x-1/2 flex-col items-center gap-2.5 text-[0.68rem] tracking-[0.24em] uppercase transition-colors z-20 body-shadow"
              style={{ color: 'var(--text-secondary)' }}
            >
              <span>{copy.hero.scrollLabel}</span>
              <span className="scroll-line" />
            </a>
          </section>

          {/* 2. EL PROPÓSITO */}
          <section
            id="proposito"
            className="screen out-down pt-[108px] pb-[72px] px-[6vw]"
          >
            <div className="w-full max-w-[920px] mx-auto text-layer">
              <span className="eyebrow reveal mb-5">{copy.purpose.eyebrow}</span>
              <h2 className="reveal delay-1 title-shadow text-[clamp(2.25rem,5vw,4.15rem)] font-black tracking-[-0.03em] leading-[1.08] mb-8">
                {copy.purpose.titleStart}
                <span className="accent-it">{copy.purpose.titleAccent}</span>
              </h2>
              <div
                className="reveal delay-2 body-shadow space-y-5 text-[clamp(1.02rem,1.65vw,1.22rem)] max-w-[790px] leading-[1.72] font-light mb-10"
                style={{ color: 'var(--text-body)' }}
              >
                {copy.purpose.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
              <div className="reveal delay-3">
                <a
                  href="/el-proyecto/"
                  onClick={(e) => {
                    e.preventDefault();
                    navigateToRoute('el-proyecto');
                  }}
                  className="btn-pu btn-pu-ghost"
                >
                  {copy.purpose.cta}
                </a>
              </div>
            </div>
          </section>

          {/* 3. EL CAMINO DEL DESPERTAR — INTRO ARRIBA + CAMINO SIMBÓLICO ABAJO */}
          <section
            id="camino"
            className="screen out-down pt-[108px] pb-[76px] px-[6vw]"
          >
            <div className="w-full max-w-[1220px] mx-auto text-layer">
              <div className="max-w-[840px] mx-auto text-center mb-11 lg:mb-14">
                <span className="eyebrow reveal mb-4">{copy.nav.pathLabel}</span>
                <h2 className="reveal delay-1 title-shadow text-[clamp(2.25rem,4.7vw,4rem)] font-black tracking-[-0.03em] leading-[1.08] mb-6">
                  {copy.awakeningPath.titleStart}
                  <span className="accent-it">{copy.awakeningPath.titleAccent}</span>
                </h2>
                <div
                  className="reveal delay-2 body-shadow space-y-4 text-[clamp(0.98rem,1.5vw,1.15rem)] max-w-[780px] mx-auto leading-[1.7] font-light"
                  style={{ color: 'var(--text-body)' }}
                >
                  {copy.awakeningPath.paragraphs.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                </div>
              </div>

              {/* Camino visual de las 3 dimensiones (Ojo → Luz sin forma → Ojo iluminado) */}
              <div className="reveal delay-3 grid grid-cols-1 md:grid-cols-[1fr_auto_1fr_auto_1fr] gap-5 lg:gap-6 items-stretch">
                {copy.pillars.flatMap((pillar, idx) => {
                  const card = (
                    <a
                      key={pillar.id}
                      href={`#${pillar.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        navigateTo(pillar.id);
                      }}
                      className="group camino-step-card flex flex-col items-center text-center justify-between px-6 py-8 lg:px-7 lg:py-9 no-underline"
                    >
                      <div className="flex flex-col items-center">
                        <div className="mb-6 flex items-center justify-center">
                          <DimensionSymbol
                            slug={pillar.routeSlug}
                            theme={theme}
                            variant="card"
                          />
                        </div>
                        <span className="eyebrow mb-2.5">{pillar.eyebrow}</span>
                        <h3
                          className="title-shadow text-[1.22rem] sm:text-[1.32rem] font-black tracking-[-0.02em] leading-[1.24]"
                          style={{ color: 'var(--text-primary)' }}
                        >
                          {pillar.titleStart}
                          <span className="accent-it">{pillar.titleAccent}</span>
                        </h3>
                      </div>

                      <span
                        className="mt-6 inline-flex items-center gap-2 text-[0.76rem] font-bold uppercase tracking-[0.14em] transition-colors duration-300"
                        style={{ color: 'var(--text-secondary)' }}
                      >
                        <span className="group-hover:text-[var(--text-primary)] transition-colors">
                          {pillar.cta}
                        </span>
                        <ArrowRight
                          size={14}
                          strokeWidth={1.8}
                          className="camino-step-arrow transition-transform duration-300"
                        />
                      </span>
                    </a>
                  );

                  if (idx < copy.pillars.length - 1) {
                    return [
                      card,
                      <div
                        key={`${pillar.id}-connector`}
                        aria-hidden="true"
                        className="hidden md:flex items-center justify-center px-0.5 opacity-30 select-none"
                        style={{ color: 'var(--text-primary)' }}
                      >
                        <ArrowRight size={18} strokeWidth={1.4} />
                      </div>,
                    ];
                  }

                  return [card];
                })}
              </div>
            </div>
          </section>

          {/* 4–6. TRES DIMENSIONES DEL DESPERTAR (PERCEPCIÓN · CONSCIENCIA · RESPONSABILIDAD) */}
          {copy.pillars.map((pillar) => (
            <section
              key={pillar.id}
              id={pillar.id}
              className="screen out-down pt-[108px] pb-[72px] px-[6vw]"
            >
              <div className="w-full max-w-[1220px] mx-auto grid grid-cols-1 lg:grid-cols-[1.35fr_0.65fr] gap-10 lg:gap-16 items-center text-layer">
                <div>
                  <span className="eyebrow reveal mb-5">{pillar.eyebrow}</span>
                  <h2 className="reveal delay-1 title-shadow text-[clamp(2.45rem,5.4vw,4.85rem)] font-black tracking-[-0.032em] leading-[1.04] mb-7">
                    {pillar.titleStart}
                    <span className="accent-it">{pillar.titleAccent}</span>
                  </h2>
                  <p
                    className="reveal delay-2 body-shadow text-[clamp(1.06rem,1.75vw,1.32rem)] max-w-[740px] leading-[1.68] font-light mb-8"
                    style={{ color: 'var(--text-body)' }}
                  >
                    {pillar.copy}
                  </p>
                  <div
                    className="reveal delay-2 body-shadow flex flex-wrap items-center gap-x-4 gap-y-2 text-[0.86rem] max-w-[760px] mb-10"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    <strong
                      className="text-[0.7rem] font-bold uppercase tracking-[0.2em] mr-1"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      {pillar.topicsLabel}
                    </strong>
                    {pillar.topics.map((topic, tIdx) => (
                      <span key={topic} className="inline-flex items-center gap-4 font-light">
                        <span>{topic}</span>
                        {tIdx < pillar.topics.length - 1 && (
                          <span aria-hidden="true" className="opacity-35">
                            ·
                          </span>
                        )}
                      </span>
                    ))}
                  </div>
                  <div className="reveal delay-3">
                    <a
                      href={`/${pillar.routeSlug}/`}
                      onClick={(e) => {
                        e.preventDefault();
                        navigateToRoute(pillar.routeSlug);
                      }}
                      className="btn-pu btn-pu-ghost"
                    >
                      <span>{pillar.cta}</span>
                      <ArrowRight size={14} strokeWidth={1.8} />
                    </a>
                  </div>
                </div>

                {/* Presencia simbólica de la dimensión (Ojo / Luz sin forma / Ojo iluminado) */}
                <div
                  aria-hidden="true"
                  className="reveal delay-2 order-first lg:order-none flex items-center justify-center relative select-none"
                >
                  <DimensionSymbol
                    slug={pillar.routeSlug}
                    theme={theme}
                    variant="stage"
                  />
                </div>
              </div>
            </section>
          ))}

          {/* 7. EXPERIMENTO INTERACTIVO */}
          <section
            id="experimento-pilar3"
            className="screen out-down pt-[108px] pb-[72px] px-[6vw]"
          >
            <div className="w-full max-w-[820px] mx-auto text-center text-layer">
              <span className="eyebrow reveal mb-5">
                {copy.pillar3Experiment.eyebrow}
              </span>
              <h2 className="reveal delay-1 title-shadow text-[clamp(2.25rem,5vw,4.1rem)] font-black tracking-[-0.03em] leading-[1.1] mb-5">
                {copy.pillar3Experiment.titleStart}
                <span className="accent-it">{copy.pillar3Experiment.titleAccent}</span>
              </h2>
              <p
                className="reveal delay-2 body-shadow text-[clamp(1rem,1.65vw,1.22rem)] leading-[1.7] font-light"
                style={{ color: 'var(--text-body)' }}
              >
                {copy.pillar3Experiment.copy}
              </p>
            </div>
          </section>

          {/* 8. BLOG / BITÁCORA */}
          <section
            id="blog"
            className="screen blog-screen out-down pt-[112px] pb-[84px] px-[6vw]"
          >
            <HomeBlogShowcase
              posts={copy.posts}
              copy={copy.blog}
              onSelectPost={openPostById}
              onGoBlog={() => navigateToRoute('blog', undefined, null)}
            />
          </section>

          {/* 9. OBRA DESTACADA: LA CLAVE DE LA VIBRACIÓN */}
          <section
            id="libro"
            className="screen out-down pt-[108px] pb-[72px] px-[6vw]"
          >
            <div className="w-full max-w-[1220px] mx-auto grid grid-cols-1 lg:grid-cols-[335px_1fr] gap-12 lg:gap-[72px] items-center text-center lg:text-left">
              <div className="reveal">
                <BookCover3D
                  theme={theme}
                  ariaLabel={copy.book.coverAria}
                  imageSrc={SITE_DATA.assets.bookCover}
                  imageAlt={copy.book.coverAlt}
                  href={SITE_DATA.links.amazonBook}
                />
              </div>

              <div className="text-layer">
                <span className="eyebrow reveal mb-4">{copy.book.eyebrow}</span>
                <h2 className="reveal delay-1 title-shadow text-[clamp(2.25rem,4.5vw,3.7rem)] font-black tracking-[-0.03em] leading-[1.06] mb-3">
                  {copy.book.titleStart}
                  <span className="accent-it">{copy.book.titleAccent}</span>
                </h2>
                <p
                  className="reveal delay-1 body-shadow text-[0.8rem] font-bold uppercase tracking-[0.18em] mb-6"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  {copy.book.subtitle}
                </p>
                <p
                  className="reveal delay-1 body-shadow text-[1.12rem] font-normal mb-4 max-w-[600px] mx-auto lg:mx-0 leading-[1.6]"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {copy.book.lead}
                </p>
                <p
                  className="reveal delay-2 body-shadow max-w-[580px] mx-auto lg:mx-0 mb-6 leading-[1.7] font-light"
                  style={{ color: 'var(--text-body)' }}
                >
                  {copy.book.copy}
                </p>
                <ul
                  className="reveal delay-2 list-none max-w-[580px] mx-auto lg:mx-0 mt-2 mb-8 space-y-2.5 text-[0.95rem] font-light text-left"
                  style={{
                    color: 'var(--text-body)',
                  }}
                >
                  {copy.book.highlights.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3 body-shadow">
                      <span
                        aria-hidden="true"
                        className="mt-[0.65em] w-3 h-[1px] shrink-0"
                        style={{ background: 'var(--text-primary)' }}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="reveal delay-3 flex flex-wrap gap-3.5 items-center justify-center lg:justify-start">
                  <a
                    href={SITE_DATA.links.amazonBook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-pu btn-pu-primary"
                  >
                    {copy.book.cta}
                  </a>
                  <a
                    href="/obras/la-clave-de-la-vibracion/"
                    onClick={(e) => {
                      e.preventDefault();
                      navigateToRoute('obra-vibracion');
                    }}
                    className="btn-pu btn-pu-ghost"
                  >
                    {copy.book.ctaSecondary}
                  </a>
                </div>
              </div>
            </div>
          </section>

          {/* 10. SOBRE EL AUTOR (Erick Navarrete) */}
          <section
            id="autor"
            className="screen out-down pt-[108px] pb-[72px] px-[6vw]"
          >
            <div className="w-full max-w-[1120px] mx-auto grid grid-cols-1 lg:grid-cols-[310px_1fr] gap-12 lg:gap-[72px] items-center text-center lg:text-left">
              <div className="reveal">
                <AuthorIsotipoFrame theme={theme} alt={copy.author.isotipoAlt} />
              </div>

              <div className="text-layer">
                <span className="eyebrow reveal mb-4">{copy.author.eyebrow}</span>
                <h2 className="reveal delay-1 title-shadow text-[clamp(2.25rem,4.6vw,3.9rem)] font-black tracking-[-0.03em] leading-[1.06] mb-3">
                  {copy.author.titleStart}
                  <span className="accent-it">{copy.author.titleAccent}</span>
                </h2>
                <p
                  className="reveal delay-1 body-shadow text-[0.78rem] font-bold uppercase tracking-[0.18em] mb-6"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  {copy.author.role}
                </p>
                <div
                  className="reveal delay-2 body-shadow max-w-[610px] mx-auto lg:mx-0 space-y-4 leading-[1.72] font-normal mb-4"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {copy.author.p1Paragraphs.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>
                <p
                  className="reveal delay-2 body-shadow max-w-[590px] mx-auto lg:mx-0 leading-[1.75] font-light mb-8"
                  style={{ color: 'var(--text-body)' }}
                >
                  {copy.author.p2}
                </p>
                <div className="reveal delay-3 flex flex-wrap gap-3.5 items-center justify-center lg:justify-start">
                  <a
                    href="/sobre-erick/"
                    onClick={(e) => {
                      e.preventDefault();
                      navigateToRoute('sobre-erick');
                    }}
                    className="btn-pu btn-pu-primary btn-pu-sm"
                  >
                    {copy.author.ctaAbout}
                  </a>
                  <a
                    href={SITE_DATA.links.amazonAuthor}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-pu btn-pu-ghost btn-pu-sm"
                  >
                    {copy.author.ctaAuthor}
                  </a>
                  <a
                    href={SITE_DATA.links.tiktok}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-pu btn-pu-ghost btn-pu-sm"
                  >
                    {copy.author.ctaTiktok}
                  </a>
                </div>
              </div>
            </div>
          </section>

          {/* 11. EMPIEZA HOY — 3 CANALES SIN CAJAS NI FONDOS SÓLIDOS */}
          <section
            id="empieza"
            className="screen out-down pt-[108px] pb-[72px] px-[6vw]"
          >
            <div className="w-full max-w-[1160px] mx-auto text-layer">
              <div className="max-w-[820px] mx-auto text-center mb-14 sm:mb-16">
                <span className="eyebrow reveal mb-5">{copy.start.eyebrow}</span>
                <h2 className="reveal delay-1 title-shadow text-[clamp(2.25rem,5vw,4.2rem)] font-black tracking-[-0.03em] leading-[1.1] mb-6">
                  {copy.start.titleStart}
                  <span className="accent-it">{copy.start.titleAccent}</span>
                </h2>
                <p
                  className="reveal delay-2 body-shadow text-[clamp(1.02rem,1.7vw,1.2rem)] leading-[1.68] font-light"
                  style={{ color: 'var(--text-body)' }}
                >
                  {copy.start.copy}
                </p>
              </div>

              <div className="reveal delay-3 grid grid-cols-1 md:grid-cols-3 gap-10 sm:gap-12">
                {copy.start.channels.map((channel) => (
                  <article
                    key={channel.id}
                    className="py-2 flex flex-col justify-between text-center md:text-left"
                  >
                    <div>
                      <span className="eyebrow mb-3">{channel.eyebrow}</span>
                      <h3
                        className="title-shadow text-[1.65rem] font-black tracking-[-0.02em] mb-3"
                        style={{ color: 'var(--text-primary)' }}
                      >
                        {channel.title}
                      </h3>
                      <p
                        className="body-shadow text-[0.98rem] font-light leading-[1.72] mb-7"
                        style={{ color: 'var(--text-body)' }}
                      >
                        {channel.copy}
                      </p>
                    </div>
                    <div>
                      <a
                        href={channel.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-pu btn-pu-ghost btn-pu-sm inline-flex items-center gap-2"
                      >
                        <span>{channel.cta}</span>
                        {!channel.cta.includes('→') && (
                          <ArrowRight size={13} strokeWidth={1.8} />
                        )}
                      </a>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* 12. COMUNIDAD */}
          <section
            id="comunidad"
            className="screen out-down pt-[108px] pb-[72px] px-[6vw]"
          >
            <div className="w-full max-w-[790px] mx-auto text-center text-layer">
              <span className="eyebrow reveal mb-5">{copy.community.eyebrow}</span>
              <h2 className="reveal delay-1 title-shadow text-[clamp(2.15rem,4.8vw,3.9rem)] font-black tracking-[-0.03em] leading-[1.1] mb-6">
                {copy.community.titleStart}
                <span className="accent-it">{copy.community.titleAccent}</span>
              </h2>
              <p
                className="reveal delay-2 body-shadow text-[clamp(1.02rem,1.7vw,1.22rem)] leading-[1.68] mb-[38px] font-light"
                style={{ color: 'var(--text-body)' }}
              >
                {copy.community.copy}
              </p>

              <form
                onSubmit={handleWaitlistSubmit}
                noValidate
                className="reveal delay-2 flex flex-wrap gap-3 justify-center max-w-[510px] mx-auto"
              >
                <input
                  type="email"
                  id="waitlist-email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (formMsg) setFormMsg(null);
                  }}
                  placeholder={copy.community.placeholder}
                  required
                  aria-label={copy.community.emailAria}
                  className="waitlist-input flex-1 min-w-[230px] px-[22px] py-[13px] rounded-full text-[0.92rem] outline-none"
                />
                <button type="submit" className="btn-pu btn-pu-primary">
                  {copy.community.cta}
                </button>
              </form>

              <div
                role="status"
                aria-live="polite"
                className="mt-4 text-[0.9rem] min-h-[22px] body-shadow font-normal"
                style={{
                  color:
                    formMsg?.kind === 'error'
                      ? 'var(--error-text)'
                      : 'var(--success-text)',
                }}
              >
                {formMsg?.kind === 'error'
                  ? copy.community.errorInvalid
                  : formMsg?.kind === 'success'
                    ? `${copy.community.successPrefix} ${formMsg.email} ${copy.community.successSuffix}`
                    : ''}
              </div>

              <div className="reveal delay-3 mt-6">
                <a
                  href="/comunidad/"
                  onClick={(e) => {
                    e.preventDefault();
                    navigateToRoute('comunidad');
                  }}
                  className="footer-link-pu text-[0.82rem] uppercase tracking-[0.14em]"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  {copy.community.secondaryCta}
                </a>
              </div>
            </div>
          </section>
        </main>
      )}

      {/* 13. FOOTER TRASLÚCIDO CON BLUR Y BOTÓN VOLVER ARRIBA */}
      <footer
        id="footer"
        className="screen out-down pt-[96px] pb-[52px] px-5 sm:px-8 lg:px-[4.5vw] border-t backdrop-blur-2xl"
        style={{
          background: 'var(--bg-header)',
          borderColor: 'var(--border-subtle)',
        }}
      >
        <div className="w-full max-w-[1440px] mx-auto relative z-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.45fr_1.55fr_0.95fr_0.95fr] gap-11 pb-16">
            <div className="reveal">
              <a
                href="/"
                onClick={(e) => {
                  e.preventDefault();
                  navigateToRoute('home');
                }}
                aria-label={copy.footer.logoAria}
                className="inline-block mb-6 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-[1.03] hover:-translate-y-1"
              >
                <FooterStackedLogo theme={theme} />
              </a>
              <p
                className="text-[0.92rem] max-w-[320px] leading-[1.65] font-light body-shadow"
                style={{ color: 'var(--text-secondary)' }}
              >
                {copy.footer.tagline}
              </p>
            </div>

            <div className="reveal delay-1">
              <p
                className="body-shadow text-[0.72rem] font-bold uppercase tracking-[0.16em] mb-[18px]"
                style={{ color: 'var(--text-primary)' }}
              >
                {copy.footer.exploreTitle}
              </p>
              <ul className="list-none grid grid-cols-2 gap-x-6 gap-y-3 text-[0.9rem] font-light">
                {[
                  {
                    href: '/',
                    label: copy.nav.home,
                    onClick: () => navigateToRoute('home'),
                  },
                  {
                    href: '/#proposito',
                    label: copy.nav.purposeLabel,
                    onClick: () => navigateTo('proposito'),
                  },
                  {
                    href: '/#camino',
                    label: copy.nav.pathLabel,
                    onClick: () => navigateTo('camino'),
                  },
                  {
                    href: '/percepcion/',
                    label: copy.nav.perception,
                    onClick: () => navigateToRoute('percepcion'),
                  },
                  {
                    href: '/consciencia/',
                    label: copy.nav.consciousness,
                    onClick: () => navigateToRoute('consciencia'),
                  },
                  {
                    href: '/responsabilidad/',
                    label: copy.nav.responsibility,
                    onClick: () => navigateToRoute('responsabilidad'),
                  },
                  {
                    href: '/obras/',
                    label: copy.nav.works,
                    onClick: () => navigateToRoute('obras'),
                  },
                  {
                    href: '/experimentos/',
                    label: copy.nav.experiments,
                    onClick: () => navigateToRoute('experimentos'),
                  },
                  {
                    href: '/blog/',
                    label: copy.nav.blog,
                    onClick: () => navigateToRoute('blog', undefined, null),
                  },
                  {
                    href: '/sobre-erick/',
                    label: copy.nav.aboutErick,
                    onClick: () => navigateToRoute('sobre-erick'),
                  },
                  {
                    href: '/el-proyecto/',
                    label: copy.nav.aboutProject,
                    onClick: () => navigateToRoute('el-proyecto'),
                  },
                  {
                    href: '/comunidad/',
                    label: copy.nav.community,
                    onClick: () => navigateToRoute('comunidad'),
                  },
                ].map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      onClick={(e) => {
                        e.preventDefault();
                        item.onClick();
                      }}
                      className="footer-link-pu"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="reveal delay-2">
              <p
                className="body-shadow text-[0.72rem] font-bold uppercase tracking-[0.16em] mb-[18px]"
                style={{ color: 'var(--text-primary)' }}
              >
                {copy.footer.connectTitle}
              </p>
              <ul className="list-none grid gap-3 text-[0.9rem] font-light">
                <li>
                  <a
                    href={SITE_DATA.links.tiktok}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="footer-link-pu"
                  >
                    {copy.footer.connectTiktok}
                  </a>
                </li>
                <li>
                  <a
                    href={SITE_DATA.links.amazonAuthor}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="footer-link-pu"
                  >
                    {copy.footer.connectAmazon}
                  </a>
                </li>
                <li>
                  <a
                    href="/comunidad/"
                    onClick={(e) => {
                      e.preventDefault();
                      navigateToRoute('comunidad');
                    }}
                    className="footer-link-pu"
                  >
                    {copy.footer.connectWaitlist}
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${SITE_DATA.email}`}
                    className="footer-link-pu break-all"
                  >
                    {SITE_DATA.email}
                  </a>
                </li>
              </ul>
            </div>

            <div className="reveal delay-3">
              <p
                className="body-shadow text-[0.72rem] font-bold uppercase tracking-[0.16em] mb-[18px]"
                style={{ color: 'var(--text-primary)' }}
              >
                {copy.footer.legalTitle}
              </p>
              <ul className="list-none grid gap-3 text-[0.9rem] font-light">
                <li>
                  <a
                    href="/politica-de-privacidad/"
                    onClick={(e) => {
                      e.preventDefault();
                      navigateToRoute('privacidad');
                    }}
                    className="footer-link-pu"
                  >
                    {copy.footer.legalPrivacy}
                  </a>
                </li>
                <li>
                  <a
                    href="/aviso-legal/"
                    onClick={(e) => {
                      e.preventDefault();
                      navigateToRoute('aviso-legal');
                    }}
                    className="footer-link-pu"
                  >
                    {copy.footer.legalNotice}
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div
            className="reveal delay-4 pt-7 flex flex-col sm:flex-row items-center justify-between gap-5 text-[0.82rem] font-light"
            style={{ color: 'var(--text-secondary)' }}
          >
            <span className="text-center sm:text-left">
              {copy.footer.bottomLinePrefix}
              <a
                href={SITE_DATA.links.erickWebsite}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-link-pu"
              >
                {copy.footer.designedByLabel}
              </a>
            </span>

            <button
              type="button"
              onClick={() => navigateTo('inicio')}
              aria-label={copy.footer.backToTopAria}
              className="back-to-top-btn btn-pu btn-pu-ghost btn-pu-sm"
            >
              <span className="back-to-top-icon inline-flex">
                <ArrowUp size={14} strokeWidth={2} />
              </span>
              <span>{copy.footer.backToTop}</span>
            </button>
          </div>
        </div>
      </footer>

      {/* Lector editorial lateral (drawer) para blog y legales */}
      <EditorialDrawer
        state={drawer}
        onClose={closeDrawer}
        onSelectPost={openPost}
        allPosts={copy.posts}
        legalDocs={copy.legalDocs}
        copy={copy.drawer}
      />
    </div>
  );
}
