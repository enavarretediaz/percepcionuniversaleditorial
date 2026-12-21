import { ArrowLeft, ArrowRight } from 'lucide-react';
import { AuthorIsotipoFrame } from './PercepcionLogo';
import {
  type LocalizedContent,
  SITE_DATA,
  type ThemeMode,
} from '../data/siteData';

interface AboutErickPageProps {
  theme: ThemeMode;
  copy: LocalizedContent;
  onGoHome: () => void;
  onGoBlog: () => void;
}

/**
 * Dedicated author page (/sobre-erick/) with Bold+Italic display typography
 * and spacious editorial layout without horizontal cutting lines.
 */
export function AboutErickPage({
  theme,
  copy,
  onGoHome,
  onGoBlog,
}: AboutErickPageProps) {
  const page = copy.pages.aboutErick;

  return (
    <main className="relative z-10 pt-[118px] sm:pt-[140px] pb-[96px] px-[6vw]">
      <div className="w-full max-w-[1120px] mx-auto text-layer">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="mb-10 flex flex-wrap items-center gap-2.5 text-[0.76rem] font-bold uppercase tracking-[0.16em] body-shadow"
          style={{ color: 'var(--text-secondary)' }}
        >
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onGoHome();
            }}
            className="footer-link-pu"
          >
            {copy.blog.breadcrumbHome}
          </a>
          <span aria-hidden="true" className="opacity-45">
            /
          </span>
          <span aria-current="page" style={{ color: 'var(--text-primary)' }}>
            {page.breadcrumbLabel}
          </span>
        </nav>

        {/* Hero */}
        <header className="grid grid-cols-1 lg:grid-cols-[310px_1fr] gap-12 lg:gap-16 items-center text-center lg:text-left mb-16 sm:mb-24">
          <div>
            <AuthorIsotipoFrame theme={theme} alt={page.portraitAlt} />
          </div>

          <div>
            <span className="eyebrow mb-4">{page.eyebrow}</span>
            <h1
              className="title-shadow text-[clamp(2.45rem,5.4vw,4.35rem)] font-black leading-[1.06] tracking-[-0.03em] mb-4"
              style={{ color: 'var(--text-primary)' }}
            >
              {page.titleStart}
              <span className="accent-it">{page.titleAccent}</span>
            </h1>
            <p
              className="body-shadow text-[0.82rem] font-bold uppercase tracking-[0.18em] mb-6"
              style={{ color: 'var(--text-secondary)' }}
            >
              {page.subtitle}
            </p>
            <p
              className="body-shadow text-[clamp(1.06rem,1.8vw,1.26rem)] font-light leading-[1.72] max-w-[640px] mx-auto lg:mx-0"
              style={{ color: 'var(--text-body)' }}
            >
              {page.intro}
            </p>
          </div>
        </header>

        {/* Story Sections */}
        <section className="space-y-16 sm:space-y-20 mb-20">
          {page.sections.map((section, idx) => (
            <article
              key={idx}
              className="grid grid-cols-1 md:grid-cols-[110px_1fr] gap-4 md:gap-10 items-start"
            >
              <span
                className="body-shadow text-[0.95rem] font-light italic tracking-[0.18em] pt-2 tabular-nums opacity-70"
                style={{ color: 'var(--text-secondary)' }}
              >
                {String(idx + 1).padStart(2, '0')}
              </span>
              <div className="max-w-[760px]">
                <h2
                  className="title-shadow text-[clamp(1.7rem,3.2vw,2.45rem)] font-black tracking-[-0.025em] leading-[1.12] mb-6"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {section.headingStart}
                  <span className="accent-it">{section.headingAccent}</span>
                </h2>
                <div className="space-y-4">
                  {section.paragraphs.map((p, pIdx) => (
                    <p
                      key={pIdx}
                      className="body-shadow text-[1.06rem] sm:text-[1.12rem] font-light leading-[1.82]"
                      style={{ color: 'var(--text-body)' }}
                    >
                      {p}
                    </p>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </section>

        {/* Closing invitation + Signature */}
        <section className="max-w-[820px]">
          <h2
            className="title-shadow text-[clamp(1.85rem,3.6vw,2.85rem)] font-black tracking-[-0.025em] leading-[1.12] mb-5"
            style={{ color: 'var(--text-primary)' }}
          >
            {page.closingHeadingStart}
            <span className="accent-it">{page.closingHeadingAccent}</span>
          </h2>
          <p
            className="body-shadow text-[1.08rem] sm:text-[1.16rem] font-light leading-[1.78] mb-9"
            style={{ color: 'var(--text-body)' }}
          >
            {page.closingCopy}
          </p>

          <div className="flex flex-wrap items-center gap-4 mb-16">
            <a
              href={SITE_DATA.links.tiktok}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-pu btn-pu-primary"
            >
              <span>{page.ctaPrimary}</span>
              <ArrowRight size={15} strokeWidth={2} />
            </a>
            <a
              href="/blog/"
              onClick={(e) => {
                e.preventDefault();
                onGoBlog();
              }}
              className="btn-pu btn-pu-ghost"
            >
              {page.ctaSecondary}
            </a>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pt-2">
            <div>
              <p
                className="title-shadow text-[1.5rem] font-black tracking-[-0.02em] mb-1"
                style={{ color: 'var(--text-primary)' }}
              >
                {page.signatureName}
              </p>
              <p
                className="body-shadow text-[0.9rem] font-light"
                style={{ color: 'var(--text-secondary)' }}
              >
                {page.signatureRole}
              </p>
            </div>

            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onGoHome();
              }}
              className="btn-pu btn-pu-ghost btn-pu-sm self-start sm:self-auto"
            >
              <ArrowLeft size={14} strokeWidth={1.8} />
              <span>{copy.blog.backToHome}</span>
            </a>
          </div>
        </section>
      </div>
    </main>
  );
}
