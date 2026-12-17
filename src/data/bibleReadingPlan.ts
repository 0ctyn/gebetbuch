export type BibleScope = 'full' | 'nt' | 'psalms_nt' | 'ot';

export interface BibleBookMeta {
  id: string;
  de: string;
  en: string;
  la: string;
  chapters: number;
  testament: 'ot' | 'nt';
  sampleRef?: string;
  sampleDe?: string;
  sampleEn?: string;
  sampleLa?: string;
}

export const LUTHER_BIBLE_BOOKS: BibleBookMeta[] = [
  // Altes Testament (39 Bücher, 929 Kapitel)
  {
    id: 'gen',
    de: '1. Mose',
    en: 'Genesis',
    la: 'Genesis',
    chapters: 50,
    testament: 'ot',
    sampleRef: '1. Mose 1,1.3',
    sampleDe: 'Am Anfang schuf Gott Himmel und Erde. Und Gott sprach: Es werde Licht! und es ward Licht.',
    sampleEn: 'In the beginning, God created the heavens and the earth. And God said, "Let there be light," and there was light.',
    sampleLa: 'In principio creavit Deus caelum et terram. Dixitque Deus: Fiat lux! Et facta est lux.',
  },
  { id: 'exo', de: '2. Mose', en: 'Exodus', la: 'Exodus', chapters: 40, testament: 'ot' },
  { id: 'lev', de: '3. Mose', en: 'Leviticus', la: 'Leviticus', chapters: 27, testament: 'ot' },
  { id: 'num', de: '4. Mose', en: 'Numbers', la: 'Numeri', chapters: 36, testament: 'ot' },
  { id: 'deu', de: '5. Mose', en: 'Deuteronomy', la: 'Deuteronomium', chapters: 34, testament: 'ot' },
  { id: 'jos', de: 'Josua', en: 'Joshua', la: 'Iosue', chapters: 24, testament: 'ot' },
  { id: 'jdg', de: 'Richter', en: 'Judges', la: 'Iudicum', chapters: 21, testament: 'ot' },
  { id: 'rut', de: 'Ruth', en: 'Ruth', la: 'Ruth', chapters: 4, testament: 'ot' },
  { id: '1sa', de: '1. Samuel', en: '1 Samuel', la: 'I Samuelis', chapters: 31, testament: 'ot' },
  { id: '2sa', de: '2. Samuel', en: '2 Samuel', la: 'II Samuelis', chapters: 24, testament: 'ot' },
  { id: '1ki', de: '1. Könige', en: '1 Kings', la: 'I Regum', chapters: 22, testament: 'ot' },
  { id: '2ki', de: '2. Könige', en: '2 Kings', la: 'II Regum', chapters: 25, testament: 'ot' },
  { id: '1ch', de: '1. Chronik', en: '1 Chronicles', la: 'I Paralipomenon', chapters: 29, testament: 'ot' },
  { id: '2ch', de: '2. Chronik', en: '2 Chronicles', la: 'II Paralipomenon', chapters: 36, testament: 'ot' },
  { id: 'ezr', de: 'Esra', en: 'Ezra', la: 'Esdrae', chapters: 10, testament: 'ot' },
  { id: 'neh', de: 'Nehemia', en: 'Nehemiah', la: 'Nehemiae', chapters: 13, testament: 'ot' },
  { id: 'est', de: 'Esther', en: 'Esther', la: 'Esther', chapters: 10, testament: 'ot' },
  { id: 'job', de: 'Hiob', en: 'Job', la: 'Iob', chapters: 42, testament: 'ot' },
  {
    id: 'psa',
    de: 'Psalm',
    en: 'Psalms',
    la: 'Psalmi',
    chapters: 150,
    testament: 'ot',
    sampleRef: 'Psalm 119,105',
    sampleDe: 'Dein Wort ist meines Fußes Leuchte und ein Licht auf meinem Wege.',
    sampleEn: 'Your word is a lamp to my feet and a light to my path.',
    sampleLa: 'Lucerna pedibus meis verbum tuum, et lumen semitis meis.',
  },
  { id: 'pro', de: 'Sprüche', en: 'Proverbs', la: 'Proverbia', chapters: 31, testament: 'ot' },
  { id: 'ecc', de: 'Prediger', en: 'Ecclesiastes', la: 'Ecclesiastes', chapters: 12, testament: 'ot' },
  { id: 'sng', de: 'Hohelied', en: 'Song of Solomon', la: 'Canticum Canticorum', chapters: 8, testament: 'ot' },
  {
    id: 'isa',
    de: 'Jesaja',
    en: 'Isaiah',
    la: 'Isaias',
    chapters: 66,
    testament: 'ot',
    sampleRef: 'Jesaja 40,8',
    sampleDe: 'Das Gras verdorret, die Blume verwelket; aber das Wort unsers Gottes bleibet ewiglich.',
    sampleEn: 'The grass withers, the flower fades, but the word of our God will stand forever.',
    sampleLa: 'Exsiccatum est faenum et cecidit flos; verbum autem Dei nostri manet in aeternum.',
  },
  { id: 'jer', de: 'Jeremia', en: 'Jeremiah', la: 'Ieremias', chapters: 52, testament: 'ot' },
  { id: 'lam', de: 'Klagelieder', en: 'Lamentations', la: 'Lamentationes', chapters: 5, testament: 'ot' },
  { id: 'ezk', de: 'Hesekiel', en: 'Ezekiel', la: 'Ezechiel', chapters: 48, testament: 'ot' },
  { id: 'dan', de: 'Daniel', en: 'Daniel', la: 'Daniel', chapters: 12, testament: 'ot' },
  { id: 'hos', de: 'Hosea', en: 'Hosea', la: 'Osee', chapters: 14, testament: 'ot' },
  { id: 'jol', de: 'Joel', en: 'Joel', la: 'Ioel', chapters: 3, testament: 'ot' },
  { id: 'amo', de: 'Amos', en: 'Amos', la: 'Amos', chapters: 9, testament: 'ot' },
  { id: 'oba', de: 'Obadja', en: 'Obadiah', la: 'Abdias', chapters: 1, testament: 'ot' },
  { id: 'jon', de: 'Jona', en: 'Jonah', la: 'Ionas', chapters: 4, testament: 'ot' },
  { id: 'mic', de: 'Micha', en: 'Micah', la: 'Michaeas', chapters: 7, testament: 'ot' },
  { id: 'nah', de: 'Nahum', en: 'Nahum', la: 'Nahum', chapters: 3, testament: 'ot' },
  { id: 'hab', de: 'Habakuk', en: 'Habakkuk', la: 'Habacuc', chapters: 3, testament: 'ot' },
  { id: 'zep', de: 'Zephanja', en: 'Zephaniah', la: 'Sophonias', chapters: 3, testament: 'ot' },
  { id: 'hag', de: 'Haggai', en: 'Haggai', la: 'Aggaeus', chapters: 2, testament: 'ot' },
  { id: 'zec', de: 'Sacharja', en: 'Zechariah', la: 'Zacharias', chapters: 14, testament: 'ot' },
  { id: 'mal', de: 'Maleachi', en: 'Malachi', la: 'Malachias', chapters: 4, testament: 'ot' },

  // Neues Testament (27 Bücher, 260 Kapitel)
  {
    id: 'mat',
    de: 'Matthäus',
    en: 'Matthew',
    la: 'Matthaeus',
    chapters: 28,
    testament: 'nt',
    sampleRef: 'Matthäus 28,20',
    sampleDe: 'Siehe, ich bin bei euch alle Tage bis an der Welt Ende.',
    sampleEn: 'Behold, I am with you always, to the end of the age.',
    sampleLa: 'Ecce ego vobiscum sum omnibus diebus usque ad consummationem saeculi.',
  },
  { id: 'mrk', de: 'Markus', en: 'Mark', la: 'Marcus', chapters: 16, testament: 'nt' },
  { id: 'luk', de: 'Lukas', en: 'Luke', la: 'Lucas', chapters: 24, testament: 'nt' },
  {
    id: 'jhn',
    de: 'Johannes',
    en: 'John',
    la: 'Ioannes',
    chapters: 21,
    testament: 'nt',
    sampleRef: 'Johannes 3,16',
    sampleDe: 'Also hat Gott die Welt geliebt, daß er seinen eingebornen Sohn gab, auf daß alle, die an ihn glauben, nicht verloren werden, sondern das ewige Leben haben.',
    sampleEn: 'For God so loved the world, that he gave his only Son, that whoever believes in him should not perish but have eternal life.',
    sampleLa: 'Sic enim Deus dilexit mundum, ut Filium suum unigenitum daret, ut omnis qui credit in eum non pereat, sed habeat vitam aeternam.',
  },
  { id: 'act', de: 'Apostelgeschichte', en: 'Acts', la: 'Actus Apostolorum', chapters: 28, testament: 'nt' },
  {
    id: 'rom',
    de: 'Römer',
    en: 'Romans',
    la: 'Ad Romanos',
    chapters: 16,
    testament: 'nt',
    sampleRef: 'Römer 3,28',
    sampleDe: 'So halten wir nun dafür, daß der Mensch gerecht werde ohne des Gesetzes Werke, allein durch den Glauben.',
    sampleEn: 'For we hold that one is justified by faith apart from works of the law.',
    sampleLa: 'Arbitramur enim iustificari hominem per fidem sine operibus legis.',
  },
  { id: '1co', de: '1. Korinther', en: '1 Corinthians', la: 'I ad Corinthios', chapters: 16, testament: 'nt' },
  { id: '2co', de: '2. Korinther', en: '2 Corinthians', la: 'II ad Corinthios', chapters: 13, testament: 'nt' },
  { id: 'gal', de: 'Galater', en: 'Galatians', la: 'Ad Galatas', chapters: 6, testament: 'nt' },
  { id: 'eph', de: 'Epheser', en: 'Ephesians', la: 'Ad Ephesios', chapters: 6, testament: 'nt' },
  { id: 'php', de: 'Philipper', en: 'Philippians', la: 'Ad Philippenses', chapters: 4, testament: 'nt' },
  { id: 'col', de: 'Kolosser', en: 'Colossians', la: 'Ad Colossenses', chapters: 4, testament: 'nt' },
  { id: '1th', de: '1. Thessalonicher', en: '1 Thessalonians', la: 'I ad Thessalonicenses', chapters: 5, testament: 'nt' },
  { id: '2th', de: '2. Thessalonicher', en: '2 Thessalonians', la: 'II ad Thessalonicenses', chapters: 3, testament: 'nt' },
  { id: '1ti', de: '1. Timotheus', en: '1 Timothy', la: 'I ad Timotheum', chapters: 6, testament: 'nt' },
  { id: '2ti', de: '2. Timotheus', en: '2 Timothy', la: 'II ad Timotheum', chapters: 4, testament: 'nt' },
  { id: 'tit', de: 'Titus', en: 'Titus', la: 'Ad Titum', chapters: 3, testament: 'nt' },
  { id: 'phm', de: 'Philemon', en: 'Philemon', la: 'Ad Philemonem', chapters: 1, testament: 'nt' },
  { id: 'heb', de: 'Hebräer', en: 'Hebrews', la: 'Ad Hebraeos', chapters: 13, testament: 'nt' },
  { id: 'jas', de: 'Jakobus', en: 'James', la: 'Iacobi', chapters: 5, testament: 'nt' },
  { id: '1pe', de: '1. Petrus', en: '1 Peter', la: 'I Petri', chapters: 5, testament: 'nt' },
  { id: '2pe', de: '2. Petrus', en: '2 Peter', la: 'II Petri', chapters: 3, testament: 'nt' },
  { id: '1jn', de: '1. Johannes', en: '1 John', la: 'I Ioannis', chapters: 5, testament: 'nt' },
  { id: '2jn', de: '2. Johannes', en: '2 John', la: 'II Ioannis', chapters: 1, testament: 'nt' },
  { id: '3jn', de: '3. Johannes', en: '3 John', la: 'III Ioannis', chapters: 1, testament: 'nt' },
  { id: 'jud', de: 'Judas', en: 'Jude', la: 'Iudae', chapters: 1, testament: 'nt' },
  {
    id: 'rev',
    de: 'Offenbarung',
    en: 'Revelation',
    la: 'Apocalypsis',
    chapters: 22,
    testament: 'nt',
    sampleRef: 'Offenbarung 22,20',
    sampleDe: 'Es spricht, der solches zeuget: Ja, ich komme bald! Amen, ja, komm, HERR Jesu!',
    sampleEn: 'He who testifies to these things says, "Surely I am coming soon." Amen. Come, Lord Jesus!',
    sampleLa: 'Dicit qui testimonium perhibet istis: Etiam, venio cito! Amen. Veni, Domine Iesu!',
  },
];

export interface ChapterSegment {
  book: BibleBookMeta;
  startChapter: number;
  endChapter: number;
}

export interface DailyBibleReading {
  day: number;
  segments: ChapterSegment[];
  chapterCount: number;
  featuredPassage?: {
    ref: string;
    de: string;
    en: string;
    la: string;
  };
}

export function getBooksForScope(scope: BibleScope): BibleBookMeta[] {
  if (scope === 'nt') return LUTHER_BIBLE_BOOKS.filter((b) => b.testament === 'nt');
  if (scope === 'ot') return LUTHER_BIBLE_BOOKS.filter((b) => b.testament === 'ot');
  if (scope === 'psalms_nt') {
    return LUTHER_BIBLE_BOOKS.filter((b) => b.id === 'psa' || b.testament === 'nt');
  }
  return LUTHER_BIBLE_BOOKS;
}

export function getTotalChapters(scope: BibleScope): number {
  return getBooksForScope(scope).reduce((sum, b) => sum + b.chapters, 0);
}

export function generateBibleSchedule(scope: BibleScope, desiredDays: number): DailyBibleReading[] {
  const books = getBooksForScope(scope);
  const allChapters: Array<{ book: BibleBookMeta; ch: number }> = [];
  for (const b of books) {
    for (let ch = 1; ch <= b.chapters; ch++) {
      allChapters.push({ book: b, ch });
    }
  }

  const totalChapters = allChapters.length;
  const safeDays = Math.max(1, Math.min(totalChapters, Math.round(desiredDays)));
  const schedule: DailyBibleReading[] = [];

  for (let d = 0; d < safeDays; d++) {
    const startIdx = Math.floor((d * totalChapters) / safeDays);
    const endIdx = Math.floor(((d + 1) * totalChapters) / safeDays);
    const slice = allChapters.slice(startIdx, endIdx);

    const segments: ChapterSegment[] = [];
    for (const item of slice) {
      const prev = segments[segments.length - 1];
      if (prev && prev.book.id === item.book.id && prev.endChapter + 1 === item.ch) {
        prev.endChapter = item.ch;
      } else {
        segments.push({ book: item.book, startChapter: item.ch, endChapter: item.ch });
      }
    }

    const featuredBook = segments.find((s) => s.book.sampleDe)?.book ?? segments[0]?.book;
    schedule.push({
      day: d + 1,
      segments,
      chapterCount: slice.length,
      featuredPassage: featuredBook?.sampleDe
        ? {
            ref: featuredBook.sampleRef!,
            de: featuredBook.sampleDe!,
            en: featuredBook.sampleEn!,
            la: featuredBook.sampleLa!,
          }
        : {
            ref: '2. Timotheus 3,16 · Lutherbibel 1912',
            de: 'Denn alle Schrift, von Gott eingegeben, ist nütze zur Lehre, zur Strafe, zur Besserung, zur Züchtigung in der Gerechtigkeit.',
            en: 'All Scripture is breathed out by God and profitable for teaching, for reproof, for correction, and for training in righteousness.',
            la: 'Omnis Scriptura divinitus inspirata utilis est ad docendum, ad arguendum, ad corrigendum, ad erudiendum in iustitia.',
          },
    });
  }

  return schedule;
}

export function formatSegments(segments: ChapterSegment[], lang: 'de' | 'en' | 'la' | 'bilingual'): string {
  return segments
    .map((s) => {
      const name =
        lang === 'en'
          ? s.book.en
          : lang === 'la'
          ? `${s.book.la} (${s.book.de})`
          : s.book.de;
      return s.startChapter === s.endChapter
        ? `${name} ${s.startChapter}`
        : `${name} ${s.startChapter}–${s.endChapter}`;
    })
    .join('; ');
}
