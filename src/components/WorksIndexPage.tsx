import { ArrowLeft, ArrowRight } from 'lucide-react';
import { BookCover3D } from './BookCover3D';
import {
  type LocalizedContent,
  SITE_DATA,
  type ThemeMode,
} from '../data/siteData';

interface WorksIndexPageProps {
  theme: ThemeMode;
  copy: LocalizedContent;
  onGoHome: () => void;
  onGoBook: () => void;
}

/**
 * Dedicated Works / Publications archive page (/obras/) linking to
 * individual books (/obras/la-clave-de-la-vibracion/) with Bold+Italic
 * headings and open whitespace without cutting divider lines.
 */
export function WorksIndexPage({
  theme,
  copy,
  onGoHome,
  onGoBook,
}: WorksIndexPageProps) {
  const page = copy.pages.worksIndex;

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
          <span aria-current="page" style={{ color: 'var(--text-primary)' }}>
            {page.breadcrumbLabel}
          </span>
        </nav>

        {/* Hero */}
        <header className="mb-18 sm:mb-24 max-w-[900px]">
          <span className="eyebrow mb-5">{page.eyebrow}</span>
          <h1
            className="title-shadow text-[clamp(2.45rem,5.5vw,4.5rem)] font-black leading-[1.05] tracking-[-0.03em] mb-6"
            style={{ color: 'var(--text-primary)' }}
          >
            {page.titleStart}
            <span className="accent-it">{page.titleAccent}</span>
          </h1>
          <p
            className="body-shadow text-[clamp(1.04rem,1.7vw,1.24rem)] font-light leading-[1.75] max-w-[700px]"
            style={{ color: 'var(--text-body)' }}
          >
            {page.subtitle}
          </p>
        </header>

        {/* Published Works Section */}
        <section className="mb-18 sm:mb-24">
          <div className="mb-12 max-w-[740px]">
            <h2
              className="title-shadow text-[clamp(1.85rem,3.6vw,2.85rem)] font-black tracking-[-0.025em] leading-[1.1] mb-4"
              style={{ color: 'var(--text-primary)' }}
            >
              {page.publishedHeadingStart}
              <span className="accent-it">{page.publishedHeadingAccent}</span>
            </h2>
            <p
              className="body-shadow text-[1.06rem] font-light leading-[1.75]"
              style={{ color: 'var(--text-body)' }}
            >
              {page.publishedLead}
            </p>
          </div>

          <div className="space-y-24 sm:space-y-32">
            {/* 1. La clave de la vibración */}
            <article className="grid grid-cols-1 lg:grid-cols-[335px_1fr] gap-12 lg:gap-16 items-start text-center lg:text-left">
              <div className="lg:sticky lg:top-[116px]">
                <BookCover3D
                  theme={theme}
                  ariaLabel={copy.book.coverAria}
                  imageSrc={SITE_DATA.assets.bookCover}
                  imageAlt={copy.book.coverAlt}
                  href="/obras/la-clave-de-la-vibracion/"
                  onClick={(e) => {
                    e.preventDefault();
                    onGoBook();
                  }}
                />
              </div>

              <div>
                <span className="eyebrow mb-4">{copy.book.eyebrow}</span>
                <h3
                  className="title-shadow text-[clamp(2rem,4vw,3.2rem)] font-black tracking-[-0.03em] leading-[1.06] mb-3"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {copy.book.titleStart}
                  <span className="accent-it">{copy.book.titleAccent}</span>
                </h3>
                <p
                  className="body-shadow text-[0.84rem] font-bold uppercase tracking-[0.16em] mb-6"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  {page.bookSubtitle}
                </p>
                <p
                  className="body-shadow text-[1.06rem] font-light leading-[1.78] max-w-[600px] mx-auto lg:mx-0 mb-8"
                  style={{ color: 'var(--text-body)' }}
                >
                  {copy.book.lead}
                </p>
                <div className="flex flex-wrap gap-3.5 items-center justify-center lg:justify-start">
                  <a
                    href="/obras/la-clave-de-la-vibracion/"
                    onClick={(e) => {
                      e.preventDefault();
                      onGoBook();
                    }}
                    className="btn-pu btn-pu-primary"
                  >
                    <span>{page.ctaDiscover}</span>
                    <ArrowRight size={15} strokeWidth={2} />
                  </a>
                  <a
                    href={SITE_DATA.links.amazonBook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-pu btn-pu-ghost"
                  >
                    {copy.book.cta}
                  </a>
                </div>
              </div>
            </article>

            {/* 2 & 3. Tu ego ¿te está arruinando la vida? · Todo lo que permanece */}
            {page.additionalBooks.map((book) => (
              <article
                key={book.id}
                className="grid grid-cols-1 lg:grid-cols-[335px_1fr] gap-12 lg:gap-16 items-start text-center lg:text-left"
              >
                <div className="lg:sticky lg:top-[116px]">
                  <BookCover3D
                    theme={theme}
                    ariaLabel={book.coverAria}
                    imageSrc={book.coverImage}
                    imageAlt={book.coverAlt}
                    href={book.amazonUrl}
                  />
                </div>

                <div>
                  <span className="eyebrow mb-4">{book.eyebrow}</span>
                  <h3
                    className="title-shadow text-[clamp(2rem,4vw,3.15rem)] font-black tracking-[-0.03em] leading-[1.08] mb-3"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {book.titleStart}
                    <span className="accent-it">{book.titleAccent}</span>
                  </h3>

                  {book.subtitle && (
                    <p
                      className="body-shadow text-[0.84rem] font-bold uppercase tracking-[0.14em] leading-[1.55] max-w-[620px] mx-auto lg:mx-0 mb-6"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      {book.subtitle}
                    </p>
                  )}

                  <div className="space-y-4 max-w-[640px] mx-auto lg:mx-0 text-left">
                    <p
                      className="body-shadow text-[1.12rem] sm:text-[1.18rem] font-normal italic leading-[1.6]"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      {book.lead}
                    </p>

                    {book.introParagraphs.map((paragraph, pIdx) => (
                      <p
                        key={pIdx}
                        className="body-shadow text-[1.02rem] sm:text-[1.06rem] font-light leading-[1.8]"
                        style={{ color: 'var(--text-body)' }}
                      >
                        {paragraph}
                      </p>
                    ))}

                    {book.bullets && book.bullets.length > 0 && (
                      <ul
                        className="list-none py-2 space-y-2 text-[0.98rem] font-light"
                        style={{ color: 'var(--text-body)' }}
                      >
                        {book.bullets.map((bullet, bIdx) => (
                          <li key={bIdx} className="flex items-start gap-3 body-shadow">
                            <span
                              aria-hidden="true"
                              className="mt-[0.68em] w-3 h-[1px] shrink-0"
                              style={{ background: 'var(--text-primary)' }}
                            />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    {book.bridgeParagraphs?.map((paragraph, bIdx) => (
                      <p
                        key={bIdx}
                        className="body-shadow text-[1.02rem] sm:text-[1.06rem] font-light leading-[1.8]"
                        style={{ color: 'var(--text-body)' }}
                      >
                        {paragraph}
                      </p>
                    ))}

                    {book.idealItems && book.idealItems.length > 0 && (
                      <div className="pt-2 space-y-2.5">
                        {book.idealTitle && (
                          <p
                            className="body-shadow text-[0.78rem] font-bold uppercase tracking-[0.16em]"
                            style={{ color: 'var(--text-primary)' }}
                          >
                            {book.idealTitle}
                          </p>
                        )}
                        <ul
                          className="list-none space-y-2 text-[0.98rem] font-light"
                          style={{ color: 'var(--text-body)' }}
                        >
                          {book.idealItems.map((item, iIdx) => (
                            <li key={iIdx} className="flex items-start gap-3 body-shadow">
                              <span
                                aria-hidden="true"
                                className="mt-[0.68em] w-3 h-[1px] shrink-0"
                                style={{ background: 'var(--text-secondary)' }}
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {book.closingParagraphs.map((paragraph, cIdx) => (
                      <p
                        key={cIdx}
                        className={`body-shadow text-[1.02rem] sm:text-[1.06rem] leading-[1.8] ${
                          cIdx === book.closingParagraphs.length - 1
                            ? 'font-normal italic pt-1'
                            : 'font-light'
                        }`}
                        style={{
                          color:
                            cIdx === book.closingParagraphs.length - 1
                              ? 'var(--text-primary)'
                              : 'var(--text-body)',
                        }}
                      >
                        {paragraph}
                      </p>
                    ))}
                  </div>

                  <div className="mt-8 flex flex-wrap gap-3.5 items-center justify-center lg:justify-start">
                    <a
                      href={book.amazonUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-pu btn-pu-primary"
                    >
                      <span>{page.ctaBuyAmazon}</span>
                      <ArrowRight size={15} strokeWidth={2} />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Closing note + back home */}
        <section className="pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <p
            className="body-shadow text-[1.04rem] font-light italic leading-[1.7] max-w-[640px]"
            style={{ color: 'var(--text-secondary)' }}
          >
            {page.closingNote}
          </p>
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onGoHome();
            }}
            className="btn-pu btn-pu-ghost btn-pu-sm shrink-0"
          >
            <ArrowLeft size={14} strokeWidth={1.8} />
            <span>{copy.blog.backToHome}</span>
          </a>
        </section>
      </div>
    </main>
  );
}
