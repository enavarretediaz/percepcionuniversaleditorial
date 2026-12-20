import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { type Language, type LegalDocument } from '../data/siteData';

interface LegalPageProps {
  doc: LegalDocument;
  lang: Language;
  onGoHome: () => void;
  onNavigateLegal: (docId: 'privacidad' | 'aviso-legal') => void;
}

const LEGAL_UI: Record<
  Language,
  {
    backHome: string;
    indexLabel: string;
    otherPrivacy: string;
    otherNotice: string;
    topLabel: string;
  }
> = {
  es: {
    backHome: 'Volver al inicio',
    indexLabel: 'Contenido del documento',
    otherPrivacy: 'Política de Privacidad',
    otherNotice: 'Aviso Legal',
    topLabel: 'Lectura legal',
  },
  en: {
    backHome: 'Back to home',
    indexLabel: 'Document contents',
    otherPrivacy: 'Privacy Policy',
    otherNotice: 'Legal Notice',
    topLabel: 'Legal reading',
  },
};

/**
 * Dedicated standalone editorial page for Política de Privacidad and Aviso Legal.
 * Uses the exact same visual language (Lato, dual theme, soft text-layer shadow,
 * subtle hairlines, and pill CTAs) with full legal copy and reading progress bar.
 */
export function LegalPage({
  doc,
  lang,
  onGoHome,
  onNavigateLegal,
}: LegalPageProps) {
  const [progress, setProgress] = useState(0);
  const ui = LEGAL_UI[lang];

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 100);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [doc.id]);

  const otherId: 'privacidad' | 'aviso-legal' =
    doc.id === 'privacidad' ? 'aviso-legal' : 'privacidad';
  const otherLabel =
    otherId === 'privacidad' ? ui.otherPrivacy : ui.otherNotice;
  const otherHref =
    otherId === 'privacidad' ? '/politica-de-privacidad/' : '/aviso-legal/';

  return (
    <main className="relative z-10 pt-[118px] sm:pt-[136px] pb-[88px] px-[6vw]">
      {/* Fixed thin reading progress bar beneath header */}
      <div
        aria-hidden="true"
        className="fixed top-[72px] lg:top-[78px] left-0 right-0 h-[2px] z-40 pointer-events-none"
        style={{ background: 'var(--border-subtle)' }}
      >
        <div
          className="h-full transition-[width] duration-100 ease-out"
          style={{
            width: `${progress}%`,
            background: 'var(--text-primary)',
          }}
        />
      </div>

      <article className="w-full max-w-[820px] mx-auto text-layer">
        {/* Back navigation */}
        <div className="mb-10">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onGoHome();
            }}
            className="btn-pu btn-pu-ghost btn-pu-sm"
          >
            <ArrowLeft size={14} strokeWidth={1.8} />
            <span>{ui.backHome}</span>
          </a>
        </div>

        {/* Hero title */}
        <header className="pb-10 border-b" style={{ borderColor: 'var(--border-subtle)' }}>
          <span className="eyebrow mb-5">
            {doc.eyebrow} · {doc.updatedAt}
          </span>
          <h1
            className="title-shadow text-[clamp(2.35rem,5.2vw,4.1rem)] font-black leading-[1.06] tracking-[-0.025em]"
            style={{ color: 'var(--text-primary)' }}
          >
            {doc.title}
            <span className="accent-it">.</span>
          </h1>
        </header>

        {/* Quiet section index */}
        <nav
          aria-label={ui.indexLabel}
          className="py-8 border-b"
          style={{ borderColor: 'var(--border-subtle)' }}
        >
          <span
            className="block text-[0.7rem] font-bold uppercase tracking-[0.2em] mb-4 body-shadow"
            style={{ color: 'var(--text-secondary)' }}
          >
            {ui.indexLabel}
          </span>
          <ul className="list-none grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2.5 text-[0.9rem] font-light">
            {doc.sections.map((section, idx) => (
              <li key={idx}>
                <a
                  href={`#legal-sec-${idx + 1}`}
                  className="footer-link-pu body-shadow"
                >
                  {section.heading}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Full legal content sections */}
        <div className="pt-10 space-y-12">
          {doc.sections.map((section, idx) => (
            <section
              key={idx}
              id={`legal-sec-${idx + 1}`}
              className="scroll-mt-[112px] pb-10 border-b last:border-b-0 last:pb-0"
              style={{ borderColor: 'var(--border-subtle)' }}
            >
              <h2
                className="title-shadow text-[clamp(1.3rem,2.4vw,1.7rem)] font-black tracking-[-0.015em] leading-[1.25] mb-5"
                style={{ color: 'var(--text-primary)' }}
              >
                {section.heading}
              </h2>

              <div className="space-y-4">
                {section.paragraphs.map((p, pIdx) => (
                  <p
                    key={pIdx}
                    className="body-shadow text-[1.04rem] font-light leading-[1.82]"
                    style={{ color: 'var(--text-body)' }}
                  >
                    {p}
                  </p>
                ))}
              </div>

              {section.list && (
                <ul
                  className="mt-5 pl-6 list-disc space-y-2.5 text-[1.02rem] font-light leading-[1.78] body-shadow"
                  style={{ color: 'var(--text-body)' }}
                >
                  {section.list.map((item, lIdx) => (
                    <li key={lIdx}>{item}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>

        {/* Bottom navigation between legal pages & home */}
        <div
          className="mt-14 pt-9 border-t flex flex-wrap items-center justify-between gap-4"
          style={{ borderColor: 'var(--border-subtle)' }}
        >
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onGoHome();
            }}
            className="btn-pu btn-pu-ghost btn-pu-sm"
          >
            <ArrowLeft size={14} strokeWidth={1.8} />
            <span>{ui.backHome}</span>
          </a>

          <a
            href={otherHref}
            onClick={(e) => {
              e.preventDefault();
              onNavigateLegal(otherId);
            }}
            className="btn-pu btn-pu-primary btn-pu-sm"
          >
            <span>{otherLabel}</span>
            <ArrowRight size={14} strokeWidth={1.8} />
          </a>
        </div>
      </article>
    </main>
  );
}
