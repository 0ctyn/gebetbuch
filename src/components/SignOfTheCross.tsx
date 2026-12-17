import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';

interface SignOfTheCrossProps {
  compact?: boolean;
}

export const SignOfTheCross: React.FC<SignOfTheCrossProps> = ({ compact = false }) => {
  const { lang } = useLanguage();

  return (
    <div
      className={`rounded-lg border border-[#8F681E]/25 dark:border-[#C9A24D]/20 bg-[#E8DAC0]/40 dark:bg-[#120F0C]/60 ${
        compact ? 'px-3.5 py-2.5' : 'px-4 py-3'
      }`}
    >
      <p className="font-gothic text-xs sm:text-sm font-semibold text-[#8C1D18] dark:text-[#C9A24D] leading-relaxed">
        {lang === 'la'
          ? '✠ In nomine Patris, et Filii, et Spiritus Sancti. Amen.'
          : lang === 'en'
          ? '✠ In the name of the Father, and of the Son, and of the Holy Spirit. Amen.'
          : '✠ Im Namen des Vaters und des Sohnes und des Heiligen Geistes. Amen.'}
      </p>
      {lang === 'la' && (
        <p className="mt-1 text-xs italic text-[#5C4E3E] dark:text-[#AA9B86]">
          Deutsch: ✠ Im Namen des Vaters und des Sohnes und des Heiligen Geistes. Amen.
        </p>
      )}
      {lang === 'bilingual' && (
        <p className="mt-1 text-xs italic text-[#5C4E3E] dark:text-[#AA9B86]">
          ✠ In the name of the Father, and of the Son, and of the Holy Spirit. Amen.
        </p>
      )}
    </div>
  );
};
