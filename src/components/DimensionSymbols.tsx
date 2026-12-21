import { SITE_DATA, type PillarSlug, type ThemeMode } from '../data/siteData';

interface DimensionSymbolProps {
  slug: PillarSlug;
  theme: ThemeMode;
  variant?: 'card' | 'stage';
  className?: string;
}

/**
 * Symbolic visuals replacing numerals across the three dimensions of awakening:
 * 1. Percepción -> Minimal geometric observing Eye
 * 2. Consciencia -> Boundless formless luminous field ("luz sin forma")
 * 3. Responsabilidad -> Integrated Perception + Consciousness: the illuminated
 *    Percepción Universal isotipo suspended inside radiant light
 */
export function DimensionSymbol({
  slug,
  theme,
  variant = 'card',
  className = '',
}: DimensionSymbolProps) {
  const isStage = variant === 'stage';
  const isotipoSrc =
    theme === 'dark' ? SITE_DATA.assets.darkIsotipo : SITE_DATA.assets.lightIsotipo;

  if (slug === 'percepcion') {
    const sizeClass = isStage
      ? 'w-[180px] h-[180px] sm:w-[220px] sm:h-[220px] lg:w-[265px] lg:h-[265px]'
      : 'w-16 h-16';

    return (
      <div
        aria-hidden="true"
        className={`relative flex items-center justify-center select-none ${sizeClass} ${className}`}
        style={{ color: 'var(--text-primary)' }}
      >
        {/* Subtle observational field glow */}
        <div
          className="absolute inset-[14%] rounded-full pointer-events-none"
          style={{
            background:
              theme === 'dark'
                ? 'radial-gradient(circle, rgba(255,255,255,0.12) 0%, rgba(255,255,255,0) 70%)'
                : 'radial-gradient(circle, rgba(255,255,255,0.7) 0%, rgba(17,17,20,0.06) 55%, transparent 74%)',
            filter: isStage ? 'blur(16px)' : 'blur(8px)',
          }}
        />

        {isStage && (
          <>
            <div
              className="orbit-outer absolute inset-0 rounded-full border border-dashed opacity-75 pointer-events-none"
            />
            <div
              className="orbit-mid absolute inset-4 rounded-full border opacity-65 pointer-events-none"
            />
          </>
        )}

        <svg
          viewBox="0 0 120 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={`relative z-10 ${isStage ? 'w-[74%] h-[74%]' : 'w-full h-full'}`}
          style={{
            filter:
              theme === 'dark'
                ? 'drop-shadow(0 0 18px rgba(255, 255, 255, 0.24))'
                : 'drop-shadow(0 6px 16px rgba(17, 17, 20, 0.12))',
          }}
        >
          {/* Delicate horizon reticle circle */}
          <circle
            cx="60"
            cy="60"
            r="48"
            stroke="currentColor"
            strokeOpacity={isStage ? 0.2 : 0.16}
            strokeWidth="0.9"
            strokeDasharray="2 5"
          />

          {/* Horizontal gaze lines */}
          <line
            x1="4"
            y1="60"
            x2="13"
            y2="60"
            stroke="currentColor"
            strokeOpacity="0.45"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
          <line
            x1="107"
            y1="60"
            x2="116"
            y2="60"
            stroke="currentColor"
            strokeOpacity="0.45"
            strokeWidth="1.2"
            strokeLinecap="round"
          />

          {/* Vertical axis calibration ticks */}
          <line
            x1="60"
            y1="14"
            x2="60"
            y2="22"
            stroke="currentColor"
            strokeOpacity="0.35"
            strokeWidth="1.1"
            strokeLinecap="round"
          />
          <line
            x1="60"
            y1="98"
            x2="60"
            y2="106"
            stroke="currentColor"
            strokeOpacity="0.35"
            strokeWidth="1.1"
            strokeLinecap="round"
          />

          {/* Eye contour */}
          <path
            d="M16 60C28 38.5 43.2 29.5 60 29.5C76.8 29.5 92 38.5 104 60C92 81.5 76.8 90.5 60 90.5C43.2 90.5 28 81.5 16 60Z"
            stroke="currentColor"
            strokeWidth="2.1"
            strokeLinejoin="round"
          />

          {/* Outer iris & inner gaze ring */}
          <circle
            cx="60"
            cy="60"
            r="17.5"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <circle
            cx="60"
            cy="60"
            r="11.5"
            stroke="currentColor"
            strokeOpacity="0.4"
            strokeWidth="0.9"
            strokeDasharray="1.5 3"
          />

          {/* Pupil */}
          <circle cx="60" cy="60" r="6" fill="currentColor" />

          {/* Specular catchlight */}
          <circle
            cx="63.6"
            cy="56.4"
            r="2"
            fill={theme === 'dark' ? '#050507' : '#e7e6e2'}
          />
        </svg>
      </div>
    );
  }

  if (slug === 'consciencia') {
    const sizeClass = isStage
      ? 'w-[190px] h-[190px] sm:w-[235px] sm:h-[235px] lg:w-[280px] lg:h-[280px]'
      : 'w-16 h-16';

    return (
      <div
        aria-hidden="true"
        className={`relative flex items-center justify-center select-none ${sizeClass} ${className}`}
      >
        {/* Outer formless ambient mist (no geometric border) */}
        <div
          className="formless-aura-a absolute inset-[-6%] rounded-full pointer-events-none"
          style={{
            background:
              theme === 'dark'
                ? 'radial-gradient(ellipse at 44% 46%, rgba(255,255,255,0.28) 0%, rgba(255,255,255,0.08) 46%, rgba(255,255,255,0) 74%)'
                : 'radial-gradient(ellipse at 44% 46%, rgba(255,255,255,0.92) 0%, rgba(17,17,20,0.16) 46%, rgba(17,17,20,0) 76%)',
            filter: isStage ? 'blur(26px)' : 'blur(10px)',
          }}
        />

        {/* Secondary counter-drifting luminous veil */}
        <div
          className="formless-aura-b absolute inset-[6%] rounded-full pointer-events-none"
          style={{
            background:
              theme === 'dark'
                ? 'radial-gradient(ellipse at 58% 54%, rgba(255,255,255,0.34) 0%, rgba(255,255,255,0.1) 42%, rgba(255,255,255,0) 70%)'
                : 'radial-gradient(ellipse at 58% 54%, rgba(255,255,255,0.95) 0%, rgba(17,17,20,0.12) 44%, rgba(17,17,20,0) 72%)',
            filter: isStage ? 'blur(18px)' : 'blur(7px)',
          }}
        />

        {/* Diffused ethereal shimmer rays fading cleanly into emptiness */}
        <svg
          viewBox="0 0 120 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="relative z-10 w-[86%] h-[86%]"
        >
          <defs>
            <radialGradient id={`pu-light-core-${variant}-${theme}`} cx="50%" cy="50%" r="50%">
              <stop
                offset="0%"
                stopColor={theme === 'dark' ? '#ffffff' : '#111114'}
                stopOpacity={theme === 'dark' ? 0.96 : 0.72}
              />
              <stop
                offset="26%"
                stopColor={theme === 'dark' ? '#ffffff' : '#3a3a44'}
                stopOpacity={theme === 'dark' ? 0.42 : 0.28}
              />
              <stop
                offset="64%"
                stopColor={theme === 'dark' ? '#ffffff' : '#111114'}
                stopOpacity={theme === 'dark' ? 0.1 : 0.06}
              />
              <stop
                offset="100%"
                stopColor={theme === 'dark' ? '#ffffff' : '#111114'}
                stopOpacity="0"
              />
            </radialGradient>
            <linearGradient id={`pu-ray-h-${variant}-${theme}`} x1="0%" y1="50%" x2="100%" y2="50%">
              <stop offset="0%" stopColor="currentColor" stopOpacity="0" />
              <stop offset="50%" stopColor="currentColor" stopOpacity={theme === 'dark' ? 0.72 : 0.52} />
              <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
            </linearGradient>
            <linearGradient id={`pu-ray-v-${variant}-${theme}`} x1="50%" y1="0%" x2="50%" y2="100%">
              <stop offset="0%" stopColor="currentColor" stopOpacity="0" />
              <stop offset="50%" stopColor="currentColor" stopOpacity={theme === 'dark' ? 0.72 : 0.52} />
              <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
            </linearGradient>
          </defs>

          <g style={{ color: theme === 'dark' ? '#ffffff' : '#111114' }}>
            {/* Diffuse organic center */}
            <circle cx="60" cy="60" r="46" fill={`url(#pu-light-core-${variant}-${theme})`} />

            {/* Soft crossed radiance fading organically with zero hard edges */}
            <ellipse
              cx="60"
              cy="60"
              rx="48"
              ry="1.8"
              fill={`url(#pu-ray-h-${variant}-${theme})`}
            />
            <ellipse
              cx="60"
              cy="60"
              rx="1.8"
              ry="48"
              fill={`url(#pu-ray-v-${variant}-${theme})`}
            />
            <ellipse
              cx="60"
              cy="60"
              rx="32"
              ry="1.2"
              transform="rotate(42 60 60)"
              fill={`url(#pu-ray-h-${variant}-${theme})`}
              opacity="0.65"
            />
            <ellipse
              cx="60"
              cy="60"
              rx="32"
              ry="1.2"
              transform="rotate(-48 60 60)"
              fill={`url(#pu-ray-h-${variant}-${theme})`}
              opacity="0.55"
            />

            {/* Pure central spark */}
            <circle
              cx="60"
              cy="60"
              r={isStage ? 4.5 : 5}
              fill={theme === 'dark' ? '#ffffff' : '#111114'}
              opacity={theme === 'dark' ? 0.96 : 0.85}
            />
          </g>
        </svg>
      </div>
    );
  }

  // Responsabilidad -> Integration of Perception (Eye) + Consciousness (Formless Light):
  // The Illuminated Percepción Universal Eye
  const sizeClass = isStage
    ? 'w-[185px] h-[185px] sm:w-[230px] sm:h-[230px] lg:w-[275px] lg:h-[275px]'
    : 'w-16 h-16';

  return (
    <div
      aria-hidden="true"
      className={`relative flex items-center justify-center select-none ${sizeClass} ${className}`}
    >
      {/* Radiant light of consciousness illuminating the eye */}
      <div
        className="orbit-glow absolute inset-[6%] rounded-full pointer-events-none"
        style={{
          background:
            theme === 'dark'
              ? 'radial-gradient(circle, rgba(255,255,255,0.34) 0%, rgba(255,255,255,0.1) 46%, rgba(255,255,255,0) 74%)'
              : 'radial-gradient(circle, rgba(255,255,255,0.92) 0%, rgba(17,17,20,0.14) 48%, rgba(17,17,20,0) 74%)',
          filter: isStage ? 'blur(22px)' : 'blur(10px)',
        }}
      />

      {isStage && (
        <>
          <div
            className="orbit-outer absolute inset-0 rounded-full border border-dashed opacity-75 pointer-events-none"
          />
          <div
            className="orbit-mid absolute inset-4 rounded-full border opacity-65 pointer-events-none"
          />
          <div
            className="orbit-inner absolute inset-8 rounded-full border border-dotted opacity-55 pointer-events-none"
          />
        </>
      )}

      {/* Official Illuminated Percepción Universal Isotipo */}
      <img
        src={isotipoSrc}
        alt=""
        width={isStage ? 185 : 54}
        height={isStage ? 164 : 48}
        loading="lazy"
        decoding="async"
        className={`isotipo-img relative z-10 object-contain block ${
          isStage ? 'w-[66%] h-auto pu-eye-hero' : 'w-[84%] h-auto'
        }`}
      />
    </div>
  );
}
