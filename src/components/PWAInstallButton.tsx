import React, { useState } from 'react';
import { Download, Smartphone, WifiOff, X } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';
import { useOnlineStatus } from '../hooks/useOnlineStatus';

export const PWAInstallButton: React.FC<{ variant?: 'compact' | 'full' }> = ({
  variant = 'compact',
}) => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showGuide, setShowGuide] = useState(false);

  if (isInstalled) {
    if (variant === 'full') {
      return (
        <div className="text-sm text-[#5C4E3E] dark:text-[#AA9B86]">
          Diese Anwendung läuft bereits als installierte App auf deinem Gerät.
        </div>
      );
    }
    return null;
  }

  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={install}
        className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 rounded-lg bg-[#8C1D18] dark:bg-[#C9A24D] text-[#FBF5E9] dark:text-[#0E0C0A] font-gothic text-xs font-semibold tracking-wider hover:opacity-90 transition-opacity whitespace-nowrap shrink-0 cursor-pointer"
      >
        <Download className="w-4 h-4 shrink-0" />
        <span>App installieren</span>
      </button>
    );
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setShowGuide(true)}
        className={`inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 rounded-lg border border-[#8F681E]/40 dark:border-[#C9A24D]/40 text-[#1F1812] dark:text-[#EFE5D5] hover:bg-[#8F681E]/10 dark:hover:bg-[#C9A24D]/10 font-gothic text-xs font-semibold tracking-wider transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
          variant === 'full' ? 'w-full sm:w-auto' : ''
        }`}
      >
        <Smartphone className="w-4 h-4 shrink-0 text-[#8C1D18] dark:text-[#C9A24D]" />
        <span>{isIOS ? 'Auf iPhone installieren' : 'Als Android-App installieren'}</span>
      </button>

      {showGuide && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="pwa-guide-title"
        >
          <div className="parchment-folio w-full max-w-md rounded-xl border border-[#8F681E]/40 dark:border-[#C9A24D]/35 p-6 shadow-2xl">
            <div className="flex items-start justify-between gap-4">
              <h3
                id="pwa-guide-title"
                className="font-gothic text-lg font-semibold text-[#1F1812] dark:text-[#EFE5D5]"
              >
                {isIOS ? 'Auf iPhone / iPad installieren' : 'Auf Android installieren'}
              </h3>
              <button
                type="button"
                onClick={() => setShowGuide(false)}
                className="min-h-[44px] min-w-[44px] -mt-2 -mr-2 flex items-center justify-center rounded-lg text-[#5C4E3E] dark:text-[#AA9B86] hover:text-[#1F1812] dark:hover:text-[#EFE5D5] cursor-pointer"
                aria-label="Anleitung schließen"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {isIOS ? (
              <ol className="mt-4 space-y-2.5 text-base text-[#1F1812] dark:text-[#EFE5D5] leading-relaxed list-decimal list-inside">
                <li>Tippe unten in Safari auf das Teilen-Symbol.</li>
                <li>Wähle im Menü den Punkt „Zum Home-Bildschirm“.</li>
                <li>Bestätige oben rechts mit „Hinzufügen“.</li>
              </ol>
            ) : (
              <ol className="mt-4 space-y-2.5 text-base text-[#1F1812] dark:text-[#EFE5D5] leading-relaxed list-decimal list-inside">
                <li>Öffne diese Seite in Chrome für Android.</li>
                <li>Tippe oben rechts auf das Drei-Punkte-Menü.</li>
                <li>Wähle „App installieren“ oder „Zum Startbildschirm hinzufügen“.</li>
              </ol>
            )}

            <p className="mt-4 text-sm text-[#5C4E3E] dark:text-[#AA9B86]">
              Nach der Installation steht dir das Gebetbuch inklusive Rosenkranz und Lutherbibel-Texten auch ohne Internetverbindung vollständig zur Verfügung.
            </p>

            <button
              type="button"
              onClick={() => setShowGuide(false)}
              className="mt-5 w-full min-h-[44px] rounded-lg bg-[#8C1D18] dark:bg-[#C9A24D] text-[#FBF5E9] dark:text-[#0E0C0A] font-gothic text-xs font-semibold tracking-wider cursor-pointer"
            >
              Verstanden
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export const OfflineIndicator: React.FC = () => {
  const isOnline = useOnlineStatus();
  if (isOnline) return null;

  return (
    <div
      role="status"
      className="fixed bottom-20 md:bottom-4 left-4 z-50 flex items-center gap-2 rounded-lg border border-[#C9A24D]/50 bg-[#17130F]/95 px-3.5 py-2 text-xs font-medium text-[#EFE5D5] shadow-lg"
    >
      <WifiOff className="w-3.5 h-3.5 text-[#C9A24D] shrink-0" />
      <span>Offline-Modus — Zwischengespeicherte Gebete aktiv</span>
    </div>
  );
};
