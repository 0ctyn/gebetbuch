import React from 'react';
import { Bell, HeartHandshake, Moon, Sun, Vibrate } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { NotificationSettings, PrayerScheduleItem } from '../hooks/usePrayerNotifications';
import { LanguageControls } from './LanguageControls';
import { PWAInstallButton } from './PWAInstallButton';

interface SettingsAndNotificationsViewProps {
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  notificationState: {
    settings: NotificationSettings;
    permission: NotificationPermission;
    statusMessage: string | null;
    toggleMaster: (enable: boolean) => Promise<void>;
    updateSchedule: (id: PrayerScheduleItem['id'], patch: Partial<PrayerScheduleItem>) => void;
    toggleVibrate: (vibrate: boolean) => void;
    sendTestNotification: () => Promise<void>;
  };
  completedTodayCount: number;
  completedRosaries: number;
  onOpenSelkDonation: () => void;
}

export const SettingsAndNotificationsView: React.FC<SettingsAndNotificationsViewProps> = ({
  theme,
  onToggleTheme,
  notificationState,
  completedTodayCount,
  completedRosaries,
  onOpenSelkDonation,
}) => {
  const { lang, t } = useLanguage();
  const {
    settings,
    permission,
    statusMessage,
    toggleMaster,
    updateSchedule,
    toggleVibrate,
    sendTestNotification,
  } = notificationState;

  const permissionLabel =
    permission === 'granted'
      ? t('Erlaubt', 'Granted')
      : permission === 'denied'
      ? t('Im Browser blockiert', 'Blocked in browser')
      : t('Noch nicht angefragt', 'Not requested yet');

  return (
    <div className="space-y-8">
      {/* Language & Unknown Word Glossary Settings */}
      <section className="parchment-folio rounded-xl border border-[#8F681E]/30 dark:border-[#C9A24D]/25 p-6 sm:p-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="text-xs font-gothic tracking-wider font-semibold text-[#8C1D18] dark:text-[#C9A24D]">
              {t('Sprache & Worterklärung', 'Language & Word Help', 'Lingua et Auxilium')}
            </div>
            <h2 className="mt-1.5 font-gothic text-xl sm:text-2xl font-semibold text-[#1F1812] dark:text-[#EFE5D5]">
              {t(
                'Mehrsprachiger Modus (Deutsch / LA + DE / DE + EN / English)',
                'Multi-Language Mode (German / LA + DE / DE + EN / English)'
              )}
            </h2>
            <p className="mt-1 text-sm text-[#5C4E3E] dark:text-[#AA9B86] max-w-2xl">
              {lang === 'en' || lang === 'bilingual'
                ? 'Choose German, Latin + German (LA + DE), Bilingual (DE + EN), or English. English translations only appear when English or DE + EN is selected.'
                : 'Auf „Deutsch“ erscheinen ausschließlich deutsche Texte mit deutscher Wortgeschichte (Etymologie) ohne englische Übersetzungen; unter „LA + DE“ steht zu jedem lateinischen Gebet direkt die deutsche Übersetzung.'}
            </p>
          </div>
          <LanguageControls compact />
        </div>
      </section>

      {/* Daily Prayer Notifications */}
      <section className="parchment-folio rounded-xl border border-[#8F681E]/30 dark:border-[#C9A24D]/25 p-6 sm:p-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#8F681E]/20 dark:border-[#C9A24D]/15">
          <div>
            <div className="text-xs font-gothic tracking-wider font-semibold text-[#8C1D18] dark:text-[#C9A24D]">
              {t('Gebetswecker & Android-Erinnerungen', 'Prayer Alarm & Android Reminders')}
            </div>
            <h1 className="mt-1.5 font-gothic text-2xl sm:text-3xl font-semibold text-[#1F1812] dark:text-[#EFE5D5]">
              {t('Tägliche Benachrichtigungen', 'Daily Notifications')}
            </h1>
            <p className="mt-1 text-sm text-[#5C4E3E] dark:text-[#AA9B86]">
              {t('Berechtigung', 'Permission')}: <span className="font-semibold">{permissionLabel}</span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => void toggleMaster(!settings.masterEnabled)}
              className={`min-h-[44px] px-4 py-2 rounded-lg font-gothic text-xs font-semibold tracking-wider inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                settings.masterEnabled
                  ? 'bg-[#8C1D18] dark:bg-[#C9A24D] text-[#FBF5E9] dark:text-[#0E0C0A]'
                  : 'border border-[#8F681E]/40 dark:border-[#C9A24D]/35 text-[#1F1812] dark:text-[#EFE5D5]'
              }`}
            >
              <Bell className="w-4 h-4 shrink-0" />
              <span>
                {settings.masterEnabled
                  ? t('Erinnerungen aktiv', 'Reminders Active')
                  : t('Erinnerungen aktivieren', 'Enable Reminders')}
              </span>
            </button>

            <button
              type="button"
              onClick={() => void sendTestNotification()}
              className="min-h-[44px] px-4 py-2 rounded-lg border border-[#8F681E]/40 dark:border-[#C9A24D]/35 text-[#1F1812] dark:text-[#EFE5D5] hover:bg-[#8F681E]/10 dark:hover:bg-[#C9A24D]/10 font-gothic text-xs font-semibold tracking-wider whitespace-nowrap shrink-0 cursor-pointer"
            >
              {t('Testbenachrichtigung senden', 'Send Test Notification')}
            </button>
          </div>
        </div>

        {statusMessage && (
          <p className="mt-4 text-sm font-medium text-[#8C1D18] dark:text-[#C9A24D]" role="status">
            {statusMessage}
          </p>
        )}

        <div className="mt-6 divide-y divide-[#8F681E]/15 dark:divide-[#C9A24D]/15">
          {settings.schedules.map((item) => (
            <div
              key={item.id}
              className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="min-w-0 flex-1">
                <div className="font-gothic text-base font-semibold text-[#1F1812] dark:text-[#EFE5D5]">
                  {item.label}
                </div>
                <p className="mt-0.5 text-sm italic text-[#5C4E3E] dark:text-[#AA9B86] truncate">
                  {item.verse}
                </p>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <label className="sr-only" htmlFor={`time-${item.id}`}>
                  Uhrzeit für {item.label}
                </label>
                <input
                  id={`time-${item.id}`}
                  type="time"
                  value={item.time}
                  onChange={(e) => updateSchedule(item.id, { time: e.target.value })}
                  className="min-h-[44px] px-3 rounded-lg border border-[#8F681E]/35 dark:border-[#C9A24D]/30 bg-[#FBF5E9] dark:bg-[#120F0C] text-[#1F1812] dark:text-[#EFE5D5] font-mono-num text-sm"
                />

                <button
                  type="button"
                  role="switch"
                  aria-checked={item.enabled}
                  onClick={() => updateSchedule(item.id, { enabled: !item.enabled })}
                  className={`min-h-[44px] px-4 rounded-lg font-gothic text-xs font-semibold tracking-wider transition-colors cursor-pointer whitespace-nowrap ${
                    item.enabled
                      ? 'bg-[#3B6E4C] text-[#FBF5E9]'
                      : 'border border-[#8F681E]/30 dark:border-[#C9A24D]/25 text-[#5C4E3E] dark:text-[#AA9B86]'
                  }`}
                >
                  {item.enabled ? t('Aktiv', 'On') : t('Aus', 'Off')}
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-4 pt-5 border-t border-[#8F681E]/20 dark:border-[#C9A24D]/15 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Vibrate className="w-5 h-5 text-[#8C1D18] dark:text-[#C9A24D] shrink-0" />
            <div>
              <div className="font-gothic text-sm font-semibold text-[#1F1812] dark:text-[#EFE5D5]">
                {t('Haptisches Perlen-Feedback (Android)', 'Haptic Bead Feedback (Android)')}
              </div>
              <p className="text-xs text-[#5C4E3E] dark:text-[#AA9B86]">
                {t(
                  'Sanfte Vibration bei jeder Rosenkranzperle und Benachrichtigung.',
                  'Gentle vibration on each rosary bead and notification.'
                )}
              </p>
            </div>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={settings.vibrate}
            onClick={() => toggleVibrate(!settings.vibrate)}
            className={`min-h-[44px] px-4 rounded-lg font-gothic text-xs font-semibold tracking-wider cursor-pointer ${
              settings.vibrate
                ? 'bg-[#8C1D18] dark:bg-[#C9A24D] text-[#FBF5E9] dark:text-[#0E0C0A]'
                : 'border border-[#8F681E]/30 dark:border-[#C9A24D]/25 text-[#5C4E3E] dark:text-[#AA9B86]'
            }`}
          >
            {settings.vibrate ? t('Ein', 'On') : t('Aus', 'Off')}
          </button>
        </div>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <section className="parchment-folio rounded-xl border border-[#8F681E]/30 dark:border-[#C9A24D]/25 p-6 sm:p-8 flex flex-col justify-between">
          <div>
            <h2 className="font-gothic text-xl font-semibold text-[#1F1812] dark:text-[#EFE5D5]">
              {t('Android-App & Offline-Nutzung', 'Android App & Offline Access')}
            </h2>
            <p className="mt-2 text-base text-[#5C4E3E] dark:text-[#AA9B86] leading-relaxed">
              {lang === 'en'
                ? 'Install Gebetbuch as a standalone Android app with our gothic Luther Rose icon and full offline access.'
                : 'Installiere das Gebetbuch als vollwertige Android-App mit unserem gotischen Lutherrosen-Symbol auf deinem Startbildschirm — inklusive Offline-Zwischenspeicherung aller Gebete, Psalmen, Katechismen und Schriften.'}
            </p>
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <PWAInstallButton variant="full" />
            <a
              href="/website.html"
              className="min-h-[44px] px-4 py-2 rounded-lg border border-[#8F681E]/40 dark:border-[#C9A24D]/40 text-[#1F1812] dark:text-[#EFE5D5] hover:bg-[#8F681E]/10 dark:hover:bg-[#C9A24D]/10 font-gothic text-xs font-semibold tracking-wider inline-flex items-center justify-center whitespace-nowrap transition-colors"
            >
              {t('Statische Projektseite', 'Static Website')}
            </a>
          </div>
        </section>

        <section className="parchment-folio rounded-xl border border-[#8F681E]/30 dark:border-[#C9A24D]/25 p-6 sm:p-8 flex flex-col justify-between">
          <div>
            <h2 className="font-gothic text-xl font-semibold text-[#1F1812] dark:text-[#EFE5D5]">
              {t('Erscheinungsbild & Gebetsstand', 'Appearance & Prayer Progress')}
            </h2>
            <p className="mt-2 text-base text-[#5C4E3E] dark:text-[#AA9B86]">
              {t(
                'Wechsle zwischen dunklem gotischem Pergament und hellem 16.-Jahrhundert-Vellum.',
                'Switch between dark gothic parchment and warm 16th-century light vellum.'
              )}
            </p>

            <div className="mt-5 grid grid-cols-2 gap-4 pt-4 border-t border-[#8F681E]/20 dark:border-[#C9A24D]/15">
              <div>
                <div className="text-xs text-[#5C4E3E] dark:text-[#AA9B86]">
                  {t('Tagzeiten heute', 'Hours Today')}
                </div>
                <div className="mt-1 font-mono-num text-2xl font-semibold text-[#1F1812] dark:text-[#EFE5D5]">
                  {completedTodayCount} / 4
                </div>
              </div>
              <div>
                <div className="text-xs text-[#5C4E3E] dark:text-[#AA9B86]">
                  {t('Rosenkränze', 'Rosaries')}
                </div>
                <div className="mt-1 font-mono-num text-2xl font-semibold text-[#1F1812] dark:text-[#EFE5D5]">
                  {completedRosaries}
                </div>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={onToggleTheme}
            className="mt-6 w-full min-h-[44px] px-4 py-2 rounded-lg border border-[#8F681E]/40 dark:border-[#C9A24D]/35 text-[#1F1812] dark:text-[#EFE5D5] hover:bg-[#8F681E]/10 dark:hover:bg-[#C9A24D]/10 font-gothic text-xs font-semibold tracking-wider inline-flex items-center justify-center gap-2 cursor-pointer"
          >
            {theme === 'dark' ? (
              <>
                <Sun className="w-4 h-4 text-[#C9A24D]" />
                <span>{t('Zu hellem Pergament wechseln', 'Switch to Light Parchment')}</span>
              </>
            ) : (
              <>
                <Moon className="w-4 h-4 text-[#8C1D18]" />
                <span>{t('Zu gotischer Nacht wechseln', 'Switch to Gothic Dark')}</span>
              </>
            )}
          </button>
        </section>
      </div>

      {/* SELK Spendenmenü */}
      <section className="parchment-folio rounded-xl border border-[#8C1D18]/35 dark:border-[#C9A24D]/30 p-6 sm:p-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div className="space-y-1.5">
            <div className="text-xs font-gothic tracking-wider font-semibold text-[#8C1D18] dark:text-[#C9A24D]">
              {t('Kirchliche Unterstützung · SELK', 'Church Support · SELK')}
            </div>
            <h2 className="font-gothic text-xl sm:text-2xl font-semibold text-[#1F1812] dark:text-[#EFE5D5]">
              {t(
                'Spenden für die Selbständige Evangelisch-Lutherische Kirche',
                'Support the Independent Evangelical Lutheran Church (SELK)'
              )}
            </h2>
            <p className="text-sm sm:text-base text-[#5C4E3E] dark:text-[#AA9B86] max-w-2xl">
              {t(
                'Öffne das SELK-Spendenmenü mit den offiziellen Bankverbindungen (Gesamtkirche, Bausteinsammlung, SELK-Stiftung und Sonderfonds) inklusive direkter Kopierfunktion für IBAN & Verwendungszweck.',
                'Open the SELK donation menu with official bank details (General Church Fund, Building Fund, SELK Foundation, and Pastors Support) and one-tap IBAN copying.'
              )}
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenSelkDonation}
            className="min-h-[46px] px-5 py-2.5 rounded-lg bg-[#8C1D18] dark:bg-[#C9A24D] text-[#FBF5E9] dark:text-[#0E0C0A] hover:opacity-90 font-gothic text-xs font-semibold tracking-wider inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <HeartHandshake className="w-4 h-4 shrink-0" />
            <span>{t('SELK Spendenmenü öffnen', 'Open SELK Donation Menu')}</span>
          </button>
        </div>
      </section>
    </div>
  );
};
