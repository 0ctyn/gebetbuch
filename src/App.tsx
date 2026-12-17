import React, { useEffect, useState } from 'react';
import {
  Bell,
  BookMarked,
  BookOpen,
  Heart,
  HeartHandshake,
  Moon,
  Sparkles,
  Sun,
} from 'lucide-react';
import { DailyOfficeView } from './components/DailyOfficeView';
import { HolidayStoryModal } from './components/HolidayStoryModal';
import { BooksSubTab, LutheranBooksView } from './components/LutheranBooksView';
import { MoodPrayersView } from './components/MoodPrayersView';
import { OfflineIndicator, PWAInstallButton } from './components/PWAInstallButton';
import { RosaryView } from './components/RosaryView';
import { SelkDonationModal } from './components/SelkDonationModal';
import { SettingsAndNotificationsView } from './components/SettingsAndNotificationsView';
import { LanguageProvider, useLanguage } from './contexts/LanguageContext';
import { HolidayId } from './data/christianHolidays';
import { usePrayerNotifications } from './hooks/usePrayerNotifications';

type TabId = 'office' | 'moods' | 'books' | 'rosary' | 'settings';

const THEME_KEY = 'gebetbuch_theme_v1';
const FONT_SIZE_KEY = 'gebetbuch_fontsize_v1';
const FAVORITES_KEY = 'gebetbuch_favorites_v1';
const BOOK_FAVORITES_KEY = 'gebetbuch_book_favorites_v1';
const ROSARY_COUNT_KEY = 'gebetbuch_rosary_count_v1';
const COMPLETED_HOURS_KEY = 'gebetbuch_completed_hours_v1';

function getTodayDateString(): string {
  return new Date().toISOString().slice(0, 10);
}

function AppShell() {
  const { lang, t } = useLanguage();
  const [activeTab, setActiveTab] = useState<TabId>('office');
  const [booksSubTab, setBooksSubTab] = useState<BooksSubTab>('books');
  const [holidayStoryOpen, setHolidayStoryOpen] = useState<boolean>(false);
  const [holidayStoryId, setHolidayStoryId] = useState<HolidayId | undefined>(undefined);
  const [selkModalOpen, setSelkModalOpen] = useState<boolean>(false);

  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    try {
      const saved = localStorage.getItem(THEME_KEY);
      return saved === 'light' ? 'light' : 'dark';
    } catch {
      return 'dark';
    }
  });

  const [fontSize, setFontSize] = useState<'sm' | 'md' | 'lg'>(() => {
    try {
      const saved = localStorage.getItem(FONT_SIZE_KEY);
      return saved === 'sm' || saved === 'lg' ? saved : 'md';
    } catch {
      return 'md';
    }
  });

  const [favoriteIds, setFavoriteIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(FAVORITES_KEY);
      return raw ? (JSON.parse(raw) as string[]) : [];
    } catch {
      return [];
    }
  });

  const [bookFavoriteIds, setBookFavoriteIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(BOOK_FAVORITES_KEY);
      return raw ? (JSON.parse(raw) as string[]) : [];
    } catch {
      return [];
    }
  });

  const [completedRosaries, setCompletedRosaries] = useState<number>(() => {
    try {
      const raw = localStorage.getItem(ROSARY_COUNT_KEY);
      return raw ? Number(raw) || 0 : 0;
    } catch {
      return 0;
    }
  });

  const [completedToday, setCompletedToday] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(COMPLETED_HOURS_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw) as { date: string; ids: string[] };
      return parsed.date === getTodayDateString() && Array.isArray(parsed.ids)
        ? parsed.ids
        : [];
    } catch {
      return [];
    }
  });

  const notificationState = usePrayerNotifications();

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'dark' ? '#0E0C0A' : '#EFE5D1');
    }
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {
      // ignore
    }
  }, [theme]);

  useEffect(() => {
    try {
      localStorage.setItem(FONT_SIZE_KEY, fontSize);
    } catch {
      // ignore
    }
  }, [fontSize]);

  const handleToggleFavorite = (id: string) => {
    setFavoriteIds((prev) => {
      const next = prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id];
      try {
        localStorage.setItem(FAVORITES_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const handleToggleBookFavorite = (id: string) => {
    setBookFavoriteIds((prev) => {
      const next = prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id];
      try {
        localStorage.setItem(BOOK_FAVORITES_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const handleCompleteHour = (hourId: string) => {
    setCompletedToday((prev) => {
      const next = prev.includes(hourId) ? prev : [...prev, hourId];
      try {
        localStorage.setItem(
          COMPLETED_HOURS_KEY,
          JSON.stringify({ date: getTodayDateString(), ids: next })
        );
      } catch {
        // ignore
      }
      return next;
    });
  };

  const handleCompleteRosary = () => {
    setCompletedRosaries((prev) => {
      const next = prev + 1;
      try {
        localStorage.setItem(ROSARY_COUNT_KEY, String(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const toggleTheme = () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));

  const isEn = lang === 'en';

  // Primary prayer & study menu: Prayers separated by type (Stundengebet & Gemütslage) + Books & Bible — NO Rosary in the prayer menu
  const desktopNavItems: Array<{ id: TabId; label: string }> = [
    { id: 'office', label: isEn ? 'Daily Office' : 'Stundengebet' },
    { id: 'moods', label: isEn ? 'Mood Prayers' : 'Gemütslage' },
    { id: 'books', label: isEn ? 'Books & Bible' : 'Bücher & Bibel' },
  ];

  // Mobile Bottom Nav: Prayers (Tagzeiten, Gemüt) + Bücher on left; Second Method (II. Kranz) + Wecker separate
  const mobileNavItems: Array<{ id: TabId; label: string; icon: React.ReactNode }> = [
    {
      id: 'office',
      label: isEn ? 'Office' : 'Tagzeiten',
      icon: <BookOpen className="w-5 h-5" />,
    },
    {
      id: 'moods',
      label: isEn ? 'Moods' : 'Gemüt',
      icon: <Heart className="w-5 h-5" />,
    },
    {
      id: 'books',
      label: isEn ? 'Books' : 'Bücher',
      icon: <BookMarked className="w-5 h-5" />,
    },
    {
      id: 'rosary',
      label: isEn ? 'II. Rosary' : 'II. Kranz',
      icon: <Sparkles className="w-5 h-5" />,
    },
    {
      id: 'settings',
      label: isEn ? 'Alerts' : 'Wecker',
      icon: <Bell className="w-5 h-5" />,
    },
  ];

  const handleSelectTab = (tab: TabId) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenHolidayStory = (holidayId?: HolidayId) => {
    setHolidayStoryId(holidayId);
    setHolidayStoryOpen(true);
  };

  const handleNavigateBeliefs = () => {
    setBooksSubTab('beliefs');
    handleSelectTab('books');
  };

  return (
    <div className="parchment-canvas min-h-screen flex flex-col text-[#1F1812] dark:text-[#EFE5D5]">
      {/* Desktop Top Bar (3-zone contract): Brand | Prayers & Books menu | Separate 2nd Method (Rosary) + Alerts */}
      <header className="sticky top-0 z-30 h-[54px] md:h-16 border-b border-[#8F681E]/25 dark:border-[#C9A24D]/20 bg-[#EFE5D1]/92 dark:bg-[#0E0C0A]/92 backdrop-blur-md">
        <div className="max-w-6xl mx-auto h-full px-4 sm:px-6 flex items-center justify-between gap-6">
          <button
            type="button"
            onClick={() => handleSelectTab('office')}
            className="flex items-center gap-2.5 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <img
              src="/src/assets/images/gothic_luther_logo_1797515915678.jpg"
              alt="Lutherrose Emblem"
              referrerPolicy="no-referrer"
              className="w-8 h-8 rounded-full object-cover border border-[#C9A24D]/60 shrink-0"
            />
            <span className="font-gothic text-lg font-bold tracking-wider text-[#1F1812] dark:text-[#EFE5D5]">
              Gebetbuch
            </span>
          </button>

          <nav className="hidden md:flex items-center gap-7" aria-label="Hauptnavigation">
            {desktopNavItems.map((item) => {
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelectTab(item.id)}
                  className={`py-1.5 font-gothic text-xs font-semibold tracking-wider transition-colors whitespace-nowrap shrink-0 border-b-2 cursor-pointer ${
                    active
                      ? 'text-[#8C1D18] dark:text-[#C9A24D] border-[#8C1D18] dark:border-[#C9A24D]'
                      : 'text-[#5C4E3E] dark:text-[#AA9B86] border-transparent hover:text-[#1F1812] dark:hover:text-[#EFE5D5]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setSelkModalOpen(true)}
              className="md:hidden min-h-[44px] min-w-[44px] flex items-center justify-center rounded-lg text-[#8C1D18] dark:text-[#C9A24D] cursor-pointer"
              aria-label={t('SELK Spendenmenü öffnen', 'Open SELK Donation Menu')}
              title={t('SELK Spenden', 'SELK Donations')}
            >
              <HeartHandshake className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              className="md:hidden min-h-[44px] min-w-[44px] flex items-center justify-center rounded-lg text-[#1F1812] dark:text-[#EFE5D5] cursor-pointer"
              aria-label={
                theme === 'dark' ? 'Zum hellen Pergament wechseln' : 'Zur gotischen Nacht wechseln'
              }
            >
              {theme === 'dark' ? (
                <Sun className="w-5 h-5 text-[#C9A24D]" />
              ) : (
                <Moon className="w-5 h-5 text-[#8C1D18]" />
              )}
            </button>

            {/* Second Method of Praying (strictly separate from the Prayer menu) */}
            <button
              type="button"
              onClick={() => handleSelectTab('rosary')}
              className={`hidden md:inline-flex min-h-[40px] px-3.5 py-1.5 rounded-lg font-gothic text-xs font-semibold tracking-wider items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                activeTab === 'rosary'
                  ? 'bg-[#8C1D18] dark:bg-[#C9A24D] text-[#FBF5E9] dark:text-[#0E0C0A]'
                  : 'border border-[#8F681E]/35 dark:border-[#C9A24D]/35 text-[#1F1812] dark:text-[#EFE5D5] hover:bg-[#8F681E]/10 dark:hover:bg-[#C9A24D]/10'
              }`}
              title={isEn ? 'Second Method of Prayer: Rosary' : 'Zweite Gebetsweise: Evangelischer Rosenkranz'}
            >
              <Sparkles className="w-3.5 h-3.5 shrink-0" />
              <span>{isEn ? '2. Rosary' : '2. Rosenkranz'}</span>
            </button>

            <button
              type="button"
              onClick={() => handleSelectTab('settings')}
              className={`hidden md:inline-flex min-h-[40px] px-3.5 py-1.5 rounded-lg font-gothic text-xs font-semibold tracking-wider items-center gap-2 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                activeTab === 'settings'
                  ? 'bg-[#8C1D18] dark:bg-[#C9A24D] text-[#FBF5E9] dark:text-[#0E0C0A]'
                  : 'border border-[#8F681E]/35 dark:border-[#C9A24D]/35 text-[#1F1812] dark:text-[#EFE5D5] hover:bg-[#8F681E]/10 dark:hover:bg-[#C9A24D]/10'
              }`}
            >
              <Bell className="w-4 h-4 shrink-0" />
              <span>{isEn ? 'Alerts & App' : 'Wecker & App'}</span>
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 pt-6 pb-24 md:pb-12">
        {activeTab === 'office' && (
          <DailyOfficeView
            completedToday={completedToday}
            onCompleteHour={handleCompleteHour}
            fontSize={fontSize}
            onChangeFontSize={setFontSize}
            onNavigateBeliefs={handleNavigateBeliefs}
            onOpenHolidayStory={handleOpenHolidayStory}
          />
        )}

        {activeTab === 'rosary' && (
          <RosaryView
            completedRosaries={completedRosaries}
            onCompleteRosary={handleCompleteRosary}
            vibrateEnabled={notificationState.settings.vibrate}
          />
        )}

        {activeTab === 'moods' && (
          <MoodPrayersView
            favoriteIds={favoriteIds}
            onToggleFavorite={handleToggleFavorite}
            fontSize={fontSize}
          />
        )}

        {activeTab === 'books' && (
          <LutheranBooksView
            favoriteIds={bookFavoriteIds}
            onToggleFavorite={handleToggleBookFavorite}
            fontSize={fontSize}
            onChangeFontSize={setFontSize}
            activeSubTab={booksSubTab}
            onChangeSubTab={setBooksSubTab}
          />
        )}

        {activeTab === 'settings' && (
          <SettingsAndNotificationsView
            theme={theme}
            onToggleTheme={toggleTheme}
            notificationState={notificationState}
            completedTodayCount={completedToday.length}
            completedRosaries={completedRosaries}
            onOpenSelkDonation={() => setSelkModalOpen(true)}
          />
        )}
      </main>

      <footer className="hidden md:block border-t border-[#8F681E]/20 dark:border-[#C9A24D]/15 bg-[#EFE5D1]/70 dark:bg-[#0E0C0A]/75">
        <div className="max-w-6xl mx-auto px-6 py-6 flex flex-wrap items-center justify-between gap-4 text-sm text-[#5C4E3E] dark:text-[#AA9B86]">
          <div className="flex items-center gap-3">
            <span className="font-gothic font-semibold text-[#1F1812] dark:text-[#EFE5D5]">
              Soli Deo Gloria
            </span>
            <span aria-hidden="true">·</span>
            <span>
              {isEn
                ? 'Lutherbibel 1912 · Confessional Writings · Daily Bible Plan'
                : 'Lutherbibel 1912 · Bekenntnisschriften · Bibelleseplan'}
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={handleNavigateBeliefs}
              className="min-h-[40px] px-3.5 py-1.5 rounded-lg border border-[#8F681E]/35 dark:border-[#C9A24D]/35 text-[#1F1812] dark:text-[#EFE5D5] hover:bg-[#8F681E]/10 dark:hover:bg-[#C9A24D]/10 font-gothic text-xs font-semibold tracking-wider inline-flex items-center whitespace-nowrap shrink-0 cursor-pointer"
            >
              {isEn ? 'What We Believe' : 'Woran wir glauben'}
            </button>
            <button
              type="button"
              onClick={() => setSelkModalOpen(true)}
              className="min-h-[40px] px-3.5 py-1.5 rounded-lg bg-[#8C1D18]/12 dark:bg-[#C9A24D]/15 border border-[#8C1D18]/40 dark:border-[#C9A24D]/40 text-[#8C1D18] dark:text-[#C9A24D] hover:bg-[#8C1D18]/20 dark:hover:bg-[#C9A24D]/25 font-gothic text-xs font-semibold tracking-wider inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <HeartHandshake className="w-4 h-4 shrink-0" />
              <span>{isEn ? 'SELK Donations' : 'SELK Spenden'}</span>
            </button>
            <a
              href="/website.html"
              className="min-h-[40px] px-3.5 py-1.5 rounded-lg border border-[#8F681E]/35 dark:border-[#C9A24D]/35 text-[#1F1812] dark:text-[#EFE5D5] hover:bg-[#8F681E]/10 dark:hover:bg-[#C9A24D]/10 font-gothic text-xs font-semibold tracking-wider inline-flex items-center whitespace-nowrap shrink-0"
            >
              {isEn ? 'Static Site' : 'Projektseite'}
            </a>
            <button
              type="button"
              onClick={toggleTheme}
              className="min-h-[40px] px-3.5 py-1.5 rounded-lg border border-[#8F681E]/35 dark:border-[#C9A24D]/35 text-[#1F1812] dark:text-[#EFE5D5] hover:bg-[#8F681E]/10 dark:hover:bg-[#C9A24D]/10 font-gothic text-xs font-semibold tracking-wider inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
            >
              {theme === 'dark' ? (
                <>
                  <Sun className="w-4 h-4 text-[#C9A24D]" />
                  <span>{isEn ? 'Parchment' : 'Pergament'}</span>
                </>
              ) : (
                <>
                  <Moon className="w-4 h-4 text-[#8C1D18]" />
                  <span>{isEn ? 'Gothic' : 'Gotik'}</span>
                </>
              )}
            </button>
            <PWAInstallButton variant="compact" />
          </div>
        </div>
      </footer>

      <nav
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 border-t border-[#8F681E]/30 dark:border-[#C9A24D]/25 bg-[#EFE5D1]/95 dark:bg-[#0E0C0A]/95 backdrop-blur-md pb-safe"
        aria-label="Mobile Navigation"
      >
        <div className="grid grid-cols-5 h-[58px] items-center">
          {mobileNavItems.map((item) => {
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelectTab(item.id)}
                className={`min-h-[44px] flex flex-col items-center justify-center gap-0.5 px-1 transition-colors cursor-pointer ${
                  active
                    ? 'text-[#8C1D18] dark:text-[#C9A24D]'
                    : 'text-[#5C4E3E] dark:text-[#AA9B86]'
                }`}
              >
                {item.icon}
                <span className="text-[10px] font-gothic font-semibold tracking-tight truncate max-w-full">
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>

      <HolidayStoryModal
        open={holidayStoryOpen}
        initialHolidayId={holidayStoryId}
        onClose={() => setHolidayStoryOpen(false)}
      />

      <SelkDonationModal open={selkModalOpen} onClose={() => setSelkModalOpen(false)} />

      <OfflineIndicator />
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <AppShell />
    </LanguageProvider>
  );
}
