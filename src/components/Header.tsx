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
      <div className="mx-auto w-full max-w-[1440px] h-[72px] lg:h-[78px] px-5 sm:px-8 lg:px-[4.5vw] flex items-center justify-between lg:grid lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] gap-4 lg:gap-8">
        {/* Left: Brand Logo */}
        <div className="flex items-center justify-start min-w-0 shrink-0">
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

        {/* Center: Desktop Navigation Menu */}
        <nav
          aria-label={copy.meta.headerNavLeftAria}
          className="hidden lg:flex items-center justify-center gap-7 xl:gap-9"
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

          {/* Subtle "Sobre" dropdown anchored to full header height so card clears the header line */}
          <div
            ref={dropdownRef}
            className="relative h-[72px] lg:h-[78px] flex items-center"
            onMouseEnter={() => setAboutOpen(true)}
            onMouseLeave={() => setAboutOpen(false)}
          >
            <button
              type="button"
              onClick={() => setAboutOpen((prev) => !prev)}
              aria-expanded={aboutOpen}
              aria-haspopup="menu"
              className={`nav-link-pu bg-transparent border-0 cursor-pointer inline-flex items-center gap-1.5 ${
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
              className={`absolute top-full left-1/2 -translate-x-1/2 pt-2.5 transition-all duration-250 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                aboutOpen
                  ? 'opacity-100 translate-y-0 pointer-events-auto'
                  : 'opacity-0 -translate-y-1.5 pointer-events-none'
              }`}
            >
              <div
                className="min-w-[224px] p-1.5 rounded-[14px] border backdrop-blur-2xl"
                style={{
                  background: 'var(--bg-dropdown)',
                  borderColor: 'var(--border-strong)',
                  boxShadow:
                    theme === 'dark'
                      ? '0 22px 48px rgba(0, 0, 0, 0.72)'
                      : '0 18px 40px rgba(17, 17, 20, 0.16)',
                }}
              >
                {[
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
                ].map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    role="menuitem"
                    onClick={(e) => {
                      e.preventDefault();
                      closeMenus();
                      item.onClick();
                    }}
                    className="flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-[9px] text-[0.75rem] font-bold uppercase tracking-[0.14em] transition-colors duration-200 hover:bg-[var(--bg-surface-alt)] no-underline whitespace-nowrap"
                    style={{
                      color: item.active ? 'var(--text-primary)' : 'var(--text-secondary)',
                      background: item.active ? 'var(--bg-surface-alt)' : 'transparent',
                    }}
                  >
                    <span>{item.label}</span>
                    {item.active && (
                      <span
                        aria-hidden="true"
                        className="w-1.5 h-1.5 rounded-full shrink-0"
                        style={{ background: 'var(--text-primary)' }}
                      />
                    )}
                  </a>
                ))}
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

        {/* Right: Switches & Primary CTA */}
        <nav
          aria-label={copy.meta.headerNavRightAria}
          className="hidden lg:flex items-center justify-end gap-2.5 min-w-0"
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
            className="btn-pu btn-pu-primary btn-pu-sm ml-0.5"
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
        className={`lg:hidden overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] backdrop-blur-2xl ${
          mobileOpen
            ? 'max-h-[460px] opacity-100 border-t border-b'
            : 'max-h-0 opacity-0 pointer-events-none'
        }`}
        style={{
          background: 'var(--bg-mobile-menu)',
          borderColor: 'var(--border-subtle)',
        }}
      >
        <nav
          aria-label={copy.meta.mobileNavAria}
          className="px-5 sm:px-8 py-6 flex flex-col gap-1.5 max-w-[460px] mx-auto text-center"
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
              className="py-3 px-4 rounded-[10px] text-[0.84rem] font-bold uppercase tracking-[0.14em] transition-colors no-underline"
              style={{
                color: item.active ? 'var(--text-primary)' : 'var(--text-secondary)',
                background: item.active ? 'var(--bg-surface-alt)' : 'transparent',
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
