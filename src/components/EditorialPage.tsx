import { ArrowLeft, ArrowRight } from 'lucide-react';
import { type LocalizedContent, type PillarSlug } from '../data/siteData';

interface EditorialPageProps {
  copy: LocalizedContent;
  onGoHome: (anchor?: string) => void;
  onGoAuthor: () => void;
  onGoDimension: (slug: PillarSlug) => void;
}

/**
 * Dedicated project page (/el-proyecto/) with Bold+Italic typography
 * and airy editorial spacing instead of cutting divider lines.
 */
export function EditorialPage({
  copy,
  onGoHome,
  onGoAuthor,
  onGoDimension,
}: EditorialPageProps) {
  const page = copy.pages.projectPage;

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
        <header className="mb-16 sm:mb-22 max-w-[920px]">
          <span className="eyebrow mb-5">{page.eyebrow}</span>
          <h1
            className="title-shadow text-[clamp(2.45rem,5.6vw,4.6rem)] font-black leading-[1.04] tracking-[-0.03em] mb-6"
            style={{ color: 'var(--text-primary)' }}
          >
            {page.titleStart}
            <span className="accent-it">{page.titleAccent}</span>
          </h1>
          <p
            className="body-shadow text-[clamp(1.06rem,1.8vw,1.3rem)] font-light leading-[1.72] max-w-[700px]"
            style={{ color: 'var(--text-body)' }}
          >
            {page.subtitle}
          </p>
        </header>

        {/* ¿Qué es Percepción Universal? */}
        <section className="mb-16 sm:mb-22 max-w-[820px]">
          <h2
            className="title-shadow text-[clamp(1.85rem,3.6vw,2.9rem)] font-black tracking-[-0.025em] leading-[1.1] mb-8"
            style={{ color: 'var(--text-primary)' }}
          >
            {page.whatIsTitleStart}
            <span className="accent-it">{page.whatIsTitleAccent}</span>
          </h2>
          <div className="space-y-5">
            {page.whatIsParagraphs.map((p, idx) => (
              <p
                key={idx}
                className="body-shadow text-[1.06rem] sm:text-[1.13rem] font-light leading-[1.82]"
                style={{ color: 'var(--text-body)' }}
              >
                {p}
              </p>
            ))}
          </div>
        </section>

        {/* El despertar como camino */}
        <section className="mb-16 sm:mb-22 max-w-[820px]">
          <h2
            className="title-shadow text-[clamp(1.85rem,3.6vw,2.9rem)] font-black tracking-[-0.025em] leading-[1.1] mb-8"
            style={{ color: 'var(--text-primary)' }}
          >
            {page.pathTitleStart}
            <span className="accent-it">{page.pathTitleAccent}</span>
          </h2>
          <div className="space-y-5">
            {page.pathParagraphs.map((p, idx) => (
              <p
                key={idx}
                className="body-shadow text-[1.06rem] sm:text-[1.13rem] font-light leading-[1.82]"
                style={{ color: 'var(--text-body)' }}
              >
                {p}
              </p>
            ))}
          </div>
        </section>

        {/* Los fundamentos de Percepción Universal */}
        <section className="mb-16 sm:mb-22">
          <h2
            className="title-shadow text-[clamp(1.85rem,3.6vw,2.9rem)] font-black tracking-[-0.025em] leading-[1.1] mb-10 max-w-[780px]"
            style={{ color: 'var(--text-primary)' }}
          >
            {page.foundationsTitleStart}
            <span className="accent-it">{page.foundationsTitleAccent}</span>
          </h2>

          <div className="space-y-4">
            {page.foundations.map((item) => {
              const slashIdx = item.title.indexOf('/');
              const prefix = slashIdx >= 0 ? item.title.slice(0, slashIdx + 2) : '';
              const label = slashIdx >= 0 ? item.title.slice(slashIdx + 2) : item.title;
              return (
                <a
                  key={item.num}
                  href={`/${item.routeSlug}/`}
                  onClick={(e) => {
                    e.preventDefault();
                    onGoDimension(item.routeSlug);
                  }}
                  className="blog-row-pu grid grid-cols-1 md:grid-cols-[260px_1fr_auto] gap-4 md:gap-10 py-7 px-3 items-baseline no-underline"
                >
                  <span
                    className="title-shadow text-[clamp(1.35rem,2.4vw,1.8rem)] font-black tracking-[-0.02em]"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {prefix}
                    <span className="accent-it">{label}</span>
                  </span>
                  <span
                    className="body-shadow text-[1.04rem] font-light leading-[1.72]"
                    style={{ color: 'var(--text-body)' }}
                  >
                    {item.body}
                  </span>
                  <span
                    aria-hidden="true"
                    className="blog-arrow-pu inline-flex justify-self-end transition-all duration-350"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    <ArrowRight size={18} strokeWidth={1.8} />
                  </span>
                </a>
              );
            })}
          </div>
        </section>

        {/* Una búsqueda compartida */}
        <section className="max-w-[820px]">
          <h2
            className="title-shadow text-[clamp(1.85rem,3.6vw,2.9rem)] font-black tracking-[-0.025em] leading-[1.1] mb-8"
            style={{ color: 'var(--text-primary)' }}
          >
            {page.sharedTitleStart}
            <span className="accent-it">{page.sharedTitleAccent}</span>
          </h2>
          <div className="space-y-5 mb-10">
            {page.sharedParagraphs.map((p, idx) => (
              <p
                key={idx}
                className="body-shadow text-[1.06rem] sm:text-[1.13rem] font-light leading-[1.82]"
                style={{ color: 'var(--text-body)' }}
              >
                {p}
              </p>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <a
              href="/#camino"
              onClick={(e) => {
                e.preventDefault();
                onGoHome('camino');
              }}
              className="btn-pu btn-pu-primary"
            >
              <span>{page.ctaPrimary}</span>
              <ArrowRight size={15} strokeWidth={2} />
            </a>
            <a
              href="/sobre-erick/"
              onClick={(e) => {
                e.preventDefault();
                onGoAuthor();
              }}
              className="btn-pu btn-pu-ghost"
            >
              {page.ctaSecondary}
            </a>
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onGoHome();
              }}
              className="btn-pu btn-pu-ghost btn-pu-sm"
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
