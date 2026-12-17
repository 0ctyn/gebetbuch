export type LiturgicalSeason = {
  name: string;
  latin: string;
  colorName: string;
  accentHex: string;
  weeklyVerse: string;
  weeklyRef: string;
};

export interface OfficeHour {
  id: 'matutin' | 'sext' | 'vesper' | 'komplet';
  title: string;
  latinTitle: string;
  timeRange: string;
  startHour: number;
  endHour: number;
  openingVersicle: {
    leader: string;
    response: string;
  };
  psalm: {
    number: string;
    title: string;
    verses: string[];
  };
  reading: {
    reference: string;
    text: string;
  };
  canticle: {
    title: string;
    latin: string;
    reference: string;
    text: string[];
  };
  lutherPrayer: {
    title: string;
    source: string;
    text: string;
  };
  collect: string;
  blessing: string;
}

export const APOSTLES_CREED_DE = `Ich glaube an Gott, den Vater, den Allmächtigen, den Schöpfer des Himmels und der Erde.

Und an Jesus Christus, seinen eingebornen Sohn, unsern Herrn, der empfangen ist vom Heiligen Geist, geboren von der Jungfrau Maria, gelitten unter Pontius Pilatus, gekreuzigt, gestorben und begraben, niedergefahren zur Hölle, am dritten Tage auferstanden von den Toten, aufgefahren gen Himmel, sitzend zur Rechten Gottes, des allmächtigen Vaters, von dannen er kommen wird, zu richten die Lebendigen und die Toten.

Ich glaube an den Heiligen Geist, eine heilige christliche Kirche, die Gemeinschaft der Heiligen, Vergebung der Sünden, Auferstehung des Fleisches und ein ewiges Leben. Amen.`;

export const LORDS_PRAYER_LUTHER_1912 = `Vater unser im Himmel! Dein Name werde geheiliget. Dein Reich komme. Dein Wille geschehe auf Erden wie im Himmel. Unser täglich Brot gib uns heute. Und vergib uns unsere Schuld, wie wir vergeben unsern Schuldigern. Und führe uns nicht in Versuchung, sondern erlöse uns von dem Übel. Denn dein ist das Reich und die Kraft und die Herrlichkeit in Ewigkeit. Amen.`;

export const GLORIA_PATRI_DE = `Ehre sei dem Vater und dem Sohn und dem Heiligen Geist, wie es war im Anfang, jetzt und immerdar, und von Ewigkeit zu Ewigkeit. Amen.`;

export const OFFICE_HOURS: OfficeHour[] = [
  {
    id: 'matutin',
    title: 'Morgensegen',
    latinTitle: 'Matutin · Laudes',
    timeRange: '04:00 – 10:59 Uhr',
    startHour: 4,
    endHour: 11,
    openingVersicle: {
      leader: 'Herr, tue meine Lippen auf,',
      response: 'daß mein Mund deinen Ruhm verkündige. (Psalm 51,17)',
    },
    psalm: {
      number: 'Psalm 121',
      title: 'Der Hüter Israels (Lutherbibel 1912)',
      verses: [
        '1 Ich hebe meine Augen auf zu den Bergen, von welchen mir Hilfe kommt.',
        '2 Meine Hilfe kommt von dem HERRN, der Himmel und Erde gemacht hat.',
        '3 Er wird deinen Fuß nicht gleiten lassen; und der dich behütet, schläft nicht.',
        '4 Siehe, der Hüter Israels schläft noch schlummert nicht.',
        '5 Der HERR behütet dich; der HERR ist dein Schatten über deiner rechten Hand,',
        '6 daß dich des Tages die Sonne nicht steche noch der Mond des Nachts.',
        '7 Der HERR behüte dich vor allem Übel, er behüte deine Seele.',
        '8 Der HERR behüte deinen Ausgang und Eingang von nun an bis in Ewigkeit.',
      ],
    },
    reading: {
      reference: 'Klagelieder 3,22–24 · Lutherbibel 1912',
      text: 'Die Güte des HERRN ist’s, daß wir nicht gar aus sind; seine Barmherzigkeit hat noch kein Ende, sondern sie ist alle Morgen neu, und deine Treue ist groß. Der HERR ist mein Teil, spricht meine Seele; darum will ich auf ihn hoffen.',
    },
    canticle: {
      title: 'Benedictus · Lobgesang des Zacharias',
      latin: 'Canticum Zachariae',
      reference: 'Lukas 1,68–79 · Lutherbibel 1912',
      text: [
        'Gelobet sei der HERR, der Gott Israels! Denn er hat besucht und erlöset sein Volk,',
        'und hat uns aufgerichtet ein Horn des Heils in dem Hause seines Dieners David,',
        'daß wir, errettet aus der Hand unsrer Feinde, ihm dieneten ohne Furcht unser Leben lang in Heiligkeit und Gerechtigkeit, die ihm gefällig ist.',
        'Durch die herzliche Barmherzigkeit unsers Gottes, durch welche uns besucht hat der Aufgang aus der Höhe,',
        'auf daß er erscheine denen, die da sitzen in Finsternis und Schatten des Todes, und richte unsre Füße auf den Weg des Friedens.',
      ],
    },
    lutherPrayer: {
      title: 'D. Martin Luthers Morgensegen',
      source: 'Der Kleine Katechismus (1529)',
      text: 'Ich danke dir, mein himmlischer Vater, durch Jesum Christum, deinen lieben Sohn, daß du mich diese Nacht vor allem Schaden und Gefahr behütet hast, und bitte dich, du wollest mich diesen Tag auch behüten vor Sünden und allem Übel, daß dir all mein Tun und Leben gefalle. Denn ich befehle mich, meinen Leib und Seele und alles in deine Hände. Dein heiliger Engel sei mit mir, daß der böse Feind keine Macht an mir finde. Amen.',
    },
    collect:
      'Allmächtiger, ewiger Gott, der du uns bis zu dem Anfang dieses Tages gnädiglich gebracht hast: erhalte uns heute durch deine Kraft, daß wir in keine Sünde fallen, sondern alle unsere Worte, Gedanken und Werke dahin gerichtet seien, deinen heiligen Willen zu tun; durch Jesum Christum, deinen Sohn, unsern Herrn. Amen.',
    blessing:
      'Der HERR segne dich und behüte dich; der HERR lasse sein Angesicht leuchten über dir und sei dir gnädig; der HERR hebe sein Angesicht über dich und gebe dir Frieden. Amen. (4. Mose 6,24–26)',
  },
  {
    id: 'sext',
    title: 'Mittagsgebet',
    latinTitle: 'Sext · Hora Sexta',
    timeRange: '11:00 – 15:59 Uhr',
    startHour: 11,
    endHour: 16,
    openingVersicle: {
      leader: 'Gott, merke auf meine Hilfe;',
      response: 'HERR, eile, mir zu helfen! (Psalm 70,2)',
    },
    psalm: {
      number: 'Psalm 46',
      title: 'Ein feste Burg ist unser Gott (Lutherbibel 1912)',
      verses: [
        '2 Gott ist unsre Zuversicht und Stärke, eine Hilfe in den großen Nöten, die uns getroffen haben.',
        '3 Darum fürchten wir uns nicht, wenngleich die Welt unterginge und die Berge mitten ins Meer sänken,',
        '4 wenngleich das Meer wütete und wallte und von seinem Ungestüm die Berge einfielen.',
        '5 Dennoch soll die Stadt Gottes fein lustig bleiben mit ihren Brünnlein, da die heiligen Wohnungen des Höchsten sind.',
        '6 Gott ist bei ihr darinnen, darum wird sie wohl bleiben; Gott hilft ihr früh am Morgen.',
        '8 Der HERR Zebaoth ist mit uns; der Gott Jakobs ist unser Schutz.',
        '11 Seid stille und erkennet, daß ich Gott bin! Ich will Ehre einlegen unter den Heiden, ich will Ehre einlegen auf Erden.',
      ],
    },
    reading: {
      reference: 'Jesaja 40,29–31 · Lutherbibel 1912',
      text: 'Er gibt dem Müden Kraft und Stärke genug dem Unvermögenden. Die Knaben werden müde und matt, und die Jünglinge fallen; aber die auf den HERRN harren, kriegen neue Kraft, daß sie auffahren mit Flügeln wie Adler, daß sie laufen und nicht matt werden, daß sie wandeln und nicht müde werden.',
    },
    canticle: {
      title: 'Agnus Dei · Das Lamm Gottes',
      latin: 'Agnus Dei',
      reference: 'Johannes 1,29 · Kirchenlied (Nikolaus Decius 1522)',
      text: [
        'O Lamm Gottes, unschuldig am Stamm des Kreuzes geschlachtet,',
        'allzeit erfunden geduldig, wiewohl du warest verachtet.',
        'All Sünd hast du getragen, sonst müßten wir verzagen.',
        'Erbarm dich unser, o Jesu! Gib uns deinen Frieden, o Jesu!',
      ],
    },
    lutherPrayer: {
      title: 'Gebet um Beständigkeit am Mittag',
      source: 'Nach Martin Luthers Betbüchlein (1522)',
      text: 'Herr Jesu Christe, du wahrer Mittler und ewiger Hoherpriester, zur sechsten Stunde bist du um unsertwillen ans Kreuz geheftet worden: erleuchte unser Gemüt mitten in der Arbeit dieses Tages, stärke die Schwachen, tröste die Betrübten und bewahre unser Herz in deinem Frieden, bis die Schatten des Abends fallen. Amen.',
    },
    collect:
      'Barmherziger Gott, du hast die Hitze des Tages durch das Kreuz deines lieben Sohnes geheiligt: verleihe uns mitten in aller Mühe und Unruhe dieses Lebens ein stilles, getrostes Herz, das allein auf deine Gnade baut. Amen.',
    blessing:
      'Der Friede Gottes, welcher höher ist denn alle Vernunft, bewahre eure Herzen und Sinne in Christo Jesu. Amen. (Philipper 4,7)',
  },
  {
    id: 'vesper',
    title: 'Abendsegen',
    latinTitle: 'Vesper · Hesperus',
    timeRange: '16:00 – 20:59 Uhr',
    startHour: 16,
    endHour: 21,
    openingVersicle: {
      leader: 'Mein Gebet müsse vor dir taugen wie ein Rauchopfer,',
      response: 'mein Händeaufheben wie ein Abendopfer. (Psalm 141,2)',
    },
    psalm: {
      number: 'Psalm 23',
      title: 'Der gute Hirte (Lutherbibel 1912)',
      verses: [
        '1 Der HERR ist mein Hirte; mir wird nichts mangeln.',
        '2 Er weidet mich auf einer grünen Aue und führet mich zum frischen Wasser.',
        '3 Er erquicket meine Seele; er führet mich auf rechter Straße um seines Namens willen.',
        '4 Und ob ich schon wanderte im finstern Tal, fürchte ich kein Unglück; denn du bist bei mir, dein Stecken und Stab trösten mich.',
        '5 Du bereitest vor mir einen Tisch im Angesicht meiner Feinde. Du salbest mein Haupt mit Öl und schenkest mir voll ein.',
        '6 Gutes und Barmherzigkeit werden mir folgen mein Leben lang, und ich werde bleiben im Hause des HERRN immerdar.',
      ],
    },
    reading: {
      reference: 'Lukas 24,29 · Lutherbibel 1912',
      text: 'Bleibe bei uns; denn es will Abend werden, und der Tag hat sich geneiget. Und er ging hinein, bei ihnen zu bleiben.',
    },
    canticle: {
      title: 'Te Deum Laudamus · Herr Gott, dich loben wir',
      latin: 'Hymnus Ambrosianus (Martin Luther 1529)',
      reference: 'Altkirchlicher Lobgesang · Deutsch von D. Martin Luther',
      text: [
        'Herr Gott, dich loben wir; Herr, wir danken dir. Dich, Vater in Ewigkeit, ehret die Welt weit und breit.',
        'All Engel und Himmelsheer, und was dienet deiner Ehr, auch Cherubim und Seraphim singen immer mit hoher Stimm:',
        'Heilig ist unser Gott, heilig ist unser Gott, heilig ist unser Gott, der Herre Zebaoth!',
        'Dein göttlich Macht und Herrlichkeit geht über Himmel und Erden weit. Du König der Ehren, Jesu Christ, Gott Vaters ewger Sohn du bist.',
        'Hilf deinem Volk, Herr Jesu Christ, und segne, das dein Erbteil ist. Auf dich hoffen wir, lieber Herr; in Schanden laß uns nimmermehr!',
      ],
    },
    lutherPrayer: {
      title: 'Gebet bei sinkendem Licht',
      source: 'Evangelisches Kirchengesangbuch & Alt-Lutherische Liturgie',
      text: 'Herr, bleibe bei uns, denn es will Abend werden und der Tag hat sich geneiget. Vertreibe die Finsternis unserer Herzen durch das helle Licht deines Wortes. Vergib uns, was wir diesen Tag an dir und unserm Nächsten gesündigt haben, und laß uns deine Gnade am Abend unseres Lebens nicht entzogen werden. Amen.',
    },
    collect:
      'Herr Gott, der du uns heilige Gedanken, rechten Rat und gute Werke gibst: verleihe deinen Dienern den Frieden, den die Welt nicht geben kann, auf daß unsere Herzen deinen Geboten ergeben seien und wir vor Furcht vor den Feinden sicher in deinem Schutze ruhen; durch Jesum Christum, unsern Herrn. Amen.',
    blessing:
      'Die Gnade unsers Herrn Jesu Christi und die Liebe Gottes und die Gemeinschaft des Heiligen Geistes sei mit euch allen! Amen. (2. Korinther 13,13)',
  },
  {
    id: 'komplet',
    title: 'Nachtgebet',
    latinTitle: 'Komplet · Completorium',
    timeRange: '21:00 – 03:59 Uhr',
    startHour: 21,
    endHour: 4,
    openingVersicle: {
      leader: 'Unsere Hilfe steht im Namen des HERRN,',
      response: 'der Himmel und Erde gemacht hat. (Psalm 124,8)',
    },
    psalm: {
      number: 'Psalm 91',
      title: 'Unter dem Schirm des Höchsten (Lutherbibel 1912)',
      verses: [
        '1 Wer unter dem Schirm des Höchsten sitzt und unter dem Schatten des Allmächtigen bleibt,',
        '2 der spricht zu dem HERRN: Meine Zuversicht und meine Burg, mein Gott, auf den ich hoffe.',
        '4 Er wird dich mit seinen Fittichen decken, und deine Zuversicht wird sein unter seinen Flügeln. Seine Wahrheit ist Schirm und Schild,',
        '5 daß du nicht erschrecken müssest vor dem Grauen der Nacht, vor den Pfeilen, die des Tages fliegen,',
        '11 Denn er hat seinen Engeln befohlen über dir, daß sie dich behüten auf allen deinen Wegen.',
      ],
    },
    reading: {
      reference: '1. Petrus 5,8–9 · Lutherbibel 1912',
      text: 'Seid nüchtern und wachet; denn euer Widersacher, der Teufel, geht umher wie ein brüllender Löwe und sucht, welchen er verschlinge. Dem widerstehet, fest im Glauben.',
    },
    canticle: {
      title: 'Nunc Dimittis · Lobgesang des Simeon',
      latin: 'Canticum Simeonis',
      reference: 'Lukas 2,29–32 · Lutherbibel 1912',
      text: [
        'HERR, nun lässest du deinen Diener in Frieden fahren, wie du gesagt hast;',
        'denn meine Augen haben deinen Heiland gesehen,',
        'welchen du bereitet hast vor allen Völkern,',
        'ein Licht, zu erleuchten die Heiden, und zum Preis deines Volks Israel.',
      ],
    },
    lutherPrayer: {
      title: 'D. Martin Luthers Abendsegen',
      source: 'Der Kleine Katechismus (1529)',
      text: 'Ich danke dir, mein himmlischer Vater, durch Jesum Christum, deinen lieben Sohn, daß du mich diesen Tag gnädiglich behütet hast, und bitte dich, du wollest mir vergeben alle meine Sünde, wo ich unrecht getan habe, und mich diese Nacht auch gnädiglich behüten. Denn ich befehle mich, meinen Leib und Seele und alles in deine Hände. Dein heiliger Engel sei mit mir, daß der böse Feind keine Macht an mir finde. Amen.',
    },
    collect:
      'Besuche, wir bitten dich, o HERR, diese Wohnung und treibe fern von ihr alle Nachstellungen des Feindes; deine heiligen Engel mögen darin wohnen, um uns im Frieden zu bewahren, und dein Segen sei allezeit über uns; durch Jesum Christum, unsern Herrn. Amen.',
    blessing:
      'Ich liege und schlafe ganz mit Frieden; denn allein du, HERR, hilfst mir, daß ich sicher wohne. Amen. (Psalm 4,9)',
  },
];

export function getCurrentOfficeHour(date = new Date()): OfficeHour['id'] {
  const h = date.getHours();
  if (h >= 4 && h < 11) return 'matutin';
  if (h >= 11 && h < 16) return 'sext';
  if (h >= 16 && h < 21) return 'vesper';
  return 'komplet';
}

export function getLiturgicalSeason(date = new Date()): LiturgicalSeason {
  const month = date.getMonth() + 1;
  const day = date.getDate();

  // Advent (approx Nov 27 - Dec 24)
  if ((month === 11 && day >= 27) || (month === 12 && day <= 24)) {
    return {
      name: 'Adventszeit',
      latin: 'Tempus Adventus',
      colorName: 'Violett',
      accentHex: '#6E3B7B',
      weeklyVerse:
        'Siehe, dein König kommt zu dir, ein Gerechter und ein Helfer.',
      weeklyRef: 'Sacharja 9,9 · Lutherbibel 1912',
    };
  }
  // Weihnachtszeit (Dec 25 - Jan 5)
  if ((month === 12 && day >= 25) || (month === 1 && day <= 5)) {
    return {
      name: 'Weihnachtszeit',
      latin: 'Tempus Nativitatis',
      colorName: 'Weiß & Gold',
      accentHex: '#C9A24D',
      weeklyVerse:
        'Das Wort ward Fleisch und wohnete unter uns, und wir sahen seine Herrlichkeit.',
      weeklyRef: 'Johannes 1,14 · Lutherbibel 1912',
    };
  }
  // Passionszeit (approx Feb 18 - Mar 31)
  if ((month === 2 && day >= 18) || month === 3) {
    return {
      name: 'Passionszeit',
      latin: 'Tempus Passionis',
      colorName: 'Violett / Schwarz',
      accentHex: '#7A2838',
      weeklyVerse:
        'Fürwahr, er trug unsre Krankheit und lud auf sich unsre Schmerzen.',
      weeklyRef: 'Jesaja 53,4 · Lutherbibel 1912',
    };
  }
  // Osterzeit (April - May 20)
  if (month === 4 || (month === 5 && day <= 20)) {
    return {
      name: 'Osterzeit',
      latin: 'Tempus Paschale',
      colorName: 'Weiß & Gold',
      accentHex: '#C9A24D',
      weeklyVerse:
        'Christus spricht: Ich war tot, und siehe, ich bin lebendig von Ewigkeit zu Ewigkeit.',
      weeklyRef: 'Offenbarung 1,18 · Lutherbibel 1912',
    };
  }
  // Default Trinitatiszeit
  return {
    name: 'Trinitatiszeit',
    latin: 'Tempus post Trinitatem',
    colorName: 'Grün',
    accentHex: '#3B6E4C',
    weeklyVerse:
      'Denn aus Gnaden seid ihr selig geworden durch den Glauben, und das nicht aus euch: Gottes Gabe ist es.',
    weeklyRef: 'Epheser 2,8 · Lutherbibel 1912',
  };
}
