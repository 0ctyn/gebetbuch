import React, { useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Sparkles, X } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { HolidayId, getActiveHolidaysForDate } from '../data/christianHolidays';
import { GothicDivider, SacredWoodcutMotif } from './GothicMotifs';
import { LanguageControls } from './LanguageControls';
import { LutherTextWithGlossary } from './LutherTextWithGlossary';
import { SignOfTheCross } from './SignOfTheCross';

interface HolidayStoryModalProps {
  open: boolean;
  initialHolidayId?: HolidayId;
  onClose: () => void;
}

export const HolidayStoryModal: React.FC<HolidayStoryModalProps> = ({
  open,
  initialHolidayId,
  onClose,
}) => {
  const { lang, t } = useLanguage();
  const activeHolidays = useMemo(() => getActiveHolidaysForDate(), []);
  const [selectedId, setSelectedId] = useState<HolidayId | undefined>(
    () => initialHolidayId ?? activeHolidays[0]?.id
  );
  const [sceneIdx, setSceneIdx] = useState<number>(0);

  useEffect(() => {
    if (initialHolidayId && activeHolidays.some((h) => h.id === initialHolidayId)) {
      setSelectedId(initialHolidayId);
      setSceneIdx(0);
    } else if (activeHolidays.length > 0) {
      setSelectedId(activeHolidays[0].id);
      setSceneIdx(0);
    }
  }, [initialHolidayId, activeHolidays]);

  if (!open || activeHolidays.length === 0) return null;

  const activeHoliday =
    activeHolidays.find((h) => h.id === selectedId) ?? activeHolidays[0];
  const safeSceneIdx = Math.min(sceneIdx, activeHoliday.scenes.length - 1);
  const scene = activeHoliday.scenes[safeSceneIdx] ?? activeHoliday.scenes[0];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-sm p-3 sm:p-5"
      role="dialog"
      aria-modal="true"
      aria-labelledby="holiday-story-title"
    >
      <div className="parchment-folio w-full max-w-5xl max-h-[92vh] overflow-y-auto rounded-xl border border-[#C9A24D]/40 shadow-2xl">
        {/* Top Bar */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-5 py-4 border-b border-[#8F681E]/25 dark:border-[#C9A24D]/20 bg-[#EFE5D1]/95 dark:bg-[#0E0C0A]/95 backdrop-blur-md">
          <div className="flex items-center gap-2 text-xs font-gothic font-semibold tracking-wider text-[#8C1D18] dark:text-[#C9A24D]">
            <Sparkles className="w-4 h-4 shrink-0" />
            <span>
              {t('Heutiger Festtag · Erzählmodus', 'Today’s Christian Feast', 'Festum Hodiernum')}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden sm:block">
              <LanguageControls compact />
            </div>
            <button
              type="button"
              onClick={onClose}
              className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-lg border border-[#8F681E]/30 dark:border-[#C9A24D]/25 text-[#5C4E3E] dark:text-[#AA9B86] hover:text-[#1F1812] dark:hover:text-[#EFE5D5] cursor-pointer"
              aria-label="Schließen"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="p-5 sm:p-8 space-y-6">
          <div className="sm:hidden">
            <LanguageControls compact />
          </div>

          {activeHolidays.length > 1 && (
            <div className="flex flex-wrap gap-2">
              {activeHolidays.map((holiday) => {
                const active = holiday.id === activeHoliday.id;
                return (
                  <button
                    key={holiday.id}
                    type="button"
                    onClick={() => {
                      setSelectedId(holiday.id);
                      setSceneIdx(0);
                    }}
                    className={`min-h-[40px] px-3.5 py-1.5 rounded-lg font-gothic text-xs font-semibold tracking-wider border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-[#8C1D18] dark:bg-[#C9A24D] text-[#FBF5E9] dark:text-[#0E0C0A] border-transparent'
                        : 'border-[#8F681E]/25 dark:border-[#C9A24D]/20 text-[#3E3226] dark:text-[#C5B7A1]'
                    }`}
                  >
                    {lang === 'en'
                      ? holiday.nameEn.split(' · ')[0]
                      : lang === 'la'
                      ? `${holiday.nameLa.split(' · ')[0]} · ${holiday.nameDe.split(' · ')[0]}`
                      : holiday.nameDe.split(' · ')[0]}
                  </button>
                );
              })}
            </div>
          )}

          <div>
            <div className="text-xs text-[#8C1D18] dark:text-[#C9A24D] font-gothic font-semibold tracking-wider">
              {lang === 'en' ? activeHoliday.dateHintEn : activeHoliday.dateHintDe}
            </div>
            <h2
              id="holiday-story-title"
              className="mt-1 font-gothic text-2xl sm:text-3xl font-semibold text-[#1F1812] dark:text-[#EFE5D5]"
            >
              {lang === 'en'
                ? activeHoliday.nameEn
                : lang === 'la'
                ? `${activeHoliday.nameLa} (${activeHoliday.nameDe.split(' · ')[0]})`
                : activeHoliday.nameDe}
            </h2>
          </div>

          <SignOfTheCross compact />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-5 space-y-4">
              <figure className="rounded-xl overflow-hidden border border-[#8F681E]/35 dark:border-[#C9A24D]/30 bg-[#14100C]">
                <img
                  src={activeHoliday.imageUrl}
                  alt={activeHoliday.imageAlt}
                  referrerPolicy="no-referrer"
                  className="w-full aspect-[4/3] object-cover"
                />
                <figcaption className="p-4 text-xs text-[#AA9B86] border-t border-[#C9A24D]/20">
                  {lang === 'en' ? activeHoliday.captionEn : activeHoliday.captionDe}
                </figcaption>
              </figure>

              <div className="p-4 rounded-xl border border-[#8F681E]/25 dark:border-[#C9A24D]/20 bg-[#E8DAC0]/45 dark:bg-[#120F0C]/70 space-y-1.5">
                <div className="flex items-center gap-2 text-xs font-gothic font-semibold text-[#8C1D18] dark:text-[#C9A24D]">
                  <SacredWoodcutMotif motif="rose" className="w-4 h-4 shrink-0" />
                  <span>{t('Festtagslied', 'Festival Hymn')}</span>
                </div>
                <p className="text-sm italic text-[#1F1812] dark:text-[#EFE5D5] leading-relaxed">
                  {activeHoliday.hymnVerseDe}
                </p>
                <p className="text-xs text-[#5C4E3E] dark:text-[#AA9B86]">{activeHoliday.hymnSource}</p>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-5">
              <div className="flex items-center justify-between text-xs font-mono-num text-[#8C1D18] dark:text-[#C9A24D] font-gothic font-semibold">
                <span>
                  {t('Szene', 'Scene', 'Scena')} {safeSceneIdx + 1} / {activeHoliday.scenes.length}
                </span>
                <span>{scene.bibleRef}</span>
              </div>

              <h3 className="font-gothic text-xl sm:text-2xl font-semibold text-[#1F1812] dark:text-[#EFE5D5]">
                {lang === 'en'
                  ? scene.titleEn
                  : lang === 'la'
                  ? `${scene.titleLa} · ${scene.titleDe}`
                  : scene.titleDe}
              </h3>

              <LutherTextWithGlossary
                text={scene.storyDe}
                englishTranslation={scene.storyEn}
                latinText={scene.storyLa}
                className="text-base sm:text-lg text-[#1F1812] dark:text-[#EFE5D5] leading-relaxed"
              />

              <div className="p-4 sm:p-5 rounded-xl border border-[#8F681E]/30 dark:border-[#C9A24D]/25 bg-[#E8DAC0]/45 dark:bg-[#120F0C]/75 space-y-2">
                <div className="text-xs font-gothic font-semibold tracking-wider text-[#8C1D18] dark:text-[#C9A24D]">
                  {t('Heilige Schrift · Lutherbibel 1912', 'Holy Scripture', 'Scriptura Sacra')}
                </div>
                <LutherTextWithGlossary
                  text={`„${scene.bibleDe}“`}
                  englishTranslation={scene.bibleEn}
                  latinText={`„${scene.bibleLa}“`}
                  className="drop-cap text-base sm:text-lg italic text-[#1F1812] dark:text-[#EFE5D5] leading-relaxed"
                />
              </div>

              <GothicDivider />

              <div className="space-y-1.5">
                <div className="text-xs font-gothic font-semibold tracking-wider text-[#8C1D18] dark:text-[#C9A24D]">
                  {t('Festtagsgebet (Kollekte)', 'Holiday Collect Prayer', 'Collecta Festi')}
                </div>
                <LutherTextWithGlossary
                  text={activeHoliday.collectDe}
                  englishTranslation={activeHoliday.collectEn}
                  latinText={activeHoliday.collectLa}
                  className="text-base text-[#1F1812] dark:text-[#EFE5D5] leading-relaxed"
                />
              </div>

              <div className="pt-3 flex items-center justify-between gap-3">
                <button
                  type="button"
                  disabled={safeSceneIdx === 0}
                  onClick={() => setSceneIdx((i) => Math.max(0, i - 1))}
                  className="min-h-[44px] px-4 rounded-lg border border-[#8F681E]/35 dark:border-[#C9A24D]/30 text-xs font-gothic font-semibold inline-flex items-center gap-1.5 disabled:opacity-40 cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>{t('Vorherige Szene', 'Previous Scene')}</span>
                </button>

                {safeSceneIdx < activeHoliday.scenes.length - 1 ? (
                  <button
                    type="button"
                    onClick={() => setSceneIdx((i) => Math.min(activeHoliday.scenes.length - 1, i + 1))}
                    className="min-h-[44px] px-5 rounded-lg bg-[#8C1D18] dark:bg-[#C9A24D] text-[#FBF5E9] dark:text-[#0E0C0A] text-xs font-gothic font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <span>{t('Nächste Szene', 'Next Scene')}</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={onClose}
                    className="min-h-[44px] px-5 rounded-lg bg-[#3B6E4C] text-[#FBF5E9] text-xs font-gothic font-semibold cursor-pointer"
                  >
                    {t('Andacht beenden', 'Finish Story')}
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
