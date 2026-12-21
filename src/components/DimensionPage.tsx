import { ArrowLeft, ArrowRight } from 'lucide-react';
import {
  type DimensionPageContent,
  type LocalizedContent,
  type PillarSlug,
} from '../data/siteData';

interface DimensionPageProps {
  dimension: DimensionPageContent;
  copy: LocalizedContent;
  onGoHome: (anchor?: string) => void;
  onGoBlogWithFilter: (category?: string) => void;
  onNavigateDimension: (slug: PillarSlug) => void;
}

const BLOG_FILTER_BY_SLUG: Record<PillarSlug, string> = {
  percepcion: 'Percepción',
  consciencia: 'Consciencia',
  responsabilidad: 'Responsabilidad',
};

/**
 * Dedicated page for each of the three Awakening Path dimensions:
 * /percepcion/, /consciencia/, /responsabilidad/.
 * Rendered with Bold+Italic headings and generous open spacing.
 */
export function DimensionPage({
  dimension,
  copy,
  onGoHome,
  onGoBlogWithFilter,
  onNavigateDimension,
}: DimensionPageProps) {
  const nextHref =
    dimension.nextRoute === 'home'
      ? dimension.nextAnchor
        ? `/#${dimension.nextAnchor}`
        : '/'
      : `/${dimension.nextRoute}/`;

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
            {dimension.breadcrumbLabel}
          </span>
        </nav>

        {/* Hero */}
        <header className="mb-16 sm:mb-24 max-w-[900px]">
          <span className="eyebrow mb-5">{dimension.eyebrow}</span>
          <h1
            className="title-shadow text-[clamp(2.45rem,5.5vw,4.5rem)] font-black leading-[1.05] tracking-[-0.03em] mb-6"
            style={{ color: 'var(--text-primary)' }}
          >
            {dimension.titleStart}
            <span className="accent-it">{dimension.titleAccent}</span>
          </h1>
          <p
            className="body-shadow text-[clamp(1.06rem,1.8vw,1.3rem)] font-light leading-[1.72] max-w-[700px]"
            style={{ color: 'var(--text-body)' }}
          >
            {dimension.subtitle}
          </p>
        </header>

        {/* Editorial Dimensions Sections */}
        <section className="space-y-16 sm:space-y-20 mb-20">
          {dimension.blocks.map((block, idx) => (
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
                  className="title-shadow text-[clamp(1.65rem,3.1vw,2.35rem)] font-black tracking-[-0.025em] leading-[1.14] mb-5"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {block.headingStart}
                  <span className="accent-it">{block.headingAccent}</span>
                </h2>
                <p
                  className="body-shadow text-[1.05rem] sm:text-[1.12rem] font-light leading-[1.82]"
                  style={{ color: 'var(--text-body)' }}
                >
                  {block.body}
                </p>
              </div>
            </article>
          ))}
        </section>

        {/* Explore Topics + Blog Filter CTA */}
        <section className="mb-16 sm:mb-20 max-w-[820px]">
          <h2
            className="title-shadow text-[clamp(1.75rem,3.2vw,2.45rem)] font-black tracking-[-0.025em] leading-[1.12] mb-4"
            style={{ color: 'var(--text-primary)' }}
          >
            {dimension.exploreHeadingStart}
            <span className="accent-it">{dimension.exploreHeadingAccent}</span>
          </h2>
          <p
            className="body-shadow text-[1.05rem] sm:text-[1.12rem] font-light leading-[1.78] mb-5"
            style={{ color: 'var(--text-body)' }}
          >
            {dimension.exploreCopy}
          </p>
          <p
            className="body-shadow text-[0.96rem] leading-[1.7] mb-8"
            style={{ color: 'var(--text-secondary)' }}
          >
            <strong
              className="uppercase tracking-[0.14em] text-[0.76rem] font-bold mr-2"
              style={{ color: 'var(--text-primary)' }}
            >
              {dimension.topicsLabel}
            </strong>
            <span className="font-light">{dimension.topics}</span>
          </p>
          <a
            href="/blog/"
            onClick={(e) => {
              e.preventDefault();
              onGoBlogWithFilter(BLOG_FILTER_BY_SLUG[dimension.slug]);
            }}
            className="btn-pu btn-pu-primary btn-pu-sm"
          >
            <span>{dimension.exploreCta}</span>
            <ArrowRight size={14} strokeWidth={2} />
          </a>
        </section>

        {/* Next Dimension Transition */}
        <section className="pt-4">
          <div className="max-w-[780px] mb-10">
            <span className="eyebrow mb-3">{dimension.nextHeading}</span>
            <p
              className="title-shadow text-[clamp(1.45rem,2.8vw,2.15rem)] font-light leading-[1.38] tracking-[-0.015em] mb-7"
              style={{ color: 'var(--text-primary)' }}
            >
              {dimension.nextCopy}
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <a
                href={nextHref}
                onClick={(e) => {
                  e.preventDefault();
                  if (dimension.nextRoute === 'home') {
                    onGoHome(dimension.nextAnchor);
                  } else {
                    onNavigateDimension(dimension.nextRoute);
                  }
                }}
                className="btn-pu btn-pu-primary btn-pu-sm"
              >
                <span>{dimension.nextCta}</span>
                <ArrowRight size={14} strokeWidth={2} />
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
          </div>
        </section>
      </div>
    </main>
  );
}
