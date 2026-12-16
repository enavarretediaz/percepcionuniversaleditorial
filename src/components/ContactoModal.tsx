import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Check, Copy, Mail, Send, X } from 'lucide-react';
import { SolarEyeEmblem } from './BrandEmblem';

interface ContactoModalProps {
  open: boolean;
  asuntoInicial: string;
  onClose: () => void;
}

export const ContactoModal: React.FC<ContactoModalProps> = ({
  open,
  asuntoInicial,
  onClose,
}) => {
  const [nombre, setNombre] = useState('');
  const [correo, setCorreo] = useState('');
  const [asunto, setAsunto] = useState(asuntoInicial);
  const [mensaje, setMensaje] = useState('');
  const [error, setError] = useState('');
  const [enviado, setEnviado] = useState(false);
  const [copiado, setCopiado] = useState(false);

  useEffect(() => {
    setAsunto(asuntoInicial);
    setEnviado(false);
    setError('');
  }, [asuntoInicial, open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const copiarCorreo = async () => {
    try {
      await navigator.clipboard.writeText('enavarretediaz@gmail.com');
      setCopiado(true);
      window.setTimeout(() => setCopiado(false), 2400);
    } catch {
      setCopiado(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nombre.trim() || !correo.trim() || !mensaje.trim()) {
      setError('Por favor completa tu nombre, correo electrónico y mensaje.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo.trim())) {
      setError('Introduce una dirección de correo electrónico válida.');
      return;
    }
    setError('');
    setEnviado(true);
  };

  return (
    <AnimatePresence>
      {open && (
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
          aria-labelledby="modal-contacto-titulo"
        >
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.985 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl border border-[var(--pu-border-strong)] bg-[var(--pu-modal-bg)] text-[var(--pu-ink)] p-6 sm:p-10 shadow-2xl my-auto"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Cerrar ventana de contacto"
              className="absolute top-5 right-5 flex h-10 w-10 items-center justify-center border border-[var(--pu-border)] text-[var(--pu-ink-secondary)] hover:text-[var(--pu-ink-strong)] hover:border-[var(--pu-border-strong)] transition-colors cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>

            <div className="flex items-center gap-3 text-xs font-bold tracking-[0.2em] uppercase text-[var(--pu-accent)]">
              <SolarEyeEmblem size={24} />
              <span>Contacto Editorial</span>
            </div>

            <h3
              id="modal-contacto-titulo"
              className="mt-4 text-2xl sm:text-3xl font-black tracking-[-0.02em] text-[var(--pu-ink-strong)]"
            >
              Escribir a la editorial
            </h3>

            <p className="mt-2 text-sm leading-relaxed text-[var(--pu-ink-secondary)]">
              Comunicación directa con el proyecto editorial de Erick Navarrete para consultas sobre las obras, lecturas o colaboraciones.
            </p>

            {/* Acceso directo correo + copia rápida */}
            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border border-[var(--pu-border)] bg-[var(--pu-panel-solid)] px-4 py-3">
              <a
                href="mailto:enavarretediaz@gmail.com"
                className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[var(--pu-ink-strong)] hover:text-[var(--pu-accent)] transition-colors"
              >
                <Mail className="h-4 w-4 text-[var(--pu-accent)]" aria-hidden="true" />
                <span>enavarretediaz@gmail.com</span>
              </a>
              <button
                type="button"
                onClick={copiarCorreo}
                className="inline-flex items-center gap-1.5 border border-[var(--pu-border)] px-3 py-1.5 text-[11px] font-bold tracking-[0.14em] uppercase text-[var(--pu-ink-secondary)] hover:text-[var(--pu-ink-strong)] hover:border-[var(--pu-border-strong)] transition-colors cursor-pointer whitespace-nowrap"
              >
                {copiado ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[var(--pu-accent)]" aria-hidden="true" />
                    <span>Correo copiado</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copiar correo</span>
                  </>
                )}
              </button>
            </div>

            {enviado ? (
              <div className="mt-8 py-6 space-y-4 border-t border-[var(--pu-border)]">
                <p className="text-lg font-bold text-[var(--pu-ink-strong)]">
                  Tu mensaje está listo para enviarse
                </p>
                <p className="text-sm leading-relaxed text-[var(--pu-ink-secondary)]">
                  Gracias, {nombre}. Puedes abrir tu aplicación de correo para enviar esta nota directamente a{' '}
                  <span className="font-bold text-[var(--pu-ink-strong)]">
                    enavarretediaz@gmail.com
                  </span>
                  .
                </p>
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <a
                    href={`mailto:enavarretediaz@gmail.com?subject=${encodeURIComponent(
                      `[PU.] ${asunto || 'Consulta editorial'}`
                    )}&body=${encodeURIComponent(
                      `Nombre: ${nombre}\nCorreo: ${correo}\n\n${mensaje}`
                    )}`}
                    className="pu-magnetic inline-flex items-center gap-2 bg-[var(--pu-ink-strong)] px-5 py-3 text-xs font-bold tracking-[0.16em] uppercase text-[var(--pu-bg)] hover:bg-[var(--pu-accent)] hover:text-[#191919] whitespace-nowrap"
                  >
                    <span>Abrir aplicación de correo</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setNombre('');
                      setCorreo('');
                      setMensaje('');
                      setEnviado(false);
                    }}
                    className="px-4 py-3 text-xs font-bold tracking-[0.15em] uppercase text-[var(--pu-ink-muted)] hover:text-[var(--pu-ink-strong)] cursor-pointer"
                  >
                    Redactar otro mensaje
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contacto-nombre"
                      className="block text-[11px] font-bold tracking-[0.16em] uppercase text-[var(--pu-ink-muted)]"
                    >
                      Nombre
                    </label>
                    <input
                      id="contacto-nombre"
                      type="text"
                      value={nombre}
                      onChange={(e) => setNombre(e.target.value)}
                      placeholder="Tu nombre"
                      className="mt-1.5 w-full border border-[var(--pu-border)] bg-transparent px-3.5 py-2.5 text-sm text-[var(--pu-ink-strong)] placeholder:text-[var(--pu-ink-muted)] focus:border-[var(--pu-accent)] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contacto-correo"
                      className="block text-[11px] font-bold tracking-[0.16em] uppercase text-[var(--pu-ink-muted)]"
                    >
                      Correo electrónico
                    </label>
                    <input
                      id="contacto-correo"
                      type="email"
                      value={correo}
                      onChange={(e) => setCorreo(e.target.value)}
                      placeholder="tu@correo.com"
                      className="mt-1.5 w-full border border-[var(--pu-border)] bg-transparent px-3.5 py-2.5 text-sm text-[var(--pu-ink-strong)] placeholder:text-[var(--pu-ink-muted)] focus:border-[var(--pu-accent)] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contacto-asunto"
                    className="block text-[11px] font-bold tracking-[0.16em] uppercase text-[var(--pu-ink-muted)]"
                  >
                    Asunto u obra de interés
                  </label>
                  <input
                    id="contacto-asunto"
                    type="text"
                    value={asunto}
                    onChange={(e) => setAsunto(e.target.value)}
                    placeholder="Consulta general o título de la obra"
                    className="mt-1.5 w-full border border-[var(--pu-border)] bg-transparent px-3.5 py-2.5 text-sm text-[var(--pu-ink-strong)] placeholder:text-[var(--pu-ink-muted)] focus:border-[var(--pu-accent)] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contacto-mensaje"
                    className="block text-[11px] font-bold tracking-[0.16em] uppercase text-[var(--pu-ink-muted)]"
                  >
                    Mensaje
                  </label>
                  <textarea
                    id="contacto-mensaje"
                    rows={3}
                    value={mensaje}
                    onChange={(e) => setMensaje(e.target.value)}
                    placeholder="Comparte tus palabras o consulta..."
                    className="mt-1.5 w-full resize-y border border-[var(--pu-border)] bg-transparent px-3.5 py-2.5 text-sm text-[var(--pu-ink-strong)] placeholder:text-[var(--pu-ink-muted)] focus:border-[var(--pu-accent)] focus:outline-none"
                  />
                </div>

                {error && (
                  <p role="alert" className="text-xs font-bold text-[var(--pu-accent)]">
                    {error}
                  </p>
                )}

                <div className="pt-2 flex items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-4 py-3 text-xs font-bold tracking-[0.15em] uppercase text-[var(--pu-ink-muted)] hover:text-[var(--pu-ink-strong)] cursor-pointer"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    className="pu-magnetic inline-flex items-center gap-2 bg-[var(--pu-ink-strong)] px-6 py-3 text-xs font-bold tracking-[0.16em] uppercase text-[var(--pu-bg)] hover:bg-[var(--pu-accent)] hover:text-[#191919] cursor-pointer whitespace-nowrap"
                  >
                    <span>Preparar mensaje</span>
                    <Send className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
