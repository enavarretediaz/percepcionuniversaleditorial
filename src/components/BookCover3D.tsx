import { type PointerEvent as ReactPointerEvent, useRef, useState } from 'react';
import { type ThemeMode } from '../data/siteData';

interface BookCover3DProps {
  theme: ThemeMode;
  ariaLabel: string;
  topLabel: string;
  lines: [string, string, string];
  bottomLabel: string;
}

/**
 * Interactive 3D hardcover book cover for "La clave de la vibración".
 * Remains an architectural matte obsidian monolith in both themes so it
 * pops dramatically against both deep space (#050507) and alabaster (#E7E6E2).
 */
export function BookCover3D({
  theme,
  ariaLabel,
  topLabel,
  lines,
  bottomLabel,
}: BookCover3DProps) {
  const bookRef = useRef<HTMLDivElement | null>(null);
  const [transform, setTransform] = useState(
    'perspective(900px) rotateY(0deg) rotateX(0deg)'
  );
  const [glarePos, setGlarePos] = useState({ x: 50, y: 50, active: false });

  const handleMouseMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const el = bookRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    setTransform(
      `perspective(900px) rotateY(${((x - 0.5) * 18).toFixed(2)}deg) rotateX(${(-(y - 0.5) * 18).toFixed(2)}deg)`
    );
    setGlarePos({ x: x * 100, y: y * 100, active: true });
  };

  const handleMouseLeave = () => {
    setTransform('perspective(900px) rotateY(0deg) rotateX(0deg)');
    setGlarePos((prev) => ({ ...prev, active: false }));
  };

  const isDark = theme === 'dark';

  return (
    <div
      ref={bookRef}
      onPointerMove={handleMouseMove}
      onPointerLeave={handleMouseLeave}
      aria-label={ariaLabel}
      role="img"
      className="relative overflow-hidden aspect-[2/3] w-full max-w-[245px] lg:max-w-[330px] mx-auto flex flex-col justify-between p-8 sm:p-9 rounded-[6px_14px_14px_6px] select-none cursor-default"
      style={{
        background: isDark
          ? 'linear-gradient(155deg, rgba(31, 31, 36, 0.96) 0%, rgba(10, 10, 12, 0.98) 100%)'
          : 'linear-gradient(155deg, #242429 0%, #101014 100%)',
        border: isDark
          ? '1px solid rgba(255, 255, 255, 0.2)'
          : '1px solid rgba(18, 18, 21, 0.35)',
        boxShadow: isDark
          ? '-14px 26px 64px rgba(0, 0, 0, 0.88), inset 1px 0 0 rgba(255, 255, 255, 0.2)'
          : '-18px 30px 56px rgba(18, 18, 21, 0.28), -2px 6px 14px rgba(18, 18, 21, 0.16), inset 1px 0 0 rgba(255, 255, 255, 0.18)',
        transform,
        transformStyle: 'preserve-3d',
        transition: glarePos.active
          ? 'transform 0.22s ease-out, box-shadow 0.35s ease'
          : 'transform 0.45s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.35s ease',
      }}
    >
      {/* Dynamic specular glare */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none transition-opacity duration-300"
        style={{
          opacity: glarePos.active ? 1 : 0,
          background: `radial-gradient(circle at ${glarePos.x.toFixed(1)}% ${glarePos.y.toFixed(1)}%, rgba(255,255,255,0.24) 0%, rgba(255,255,255,0) 62%)`,
        }}
      />

      <span className="relative z-10 text-[0.66rem] font-bold tracking-[0.2em] uppercase text-[#A6A6AE]">
        {topLabel}
      </span>

      <div
        className="relative z-10 text-[2rem] sm:text-[2.3rem] font-black leading-[1.04] italic text-[#F5F5F5]"
        style={{ textShadow: '0 4px 16px rgba(0, 0, 0, 0.8)' }}
      >
        {lines[0]}
        <br />
        {lines[1]}
        <br />
        {lines[2]}
      </div>

      <span className="relative z-10 text-[0.66rem] font-bold tracking-[0.2em] uppercase text-[#A6A6AE]">
        {bottomLabel}
      </span>
    </div>
  );
}
