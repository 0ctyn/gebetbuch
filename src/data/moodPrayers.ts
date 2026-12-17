export type MoodId =
  | 'freudig'
  | 'aengstlich'
  | 'traurig'
  | 'muede'
  | 'reumuettig'
  | 'friedvoll'
  | 'angefochten'
  | 'vor_dem_essen';

export interface PrayerItem {
  id: string;
  title: string;
  author: string;
  text: string;
  amen: string;
}

export interface MoodCategory {
  id: MoodId;
  label: string;
  sublabel: string;
  motifKey: 'rose' | 'anchor' | 'cross' | 'chalice' | 'rest' | 'agnus' | 'dove' | 'shield';
  iconPlate: string;
  verseRef: string;
  verseText: string;
  prayers: PrayerItem[];
}

export const MOOD_CATEGORIES: MoodCategory[] = [
  {
    id: 'freudig',
    label: 'Freudig & Dankbar',
    sublabel: 'Lobpreis, Dank und Herzensfreude im Herrn',
    motifKey: 'rose',
    iconPlate: '/src/assets/images/selk_zionskirche_soltau_ext.jpg',
    verseRef: 'Psalm 103,1–2 · Lutherbibel 1912',
    verseText:
      'Lobe den HERRN, meine Seele, und was in mir ist, seinen heiligen Namen! Lobe den HERRN, meine Seele, und vergiß nicht, was er dir Gutes getan hat!',
    prayers: [
      {
        id: 'freudig-1',
        title: 'Dankgebet für Gottes unverdiente Wohltaten',
        author: 'Nach D. Martin Luther',
        text: 'Herr, allmächtiger Gott, Vater aller Barmherzigkeit! Mein Herz ist fröhlich in dir und rühmet deine große Güte, die du mir Unwürdigem heute erwiesen hast. Alles Gute an Leib und Seele, Speise, Friede und Trost kommt allein aus deiner milden Hand. Bewahre mich vor Übermut im Glück, damit ich in aller Freude allein auf dich schaue und dir mit meinem ganzen Leben danke.',
        amen: 'Amen.',
      },
      {
        id: 'freudig-2',
        title: 'Lobgesang aus fröhlichem Herzen',
        author: 'Nach Paul Gerhardt (1607–1676)',
        text: 'Geh aus, mein Herz, und suche Freud in dieser lieben Sommerzeit an deines Gottes Gaben. Ach, denk ich, bist du hier so schön und läßt du’s uns so lieblich gehn auf dieser armen Erden: was will doch wohl nach dieser Welt dort in dem reichen Himmelszelt und güldnen Schlosse werden! Mach in mir deinem Geiste Raum, daß ich dir werd ein guter Baum, und laß mich Wurzel treiben.',
        amen: 'Amen.',
      },
    ],
  },
  {
    id: 'aengstlich',
    label: 'Ängstlich & Sorgenbeladen',
    sublabel: 'Zuflucht in Furcht, Unruhe und Ungewissheit',
    motifKey: 'anchor',
    iconPlate: '/src/assets/images/selk_st_johannis_bleckmar_altar.jpg',
    verseRef: 'Jesaja 41,10 · Lutherbibel 1912',
    verseText:
      'Fürchte dich nicht, ich bin mit dir; weiche nicht, denn ich bin dein Gott; ich stärke dich, ich helfe dir auch, ich erhalte dich durch die rechte Hand meiner Gerechtigkeit.',
    prayers: [
      {
        id: 'aengstlich-1',
        title: 'Gebet wider die Sorge und Kleinmütigkeit',
        author: 'Nach Johann Arndt (Paradiesgärtlein, 1612)',
        text: 'Treuer Gott und Vater, du siehest die Unruhe meines geängsteten Herzens und kennest alle Sorgen, die mir den Schlaf und Frieden rauben wollen. Du hast uns befohlen, alle unsere Sorge auf dich zu werfen, denn du sorgest für uns. Darum lege ich heute meine Zukunft, meine Arbeit und meine Lieben still in deine väterlichen Hände. Stille den Sturm in meiner Seele durch dein gewisses Wort.',
        amen: 'Amen.',
      },
      {
        id: 'aengstlich-2',
        title: 'Stoßgebet in plötzlicher Furcht',
        author: 'Alt-Lutherisches Betbüchlein',
        text: 'Herr Jesus Christus, du Fels meines Heils! Meine Gedanken laufen hin und her, und mein Mut will sinken; aber dein Wort wanket nicht. Hilf meinem Unglauben, umgürte mich mit deinem Frieden und laß mich erfahren, daß kein Haar von meinem Haupt fällt ohne deinen gnädigen Willen.',
        amen: 'Amen.',
      },
    ],
  },
  {
    id: 'traurig',
    label: 'Traurig & Betrübt',
    sublabel: 'Trost im Leid, Abschied und Tränen',
    motifKey: 'cross',
    iconPlate: '/src/assets/images/selk_heilig_kreuz_berlin_wilmersdorf.jpg',
    verseRef: 'Psalm 34,19 · Lutherbibel 1912',
    verseText:
      'Der HERR ist nahe denen, die zerbrochnes Herzens sind, und hilft denen, die zerschlagen Gemüt haben.',
    prayers: [
      {
        id: 'traurig-1',
        title: 'Trostgebet für ein zerschlagenes Herz',
        author: 'Aus dem Weimarer Gesang- und Betbuch',
        text: 'Barmherziger Heiland Jesus Christus, du hast am Grabe des Lazarus selbst geweinet und weißt, wie schwer die Traurigkeit auf dem menschlichen Herzen liegt. Du verachtest meine Tränen nicht, sondern sammelst sie in deinem Krug. Sei du mein Licht in dieser Dunkelheit, richte mein gebeugtes Gemüt wieder auf und laß mich über allem Leid deine treue Nähe spüren.',
        amen: 'Amen.',
      },
      {
        id: 'traurig-2',
        title: 'Gebet im Blick auf das himmlische Vaterland',
        author: 'Nach Philipp Nicolai',
        text: 'Herr Gott, Tröster aller Betrübten, wenn das irdische Herz zerbricht und alle menschlichen Worte schweigen, so rede du zu meiner Seele mit deiner sanften Stimme. Lehre mich hoffen auf den Tag, da du alle Tränen abwischen wirst und kein Leid noch Geschrei mehr sein wird.',
        amen: 'Amen.',
      },
    ],
  },
  {
    id: 'muede',
    label: 'Müde & Erschöpft',
    sublabel: 'Erquickung unter der Last des Alltags',
    motifKey: 'rest',
    iconPlate: '/src/assets/images/selk_immanuelskirche_stuttgart.jpg',
    verseRef: 'Matthäus 11,28 · Lutherbibel 1912',
    verseText:
      'Kommet her zu mir alle, die ihr mühselig und beladen seid; ich will euch erquicken.',
    prayers: [
      {
        id: 'muede-1',
        title: 'Gebet um Ruhe bei Christus',
        author: 'Nach Johann Gerhard (Meditationes Sacrae)',
        text: 'Herr Jesus, du sanftmütiger und von Herzen demütiger Heiland! Meine Kräfte sind verzehrt, und die Last des Tages drücket mich nieder. Ich habe keine eigene Stärke mehr, als daß ich zu deiner Einladung fliehe. Nimm meine Müdigkeit an, erquicke Leib und Seele wie eine dürre Erde mit deinem Gnadenregen und laß mich in deiner Güte ausruhen.',
        amen: 'Amen.',
      },
      {
        id: 'muede-2',
        title: 'Kurze Einkehr in der Erschöpfung',
        author: 'Evangelische Gebetsordnung',
        text: 'Vater im Himmel, du schläfst noch schlummerst nicht. Wenn ich nicht mehr weiter kann, so trägst du mich und meine Last. Schenke mir geduldige Stille und neuen Atem durch deinen Heiligen Geist.',
        amen: 'Amen.',
      },
    ],
  },
  {
    id: 'reumuettig',
    label: 'Reumütig & Bußfertig',
    sublabel: 'Sündenbekenntnis und Trost der Vergebung',
    motifKey: 'agnus',
    iconPlate: '/src/assets/images/selk_heilig_kreuz_berlin_wilmersdorf.jpg',
    verseRef: 'Psalm 51,12.19 · Lutherbibel 1912',
    verseText:
      'Schaffe in mir, Gott, ein reines Herz, und gib mir einen neuen, gewissen Geist. Die Opfer, die Gott gefallen, sind ein geängsteter Geist; ein geängstetes und zerschlagenes Herz wirst du, Gott, nicht verachten.',
    prayers: [
      {
        id: 'reumuettig-1',
        title: 'Demütige Beichte vor Gott',
        author: 'Nach Martin Luthers Kleinem Katechismus',
        text: 'Allmächtiger Gott, barmherziger Vater! Ich armer, elender, sündiger Mensch bekenne dir alle meine Sünden und Missetaten, die ich je begangen habe in Gedanken, Worten und Werken, womit ich deine Strafe zeitlich und ewiglich wohl verdienet habe. Sie sind mir aber alle herzlich leid und reuen mich sehr; und ich bitte dich durch deine grundlose Barmherzigkeit und um des unschuldigen, bittern Leidens und Sterbens deines lieben Sohnes Jesu Christi willen: du wollest mir armen sündigen Menschen gnädig und barmherzig sein, alle meine Sünden vergeben und zu meiner Besserung deines Heiligen Geistes Kraft verleihen.',
        amen: 'Amen.',
      },
      {
        id: 'reumuettig-2',
        title: 'Trost der Rechtfertigung allein aus Gnaden',
        author: 'Nach Luthers Vorrede zum Römerbrief',
        text: 'Herr Jesus Christus, meine Gerechtigkeit und mein Friede! Nicht auf meine Werke noch auf meine Reue baue ich mein Vertrauen, sondern allein auf dein heiliges Blut, das für mich vergossen ist. Sprich meiner Seele dein freies Wort zu: „Sei getrost, mein Sohn, deine Sünden sind dir vergeben!“',
        amen: 'Amen.',
      },
    ],
  },
  {
    id: 'friedvoll',
    label: 'Friedvoll & Kontemplativ',
    sublabel: 'Anbetung in der Stille vor Gottes Angesicht',
    motifKey: 'dove',
    iconPlate: '/src/assets/images/selk_st_johannis_bleckmar_ext.jpg',
    verseRef: 'Psalm 62,2 · Lutherbibel 1912',
    verseText:
      'Meine Seele ist stille zu Gott, der mir hilft.',
    prayers: [
      {
        id: 'friedvoll-1',
        title: 'Stilles Verweilen in der Gegenwart Christi',
        author: 'Nach Gerhard Tersteegen / Evangelische Mystik',
        text: 'Heiliger, dreieiniger Gott, vor deinem Thron verstummt der Lärm der Welt. Ich begehre in dieser Stunde nichts, als stille vor dir zu sein, dein Wort in meinem Herzen zu bewegen und mich deiner Gnade zu freuen. Laß mein ganzes Wesen ein Tempel deines Friedens sein.',
        amen: 'Amen.',
      },
      {
        id: 'friedvoll-2',
        title: 'Lobpreis des Schöpfers',
        author: 'Martin Luther · Auslegung des 1. Artikels',
        text: 'Herr Gott, Schöpfer Himmels und der Erden, du erhältst mich reichlich und täglich mit aller Notdurft dieses Leibes und Lebens, aus lauter väterlicher, göttlicher Güte und Barmherzigkeit, ohne all mein Verdienst und Würdigkeit. Des bin ich schuldig, dir zu danken und zu loben und dafür zu dienen und gehorsam zu sein.',
        amen: 'Amen.',
      },
    ],
  },
  {
    id: 'angefochten',
    label: 'In Versuchung & Anfechtung',
    sublabel: 'Geistlicher Kampf, Zweifel und Kraft des Wortes',
    motifKey: 'shield',
    iconPlate: '/src/assets/images/selk_dreieinigkeitskirche_berlin_steglitz.jpg',
    verseRef: 'Epheser 6,16–17 · Lutherbibel 1912',
    verseText:
      'Vor allen Dingen aber ergreifet den Schild des Glaubens, mit welchem ihr auslöschen könnt alle feurigen Pfeile des Bösewichts; und nehmet den Helm des Heils und das Schwert des Geistes, welches ist das Wort Gottes.',
    prayers: [
      {
        id: 'angefochten-1',
        title: 'Gebet in geistlicher Anfechtung',
        author: 'Nach D. Martin Luther (1530, Feste Coburg)',
        text: 'Allmächtiger Gott und Vater unseres Herrn Jesu Christi! Der Widersacher und mein eigenes Fleisch fechten mich hart an und wollen mir deinen gnädigen Trost rauben. Ich rufe zu dir aus der Tiefe: gedenke an die Verheißung meiner Taufe! Du hast mich mit Namen gerufen; ich bin dein. Halte mein Herz fest an deinem klaren Wort und wehre dem Bösen durch die Kraft des Kreuzes Christi.',
        amen: 'Amen.',
      },
      {
        id: 'angefochten-2',
        title: 'Schutzgebet um Standhaftigkeit',
        author: 'Nach Veit Dietrich (1546)',
        text: 'Herr Jesus, du Sieger über Sünde, Tod und Teufel! Stärke meinen schwachen Glauben, wenn Zweifel aufsteigen. Laß mich nicht weichen von dem Evangelium deiner Gnade, sondern durch deine Wahrheit überwinden bis ans selige Ende.',
        amen: 'Amen.',
      },
    ],
  },
  {
    id: 'vor_dem_essen',
    label: 'Vor dem Essen',
    sublabel: 'Tischgebet (Benedicite) vor der Mahlzeit',
    motifKey: 'chalice',
    iconPlate: '/src/assets/images/selk_st_johannes_oberursel.jpg',
    verseRef: 'Psalm 145,15–16 · Lutherbibel 1912',
    verseText:
      'Aller Augen warten auf dich, und du gibst ihnen ihre Speise zu seiner Zeit. Du tust deine Hand auf und erfüllst alles, was lebt, mit Wohlgefallen.',
    prayers: [
      {
        id: 'essen-1',
        title: 'Benedicite · Tischgebet vor dem Essen',
        author: 'D. Martin Luther (Kleiner Katechismus, 1529)',
        text: 'Aller Augen warten auf dich, HERR, und du gibst ihnen ihre Speise zu seiner Zeit; du tust deine milde Hand auf und sättigest alles, was da lebet, mit Wohlgefallen. Herr Gott, himmlischer Vater, segne uns und diese deine Gaben, die wir von deiner milden Güte zu uns nehmen, durch Jesum Christum, unsern Herrn.',
        amen: 'Amen.',
      },
      {
        id: 'essen-2',
        title: 'Kurzes Tischgebet vor der Mahlzeit',
        author: 'Alte evangelische Hausweise',
        text: 'Komm, Herr Jesu, sei unser Gast und segne, was du uns bescheret hast. Laß uns Speis und Trank in Dankbarkeit und zur Stärkung unseres Leibes und Lebens aus deiner väterlichen Hand empfangen.',
        amen: 'Amen.',
      },
    ],
  },
];
