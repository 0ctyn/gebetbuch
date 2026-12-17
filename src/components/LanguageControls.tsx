import React from 'react';
import { BookOpenCheck, Languages } from 'lucide-react';
import { AppLanguage, useLanguage } from '../contexts/LanguageContext';

export const LanguageControls: React.FC<{ compact?: boolean }> = ({ compact = false }) => {
  const { lang, setLang, wordHelpEnabled, setWordHelpEnabled } = useLanguage();

  const langOptions: Array<{ id: AppLanguage; label: string }> = [
    { id: 'de', label: 'Deutsch' },
    { id: 'la', label: 'LA + DE' },
    { id: 'bilingual', label: 'DE + EN' },
    { id: 'en', label: 'English' },
  ];

  const isGermanOnly = lang === 'de' || lang === 'la';

  return (
    <div className={`flex flex-wrap items-center gap-3 ${compact ? '' : 'justify-between'}`}>
      <div className="flex items-center gap-1.5 p-1 rounded-lg bg-[#E4D6BD]/65 dark:bg-[#17130F] border border-[#8F681E]/25 dark:border-[#C9A24D]/20">
        <Languages className="w-4 h-4 ml-1.5 text-[#8C1D18] dark:text-[#C9A24D] shrink-0" />
        {langOptions.map((opt) => {
          const active = lang === opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => setLang(opt.id)}
              className={`min-h-[36px] px-2.5 rounded-md font-gothic text-[11px] font-semibold tracking-wider transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                active
                  ? 'bg-[#8C1D18] dark:bg-[#C9A24D] text-[#FBF5E9] dark:text-[#0E0C0A]'
                  : 'text-[#5C4E3E] dark:text-[#AA9B86] hover:text-[#1F1812] dark:hover:text-[#EFE5D5]'
              }`}
            >
              {opt.label}
            </button>
          );
        })}
      </div>

      <button
        type="button"
        onClick={() => setWordHelpEnabled(!wordHelpEnabled)}
        role="switch"
        aria-checked={wordHelpEnabled}
        className={`min-h-[40px] px-3 py-1.5 rounded-lg border font-gothic text-[11px] font-semibold tracking-wider inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
          wordHelpEnabled
            ? 'border-[#8C1D18]/50 dark:border-[#C9A24D]/50 bg-[#8C1D18]/10 dark:bg-[#C9A24D]/15 text-[#8C1D18] dark:text-[#C9A24D]'
            : 'border-[#8F681E]/25 dark:border-[#C9A24D]/20 text-[#5C4E3E] dark:text-[#AA9B86]'
        }`}
        title={
          isGermanOnly
            ? 'Deutsche Worterklärungen und Etymologie alter Bibelwörter ein- oder ausschalten'
            : 'Toggle English word glosses for archaic German words'
        }
      >
        <BookOpenCheck className="w-3.5 h-3.5 shrink-0" />
        <span>
          {isGermanOnly
            ? wordHelpEnabled
              ? 'Etymologie: Ein'
              : 'Etymologie: Aus'
            : wordHelpEnabled
            ? 'Word Gloss: On'
            : 'Word Gloss: Off'}
        </span>
      </button>
    </div>
  );
};
