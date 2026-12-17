import React, { useEffect, useMemo, useState } from 'react';
import { BookOpen, Calendar, Check, RotateCcw } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import {
  BibleScope,
  formatSegments,
  generateBibleSchedule,
  getTotalChapters,
} from '../data/bibleReadingPlan';
import { GothicDivider } from './GothicMotifs';
import { LutherTextWithGlossary } from './LutherTextWithGlossary';
import { SignOfTheCross } from './SignOfTheCross';

interface BiblePlanConfig {
  scope: BibleScope;
  totalDays: number;
  startDate: string;
  completedDays: number[];
}

const BIBLE_PLAN_KEY = 'gebetbuch_bible_plan_v1';

function getTodayIso(): string {
  return new Date().toISOString().slice(0, 10);
}

function daysBetween(startIso: string, endIso: string): number {
  const s = new Date(`${startIso}T00:00:00`);
  const e = new Date(`${endIso}T00:00:00`);
  const diff = Math.floor((e.getTime() - s.getTime()) / (1000 * 60 * 60 * 24));
  return Math.max(0, diff);
}

function addDaysIso(startIso: string, days: number): string {
  const d = new Date(`${startIso}T00:00:00`);
  d.setDate(d.getDate() + Math.max(0, days - 1));
  return d.toISOString().slice(0, 10);
}

export const BiblePlanView: React.FC<{ fontSize: 'sm' | 'md' | 'lg' }> = ({ fontSize }) => {
  const { lang, t } = useLanguage();

  const [config, setConfig] = useState<BiblePlanConfig>(() => {
    try {
      const raw = localStorage.getItem(BIBLE_PLAN_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<BiblePlanConfig>;
        return {
          scope: parsed.scope === 'nt' || parsed.scope === 'psalms_nt' || parsed.scope === 'ot' ? parsed.scope : 'full',
          totalDays: typeof parsed.totalDays === 'number' && parsed.totalDays >= 7 ? parsed.totalDays : 365,
          startDate: typeof parsed.startDate === 'string' && parsed.startDate ? parsed.startDate : getTodayIso(),
          completedDays: Array.isArray(parsed.completedDays) ? parsed.completedDays : [],
        };
      }
    } catch {
      // ignore
    }
    return {
      scope: 'full',
      totalDays: 365,
      startDate: getTodayIso(),
      completedDays: [],
    };
  });

  const [customDaysInput, setCustomDaysInput] = useState<string>(String(config.totalDays));
  const [selectedDay, setSelectedDay] = useState<number>(() => {
    const elapsed = daysBetween(config.startDate, getTodayIso()) + 1;
    return Math.max(1, Math.min(config.totalDays, elapsed));
  });
  const [dayFilter, setDayFilter] = useState<'all' | 'todo' | 'done'>('all');

  useEffect(() => {
    try {
      localStorage.setItem(BIBLE_PLAN_KEY, JSON.stringify(config));
    } catch {
      // ignore
    }
  }, [config]);

  const totalChaptersInScope = useMemo(() => getTotalChapters(config.scope), [config.scope]);
  const schedule = useMemo(
    () => generateBibleSchedule(config.scope, config.totalDays),
    [config.scope, config.totalDays]
  );

  const safeDay = Math.min(selectedDay, schedule.length);
  const currentReading = schedule[safeDay - 1] ?? schedule[0];
  const isCurrentDone = config.completedDays.includes(currentReading.day);

  const completedChapters = useMemo(() => {
    const set = new Set(config.completedDays);
    return schedule.reduce((sum, item) => (set.has(item.day) ? sum + item.chapterCount : sum), 0);
  }, [schedule, config.completedDays]);

  const progressPct = Math.round((config.completedDays.length / schedule.length) * 100);
  const avgChaptersPerDay = (totalChaptersInScope / schedule.length).toFixed(1);
  const targetFinishDate = useMemo(
    () => addDaysIso(config.startDate, schedule.length),
    [config.startDate, schedule.length]
  );

  const handleToggleDay = (day: number) => {
    setConfig((prev) => {
      const exists = prev.completedDays.includes(day);
      const nextDays = exists
        ? prev.completedDays.filter((d) => d !== day)
        : [...prev.completedDays, day].sort((a, b) => a - b);
      return { ...prev, completedDays: nextDays };
    });
  };

  const handleChangePeriod = (days: number) => {
    const clamped = Math.max(7, Math.min(totalChaptersInScope, Math.round(days)));
    setCustomDaysInput(String(clamped));
    setConfig((prev) => ({
      ...prev,
      totalDays: clamped,
      completedDays: prev.completedDays.filter((d) => d <= clamped),
    }));
    setSelectedDay((d) => Math.min(d, clamped));
  };

  const handleChangeScope = (scope: BibleScope) => {
    const maxCh = getTotalChapters(scope);
    const defaultDays = scope === 'nt' ? 90 : scope === 'psalms_nt' ? 120 : 365;
    const adjustedDays = Math.min(maxCh, config.totalDays > maxCh ? defaultDays : config.totalDays);
    setCustomDaysInput(String(adjustedDays));
    setConfig((prev) => ({
      ...prev,
      scope,
      totalDays: adjustedDays,
      completedDays: [],
    }));
    setSelectedDay(1);
  };

  const filteredSchedule = useMemo(() => {
    const doneSet = new Set(config.completedDays);
    const list = schedule.filter((item) => {
      if (dayFilter === 'done') return doneSet.has(item.day);
      if (dayFilter === 'todo') return !doneSet.has(item.day);
      return true;
    });
    return list.slice(0, 60);
  }, [schedule, config.completedDays, dayFilter]);

  const bodySizeClass =
    fontSize === 'sm'
      ? 'text-base leading-relaxed'
      : fontSize === 'lg'
      ? 'text-xl leading-relaxed'
      : 'text-lg leading-relaxed';

  const scopeOptions: Array<{ id: BibleScope; label: string; sub: string }> = [
    {
      id: 'full',
      label: t('Ganze Bibel', 'Full Bible', 'Tota Biblia'),
      sub: '66 Bücher · 1.189 Kap.',
    },
    {
      id: 'nt',
      label: t('Neues Testament', 'New Testament', 'Novum Testamentum'),
      sub: '27 Bücher · 260 Kap.',
    },
    {
      id: 'psalms_nt',
      label: t('Psalmen & NT', 'Psalms & NT', 'Psalmi & NT'),
      sub: '28 Bücher · 410 Kap.',
    },
    {
      id: 'ot',
      label: t('Altes Testament', 'Old Testament', 'Vetus Testamentum'),
      sub: '39 Bücher · 929 Kap.',
    },
  ];

  const periodPresets = [30, 90, 180, 365].filter((d) => d <= totalChaptersInScope);

  return (
    <div className="space-y-8">
      {/* Plan Configurator & Progress Summary */}
      <section className="parchment-folio rounded-xl border border-[#8F681E]/30 dark:border-[#C9A24D]/25 p-6 sm:p-8 space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <div className="text-xs font-gothic tracking-wider font-semibold text-[#8C1D18] dark:text-[#C9A24D]">
              {t('Täglicher Bibelleseplan · Lutherbibel 1912', 'Daily Bible Reading Plan', 'Lectio Scripturae Quotidiana')}
            </div>
            <h2 className="mt-1.5 font-gothic text-2xl sm:text-3xl font-semibold text-[#1F1812] dark:text-[#EFE5D5]">
              {t('Die Bibel in deiner Wunschzeit lesen', 'Finish the Bible in Your Chosen Period')}
            </h2>
            <p className="mt-1 text-sm text-[#5C4E3E] dark:text-[#AA9B86] max-w-2xl">
              {t(
                'Wähle deinen Umfang und die gewünschte Anzahl an Tagen — alle Kapitel werden gleichmäßig auf tägliche Leseabschnitte verteilt.',
                'Choose your scope and target days—all chapters are evenly divided into daily portions.'
              )}
            </p>
          </div>

          <div className="parchment-folio rounded-xl border border-[#8F681E]/30 dark:border-[#C9A24D]/25 px-5 py-3.5 shrink-0">
            <div className="text-xs text-[#5C4E3E] dark:text-[#AA9B86]">
              {t('Gesamtfortschritt', 'Overall Progress', 'Progressus')}
            </div>
            <div className="mt-0.5 font-mono-num text-xl font-semibold text-[#1F1812] dark:text-[#EFE5D5]">
              {config.completedDays.length} / {schedule.length} {t('Tage', 'Days', 'Dies')} ({progressPct}%)
            </div>
            <div className="mt-2 h-1.5 w-44 rounded-full bg-[#8F681E]/20 dark:bg-[#C9A24D]/15 overflow-hidden">
              <div
                className="h-full bg-[#8C1D18] dark:bg-[#C9A24D] transition-all"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>
        </div>

        {/* Scope Selector */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {scopeOptions.map((opt) => {
            const active = config.scope === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => handleChangeScope(opt.id)}
                className={`text-left p-3.5 rounded-xl border transition-colors cursor-pointer ${
                  active
                    ? 'border-[#8C1D18] dark:border-[#C9A24D] bg-[#8C1D18]/10 dark:bg-[#C9A24D]/12'
                    : 'border-[#8F681E]/25 dark:border-[#C9A24D]/20 bg-[#E8DAC0]/35 dark:bg-[#120F0C]/55'
                }`}
              >
                <div className="font-gothic text-sm font-semibold text-[#1F1812] dark:text-[#EFE5D5]">
                  {opt.label}
                </div>
                <div className="text-xs text-[#5C4E3E] dark:text-[#AA9B86] mt-0.5 font-mono-num">
                  {opt.sub}
                </div>
              </button>
            );
          })}
        </div>

        {/* Desired Period Controls */}
        <div className="pt-4 border-t border-[#8F681E]/20 dark:border-[#C9A24D]/15 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-gothic text-xs font-semibold tracking-wider text-[#5C4E3E] dark:text-[#AA9B86] mr-1">
              {t('Zeitraum:', 'Duration:', 'Tempus:')}
            </span>
            {periodPresets.map((days) => (
              <button
                key={days}
                type="button"
                onClick={() => handleChangePeriod(days)}
                className={`min-h-[40px] px-3.5 rounded-lg font-gothic text-xs font-semibold tracking-wider border transition-colors cursor-pointer ${
                  config.totalDays === days
                    ? 'bg-[#8C1D18] dark:bg-[#C9A24D] text-[#FBF5E9] dark:text-[#0E0C0A] border-transparent'
                    : 'border-[#8F681E]/30 dark:border-[#C9A24D]/25 text-[#5C4E3E] dark:text-[#AA9B86]'
                }`}
              >
                {days} {t('Tage', 'Days')}
              </button>
            ))}

            <form
              onSubmit={(e) => {
                e.preventDefault();
                const num = Number(customDaysInput);
                if (!Number.isNaN(num) && num >= 7) {
                  handleChangePeriod(num);
                }
              }}
              className="inline-flex items-center gap-1.5 ml-1"
            >
              <input
                type="number"
                min={7}
                max={totalChaptersInScope}
                value={customDaysInput}
                onChange={(e) => setCustomDaysInput(e.target.value)}
                aria-label="Eigene Tage"
                className="w-20 min-h-[40px] px-2.5 rounded-lg border border-[#8F681E]/35 dark:border-[#C9A24D]/30 bg-[#FBF5E9] dark:bg-[#120F0C] text-sm font-mono-num text-[#1F1812] dark:text-[#EFE5D5]"
              />
              <button
                type="submit"
                className="min-h-[40px] px-3 rounded-lg border border-[#8F681E]/35 dark:border-[#C9A24D]/30 text-xs font-gothic font-semibold text-[#1F1812] dark:text-[#EFE5D5] cursor-pointer"
              >
                {t('Anwenden', 'Set')}
              </button>
            </form>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs text-[#5C4E3E] dark:text-[#AA9B86] font-mono-num">
            <span>
              Ø {avgChaptersPerDay} {t('Kap./Tag', 'Ch./day')}
            </span>
            <span aria-hidden="true">·</span>
            <span>
              {completedChapters} / {totalChaptersInScope} {t('Kapitel', 'Chapters')}
            </span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5 text-[#8C1D18] dark:text-[#C9A24D]" />
              {t('Ziel:', 'Target:')} {targetFinishDate}
            </span>
          </div>
        </div>
      </section>

      {/* Active Day Reading Spotlight + Schedule Browser */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Schedule Days List */}
        <aside className="lg:col-span-5 parchment-folio rounded-xl border border-[#8F681E]/30 dark:border-[#C9A24D]/25 p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-gothic text-base font-semibold text-[#1F1812] dark:text-[#EFE5D5]">
              {t('Tagesübersicht', 'Daily Schedule')}
            </h3>
            <div className="flex items-center gap-1">
              {(
                [
                  { id: 'all', label: t('Alle', 'All') },
                  { id: 'todo', label: t('Offen', 'Todo') },
                  { id: 'done', label: t('Erledigt', 'Done') },
                ] as const
              ).map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setDayFilter(f.id)}
                  className={`min-h-[32px] px-2.5 rounded-md font-gothic text-[11px] font-semibold cursor-pointer ${
                    dayFilter === f.id
                      ? 'bg-[#8C1D18] dark:bg-[#C9A24D] text-[#FBF5E9] dark:text-[#0E0C0A]'
                      : 'text-[#5C4E3E] dark:text-[#AA9B86]'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <label className="text-xs text-[#5C4E3E] dark:text-[#AA9B86]" htmlFor="jump-day-input">
              {t('Zu Tag springen:', 'Jump to day:')}
            </label>
            <input
              id="jump-day-input"
              type="number"
              min={1}
              max={schedule.length}
              value={safeDay}
              onChange={(e) => {
                const v = Number(e.target.value);
                if (!Number.isNaN(v) && v >= 1 && v <= schedule.length) setSelectedDay(v);
              }}
              className="w-20 min-h-[36px] px-2.5 rounded-lg border border-[#8F681E]/30 dark:border-[#C9A24D]/25 bg-[#FBF5E9] dark:bg-[#120F0C] text-xs font-mono-num"
            />
          </div>

          <div className="max-h-[420px] overflow-y-auto space-y-1.5 pr-1">
            {filteredSchedule.map((item) => {
              const active = item.day === safeDay;
              const done = config.completedDays.includes(item.day);
              return (
                <div
                  key={item.day}
                  className={`flex items-center justify-between gap-2 p-2.5 rounded-lg border transition-colors ${
                    active
                      ? 'border-[#8C1D18] dark:border-[#C9A24D] bg-[#8C1D18]/10 dark:bg-[#C9A24D]/12'
                      : 'border-[#8F681E]/15 dark:border-[#C9A24D]/15 hover:bg-[#8F681E]/8 dark:hover:bg-[#C9A24D]/8'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setSelectedDay(item.day)}
                    className="flex-1 text-left cursor-pointer min-w-0"
                  >
                    <div className="font-gothic text-xs font-semibold text-[#8C1D18] dark:text-[#C9A24D]">
                      {t('Tag', 'Day', 'Dies')} {item.day} · {item.chapterCount} {t('Kap.', 'Ch.')}
                    </div>
                    <div className="text-sm text-[#1F1812] dark:text-[#EFE5D5] truncate">
                      {formatSegments(item.segments, lang)}
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleToggleDay(item.day)}
                    aria-label={`Tag ${item.day} abhaken`}
                    className={`min-h-[36px] min-w-[36px] rounded-md flex items-center justify-center border cursor-pointer shrink-0 ${
                      done
                        ? 'bg-[#3B6E4C] border-[#3B6E4C] text-[#FBF5E9]'
                        : 'border-[#8F681E]/35 dark:border-[#C9A24D]/30 text-[#5C4E3E] dark:text-[#AA9B86]'
                    }`}
                  >
                    <Check className="w-4 h-4" />
                  </button>
                </div>
              );
            })}
          </div>
        </aside>

        {/* Right: Active Day Reading Detail */}
        <article className="lg:col-span-7 parchment-folio rounded-xl border border-[#8F681E]/30 dark:border-[#C9A24D]/25 p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <div className="text-xs font-gothic font-semibold tracking-wider text-[#8C1D18] dark:text-[#C9A24D]">
                {t('Tageslesung · Lutherbibel 1912', 'Daily Reading · Lutherbibel 1912', 'Lectio Diei')}
              </div>
              <h3 className="mt-1 font-gothic text-2xl sm:text-3xl font-semibold text-[#1F1812] dark:text-[#EFE5D5]">
                {t('Tag', 'Day', 'Dies')} {currentReading.day} {t('von', 'of', 'ex')} {schedule.length}
              </h3>
            </div>

            <button
              type="button"
              onClick={() => handleToggleDay(currentReading.day)}
              className={`min-h-[44px] px-4 py-2 rounded-lg font-gothic text-xs font-semibold tracking-wider inline-flex items-center gap-2 cursor-pointer transition-colors ${
                isCurrentDone
                  ? 'bg-[#3B6E4C] text-[#FBF5E9]'
                  : 'bg-[#8C1D18] dark:bg-[#C9A24D] text-[#FBF5E9] dark:text-[#0E0C0A]'
              }`}
            >
              <Check className="w-4 h-4" />
              <span>
                {isCurrentDone
                  ? t('Gelesen ✓', 'Completed ✓')
                  : t('Tag als gelesen abhaken', 'Mark Day Complete')}
              </span>
            </button>
          </div>

          <SignOfTheCross compact />

          <div className="p-4 rounded-xl border border-[#8F681E]/30 dark:border-[#C9A24D]/25 bg-[#E8DAC0]/45 dark:bg-[#120F0C]/70 space-y-2">
            <div className="flex items-center gap-2 text-xs font-gothic font-semibold text-[#8C1D18] dark:text-[#C9A24D]">
              <BookOpen className="w-4 h-4" />
              <span>{t('Heutige Bibelabschnitte', 'Today’s Chapters', 'Capitula Legenda')}</span>
            </div>
            <div className="text-xl font-gothic font-semibold text-[#1F1812] dark:text-[#EFE5D5]">
              {formatSegments(currentReading.segments, lang)}
            </div>
            <p className="text-xs text-[#5C4E3E] dark:text-[#AA9B86] font-mono-num">
              {currentReading.chapterCount} {t('Kapitel in diesem Abschnitt', 'chapters in this reading')}
            </p>
          </div>

          {currentReading.featuredPassage && (
            <>
              <GothicDivider />
              <div className="space-y-2">
                <div className="text-xs font-gothic font-semibold tracking-wider text-[#8C1D18] dark:text-[#C9A24D]">
                  {t('Leitwort aus diesem Abschnitt', 'Anchor Verse', 'Versus Scripturae')} · {currentReading.featuredPassage.ref}
                </div>
                <LutherTextWithGlossary
                  text={`„${currentReading.featuredPassage.de}“`}
                  englishTranslation={currentReading.featuredPassage.en}
                  latinText={`„${currentReading.featuredPassage.la}“`}
                  className={`drop-cap ${bodySizeClass} text-[#1F1812] dark:text-[#EFE5D5]`}
                />
              </div>
            </>
          )}

          <div className="pt-4 border-t border-[#8F681E]/20 dark:border-[#C9A24D]/15 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => setConfig((prev) => ({ ...prev, completedDays: [], startDate: getTodayIso() }))}
              className="min-h-[40px] px-3 rounded-lg border border-[#8F681E]/30 dark:border-[#C9A24D]/25 text-xs font-gothic font-semibold text-[#5C4E3E] dark:text-[#AA9B86] inline-flex items-center gap-1.5 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{t('Plan zurücksetzen', 'Reset Plan')}</span>
            </button>

            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={safeDay <= 1}
                onClick={() => setSelectedDay((d) => Math.max(1, d - 1))}
                className="min-h-[44px] px-4 rounded-lg border border-[#8F681E]/35 dark:border-[#C9A24D]/30 text-xs font-gothic font-semibold disabled:opacity-40 cursor-pointer"
              >
                {t('Vorheriger Tag', 'Prev Day')}
              </button>
              <button
                type="button"
                disabled={safeDay >= schedule.length}
                onClick={() => setSelectedDay((d) => Math.min(schedule.length, d + 1))}
                className="min-h-[44px] px-4 rounded-lg bg-[#8C1D18] dark:bg-[#C9A24D] text-[#FBF5E9] dark:text-[#0E0C0A] text-xs font-gothic font-semibold disabled:opacity-40 cursor-pointer"
              >
                {t('Nächster Tag', 'Next Day')}
              </button>
            </div>
          </div>
        </article>
      </div>
    </div>
  );
};
