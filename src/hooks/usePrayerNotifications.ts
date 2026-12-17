import { useCallback, useEffect, useState } from 'react';

export interface PrayerScheduleItem {
  id: 'matutin' | 'sext' | 'vesper' | 'komplet';
  label: string;
  time: string; // HH:MM
  enabled: boolean;
  verse: string;
}

export interface NotificationSettings {
  masterEnabled: boolean;
  vibrate: boolean;
  schedules: PrayerScheduleItem[];
}

const STORAGE_KEY = 'gebetbuch_notifications_v1';
const LAST_FIRED_KEY = 'gebetbuch_notifications_last_fired_v1';

const DEFAULT_SETTINGS: NotificationSettings = {
  masterEnabled: false,
  vibrate: true,
  schedules: [
    {
      id: 'matutin',
      label: 'Morgensegen (Matutin)',
      time: '07:00',
      enabled: true,
      verse: 'Die Güte des HERRN ist’s, daß wir nicht gar aus sind; sie ist alle Morgen neu. (Klgl 3,22–23)',
    },
    {
      id: 'sext',
      label: 'Mittagsgebet (Sext)',
      time: '12:00',
      enabled: false,
      verse: 'Gott ist unsre Zuversicht und Stärke, eine Hilfe in den großen Nöten. (Psalm 46,2)',
    },
    {
      id: 'vesper',
      label: 'Abendsegen (Vesper)',
      time: '18:30',
      enabled: true,
      verse: 'Bleibe bei uns; denn es will Abend werden, und der Tag hat sich geneiget. (Lukas 24,29)',
    },
    {
      id: 'komplet',
      label: 'Nachtgebet & Rosenkranz',
      time: '21:30',
      enabled: true,
      verse: 'Ich liege und schlafe ganz mit Frieden; denn allein du, HERR, hilfst mir. (Psalm 4,9)',
    },
  ],
};

function readSettings(): NotificationSettings {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_SETTINGS;
    const parsed = JSON.parse(raw) as NotificationSettings;
    if (!Array.isArray(parsed.schedules)) return DEFAULT_SETTINGS;
    return parsed;
  } catch {
    return DEFAULT_SETTINGS;
  }
}

async function dispatchSystemNotification(title: string, body: string, vibrate: boolean) {
  if (typeof window === 'undefined' || !('Notification' in window)) return false;
  if (Notification.permission !== 'granted') return false;

  const options: NotificationOptions & { vibrate?: number[]; renotify?: boolean } = {
    body,
    icon: '/pwa-192x192.png',
    badge: '/pwa-192x192.png',
    tag: `gebetbuch-${title}`,
    renotify: true,
    ...(vibrate ? { vibrate: [180, 90, 180] } : {}),
  };

  try {
    if ('serviceWorker' in navigator) {
      const reg = await navigator.serviceWorker.ready;
      if (reg && typeof reg.showNotification === 'function') {
        await reg.showNotification(title, options);
        return true;
      }
    }
    new Notification(title, options);
    return true;
  } catch {
    try {
      new Notification(title, options);
      return true;
    } catch {
      return false;
    }
  }
}

export function usePrayerNotifications() {
  const [settings, setSettings] = useState<NotificationSettings>(readSettings);
  const [permission, setPermission] = useState<NotificationPermission>(
    typeof window !== 'undefined' && 'Notification' in window
      ? Notification.permission
      : 'default'
  );
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    } catch {
      // ignore storage quota errors
    }
  }, [settings]);

  const requestPermission = useCallback(async (): Promise<boolean> => {
    if (typeof window === 'undefined' || !('Notification' in window)) {
      setStatusMessage('Dieser Browser unterstützt keine Systembenachrichtigungen.');
      return false;
    }
    const result = await Notification.requestPermission();
    setPermission(result);
    if (result === 'granted') {
      setSettings((prev) => ({ ...prev, masterEnabled: true }));
      setStatusMessage('Tägliche Gebetserinnerungen wurden aktiviert.');
      return true;
    }
    setStatusMessage('Berechtigung für Benachrichtigungen wurde nicht erteilt.');
    return false;
  }, []);

  const toggleMaster = useCallback(
    async (enable: boolean) => {
      if (enable && permission !== 'granted') {
        await requestPermission();
        return;
      }
      setSettings((prev) => ({ ...prev, masterEnabled: enable }));
      setStatusMessage(
        enable
          ? 'Tägliche Gebetserinnerungen eingeschaltet.'
          : 'Gebetserinnerungen pausiert.'
      );
    },
    [permission, requestPermission]
  );

  const updateSchedule = useCallback(
    (id: PrayerScheduleItem['id'], patch: Partial<PrayerScheduleItem>) => {
      setSettings((prev) => ({
        ...prev,
        schedules: prev.schedules.map((item) =>
          item.id === id ? { ...item, ...patch } : item
        ),
      }));
    },
    []
  );

  const toggleVibrate = useCallback((vibrate: boolean) => {
    setSettings((prev) => ({ ...prev, vibrate }));
  }, []);

  const sendTestNotification = useCallback(async () => {
    if (typeof window === 'undefined' || !('Notification' in window)) {
      setStatusMessage('Benachrichtigungen sind in dieser Umgebung nicht verfügbar.');
      return;
    }
    if (Notification.permission !== 'granted') {
      const granted = await requestPermission();
      if (!granted) return;
    }
    const ok = await dispatchSystemNotification(
      'Gebetbuch · Ruf zur Andacht',
      '„Der HERR ist mein Hirte; mir wird nichts mangeln.“ (Psalm 23,1 · Lutherbibel 1912)',
      settings.vibrate
    );
    setStatusMessage(
      ok
        ? 'Testbenachrichtigung gesendet.'
        : 'Benachrichtigung konnte nicht angezeigt werden.'
    );
  }, [requestPermission, settings.vibrate]);

  // Background check loop for scheduled prayer hours
  useEffect(() => {
    if (!settings.masterEnabled || permission !== 'granted') return;

    const checkSchedule = () => {
      const now = new Date();
      const hh = String(now.getHours()).padStart(2, '0');
      const mm = String(now.getMinutes()).padStart(2, '0');
      const currentHHMM = `${hh}:${mm}`;
      const todayKey = now.toISOString().slice(0, 10);

      let firedMap: Record<string, string> = {};
      try {
        firedMap = JSON.parse(localStorage.getItem(LAST_FIRED_KEY) || '{}');
      } catch {
        firedMap = {};
      }

      for (const item of settings.schedules) {
        if (!item.enabled) continue;
        if (item.time === currentHHMM && firedMap[item.id] !== todayKey) {
          firedMap[item.id] = todayKey;
          try {
            localStorage.setItem(LAST_FIRED_KEY, JSON.stringify(firedMap));
          } catch {
            // ignore
          }
          void dispatchSystemNotification(
            `Zeit für das ${item.label}`,
            item.verse,
            settings.vibrate
          );
        }
      }
    };

    checkSchedule();
    const timer = window.setInterval(checkSchedule, 20000);
    return () => window.clearInterval(timer);
  }, [settings, permission]);

  return {
    settings,
    permission,
    statusMessage,
    setStatusMessage,
    requestPermission,
    toggleMaster,
    updateSchedule,
    toggleVibrate,
    sendTestNotification,
  };
}
