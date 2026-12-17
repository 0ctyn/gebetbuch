import React, { useMemo, useState } from 'react';
import { Bookmark, Check, Copy } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { MOOD_LABELS_EN, PRAYER_EN_BY_ID } from '../data/englishTranslations';
import { MOOD_LA, PRAYER_LA_BY_ID } from '../data/latinTranslations';
import { MOOD_CATEGORIES, MoodId, PrayerItem } from '../data/moodPrayers';
import { GothicDivider, SacredWoodcutMotif } from './GothicMotifs';
import { LanguageControls } from './LanguageControls';
import { LutherTextWithGlossary } from './LutherTextWithGlossary';
import { SignOfTheCross } from './SignOfTheCross';

interface MoodPrayersViewProps {
  favoriteIds: string[];
  onToggleFavorite: (id: string) => void;
  fontSize: 'sm' | 'md' | 'lg';
}

export const MoodPrayersView: React.FC<MoodPrayersViewProps> = ({
  favoriteIds,
  onToggleFavorite,
  fontSize,
}) => {
  const { lang, t } = useLanguage();
  const [selectedMood, setSelectedMood] = useState<MoodId | 'favorites'>('freudig');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const activeCategory = useMemo(
    () => MOOD_CATEGORIES.find((c) => c.id === selectedMood) ?? MOOD_CATEGORIES[0],
    [selectedMood]
  );

  const activeMoodEn = MOOD_LABELS_EN[activeCategory.id];
  const activeMoodLa = MOOD_LA[activeCategory.id];

  const favoritePrayers = useMemo(() => {
    const list: Array<{ prayer: PrayerItem; moodLabel: string }> = [];
    for (const cat of MOOD_CATEGORIES) {
      for (const p of cat.prayers) {
        if (favoriteIds.includes(p.id)) {
          list.push({ prayer: p, moodLabel: cat.label });
        }
      }
    }
    return list;
  }, [favoriteIds]);

  const handleCopy = async (prayer: PrayerItem) => {
    try {
      const latinVersion = PRAYER_LA_BY_ID[prayer.id];
      const payload =
        lang === 'la' && latinVersion
          ? `✠ In nomine Patris, et Filii, et Spiritus Sancti. Amen.\n\n${prayer.title}\n\n${latinVersion}\n\n[Deutsch: ${prayer.text} ${prayer.amen}]`
          : `✠ Im Namen des Vaters und des Sohnes und des Heiligen Geistes. Amen.\n\n${prayer.title}\n\n${prayer.text}\n${prayer.amen}`;
      await navigator.clipboard.writeText(payload);
      setCopiedId(prayer.id);
      window.setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // clipboard unavailable
    }
  };

  const bodySizeClass =
    fontSize === 'sm'
      ? 'text-base leading-relaxed'
      : fontSize === 'lg'
      ? 'text-xl leading-relaxed'
      : 'text-lg leading-relaxed';

  return (
    <div className="space-y-8">
      <section className="parchment-folio rounded-xl border border-[#8F681E]/30 dark:border-[#C9A24D]/25 p-6 sm:p-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div>
            <div className="text-xs font-gothic tracking-wider font-semibold text-[#8C1D18] dark:text-[#C9A24D]">
              {t(
                'Gebete nach Gemütslage & Tischgebet · Hausandacht',
                'Prayers by Mood & Table Grace · Household Devotion',
                'Orationes et Benedictio Mensae · Oratio Domestica'
              )}
            </div>
            <h1 className="mt-1.5 font-gothic text-2xl sm:text-3xl font-semibold text-[#1F1812] dark:text-[#EFE5D5]">
              {t('Wie ist dein Herz heute gestimmt?', 'How is your heart today?', 'Quomodo se habet cor tuum hodie?')}
            </h1>
            <p className="mt-1 text-base text-[#5C4E3E] dark:text-[#AA9B86] max-w-2xl">
              {lang === 'en'
                ? 'Choose your state of soul or prayer before eating for comforting, joyful, or penitential Lutheran prayers opening with the Sign of the Cross.'
                : lang === 'la'
                ? 'Orationes Latinae cum interpretatione Germanica — jedes lateinische Gebet wird direkt mit deutscher Übersetzung angezeigt.'
                : 'Wähle deine innere Verfassung oder das Tischgebet vor dem Essen — mit Texten der Reformation und dem Kreuzzeichen.'}
            </p>
          </div>
          <LanguageControls compact />
        </div>

        <div className="mt-6 flex flex-wrap gap-2" role="tablist" aria-label="Gemütslagen">
          {MOOD_CATEGORIES.map((mood) => {
            const active = selectedMood === mood.id;
            const enLabel = MOOD_LABELS_EN[mood.id]?.label ?? mood.label;
            const laLabel = MOOD_LA[mood.id]?.label ?? mood.label;
            return (
              <button
                key={mood.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedMood(mood.id)}
                className={`min-h-[44px] px-4 py-2 rounded-lg font-gothic text-xs font-semibold tracking-wider inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer border ${
                  active
                    ? 'bg-[#8C1D18] dark:bg-[#C9A24D] text-[#FBF5E9] dark:text-[#0E0C0A] border-transparent'
                    : 'border-[#8F681E]/25 dark:border-[#C9A24D]/20 bg-[#E8DAC0]/45 dark:bg-[#120F0C]/65 text-[#2D241B] dark:text-[#D7CBB8] hover:border-[#8C1D18]/50 dark:hover:border-[#C9A24D]/50'
                }`}
              >
                <SacredWoodcutMotif motif={mood.motifKey} className="w-4 h-4 shrink-0" />
                <span>
                  {lang === 'en'
                    ? enLabel
                    : lang === 'la'
                    ? `${laLabel} · ${mood.label}`
                    : mood.label}
                </span>
              </button>
            );
          })}

          <button
            type="button"
            role="tab"
            aria-selected={selectedMood === 'favorites'}
            onClick={() => setSelectedMood('favorites')}
            className={`min-h-[44px] px-4 py-2 rounded-lg font-gothic text-xs font-semibold tracking-wider inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer border ${
              selectedMood === 'favorites'
                ? 'bg-[#8C1D18] dark:bg-[#C9A24D] text-[#FBF5E9] dark:text-[#0E0C0A] border-transparent'
                : 'border-[#8F681E]/25 dark:border-[#C9A24D]/20 bg-[#E8DAC0]/45 dark:bg-[#120F0C]/65 text-[#2D241B] dark:text-[#D7CBB8] hover:border-[#8C1D18]/50 dark:hover:border-[#C9A24D]/50'
            }`}
          >
            <Bookmark className="w-4 h-4 shrink-0" />
            <span className="font-mono-num">
              {t('Gemerkt', 'Saved', 'Servata')} ({favoriteIds.length})
            </span>
          </button>
        </div>
      </section>

      {selectedMood === 'favorites' ? (
        <section className="space-y-6">
          {favoritePrayers.length === 0 ? (
            <div className="parchment-folio rounded-xl border border-[#8F681E]/30 dark:border-[#C9A24D]/25 p-8 text-center">
              <p className="text-lg text-[#5C4E3E] dark:text-[#AA9B86]">
                {lang === 'en'
                  ? 'No saved prayers yet. Tap the bookmark icon on any prayer to save it here.'
                  : 'Du hast noch keine Gebete gespeichert. Tippe auf das Lesezeichen bei einem Gebet, um es hier abzulegen.'}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {favoritePrayers.map(({ prayer, moodLabel }) => {
                const isCopied = copiedId === prayer.id;
                return (
                  <article
                    key={prayer.id}
                    className="parchment-folio rounded-xl border border-[#8F681E]/30 dark:border-[#C9A24D]/25 p-6 sm:p-8 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <span className="text-xs font-gothic tracking-wider text-[#8C1D18] dark:text-[#C9A24D] font-semibold">
                          {moodLabel} · {prayer.author}
                        </span>
                        <button
                          type="button"
                          onClick={() => onToggleFavorite(prayer.id)}
                          className="min-h-[44px] min-w-[44px] -mr-2 flex items-center justify-center text-[#8C1D18] dark:text-[#C9A24D] cursor-pointer"
                          aria-label="Aus Gespeicherten entfernen"
                        >
                          <Bookmark className="w-5 h-5 fill-current" />
                        </button>
                      </div>
                      <h2 className="mt-2 font-gothic text-xl font-semibold text-[#1F1812] dark:text-[#EFE5D5]">
                        {prayer.title}
                      </h2>

                      <div className="mt-4">
                        <SignOfTheCross compact />
                      </div>

                      <div className="mt-4">
                        <LutherTextWithGlossary
                          text={prayer.text}
                          englishTranslation={PRAYER_EN_BY_ID[prayer.id]}
                          latinText={PRAYER_LA_BY_ID[prayer.id]}
                          className={`drop-cap ${bodySizeClass} text-[#1F1812] dark:text-[#EFE5D5]`}
                        />
                      </div>
                      <p className="mt-3 font-gothic text-sm font-semibold text-[#8C1D18] dark:text-[#C9A24D]">
                        ✠ {prayer.amen}
                      </p>
                    </div>
                    <div className="mt-6 pt-4 border-t border-[#8F681E]/20 dark:border-[#C9A24D]/15 flex justify-end">
                      <button
                        type="button"
                        onClick={() => handleCopy(prayer)}
                        className="min-h-[40px] px-3.5 rounded-lg border border-[#8F681E]/30 dark:border-[#C9A24D]/25 text-xs font-gothic font-semibold text-[#5C4E3E] dark:text-[#AA9B86] hover:text-[#1F1812] dark:hover:text-[#EFE5D5] inline-flex items-center gap-2 cursor-pointer"
                      >
                        {isCopied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                        <span>{isCopied ? t('Kopiert', 'Copied') : t('Kopieren', 'Copy')}</span>
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Anchor Scripture */}
          <aside className="lg:col-span-4 space-y-5">
            <div className="parchment-folio rounded-xl border border-[#8F681E]/30 dark:border-[#C9A24D]/25 p-6">
              <div className="flex items-center gap-2 text-xs font-gothic tracking-wider text-[#8C1D18] dark:text-[#C9A24D] font-semibold">
                <SacredWoodcutMotif motif={activeCategory.motifKey} className="w-4 h-4 shrink-0" />
                <span>{t('Schriftwort zur Einkehr', 'Scripture Anchor', 'Verbum Scripturae')}</span>
              </div>
              <div className="mt-3">
                <LutherTextWithGlossary
                  text={`„${activeCategory.verseText}“`}
                  englishTranslation={activeMoodEn?.verseEn}
                  latinText={activeMoodLa?.verseLa}
                  className="text-lg italic text-[#1F1812] dark:text-[#EFE5D5] leading-relaxed"
                />
              </div>
              <p className="mt-2 text-xs text-[#5C4E3E] dark:text-[#AA9B86]">
                {activeCategory.verseRef}
              </p>
            </div>
          </aside>

          {/* Prayers for Selected Mood — Every prayer begins with the Sign of the Cross */}
          <div className="lg:col-span-8 space-y-6">
            {activeCategory.prayers.map((prayer) => {
              const isFav = favoriteIds.includes(prayer.id);
              const isCopied = copiedId === prayer.id;
              return (
                <article
                  key={prayer.id}
                  className="parchment-folio rounded-xl border border-[#8F681E]/30 dark:border-[#C9A24D]/25 p-6 sm:p-8"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#8C1D18] dark:text-[#C9A24D] font-gothic tracking-wider font-semibold">
                        <SacredWoodcutMotif motif={activeCategory.motifKey} className="w-4 h-4 shrink-0" />
                        <span>
                          {lang === 'en'
                            ? activeMoodEn?.label
                            : lang === 'la'
                            ? `${activeMoodLa?.label} · ${activeCategory.label}`
                            : activeCategory.label}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{prayer.author}</span>
                      </div>
                      <h2 className="mt-1.5 font-gothic text-xl sm:text-2xl font-semibold text-[#1F1812] dark:text-[#EFE5D5]">
                        {prayer.title}
                      </h2>
                    </div>

                    <button
                      type="button"
                      onClick={() => onToggleFavorite(prayer.id)}
                      className={`min-h-[44px] min-w-[44px] -mt-1 -mr-2 flex items-center justify-center rounded-lg transition-colors cursor-pointer ${
                        isFav
                          ? 'text-[#8C1D18] dark:text-[#C9A24D]'
                          : 'text-[#5C4E3E] dark:text-[#AA9B86] hover:text-[#1F1812] dark:hover:text-[#EFE5D5]'
                      }`}
                      aria-label={isFav ? 'Lesezeichen entfernen' : 'Gebet merken'}
                      title={isFav ? 'Aus Gemerkten entfernen' : 'Gebet merken'}
                    >
                      <Bookmark className={`w-5 h-5 ${isFav ? 'fill-current' : ''}`} />
                    </button>
                  </div>

                  <div className="mt-5">
                    <SignOfTheCross />
                  </div>

                  <GothicDivider className="my-5" />

                  <LutherTextWithGlossary
                    text={prayer.text}
                    englishTranslation={PRAYER_EN_BY_ID[prayer.id]}
                    latinText={PRAYER_LA_BY_ID[prayer.id]}
                    className={`drop-cap ${bodySizeClass} text-[#1F1812] dark:text-[#EFE5D5]`}
                  />

                  <div className="mt-5 flex items-center justify-between gap-4">
                    <span className="font-gothic text-base font-semibold text-[#8C1D18] dark:text-[#C9A24D]">
                      ✠ {prayer.amen}
                    </span>

                    <button
                      type="button"
                      onClick={() => handleCopy(prayer)}
                      className="min-h-[40px] px-3.5 rounded-lg border border-[#8F681E]/30 dark:border-[#C9A24D]/25 text-xs font-gothic font-semibold text-[#5C4E3E] dark:text-[#AA9B86] hover:text-[#1F1812] dark:hover:text-[#EFE5D5] inline-flex items-center gap-2 cursor-pointer"
                    >
                      {isCopied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{isCopied ? t('Kopiert', 'Copied') : t('Gebet kopieren', 'Copy Prayer')}</span>
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
