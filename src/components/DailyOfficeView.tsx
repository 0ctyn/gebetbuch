import React, { useEffect, useMemo, useState } from 'react';
import { BookHeart, Check, ChevronDown, ChevronUp, Clock, Sparkles } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { HolidayId, getActiveHolidaysForDate } from '../data/christianHolidays';
import { CORE_PRAYERS_EN, OFFICE_EN } from '../data/englishTranslations';
import { CORE_PRAYERS_LA, OFFICE_LA } from '../data/latinTranslations';
import {
  APOSTLES_CREED_DE,
  LORDS_PRAYER_LUTHER_1912,
  OFFICE_HOURS,
  OfficeHour,
  getCurrentOfficeHour,
  getLiturgicalSeason,
} from '../data/lutheranOffice';
import { GothicDivider, SacredWoodcutMotif, WoodcutMotifKey } from './GothicMotifs';
import { LanguageControls } from './LanguageControls';
import { LutherTextWithGlossary } from './LutherTextWithGlossary';
import { SignOfTheCross } from './SignOfTheCross';

export type PrayerLengthMode = 'short' | 'standard' | 'full';

const OFFICE_LENGTH_KEY = 'gebetbuch_office_length_v1';

interface DailyOfficeViewProps {
  completedToday: string[];
  onCompleteHour: (hourId: string) => void;
  fontSize: 'sm' | 'md' | 'lg';
  onChangeFontSize: (size: 'sm' | 'md' | 'lg') => void;
  onNavigateBeliefs: () => void;
  onOpenHolidayStory: (holidayId?: HolidayId) => void;
}

const HOUR_MOTIF_MAP: Record<OfficeHour['id'], WoodcutMotifKey> = {
  matutin: 'rose',
  sext: 'agnus',
  vesper: 'chalice',
  komplet: 'dove',
};

export const DailyOfficeView: React.FC<DailyOfficeViewProps> = ({
  completedToday,
  onCompleteHour,
  fontSize,
  onChangeFontSize,
  onNavigateBeliefs,
  onOpenHolidayStory,
}) => {
  const { lang, wordHelpEnabled, t } = useLanguage();
  const [selectedHourId, setSelectedHourId] = useState<OfficeHour['id']>(() =>
    getCurrentOfficeHour()
  );
  const [showCreed, setShowCreed] = useState(false);
  const [lengthMode, setLengthMode] = useState<PrayerLengthMode>(() => {
    try {
      const saved = localStorage.getItem(OFFICE_LENGTH_KEY);
      if (saved === 'short' || saved === 'standard' || saved === 'full') return saved;
    } catch {
      // ignore
    }
    return 'full';
  });

  useEffect(() => {
    try {
      localStorage.setItem(OFFICE_LENGTH_KEY, lengthMode);
    } catch {
      // ignore
    }
  }, [lengthMode]);

  const currentOffice = useMemo(
    () => OFFICE_HOURS.find((h) => h.id === selectedHourId) ?? OFFICE_HOURS[0],
    [selectedHourId]
  );

  const officeEn = OFFICE_EN[currentOffice.id] ?? OFFICE_EN.matutin;
  const officeLa = OFFICE_LA[currentOffice.id] ?? OFFICE_LA.matutin;
  const hourMotif = HOUR_MOTIF_MAP[currentOffice.id];
  const season = useMemo(() => getLiturgicalSeason(), []);
  const activeHolidays = useMemo(() => getActiveHolidaysForDate(), []);
  const todayHoliday = activeHolidays[0] ?? null;

  const formattedDate = useMemo(
    () =>
      new Intl.DateTimeFormat(lang === 'en' ? 'en-US' : 'de-DE', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      }).format(new Date()),
    [lang]
  );

  const isCompleted = completedToday.includes(currentOffice.id);

  const bodySizeClass =
    fontSize === 'sm'
      ? 'text-base leading-relaxed'
      : fontSize === 'lg'
      ? 'text-xl leading-relaxed'
      : 'text-lg leading-relaxed';

  return (
    <div className="space-y-8">
      {/* Hero Banner with Gothic Chapel + Liturgical Season */}
      <section className="relative overflow-hidden rounded-xl border border-[#8F681E]/30 dark:border-[#C9A24D]/25">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="relative lg:col-span-7 min-h-[240px] sm:min-h-[300px]">
            <img
              src="/src/assets/images/selk_st_johannis_bleckmar_altar.jpg"
              alt="Altarraum der St.-Johannis-Kirche (SELK) in Bleckmar"
              referrerPolicy="no-referrer"
              className="w-full h-full lg:h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0E0C0A]/95 via-[#0E0C0A]/55 to-[#0E0C0A]/20 flex flex-col justify-end p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#C9A24D] font-gothic tracking-wider">
                <span>{formattedDate}</span>
                <span aria-hidden="true">·</span>
                <span>{lang === 'la' ? `${season.latin} · ${season.name}` : season.name}</span>
                <span aria-hidden="true">·</span>
                <span>St.-Johannis-Kirche (SELK), Bleckmar</span>
              </div>
              <h1 className="mt-2 font-gothic text-2xl sm:text-4xl font-semibold text-[#EFE5D5] tracking-wide [text-wrap:balance]">
                {t('Tägliches Stundengebet', 'Daily Office', 'Officium Divinum · Stundengebet')}
              </h1>
              <p className="mt-2 text-base text-[#D7CBB8] max-w-xl">
                {lang === 'en'
                  ? 'Confessional Lutheran daily prayer hours following historic church order with Lutherbibel 1912 texts and flexible prayer lengths.'
                  : lang === 'la'
                  ? 'Horarium Lutheranum secundum ordinem antiquum — mit vollständiger deutscher Übersetzung nach der Lutherbibel 1912.'
                  : 'Evangelisch-lutherische Tagzeiten nach alter kirchlicher Ordnung mit Texten der Lutherbibel 1912 und wählbarer Gebetslänge.'}
              </p>
            </div>
          </div>

          <div className="lg:col-span-5 parchment-folio p-6 sm:p-8 flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-[#8F681E]/25 dark:border-[#C9A24D]/20">
            <div>
              <div className="flex items-center justify-between gap-4">
                <span className="font-gothic text-xs tracking-wider text-[#8C1D18] dark:text-[#C9A24D] font-semibold">
                  {t('Wochenspruch', 'Weekly Verse', 'Sententia Hebdomadae')} · {season.latin}
                </span>
                <SacredWoodcutMotif
                  motif="rose"
                  className="w-6 h-6 text-[#8C1D18] dark:text-[#C9A24D] shrink-0"
                />
              </div>
              <div className="mt-4">
                <LutherTextWithGlossary
                  text={`„${season.weeklyVerse}“`}
                  className="text-lg sm:text-xl italic text-[#1F1812] dark:text-[#EFE5D5] leading-relaxed"
                />
              </div>
              <p className="mt-2 text-sm text-[#5C4E3E] dark:text-[#AA9B86]">
                {season.weeklyRef}
              </p>
            </div>

            <div className="mt-6 pt-5 border-t border-[#8F681E]/20 dark:border-[#C9A24D]/15 space-y-3">
              <div className="text-sm text-[#5C4E3E] dark:text-[#AA9B86] font-mono-num">
                {t('Heute gebetet', 'Prayed today', 'Hodie orata')}: {completedToday.length} / 4
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={onNavigateBeliefs}
                  className="min-h-[42px] px-3.5 py-2 rounded-lg border border-[#8F681E]/40 dark:border-[#C9A24D]/40 text-[#1F1812] dark:text-[#EFE5D5] hover:bg-[#8F681E]/10 dark:hover:bg-[#C9A24D]/10 font-gothic text-xs font-semibold tracking-wider inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <BookHeart className="w-3.5 h-3.5 text-[#8C1D18] dark:text-[#C9A24D]" />
                  <span>{t('Woran wir glauben', 'What We Believe', 'Quid Credimus')}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Christian Holiday Storytelling Banner — strictly displayed only when today IS that Christian holiday */}
      {todayHoliday && (
        <section className="parchment-folio rounded-xl border border-[#8C1D18]/40 dark:border-[#C9A24D]/35 p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-start sm:items-center gap-4">
            <img
              src={todayHoliday.imageUrl}
              alt={todayHoliday.imageAlt}
              referrerPolicy="no-referrer"
              className="w-16 h-16 rounded-lg object-cover border border-[#C9A24D]/40 shrink-0"
            />
            <div>
              <div className="flex items-center gap-1.5 text-xs font-gothic font-semibold tracking-wider text-[#8C1D18] dark:text-[#C9A24D]">
                <Sparkles className="w-3.5 h-3.5 shrink-0" />
                <span>{t('Heutiger Christlicher Festtag', 'Today’s Christian Feast')}</span>
              </div>
              <h2 className="mt-0.5 font-gothic text-lg font-semibold text-[#1F1812] dark:text-[#EFE5D5]">
                {lang === 'en' ? todayHoliday.nameEn : todayHoliday.nameDe}
              </h2>
              <p className="text-xs sm:text-sm text-[#5C4E3E] dark:text-[#AA9B86]">
                {lang === 'en' ? todayHoliday.captionEn : todayHoliday.captionDe}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            {activeHolidays.map((holiday) => (
              <button
                key={holiday.id}
                type="button"
                onClick={() => onOpenHolidayStory(holiday.id)}
                className="min-h-[42px] px-4 py-2 rounded-lg bg-[#8C1D18] dark:bg-[#C9A24D] text-[#FBF5E9] dark:text-[#0E0C0A] font-gothic text-xs font-semibold tracking-wider cursor-pointer"
              >
                {activeHolidays.length > 1
                  ? lang === 'en'
                    ? holiday.nameEn.split(' · ')[0]
                    : holiday.nameDe.split(' · ')[0]
                  : t('Festtags-Erzählung öffnen', 'Open Holiday Story')}
              </button>
            ))}
          </div>
        </section>
      )}

      {/* Hour Selector + Prayer Length Selector + Language & Font Size Controls */}
      <div className="space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div
            className="grid grid-cols-2 sm:flex sm:flex-wrap gap-1.5 p-1.5 rounded-xl bg-[#E4D6BD]/70 dark:bg-[#17130F] border border-[#8F681E]/20 dark:border-[#C9A24D]/20"
            role="tablist"
            aria-label="Gebetszeiten"
          >
            {OFFICE_HOURS.map((hour) => {
              const active = hour.id === currentOffice.id;
              const done = completedToday.includes(hour.id);
              const enTitle = OFFICE_EN[hour.id]?.title.split(' (')[0] ?? hour.title;
              const laTitle = OFFICE_LA[hour.id]?.title.split(' · ')[0] ?? hour.latinTitle;
              return (
                <button
                  key={hour.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedHourId(hour.id)}
                  className={`min-h-[44px] px-4 py-2 rounded-lg font-gothic text-xs font-semibold tracking-wider transition-colors flex items-center justify-center gap-2 whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#8C1D18] dark:bg-[#C9A24D] text-[#FBF5E9] dark:text-[#0E0C0A]'
                      : 'text-[#3E3226] dark:text-[#C5B7A1] hover:bg-[#8F681E]/10 dark:hover:bg-[#C9A24D]/10'
                  }`}
                >
                  <span>
                    {lang === 'en'
                      ? enTitle
                      : lang === 'la'
                      ? `${laTitle} · ${hour.title}`
                      : hour.title}
                  </span>
                  {done && <Check className="w-3.5 h-3.5 shrink-0" />}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <LanguageControls compact />
            <div className="flex items-center gap-1 p-1 rounded-lg bg-[#E4D6BD]/60 dark:bg-[#17130F] border border-[#8F681E]/20 dark:border-[#C9A24D]/20">
              {(
                [
                  { id: 'sm', label: 'A-' },
                  { id: 'md', label: 'A' },
                  { id: 'lg', label: 'A+' },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => onChangeFontSize(opt.id)}
                  className={`min-h-[36px] min-w-[36px] px-2.5 rounded-md font-gothic text-xs font-semibold transition-colors cursor-pointer ${
                    fontSize === opt.id
                      ? 'bg-[#8C1D18] dark:bg-[#C9A24D] text-[#FBF5E9] dark:text-[#0E0C0A]'
                      : 'text-[#5C4E3E] dark:text-[#AA9B86] hover:text-[#1F1812] dark:hover:text-[#EFE5D5]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Prayer Duration Control */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3.5 rounded-xl bg-[#E4D6BD]/55 dark:bg-[#17130F] border border-[#8F681E]/20 dark:border-[#C9A24D]/20">
          <div className="flex items-center gap-2 text-xs font-gothic font-semibold tracking-wider text-[#8C1D18] dark:text-[#C9A24D]">
            <Clock className="w-4 h-4 shrink-0" />
            <span>
              {t('Gebetsdauer (wenn wenig Zeit ist):', 'Prayer Length (for busy schedules):')}
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            {(
              [
                { id: 'short', label: t('Kurz (~2 Min.)', 'Short (2m)', 'Brevis (~2m)') },
                { id: 'standard', label: t('Mittel (~5 Min.)', 'Standard (5m)', 'Media (~5m)') },
                { id: 'full', label: t('Vollständig (~10 Min.)', 'Full (10m)', 'Plena (~10m)') },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setLengthMode(opt.id)}
                className={`min-h-[38px] px-3 rounded-lg font-gothic text-xs font-semibold tracking-wider transition-colors cursor-pointer ${
                  lengthMode === opt.id
                    ? 'bg-[#8C1D18] dark:bg-[#C9A24D] text-[#FBF5E9] dark:text-[#0E0C0A]'
                    : 'text-[#5C4E3E] dark:text-[#AA9B86] hover:text-[#1F1812] dark:hover:text-[#EFE5D5]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {wordHelpEnabled && (
          <p className="text-xs text-[#5C4E3E] dark:text-[#AA9B86]">
            {lang === 'en' || lang === 'bilingual'
              ? 'Tip: Tap any underlined archaic German word in the prayers below for its English translation and etymology.'
              : lang === 'la'
              ? 'Hinweis: Im Latein-Modus steht unter jedem lateinischen Gebet direkt die deutsche Übersetzung — gepunktete Wörter erklären ihre Etymologie.'
              : 'Hinweis: Tippe auf gepunktet unterstrichene Wörter (z. B. Heiland, Barmherzigkeit, Demut, Buße), um ihre Bedeutung und Herkunft (Etymologie) zu sehen.'}
          </p>
        )}
      </div>

      {/* Main Liturgical Folio */}
      <article className="parchment-folio rounded-xl border border-[#8F681E]/30 dark:border-[#C9A24D]/25 p-6 sm:p-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[#8F681E]/20 dark:border-[#C9A24D]/20">
          <div>
            <div className="flex items-center gap-2 text-xs text-[#8C1D18] dark:text-[#C9A24D] font-gothic tracking-wider">
              <span>{currentOffice.latinTitle}</span>
              <span aria-hidden="true">·</span>
              <span>{currentOffice.timeRange}</span>
            </div>
            <h2 className="mt-1.5 font-gothic text-2xl sm:text-3xl font-semibold text-[#1F1812] dark:text-[#EFE5D5]">
              {lang === 'en'
                ? officeEn.title
                : lang === 'la'
                ? `${officeLa.title} (${currentOffice.title})`
                : lang === 'bilingual'
                ? `${currentOffice.title} · ${officeEn.title}`
                : currentOffice.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={() => onCompleteHour(currentOffice.id)}
            className={`min-h-[44px] px-4 py-2 rounded-lg font-gothic text-xs font-semibold tracking-wider inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              isCompleted
                ? 'border border-[#3B6E4C]/50 bg-[#3B6E4C]/15 text-[#274F35] dark:text-[#9FD3AF]'
                : 'bg-[#8C1D18] dark:bg-[#C9A24D] text-[#FBF5E9] dark:text-[#0E0C0A] hover:opacity-90'
            }`}
          >
            <Check className="w-4 h-4 shrink-0" />
            <span>
              {isCompleted
                ? t('Heute abgeschlossen', 'Completed Today', 'Hodie Completum')
                : t('Gebet abschließen', 'Complete Hour', 'Horam Comple')}
            </span>
          </button>
        </div>

        {/* 1. Sign of the Cross + Opening Versicle */}
        <section className="mt-8 space-y-4 max-w-3xl">
          <div className="flex items-center gap-2">
            <SacredWoodcutMotif motif="cross" className="w-4 h-4 text-[#8C1D18] dark:text-[#C9A24D]" />
            <h3 className="font-gothic text-xs tracking-wider text-[#8C1D18] dark:text-[#C9A24D] font-semibold">
              {t('01. Kreuzzeichen & Eröffnung', '01. Sign of the Cross & Opening', '01. Signum Crucis et Initium')}
            </h3>
          </div>

          <SignOfTheCross />

          <div className={`${bodySizeClass} text-[#1F1812] dark:text-[#EFE5D5] pt-1`}>
            <LutherTextWithGlossary
              text={`V: ${currentOffice.openingVersicle.leader} — A: ${currentOffice.openingVersicle.response}`}
              englishTranslation={`${officeEn.openingLeader} ${officeEn.openingResponse}`}
              latinText={officeLa.opening}
            />
          </div>
        </section>

        {/* 2. Psalm (Shown in Standard & Full lengths) */}
        {lengthMode !== 'short' && (
          <>
            <GothicDivider />
            <section className="space-y-4 max-w-3xl">
              <div className="flex items-center gap-2 text-xs text-[#8C1D18] dark:text-[#C9A24D] font-gothic tracking-wider font-semibold">
                <SacredWoodcutMotif motif={hourMotif} className="w-4 h-4 shrink-0" />
                <span>{t('02. Psalmodie', '02. Psalmody', '02. Psalmodia')}</span>
                <span aria-hidden="true">·</span>
                <span>{currentOffice.psalm.number}</span>
              </div>
              <h4 className="font-gothic text-xl font-semibold text-[#1F1812] dark:text-[#EFE5D5]">
                {currentOffice.psalm.title}
              </h4>
              {lang === 'la' ? (
                <LutherTextWithGlossary
                  text={currentOffice.psalm.verses.join(' ')}
                  latinText={officeLa.psalm}
                  className={`drop-cap ${bodySizeClass} text-[#1F1812] dark:text-[#EFE5D5]`}
                />
              ) : (
                <div className={`space-y-2.5 ${bodySizeClass} text-[#1F1812] dark:text-[#EFE5D5]`}>
                  {currentOffice.psalm.verses.map((verse, idx) => (
                    <LutherTextWithGlossary
                      key={idx}
                      text={verse}
                      className={idx === 0 ? 'drop-cap' : ''}
                    />
                  ))}
                  {(lang === 'en' || lang === 'bilingual') && (
                    <p className="text-sm sm:text-base italic text-[#5C4E3E] dark:text-[#AA9B86] pt-2 border-t border-[#8F681E]/15 dark:border-[#C9A24D]/15">
                      {officeEn.psalm}
                    </p>
                  )}
                </div>
              )}
              <div className="pt-2">
                <LutherTextWithGlossary
                  text="Ehre sei dem Vater und dem Sohn und dem Heiligen Geist, wie es war im Anfang, jetzt und immerdar, und von Ewigkeit zu Ewigkeit. Amen."
                  englishTranslation={CORE_PRAYERS_EN.gloria}
                  latinText={CORE_PRAYERS_LA.gloria}
                  className="text-sm italic text-[#5C4E3E] dark:text-[#AA9B86]"
                />
              </div>
            </section>
          </>
        )}

        <GothicDivider />

        {/* 3. Schriftlesung (& Canticle in Full mode) */}
        <section className={`grid grid-cols-1 ${lengthMode === 'full' ? 'md:grid-cols-2' : 'max-w-3xl'} gap-8`}>
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-xs tracking-wider text-[#8C1D18] dark:text-[#C9A24D] font-gothic font-semibold">
              <SacredWoodcutMotif motif="ihs" className="w-4 h-4 shrink-0" />
              <h3>{t('Kurzlesung · Heilige Schrift', 'Short Scripture Reading', 'Lectio Brevis')}</h3>
            </div>
            <p className="text-xs text-[#5C4E3E] dark:text-[#AA9B86]">
              {currentOffice.reading.reference}
            </p>
            <LutherTextWithGlossary
              text={currentOffice.reading.text}
              englishTranslation={officeEn.reading}
              latinText={officeLa.reading}
              className={`drop-cap ${bodySizeClass} text-[#1F1812] dark:text-[#EFE5D5]`}
            />
          </div>

          {lengthMode === 'full' && (
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-xs tracking-wider text-[#8C1D18] dark:text-[#C9A24D] font-gothic font-semibold">
                <SacredWoodcutMotif motif="chirho" className="w-4 h-4 shrink-0" />
                <h3>
                  {t('Lobgesang', 'Canticle', 'Canticum')} · {currentOffice.canticle.latin}
                </h3>
              </div>
              <h4 className="font-gothic text-lg font-semibold text-[#1F1812] dark:text-[#EFE5D5]">
                {currentOffice.canticle.title}
              </h4>
              <p className="text-xs text-[#5C4E3E] dark:text-[#AA9B86]">
                {currentOffice.canticle.reference}
              </p>
              {lang === 'la' ? (
                <LutherTextWithGlossary
                  text={currentOffice.canticle.text.join(' ')}
                  latinText={officeLa.canticle}
                  className={`${bodySizeClass} text-[#1F1812] dark:text-[#EFE5D5]`}
                />
              ) : (
                <div className={`space-y-2 ${bodySizeClass} text-[#1F1812] dark:text-[#EFE5D5]`}>
                  {currentOffice.canticle.text.map((line, i) => (
                    <LutherTextWithGlossary key={i} text={line} />
                  ))}
                  {(lang === 'en' || lang === 'bilingual') && (
                    <p className="text-sm sm:text-base italic text-[#5C4E3E] dark:text-[#AA9B86] pt-2 border-t border-[#8F681E]/15 dark:border-[#C9A24D]/15">
                      {officeEn.canticle}
                    </p>
                  )}
                </div>
              )}
            </div>
          )}
        </section>

        <GothicDivider />

        {/* 5. Glaubensbekenntnis, Vaterunser & Luthers Gebet */}
        <section className="space-y-6 max-w-3xl">
          {lengthMode === 'full' && (
            <div>
              <button
                type="button"
                onClick={() => setShowCreed((v) => !v)}
                className="min-h-[44px] inline-flex items-center gap-2 text-sm font-gothic font-semibold text-[#8C1D18] dark:text-[#C9A24D] hover:underline cursor-pointer"
              >
                <span>
                  {t('Apostolisches Glaubensbekenntnis', 'Apostles’ Creed', 'Symbolum Apostolorum')}{' '}
                  {showCreed ? t('ausblenden', 'Hide', 'celare') : t('einblenden', 'Show', 'ostendere')}
                </span>
                {showCreed ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
              </button>
              {showCreed && (
                <div className="mt-3">
                  <LutherTextWithGlossary
                    text={APOSTLES_CREED_DE}
                    englishTranslation={CORE_PRAYERS_EN.creed}
                    latinText={CORE_PRAYERS_LA.creed}
                    className={`whitespace-pre-line ${bodySizeClass} text-[#1F1812] dark:text-[#EFE5D5]`}
                  />
                </div>
              )}
            </div>
          )}

          {lengthMode !== 'short' && (
            <div className="space-y-2">
              <h3 className="font-gothic text-xs tracking-wider text-[#8C1D18] dark:text-[#C9A24D] font-semibold">
                {t('Das Gebet des Herrn (Lutherbibel 1912)', 'The Lord’s Prayer', 'Oratio Dominica (Pater Noster)')}
              </h3>
              <LutherTextWithGlossary
                text={LORDS_PRAYER_LUTHER_1912}
                englishTranslation={CORE_PRAYERS_EN.lordsPrayer}
                latinText={CORE_PRAYERS_LA.lordsPrayer}
                className={`${bodySizeClass} text-[#1F1812] dark:text-[#EFE5D5]`}
              />
            </div>
          )}

          <div className="space-y-3 pt-2">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#8C1D18] dark:text-[#C9A24D] font-gothic tracking-wider font-semibold">
              <SacredWoodcutMotif motif="rose" className="w-4 h-4 shrink-0" />
              <span>{t('Hausgebet', 'Household Prayer', 'Oratio Domestica')}</span>
              <span aria-hidden="true">·</span>
              <span>{currentOffice.lutherPrayer.source}</span>
            </div>
            <h4 className="font-gothic text-xl font-semibold text-[#1F1812] dark:text-[#EFE5D5]">
              {currentOffice.lutherPrayer.title}
            </h4>
            <SignOfTheCross compact />
            <LutherTextWithGlossary
              text={currentOffice.lutherPrayer.text}
              englishTranslation={officeEn.lutherPrayer}
              latinText={officeLa.lutherPrayer}
              className={`drop-cap ${bodySizeClass} text-[#1F1812] dark:text-[#EFE5D5]`}
            />
          </div>

          <div className="space-y-2 pt-2">
            <h3 className="font-gothic text-xs tracking-wider text-[#8C1D18] dark:text-[#C9A24D] font-semibold">
              {t('Kollekte & Segen', 'Collect & Blessing', 'Collecta et Benedictio')}
            </h3>
            {lengthMode === 'full' && (
              <LutherTextWithGlossary
                text={currentOffice.collect}
                englishTranslation={officeEn.collect}
                latinText={officeLa.collect}
                className={`${bodySizeClass} text-[#1F1812] dark:text-[#EFE5D5]`}
              />
            )}
            <div className="pt-2">
              <LutherTextWithGlossary
                text={`✠ ${currentOffice.blessing}`}
                englishTranslation={`✠ ${officeEn.blessing}`}
                latinText={`✠ ${officeLa.blessing}`}
                className={`font-medium italic ${bodySizeClass} text-[#8C1D18] dark:text-[#C9A24D]`}
              />
            </div>
          </div>
        </section>
      </article>
    </div>
  );
};
