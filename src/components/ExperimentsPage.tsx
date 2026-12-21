import { useRef, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { PerceptionLens } from './PerceptionLens';
import { type Language, type LocalizedContent } from '../data/siteData';

interface ExperimentsPageProps {
  lang: Language;
  copy: LocalizedContent;
  onGoHome: () => void;
}

/**
 * Dedicated Experiments & Practices page (/experimentos/) with Bold+Italic
 * headings and open spatial breathing room (no cutting divider lines).
 */
export function ExperimentsPage({
  lang,
  copy,
  onGoHome,
}: ExperimentsPageProps) {
  const page = copy.pages.experimentsPage;
  const [started, setStarted] = useState(true);
  const stageRef = useRef<HTMLDivElement>(null);

  const handleStartExperience = () => {
    setStarted(true);
    setTimeout(() => {
      stageRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 40);
  };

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
        <header className="mb-20 sm:mb-24 max-w-[900px]">
          <span className="eyebrow mb-5">{page.eyebrow}</span>
          <h1
            className="title-shadow text-[clamp(2.45rem,5.5vw,4.5rem)] font-black leading-[1.05] tracking-[-0.03em] mb-6"
            style={{ color: 'var(--text-primary)' }}
          >
            {page.titleStart}
            <span className="accent-it">{page.titleAccent}</span>
          </h1>
          <p
            className="body-shadow text-[clamp(1.04rem,1.7vw,1.24rem)] font-light leading-[1.75] max-w-[700px] mb-9"
            style={{ color: 'var(--text-body)' }}
          >
            {page.copy}
          </p>
          <button
            type="button"
            onClick={handleStartExperience}
            className="btn-pu btn-pu-primary"
          >
            <span>{page.ctaStart}</span>
            <ArrowRight size={15} strokeWidth={2} />
          </button>
        </header>

        {/* Three Practice Areas (aire y jerarquía sin líneas de corte) */}
        <section className="mb-20 sm:mb-24">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-14">
            {page.cards.map((card) => {
              const firstSpace = card.title.indexOf(' ');
              const lead = firstSpace > 0 ? `${card.title.slice(0, firstSpace)} ` : card.title;
              const rest = firstSpace > 0 ? card.title.slice(firstSpace + 1) : '';
              return (
                <div key={card.num}>
                  <span
                    className="body-shadow block text-[0.95rem] font-light italic tracking-[0.2em] mb-3 tabular-nums opacity-70"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    {card.num}
                  </span>
                  <h2
                    className="title-shadow text-[1.5rem] font-black tracking-[-0.02em] mb-3"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {lead}
                    {rest && <span className="accent-it">{rest}</span>}
                  </h2>
                  <p
                    className="body-shadow text-[1.02rem] font-light leading-[1.72]"
                    style={{ color: 'var(--text-body)' }}
                  >
                    {card.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Interactive Perception Experiment */}
        {started && (
          <section
            ref={stageRef}
            className="py-8 sm:py-12 mb-14 scroll-mt-[96px]"
          >
            <div className="mb-6 text-center">
              <span
                className="inline-block px-3 py-1 rounded-full border text-[0.68rem] font-bold uppercase tracking-[0.18em] body-shadow"
                style={{
                  borderColor: 'var(--border-strong)',
                  color: 'var(--text-secondary)',
                }}
              >
                {page.activeBadge}
              </span>
            </div>
            <PerceptionLens lang={lang} />
          </section>
        )}

        <div className="pt-4">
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
    </main>
  );
}
