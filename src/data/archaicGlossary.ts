export interface GlossaryEntry {
  stem: string;
  display: string;
  modernDe: string;
  etymologyDe: string;
  en: string;
  note?: string;
}

export const ARCHAIC_GLOSSARY: GlossaryEntry[] = [
  {
    stem: 'herrn',
    display: 'HERRN',
    modernDe: 'Herrn (Gottesname Jahwe)',
    etymologyDe:
      'Althochdeutsch „hēriro“ („der Höhere, Ehrwürdigere“, Komparativ zu „hēr“ = erhaben). In der Lutherbibel 1912 in Großbuchstaben („HERR“) als Übersetzung des hebräischen Gottesnamens JHWH.',
    en: 'the LORD',
    note: 'Lutherbibel rendering of YHWH',
  },
  {
    stem: 'heiland',
    display: 'Heiland',
    modernDe: 'Retter / Erlöser',
    etymologyDe:
      'Althochdeutsch „heilant“ (Partizip zu „heilen“: „der Heilende, Heilbringende“). Bewusste Lehnübersetzung von lat. „salvator“ und griech. „sōtḗr“.',
    en: 'Savior / Redeemer',
  },
  {
    stem: 'seligkeit',
    display: 'Seligkeit',
    modernDe: 'ewiges Heil / Gottesnähe',
    etymologyDe:
      'Zu althochdeutsch „sālig“ („heilvoll, von Gott gesegnet“), verwandt mit „Seele“. Im Bibeldeutsch Ausdruck des endgültigen Heils bei Gott.',
    en: 'salvation, eternal blessedness',
  },
  {
    stem: 'selig',
    display: 'selig',
    modernDe: 'gesegnet / gerettet',
    etymologyDe:
      'Althochdeutsch „sālig“ („beglückt, vom Heil erfüllt“), urverwandt mit gotisch „sēls“ („gütig“). Bezeichnet in der Lutherbibel den Zustand unter Gottes Gnade.',
    en: 'blessed, saved',
  },
  {
    stem: 'barmherzigkeit',
    display: 'Barmherzigkeit',
    modernDe: 'Erbarmen / mitfühlende Liebe',
    etymologyDe:
      'Althochdeutsch „armherzi“, mittelhochdeutsch „barmherzekeit“ — zusammengesetzt aus „erbarmen“ und „Herz“, Lehnbildung zu lat. „misericordia“ („ein Herz für Elende haben“).',
    en: 'mercy, compassion',
  },
  {
    stem: 'gnade',
    display: 'Gnade',
    modernDe: 'unverdiente Güte Gottes',
    etymologyDe:
      'Althochdeutsch „gināda“ („Herabneigung, Hilfe, Gunst“), verwandt mit „neigen“: Gott neigt sich dem Sünder unverdient zu.',
    en: 'grace, unmerited favor',
  },
  {
    stem: 'gnädiglich',
    display: 'gnädiglich',
    modernDe: 'gnädig / voll Güte',
    etymologyDe:
      'Adverbiale Weiterbildung zu „Gnade“ mit der alten Endung „-lich“ (aus ahd. „-līh“ = gleich/beschaffen).',
    en: 'graciously',
  },
  {
    stem: 'buße',
    display: 'Buße',
    modernDe: 'Umkehr des Herzens / Reue',
    etymologyDe:
      'Althochdeutsch „buoza“ („Besserung, Ausbesserung, Wiederherstellung“), verwandt mit „besser“ und „baß“. Luther übersetzt damit griech. „metánoia“ (Umsinnung/Umkehr zu Gott).',
    en: 'repentance, contrition',
  },
  {
    stem: 'reue',
    display: 'Reue',
    modernDe: 'tiefer Schmerz über Schuld',
    etymologyDe:
      'Althochdeutsch „riuwa“ („Kummer, Schmerz, Betrübnis“). Bezeichnet in der Beichte die echte Betrübnis über die eigene Sünde.',
    en: 'contrition, godly sorrow',
  },
  {
    stem: 'demut',
    display: 'Demut',
    modernDe: 'Bescheidenheit und Vertrauen vor Gott',
    etymologyDe:
      'Althochdeutsch „diomuoti“ — aus „dio“ („Diener, Knecht“) und „muot“ („Sinn, Gesinnung“): wörtlich „Gesinnung eines Dienenden“.',
    en: 'humility, lowliness',
  },
  {
    stem: 'fährlichkeit',
    display: 'Fährlichkeit',
    modernDe: 'Gefahr / Bedrohung',
    etymologyDe:
      'Frühneuhochdeutsche Substantivbildung zu „Gefahr“ (ahd. „fāra“ = Nachstellung, Hinterhalt). Im Kleinen Katechismus klassisch erhalten.',
    en: 'peril, danger',
  },
  {
    stem: 'eingebornen',
    display: 'eingebornen',
    modernDe: 'einzigen (vom Vater gezeugten)',
    etymologyDe:
      'Zusammensetzung aus „ein“ (einzig) und dem alten Partizip „geboren“ (zu „gebären/zeugen“); übersetzt griech. „monogenḗs“ (Joh 3,16) — nicht „einheimisch“, sondern „der einzige Sohn“.',
    en: 'only-begotten',
  },
  {
    stem: 'missetat',
    display: 'Missetat',
    modernDe: 'Sünde / schwere Schuld',
    etymologyDe:
      'Althochdeutsch „missitāt“ — aus „missi-“ („verfehlt, verkehrt“, vgl. „misslingen“) und „Tat“: wörtlich eine „verfehlte Tat“ vor Gottes Gebot.',
    en: 'iniquity, transgression',
  },
  {
    stem: 'anfechtung',
    display: 'Anfechtung',
    modernDe: 'geistliche Prüfung / innerer Kampf',
    etymologyDe:
      'Zu „anfechten“ (ahd. „anafehtan“ = bekämpfen, angreifen). Zentraler Begriff Luthers für die Prüfung des Glaubens durch Zweifel und Not (lat. „tentatio“).',
    en: 'spiritual trial, temptation, affliction',
  },
  {
    stem: 'zuversicht',
    display: 'Zuversicht',
    modernDe: 'festes Vertrauen / Hoffnung',
    etymologyDe:
      'Mittelhochdeutsch „zuoversiht“ („Hinblicken auf Hilfe“), zu „zu“ und „sehen“: der feste Blick auf Gottes Verheißung.',
    en: 'confidence, refuge, trust',
  },
  {
    stem: 'vergebung',
    display: 'Vergebung',
    modernDe: 'Erlass der Schuld',
    etymologyDe:
      'Zu „vergeben“ (ahd. „firgeban“ = „weggeben, lossprechen, schenken“); Lehnübersetzung von lat. „remissio“ (Wegsendung der Sünde).',
    en: 'forgiveness, remission',
  },
  {
    stem: 'rechtfertigung',
    display: 'Rechtfertigung',
    modernDe: 'Freispruch vor Gott aus Glauben',
    etymologyDe:
      'Zusammensetzung aus „recht“ und „fertigen“ („bereit machen, als gerecht erklären“), Lehnbildung für lat. „iustificatio“.',
    en: 'justification (before God)',
  },
  {
    stem: 'widersacher',
    display: 'Widersacher',
    modernDe: 'Gegner / Verkläger',
    etymologyDe:
      'Althochdeutsch „widarsahho“ — aus „wider“ (gegen) und „sache“ (Rechtsstreit): der gerichtliche Gegenpart bzw. Verkläger (hebr. „sātān“).',
    en: 'adversary, opponent',
  },
  {
    stem: 'trübsal',
    display: 'Trübsal',
    modernDe: 'schweres Leid / Bedrängnis',
    etymologyDe:
      'Althochdeutsch „truobisāl“ zu „trübe“ (verworren, finster, getrübt) mit der Nachsilbe „-sal“ (Zustand).',
    en: 'tribulation, distress',
  },
  {
    stem: 'güte',
    display: 'Güte',
    modernDe: 'Freundlichkeit / Bundestreue',
    etymologyDe:
      'Althochdeutsch „guotī“ zu „gut“ („passend, vortrefflich, treu“); im Psalter Wiedergabe des hebr. „chesed“ (unverbrüchliche Bundestreue Gottes).',
    en: 'goodness, lovingkindness',
  },
  {
    stem: 'fittichen',
    display: 'Fittichen',
    modernDe: 'Flügeln / Schwingen',
    etymologyDe:
      'Mittelhochdeutsch „vittich“ (zu ahd. „fëdāh“, urverwandt mit „Feder“). Im Psalm 91 Sinnbild für den bergenden Schutz Gottes.',
    en: 'wings, pinions',
  },
  {
    stem: 'stecken',
    display: 'Stecken',
    modernDe: 'Hirtenstock',
    etymologyDe:
      'Althochdeutsch „stecko“ (zu „stechen / feststecken“): ein in den Boden gestoßener Pfahl oder Wander- und Hirtenstab.',
    en: 'rod (shepherd’s staff)',
  },
  {
    stem: 'aue',
    display: 'Aue',
    modernDe: 'wasserreiche, grüne Wiese',
    etymologyDe:
      'Althochdeutsch „ouwa“ („Land am Wasser, Insel“), verwandt mit lat. „aqua“ (Wasser). Bezeichnet fruchtbares Weideland.',
    en: 'green pasture, meadow',
  },
  {
    stem: 'erquicket',
    display: 'erquicket',
    modernDe: 'belebt / erfrischt',
    etymologyDe:
      'Zu althochdeutsch „irquicken“ („wieder lebendig machen“), verwandt mit „keck“ und engl. „quick“ (= lebendig). Wörtlich: „die Seele neu beleben“.',
    en: 'restores, refreshes',
  },
  {
    stem: 'erquicken',
    display: 'erquicken',
    modernDe: 'stärken / neu beleben',
    etymologyDe:
      'Althochdeutsch „irquicken“ — abgeleitet von germ. *kwikwa- („lebendig“): neues Leben einhauchen.',
    en: 'to refresh, give rest',
  },
  {
    stem: 'mangeln',
    display: 'mangeln',
    modernDe: 'fehlen / entbehren',
    etymologyDe:
      'Mittelhochdeutsch „mangeln“ (zu lat. „mancus“ = verstümmelt, unvollständig): es fehlt an nichts.',
    en: 'to lack, be in want',
  },
  {
    stem: 'finstern',
    display: 'finstern',
    modernDe: 'dunklen',
    etymologyDe:
      'Althochdeutsch „finstar“ („dunkel, undurchsichtig“), verwandt mit „Dämmerung“.',
    en: 'dark, shadowy',
  },
  {
    stem: 'niedergefahren',
    display: 'niedergefahren',
    modernDe: 'hinabgestiegen',
    etymologyDe:
      'Zu althochdeutsch „faran“, das früher jede Art der Bewegung (auch Gehen/Steigen) bezeichnete; heute erhalten in „Wallfahrt“, „Vorfahren“.',
    en: 'descended',
  },
  {
    stem: 'aufgefahren',
    display: 'aufgefahren',
    modernDe: 'hinaufgestiegen',
    etymologyDe:
      'Vom alten Verb „fahren“ (= sich bewegen, ziehen); bezeichnet Christi Himmelfahrt in die himmlische Herrlichkeit.',
    en: 'ascended',
  },
  {
    stem: 'dannen',
    display: 'von dannen',
    modernDe: 'von dort / von jenem Ort',
    etymologyDe:
      'Althochdeutsch „danān“ (Ortsadverb „von dort weg“); im Glaubensbekenntnis („von dannen er kommen wird“) bewahrt.',
    en: 'from thence',
  },
  {
    stem: 'gemeine',
    display: 'gemeine',
    modernDe: 'allgemeine / gewöhnliche / Gemeinschaft',
    etymologyDe:
      'Althochdeutsch „gimeini“ („allen gehörend, gemeinsam“), verwandt mit lat. „communis“. Noch ohne die spätere negative Bedeutung.',
    en: 'common, ordinary, general',
  },
  {
    stem: 'notdurft',
    display: 'Notdurft',
    modernDe: 'Lebensbedarf',
    etymologyDe:
      'Althochdeutsch „nōtdurft“ — aus „Not“ und „dürfen“ (im älteren Sinn von „bedürfen, nötig haben“): alles zum Leben Nötige.',
    en: 'daily necessities, what is needed',
  },
  {
    stem: 'verdienst',
    display: 'Verdienst',
    modernDe: 'eigene Leistung / Anspruch',
    etymologyDe:
      'Zu „dienen“ (ahd. „dionōn“): das durch Dienst Erworbene; in der Reformation Abgrenzung zur unverdienten Gnade.',
    en: 'merit, deserving',
  },
  {
    stem: 'würdigkeit',
    display: 'Würdigkeit',
    modernDe: 'Eignung / eigener Wert',
    etymologyDe:
      'Zu „Wert / würdig“ (ahd. „wirdīg“): innere Eignung oder Geltung.',
    en: 'worthiness',
  },
  {
    stem: 'verheißung',
    display: 'Verheißung',
    modernDe: 'verbindliche Zusage Gottes',
    etymologyDe:
      'Zu althochdeutsch „firheizan“ („fein/fest versprechen, zusagen“).',
    en: 'promise',
  },
  {
    stem: 'gewißlich',
    display: 'gewißlich',
    modernDe: 'sicherlich / ohne Zweifel',
    etymologyDe:
      'Zu althochdeutsch „giwis“ („sicher gewusst, feststehend“), verwandt mit „wissen“.',
    en: 'most certainly, surely',
  },
  {
    stem: 'sünder',
    display: 'Sünder',
    modernDe: 'Mensch in Schuld vor Gott',
    etymologyDe:
      'Zu althochdeutsch „sunt(e)a“ („Sünde, Schuld“), möglicherweise verwandt mit „sein / wahr sein“ („der wirklich Schuldige“).',
    en: 'sinner',
  },
  {
    stem: 'erbarme',
    display: 'erbarme',
    modernDe: 'habe Mitleid / schenke Gnade',
    etymologyDe:
      'Althochdeutsch „irbarmēn“ — vermutlich aus „b-arm“ (bei den Armen sein, Mitgefühl haben), Lehnübersetzung zu lat. „misereri“.',
    en: 'have mercy',
  },
  {
    stem: 'erbarm',
    display: 'erbarm',
    modernDe: 'erbarme',
    etymologyDe:
      'Kurzform zu „erbarme“ (ahd. „irbarmēn“ = sich eines Armen annehmen).',
    en: 'have mercy',
  },
  {
    stem: 'unschuldig',
    display: 'unschuldig',
    modernDe: 'ohne Sünde / rein',
    etymologyDe:
      'Mit der Vorsilbe „un-“ zu „Schuld“ (ahd. „sculd“ = Verpflichtung, Vergehen).',
    en: 'innocent, spotless',
  },
  {
    stem: 'geschlachtet',
    display: 'geschlachtet',
    modernDe: 'als Opfer dargebracht',
    etymologyDe:
      'Zu mittelhochdeutsch „slahten“ (zu „schlagen“): biblisch Bezug auf das Passahlamm (Jes 53; 1 Kor 5,7).',
    en: 'slain, sacrificed',
  },
  {
    stem: 'verzagen',
    display: 'verzagen',
    modernDe: 'aufgeben / mutlos werden',
    etymologyDe:
      'Mittelhochdeutsch „verzagen“ (zu „zage“ = feige, zaghaft): allen Mut verlieren.',
    en: 'to despair, lose heart',
  },
  {
    stem: 'zebaoth',
    display: 'Zebaoth',
    modernDe: 'der Heerscharen',
    etymologyDe:
      'Hebräisch „ṣebā’ōṯ“ (Plural von „ṣābā“ = Heer, Schar): Name Gottes als Herr über alle himmlischen Engelheere und die Schöpfung.',
    en: 'of Hosts (armies)',
  },
  {
    stem: 'brünnlein',
    display: 'Brünnlein',
    modernDe: 'kleine Quellen / Bäche',
    etymologyDe:
      'Verkleinerungsform zu „Brunnen“ (ahd. „brunno“ = sprudelnde Quelle), verwandt mit „brennen/wallen“.',
    en: 'streams, little springs',
  },
  {
    stem: 'zween',
    display: 'zween',
    modernDe: 'zwei',
    etymologyDe:
      'Alte männliche Form des Zahlworts „zwei“ (ahd. „zwēne“; weiblich war „zwō“, sächlich „zwei“).',
    en: 'two (archaic masculine)',
  },
  {
    stem: 'etliche',
    display: 'etliche',
    modernDe: 'einige / mehrere',
    etymologyDe:
      'Althochdeutsch „etelīh“ („irgendwelcher, ein gewisser“).',
    en: 'some, several',
  },
  {
    stem: 'sonderlich',
    display: 'sonderlich',
    modernDe: 'besonders / vor allem',
    etymologyDe:
      'Zu „sondern / abgesondert“ (ahd. „suntar“ = für sich allein, besonders).',
    en: 'especially, particularly',
  },
  {
    stem: 'item',
    display: 'Item',
    modernDe: 'ferner / ebenso',
    etymologyDe:
      'Aus dem Lateinischen „item“ („desgleichen, ebenso“), gebräuchlich als Gliederungswort in theologischen Texten des 16. Jahrhunderts.',
    en: 'likewise, furthermore',
  },
  {
    stem: 'fürchten',
    display: 'fürchten',
    modernDe: 'in Ehrfurcht achten',
    etymologyDe:
      'Althochdeutsch „furihten“ (zu „Furcht“). Im Kleinen Katechismus bedeutet „Gott fürchten“ kindliche Ehrfurcht vor der Majestät Gottes.',
    en: 'to fear, hold in reverence',
  },
  {
    stem: 'abgott',
    display: 'Abgott',
    modernDe: 'Götze / falscher Gott',
    etymologyDe:
      'Althochdeutsch „abgot“ (mit trennendem „ab-“ = Abkehr vom wahren Gott): alles, worauf das Herz mehr vertraut als auf Gott.',
    en: 'idol, false god',
  },
  {
    stem: 'hängest',
    display: 'hängest',
    modernDe: 'hängst / dein Herz bindest',
    etymologyDe:
      'Ältere Konjunktiv-/Indikativform von „hängen“ (ahd. „hangēn“).',
    en: 'attach, cling',
  },
  {
    stem: 'verlässest',
    display: 'verlässest',
    modernDe: 'vertraust / dich stützt auf',
    etymologyDe:
      'Zu mittelhochdeutsch „verlāzen“ („sich ganz jemandem überlassen, sich stützen auf“).',
    en: 'rely upon, trust in',
  },
  {
    stem: 'bräutigam',
    display: 'Bräutigam',
    modernDe: 'Verlobter / Ehemann',
    etymologyDe:
      'Althochdeutsch „brūtigomo“ — aus „brūt“ (Braut) und dem alten Wort „gomo“ („Mann“, verwandt mit lat. „homo“ = Mensch/Mann).',
    en: 'bridegroom',
  },
  {
    stem: 'brautring',
    display: 'Brautring',
    modernDe: 'Trauring',
    etymologyDe:
      'Kompositum aus „Braut“ (ahd. „brūt“) und „Ring“: bei Luther Bild für den Bund der Seele mit Christus durch den Glauben.',
    en: 'wedding ring',
  },
  {
    stem: 'wechsel',
    display: 'fröhlicher Wechsel',
    modernDe: 'freudiger Tausch mit Christus',
    etymologyDe:
      'Althochdeutsch „wehsal“ („Tausch, Ablösung“); theologischer Kernbegriff Luthers: Christus tauscht seine Gerechtigkeit gegen unsere Sünde.',
    en: 'joyous exchange (Christ takes our sin, gives His righteousness)',
  },
  {
    stem: 'geschwätz',
    display: 'Geschwätz',
    modernDe: 'leeres Gerede',
    etymologyDe:
      'Sammelbildung zu frühnhd. „schwatzen“ (lautmalend für oberflächliches Reden).',
    en: 'idle chatter',
  },
  {
    stem: 'menschentand',
    display: 'Menschentand',
    modernDe: 'bloße menschliche Erfindung',
    etymologyDe:
      'Aus „Mensch“ und mittelhochdeutsch „tant“ („wertloses Gerede, Spielerei, Trug“).',
    en: 'human fables / doctrines',
  },
  {
    stem: 'ablaß',
    display: 'Ablaß',
    modernDe: 'Erlass zeitlicher Sündenstrafen',
    etymologyDe:
      'Mittelhochdeutsch „abelāz“ (zu „ablassen / erlassen“), Lehnübersetzung von lat. „indulgentia / remissio“.',
    en: 'indulgence',
  },
  {
    stem: 'darben',
    display: 'darben',
    modernDe: 'Mangel leiden / hungern',
    etymologyDe:
      'Althochdeutsch „darbēn“ („entbehren, nötig haben“), urverwandt mit „dürfen“.',
    en: 'to be in want, suffer need',
  },
  {
    stem: 'schatz',
    display: 'Schatz',
    modernDe: 'kostbarer Reichtum',
    etymologyDe:
      'Althochdeutsch „scaz“ (urspr. „Viehbestand, Geldstück, Reichtum“).',
    en: 'treasure',
  },
  {
    stem: 'kleinmütigkeit',
    display: 'Kleinmütigkeit',
    modernDe: 'Mutlosigkeit / Verzagtheit',
    etymologyDe:
      'Lehnübersetzung von lat. „pusillanimitas“ („kleiner Mut / enges Herz“).',
    en: 'faintheartedness, timidity',
  },
  {
    stem: 'zerschlagen',
    display: 'zerschlagen',
    modernDe: 'gebrochen / demütig vor Gott',
    etymologyDe:
      'Zu „schlagen“; im Psalter (Ps 51) Wiedergabe von lat. „cor contritum“ (ein durch Reue zerknirschtes Herz).',
    en: 'broken, contrite',
  },
  {
    stem: 'gemüt',
    display: 'Gemüt',
    modernDe: 'Innerstes der Seele / Herz',
    etymologyDe:
      'Althochdeutsch „gimuoti“ (Sammelbildung zu „Mut“ = Sinn, Geist, Empfinden): Gesamtheit des menschlichen Denkens und Fühlens.',
    en: 'heart, spirit, disposition',
  },
  {
    stem: 'behüte',
    display: 'behüte',
    modernDe: 'bewahre / beschütze',
    etymologyDe:
      'Zu althochdeutsch „huoten“ („achthaben, schützen“), verwandt mit „Hut“ (Obhut).',
    en: 'keep, guard, preserve',
  },
  {
    stem: 'behütet',
    display: 'behütet',
    modernDe: 'beschützt / bewahrt',
    etymologyDe:
      'Partizip zu „behüten“ (ahd. „bihuoten“ = unter schützende Aufsicht nehmen).',
    en: 'kept, protected',
  },
  {
    stem: 'schlummert',
    display: 'schlummert',
    modernDe: 'döst / schläft ein wenig',
    etymologyDe:
      'Spätmittelhochdeutsch „slummern“ (Verwandtschaft mit „schlaff / schleichen“): ein leiser Schlaf, den Gottes Wachen nicht kennt (Ps 121).',
    en: 'slumbers',
  },
  {
    stem: 'gleiten',
    display: 'gleiten',
    modernDe: 'ausrutschen / wanken',
    etymologyDe:
      'Althochdeutsch „glītan“ („ausrutschen, sanft rutschen“); in Ps 121 Zeichen für festes Gehen ohne Sturz.',
    en: 'to slip, stumble',
  },
  {
    stem: 'hüter',
    display: 'Hüter',
    modernDe: 'Wächter / Beschützer',
    etymologyDe:
      'Althochdeutsch „huotāri“ zu „huota“ (Wache, Obhut).',
    en: 'keeper, guardian',
  },
  {
    stem: 'harren',
    display: 'harren',
    modernDe: 'geduldig und hoffend warten',
    etymologyDe:
      'Mittelhochdeutsch „harren“ (Verwandtschaft mit „hart / fest“): standhaft und voller Hoffnung auf Gottes Hilfe warten.',
    en: 'to wait patiently, hope in',
  },
  {
    stem: 'unvermögenden',
    display: 'Unvermögenden',
    modernDe: 'Kraftlosen / Ohnmächtigen',
    etymologyDe:
      'Verneintes Partizip zu „vermögen“ (ahd. „magan“ = Kraft haben, können): Menschen ohne eigene Kraft (Jes 40,29).',
    en: 'those who have no strength',
  },
  {
    stem: 'verklärt',
    display: 'verklärt',
    modernDe: 'leuchtend verwandelt',
    etymologyDe:
      'Mittelhochdeutsch „verklæren“ (zu „klar“ = hell, leuchtend): von himmlischem Glanz durchstrahlt.',
    en: 'transfigured',
  },
  {
    stem: 'geißelung',
    display: 'Geißelung',
    modernDe: 'Auspeitschung',
    etymologyDe:
      'Zu althochdeutsch „geisala“ („Peitsche, Rute“).',
    en: 'the Scourging',
  },
  {
    stem: 'auferstehung',
    display: 'Auferstehung',
    modernDe: 'Erweckung von den Toten',
    etymologyDe:
      'Zu „auf“ und „erstehen“ (ahd. „irstān“ = aufstehen, sich erheben), Lehnbildung für griech. „anástasis“.',
    en: 'Resurrection',
  },
  {
    stem: 'himmelfahrt',
    display: 'Himmelfahrt',
    modernDe: 'Aufnahme Christi in den Himmel',
    etymologyDe:
      'Zusammensetzung aus „Himmel“ und „Fahrt“ (im alten Wortsinn „Reise, Gang, Zug“).',
    en: 'Ascension',
  },
  {
    stem: 'ausgießung',
    display: 'Ausgießung',
    modernDe: 'Sendung des Heiligen Geistes',
    etymologyDe:
      'Biblische Lehnübersetzung nach Joel 3 / Apg 2 („ausgießen wie lebendiges Wasser“).',
    en: 'Descent / Outpouring',
  },
  {
    stem: 'abendmahl',
    display: 'Abendmahl',
    modernDe: 'Sakrament des Altars / Herrenmahl',
    etymologyDe:
      'Aus „Abend“ und „Mahl“ (ahd. „māl“ = festgelegte Zeit, dann Essenszeit): von Luther gewählte Verdeutschung von „Cena Domini“.',
    en: 'the Lord’s Supper, Holy Communion',
  },
  {
    stem: 'geheimnisse',
    display: 'Geheimnisse',
    modernDe: 'Glaubensgeheimnisse',
    etymologyDe:
      'Zu „heim“ (im Sinne des Verborgenen, Vertrauten): Wiedergabe des griech. „mystḗrion“ (von Gott offenbartes Heilsgeheimnis).',
    en: 'Mysteries (of Christ’s life)',
  },
  {
    stem: 'gesätz',
    display: 'Gesätz',
    modernDe: 'Gebetsabschnitt (10 Perlen)',
    etymologyDe:
      'Mittelhochdeutsch „gesetze“ (zu „setzen“): ein „gesetzter“, abgegrenzter Abschnitt oder Strophe eines Gebets.',
    en: 'decade (of the rosary)',
  },
  {
    stem: 'schuldigern',
    display: 'Schuldigern',
    modernDe: 'Menschen, die an uns schuldig wurden',
    etymologyDe:
      'Zu „Schuld“ (ahd. „sculd“ = Verpflichtung, Verfehlung): im Vaterunser Übersetzung von griech. „opheilétēs“.',
    en: 'debtors / those who trespass against us',
  },
  {
    stem: 'übel',
    display: 'Übel',
    modernDe: 'das Böse / Unheil',
    etymologyDe:
      'Althochdeutsch „ubil“ („böse, schlimm, unheilvoll“); in der siebten Vaterunserbitte nach Luther „alles Böse an Leib und Seele“.',
    en: 'evil, harm',
  },
  {
    stem: 'herrlichkeit',
    display: 'Herrlichkeit',
    modernDe: 'strahlende Majestät Gottes',
    etymologyDe:
      'Zu „herrlich“ (ahd. „hērlīh“ = erhaben, vornehm): von Luther genutztes Wort für griech. „dóxa“ und hebr. „kābōd“.',
    en: 'glory',
  },
  {
    stem: 'ewigkeit',
    display: 'Ewigkeit',
    modernDe: 'unendliche Zeit bei Gott',
    etymologyDe:
      'Zu althochdeutsch „ēwa“ („lange Zeit, unendliche Dauer, Gesetz“), verwandt mit lat. „aevum“.',
    en: 'eternity, forever',
  },
  {
    stem: 'knecht',
    display: 'Knecht',
    modernDe: 'Diener',
    etymologyDe:
      'Althochdeutsch „kneht“ („Knabe, Jüngling, Gefolgsmann, Diener“): noch nicht abwertend, sondern Ausdruck treuer Dienstbereitschaft.',
    en: 'servant, bondservant',
  },
  {
    stem: 'fromm',
    display: 'fromm',
    modernDe: 'rechtschaffen / gottesfürchtig',
    etymologyDe:
      'Althochdeutsch „fruma“ („Nutzen, Tüchtigkeit“); mittelhochdeutsch „vrum“ bedeutete „tüchtig, brav, rechtschaffen“.',
    en: 'righteous, devout, godly',
  },
  {
    stem: 'pfarrherren',
    display: 'Pfarrherren',
    modernDe: 'Pastoren / Gemeindeleiter',
    etymologyDe:
      'Aus „Pfarre“ (über lat. „parochia“ aus griech. „paroikía“ = Nachbarschaft/Gemeinde) und „Herr“.',
    en: 'pastors, parish ministers',
  },
  {
    stem: 'absolution',
    display: 'Absolution',
    modernDe: 'Zuspruch der Sündenvergebung',
    etymologyDe:
      'Lateinisch „absolutio“ („Lossprechung“ von „ab-solvere“ = losbinden, befreien).',
    en: 'absolution, declaration of forgiveness',
  },
  {
    stem: 'verstockung',
    display: 'Verstockung',
    modernDe: 'Herzenshärte / Starrsinn',
    etymologyDe:
      'Zu „Stock“ (starr wie ein Baumstamm/Stock werden): Unzugänglichkeit gegenüber Gottes Wort.',
    en: 'hardening of heart',
  },
  {
    stem: 'brünstig',
    display: 'brünstig',
    modernDe: 'eifrig / von Herzen glühend',
    etymologyDe:
      'Zu mittelhochdeutsch „brunst“ (das Brennen, Glut, zu „brennen“): im älteren Deutsch rein geistlich für „feurige Liebe und Eifer im Gebet“.',
    en: 'fervent, earnest',
  },
  {
    stem: 'geneiget',
    display: 'geneiget',
    modernDe: 'zu Ende gegangen / sich gesenkt',
    etymologyDe:
      'Zu althochdeutsch „hnīgan“ („sich senken“): der Tag senkt sich dem Abend zu (Lk 24,29).',
    en: 'far spent, declining',
  },
  {
    stem: 'rauchopfer',
    display: 'Rauchopfer',
    modernDe: 'Weihrauchopfer',
    etymologyDe:
      'Aus „Rauch“ und „Opfer“ (lat. „offerre“ = darbringen): in Ps 141 Sinnbild für das zu Gott aufsteigende Abendgebet.',
    en: 'incense offering',
  },
  {
    stem: 'stachel',
    display: 'Stachel',
    modernDe: 'Dorn / tödlicher Dorn',
    etymologyDe:
      'Althochdeutsch „stahhal“ (zu „stechen“); in 1 Kor 15 („Tod, wo ist dein Stachel?“) Übersetzung von griech. „kéntron“.',
    en: 'sting',
  },
  {
    stem: 'pfingsten',
    display: 'Pfingsten',
    modernDe: 'Fest des Heiligen Geistes',
    etymologyDe:
      'Über gotisch/althochdeutsch aus griech. „pentēkostḗ (hēméra)“ = „der fünfzigste (Tag)“ nach Ostern.',
    en: 'Pentecost',
  },
  {
    stem: 'ostern',
    display: 'Ostern',
    modernDe: 'Fest der Auferstehung Christi',
    etymologyDe:
      'Althochdeutsch „ōstarūn“ (Plural zu germ. *austra- = „Morgenröte, Osten“, wo die Sonne aufgeht — Symbol des auferstandenen Christus).',
    en: 'Easter',
  },
  {
    stem: 'advent',
    display: 'Advent',
    modernDe: 'Ankunft des Herrn',
    etymologyDe:
      'Lateinisch „adventus (Domini)“ = „Ankunft / feierlicher Einzug (des Königs)“.',
    en: 'Advent',
  },
  {
    stem: 'evangelium',
    display: 'Evangelium',
    modernDe: 'Frohe Botschaft von Christus',
    etymologyDe:
      'Griechisch „euangélion“ — aus „eu“ (gut, froh) und „ángelos“ (Bote): die gute Sieges- und Freudenbotschaft.',
    en: 'Gospel',
  },
  {
    stem: 'sakrament',
    display: 'Sakrament',
    modernDe: 'Heilige Stiftung Christi mit Wort und Zeichen',
    etymologyDe:
      'Lateinisch „sacramentum“ (urspr. „heiliger Fahneneid / Weihe“, in der Kirche Übersetzung von griech. „mystḗrion“).',
    en: 'Sacrament',
  },
  {
    stem: 'amen',
    display: 'Amen',
    modernDe: 'So soll es geschehen / Gewißlich',
    etymologyDe:
      'Hebräisch „’āmēn“ (Wurzel ’mn = fest, treu, zuverlässig sein). Luther übersetzt im Kleinen Katechismus: „Das heißt: Ja, ja, es soll also geschehen.“',
    en: 'Amen',
  },
  {
    stem: 'halleluja',
    display: 'Halleluja',
    modernDe: 'Lobet den HERRN!',
    etymologyDe:
      'Hebräisch „haləlū-Jāh“ — Aufforderung „Lobet“ („haləlū“) und Kurzform des Gottesnamens „Jah(we)“.',
    en: 'Hallelujah',
  },
  {
    stem: 'kyrie',
    display: 'Kyrie',
    modernDe: 'Herr (erbarme dich)',
    etymologyDe:
      'Griechisch „Kýrie“ (Vokativ von „kýrios“ = Herr, Gebieter); in der Septuaginta Übersetzung des Gottesnamens JHWH.',
    en: 'Lord',
  },
  {
    stem: 'lamm',
    display: 'Lamm Gottes',
    modernDe: 'Christus als Opferlamm',
    etymologyDe:
      'Althochdeutsch „lamb“; lateinisch „Agnus Dei“ (Joh 1,29) — Verweis auf das Passahlamm, dessen Blut vor dem Tod rettet.',
    en: 'Lamb of God (Agnus Dei)',
  },
];

const GLOSSARY_MAP = new Map<string, GlossaryEntry>();
for (const entry of ARCHAIC_GLOSSARY) {
  GLOSSARY_MAP.set(entry.stem.toLowerCase(), entry);
}

export function lookupWordGloss(rawWord: string): GlossaryEntry | null {
  const cleaned = rawWord.replace(/[.,;:!?„“‚‘"()[\]—–…✠]/g, '').toLowerCase();
  if (!cleaned || cleaned.length < 3) return null;

  const exact = GLOSSARY_MAP.get(cleaned);
  if (exact) return exact;

  for (const entry of ARCHAIC_GLOSSARY) {
    if (cleaned.startsWith(entry.stem) && cleaned.length - entry.stem.length <= 3) {
      return entry;
    }
  }
  return null;
}
