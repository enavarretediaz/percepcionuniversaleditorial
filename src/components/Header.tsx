import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, Moon, Sun, X } from 'lucide-react';
import { HeaderBrandLogo } from './PercepcionLogo';
import {
  type Language,
  type LocalizedContent,
  type ThemeMode,
} from '../data/siteData';

export type HeaderRouteKey =
  | 'home'
  | 'blog'
  | 'sobre-erick'
  | 'sobre-percepcion'
  | 'libro'
  | 'comunidad'
  | 'legal';

interface HeaderProps {
  activeSection: string;
  activePage: HeaderRouteKey;
  onNavigateBlog: () => void;
  onNavigateAboutErick: () => void;
  onNavigateEditorial: () => void;
  onNavigateBook: () => void;
  onNavigateCommunity: () => void;
  onGoHome: () => void;
  lang: Language;
  onChangeLang: (lang: Language) => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
  copy: LocalizedContent;
}

export function Header({
  activeSection,
  activePage,
  onNavigateBlog,
  onNavigateAboutErick,
  onNavigateEditorial,
  onNavigateBook,
  onNavigateCommunity,
  onGoHome,
  lang,
  onChangeLang,
  theme,
  onToggleTheme,
  copy,
}: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!aboutOpen) return;
    const onPointerDown = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setAboutOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setAboutOpen(false);
    };
    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [aboutOpen]);

  const closeMenus = () => {
    setMobileOpen(false);
    setAboutOpen(false);
  };

  const isBlogActive = activePage === 'blog' || (activePage === 'home' && activeSection === 'blog');
  const isAboutActive =
    activePage === 'sobre-erick' ||
    activePage === 'sobre-percepcion' ||
    (activePage === 'home' && (activeSection === 'proyecto' || activeSection === 'autor'));
  const isBookActive =
    activePage === 'libro' || (activePage === 'home' && activeSection === 'libro');

  return (
    <header id="site-header" className={`site-header ${scrolled ? 'scrolled' : ''}`}>
      <div className="mx-auto max-w-[1440px] h-[72px] lg:h-[78px] px-4 sm:px-6 lg:px-[4vw] flex items-center justify-between lg:grid lg:grid-cols-[1fr_auto_1fr] gap-4 lg:gap-8">
        {/* Desktop Left Navigation — balanced symmetrically toward center */}
        <nav
          aria-label={copy.meta.headerNavLeftAria}
          className="hidden lg:flex items-center justify-end gap-6 xl:gap-8"
        >
          <a
            href="/blog/"
            onClick={(e) => {
              e.preventDefault();
              closeMenus();
              onNavigateBlog();
            }}
            className={`nav-link-pu ${isBlogActive ? 'active' : ''}`}
          >
            {copy.nav.blog}
          </a>

          {/* Subtle "Sobre" dropdown grouping Sobre Erick + La Editorial */}
          <div
            ref={dropdownRef}
            className="relative"
            onMouseEnter={() => setAboutOpen(true)}
            onMouseLeave={() => setAboutOpen(false)}
          >
            <button
              type="button"
              onClick={() => setAboutOpen((prev) => !prev)}
              aria-expanded={aboutOpen}
              aria-haspopup="menu"
              className={`nav-link-pu bg-transparent border-0 p-0 cursor-pointer inline-flex items-center gap-1.5 ${
                isAboutActive ? 'active' : ''
              }`}
            >
              <span>{copy.nav.about}</span>
              <ChevronDown
                size={13}
                strokeWidth={2}
                className={`transition-transform duration-300 ${aboutOpen ? 'rotate-180' : ''}`}
              />
            </button>

            <div
              role="menu"
              className={`absolute top-full left-1/2 -translate-x-1/2 pt-3 transition-all duration-250 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                aboutOpen
                  ? 'opacity-100 translate-y-0 pointer-events-auto'
                  : 'opacity-0 -translate-y-1.5 pointer-events-none'
              }`}
            >
              <div
                className="min-w-[196px] py-2 rounded-[10px] border backdrop-blur-xl shadow-2xl"
                style={{
                  background: 'var(--bg-mobile-menu)',
                  borderColor: 'var(--border-subtle)',
                }}
              >
                <a
                  href="/sobre-erick/"
                  role="menuitem"
                  onClick={(e) => {
                    e.preventDefault();
                    closeMenus();
                    onNavigateAboutErick();
                  }}
                  className="block px-4 py-2.5 text-[0.76rem] font-bold uppercase tracking-[0.14em] transition-colors hover:opacity-100"
                  style={{
                    color:
                      activePage === 'sobre-erick'
                        ? 'var(--text-primary)'
                        : 'var(--text-secondary)',
                    background:
                      activePage === 'sobre-erick' ? 'var(--bg-surface-alt)' : 'transparent',
                  }}
                >
                  {copy.nav.aboutErick}
                </a>
                <a
                  href="/sobre-percepcion/"
                  role="menuitem"
                  onClick={(e) => {
                    e.preventDefault();
                    closeMenus();
                    onNavigateEditorial();
                  }}
                  className="block px-4 py-2.5 text-[0.76rem] font-bold uppercase tracking-[0.14em] transition-colors hover:opacity-100"
                  style={{
                    color:
                      activePage === 'sobre-percepcion'
                        ? 'var(--text-primary)'
                        : 'var(--text-secondary)',
                    background:
                      activePage === 'sobre-percepcion'
                        ? 'var(--bg-surface-alt)'
                        : 'transparent',
                  }}
                >
                  {copy.nav.aboutEditorial}
                </a>
              </div>
            </div>
          </div>

          <a
            href="/libros/la-clave-de-la-vibracion/"
            onClick={(e) => {
              e.preventDefault();
              closeMenus();
              onNavigateBook();
            }}
            className={`nav-link-pu ${isBookActive ? 'active' : ''}`}
          >
            {copy.nav.book}
          </a>
        </nav>

        {/* Center Brand Logo */}
        <div className="flex items-center justify-center shrink-0">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              closeMenus();
              onGoHome();
            }}
            aria-label={copy.meta.homeAriaLabel}
            className="inline-flex items-center whitespace-nowrap shrink-0 transition-transform duration-300 hover:scale-[1.03] hover:opacity-92"
          >
            <HeaderBrandLogo theme={theme} />
          </a>
        </div>

        {/* Desktop Right Controls & CTA — anchored symmetrically toward center */}
        <nav
          aria-label={copy.meta.headerNavRightAria}
          className="hidden lg:flex items-center justify-start gap-3"
        >
          {/* Language Switch ES | EN */}
          <div
            role="group"
            aria-label={copy.meta.langSwitchAria}
            className="header-switch"
          >
            <button
              type="button"
              onClick={() => onChangeLang('es')}
              aria-pressed={lang === 'es'}
              className={`header-switch-btn ${lang === 'es' ? 'active' : ''}`}
            >
              ES
            </button>
            <button
              type="button"
              onClick={() => onChangeLang('en')}
              aria-pressed={lang === 'en'}
              className={`header-switch-btn ${lang === 'en' ? 'active' : ''}`}
            >
              EN
            </button>
          </div>

          {/* Theme Toggle */}
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={
              theme === 'dark' ? copy.meta.themeToLight : copy.meta.themeToDark
            }
            title={
              theme === 'dark' ? copy.meta.themeToLight : copy.meta.themeToDark
            }
            className="header-icon-btn"
          >
            {theme === 'dark' ? (
              <Sun size={15} strokeWidth={1.8} />
            ) : (
              <Moon size={15} strokeWidth={1.8} />
            )}
          </button>

          {/* Comunidad / Community — Elevated Primary CTA */}
          <a
            href="/comunidad/"
            onClick={(e) => {
              e.preventDefault();
              closeMenus();
              onNavigateCommunity();
            }}
            className="btn-pu btn-pu-primary btn-pu-sm ml-1"
          >
            {copy.nav.community}
          </a>
        </nav>

        {/* Mobile / Tablet Compact Controls */}
        <div className="flex lg:hidden items-center justify-end gap-2">
          <div
            role="group"
            aria-label={copy.meta.langSwitchAria}
            className="header-switch"
          >
            <button
              type="button"
              onClick={() => onChangeLang('es')}
              aria-pressed={lang === 'es'}
              className={`header-switch-btn ${lang === 'es' ? 'active' : ''}`}
            >
              ES
            </button>
            <button
              type="button"
              onClick={() => onChangeLang('en')}
              aria-pressed={lang === 'en'}
              className={`header-switch-btn ${lang === 'en' ? 'active' : ''}`}
            >
              EN
            </button>
          </div>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={
              theme === 'dark' ? copy.meta.themeToLight : copy.meta.themeToDark
            }
            className="header-icon-btn"
          >
            {theme === 'dark' ? (
              <Sun size={15} strokeWidth={1.8} />
            ) : (
              <Moon size={15} strokeWidth={1.8} />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? copy.meta.closeMenu : copy.meta.openMenu}
            className="p-2 min-h-[40px] min-w-[40px] flex items-center justify-center rounded-full cursor-pointer"
            style={{ color: 'var(--text-primary)' }}
          >
            {mobileOpen ? (
              <X size={20} strokeWidth={1.6} />
            ) : (
              <Menu size={20} strokeWidth={1.6} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] backdrop-blur-xl ${
          mobileOpen
            ? 'max-h-[460px] opacity-100 border-b'
            : 'max-h-0 opacity-0 pointer-events-none'
        }`}
        style={{
          background: 'var(--bg-mobile-menu)',
          borderColor: 'var(--border-subtle)',
        }}
      >
        <nav
          aria-label={copy.meta.mobileNavAria}
          className="px-6 py-7 flex flex-col gap-3 max-w-[460px] mx-auto text-center"
        >
          {[
            {
              href: '/blog/',
              label: copy.nav.blog,
              active: activePage === 'blog',
              onClick: onNavigateBlog,
            },
            {
              href: '/sobre-erick/',
              label: copy.nav.aboutErick,
              active: activePage === 'sobre-erick',
              onClick: onNavigateAboutErick,
            },
            {
              href: '/sobre-percepcion/',
              label: copy.nav.aboutEditorial,
              active: activePage === 'sobre-percepcion',
              onClick: onNavigateEditorial,
            },
            {
              href: '/libros/la-clave-de-la-vibracion/',
              label: copy.nav.bookFull,
              active: activePage === 'libro',
              onClick: onNavigateBook,
            },
          ].map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => {
                e.preventDefault();
                closeMenus();
                item.onClick();
              }}
              className="py-2.5 text-[0.86rem] uppercase tracking-[0.12em] border-b transition-colors"
              style={{
                color: item.active ? 'var(--text-primary)' : 'var(--text-secondary)',
                borderColor: 'var(--border-subtle)',
              }}
            >
              {item.label}
            </a>
          ))}
          <a
            href="/comunidad/"
            onClick={(e) => {
              e.preventDefault();
              closeMenus();
              onNavigateCommunity();
            }}
            className="btn-pu btn-pu-primary mt-3 w-full"
          >
            {copy.nav.community}
          </a>
        </nav>
      </div>
    </header>
  );
}
