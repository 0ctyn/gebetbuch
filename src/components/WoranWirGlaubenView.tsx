import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { APOSTLES_CREED_DE } from '../data/lutheranOffice';
import { CORE_PRAYERS_EN } from '../data/englishTranslations';
import { CORE_PRAYERS_LA } from '../data/latinTranslations';
import {
  NICENE_CREED_DE,
  NICENE_CREED_EN,
  NICENE_CREED_LA,
  WORAN_WIR_GLAUBEN_ARTICLES,
} from '../data/woranWirGlauben';
import { GothicDivider, SacredWoodcutMotif } from './GothicMotifs';
import { LutherTextWithGlossary } from './LutherTextWithGlossary';

export const WoranWirGlaubenView: React.FC<{ fontSize: 'sm' | 'md' | 'lg' }> = ({ fontSize }) => {
  const { lang, t } = useLanguage();
  const [openCreed, setOpenCreed] = useState<'apostles' | 'nicene' | null>('apostles');

  const bodySizeClass =
    fontSize === 'sm'
      ? 'text-base leading-relaxed'
      : fontSize === 'lg'
      ? 'text-xl leading-relaxed'
      : 'text-lg leading-relaxed';

  return (
    <div className="space-y-8">
      {/* Intro Confession Banner */}
      <section className="parchment-folio rounded-xl border border-[#8F681E]/30 dark:border-[#C9A24D]/25 p-6 sm:p-8 space-y-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="text-xs font-gothic tracking-wider font-semibold text-[#8C1D18] dark:text-[#C9A24D]">
              {t('Evangelisch-Lutherisches Bekenntnis', 'Confessional Lutheran Faith', 'Fides Evangelico-Lutherana')}
            </div>
            <h2 className="mt-1.5 font-gothic text-2xl sm:text-3xl font-semibold text-[#1F1812] dark:text-[#EFE5D5]">
              {t('Woran wir glauben', 'What We Believe', 'Quid Credimus')}
            </h2>
            <p className="mt-1.5 text-base text-[#5C4E3E] dark:text-[#AA9B86] max-w-2xl">
              {t(
                'Auf dem Grunde der Heiligen Schrift (Sola Scriptura) stehen wir in der einen heiligen, christlichen und apostolischen Kirche: allein durch Christus, allein aus Gnade, allein durch Glauben.',
                'Grounded in Holy Scripture alone, we confess the one holy Christian and apostolic faith: Christ alone, grace alone, faith alone.'
              )}
            </p>
          </div>
          <SacredWoodcutMotif
            motif="rose"
            className="w-8 h-8 text-[#8C1D18] dark:text-[#C9A24D] shrink-0 hidden sm:block"
          />
        </div>
      </section>

      {/* Core Articles Grid */}
      <div className="space-y-6">
        {WORAN_WIR_GLAUBEN_ARTICLES.map((art) => (
          <article
            key={art.id}
            className="parchment-folio rounded-xl border border-[#8F681E]/30 dark:border-[#C9A24D]/25 p-6 sm:p-8 space-y-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-gothic tracking-wider font-semibold text-[#8C1D18] dark:text-[#C9A24D]">
                <SacredWoodcutMotif motif="cross" className="w-4 h-4 shrink-0" />
                <span>{art.number}</span>
                <span aria-hidden="true">·</span>
                <span>{art.confessionSource}</span>
              </div>
            </div>

            <h3 className="font-gothic text-xl sm:text-2xl font-semibold text-[#1F1812] dark:text-[#EFE5D5]">
              {lang === 'en' ? art.titleEn : lang === 'la' ? `${art.titleLa} (${art.titleDe})` : art.titleDe}
            </h3>

            <LutherTextWithGlossary
              text={art.summaryDe}
              englishTranslation={art.summaryEn}
              latinText={art.summaryLa}
              className={`${bodySizeClass} text-[#1F1812] dark:text-[#EFE5D5]`}
            />

            <div className="p-4 rounded-lg border border-[#8F681E]/25 dark:border-[#C9A24D]/20 bg-[#E8DAC0]/45 dark:bg-[#120F0C]/70 space-y-1.5">
              <div className="text-xs font-gothic font-semibold text-[#8C1D18] dark:text-[#C9A24D]">
                {art.scriptureRef}
              </div>
              <LutherTextWithGlossary
                text={`„${art.scriptureDe}“`}
                englishTranslation={art.scriptureEn}
                latinText={`„${art.scriptureLa}“`}
                className="text-base italic text-[#1F1812] dark:text-[#EFE5D5] leading-relaxed"
              />
            </div>
          </article>
        ))}
      </div>

      <GothicDivider />

      {/* Ecumenical Creeds Accordion */}
      <section className="parchment-folio rounded-xl border border-[#8F681E]/30 dark:border-[#C9A24D]/25 p-6 sm:p-8 space-y-4">
        <div className="text-xs font-gothic tracking-wider font-semibold text-[#8C1D18] dark:text-[#C9A24D]">
          {t('Die ökumenischen Glaubensbekenntnisse', 'The Ecumenical Creeds', 'Symbola Oecumenica')}
        </div>

        {/* Apostles Creed */}
        <div className="border border-[#8F681E]/25 dark:border-[#C9A24D]/20 rounded-xl overflow-hidden">
          <button
            type="button"
            onClick={() => setOpenCreed((v) => (v === 'apostles' ? null : 'apostles'))}
            className="w-full min-h-[48px] px-5 py-3.5 flex items-center justify-between text-left font-gothic text-base font-semibold text-[#1F1812] dark:text-[#EFE5D5] bg-[#E8DAC0]/45 dark:bg-[#120F0C]/70 cursor-pointer"
          >
            <span>{t('Das Apostolische Glaubensbekenntnis', 'The Apostles’ Creed', 'Symbolum Apostolorum')}</span>
            {openCreed === 'apostles' ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>
          {openCreed === 'apostles' && (
            <div className="p-5 sm:p-6">
              <LutherTextWithGlossary
                text={APOSTLES_CREED_DE}
                englishTranslation={CORE_PRAYERS_EN.creed}
                latinText={CORE_PRAYERS_LA.creed}
                className={`whitespace-pre-line ${bodySizeClass} text-[#1F1812] dark:text-[#EFE5D5]`}
              />
            </div>
          )}
        </div>

        {/* Nicene Creed */}
        <div className="border border-[#8F681E]/25 dark:border-[#C9A24D]/20 rounded-xl overflow-hidden">
          <button
            type="button"
            onClick={() => setOpenCreed((v) => (v === 'nicene' ? null : 'nicene'))}
            className="w-full min-h-[48px] px-5 py-3.5 flex items-center justify-between text-left font-gothic text-base font-semibold text-[#1F1812] dark:text-[#EFE5D5] bg-[#E8DAC0]/45 dark:bg-[#120F0C]/70 cursor-pointer"
          >
            <span>{t('Das Nicänische Glaubensbekenntnis (325/381)', 'The Nicene Creed', 'Symbolum Nicaenum')}</span>
            {openCreed === 'nicene' ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>
          {openCreed === 'nicene' && (
            <div className="p-5 sm:p-6">
              <LutherTextWithGlossary
                text={NICENE_CREED_DE}
                englishTranslation={NICENE_CREED_EN}
                latinText={NICENE_CREED_LA}
                className={`whitespace-pre-line ${bodySizeClass} text-[#1F1812] dark:text-[#EFE5D5]`}
              />
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
