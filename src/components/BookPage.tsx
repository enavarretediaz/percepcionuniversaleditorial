import { ArrowLeft, ArrowRight } from 'lucide-react';
import { BookCover3D } from './BookCover3D';
import {
  type LocalizedContent,
  SITE_DATA,
  type ThemeMode,
} from '../data/siteData';

interface BookPageProps {
  theme: ThemeMode;
  copy: LocalizedContent;
  onGoHome: () => void;
  onGoWorks: () => void;
}

/**
 * Dedicated landing page for La clave de la vibración
 * (/obras/la-clave-de-la-vibracion/) reusing BookCover3D with
 * Bold+Italic typography and spacious breathing room (no cutting lines).
 */
export function BookPage({
  theme,
  copy,
  onGoHome,
  onGoWorks,
}: BookPageProps) {
  const page = copy.pages.bookLanding;

  return (
    <main className="relative z-10 pt-[118px] sm:pt-[140px] pb-[96px] px-[6vw]">
      <div className="w-full max-w-[1160px] mx-auto text-layer">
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
          <a
            href="/obras/"
            onClick={(e) => {
              e.preventDefault();
              onGoWorks();
            }}
            className="footer-link-pu"
          >
            {page.breadcrumbWorks}
          </a>
          <span aria-hidden="true" className="opacity-45">
            /
          </span>
          <span aria-current="page" style={{ color: 'var(--text-primary)' }}>
            {page.titlePlain}
          </span>
        </nav>

        {/* Hero with reused interactive 3D cover */}
        <header className="grid grid-cols-1 lg:grid-cols-[345px_1fr] gap-12 lg:gap-16 items-center text-center lg:text-left mb-20 sm:mb-24">
          <div>
            <BookCover3D
              theme={theme}
              ariaLabel={copy.book.coverAria}
              imageSrc={SITE_DATA.assets.bookCover}
              imageAlt={copy.book.coverAlt}
              href={SITE_DATA.links.amazonBook}
            />
          </div>

          <div>
            <span className="eyebrow mb-4">{page.eyebrow}</span>
            <h1
              className="title-shadow text-[clamp(2.45rem,5.4vw,4.5rem)] font-black leading-[1.04] tracking-[-0.03em] mb-4"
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
              className="body-shadow text-[clamp(1.06rem,1.7vw,1.24rem)] font-light leading-[1.72] max-w-[600px] mx-auto lg:mx-0 mb-9"
              style={{ color: 'var(--text-body)' }}
            >
              {page.intro}
            </p>
            <div className="flex flex-wrap gap-3.5 items-center justify-center lg:justify-start">
              <a
                href={SITE_DATA.links.amazonBook}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-pu btn-pu-primary"
              >
                <span>{page.ctaBuy}</span>
                <ArrowRight size={15} strokeWidth={2} />
              </a>
            </div>
          </div>
        </header>

        {/* Más allá del concepto de vibración */}
        <section className="mb-20 sm:mb-24 max-w-[820px]">
          <h2
            className="title-shadow text-[clamp(1.9rem,3.8vw,3rem)] font-black tracking-[-0.025em] leading-[1.1] mb-8"
            style={{ color: 'var(--text-primary)' }}
          >
            {page.beyondTitleStart}
            <span className="accent-it">{page.beyondTitleAccent}</span>
          </h2>
          <div className="space-y-5">
            {page.beyondParagraphs.map((p, idx) => (
              <p
                key={idx}
                className="body-shadow text-[1.06rem] sm:text-[1.13rem] font-light leading-[1.84]"
                style={{ color: 'var(--text-body)' }}
              >
                {p}
              </p>
            ))}
          </div>
        </section>

        {/* Qué encontrarás en estas páginas (aire y tipografía, sin líneas divisorias) */}
        <section className="mb-20 sm:mb-24">
          <h2
            className="title-shadow text-[clamp(1.9rem,3.6vw,2.85rem)] font-black tracking-[-0.025em] leading-[1.1] mb-12 max-w-[720px]"
            style={{ color: 'var(--text-primary)' }}
          >
            {page.insideTitleStart}
            <span className="accent-it">{page.insideTitleAccent}</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-14 gap-y-12">
            {page.insideItems.map((item) => (
              <div key={item.num}>
                <span
                  className="body-shadow block text-[0.95rem] font-light italic tracking-[0.2em] mb-2.5 tabular-nums opacity-70"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  {item.num}
                </span>
                <h3
                  className="title-shadow text-[1.32rem] font-bold tracking-[-0.015em] mb-2.5"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {item.title}
                </h3>
                <p
                  className="body-shadow text-[0.99rem] font-light leading-[1.72]"
                  style={{ color: 'var(--text-body)' }}
                >
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Una invitación a mirar hacia dentro */}
        <section className="pt-4 text-center max-w-[760px] mx-auto">
          <h2
            className="title-shadow text-[clamp(2rem,4.4vw,3.3rem)] font-black tracking-[-0.03em] leading-[1.08] mb-5"
            style={{ color: 'var(--text-primary)' }}
          >
            {page.closingTitleStart}
            <span className="accent-it">{page.closingTitleAccent}</span>
          </h2>
          <p
            className="body-shadow text-[1.06rem] sm:text-[1.15rem] font-light leading-[1.72] mb-9"
            style={{ color: 'var(--text-body)' }}
          >
            {page.closingCopy}
          </p>
          <div className="flex flex-wrap gap-4 items-center justify-center">
            <a
              href={SITE_DATA.links.amazonBook}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-pu btn-pu-primary"
            >
              <span>{page.closingCta}</span>
              <ArrowRight size={15} strokeWidth={2} />
            </a>
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onGoHome();
              }}
              className="btn-pu btn-pu-ghost"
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
