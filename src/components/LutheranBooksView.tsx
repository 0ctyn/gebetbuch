import React, { useEffect, useMemo, useState } from 'react';
import {
  BookHeart,
  BookOpen,
  Bookmark,
  Calendar,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Circle,
  Copy,
  Library,
  Search,
} from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { BOOK_SUMMARIES_EN } from '../data/englishTranslations';
import { BOOK_SUMMARIES_LA } from '../data/latinTranslations';
import { LUTHERAN_BOOKS, LutheranBook } from '../data/lutheranBooks';
import { BiblePlanView } from './BiblePlanView';
import { GothicDivider, SacredWoodcutMotif } from './GothicMotifs';
import { LanguageControls } from './LanguageControls';
import { LutherTextWithGlossary } from './LutherTextWithGlossary';
import { WoranWirGlaubenView } from './WoranWirGlaubenView';

export type BooksSubTab = 'books' | 'bible' | 'beliefs';

interface BookProgressState {
  completedChapterIds: string[];
  lastReadByBook: Record<string, number>;
}

const BOOK_PROGRESS_KEY = 'gebetbuch_book_progress_v1';

interface LutheranBooksViewProps {
  favoriteIds: string[];
  onToggleFavorite: (id: string) => void;
  fontSize: 'sm' | 'md' | 'lg';
  onChangeFontSize: (size: 'sm' | 'md' | 'lg') => void;
  activeSubTab?: BooksSubTab;
  onChangeSubTab?: (tab: BooksSubTab) => void;
}

export const LutheranBooksView: React.FC<LutheranBooksViewProps> = ({
  favoriteIds,
  onToggleFavorite,
  fontSize,
  onChangeFontSize,
  activeSubTab,
  onChangeSubTab,
}) => {
  const { lang, t } = useLanguage();
  const [internalSubTab, setInternalSubTab] = useState<BooksSubTab>('books');
  const subTab = activeSubTab ?? internalSubTab;
  const setSubTab = (tab: BooksSubTab) => {
    setInternalSubTab(tab);
    onChangeSubTab?.(tab);
  };

  const [progress, setProgress] = useState<BookProgressState>(() => {
    try {
      const raw = localStorage.getItem(BOOK_PROGRESS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<BookProgressState>;
        return {
          completedChapterIds: Array.isArray(parsed.completedChapterIds)
            ? parsed.completedChapterIds
            : [],
          lastReadByBook:
            parsed.lastReadByBook && typeof parsed.lastReadByBook === 'object'
              ? parsed.lastReadByBook
              : {},
        };
      }
    } catch {
      // ignore
    }
    return { completedChapterIds: [], lastReadByBook: {} };
  });

  const [selectedBookId, setSelectedBookId] = useState<string>(LUTHERAN_BOOKS[0].id);
  const [chapterIndex, setChapterIndex] = useState<number>(
    () => progress.lastReadByBook[LUTHERAN_BOOKS[0].id] ?? 0
  );
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(BOOK_PROGRESS_KEY, JSON.stringify(progress));
    } catch {
      // ignore
    }
  }, [progress]);

  const activeBook: LutheranBook = useMemo(
    () => LUTHERAN_BOOKS.find((b) => b.id === selectedBookId) ?? LUTHERAN_BOOKS[0],
    [selectedBookId]
  );

  const activeBookEn = BOOK_SUMMARIES_EN[activeBook.id];
  const activeBookLa = BOOK_SUMMARIES_LA[activeBook.id];
  const safeChapterIndex = Math.min(chapterIndex, activeBook.chapters.length - 1);
  const activeChapter = activeBook.chapters[safeChapterIndex] ?? activeBook.chapters[0];
  const activeQuoteEn = activeBookEn?.keyQuotes[activeChapter.id];
  const activeQuoteLa = activeBookLa?.keyQuotes[activeChapter.id];

  // Remember current reading position per book automatically
  useEffect(() => {
    if (subTab !== 'books') return;
    setProgress((prev) => {
      if (prev.lastReadByBook[activeBook.id] === safeChapterIndex) return prev;
      return {
        ...prev,
        lastReadByBook: {
          ...prev.lastReadByBook,
          [activeBook.id]: safeChapterIndex,
        },
      };
    });
  }, [activeBook.id, safeChapterIndex, subTab]);

  const totalChaptersCount = useMemo(
    () => LUTHERAN_BOOKS.reduce((sum, b) => sum + b.chapters.length, 0),
    []
  );

  const totalCompletedCount = useMemo(() => {
    const allIds = new Set(LUTHERAN_BOOKS.flatMap((b) => b.chapters.map((c) => c.id)));
    return progress.completedChapterIds.filter((id) => allIds.has(id)).length;
  }, [progress.completedChapterIds]);

  const activeBookCompletedCount = useMemo(
    () =>
      activeBook.chapters.filter((ch) => progress.completedChapterIds.includes(ch.id)).length,
    [activeBook, progress.completedChapterIds]
  );

  const filteredChapters = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return activeBook.chapters.map((ch, idx) => ({ ch, idx }));
    return activeBook.chapters
      .map((ch, idx) => ({ ch, idx }))
      .filter(
        ({ ch }) =>
          ch.title.toLowerCase().includes(q) ||
          ch.number.toLowerCase().includes(q) ||
          ch.paragraphs.some((p) => p.toLowerCase().includes(q))
      );
  }, [activeBook, searchQuery]);

  const handleSelectBook = (bookId: string) => {
    const targetBook = LUTHERAN_BOOKS.find((b) => b.id === bookId) ?? LUTHERAN_BOOKS[0];
    const savedIndex = progress.lastReadByBook[bookId] ?? 0;
    setSelectedBookId(bookId);
    setChapterIndex(Math.min(savedIndex, targetBook.chapters.length - 1));
    setSearchQuery('');
  };

  const toggleChapterComplete = (chapterId: string) => {
    setProgress((prev) => {
      const exists = prev.completedChapterIds.includes(chapterId);
      const completedChapterIds = exists
        ? prev.completedChapterIds.filter((id) => id !== chapterId)
        : [...prev.completedChapterIds, chapterId];
      return { ...prev, completedChapterIds };
    });
  };

  const handleCompleteAndAdvance = () => {
    setProgress((prev) => {
      const completedChapterIds = prev.completedChapterIds.includes(activeChapter.id)
        ? prev.completedChapterIds
        : [...prev.completedChapterIds, activeChapter.id];
      return { ...prev, completedChapterIds };
    });
    if (safeChapterIndex < activeBook.chapters.length - 1) {
      setChapterIndex(safeChapterIndex + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleCopyChapter = async () => {
    try {
      const content = `${activeBook.title} — ${activeChapter.number}: ${activeChapter.title}\n\n${activeChapter.paragraphs.join('\n\n')}`;
      await navigator.clipboard.writeText(content);
      setCopiedId(activeChapter.id);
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

  const isFav = favoriteIds.includes(activeChapter.id);
  const isCopied = copiedId === activeChapter.id;
  const isChapterDone = progress.completedChapterIds.includes(activeChapter.id);

  const subTabs: Array<{ id: BooksSubTab; label: string; icon: React.ReactNode }> = [
    {
      id: 'books',
      label: t(
        `Schriften & Bekenntnis (${LUTHERAN_BOOKS.length})`,
        `Lutheran Writings (${LUTHERAN_BOOKS.length})`,
        `Libri & Confessiones (${LUTHERAN_BOOKS.length})`
      ),
      icon: <Library className="w-4 h-4 shrink-0" />,
    },
    {
      id: 'bible',
      label: t('Bibelleseplan', 'Bible Reading Plan', 'Ordo Scripturae'),
      icon: <Calendar className="w-4 h-4 shrink-0" />,
    },
    {
      id: 'beliefs',
      label: t('Woran wir glauben', 'What We Believe', 'Quid Credimus'),
      icon: <BookHeart className="w-4 h-4 shrink-0" />,
    },
  ];

  return (
    <div className="space-y-8">
      {/* Unified Header with Sub-Tabs, Language & Font Controls */}
      <section className="parchment-folio rounded-xl border border-[#8F681E]/30 dark:border-[#C9A24D]/25 p-5 sm:p-7 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <nav
            className="flex flex-wrap items-center gap-2"
            aria-label={t('Bibliotheksbereiche', 'Library Sections')}
          >
            {subTabs.map((item) => {
              const active = subTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSubTab(item.id)}
                  className={`min-h-[44px] px-4 py-2 rounded-lg font-gothic text-xs font-semibold tracking-wider inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#8C1D18] dark:bg-[#C9A24D] text-[#FBF5E9] dark:text-[#0E0C0A]'
                      : 'border border-[#8F681E]/30 dark:border-[#C9A24D]/25 text-[#5C4E3E] dark:text-[#AA9B86] hover:text-[#1F1812] dark:hover:text-[#EFE5D5] hover:bg-[#8F681E]/10 dark:hover:bg-[#C9A24D]/10'
                  }`}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          <div className="flex flex-wrap items-center gap-3 self-start lg:self-auto">
            <LanguageControls compact />
            <div className="flex items-center gap-1 p-1 rounded-lg bg-[#E4D6BD]/60 dark:bg-[#120F0C] border border-[#8F681E]/20 dark:border-[#C9A24D]/20">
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
      </section>

      {subTab === 'bible' && <BiblePlanView fontSize={fontSize} />}

      {subTab === 'beliefs' && <WoranWirGlaubenView fontSize={fontSize} />}

      {subTab === 'books' && (
        <>
          <section className="parchment-folio rounded-xl border border-[#8F681E]/30 dark:border-[#C9A24D]/25 p-6 sm:p-8">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
              <div>
                <div className="text-xs font-gothic tracking-wider font-semibold text-[#8C1D18] dark:text-[#C9A24D]">
                  {t(
                    'Wittenberger & Concordien-Bibliothek · Schriften der Reformation',
                    'Wittenberg & Concordia Library · Confessional Writings',
                    'Bibliotheca Wittenbergensis · Scripta Reformationis'
                  )}
                </div>
                <h1 className="mt-1.5 font-gothic text-2xl sm:text-3xl font-semibold text-[#1F1812] dark:text-[#EFE5D5]">
                  {t(
                    'Lutherische Bücher, Katechismen & Bekenntnisschriften',
                    'Lutheran Books, Catechisms & Confessions',
                    'Libri Lutherani, Catechismi et Confessiones'
                  )}
                </h1>
                <p className="mt-1.5 text-base text-[#5C4E3E] dark:text-[#AA9B86] max-w-2xl">
                  {lang === 'en'
                    ? 'Twelve classic Reformation and Lutheran confessional works — with automatic chapter resume and saved reading progress.'
                    : lang === 'la'
                    ? 'Duodecim libri classicorum reformationis lutheranae — cum custodia progressionis lectionis. (Deutsche Texte stehen vollständig darunter.)'
                    : 'Zwölf klassische Schriften Luthers, das Konkordienbuch und Arndts Paradiesgärtlein — dein Lesefortschritt wird bei jedem Kapitel automatisch gespeichert.'}
                </p>
              </div>

              <div className="rounded-lg border border-[#8F681E]/25 dark:border-[#C9A24D]/20 bg-[#E8DAC0]/40 dark:bg-[#120F0C]/60 px-4 py-3 shrink-0 min-w-[210px]">
                <div className="flex items-center justify-between gap-3 text-xs font-gothic tracking-wider text-[#5C4E3E] dark:text-[#AA9B86]">
                  <span>{t('Gesamtfortschritt', 'Total Progress')}</span>
                  <span className="font-mono-num font-semibold text-[#1F1812] dark:text-[#EFE5D5]">
                    {totalCompletedCount} / {totalChaptersCount}
                  </span>
                </div>
                <div className="mt-2 h-2 rounded-full bg-[#8F681E]/15 dark:bg-[#C9A24D]/15 overflow-hidden">
                  <div
                    className="h-full bg-[#8C1D18] dark:bg-[#C9A24D] transition-all duration-300"
                    style={{
                      width: `${Math.round((totalCompletedCount / Math.max(1, totalChaptersCount)) * 100)}%`,
                    }}
                  />
                </div>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {LUTHERAN_BOOKS.map((book) => {
                const active = book.id === activeBook.id;
                const enBook = BOOK_SUMMARIES_EN[book.id];
                const laBook = BOOK_SUMMARIES_LA[book.id];
                const doneCount = book.chapters.filter((ch) =>
                  progress.completedChapterIds.includes(ch.id)
                ).length;
                const pct = Math.round((doneCount / Math.max(1, book.chapters.length)) * 100);
                const lastIdx = progress.lastReadByBook[book.id] ?? 0;

                return (
                  <button
                    key={book.id}
                    type="button"
                    onClick={() => handleSelectBook(book.id)}
                    className={`text-left p-5 rounded-xl border transition-colors flex flex-col justify-between cursor-pointer ${
                      active
                        ? 'border-[#8C1D18] dark:border-[#C9A24D] bg-[#8C1D18]/10 dark:bg-[#C9A24D]/12'
                        : 'border-[#8F681E]/25 dark:border-[#C9A24D]/20 bg-[#E8DAC0]/35 dark:bg-[#120F0C]/55 hover:border-[#8F681E]/60 dark:hover:border-[#C9A24D]/50'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <span className="text-xs font-gothic tracking-wider text-[#8C1D18] dark:text-[#C9A24D] font-semibold">
                          {book.year} · {book.author}
                        </span>
                        <SacredWoodcutMotif
                          motif={book.motif}
                          className="w-5 h-5 text-[#8C1D18] dark:text-[#C9A24D] shrink-0"
                        />
                      </div>
                      <h2 className="mt-2 font-gothic text-lg font-semibold text-[#1F1812] dark:text-[#EFE5D5]">
                        {lang === 'en' && enBook
                          ? enBook.title
                          : lang === 'la' && laBook
                          ? laBook.title
                          : book.title}
                      </h2>
                      {lang === 'la' && laBook && (
                        <div className="mt-0.5 text-xs font-semibold text-[#8C1D18] dark:text-[#C9A24D]">
                          {book.title}
                        </div>
                      )}
                      <p className="mt-1.5 text-sm text-[#5C4E3E] dark:text-[#AA9B86] leading-snug line-clamp-2">
                        {lang === 'en' && enBook
                          ? enBook.summary
                          : lang === 'la' && laBook
                          ? `${laBook.summary} — ${book.summary}`
                          : book.summary}
                      </p>
                    </div>

                    <div className="mt-3.5 pt-2.5 border-t border-[#8F681E]/15 dark:border-[#C9A24D]/15 space-y-1.5">
                      <div className="flex items-center justify-between text-xs font-mono-num text-[#5C4E3E] dark:text-[#AA9B86]">
                        <span>
                          {doneCount}/{book.chapters.length} {t('Kapitel', 'Chapters')} ({pct}%)
                        </span>
                        {doneCount === book.chapters.length ? (
                          <span className="text-[#3B6E4C] dark:text-[#6CC088] font-gothic font-semibold">
                            {t('Vollendet', 'Finished')}
                          </span>
                        ) : lastIdx > 0 ? (
                          <span className="text-[#8C1D18] dark:text-[#C9A24D] font-gothic font-semibold">
                            {t(`Fortsetzen · ${lastIdx + 1}`, `Resume · ${lastIdx + 1}`)}
                          </span>
                        ) : null}
                      </div>
                      <div className="h-1.5 rounded-full bg-[#8F681E]/15 dark:bg-[#C9A24D]/15 overflow-hidden">
                        <div
                          className="h-full bg-[#3B6E4C] dark:bg-[#C9A24D] transition-all duration-300"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <aside className="lg:col-span-4 space-y-5">
              <div className="parchment-folio rounded-xl border border-[#8F681E]/30 dark:border-[#C9A24D]/25 p-5 sm:p-6 space-y-5">
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs font-gothic tracking-wider font-semibold text-[#8C1D18] dark:text-[#C9A24D]">
                    <span>{t('Inhaltsverzeichnis', 'Table of Contents')}</span>
                    <span className="font-mono-num">
                      {activeBookCompletedCount}/{activeBook.chapters.length} ✓
                    </span>
                  </div>
                  <h3 className="mt-1 font-gothic text-lg font-semibold text-[#1F1812] dark:text-[#EFE5D5]">
                    {lang === 'en' && activeBookEn
                      ? activeBookEn.title
                      : lang === 'la' && activeBookLa
                      ? activeBookLa.title
                      : activeBook.title}
                  </h3>
                  <p className="mt-0.5 text-xs text-[#5C4E3E] dark:text-[#AA9B86]">
                    {lang === 'la' ? activeBook.title : activeBook.latinSubtitle}
                  </p>
                </div>

                <div className="relative">
                  <Search className="w-4 h-4 text-[#5C4E3E] dark:text-[#AA9B86] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={t('Im Buch suchen...', 'Search in book...')}
                    aria-label={t('Im Buch suchen', 'Search in book')}
                    className="w-full min-h-[44px] pl-9 pr-3 py-2 rounded-lg border border-[#8F681E]/30 dark:border-[#C9A24D]/25 bg-[#FBF5E9] dark:bg-[#120F0C] text-sm text-[#1F1812] dark:text-[#EFE5D5] placeholder:text-[#5C4E3E]/70 dark:placeholder:text-[#AA9B86]/60"
                  />
                </div>

                <nav className="space-y-1.5" aria-label="Kapitel">
                  {filteredChapters.length === 0 ? (
                    <p className="text-sm text-[#5C4E3E] dark:text-[#AA9B86] py-2">
                      {t('Kein Kapitel passend zur Suche gefunden.', 'No matching chapter found.')}
                    </p>
                  ) : (
                    filteredChapters.map(({ ch, idx }) => {
                      const isCurrent = idx === safeChapterIndex;
                      const chDone = progress.completedChapterIds.includes(ch.id);
                      return (
                        <button
                          key={ch.id}
                          type="button"
                          onClick={() => setChapterIndex(idx)}
                          className={`w-full min-h-[44px] text-left px-3.5 py-2.5 rounded-lg transition-colors cursor-pointer border flex items-start justify-between gap-2.5 ${
                            isCurrent
                              ? 'bg-[#8C1D18] dark:bg-[#C9A24D] text-[#FBF5E9] dark:text-[#0E0C0A] border-transparent'
                              : 'border-transparent hover:bg-[#8F681E]/10 dark:hover:bg-[#C9A24D]/10 text-[#1F1812] dark:text-[#EFE5D5]'
                          }`}
                        >
                          <div className="min-w-0">
                            <div
                              className={`text-[11px] font-gothic font-semibold tracking-wider ${
                                isCurrent
                                  ? 'text-[#FBF5E9]/85 dark:text-[#0E0C0A]/80'
                                  : 'text-[#8C1D18] dark:text-[#C9A24D]'
                              }`}
                            >
                              {ch.number}
                            </div>
                            <div className="font-gothic text-sm font-semibold leading-snug">
                              {ch.title}
                            </div>
                          </div>
                          {chDone ? (
                            <CheckCircle2
                              className={`w-4 h-4 shrink-0 mt-1 ${
                                isCurrent
                                  ? 'text-[#FBF5E9] dark:text-[#0E0C0A]'
                                  : 'text-[#3B6E4C] dark:text-[#6CC088]'
                              }`}
                            />
                          ) : (
                            <Circle
                              className={`w-4 h-4 shrink-0 mt-1 opacity-35 ${
                                isCurrent
                                  ? 'text-[#FBF5E9] dark:text-[#0E0C0A]'
                                  : 'text-[#5C4E3E] dark:text-[#AA9B86]'
                              }`}
                            />
                          )}
                        </button>
                      );
                    })
                  )}
                </nav>
              </div>
            </aside>

            <article className="lg:col-span-8 parchment-folio rounded-xl border border-[#8F681E]/30 dark:border-[#C9A24D]/25 p-6 sm:p-10">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#8C1D18] dark:text-[#C9A24D] font-gothic tracking-wider font-semibold">
                    <SacredWoodcutMotif motif={activeBook.motif} className="w-4 h-4 shrink-0" />
                    <span>{activeBook.shortTitle}</span>
                    <span aria-hidden="true">·</span>
                    <span>{activeChapter.number}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono-num">
                      {safeChapterIndex + 1} / {activeBook.chapters.length}
                    </span>
                  </div>
                  <h2 className="mt-2 font-gothic text-2xl sm:text-3xl font-semibold text-[#1F1812] dark:text-[#EFE5D5]">
                    {activeChapter.title}
                  </h2>
                  {activeChapter.subtitle && (
                    <p className="mt-1 text-sm italic text-[#5C4E3E] dark:text-[#AA9B86]">
                      {activeChapter.subtitle}
                    </p>
                  )}
                </div>

                <div className="flex items-center gap-1 -mt-1 -mr-2">
                  <button
                    type="button"
                    onClick={() => toggleChapterComplete(activeChapter.id)}
                    className={`min-h-[44px] px-3 rounded-lg font-gothic text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                      isChapterDone
                        ? 'bg-[#3B6E4C] text-[#FBF5E9]'
                        : 'border border-[#8F681E]/30 dark:border-[#C9A24D]/25 text-[#5C4E3E] dark:text-[#AA9B86] hover:text-[#1F1812] dark:hover:text-[#EFE5D5]'
                    }`}
                  >
                    <Check className="w-3.5 h-3.5" />
                    <span>{isChapterDone ? t('Gelesen', 'Read') : t('Als gelesen', 'Mark Read')}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onToggleFavorite(activeChapter.id)}
                    className={`min-h-[44px] min-w-[44px] flex items-center justify-center rounded-lg transition-colors cursor-pointer ${
                      isFav
                        ? 'text-[#8C1D18] dark:text-[#C9A24D]'
                        : 'text-[#5C4E3E] dark:text-[#AA9B86] hover:text-[#1F1812] dark:hover:text-[#EFE5D5]'
                    }`}
                    aria-label={isFav ? 'Lesezeichen entfernen' : 'Kapitel merken'}
                    title={isFav ? 'Aus Gemerkten entfernen' : 'Kapitel merken'}
                  >
                    <Bookmark className={`w-5 h-5 ${isFav ? 'fill-current' : ''}`} />
                  </button>
                </div>
              </div>

              {activeChapter.keyQuote && (
                <div className="mt-5 p-4 rounded-lg border border-[#8F681E]/25 dark:border-[#C9A24D]/20 bg-[#E8DAC0]/45 dark:bg-[#120F0C]/70">
                  <LutherTextWithGlossary
                    text={`„${activeChapter.keyQuote}“`}
                    englishTranslation={activeQuoteEn}
                    latinText={activeQuoteLa}
                    className="text-lg italic text-[#1F1812] dark:text-[#EFE5D5] leading-relaxed"
                  />
                </div>
              )}

              <GothicDivider className="my-6" />

              <div className={`space-y-4 ${bodySizeClass} text-[#1F1812] dark:text-[#EFE5D5]`}>
                {activeChapter.paragraphs.map((para, i) => (
                  <LutherTextWithGlossary
                    key={i}
                    text={para}
                    className={i === 0 ? 'drop-cap' : ''}
                  />
                ))}
              </div>

              <div className="mt-8 pt-6 border-t border-[#8F681E]/20 dark:border-[#C9A24D]/15 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={handleCopyChapter}
                    className="min-h-[44px] px-4 rounded-lg border border-[#8F681E]/35 dark:border-[#C9A24D]/30 text-xs font-gothic font-semibold text-[#5C4E3E] dark:text-[#AA9B86] hover:text-[#1F1812] dark:hover:text-[#EFE5D5] inline-flex items-center gap-2 cursor-pointer"
                  >
                    {isCopied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                    <span>
                      {isCopied ? t('Kapitel kopiert', 'Copied') : t('Abschnitt kopieren', 'Copy Chapter')}
                    </span>
                  </button>

                  {safeChapterIndex < activeBook.chapters.length - 1 && (
                    <button
                      type="button"
                      onClick={handleCompleteAndAdvance}
                      className="min-h-[44px] px-4 rounded-lg bg-[#3B6E4C] text-[#FBF5E9] hover:opacity-90 text-xs font-gothic font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <BookOpen className="w-4 h-4" />
                      <span>{t('Gelesen & Weiter', 'Complete & Next')}</span>
                    </button>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setChapterIndex((idx) => Math.max(0, idx - 1))}
                    disabled={safeChapterIndex === 0}
                    className="min-h-[44px] px-3.5 rounded-lg border border-[#8F681E]/35 dark:border-[#C9A24D]/30 text-[#1F1812] dark:text-[#EFE5D5] disabled:opacity-40 inline-flex items-center gap-1.5 font-gothic text-xs font-semibold cursor-pointer disabled:cursor-not-allowed"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    <span>{t('Vorheriges', 'Previous')}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setChapterIndex((idx) => Math.min(activeBook.chapters.length - 1, idx + 1))
                    }
                    disabled={safeChapterIndex >= activeBook.chapters.length - 1}
                    className="min-h-[44px] px-4 rounded-lg bg-[#8C1D18] dark:bg-[#C9A24D] text-[#FBF5E9] dark:text-[#0E0C0A] disabled:opacity-40 inline-flex items-center gap-1.5 font-gothic text-xs font-semibold cursor-pointer disabled:cursor-not-allowed"
                  >
                    <span>{t('Nächstes', 'Next')}</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </article>
          </div>
        </>
      )}
    </div>
  );
};
