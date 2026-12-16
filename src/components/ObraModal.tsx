import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, Eye, X } from 'lucide-react';
import type { ObraEditorial } from '../data/editorial';
import { ObraMotifSvg, SolarEyeEmblem } from './BrandEmblem';

interface ObraModalProps {
  obra: ObraEditorial | null;
  onClose: () => void;
  onVestir3D: (obra: ObraEditorial) => void;
  onConsultar: (obra: ObraEditorial) => void;
}

export const ObraModal: React.FC<ObraModalProps> = ({
  obra,
  onClose,
  onVestir3D,
  onConsultar,
}) => {
  useEffect(() => {
    if (!obra) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [obra, onClose]);

  return (
    <AnimatePresence>
      {obra && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          style={{ backgroundColor: 'var(--pu-backdrop)' }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-obra-titulo"
        >
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.985 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl border border-[var(--pu-border-strong)] bg-[var(--pu-modal-bg)] text-[var(--pu-ink)] p-6 sm:p-10 lg:p-12 shadow-2xl my-auto"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Cerrar ficha de la obra"
              className="absolute top-5 right-5 flex h-10 w-10 items-center justify-center border border-[var(--pu-border)] text-[var(--pu-ink-secondary)] hover:text-[var(--pu-ink-strong)] hover:border-[var(--pu-border-strong)] transition-colors cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-center">
              {/* Vista de cubierta editorial */}
              <div className="md:col-span-5 flex justify-center">
                <div
                  className="relative flex aspect-[3/4] w-full max-w-[260px] flex-col justify-between p-7 border border-white/10 shadow-2xl"
                  style={{
                    backgroundColor: obra.coverBg,
                    color: obra.coverText,
                  }}
                >
                  <div
                    className="pointer-events-none absolute inset-3 border opacity-25"
                    style={{ borderColor: obra.foilColor }}
                    aria-hidden="true"
                  />
                  <div
                    className="flex flex-col items-center gap-1.5 text-[9px] font-bold tracking-[0.22em] uppercase"
                    style={{ color: obra.foilColor }}
                  >
                    <SolarEyeEmblem size={24} />
                    <span>PU. · Percepción Universal</span>
                  </div>
                  <div
                    className="flex items-center justify-center py-3"
                    style={{ color: obra.foilColor }}
                  >
                    <ObraMotifSvg motif={obra.motif} size={96} />
                  </div>
                  <div className="text-center">
                    <p
                      className="text-base font-black tracking-[0.04em] uppercase leading-tight"
                      style={{ color: obra.foilColor }}
                    >
                      {obra.titulo}
                    </p>
                    <p className="mt-1.5 text-[11px] font-light italic opacity-75">
                      {obra.subtitulo}
                    </p>
                    <p
                      className="mt-4 text-[9px] font-bold tracking-[0.2em] uppercase opacity-80"
                      style={{ color: obra.foilColor }}
                    >
                      Erick Navarrete
                    </p>
                  </div>
                </div>
              </div>

              {/* Ficha literaria y técnica */}
              <div className="md:col-span-7 space-y-5">
                <div className="flex flex-wrap items-center gap-2 text-xs font-bold tracking-[0.18em] uppercase text-[var(--pu-accent)]">
                  <span className="tabular-nums">Obra {obra.numero}</span>
                  <span aria-hidden="true">·</span>
                  <span>{obra.coleccion}</span>
                </div>

                <div>
                  <h3
                    id="modal-obra-titulo"
                    className="text-2xl sm:text-3xl font-black tracking-[-0.02em] text-[var(--pu-ink-strong)]"
                  >
                    {obra.titulo}
                  </h3>
                  <p className="mt-1 text-sm font-light italic text-[var(--pu-ink-muted)]">
                    {obra.subtitulo}
                  </p>
                </div>

                <p className="text-sm sm:text-base leading-relaxed text-[var(--pu-ink-secondary)]">
                  {obra.sinopsis}
                </p>

                <blockquote className="py-4 border-y border-[var(--pu-border)] text-base font-light italic leading-relaxed text-[var(--pu-ink)]">
                  {obra.citaContraportada}
                </blockquote>

                <dl className="grid grid-cols-2 gap-x-6 gap-y-3 text-xs">
                  <div>
                    <dt className="tracking-[0.14em] uppercase text-[var(--pu-ink-muted)]">
                      Edición física
                    </dt>
                    <dd className="mt-1 font-bold text-[var(--pu-ink)]">
                      {obra.formato}
                    </dd>
                  </div>
                  <div>
                    <dt className="tracking-[0.14em] uppercase text-[var(--pu-ink-muted)]">
                      Extensión y medidas
                    </dt>
                    <dd className="mt-1 font-bold text-[var(--pu-ink)] tabular-nums">
                      {obra.paginas} · {obra.dimensiones}
                    </dd>
                  </div>
                </dl>

                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      onVestir3D(obra);
                      onClose();
                    }}
                    className="pu-magnetic inline-flex items-center gap-2 bg-[var(--pu-ink-strong)] px-5 py-3 text-xs font-bold tracking-[0.15em] uppercase text-[var(--pu-bg)] hover:bg-[var(--pu-accent)] hover:text-[#191919] cursor-pointer whitespace-nowrap"
                  >
                    <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Ver en el libro 3D</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onConsultar(obra)}
                    className="pu-magnetic inline-flex items-center gap-2 border border-[var(--pu-border-strong)] px-5 py-3 text-xs font-bold tracking-[0.15em] uppercase text-[var(--pu-ink-strong)] hover:border-[var(--pu-accent)] hover:text-[var(--pu-accent)] cursor-pointer whitespace-nowrap"
                  >
                    <span>Consultar sobre esta obra</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
