import React, { useState } from 'react';
import { Check, Copy, ExternalLink, HeartHandshake, X } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { GothicDivider, SacredWoodcutMotif } from './GothicMotifs';

interface SelkPurpose {
  id: string;
  labelDe: string;
  labelEn: string;
  verwendungszweck: string;
  bankName: string;
  iban: string;
  bic: string;
  noteDe: string;
  noteEn: string;
}

const SELK_PURPOSES: SelkPurpose[] = [
  {
    id: 'allgemein',
    labelDe: 'Allgemeine Kirchenkasse / Gesamtkirche',
    labelEn: 'General Church Fund (SELK)',
    verwendungszweck: 'Allgemeine Spende SELK',
    bankName: 'Deutsche Bank Hannover',
    iban: 'DE47 2507 0024 0444 4444 00',
    bic: 'DEUTDEDBHAN',
    noteDe: 'Unterstützt die überregionale Arbeit, Seelsorge und Gemeinden der Selbständigen Evangelisch-Lutherischen Kirche.',
    noteEn: 'Supports nationwide pastoral work, church administration, and congregations of the Independent Evangelical Lutheran Church (SELK).',
  },
  {
    id: 'postbank',
    labelDe: 'Kirchenbeitrag & Projekte (Postbank)',
    labelEn: 'Church Contributions & Projects (Postbank)',
    verwendungszweck: 'Kirchenbeitrag / Spende SELK',
    bankName: 'Postbank Hannover',
    iban: 'DE09 2501 0030 0119 3303 05',
    bic: 'PBNKDEFF',
    noteDe: 'Zweitkonto der Gesamtkirche für allgemeine Spenden sowie gesamt-kirchliche Projekte.',
    noteEn: 'Secondary central account of SELK for church contributions and church-wide projects.',
  },
  {
    id: 'baustein',
    labelDe: 'Bausteinsammlung der SELK',
    labelEn: 'SELK Building Fund (Bausteinsammlung)',
    verwendungszweck: 'Bausteinsammlung SELK',
    bankName: 'Deutsche Bank Hannover',
    iban: 'DE47 2507 0024 0444 4444 00',
    bic: 'DEUTDEDBHAN',
    noteDe: 'Jährliche Bauhilfe für Kirchbauten, Gemeindehäuser und Sanierungen bedürftiger SELK-Gemeinden.',
    noteEn: 'Annual building campaign supporting churches and parish halls in SELK congregations.',
  },
  {
    id: 'stiftung',
    labelDe: 'SELK-Stiftung (Mitarbeiterversorgung)',
    labelEn: 'SELK Foundation (Clergy & Staff Support)',
    verwendungszweck: 'Zustiftung / Spende SELK-Stiftung',
    bankName: 'Evangelische Bank',
    iban: 'DE08 5206 0410 0000 6194 00',
    bic: 'GENODEF1EK1',
    noteDe: 'Stiftung zur nachhaltigen Sicherung der Versorgung kirchlicher Mitarbeiterinnen und Mitarbeiter der SELK.',
    noteEn: 'Endowment securing long-term support for pastors and church workers of the SELK.',
  },
  {
    id: 'gehaelter',
    labelDe: 'Sonderfonds „Gehälter“',
    labelEn: 'Special Fund „Pastoral Salaries“',
    verwendungszweck: 'Sonderfonds Gehälter SELK',
    bankName: 'Evangelische Bank',
    iban: 'DE24 5206 0410 0100 6159 27',
    bic: 'GENODEF1EK1',
    noteDe: 'Stärkt gezielt die Besoldung der Pfarrer und kirchlichen Dienste in allen Kirchenbezirken.',
    noteEn: 'Directly supports pastoral salaries across SELK districts.',
  },
];

export const SelkDonationModal: React.FC<{ open: boolean; onClose: () => void }> = ({
  open,
  onClose,
}) => {
  const { lang, t } = useLanguage();
  const [selectedPurposeId, setSelectedPurposeId] = useState<string>('allgemein');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  if (!open) return null;

  const activePurpose =
    SELK_PURPOSES.find((p) => p.id === selectedPurposeId) ?? SELK_PURPOSES[0];

  const handleCopy = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      // clipboard unavailable
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-sm p-3 sm:p-5"
      role="dialog"
      aria-modal="true"
      aria-labelledby="selk-donation-title"
    >
      <div className="parchment-folio w-full max-w-3xl max-h-[92vh] overflow-y-auto rounded-xl border border-[#C9A24D]/40 shadow-2xl">
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-5 py-4 border-b border-[#8F681E]/25 dark:border-[#C9A24D]/20 bg-[#EFE5D1]/95 dark:bg-[#0E0C0A]/95 backdrop-blur-md">
          <div className="flex items-center gap-2 text-xs font-gothic font-semibold tracking-wider text-[#8C1D18] dark:text-[#C9A24D]">
            <HeartHandshake className="w-4 h-4 shrink-0" />
            <span>
              {t('SELK · Spenden & Unterstützung', 'SELK · Donations & Support', 'Stips Ecclesiae SELK')}
            </span>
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

        <div className="p-5 sm:p-8 space-y-6">
          <div>
            <div className="flex items-center gap-2 text-xs text-[#8C1D18] dark:text-[#C9A24D] font-gothic font-semibold">
              <SacredWoodcutMotif motif="rose" className="w-4 h-4 shrink-0" />
              <span>Selbständige Evangelisch-Lutherische Kirche (SELK)</span>
            </div>
            <h2
              id="selk-donation-title"
              className="mt-1.5 font-gothic text-2xl sm:text-3xl font-semibold text-[#1F1812] dark:text-[#EFE5D5]"
            >
              {t('Spendenmenü · Kirchliche Werke fördern', 'SELK Donation Menu')}
            </h2>
            <p className="mt-1.5 text-sm sm:text-base text-[#5C4E3E] dark:text-[#AA9B86] leading-relaxed">
              {lang === 'en'
                ? 'Official SELK donation accounts (verified via selk.de). Select a purpose below to copy IBAN, BIC, and the transfer reference.'
                : 'Offizielle Spendenkonten der Selbständigen Evangelisch-Lutherischen Kirche (SELK). Wähle einen Zweck aus, um IBAN, BIC und Verwendungszweck direkt für deine Überweisung zu kopieren.'}
            </p>
          </div>

          {/* Purpose Selector */}
          <div className="space-y-2">
            <div className="font-gothic text-xs font-semibold tracking-wider text-[#8C1D18] dark:text-[#C9A24D]">
              {t('1. Spendenzweck wählen', '1. Choose Designation')}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {SELK_PURPOSES.map((p) => {
                const active = p.id === activePurpose.id;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setSelectedPurposeId(p.id)}
                    className={`text-left p-3.5 rounded-xl border transition-colors cursor-pointer ${
                      active
                        ? 'border-[#8C1D18] dark:border-[#C9A24D] bg-[#8C1D18]/10 dark:bg-[#C9A24D]/14'
                        : 'border-[#8F681E]/25 dark:border-[#C9A24D]/20 bg-[#E8DAC0]/35 dark:bg-[#120F0C]/55'
                    }`}
                  >
                    <div className="font-gothic text-sm font-semibold text-[#1F1812] dark:text-[#EFE5D5]">
                      {lang === 'en' ? p.labelEn : p.labelDe}
                    </div>
                    <div className="text-xs text-[#5C4E3E] dark:text-[#AA9B86] mt-0.5">
                      {p.bankName}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Bank Details Card */}
          <div className="p-5 sm:p-6 rounded-xl border border-[#8F681E]/35 dark:border-[#C9A24D]/30 bg-[#E8DAC0]/45 dark:bg-[#120F0C]/80 space-y-4">
            <div className="flex items-center justify-between gap-3">
              <div>
                <div className="text-xs font-gothic font-semibold text-[#8C1D18] dark:text-[#C9A24D]">
                  {t('2. Bankverbindung & Verwendungszweck', '2. Bank Details & Reference')}
                </div>
                <h3 className="mt-0.5 font-gothic text-lg font-semibold text-[#1F1812] dark:text-[#EFE5D5]">
                  {lang === 'en' ? activePurpose.labelEn : activePurpose.labelDe}
                </h3>
              </div>
            </div>

            <p className="text-sm text-[#5C4E3E] dark:text-[#AA9B86]">
              {lang === 'en' ? activePurpose.noteEn : activePurpose.noteDe}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <div className="p-3 rounded-lg border border-[#8F681E]/25 dark:border-[#C9A24D]/20 bg-[#FBF5E9]/70 dark:bg-[#0E0C0A]">
                <div className="text-[11px] font-gothic font-semibold text-[#5C4E3E] dark:text-[#AA9B86]">
                  {t('Empfänger', 'Recipient')}
                </div>
                <div className="text-sm font-medium text-[#1F1812] dark:text-[#EFE5D5] mt-0.5">
                  Selbständige Evangelisch-Lutherische Kirche (SELK)
                </div>
                <div className="text-xs text-[#5C4E3E] dark:text-[#AA9B86] mt-0.5">
                  {activePurpose.bankName}
                </div>
              </div>

              <div className="p-3 rounded-lg border border-[#8F681E]/25 dark:border-[#C9A24D]/20 bg-[#FBF5E9]/70 dark:bg-[#0E0C0A] flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <div className="text-[11px] font-gothic font-semibold text-[#5C4E3E] dark:text-[#AA9B86]">
                    IBAN
                  </div>
                  <div className="text-sm font-mono-num font-semibold text-[#1F1812] dark:text-[#EFE5D5] truncate">
                    {activePurpose.iban}
                  </div>
                  <div className="text-xs font-mono-num text-[#5C4E3E] dark:text-[#AA9B86]">
                    BIC: {activePurpose.bic}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy('iban', activePurpose.iban.replace(/\s+/g, ''))}
                  className="min-h-[38px] px-3 rounded-lg border border-[#8F681E]/35 dark:border-[#C9A24D]/30 text-xs font-gothic font-semibold inline-flex items-center gap-1.5 shrink-0 cursor-pointer"
                >
                  {copiedKey === 'iban' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedKey === 'iban' ? t('Kopiert', 'Copied') : 'IBAN'}</span>
                </button>
              </div>
            </div>

            <div className="p-3 rounded-lg border border-[#8F681E]/25 dark:border-[#C9A24D]/20 bg-[#FBF5E9]/70 dark:bg-[#0E0C0A] flex items-center justify-between gap-3">
              <div className="min-w-0">
                <div className="text-[11px] font-gothic font-semibold text-[#5C4E3E] dark:text-[#AA9B86]">
                  {t('Verwendungszweck (Stichwort)', 'Transfer Reference')}
                </div>
                <div className="text-sm font-medium text-[#1F1812] dark:text-[#EFE5D5] truncate">
                  {activePurpose.verwendungszweck}
                </div>
              </div>
              <button
                type="button"
                onClick={() => handleCopy('purpose', activePurpose.verwendungszweck)}
                className="min-h-[38px] px-3 rounded-lg border border-[#8F681E]/35 dark:border-[#C9A24D]/30 text-xs font-gothic font-semibold inline-flex items-center gap-1.5 shrink-0 cursor-pointer"
              >
                {copiedKey === 'purpose' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedKey === 'purpose' ? t('Kopiert', 'Copied') : t('Zweck', 'Copy')}</span>
              </button>
            </div>
          </div>

          <GothicDivider />

          <div className="space-y-2 text-xs sm:text-sm text-[#5C4E3E] dark:text-[#AA9B86]">
            <p>
              <strong className="text-[#1F1812] dark:text-[#EFE5D5]">
                {t('Hinweis zur Spendenquittung:', 'Tax Receipt Note:')}
              </strong>{' '}
              {lang === 'en'
                ? 'For a German donation receipt (Zuwendungsbestätigung), include your full postal address in the transfer reference. For local parish accounts or Bleckmar Mission, consult selk.de.'
                : 'Wenn Sie eine Zuwendungsbestätigung (Spendenquittung) wünschen, geben Sie bitte im Verwendungszweck Ihre vollständige Anschrift an. Lokale Gemeindekonten und die Lutherische Kirchenmission (Bleckmar) finden Sie auf selk.de.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <a
              href="https://www.selk.de"
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] px-4 py-2 rounded-lg bg-[#8C1D18] dark:bg-[#C9A24D] text-[#FBF5E9] dark:text-[#0E0C0A] font-gothic text-xs font-semibold tracking-wider inline-flex items-center gap-2"
            >
              <span>{t('Offizielle SELK-Seite (selk.de)', 'Official SELK Website')}</span>
              <ExternalLink className="w-4 h-4" />
            </a>

            <button
              type="button"
              onClick={onClose}
              className="min-h-[44px] px-4 py-2 rounded-lg border border-[#8F681E]/35 dark:border-[#C9A24D]/30 text-xs font-gothic font-semibold cursor-pointer"
            >
              {t('Schließen', 'Close')}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
