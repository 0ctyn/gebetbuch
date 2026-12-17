import React, { useState } from 'react';
import { BookText, Languages, X } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { GlossaryEntry, lookupWordGloss } from '../data/archaicGlossary';

interface LutherTextWithGlossaryProps {
  text: string;
  englishTranslation?: string;
  latinText?: string;
  className?: string;
}

export const LutherTextWithGlossary: React.FC<LutherTextWithGlossaryProps> = ({
  text,
  englishTranslation,
  latinText,
  className = '',
}) => {
  const { lang, wordHelpEnabled } = useLanguage();
  const [activeEntry, setActiveEntry] = useState<{
    clickedWord: string;
    entry: GlossaryEntry;
  } | null>(null);

  const tokens = text.split(/(\s+)/);
  const showLatinPrimary = lang === 'la' && Boolean(latinText);
  const showEnglishContent = lang === 'en' || lang === 'bilingual';

  const renderGermanWithGlossary = (paraClass: string) => (
    <p className={paraClass}>
      {tokens.map((token, idx) => {
        if (/^\s+$/.test(token)) {
          return <React.Fragment key={idx}>{token}</React.Fragment>;
        }
        const gloss = wordHelpEnabled ? lookupWordGloss(token) : null;
        if (!gloss) {
          return <React.Fragment key={idx}>{token}</React.Fragment>;
        }
        const isSelected = activeEntry?.clickedWord === token && activeEntry?.entry.stem === gloss.stem;
        return (
          <button
            key={idx}
            type="button"
            onClick={() =>
              setActiveEntry((prev) =>
                prev && prev.entry.stem === gloss.stem && prev.clickedWord === token
                  ? null
                  : { clickedWord: token, entry: gloss }
              )
            }
            className={`inline text-left border-b border-dotted transition-colors cursor-pointer rounded-xs px-0.5 -mx-0.5 ${
              isSelected
                ? 'border-[#8C1D18] dark:border-[#C9A24D] bg-[#8C1D18]/12 dark:bg-[#C9A24D]/18'
                : 'border-[#8F681E]/65 dark:border-[#C9A24D]/55 hover:bg-[#8F681E]/10 dark:hover:bg-[#C9A24D]/12'
            }`}
            title={
              showEnglishContent
                ? `${gloss.modernDe} · English: ${gloss.en}`
                : `${gloss.modernDe}`
            }
          >
            {token}
          </button>
        );
      })}
    </p>
  );

  return (
    <div className="space-y-2.5">
      {showLatinPrimary ? (
        <>
          {/* Latin Prayer as Primary Text */}
          <p className={className}>{latinText}</p>
          {/* Required German Translation underneath Latin prayer */}
          <div className="pt-2 border-t border-[#8F681E]/20 dark:border-[#C9A24D]/20 space-y-1">
            <div className="font-gothic text-[10px] font-semibold tracking-wider uppercase text-[#8C1D18] dark:text-[#C9A24D]">
              Deutsche Übersetzung
            </div>
            {renderGermanWithGlossary('text-sm sm:text-base italic text-[#5C4E3E] dark:text-[#AA9B86] leading-relaxed')}
          </div>
        </>
      ) : (
        renderGermanWithGlossary(className)
      )}

      {/* Inline Word Card: strictly German etymology in DE/LA mode; includes English only when EN/Bilingual is active */}
      {activeEntry && (
        <div
          role="status"
          className="p-3.5 rounded-lg border border-[#8F681E]/40 dark:border-[#C9A24D]/35 bg-[#EFE5D1] dark:bg-[#120F0C] flex items-start justify-between gap-3 text-sm shadow-sm"
        >
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2 font-gothic text-xs font-semibold text-[#8C1D18] dark:text-[#C9A24D]">
              {showEnglishContent ? (
                <Languages className="w-3.5 h-3.5 shrink-0" />
              ) : (
                <BookText className="w-3.5 h-3.5 shrink-0" />
              )}
              <span>{activeEntry.entry.display}</span>
              <span aria-hidden="true">·</span>
              <span className="text-[#1F1812] dark:text-[#EFE5D5] font-medium">
                {activeEntry.entry.modernDe}
              </span>
            </div>

            <div className="text-sm text-[#3E3226] dark:text-[#D5C9B6] leading-snug">
              <span className="font-semibold text-[#8C1D18] dark:text-[#C9A24D]">
                Etymologie / Herkunft:{' '}
              </span>
              {activeEntry.entry.etymologyDe}
            </div>

            {showEnglishContent && (
              <div className="text-sm font-medium text-[#1F1812] dark:text-[#EFE5D5] pt-0.5">
                English: {activeEntry.entry.en}
                {activeEntry.entry.note ? ` (${activeEntry.entry.note})` : ''}
              </div>
            )}
          </div>
          <button
            type="button"
            onClick={() => setActiveEntry(null)}
            className="min-h-[36px] min-w-[36px] flex items-center justify-center text-[#5C4E3E] dark:text-[#AA9B86] hover:text-[#1F1812] dark:hover:text-[#EFE5D5] cursor-pointer"
            aria-label="Worterklärung schließen"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Optional Full English Translation (strictly when English or Bilingual mode is selected) */}
      {showEnglishContent && englishTranslation && (
        <p className="text-sm sm:text-base italic text-[#5C4E3E] dark:text-[#AA9B86] pt-1 border-t border-[#8F681E]/15 dark:border-[#C9A24D]/15">
          {englishTranslation}
        </p>
      )}
    </div>
  );
};
