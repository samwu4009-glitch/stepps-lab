import { motion } from 'framer-motion';
import type { PlatformId } from '../data/steppsData';

export const PLATFORM_ACCENTS: Record<
  PlatformId,
  {
    primary: string;
    secondary: string;
    glow: string;
    softBg: string;
    ring: string;
  }
> = {
  xhs: {
    primary: '#FF2442',
    secondary: '#FF6B81',
    glow: 'rgba(255, 36, 66, 0.22)',
    softBg: 'rgba(255, 36, 66, 0.08)',
    ring: 'rgba(255, 36, 66, 0.3)',
  },
  douyin: {
    primary: '#141413',
    secondary: '#25F4EE',
    glow: 'rgba(37, 244, 238, 0.22)',
    softBg: 'rgba(20, 20, 19, 0.06)',
    ring: 'rgba(254, 44, 85, 0.28)',
  },
  x: {
    primary: '#141413',
    secondary: '#5C5B57',
    glow: 'rgba(20, 20, 19, 0.16)',
    softBg: 'rgba(20, 20, 19, 0.06)',
    ring: 'rgba(20, 20, 19, 0.25)',
  },
  instagram: {
    primary: '#DD2A7B',
    secondary: '#F58529',
    glow: 'rgba(221, 42, 123, 0.22)',
    softBg: 'rgba(221, 42, 123, 0.08)',
    ring: 'rgba(221, 42, 123, 0.28)',
  },
  facebook: {
    primary: '#1877F2',
    secondary: '#54A0FF',
    glow: 'rgba(24, 119, 242, 0.22)',
    softBg: 'rgba(24, 119, 242, 0.08)',
    ring: 'rgba(24, 119, 242, 0.28)',
  },
};

interface PlatformBrandIconProps {
  platformId: PlatformId;
  size?: 'sm' | 'md' | 'lg';
  minimal?: boolean;
  animateRing?: boolean;
  orbitRing?: boolean;
  elevated?: boolean;
}

export function PlatformBrandIcon({
  platformId,
  size = 'md',
  minimal = false,
  animateRing = false,
  orbitRing = false,
  elevated = false,
}: PlatformBrandIconProps) {
  const accent = PLATFORM_ACCENTS[platformId];

  const boxClass =
    size === 'sm'
      ? 'h-5 w-5 rounded-md'
      : size === 'lg'
        ? 'h-10 w-10 rounded-2xl'
        : 'h-7 w-7 rounded-xl';

  const svgClass =
    size === 'sm'
      ? 'h-3 w-3'
      : size === 'lg'
        ? 'h-5 w-5'
        : 'h-3.5 w-3.5';

  if (minimal) {
    const wrapClass = `${boxClass} inline-flex shrink-0 items-center justify-center border border-[#141413]/12 bg-white text-[#141413] shadow-xs`;
    switch (platformId) {
      case 'xhs':
        return (
          <span aria-hidden="true" className={wrapClass}>
            <svg viewBox="0 0 24 24" className={svgClass} fill="currentColor">
              <path d="M6.2 6.2h5.9c2.55 0 4.2 1.42 4.2 3.65 0 1.68-.96 2.94-2.55 3.4l2.95 4.55h-2.9l-2.62-4.18H8.85v4.18H6.2V6.2Zm2.65 2.25v2.95h3.05c1.15 0 1.82-.55 1.82-1.48 0-.93-.67-1.47-1.82-1.47H8.85Z" />
            </svg>
          </span>
        );
      case 'douyin':
        return (
          <span aria-hidden="true" className={wrapClass}>
            <svg viewBox="0 0 24 24" className={svgClass} fill="currentColor">
              <path d="M14.8 4.6v9.1a3.2 3.2 0 1 1-2.5-3.1v2a1.3 1.3 0 1 0 .9 1.2V4.6h1.6c.4 1.6 1.5 2.7 3.1 3v1.7a4.6 4.6 0 0 1-3.1-1.3Z" />
            </svg>
          </span>
        );
      case 'x':
        return (
          <span aria-hidden="true" className={wrapClass}>
            <svg viewBox="0 0 24 24" className={svgClass} fill="currentColor">
              <path d="M18.244 3.5h2.767l-6.046 6.91L22.078 20.5h-5.57l-4.362-5.702L7.155 20.5H4.386l6.466-7.39L4.03 3.5h5.712l3.943 5.214L18.244 3.5Zm-.97 15.272h1.533L8.904 5.137H7.26l10.014 13.635Z" />
            </svg>
          </span>
        );
      case 'instagram':
        return (
          <span aria-hidden="true" className={wrapClass}>
            <svg
              viewBox="0 0 24 24"
              className={svgClass}
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <rect x="4" y="4" width="16" height="16" rx="4" />
              <circle cx="12" cy="12" r="3.4" />
              <circle cx="16.8" cy="7.2" r="0.9" fill="currentColor" stroke="none" />
            </svg>
          </span>
        );
      case 'facebook':
        return (
          <span aria-hidden="true" className={wrapClass}>
            <svg viewBox="0 0 24 24" className={svgClass} fill="currentColor">
              <path d="M13.65 20.5v-7.55h2.54l.38-2.95h-2.92V8.12c0-.85.24-1.43 1.46-1.43h1.56V4.05c-.27-.04-1.2-.12-2.28-.12-2.26 0-3.8 1.38-3.8 3.91v2.16H8.05v2.95h2.54v7.55h3.06Z" />
            </svg>
          </span>
        );
    }
  }

  let badge: React.ReactNode;
  switch (platformId) {
    case 'xhs':
      badge = (
        <span
          aria-hidden="true"
          className={`${boxClass} relative inline-flex shrink-0 items-center justify-center bg-[#FF2442]`}
          style={elevated ? { boxShadow: `0 6px 14px -3px ${accent.glow}` } : undefined}
        >
          <svg viewBox="0 0 24 24" className={svgClass} fill="none">
            <path
              d="M6.2 6.2h5.9c2.55 0 4.2 1.42 4.2 3.65 0 1.68-.96 2.94-2.55 3.4l2.95 4.55h-2.9l-2.62-4.18H8.85v4.18H6.2V6.2Zm2.65 2.25v2.95h3.05c1.15 0 1.82-.55 1.82-1.48 0-.93-.67-1.47-1.82-1.47H8.85Z"
              fill="#FFFFFF"
            />
          </svg>
        </span>
      );
      break;

    case 'douyin':
      badge = (
        <span
          aria-hidden="true"
          className={`${boxClass} relative inline-flex shrink-0 items-center justify-center bg-[#141413]`}
          style={elevated ? { boxShadow: `0 6px 14px -3px ${accent.glow}` } : undefined}
        >
          <svg viewBox="0 0 24 24" className={svgClass} fill="none">
            <path
              d="M14.2 4.6v9.1a3.2 3.2 0 1 1-2.5-3.1v2a1.3 1.3 0 1 0 .9 1.2V4.6h1.6c.4 1.6 1.5 2.7 3.1 3v1.7a4.6 4.6 0 0 1-3.1-1.3Z"
              fill="#25F4EE"
              transform="translate(-0.7,-0.4)"
            />
            <path
              d="M14.8 4.6v9.1a3.2 3.2 0 1 1-2.5-3.1v2a1.3 1.3 0 1 0 .9 1.2V4.6h1.6c.4 1.6 1.5 2.7 3.1 3v1.7a4.6 4.6 0 0 1-3.1-1.3Z"
              fill="#FE2C55"
              transform="translate(0.6,0.4)"
            />
            <path
              d="M14.8 4.6v9.1a3.2 3.2 0 1 1-2.5-3.1v2a1.3 1.3 0 1 0 .9 1.2V4.6h1.6c.4 1.6 1.5 2.7 3.1 3v1.7a4.6 4.6 0 0 1-3.1-1.3Z"
              fill="#FFFFFF"
            />
          </svg>
        </span>
      );
      break;

    case 'x':
      badge = (
        <span
          aria-hidden="true"
          className={`${boxClass} relative inline-flex shrink-0 items-center justify-center bg-[#141413]`}
          style={elevated ? { boxShadow: `0 6px 14px -3px ${accent.glow}` } : undefined}
        >
          <svg viewBox="0 0 24 24" className={svgClass} fill="#FFFFFF">
            <path d="M18.244 3.5h2.767l-6.046 6.91L22.078 20.5h-5.57l-4.362-5.702L7.155 20.5H4.386l6.466-7.39L4.03 3.5h5.712l3.943 5.214L18.244 3.5Zm-.97 15.272h1.533L8.904 5.137H7.26l10.014 13.635Z" />
          </svg>
        </span>
      );
      break;

    case 'instagram':
      badge = (
        <span
          aria-hidden="true"
          className={`${boxClass} relative inline-flex shrink-0 items-center justify-center`}
          style={{
            background:
              'linear-gradient(135deg, #F58529 0%, #DD2A7B 50%, #8134AF 100%)',
            ...(elevated ? { boxShadow: `0 6px 14px -3px ${accent.glow}` } : {}),
          }}
        >
          <svg
            viewBox="0 0 24 24"
            className={svgClass}
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <rect x="4" y="4" width="16" height="16" rx="4" />
            <circle cx="12" cy="12" r="3.6" />
            <circle cx="17" cy="7" r="1" fill="#FFFFFF" stroke="none" />
          </svg>
        </span>
      );
      break;

    case 'facebook':
      badge = (
        <span
          aria-hidden="true"
          className={`${boxClass} relative inline-flex shrink-0 items-center justify-center bg-[#1877F2]`}
          style={elevated ? { boxShadow: `0 6px 14px -3px ${accent.glow}` } : undefined}
        >
          <svg viewBox="0 0 24 24" className={svgClass} fill="#FFFFFF">
            <path d="M13.65 20.5v-7.55h2.54l.38-2.95h-2.92V8.12c0-.85.24-1.43 1.46-1.43h1.56V4.05c-.27-.04-1.2-.12-2.28-.12-2.26 0-3.8 1.38-3.8 3.91v2.16H8.05v2.95h2.54v7.55h3.06Z" />
          </svg>
        </span>
      );
      break;
  }

  if (!animateRing && !orbitRing) {
    return badge;
  }

  return (
    <span className="relative inline-flex shrink-0 items-center justify-center">
      {animateRing && (
        <motion.span
          aria-hidden="true"
          animate={{ scale: [1, 1.38, 1], opacity: [0.45, 0, 0.45] }}
          transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
          className={`pointer-events-none absolute inset-0 ${
            size === 'sm' ? 'rounded-md' : size === 'lg' ? 'rounded-2xl' : 'rounded-xl'
          }`}
          style={{ border: `1.5px solid ${accent.ring}` }}
        />
      )}
      {orbitRing && (
        <motion.span
          aria-hidden="true"
          animate={{ rotate: 360 }}
          transition={{ duration: 9, repeat: Infinity, ease: 'linear' }}
          className="pointer-events-none absolute -inset-1 rounded-2xl border border-dashed"
          style={{ borderColor: accent.ring }}
        />
      )}
      {badge}
    </span>
  );
}
