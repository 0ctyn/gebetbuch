import React from 'react';

export const GothicDivider: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`flex items-center justify-center gap-4 my-6 ${className}`} aria-hidden="true">
    <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[#8F681E]/40 dark:via-[#C9A24D]/35 to-[#8F681E]/60 dark:to-[#C9A24D]/55" />
    <svg className="w-5 h-5 text-[#8C1D18] dark:text-[#C9A24D] shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
      <path d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z" />
      <circle cx="12" cy="12" r="2.2" fill="currentColor" />
    </svg>
    <div className="h-px flex-1 bg-gradient-to-l from-transparent via-[#8F681E]/40 dark:via-[#C9A24D]/35 to-[#8F681E]/60 dark:to-[#C9A24D]/55" />
  </div>
);

export type WoodcutMotifKey =
  | 'rose'
  | 'anchor'
  | 'cross'
  | 'chalice'
  | 'rest'
  | 'agnus'
  | 'dove'
  | 'shield'
  | 'ihs'
  | 'chirho';

export const SacredWoodcutMotif: React.FC<{
  motif: WoodcutMotifKey;
  className?: string;
}> = ({ motif, className = 'w-6 h-6' }) => {
  switch (motif) {
    case 'rose':
      return (
        <svg className={className} viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.5">
          <circle cx="16" cy="16" r="13" />
          <path d="M16 5c2.2 0 4 2 4 4.5S18 13 16 14c-2-1-4-2-4-4.5S13.8 5 16 5z" />
          <path d="M26.5 12.5c.7 2-.5 4.2-2.8 5s-4.5-.2-5.7-2c.2-2.2 1.2-4.2 3.4-5 2.3-.7 4.4 0 5.1 2z" />
          <path d="M22.5 24.8c-1.8 1.2-4.2.8-5.7-1.1-1.3-1.7-1.2-4 0-5.7 2.2-.2 4.3.6 5.6 2.3 1.4 1.8 1.5 3.6.1 4.5z" />
          <path d="M9.5 24.8c-1.4-.9-1.3-2.7.1-4.5 1.3-1.7 3.4-2.5 5.6-2.3 1.2 1.7 1.3 4 0 5.7-1.5 1.9-3.9 2.3-5.7 1.1z" />
          <path d="M5.5 12.5c.7-2 2.8-2.7 5.1-2 2.2.8 3.2 2.8 3.4 5-1.2 1.8-3.4 2.8-5.7 2s-3.5-3-2.8-5z" />
          <path d="M16 11.5v9M12.5 15h7" strokeWidth="1.8" />
        </svg>
      );
    case 'anchor':
      return (
        <svg className={className} viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="16" cy="7" r="2.5" />
          <path d="M16 9.5V26" />
          <path d="M11 13h10" />
          <path d="M7 20c0 4.5 4 7 9 7s9-2.5 9-7" />
          <path d="M5.5 21.5L7 19.5l2 1.5M26.5 21.5L25 19.5l-2 1.5" />
        </svg>
      );
    case 'cross':
      return (
        <svg className={className} viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
          <path d="M16 3v26M8 11h16" />
          <path d="M14 5l2-2 2 2M14 27l2 2 2-2M10 9l-2 2 2 2M22 9l2 2-2 2" />
          <circle cx="16" cy="11" r="4.5" strokeDasharray="2 2" />
        </svg>
      );
    case 'chalice':
      return (
        <svg className={className} viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M7 8h18l-1.5 6.5c-.9 3.6-3.8 5.5-7.5 5.5s-6.6-1.9-7.5-5.5L7 8z" />
          <path d="M16 20v7" />
          <circle cx="16" cy="23.5" r="1.5" />
          <path d="M10 27h12" />
        </svg>
      );
    case 'rest':
      return (
        <svg className={className} viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21.5 20.5A8.5 8.5 0 0 1 11.5 7.5a8.5 8.5 0 1 0 10 13z" />
          <path d="M22 6v4M20 8h4" strokeWidth="1.4" />
        </svg>
      );
    case 'agnus':
      return (
        <svg className={className} viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="16" cy="16" r="12.5" />
          <path d="M16 6v20M11 11h10" />
          <path d="M21 8l5 2-5 2" />
          <circle cx="16" cy="16" r="4" />
        </svg>
      );
    case 'dove':
      return (
        <svg className={className} viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M16 26c0-5 5-9 10-10-4-1-6-4-7-9-2 3-3 5-3 7 0-2-1-4-3-7-1 5-3 8-7 9 5 1 10 5 10 10z" />
          <path d="M16 4v4M11 6l2 2M21 6l-2 2" />
        </svg>
      );
    case 'shield':
      return (
        <svg className={className} viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round">
          <path d="M16 4l10 4v7c0 6.5-4.3 11.2-10 13-5.7-1.8-10-6.5-10-13V8l10-4z" />
          <path d="M16 8v15M10.5 13.5h11" />
        </svg>
      );
    case 'ihs':
      return (
        <svg className={className} viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.5">
          <circle cx="16" cy="16" r="12.5" />
          <path d="M16 7v18M12 10h8" />
          <text x="16" y="21" textAnchor="middle" fontSize="8.5" fontFamily="Cinzel, serif" fill="currentColor" stroke="none" fontWeight="700">
            IHS
          </text>
        </svg>
      );
    case 'chirho':
      return (
        <svg className={className} viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
          <circle cx="16" cy="16" r="12.5" />
          <path d="M16 7v18" />
          <path d="M16 7c3.2 0 5 1.8 5 4.2S19.2 15.4 16 15.4" />
          <path d="M10.5 13l11 9M21.5 13l-11 9" />
        </svg>
      );
  }
};
