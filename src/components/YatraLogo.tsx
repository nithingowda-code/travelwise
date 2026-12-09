import React from 'react';

interface YatraLogoProps {
  size?: 'sm' | 'md' | 'lg';
  showWordmark?: boolean;
  subtitle?: string;
}

export const YatraLogo: React.FC<YatraLogoProps> = ({
  size = 'md',
  showWordmark = true,
  subtitle,
}) => {
  const iconBoxClass =
    size === 'sm'
      ? 'w-8 h-8 rounded-xl'
      : size === 'lg'
        ? 'w-12 h-12 rounded-2xl'
        : 'w-10 h-10 rounded-2xl';

  const textSizeClass =
    size === 'sm'
      ? 'text-xl'
      : size === 'lg'
        ? 'text-3xl'
        : 'text-2xl sm:text-[26px]';

  const gradId = React.useId();

  return (
    <div className="inline-flex items-center space-x-2.5 select-none group">
      {/* Cool Scenic Compass & Winding Trail Emblem */}
      <div className="relative flex items-center justify-center shrink-0">
        <div className="absolute -inset-0.5 rounded-2xl bg-gradient-to-tr from-sky-500/35 via-teal-400/25 to-indigo-500/35 blur-sm opacity-60 group-hover:opacity-100 transition duration-300" />
        <div
          className={`relative ${iconBoxClass} bg-gradient-to-br from-slate-900 via-[#0d2238] to-[#0a2e36] p-[1px] shadow-md border border-sky-400/30 overflow-hidden flex items-center justify-center transition-transform duration-300 group-hover:scale-105`}
        >
          <svg
            viewBox="0 0 40 40"
            className="w-full h-full"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id={`${gradId}-sky`} x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#38bdf8" />
                <stop offset="55%" stopColor="#2dd4bf" />
                <stop offset="100%" stopColor="#818cf8" />
              </linearGradient>
              <linearGradient id={`${gradId}-path`} x1="0%" y1="100%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#0ea5e9" />
                <stop offset="100%" stopColor="#5eead4" />
              </linearGradient>
              <radialGradient id={`${gradId}-orb`} cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#e0f2fe" />
                <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.2" />
              </radialGradient>
            </defs>

            {/* Subtle compass ring */}
            <circle
              cx="20"
              cy="20"
              r="15.5"
              stroke={`url(#${gradId}-sky)`}
              strokeOpacity="0.28"
              strokeWidth="1"
              strokeDasharray="3 3"
            />

            {/* Distant horizon star/moon orb */}
            <circle cx="26.5" cy="12" r="3.2" fill={`url(#${gradId}-orb)`} />

            {/* Stylized Twin Mountain Peaks */}
            <path
              d="M7.5 26.5L15.5 14.5L21 22.5L25.5 17L32.5 26.5"
              stroke={`url(#${gradId}-sky)`}
              strokeWidth="2.1"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Flowing Journey Ribbon curving from foreground to horizon */}
            <path
              d="M11 31.5C15.5 29.5 17.5 26 20.5 26C23.5 26 24.5 29 29.5 28.5"
              stroke={`url(#${gradId}-path)`}
              strokeWidth="2.4"
              strokeLinecap="round"
            />

            {/* North Compass Star */}
            <path
              d="M15.5 9.5L16.3 11.3L18.1 12.1L16.3 12.9L15.5 14.7L14.7 12.9L12.9 12.1L14.7 11.3L15.5 9.5Z"
              fill="#7dd3fc"
              fillOpacity="0.85"
            />
          </svg>
        </div>
      </div>

      {/* Pure "yatra" Wordmark */}
      {showWordmark && (
        <div className="flex flex-col leading-none">
          <span
            className={`${textSizeClass} font-bold tracking-tight text-stone-900 dark:text-white`}
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            <span className="bg-gradient-to-r from-sky-600 via-teal-500 to-cyan-500 dark:from-sky-300 dark:via-teal-200 dark:to-cyan-300 bg-clip-text text-transparent">
              yatra
            </span>
          </span>
          {subtitle && (
            <span className="text-[9px] font-semibold uppercase tracking-widest text-stone-500 dark:text-slate-400 mt-1 flex items-center space-x-1">
              <span className="w-1.5 h-1.5 rounded-full bg-teal-400 inline-block" />
              <span>{subtitle}</span>
            </span>
          )}
        </div>
      )}
    </div>
  );
};
