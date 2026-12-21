import { type FormEvent, Fragment, useCallback, useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { UniverseCanvas } from './components/UniverseCanvas';
import { Header, type HeaderRouteKey } from './components/Header';
import { DotNav } from './components/DotNav';
import {
  AuthorIsotipoFrame,
  FooterStackedLogo,
  HeroOrbitalEye,
} from './components/PercepcionLogo';
import { BookCover3D } from './components/BookCover3D';
import { PerceptionLens } from './components/PerceptionLens';
import { LegalPage } from './components/LegalPage';
import { BlogIndexPage } from './components/BlogIndexPage';
import { BlogPostPage } from './components/BlogPostPage';
import { HomeBlogShowcase } from './components/HomeBlogShowcase';
import { AboutErickPage } from './components/AboutErickPage';
import { EditorialPage } from './components/EditorialPage';
import { BookPage } from './components/BookPage';
import { CommunityPage } from './components/CommunityPage';
import { type DrawerState, EditorialDrawer } from './components/EditorialDrawer';
import {
  CONTENT,
  getPostIdBySlug,
  getPostPath,
  type Language,
  type LegalDocument,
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
  | 'privacidad'
  | 'aviso-legal'
  | 'blog'
  | 'sobre-erick'
  | 'sobre-percepcion'
  | 'libro'
  | 'comunidad'
  | `post:${string}`;

function getPathForRoute(route: AppRoute): string {
  if (route === 'privacidad') return '/politica-de-privacidad/';
  if (route === 'aviso-legal') return '/aviso-legal/';
  if (route === 'blog') return '/blog/';
  if (route === 'sobre-erick') return '/sobre-erick/';
  if (route === 'sobre-percepcion') return '/sobre-percepcion/';
  if (route === 'libro') return '/libros/la-clave-de-la-vibracion/';
  if (route === 'comunidad') return '/comunidad/';
  if (route.startsWith('post:')) {
    return getPostPath(route.slice(5));
  }
  return '/';
}

function getRouteFromPath(pathname: string): AppRoute {
  const clean = pathname.replace(/\/+$/, '') || '/';
  if (clean === '/politica-de-privacidad') return 'privacidad';
  if (clean === '/aviso-legal') return 'aviso-legal';
  if (clean === '/blog') return 'blog';
  if (clean === '/sobre-erick') return 'sobre-erick';
  if (clean === '/sobre-percepcion') return 'sobre-percepcion';
  if (clean === '/libros/la-clave-de-la-vibracion') return 'libro';
  if (clean === '/comunidad') return 'comunidad';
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
    route === 'blog' ||
    route === 'sobre-erick' ||
    route === 'sobre-percepcion' ||
    route === 'libro' ||
    route === 'comunidad' ||
    route === 'home'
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
    } else if (route === 'sobre-erick') {
      document.title = copy.pages.aboutErick.metaTitle;
    } else if (route === 'sobre-percepcion') {
      document.title = copy.pages.editorial.metaTitle;
    } else if (route === 'libro') {
      document.title = copy.pages.bookLanding.metaTitle;
    } else if (route === 'comunidad') {
      document.title = copy.pages.communityPage.metaTitle;
    } else if (activePost) {
      document.title = `${activePost.title} — ${SITE_DATA.brandName}`;
    } else {
      document.title =
        lang === 'es'
          ? 'Percepción Universal — Ensayos y consciencia diaria'
          : 'Percepción Universal — Essays and daily consciousness';
    }
  }, [
    route,
    activePost,
    lang,
    copy.legalDocs,
    copy.blog.archiveMetaTitle,
    copy.pages,
  ]);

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
      // On legal pages, only the footer uses .screen; observe it smoothly without locking out-down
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

  const navigateToRoute = useCallback((nextRoute: AppRoute, hash?: string) => {
    const routePath = getPathForRoute(nextRoute);
    const targetPath = routePath + (hash ? `#${hash}` : '');
    if (window.location.pathname !== routePath || hash) {
      window.history.pushState({}, '', targetPath);
    }
    setDrawer({ type: 'closed' });
    setRoute(nextRoute);

    if (nextRoute === 'home' && hash) {
      setTimeout(() => {
        const el = document.getElementById(hash);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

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

  const openLegal = useCallback(
    (docId: LegalDocument['id']) => {
      if (docId === 'privacidad' || docId === 'aviso-legal') {
        navigateToRoute(docId);
        return;
      }
      setDrawer({ type: 'legal', docId });
    },
    [navigateToRoute]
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

      {/* Header full width centrado con logo oficial, switch ES/EN, tema claro/oscuro y CTA Comunidad */}
      <Header
        activeSection={activeSection}
        activePage={activeHeaderPage}
        onNavigateBlog={() => navigateToRoute('blog')}
        onNavigateAboutErick={() => navigateToRoute('sobre-erick')}
        onNavigateEditorial={() => navigateToRoute('sobre-percepcion')}
        onNavigateBook={() => navigateToRoute('libro')}
        onNavigateCommunity={() => navigateToRoute('comunidad')}
        onGoHome={() => navigateToRoute('home')}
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
      ) : route === 'blog' ? (
        <BlogIndexPage
          posts={copy.posts}
          copy={copy}
          onGoHome={() => navigateToRoute('home')}
          onSelectPost={openPostById}
        />
      ) : route === 'sobre-erick' ? (
        <AboutErickPage
          theme={theme}
          copy={copy}
          onGoHome={() => navigateToRoute('home')}
          onGoBlog={() => navigateToRoute('blog')}
          onGoEditorial={() => navigateToRoute('sobre-percepcion')}
          onGoBook={() => navigateToRoute('libro')}
          onGoCommunity={() => navigateToRoute('comunidad')}
        />
      ) : route === 'sobre-percepcion' ? (
        <EditorialPage
          copy={copy}
          onGoHome={() => navigateToRoute('home')}
          onGoAuthor={() => navigateToRoute('sobre-erick')}
          onGoBook={() => navigateToRoute('libro')}
          onGoCommunity={() => navigateToRoute('comunidad')}
        />
      ) : route === 'libro' ? (
        <BookPage
          theme={theme}
          copy={copy}
          onGoHome={() => navigateToRoute('home')}
          onGoAuthor={() => navigateToRoute('sobre-erick')}
        />
      ) : route === 'comunidad' ? (
        <CommunityPage
          lang={lang}
          copy={copy}
          onGoHome={() => navigateToRoute('home')}
          onGoBlog={() => navigateToRoute('blog')}
          onGoPrivacy={() => navigateToRoute('privacidad')}
        />
      ) : activePost ? (
        <BlogPostPage
          post={activePost}
          allPosts={copy.posts}
          copy={copy}
          onGoHome={() => navigateToRoute('home')}
          onGoBlog={() => navigateToRoute('blog')}
          onSelectPost={openPostById}
        />
      ) : (
      <main>
        {/* 1. HERO MONUMENTAL */}
        <section
          id="inicio"
          className="screen in-view pt-24 pb-14 px-5 sm:px-8 lg:px-[4.5vw]"
        >
          <div className="w-full max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-[1.32fr_0.68fr] gap-10 lg:gap-12 items-center text-center lg:text-left">
            <div className="text-layer">
              <span className="eyebrow reveal mb-5">{copy.hero.eyebrow}</span>
              <h1 className="reveal delay-1 title-shadow text-[clamp(2.55rem,5.3vw,4.95rem)] font-black leading-[1.06] tracking-[-0.025em] mb-[26px]">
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
                  href="#libro"
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo('libro');
                  }}
                  className="btn-pu btn-pu-ghost"
                >
                  {copy.hero.ctaSecondary}
                </a>
              </div>
            </div>

            {/* Isotipo oficial PU orbital (PNG oficial + 3 anillos + halo + lerp) */}
            <div className="reveal delay-1 lg:justify-self-end w-full lg:w-[min(460px,100%)]">
              <HeroOrbitalEye theme={theme} alt={copy.hero.isotipoAlt} />
            </div>
          </div>

          <a
            href="#blog"
            onClick={(e) => {
              e.preventDefault();
              navigateTo('blog');
            }}
            aria-label={copy.hero.scrollAria}
            className="hidden sm:flex absolute bottom-7 left-1/2 -translate-x-1/2 flex-col items-center gap-2.5 text-[0.68rem] tracking-[0.24em] uppercase transition-colors z-20 body-shadow"
            style={{ color: 'var(--text-secondary)' }}
          >
            <span>{copy.hero.scrollLabel}</span>
            <span className="scroll-line" />
          </a>
        </section>

        {/* 2. BLOG (Featured essay + 5 ensayos interactivos con peso visual) */}
        <section
          id="blog"
          className="screen blog-screen out-down pt-[112px] pb-[84px] px-[6vw]"
        >
          <HomeBlogShowcase
            posts={copy.posts}
            copy={copy.blog}
            onSelectPost={openPostById}
            onGoBlog={() => navigateToRoute('blog')}
          />
        </section>

        {/* 3–5. TRES PILARES FUNDAMENTALES (con pantalla dedicada para el juego tras Pilar 01) */}
        {copy.pillars.map((pillar) => (
          <Fragment key={pillar.id}>
            <section
              id={pillar.id}
              className="screen out-down pt-[108px] pb-[72px] px-[6vw]"
            >
              <div className="w-full max-w-[1220px] mx-auto text-layer">
                <span
                  className="reveal body-shadow block text-[0.8rem] font-bold tracking-[0.22em] mb-6 tabular-nums"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  {pillar.eyebrow}
                </span>
                <h2 className="reveal delay-1 title-shadow text-[clamp(2.9rem,7.2vw,6.6rem)] font-black tracking-[-0.035em] leading-none mb-8">
                  {pillar.title}
                  <span className="accent-it">{pillar.titleAccent}</span>
                </h2>
                <p
                  className="reveal delay-2 body-shadow text-[clamp(1.15rem,2vw,1.58rem)] max-w-[760px] leading-[1.6] font-light"
                  style={{ color: 'var(--text-body)' }}
                >
                  {pillar.copy}
                </p>
              </div>
            </section>

            {pillar.id === 'pilar-percepcion' && (
              <section
                id="juego-percepcion"
                className="screen out-down pt-[108px] pb-[72px] px-[6vw]"
              >
                <PerceptionLens lang={lang} />
              </section>
            )}
          </Fragment>
        ))}

        {/* 6. LIBRO: LA CLAVE DE LA VIBRACIÓN */}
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
                className="reveal delay-2 list-none max-w-[580px] mx-auto lg:mx-0 mb-8 pt-5 border-t space-y-2.5 text-[0.95rem] font-light text-left"
                style={{
                  borderColor: 'var(--border-subtle)',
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
                  href="/libros/la-clave-de-la-vibracion/"
                  onClick={(e) => {
                    e.preventDefault();
                    navigateToRoute('libro');
                  }}
                  className="btn-pu btn-pu-ghost"
                >
                  {lang === 'es' ? 'Ver página del libro' : 'View book page'}
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* 7. TIKTOK */}
        <section
          id="tiktok"
          className="screen out-down pt-[108px] pb-[72px] px-[6vw]"
        >
          <div className="w-full max-w-[790px] mx-auto text-center text-layer">
            <span className="eyebrow reveal mb-5">{copy.tiktok.eyebrow}</span>
            <h2 className="reveal delay-1 title-shadow text-[clamp(2.25rem,5vw,4.2rem)] font-black tracking-[-0.03em] leading-[1.1] mb-6">
              {copy.tiktok.titleStart}
              <span className="accent-it">{copy.tiktok.titleAccent}</span>
            </h2>
            <p
              className="reveal delay-2 body-shadow text-[clamp(1.02rem,1.8vw,1.26rem)] leading-[1.68] mb-[38px] font-light"
              style={{ color: 'var(--text-body)' }}
            >
              {copy.tiktok.copy}
            </p>
            <a
              href={SITE_DATA.links.tiktok}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-pu btn-pu-ghost reveal delay-2"
            >
              {copy.tiktok.cta}
            </a>
          </div>
        </section>

        {/* 8. SOBRE PERCEPCIÓN UNIVERSAL */}
        <section
          id="proyecto"
          className="screen out-down pt-[108px] pb-[72px] px-[6vw]"
        >
          <div className="w-full max-w-[790px] mx-auto text-center text-layer">
            <span className="eyebrow reveal mb-5">{copy.project.eyebrow}</span>
            <h2 className="reveal delay-1 title-shadow text-[clamp(2.25rem,5vw,4.2rem)] font-black tracking-[-0.03em] leading-[1.1] mb-6">
              {copy.project.titleStart}
              <span className="accent-it">{copy.project.titleAccent}</span>
            </h2>
            <p
              className="reveal delay-2 body-shadow text-[clamp(1.02rem,1.8vw,1.26rem)] leading-[1.68] font-light mb-[38px]"
              style={{ color: 'var(--text-body)' }}
            >
              {copy.project.copy}
            </p>
            <a
              href="/sobre-percepcion/"
              onClick={(e) => {
                e.preventDefault();
                navigateToRoute('sobre-percepcion');
              }}
              className="btn-pu btn-pu-ghost reveal delay-2"
            >
              {lang === 'es' ? 'Leer el manifiesto' : 'Read the manifesto'}
            </a>
          </div>
        </section>

        {/* 8b. SOBRE EL AUTOR: ERICK NAVARRETE (isotipo temporal listo para retrato) */}
        <section
          id="autor"
          className="screen out-down pt-[108px] pb-[72px] px-[6vw]"
        >
          <div className="w-full max-w-[1080px] mx-auto grid grid-cols-1 lg:grid-cols-[310px_1fr] gap-12 lg:gap-[72px] items-center text-center lg:text-left">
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
              <p
                className="reveal delay-2 body-shadow text-[clamp(1.02rem,1.65vw,1.18rem)] max-w-[600px] mx-auto lg:mx-0 leading-[1.72] font-normal mb-4"
                style={{ color: 'var(--text-primary)' }}
              >
                {copy.author.p1}
              </p>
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
                  {copy.nav.aboutErick}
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
                  href="https://www.ericknavarrete.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-pu btn-pu-ghost btn-pu-sm"
                >
                  {copy.author.ctaSite}
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* 9. CTA PRINCIPAL */}
        <section
          id="empieza"
          className="screen out-down pt-[108px] pb-[72px] px-[6vw]"
        >
          <div className="w-full max-w-[790px] mx-auto text-center text-layer">
            <span className="eyebrow reveal mb-5">{copy.start.eyebrow}</span>
            <h2 className="reveal delay-1 title-shadow text-[clamp(2.25rem,5vw,4.2rem)] font-black tracking-[-0.03em] leading-[1.1] mb-6">
              {copy.start.titleStart}
              <span className="accent-it">{copy.start.titleAccent}</span>
            </h2>
            <p
              className="reveal delay-2 body-shadow text-[clamp(1.02rem,1.8vw,1.26rem)] leading-[1.68] mb-[38px] font-light"
              style={{ color: 'var(--text-body)' }}
            >
              {copy.start.copyStart}
              <em
                className="italic font-normal"
                style={{ color: 'var(--text-accent-em)' }}
              >
                {copy.start.copyBook}
              </em>
              {copy.start.copyEnd}
            </p>
            <div className="reveal delay-2 flex flex-wrap gap-4 items-center justify-center">
              <a
                href="/blog/"
                onClick={(e) => {
                  e.preventDefault();
                  navigateToRoute('blog');
                }}
                className="btn-pu btn-pu-primary"
              >
                {copy.start.ctaPrimary}
              </a>
              <a
                href={SITE_DATA.links.amazonBook}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-pu btn-pu-ghost"
              >
                {copy.start.ctaSecondary}
              </a>
            </div>
          </div>
        </section>

        {/* 10. FUTURA COMUNIDAD */}
        <section
          id="comunidad"
          className="screen out-down pt-[108px] pb-[72px] px-[6vw]"
        >
          <div className="w-full max-w-[790px] mx-auto text-center text-layer">
            <span className="eyebrow reveal mb-5">{copy.community.eyebrow}</span>
            <h2 className="reveal delay-1 title-shadow text-[clamp(2.25rem,5vw,4.2rem)] font-black tracking-[-0.03em] leading-[1.1] mb-6">
              {copy.community.titleStart}
              <span className="accent-it">{copy.community.titleAccent}</span>
            </h2>
            <p
              className="reveal delay-2 body-shadow text-[clamp(1.02rem,1.8vw,1.26rem)] leading-[1.68] mb-[38px] font-light"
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
                {lang === 'es'
                  ? 'O cuéntanos qué te interesa en la comunidad →'
                  : 'Or tell us what interests you in the community →'}
              </a>
            </div>
          </div>
        </section>
      </main>
      )}

      {/* 11. FOOTER ANIMADO CON LOGO OFICIAL STACKED Y BOTÓN VOLVER ARRIBA */}
      <footer
        id="footer"
        className="screen out-down pt-[108px] pb-[56px] px-5 sm:px-8 lg:px-[4.5vw]"
      >
          <div className="w-full max-w-[1440px] mx-auto relative z-10">
            <div
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.8fr_1fr_1fr_1fr] gap-11 pb-14 border-b"
              style={{ borderColor: 'var(--border-subtle)' }}
            >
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
                  className="text-[0.92rem] max-w-[300px] leading-[1.65] font-light body-shadow"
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
                <ul className="list-none grid gap-3 text-[0.9rem] font-light">
                  <li>
                    <a
                      href="/"
                      onClick={(e) => {
                        e.preventDefault();
                        navigateToRoute('home');
                      }}
                      className="footer-link-pu"
                    >
                      {copy.footer.exploreHome}
                    </a>
                  </li>
                  <li>
                    <a
                      href="/blog/"
                      onClick={(e) => {
                        e.preventDefault();
                        navigateToRoute('blog');
                      }}
                      className="footer-link-pu"
                    >
                      {copy.footer.exploreBlog}
                    </a>
                  </li>
                  <li>
                    <a
                      href="/sobre-erick/"
                      onClick={(e) => {
                        e.preventDefault();
                        navigateToRoute('sobre-erick');
                      }}
                      className="footer-link-pu"
                    >
                      {copy.footer.exploreAboutErick}
                    </a>
                  </li>
                  <li>
                    <a
                      href="/sobre-percepcion/"
                      onClick={(e) => {
                        e.preventDefault();
                        navigateToRoute('sobre-percepcion');
                      }}
                      className="footer-link-pu"
                    >
                      {copy.footer.exploreEditorial}
                    </a>
                  </li>
                  <li>
                    <a
                      href="/libros/la-clave-de-la-vibracion/"
                      onClick={(e) => {
                        e.preventDefault();
                        navigateToRoute('libro');
                      }}
                      className="footer-link-pu"
                    >
                      {copy.footer.exploreBook}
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
                      {copy.footer.exploreCommunity}
                    </a>
                  </li>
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
                  <li>
                    <button
                      type="button"
                      onClick={() => openLegal('sitemap')}
                      className="footer-link-pu bg-transparent border-0 p-0 cursor-pointer text-left text-[0.9rem] font-light"
                    >
                      {copy.footer.legalSitemap}
                    </button>
                  </li>
                </ul>
              </div>
            </div>

            <div
              className="reveal delay-4 pt-7 flex flex-col sm:flex-row items-center justify-between gap-5 text-[0.82rem] font-light"
              style={{ color: 'var(--text-secondary)' }}
            >
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-4 gap-y-1 text-center sm:text-left">
                <span>
                  © {SITE_DATA.year} {SITE_DATA.brandName}. {copy.footer.rights}
                </span>
                <span aria-hidden="true" className="hidden sm:inline opacity-40">
                  ·
                </span>
                <span>{SITE_DATA.domain}</span>
                <span aria-hidden="true" className="hidden sm:inline opacity-40">
                  ·
                </span>
                <a
                  href="https://www.ericknavarrete.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-link-pu"
                >
                  {copy.footer.designerPrefix} {copy.footer.designerName}
                </a>
              </div>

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
