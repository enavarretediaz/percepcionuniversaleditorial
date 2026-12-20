import { useEffect, useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { HeaderBrandLogo } from './PercepcionLogo';
import {
  type Language,
  type LocalizedContent,
  type ThemeMode,
} from '../data/siteData';

interface HeaderProps {
  activeSection: string;
  isBlogRoute: boolean;
  onNavigate: (id: string) => void;
  onNavigateBlog: () => void;
  onGoHome: () => void;
  lang: Language;
  onChangeLang: (lang: Language) => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
  copy: LocalizedContent;
}

export function Header({
  activeSection,
  isBlogRoute,
  onNavigate,
  onNavigateBlog,
  onGoHome,
  lang,
  onChangeLang,
  theme,
  onToggleTheme,
  copy,
}: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLink = (id: string) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  const isPilaresActive =
    activeSection === 'pilar-percepcion' ||
    activeSection === 'pilar-consciencia' ||
    activeSection === 'pilar-espiritualidad';

  return (
    <header id="site-header" className={`site-header ${scrolled ? 'scrolled' : ''}`}>
      <div className="mx-auto max-w-[1440px] h-[72px] lg:h-[78px] px-4 sm:px-6 lg:px-[4vw] flex items-center justify-between lg:grid lg:grid-cols-[1fr_auto_1fr] gap-4 lg:gap-8">
        {/* Desktop Left Navigation — anchored toward center */}
        <nav
          aria-label={copy.meta.headerNavLeftAria}
          className="hidden lg:flex items-center justify-end gap-6 xl:gap-8"
        >
          <a
            href="/blog/"
            onClick={(e) => {
              e.preventDefault();
              setMobileOpen(false);
              onNavigateBlog();
            }}
            className={`nav-link-pu ${
              isBlogRoute || activeSection === 'blog' ? 'active' : ''
            }`}
          >
            {copy.nav.blog}
          </a>
          <a
            href="#pilar-percepcion"
            onClick={(e) => {
              e.preventDefault();
              handleLink('pilar-percepcion');
            }}
            className={`nav-link-pu ${isPilaresActive ? 'active' : ''}`}
          >
            {copy.nav.pillars}
          </a>
          <a
            href="#libro"
            onClick={(e) => {
              e.preventDefault();
              handleLink('libro');
            }}
            className={`nav-link-pu ${activeSection === 'libro' ? 'active' : ''}`}
          >
            {copy.nav.book}
          </a>
          <a
            href="#proyecto"
            onClick={(e) => {
              e.preventDefault();
              handleLink('proyecto');
            }}
            className={`nav-link-pu ${activeSection === 'proyecto' ? 'active' : ''}`}
          >
            {copy.nav.project}
          </a>
        </nav>

        {/* Center Brand Logo */}
        <div className="flex items-center justify-center shrink-0">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              setMobileOpen(false);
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
            href="#comunidad"
            onClick={(e) => {
              e.preventDefault();
              handleLink('comunidad');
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
            ? 'max-h-[420px] opacity-100 border-b'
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
          <a
            href="/blog/"
            onClick={(e) => {
              e.preventDefault();
              setMobileOpen(false);
              onNavigateBlog();
            }}
            className="py-2.5 text-[0.86rem] uppercase tracking-[0.12em] border-b transition-colors"
            style={{
              color: isBlogRoute ? 'var(--text-primary)' : 'var(--text-secondary)',
              borderColor: 'var(--border-subtle)',
            }}
          >
            {copy.nav.blog}
          </a>
          {[
            { id: 'pilar-percepcion', label: copy.nav.pillars },
            { id: 'libro', label: copy.nav.bookFull },
            { id: 'proyecto', label: copy.nav.project },
          ].map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => {
                e.preventDefault();
                handleLink(item.id);
              }}
              className="py-2.5 text-[0.86rem] uppercase tracking-[0.12em] border-b transition-colors"
              style={{
                color: 'var(--text-secondary)',
                borderColor: 'var(--border-subtle)',
              }}
            >
              {item.label}
            </a>
          ))}
          <a
            href="#comunidad"
            onClick={(e) => {
              e.preventDefault();
              handleLink('comunidad');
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
