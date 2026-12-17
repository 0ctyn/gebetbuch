import React, { useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Clock, RotateCcw } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { CORE_PRAYERS_EN, MYSTERY_SET_EN } from '../data/englishTranslations';
import { CORE_PRAYERS_LA, MYSTERY_SET_LA } from '../data/latinTranslations';
import {
  APOSTLES_CREED_DE,
  GLORIA_PATRI_DE,
  LORDS_PRAYER_LUTHER_1912,
} from '../data/lutheranOffice';
import {
  BEAD_PRAYERS,
  BeadPrayerId,
  MYSTERY_SETS,
  MysterySetId,
  ROSARY_STEPS,
  getSuggestedMysterySetId,
} from '../data/lutheranRosary';
import { GothicDivider, SacredWoodcutMotif } from './GothicMotifs';
import { LanguageControls } from './LanguageControls';
import { LutherTextWithGlossary } from './LutherTextWithGlossary';
import { SignOfTheCross } from './SignOfTheCross';

type ChapletLength = 1 | 3 | 5;

interface RosaryViewProps {
  completedRosaries: number;
  onCompleteRosary: () => void;
  vibrateEnabled: boolean;
}

export const RosaryView: React.FC<RosaryViewProps> = ({
  completedRosaries,
  onCompleteRosary,
  vibrateEnabled,
}) => {
  const { lang, t } = useLanguage();
  const suggestedId = useMemo(() => getSuggestedMysterySetId(), []);
  const [selectedSetId, setSelectedSetId] = useState<MysterySetId>(suggestedId);
  const [beadPrayerId, setBeadPrayerId] = useState<BeadPrayerId>('jesus_prayer');
  const [decadeLimit, setDecadeLimit] = useState<ChapletLength>(5);
  const [stepIndex, setStepIndex] = useState<number>(0);
  const [finishedCurrentRun, setFinishedCurrentRun] = useState<boolean>(false);

  const activeSet = useMemo(
    () => MYSTERY_SETS.find((m) => m.id === selectedSetId) ?? MYSTERY_SETS[0],
    [selectedSetId]
  );

  const activeSetEn = MYSTERY_SET_EN[activeSet.id] ?? MYSTERY_SET_EN.joyful;
  const activeSetLa = MYSTERY_SET_LA[activeSet.id] ?? MYSTERY_SET_LA.joyful;

  const activeSteps = useMemo(
    () =>
      ROSARY_STEPS.filter(
        (s) => !s.decadeNumber || s.decadeNumber <= decadeLimit
      ),
    [decadeLimit]
  );

  const activeBeadPrayer = useMemo(
    () => BEAD_PRAYERS.find((b) => b.id === beadPrayerId) ?? BEAD_PRAYERS[0],
    [beadPrayerId]
  );

  const beadPrayerEn =
    beadPrayerId === 'jesus_prayer'
      ? CORE_PRAYERS_EN.jesusPrayer
      : beadPrayerId === 'kyrie'
      ? CORE_PRAYERS_EN.kyrie
      : CORE_PRAYERS_EN.agnusDei;

  const beadPrayerLa =
    beadPrayerId === 'jesus_prayer'
      ? CORE_PRAYERS_LA.jesusPrayer
      : beadPrayerId === 'kyrie'
      ? CORE_PRAYERS_LA.kyrie
      : CORE_PRAYERS_LA.agnusDei;

  const safeStepIdx = Math.min(stepIndex, activeSteps.length - 1);
  const currentStep = activeSteps[safeStepIdx] ?? activeSteps[0];
  const mysteryIdx = currentStep.decadeNumber ? currentStep.decadeNumber - 1 : 0;
  const currentMystery = activeSet.mysteries[mysteryIdx];
  const currentMysteryEn = activeSetEn.mysteries[mysteryIdx];
  const currentMysteryLa = activeSetLa.mysteries[mysteryIdx];

  const triggerHaptic = () => {
    if (vibrateEnabled && typeof navigator !== 'undefined' && 'vibrate' in navigator) {
      try {
        navigator.vibrate(18);
      } catch {
        // ignore unsupported
      }
    }
  };

  const handleNext = () => {
    triggerHaptic();
    if (safeStepIdx < activeSteps.length - 1) {
      const next = safeStepIdx + 1;
      setStepIndex(next);
      if (next === activeSteps.length - 1 && !finishedCurrentRun) {
        setFinishedCurrentRun(true);
        onCompleteRosary();
      }
    }
  };

  const handlePrev = () => {
    triggerHaptic();
    if (safeStepIdx > 0) {
      setStepIndex(safeStepIdx - 1);
    }
  };

  const handleReset = () => {
    setStepIndex(0);
    setFinishedCurrentRun(false);
  };

  const handleChangeLength = (len: ChapletLength) => {
    setDecadeLimit(len);
    setStepIndex(0);
    setFinishedCurrentRun(false);
  };

  const decadeRingSteps = useMemo(() => {
    const beads: Array<{
      activeIdx: number;
      isLarge: boolean;
      decade: number;
      x: number;
      y: number;
    }> = [];
    const loopSteps: Array<{ activeIdx: number; isLarge: boolean; decade: number }> = [];
    activeSteps.forEach((step, activeIdx) => {
      if (step.kind === 'decade_announce') {
        loopSteps.push({ activeIdx, isLarge: true, decade: step.decadeNumber! });
      } else if (step.kind === 'decade_bead') {
        loopSteps.push({ activeIdx, isLarge: false, decade: step.decadeNumber! });
      }
    });

    const cx = 140;
    const cy = 122;
    const rx = 96;
    const ry = 88;
    loopSteps.forEach((item, i) => {
      const angle = Math.PI / 2 + (i / loopSteps.length) * Math.PI * 2;
      beads.push({
        ...item,
        x: cx + rx * Math.cos(angle),
        y: cy + ry * Math.sin(angle),
      });
    });
    return beads;
  }, [activeSteps]);

  const progressPct = Math.round(((safeStepIdx + 1) / activeSteps.length) * 100);

  return (
    <div className="space-y-6">
      {/* Header & Controls */}
      <section className="parchment-folio rounded-xl border border-[#8F681E]/30 dark:border-[#C9A24D]/25 p-6 sm:p-8">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#8C1D18] dark:text-[#C9A24D] font-gothic tracking-wider font-semibold">
              <span>{t('Zweite Gebetsweise · Rosenkranz', 'Second Method of Prayer · Rosary', 'Altera Ratio Orandi · Rosarium')}</span>
              <span aria-hidden="true">·</span>
              <span>{t('Eigenständige Perlenandacht', 'Separate Bead Devotion', 'Oratio Christocentrica')}</span>
            </div>
            <h1 className="mt-1.5 font-gothic text-2xl sm:text-3xl font-semibold text-[#1F1812] dark:text-[#EFE5D5]">
              {lang === 'en'
                ? activeSetEn.title
                : lang === 'la'
                ? `${activeSetLa.title} · ${activeSet.title}`
                : activeSet.title}
            </h1>
            <p className="mt-1 text-sm text-[#5C4E3E] dark:text-[#AA9B86]">
              {lang === 'en'
                ? `Recommended on ${activeSetEn.days}`
                : lang === 'la'
                ? `${activeSetLa.days} (${activeSet.recommendedDays})`
                : `Empfohlen am ${activeSet.recommendedDays}`}{' '}
              · {t('Abgeschlossene Kränze', 'Completed Rosaries', 'Rosaria Completa')}:{' '}
              <span className="font-mono-num font-semibold text-[#1F1812] dark:text-[#EFE5D5]">
                {completedRosaries}
              </span>
            </p>
          </div>

          <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-1.5 p-1.5 rounded-xl bg-[#E4D6BD]/70 dark:bg-[#120F0C] border border-[#8F681E]/20 dark:border-[#C9A24D]/20">
            {MYSTERY_SETS.map((set) => {
              const active = set.id === selectedSetId;
              const isToday = set.id === suggestedId;
              const enShort =
                MYSTERY_SET_EN[set.id]?.title.replace('The ', '').replace(' Mysteries', '') ??
                set.title;
              const laShort = MYSTERY_SET_LA[set.id]?.title.split(' (')[0] ?? set.latinTitle;
              return (
                <button
                  key={set.id}
                  type="button"
                  onClick={() => {
                    setSelectedSetId(set.id);
                    handleReset();
                  }}
                  className={`min-h-[44px] px-3 py-2 rounded-lg font-gothic text-xs font-semibold tracking-wider transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#8C1D18] dark:bg-[#C9A24D] text-[#FBF5E9] dark:text-[#0E0C0A]'
                      : 'text-[#3E3226] dark:text-[#C5B7A1] hover:bg-[#8F681E]/10 dark:hover:bg-[#C9A24D]/10'
                  }`}
                >
                  {lang === 'en'
                    ? enShort
                    : lang === 'la'
                    ? `${laShort} · ${set.title.replace(' Geheimnisse', '')}`
                    : set.title.replace(' Geheimnisse', '')}
                  {isToday ? t(' · Heute', ' · Today', ' · Hodie') : ''}
                </button>
              );
            })}
          </div>
        </div>

        {/* Bead Prayer Selector + Prayer Length Selector + Language Bar */}
        <div className="mt-5 pt-5 border-t border-[#8F681E]/20 dark:border-[#C9A24D]/15 space-y-4">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-gothic text-xs tracking-wider text-[#5C4E3E] dark:text-[#AA9B86] mr-1">
                {t('Perlengebet:', 'Bead Prayer:')}
              </span>
              {BEAD_PRAYERS.map((bp) => {
                const active = bp.id === beadPrayerId;
                return (
                  <button
                    key={bp.id}
                    type="button"
                    onClick={() => setBeadPrayerId(bp.id)}
                    className={`min-h-[40px] px-3.5 py-1.5 rounded-lg text-xs font-gothic font-semibold tracking-wider border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'border-[#8C1D18] dark:border-[#C9A24D] bg-[#8C1D18]/12 dark:bg-[#C9A24D]/15 text-[#8C1D18] dark:text-[#C9A24D]'
                        : 'border-[#8F681E]/25 dark:border-[#C9A24D]/20 text-[#5C4E3E] dark:text-[#AA9B86] hover:text-[#1F1812] dark:hover:text-[#EFE5D5]'
                    }`}
                  >
                    {bp.title}
                  </button>
                );
              })}
            </div>

            <LanguageControls compact />
          </div>

          <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[#8F681E]/15 dark:border-[#C9A24D]/10">
            <span className="inline-flex items-center gap-1.5 font-gothic text-xs tracking-wider text-[#8C1D18] dark:text-[#C9A24D] font-semibold mr-1">
              <Clock className="w-3.5 h-3.5" />
              <span>{t('Länge:', 'Duration:')}</span>
            </span>
            {(
              [
                { val: 1 as const, label: t('Kurz · 1 Gesätz (~3 Min.)', 'Short · 1 Decade (3m)') },
                { val: 3 as const, label: t('Mittel · 3 Gesätze (~8 Min.)', 'Medium · 3 Decades (8m)') },
                { val: 5 as const, label: t('Vollständig · 5 Gesätze (~15 Min.)', 'Full · 5 Decades (15m)') },
              ]
            ).map((opt) => (
              <button
                key={opt.val}
                type="button"
                onClick={() => handleChangeLength(opt.val)}
                className={`min-h-[38px] px-3 rounded-lg font-gothic text-xs font-semibold tracking-wider border transition-colors cursor-pointer ${
                  decadeLimit === opt.val
                    ? 'bg-[#8C1D18] dark:bg-[#C9A24D] text-[#FBF5E9] dark:text-[#0E0C0A] border-transparent'
                    : 'border-[#8F681E]/25 dark:border-[#C9A24D]/20 text-[#5C4E3E] dark:text-[#AA9B86]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Main Interactive Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left: Visual Gothic Chaplet & Mystery List */}
        <div className="lg:col-span-5 space-y-5">
          <div className="parchment-folio rounded-xl border border-[#8F681E]/30 dark:border-[#C9A24D]/25 p-5 sm:p-6">
            <div className="flex items-center justify-between text-xs text-[#5C4E3E] dark:text-[#AA9B86] font-mono-num">
              <span>
                {t('Schritt', 'Step', 'Gradus')} {safeStepIdx + 1} / {activeSteps.length}
              </span>
              <span>{progressPct}%</span>
            </div>
            <div className="mt-2 h-1.5 w-full rounded-full bg-[#8F681E]/20 dark:bg-[#C9A24D]/15 overflow-hidden">
              <div
                className="h-full bg-[#8C1D18] dark:bg-[#C9A24D] transition-all duration-200"
                style={{ width: `${progressPct}%` }}
              />
            </div>

            <div className="mt-4 flex justify-center">
              <svg
                viewBox="0 0 280 310"
                className="w-full max-w-[270px] h-auto select-none"
                aria-label="Interaktiver Rosenkranz"
              >
                <ellipse
                  cx="140"
                  cy="122"
                  rx="96"
                  ry="88"
                  fill="none"
                  stroke="currentColor"
                  strokeOpacity="0.22"
                  strokeWidth="1.5"
                />
                <line
                  x1="140"
                  y1="210"
                  x2="140"
                  y2="274"
                  stroke="currentColor"
                  strokeOpacity="0.3"
                  strokeWidth="1.8"
                />

                {decadeRingSteps.map((b) => {
                  const isCurrent =
                    safeStepIdx === b.activeIdx ||
                    (currentStep.kind === 'decade_gloria' &&
                      currentStep.decadeNumber === b.decade &&
                      b.isLarge);
                  const isPassed = safeStepIdx > b.activeIdx;
                  return (
                    <circle
                      key={b.activeIdx}
                      cx={b.x}
                      cy={b.y}
                      r={b.isLarge ? 6.5 : 4.5}
                      onClick={() => {
                        triggerHaptic();
                        setStepIndex(b.activeIdx);
                      }}
                      className="cursor-pointer transition-transform duration-150"
                      fill={
                        isCurrent
                          ? '#C9A24D'
                          : isPassed
                          ? '#9E2A2B'
                          : b.isLarge
                          ? '#5C4E3E'
                          : '#2E261E'
                      }
                      stroke={isCurrent ? '#EFE5D5' : '#8F681E'}
                      strokeWidth={isCurrent ? 2 : 1}
                    />
                  );
                })}

                {[
                  { idx: 4, y: 224, r: 4.3 },
                  { idx: 3, y: 237, r: 4.3 },
                  { idx: 2, y: 250, r: 4.3 },
                  { idx: 1, y: 265, r: 6.2 },
                ].map((tb) => {
                  const isCurrent = safeStepIdx === tb.idx;
                  const isPassed = safeStepIdx > tb.idx;
                  return (
                    <circle
                      key={tb.idx}
                      cx={140}
                      cy={tb.y}
                      r={tb.r}
                      onClick={() => {
                        triggerHaptic();
                        setStepIndex(tb.idx);
                      }}
                      className="cursor-pointer"
                      fill={isCurrent ? '#C9A24D' : isPassed ? '#9E2A2B' : '#3A3026'}
                      stroke={isCurrent ? '#EFE5D5' : '#8F681E'}
                      strokeWidth={isCurrent ? 2 : 1}
                    />
                  );
                })}

                <g
                  onClick={() => {
                    triggerHaptic();
                    setStepIndex(0);
                  }}
                  className="cursor-pointer"
                >
                  <rect
                    x="136.5"
                    y="274"
                    width="7"
                    height="28"
                    rx="1.5"
                    fill={safeStepIdx === 0 ? '#C9A24D' : '#8C1D18'}
                    stroke="#EFE5D5"
                    strokeOpacity="0.45"
                  />
                  <rect
                    x="128"
                    y="281"
                    width="24"
                    height="7"
                    rx="1.5"
                    fill={safeStepIdx === 0 ? '#C9A24D' : '#8C1D18'}
                    stroke="#EFE5D5"
                    strokeOpacity="0.45"
                  />
                </g>
              </svg>
            </div>
          </div>

          <div className="parchment-folio rounded-xl border border-[#8F681E]/30 dark:border-[#C9A24D]/25 p-5 space-y-2.5">
            <div className="text-xs font-gothic font-semibold tracking-wider text-[#8C1D18] dark:text-[#C9A24D]">
              {t('Die Geheimnisse dieses Kranzes', 'Mysteries in This Chaplet')}
            </div>
            <ul className="space-y-1.5 text-sm">
              {activeSet.mysteries.slice(0, decadeLimit).map((m, idx) => {
                const isActive = currentStep.decadeNumber === m.number;
                const title =
                  lang === 'en'
                    ? activeSetEn.mysteries[idx]?.title
                    : lang === 'la'
                    ? `${activeSetLa.mysteries[idx]?.title} (${m.title})`
                    : m.title;
                return (
                  <li
                    key={m.number}
                    className={`px-3 py-2 rounded-lg border transition-colors ${
                      isActive
                        ? 'border-[#8C1D18] dark:border-[#C9A24D] bg-[#8C1D18]/10 dark:bg-[#C9A24D]/12 font-semibold text-[#1F1812] dark:text-[#EFE5D5]'
                        : 'border-transparent text-[#5C4E3E] dark:text-[#AA9B86]'
                    }`}
                  >
                    {m.number}. {title}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        {/* Right: Active Step Prayer & Scripture */}
        <div className="lg:col-span-7 parchment-folio rounded-xl border border-[#8F681E]/30 dark:border-[#C9A24D]/25 p-6 sm:p-8 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-3">
              <span className="font-gothic text-xs tracking-wider font-semibold text-[#8C1D18] dark:text-[#C9A24D]">
                {currentStep.label}
              </span>
              <SacredWoodcutMotif
                motif="agnus"
                className="w-5 h-5 text-[#8C1D18] dark:text-[#C9A24D] shrink-0"
              />
            </div>

            <p className="mt-2 text-sm italic text-[#5C4E3E] dark:text-[#AA9B86]">
              {currentStep.rubric}
            </p>

            {/* Sign of the Cross explicitly shown as text at beginning of the Rosary */}
            {currentStep.kind === 'cross' && (
              <div className="mt-4">
                <SignOfTheCross />
              </div>
            )}

            {currentStep.decadeNumber && (
              <div className="mt-5 p-4 rounded-lg border border-[#8F681E]/25 dark:border-[#C9A24D]/20 bg-[#E8DAC0]/45 dark:bg-[#120F0C]/70">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#8C1D18] dark:text-[#C9A24D] font-gothic font-semibold">
                  <span>
                    {currentMystery.number}. {t('Geheimnis', 'Mystery', 'Mysterium')}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>
                    {lang === 'en'
                      ? currentMysteryEn.fruit
                      : lang === 'la'
                      ? `${currentMysteryLa.fruit} (${currentMystery.fruit})`
                      : currentMystery.fruit}
                  </span>
                </div>
                <h2 className="mt-1 font-gothic text-lg sm:text-xl font-semibold text-[#1F1812] dark:text-[#EFE5D5]">
                  {lang === 'en'
                    ? currentMysteryEn.title
                    : lang === 'la'
                    ? `${currentMysteryLa.title} · ${currentMystery.title}`
                    : currentMystery.title}
                </h2>
                <div className="mt-2">
                  <LutherTextWithGlossary
                    text={`„${currentMystery.scriptureText}“`}
                    englishTranslation={currentMysteryEn.scripture}
                    latinText={currentMysteryLa.scripture}
                    className="text-base italic text-[#1F1812] dark:text-[#EFE5D5] leading-relaxed"
                  />
                </div>
                <p className="mt-1 text-xs text-[#5C4E3E] dark:text-[#AA9B86]">
                  {currentMystery.scriptureRef}
                </p>
                <p className="mt-2.5 text-sm text-[#3E3226] dark:text-[#C9BCA6]">
                  {currentMystery.meditation}
                </p>
              </div>
            )}

            <GothicDivider className="my-5" />

            <div className="space-y-3">
              {currentStep.kind === 'cross' && (
                <>
                  <h3 className="font-gothic text-lg font-semibold text-[#1F1812] dark:text-[#EFE5D5]">
                    {t('Apostolisches Glaubensbekenntnis', 'The Apostles’ Creed', 'Symbolum Apostolorum')}
                  </h3>
                  <LutherTextWithGlossary
                    text={APOSTLES_CREED_DE}
                    englishTranslation={CORE_PRAYERS_EN.creed}
                    latinText={CORE_PRAYERS_LA.creed}
                    className="text-lg whitespace-pre-line leading-relaxed text-[#1F1812] dark:text-[#EFE5D5]"
                  />
                </>
              )}

              {(currentStep.kind === 'creed_bead' || currentStep.kind === 'decade_announce') && (
                <>
                  <h3 className="font-gothic text-lg font-semibold text-[#1F1812] dark:text-[#EFE5D5]">
                    {t('Vaterunser (Lutherbibel 1912)', 'The Lord’s Prayer', 'Oratio Dominica (Pater Noster)')}
                  </h3>
                  <LutherTextWithGlossary
                    text={LORDS_PRAYER_LUTHER_1912}
                    englishTranslation={CORE_PRAYERS_EN.lordsPrayer}
                    latinText={CORE_PRAYERS_LA.lordsPrayer}
                    className="drop-cap text-xl leading-relaxed text-[#1F1812] dark:text-[#EFE5D5]"
                  />
                </>
              )}

              {(currentStep.kind === 'intro_bead' || currentStep.kind === 'decade_bead') && (
                <>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-gothic text-lg font-semibold text-[#1F1812] dark:text-[#EFE5D5]">
                      {activeBeadPrayer.title}
                    </h3>
                    {currentStep.beadInDecade && (
                      <span className="font-mono-num text-sm font-semibold text-[#8C1D18] dark:text-[#C9A24D]">
                        {currentStep.beadInDecade} / 10
                      </span>
                    )}
                  </div>
                  <LutherTextWithGlossary
                    text={activeBeadPrayer.text}
                    englishTranslation={beadPrayerEn}
                    latinText={beadPrayerLa}
                    className="drop-cap text-xl sm:text-2xl leading-relaxed text-[#1F1812] dark:text-[#EFE5D5]"
                  />
                  <p className="text-xs text-[#5C4E3E] dark:text-[#AA9B86]">
                    {activeBeadPrayer.reference}
                  </p>
                </>
              )}

              {(currentStep.kind === 'gloria' || currentStep.kind === 'decade_gloria') && (
                <>
                  <h3 className="font-gothic text-lg font-semibold text-[#1F1812] dark:text-[#EFE5D5]">
                    Gloria Patri
                  </h3>
                  <LutherTextWithGlossary
                    text={GLORIA_PATRI_DE}
                    englishTranslation={CORE_PRAYERS_EN.gloria}
                    latinText={CORE_PRAYERS_LA.gloria}
                    className="drop-cap text-xl leading-relaxed text-[#1F1812] dark:text-[#EFE5D5]"
                  />
                </>
              )}

              {currentStep.kind === 'closing' && (
                <>
                  <h3 className="font-gothic text-lg font-semibold text-[#1F1812] dark:text-[#EFE5D5]">
                    {t(
                      'Te Deum Laudamus · Herr Gott, dich loben wir (Luther 1529)',
                      'Te Deum Laudamus · We Praise Thee, O God',
                      'Te Deum Laudamus · Hymnus Ambrosianus'
                    )}
                  </h3>
                  <LutherTextWithGlossary
                    text="Herr Gott, dich loben wir; Herr, wir danken dir. Dich, Vater in Ewigkeit, ehret die Welt weit und breit. All Engel und Himmelsheer und was dienet deiner Ehr, auch Cherubim und Seraphim singen immer mit hoher Stimm: Heilig ist unser Gott, der Herre Zebaoth! Du König der Ehren, Jesu Christ, Gott Vaters ewger Sohn du bist. Hilf deinem Volk, Herr Jesu Christ, und segne, das dein Erbteil ist. Auf dich hoffen wir, lieber Herr; in Schanden laß uns nimmermehr! ✠ Amen."
                    englishTranslation={CORE_PRAYERS_EN.teDeum}
                    latinText={CORE_PRAYERS_LA.teDeum}
                    className="drop-cap text-lg leading-relaxed text-[#1F1812] dark:text-[#EFE5D5]"
                  />
                </>
              )}
            </div>
          </div>

          <div className="mt-8 pt-5 border-t border-[#8F681E]/20 dark:border-[#C9A24D]/15 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrev}
                disabled={safeStepIdx === 0}
                className="min-h-[48px] min-w-[48px] px-3.5 rounded-lg border border-[#8F681E]/35 dark:border-[#C9A24D]/30 text-[#1F1812] dark:text-[#EFE5D5] disabled:opacity-40 flex items-center justify-center gap-1 font-gothic text-xs font-semibold cursor-pointer disabled:cursor-not-allowed"
                aria-label="Vorherige Perle"
              >
                <ChevronLeft className="w-4 h-4" />
                <span className="hidden sm:inline">{t('Zurück', 'Back', 'Retro')}</span>
              </button>
              <button
                type="button"
                onClick={handleReset}
                className="min-h-[48px] min-w-[48px] px-3 rounded-lg border border-[#8F681E]/35 dark:border-[#C9A24D]/30 text-[#5C4E3E] dark:text-[#AA9B86] hover:text-[#1F1812] dark:hover:text-[#EFE5D5] flex items-center justify-center cursor-pointer"
                aria-label="Rosenkranz neu beginnen"
                title={t('Neu beginnen', 'Restart', 'Iterum')}
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>

            {safeStepIdx < activeSteps.length - 1 ? (
              <button
                type="button"
                onClick={handleNext}
                className="flex-1 sm:flex-none min-h-[48px] px-6 py-2.5 rounded-lg bg-[#8C1D18] dark:bg-[#C9A24D] text-[#FBF5E9] dark:text-[#0E0C0A] font-gothic text-sm font-semibold tracking-wider inline-flex items-center justify-center gap-2 hover:opacity-90 active:scale-[0.98] transition-all cursor-pointer"
              >
                <span>{t('Nächste Perle', 'Next Bead', 'Proxima Gemma')}</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={handleReset}
                className="flex-1 sm:flex-none min-h-[48px] px-6 py-2.5 rounded-lg bg-[#3B6E4C] text-[#FBF5E9] font-gothic text-sm font-semibold tracking-wider inline-flex items-center justify-center gap-2 hover:opacity-90 cursor-pointer"
              >
                <span>{t('Neuen Kranz beginnen', 'Begin Again', 'Iterum Orare')}</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
