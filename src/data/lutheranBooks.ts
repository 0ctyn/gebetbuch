import { WoodcutMotifKey } from '../components/GothicMotifs';

export interface BookChapter {
  id: string;
  number: string;
  title: string;
  subtitle?: string;
  paragraphs: string[];
  keyQuote?: string;
}

export interface LutheranBook {
  id: string;
  title: string;
  shortTitle: string;
  year: string;
  author: string;
  latinSubtitle: string;
  motif: WoodcutMotifKey;
  summary: string;
  chapters: BookChapter[];
}

export const LUTHERAN_BOOKS: LutheranBook[] = [
  {
    id: 'kleiner-katechismus',
    title: 'Der Kleine Katechismus',
    shortTitle: 'Kleiner Katechismus',
    year: '1529',
    author: 'D. Martin Luther',
    latinSubtitle: 'Enchiridion · Für gemeine Pfarrherren und Prediger',
    motif: 'rose',
    summary:
      'Das Grundbuch des lutherischen Glaubens für Hausandacht und Unterweisung: Die Zehn Gebote, das Glaubensbekenntnis, das Vaterunser, Taufe, Beichte und Abendmahl.',
    chapters: [
      {
        id: 'kk-vorrede',
        number: 'Vorrede',
        title: 'Vorrede D. Martin Luthers',
        subtitle: 'Warum der Katechismus im Haus getrieben werden soll',
        keyQuote:
          'Darum bitte ich um Gottes willen euch alle, meine lieben Herren und Brüder, die ihr Pfarrherren oder Prediger seid, wollet euch eures Amts von Herzen annehmen.',
        paragraphs: [
          'Martinus Luther allen treuen, frommen Pfarrherren und Predigern Gnade, Barmherzigkeit und Friede in Jesu Christo, unserm Herrn.',
          'Diesen Katechismus oder christliche Lehre in solche kleine, schlechte, einfältige Form zu stellen, hat mich gezwungen und gedrungen die klägliche, elende Not, so ich neulich erfahren habe, da ich auch ein Visitator war. Hilf, lieber Gott, wie manchen Jammer habe ich gesehen, daß der gemeine Mann doch so gar nichts weiß von der christlichen Lehre, sonderlich auf den Dörfern!',
          'Darum bitte ich um Gottes willen euch alle, meine lieben Herren und Brüder, die ihr Pfarrherren oder Prediger seid, wollet euch eures Amts von Herzen annehmen, euch erbarmen über euer Volk, das euch befohlen ist, und uns helfen, den Katechismus in die Leute, sonderlich in das junge Volk, zu bringen.',
          'Aufs erste, daß der Prediger vor allen Dingen sich hüte und meide mancherlei oder anderlei Text und Form der Zehn Gebote, Vaterunsers, Glaubens, der Sakramente, sondern nehme einerlei Form für sich, darauf er bleibe und dieselbige immer treibe ein Jahr wie das andere.',
        ],
      },
      {
        id: 'kk-gebote',
        number: 'I. Hauptstück',
        title: 'Die Zehn Gebote',
        subtitle: 'Wie sie ein Hausvater seinem Gesinde einfältig vorhalten soll',
        keyQuote:
          'Wir sollen Gott über alle Dinge fürchten, lieben und vertrauen.',
        paragraphs: [
          'Das Erste Gebot: Du sollst nicht andere Götter haben neben mir. — Was ist das? Wir sollen Gott über alle Dinge fürchten, lieben und vertrauen.',
          'Das Andere Gebot: Du sollst den Namen des Herrn, deines Gottes, nicht unnützlich führen. — Was ist das? Wir sollen Gott fürchten und lieben, daß wir bei seinem Namen nicht fluchen, schwören, zaubern, lügen oder trügen, sondern denselbigen in allen Nöten anrufen, beten, loben und danken.',
          'Das Dritte Gebot: Du sollst den Feiertag heiligen. — Was ist das? Wir sollen Gott fürchten und lieben, daß wir die Predigt und sein Wort nicht verachten, sondern dasselbige heilig halten, gerne hören und lernen.',
          'Das Vierte Gebot: Du sollst deinen Vater und deine Mutter ehren, auf daß dir’s wohlgehe und du lange lebest auf Erden. — Was ist das? Wir sollen Gott fürchten und lieben, daß wir unsre Eltern und Herren nicht verachten noch erzürnen, sondern sie in Ehren halten, ihnen dienen, gehorchen, sie lieb und wert haben.',
          'Das Fünfte Gebot: Du sollst nicht töten. — Das Sechste Gebot: Du sollst nicht ehebrechen. — Das Siebente Gebot: Du sollst nicht stehlen. — Das Achte Gebot: Du sollst nicht falsch Zeugnis reden wider deinen Nächsten. — Das Neunte und Zehnte Gebot: Du sollst nicht begehren deines Nächsten Haus, Weib, Knecht, Magd, Vieh oder alles, was sein ist.',
          'Was sagt nun Gott zu diesen Geboten allen? Er spricht also: „Ich, der Herr, dein Gott, bin ein eifriger Gott, der über die, so mich hassen, die Sünde der Väter heimsucht an den Kindern bis ins dritte und vierte Glied; aber denen, so mich lieben und meine Gebote halten, tue ich wohl in tausend Glied.“ — Wir sollen Gott fürchten, daß wir nicht wider solche Gebote tun; sondern ihn auch lieben und vertrauen, und gerne tun nach seinen Geboten.',
        ],
      },
      {
        id: 'kk-glaube',
        number: 'II. Hauptstück',
        title: 'Der Glaube',
        subtitle: 'Das Apostolische Glaubensbekenntnis mit Auslegung',
        keyQuote:
          'Ich glaube, daß Jesus Christus, wahrhaftiger Gott vom Vater in Ewigkeit geboren, und auch wahrhaftiger Mensch von der Jungfrau Maria geboren, sei mein Herr.',
        paragraphs: [
          'Der Erste Artikel (Von der Schöpfung): Ich glaube an Gott, den Vater, den Allmächtigen, Schöpfer Himmels und der Erden. — Was ist das? Ich glaube, daß mich Gott geschaffen hat samt allen Kreaturen, mir Leib und Seele, Augen, Ohren und alle Glieder, Vernunft und alle Sinne gegeben hat und noch erhält; dazu Kleider und Schuh, Essen und Trinken, Haus und Hof, Weib und Kind, Acker, Vieh und alle Güter; mit aller Notdurft und Nahrung dieses Leibes und Lebens reichlich und täglich versorget, wider alle Fährlichkeit beschirmet und vor allem Übel behütet und bewahret; und das alles aus lauter väterlicher, göttlicher Güte und Barmherzigkeit, ohne all mein Verdienst und Würdigkeit; des alles ich ihm zu danken und zu loben und dafür zu dienen und gehorsam zu sein schuldig bin. Das ist gewißlich wahr.',
          'Der Andere Artikel (Von der Erlösung): Und an Jesum Christum, seinen eingebornen Sohn, unsern Herrn, der empfangen ist vom Heiligen Geist, geboren von der Jungfrau Maria, gelitten unter Pontio Pilato, gekreuziget, gestorben und begraben, niedergefahren zur Hölle, am dritten Tage auferstanden von den Toten, aufgefahren gen Himmel, sitzend zur Rechten Gottes, des allmächtigen Vaters, von dannen er kommen wird, zu richten die Lebendigen und die Toten. — Was ist das? Ich glaube, daß Jesus Christus, wahrhaftiger Gott vom Vater in Ewigkeit geboren, und auch wahrhaftiger Mensch von der Jungfrau Maria geboren, sei mein Herr, der mich verlornen und verdammten Menschen erlöset hat, erworben, gewonnen von allen Sünden, vom Tode und von der Gewalt des Teufels, nicht mit Gold oder Silber, sondern mit seinem heiligen, teuren Blut und mit seinem unschuldigen Leiden und Sterben, auf daß ich sein eigen sei und in seinem Reich unter ihm lebe und ihm diene in ewiger Gerechtigkeit, Unschuld und Seligkeit, gleichwie er ist auferstanden vom Tode, lebet und regieret in Ewigkeit. Das ist gewißlich wahr.',
          'Der Dritte Artikel (Von der Heiligung): Ich glaube an den Heiligen Geist, eine heilige christliche Kirche, die Gemeinde der Heiligen, Vergebung der Sünden, Auferstehung des Fleisches und ein ewiges Leben. — Was ist das? Ich glaube, daß ich nicht aus eigener Vernunft noch Kraft an Jesum Christum, meinen Herrn, glauben oder zu ihm kommen kann; sondern der Heilige Geist hat mich durchs Evangelium berufen, mit seinen Gaben erleuchtet, im rechten Glauben geheiliget und erhalten; gleichwie er die ganze Christenheit auf Erden berufet, sammelt, erleuchtet, heiliget und bei Jesu Christo erhält im rechten einigen Glauben; in welcher Christenheit er mir und allen Gläubigen täglich alle Sünden reichlich vergibt, und am Jüngsten Tage mich und alle Toten auferwecken wird, und mir samt allen Gläubigen in Christo ein ewiges Leben geben wird. Das ist gewißlich wahr.',
        ],
      },
      {
        id: 'kk-vaterunser',
        number: 'III. Hauptstück',
        title: 'Das Vaterunser',
        subtitle: 'Das Gebet des Herrn in sieben Bitten',
        keyQuote:
          'Gott will uns damit locken, daß wir glauben sollen, er sei unser rechter Vater, und wir seine rechten Kinder.',
        paragraphs: [
          'Vater unser, der du bist im Himmel. — Was ist das? Gott will uns damit locken, daß wir glauben sollen, er sei unser rechter Vater, und wir seine rechten Kinder, auf daß wir getrost und mit aller Zuversicht ihn bitten sollen, wie die lieben Kinder ihren lieben Vater.',
          '1. Bitte: Geheiliget werde dein Name. — Gottes Name ist zwar an ihm selbst heilig; aber wir bitten in diesem Gebet, daß er auch bei uns heilig werde, wenn das Wort Gottes lauter und rein gelehrt wird und wir auch heilig, als die Kinder Gottes, darnach leben.',
          '2. Bitte: Dein Reich komme. — Gottes Reich kommt wohl ohne unser Gebet von ihm selbst; aber wir bitten, daß es auch zu uns komme, wenn der himmlische Vater uns seinen Heiligen Geist gibt, daß wir seinem heiligen Wort durch seine Gnade glauben und göttlich leben, hie zeitlich und dort ewiglich.',
          '3. Bitte: Dein Wille geschehe wie im Himmel also auch auf Erden. — Gottes guter, gnädiger Wille geschieht wohl ohne unser Gebet; aber wir bitten, daß er auch bei uns geschehe, wenn Gott allen bösen Rat und Willen bricht und hindert, so uns den Namen Gottes nicht heiligen und sein Reich nicht kommen lassen wollen, als da ist des Teufels, der Welt und unsers Fleisches Wille.',
          '4. Bitte: Unser täglich Brot gib uns heute. — 5. Bitte: Und vergib uns unsere Schuld, wie wir vergeben unsern Schuldigern. — 6. Bitte: Und führe uns nicht in Versuchung. — 7. Bitte: Sondern erlöse uns von dem Übel. Amen.',
        ],
      },
      {
        id: 'kk-sakramente',
        number: 'IV.–VI. Hauptstück',
        title: 'Taufe, Beichte & Abendmahl',
        subtitle: 'Die Heiligen Sakramente und die Absolution',
        keyQuote:
          'Denn wo Vergebung der Sünden ist, da ist auch Leben und Seligkeit.',
        paragraphs: [
          'Von der Heiligen Taufe: Die Taufe ist nicht allein schlecht Wasser, sondern sie ist das Wasser in Gottes Gebot gefasset und mit Gottes Wort verbunden. Sie wirket Vergebung der Sünden, erlöset vom Tod und Teufel, und gibt die ewige Seligkeit allen, die es glauben, wie die Worte und Verheißung Gottes lauten.',
          'Was bedeutet denn solch Wassertaufen? Es bedeutet, daß der alte Adam in uns durch tägliche Reue und Buße soll ersäuft werden und sterben mit allen Sünden und bösen Lüsten, und wiederum täglich herauskommen und auferstehen ein neuer Mensch, der in Gerechtigkeit und Reinigkeit vor Gott ewiglich lebe.',
          'Von der Beichte: Die Beichte begreift zweierlei in sich: eines, daß man die Sünde bekenne; das andere, daß man die Absolution oder Vergebung vom Beichtiger empfange als von Gott selbst, und ja nicht daran zweifle, sondern fest glaube, die Sünden seien dadurch vergeben vor Gott im Himmel.',
          'Vom Sakrament des Altars: Es ist der wahre Leib und Blut unsers Herrn Jesu Christi, unter dem Brot und Wein uns Christen zu essen und zu trinken von Christo selbst eingesetzt. Was nützet denn solch Essen und Trinken? Das zeigen uns diese Worte: „Für euch gegeben“ und „vergossen zur Vergebung der Sünden“; nämlich, daß uns im Sakrament Vergebung der Sünden, Leben und Seligkeit durch solche Worte gegeben wird. Denn wo Vergebung der Sünden ist, da ist auch Leben und Seligkeit.',
        ],
      },
    ],
  },
  {
    id: 'grosser-katechismus',
    title: 'Der Große Katechismus',
    shortTitle: 'Großer Katechismus',
    year: '1529',
    author: 'D. Martin Luther',
    latinSubtitle: 'Deudsch Catechismus · Ausführliche Auslegung für Prediger und Hausväter',
    motif: 'ihs',
    summary:
      'Luthers tiefgründige Auslegung der christlichen Lehre. Berühmt für das Wort zum Ersten Gebot („Woran du dein Herz hängest, das ist dein Gott“) und die reiche Lehre von Gebet und Sakramenten.',
    chapters: [
      {
        id: 'gk-vorrede',
        number: 'Vorrede',
        title: 'Vom täglichen Gebrauch des Wortes',
        subtitle: 'Warum niemand zu alt oder zu gelehrt für den Katechismus ist',
        keyQuote:
          'Ich bin auch ein Doktor und Prediger, dazu so gelehrt und erfahren als irgend einer sein mag; doch tue ich wie ein Kind, das man den Katechismus lehret.',
        paragraphs: [
          'Wir müssen nicht gedenken, daß man das Gebet und den Katechismus einmal lerne und alsdann das Buch unter die Bank werfe. Denn Gottes Wort ist nicht wie ander Geschwätz, das man auswendig lernet und alsbald satt wird; sondern je mehr man’s lieset und treibet, desto mehr gewinnt es Kraft und Geschmack.',
          'Darum lese ich selbst des Morgens und wann ich Zeit habe den Katechismus von Wort zu Wort als ein Kind; denn ich muß noch allezeit ein Kind und Schüler des Katechismus bleiben und bleibe es auch gerne.',
          'Denn wir haben drei große, mächtige Feinde um uns her: unser eigen Fleisch, die böse Welt und den Teufel, die uns keine Stunde Ruhe lassen. Darum ist uns nichts nötiger, denn daß wir allezeit Gottes Wort im Herzen, im Munde und in den Ohren haben.',
        ],
      },
      {
        id: 'gk-erstes-gebot',
        number: 'Das Erste Gebot',
        title: 'Was heißt einen Gott haben?',
        subtitle: 'Vom rechten Vertrauen des Herzens wider alle Abgötterei',
        keyQuote:
          'Woran du nun dein Herz hängest und verlässest, das ist eigentlich dein Gott.',
        paragraphs: [
          'Ein Gott heißet das, dazu man sich versehen soll alles Guten und Zuflucht haben in allen Nöten. Also daß einen Gott haben nichts anderes ist, denn ihm von Herzen trauen und glauben; wie ich oft gesagt habe, daß allein das Trauen und Glauben des Herzens machet beide, Gott und Abgott.',
          'Ist der Glaube und Vertrauen recht, so ist auch dein Gott recht; und wiederum, wo das Vertrauen falsch und unrecht ist, da ist auch der rechte Gott nicht. Denn die zwei gehören zuhaufe: Glaube und Gott. Worauf du nun (sage ich) dein Herz hängest und verlässest, das ist eigentlich dein Gott.',
          'Darum siehe, wie ein jeglicher seinen eigenen Abgott im Herzen träget: der eine verläßt sich auf Geld und Gut, der andere auf seine Kunst, Gewalt oder Ehre. Aber der rechte Gott will allein das Herz haben, daß wir in Not und Tod von niemand anders Hilfe erwarten noch begehren denn von ihm allein.',
        ],
      },
      {
        id: 'gk-gebet',
        number: 'Vom Gebet',
        title: 'Warum das Gebet ein Gebot Gottes ist',
        subtitle: 'Vom Vaterunser und der Gewißheit der Erhörung',
        keyQuote:
          'Gott befiehlt nicht allein zu beten, sondern verheißt auch gewißlich, daß er’s erhören wolle.',
        paragraphs: [
          'Es meinen viele, es liege nichts daran, ob man bete oder nicht; oder halten’s für ein eigen gut Werk, damit man Gott etwas schenke. Aber wir sollen wissen, daß Beten ein ausdrücklich Gebot Gottes ist im Andern Gebot: „Rufe mich an in der Not, so will ich dich erretten.“',
          'Dazu soll uns zum Gebet locken und reizen die herrliche Verheißung Gottes. Denn er sagt nicht: „Vielleicht will ich dich hören“, sondern: „Bittet, so wird euch gegeben; suchet, so werdet ihr finden; klopfet an, so wird euch aufgetan.“',
          'Wenn ein Christ in Not, Sünde oder Anfechtung steckt, so soll er nicht verzagen oder warten, bis er sich selbst würdig fühle, sondern gerade darum zu Gott laufen, weil er bedürftig ist und Gottes Befehl und Zusage für sich hat.',
        ],
      },
      {
        id: 'gk-sakrament',
        number: 'Taufe & Abendmahl',
        title: 'Schutz und Arznei für die Seele',
        subtitle: 'Vom täglichen Trost der Taufe und des Altarsakraments',
        keyQuote:
          'Die Taufe ist ein tägliches Kleid des Christen, darin er allezeit wandeln soll.',
        paragraphs: [
          'Die Taufe ist kein vergangenes Werk, das nur einen Augenblick währet; sondern sie bleibet stehen und gilt unser ganzes Leben lang. Denn in der Taufe hat Gott mit uns einen ewigen Bund gemacht, daß er unsere Sünde nicht mehr zurechnen, sondern uns täglich durch Reue und Glauben erneuern will.',
          'Desgleichen gehet man zum Heiligen Abendmahl als zu einer köstlichen Seelen-Arznei. Wer sich schwach, angefochten und mit Sünden beschwert fühlet, der soll nicht weglaufen, sondern erst recht herzueilen; denn Christus hat dieses Mahl nicht den Starken und Vollkommenen, sondern den Mühseligen und Beladenen zur Stärkung gestiftet.',
        ],
      },
    ],
  },
  {
    id: 'freiheit-christenmenschen',
    title: 'Von der Freiheit eines Christenmenschen',
    shortTitle: 'Christliche Freiheit',
    year: '1520',
    author: 'D. Martin Luther',
    latinSubtitle: 'Tractatus de libertate christiana · Eine der drei großen Reformationsschriften',
    motif: 'dove',
    summary:
      'Luthers berühmte Abhandlung über das Wesen christlicher Freiheit: Durch den Glauben frei von allem Gesetz und Knechtschaft, und durch die Liebe zum Dienst am Nächsten bereit.',
    chapters: [
      {
        id: 'fc-thesen',
        number: 'I. Grundsatz',
        title: 'Die zwei scheinbar widerstreitenden Sprüche',
        subtitle: 'Freier Herr und dienstbarer Knecht',
        keyQuote:
          'Ein Christenmensch ist ein freier Herr über alle Dinge und niemandem untertan. Ein Christenmensch ist ein dienstbarer Knecht aller Dinge und jedermann untertan.',
        paragraphs: [
          'Damit wir gründlich erkennen mögen, was ein Christenmensch sei und wie es getan sei um die Freiheit, die ihm Christus erworben und gegeben hat, will ich setzen diese zween Beschlüsse: Ein Christenmensch ist ein freier Herr über alle Dinge und niemandem untertan. Ein Christenmensch ist ein dienstbarer Knecht aller Dinge und jedermann untertan.',
          'Diese zween Beschlüsse sind klar bei St. Paulo (1. Kor 9,19): „Ich bin frei in allen Dingen und habe mich doch jedermann zum Knecht gemacht.“ Und (Röm 13,8): „Ihr sollt niemandem nichts schuldig sein, denn daß ihr euch untereinander liebet.“',
          'Die Liebe ist ihrer Art nach dienstbar und untertan dem, das sie liebhat. So ist es auch mit Christo: wiewohl er ein Herr aller Dinge war, ward er doch vom Weibe geboren und unter das Gesetz getan, zugleich frei und Knecht.',
        ],
      },
      {
        id: 'fc-innerer-mensch',
        number: 'II. Der Glaube',
        title: 'Vom inwendigen, geistlichen Menschen',
        subtitle: 'Warum allein das Wort Gottes die Seele gerecht und frei macht',
        keyQuote:
          'Es kann die Seele alles Dinges entbehren, ohne des Wortes Gottes; und ohne das Wort Gottes ist ihr mit keinem Ding beholfen.',
        paragraphs: [
          'Ein jeglicher Mensch hat zweierlei Natur: eine geistliche und eine leibliche. Nach der Seele wird er ein geistlicher, neuer, inwendiger Mensch genannt; nach dem Fleisch und Blut wird er ein leiblicher, alter und äußerlicher Mensch genannt.',
          'Kein äußerlich Ding mag den Menschen frei noch fromm machen. Was hülfe es der Seele, so der Leib frei, frisch und gesund wäre, äße, tränke, lebte nach eigenem Gefallen? Wiederum, was schadet es der Seele, so der Leib gefangen, krank und matt ist, hungert, dürstet und leidet? Keines dieser Dinge reichet bis an die Seele.',
          'Die Seele hat kein ander Ding, weder im Himmel noch auf Erden, darinnen sie lebe, fromm, frei und christlich sei, denn das heilige Evangelium, das Wort Gottes, von Christo geprediget. Denn wie das glühende Eisen ganz und gar feurig wird durch Vereinigung mit dem Feuer, also wird die Seele durch den Glauben mit dem Worte Gottes erfüllet.',
        ],
      },
      {
        id: 'fc-wechsel',
        number: 'III. Der fröhliche Wechsel',
        title: 'Die geistliche Vermählung mit Christus',
        subtitle: 'Wie Christus unsere Sünde nimmt und uns seine Gerechtigkeit schenkt',
        keyQuote:
          'Also nimmt Christus der Seele Sünd und Tod auf sich und gibt ihr dagegen seine Gerechtigkeit, Leben und Seligkeit.',
        paragraphs: [
          'Der Glaube tut noch viel Größeres: Er vereiniget die Seele mit Christo wie eine Braut mit ihrem Bräutigam. Aus welcher Ehe folget, wie St. Paulus sagt, daß Christus und die Seele ein Leib werden; so werden auch beider Güter, Glück, Unglück und alle Dinge gemein.',
          'Christus ist voller Gnaden, Leben und Seligkeit; die Seele ist voll Sünden, Tod und Verdammnis. Nun tritt der Glaube dazwischen: Da geschieht ein fröhlicher Wechsel und Streit! Weil Christus Gott und Mensch ist, der noch nie gesündiget hat und seine Frömmigkeit unüberwindlich, ewig und allmächtig ist, so verschlinget er der gläubigen Seele Sünden in sich selbst.',
          'Also wird die Seele von allen ihren Sünden, allein durch ihren Brautring, das ist durch den Glauben, los und ledig, und begabet mit der ewigen Gerechtigkeit ihres Bräutigams Christi.',
        ],
      },
      {
        id: 'fc-liebe',
        number: 'IV. Die Liebe',
        title: 'Vom äußeren Menschen und den guten Werken',
        subtitle: 'Nicht um fromm zu werden, sondern aus freier Liebe',
        keyQuote:
          'Gute, fromme Werke machen nimmermehr einen guten, frommen Mann, sondern ein guter, frommer Mann macht gute, fromme Werke.',
        paragraphs: [
          'Nun möchte jemand fragen: „Wenn der Glaube alles tut und allein genugsam ist, fromm zu machen, warum sind denn die guten Werke geboten?“ Antwort: Der Mensch lebt nicht allein in sich selbst, sondern auch unter den Menschen auf Erden.',
          'Ein Christenmensch lebt nicht in ihm selbst, sondern in Christo und in seinem Nächsten: in Christo durch den Glauben, im Nächsten durch die Liebe. Durch den Glauben fähret er über sich in Gott; aus Gott fähret er wieder unter sich durch die Liebe, und bleibet doch immer in Gott und göttlicher Liebe.',
          'Darum sollen unsere Werke nicht dahin gerichtet sein, daß wir dadurch gerecht werden wollen — das tut allein der Glaube — sondern daß wir unseren Leib züchtigen und dem Nächsten freiwillig und umsonst dienen, gleichwie Christus uns gedienet hat.',
        ],
      },
    ],
  },
  {
    id: 'thesen-95',
    title: 'Die 95 Thesen wider den Ablass',
    shortTitle: '95 Thesen (1517)',
    year: '1517',
    author: 'D. Martin Luther',
    latinSubtitle: 'Disputatio pro declaratione virtutis indulgentiarum',
    motif: 'cross',
    summary:
      'Die weltgeschichtlichen Sätze vom 31. Oktober 1517 zu Wittenberg über wahre Buße, die Barmherzigkeit Gottes und den wahren Schatz der Kirche.',
    chapters: [
      {
        id: 't95-busse',
        number: 'Thesen 1–7',
        title: 'Von der täglichen Buße des ganzen Lebens',
        subtitle: 'Wittenberg, am Vorabend zu Allerheiligen 1517',
        keyQuote:
          'Da unser Herr und Meister Jesus Christus spricht: Tut Buße, will er, daß das ganze Leben der Gläubigen eine Buße sei.',
        paragraphs: [
          '1. Da unser Herr und Meister Jesus Christus spricht: „Tut Buße usw.“, will er, daß das ganze Leben der Gläubigen eine Buße sei.',
          '2. Dies Wort kann nicht vom Sakrament der Buße (das ist von der Beichte und Genugtuung, so durch das Amt der Priester geübet wird) verstanden werden.',
          '3. Doch will er’s nicht allein von der innerlichen Buße verstanden haben; ja, die innerliche Buße ist nichtig, wo sie nicht äußerlich allerlei Tötung des Fleisches wirket.',
          '4. Es währet derhalben solche Reue und Leid, nämlich die wahre Selbstmißfallung, solange der Mensch lebet, bis er ins Himmelreich eingehet.',
        ],
      },
      {
        id: 't95-ablass',
        number: 'Thesen 27–45',
        title: 'Wider den Menschenwahn und für die Liebe',
        subtitle: 'Von der wahren Barmherzigkeit am Nächsten',
        keyQuote:
          'Man soll die Christen lehren: Wer dem Armen gibt oder dem Dürftigen leihet, tut besser, denn wer Ablaß löset.',
        paragraphs: [
          '27. Die predigen Menschentand, die da fürgeben, sobald der Groschen in den Kasten geworfen klingt, fahre die Seele aus dem Fegfeuer.',
          '36. Ein jeder Christ, so wahre Reue und Leid hat über seine Sünden, der hat völlige Vergebung von Pein und Schuld, die ihm auch ohne Ablaßbriefe gebühret.',
          '37. Ein jeder wahrhaftiger Christ, er sei lebendig oder tot, ist teilhaftig aller Güter Christi und der Kirche, aus Gottes Geschenk, auch ohne Ablaßbriefe.',
          '43. Man soll die Christen lehren: Wer dem Armen gibt oder dem Dürftigen leihet, tut besser, denn wer Ablaß löset.',
          '45. Man soll die Christen lehren: Wer seinen Nächsten siehet darben und des ungeachtet Ablaß löset, der löset nicht des Papstes Ablaß, sondern lädt Gottes Zorn auf sich.',
        ],
      },
      {
        id: 't95-schatz',
        number: 'Thesen 62–95',
        title: 'Der wahre Schatz der Kirche',
        subtitle: 'Kreuzestheologie gegen falsche Sicherheit',
        keyQuote:
          'Der wahre Schatz der Kirche ist das hochheilige Evangelium der Herrlichkeit und Gnade Gottes.',
        paragraphs: [
          '62. Der wahre Schatz der Kirche ist das hochheilige Evangelium der Herrlichkeit und Gnade Gottes.',
          '92. Mögen demnach alle die Propheten hinwegfahren, die da dem Volk Christi sagen: „Friede, Friede!“ und ist doch kein Friede.',
          '93. Wohl aber allen den Propheten, die da dem Volk Christi sagen: „Kreuz, Kreuz!“ und ist doch kein Kreuz.',
          '94. Man soll die Christen ermahnen, daß sie ihrem Haupt Christo durch Kreuz, Tod und Hölle nachzufolgen sich befleißigen,',
          '95. und also mehr durch viel Trübsal einzugehen ins Himmelreich denn durch Vertröstung auf falschen Frieden sich sicher wähnen.',
        ],
      },
    ],
  },
  {
    id: 'betbuechlein',
    title: 'Ein Betbüchlein',
    shortTitle: 'Luthers Betbüchlein',
    year: '1522',
    author: 'D. Martin Luther',
    latinSubtitle: 'Unterricht vom rechten Gebet und Auslegung der Psalmen',
    motif: 'chalice',
    summary:
      'Martin Luthers erstes evangelisches Gebetbuch für Laien — als Reinigung des damaligen Gebetswesens hin zur Heiligen Schrift, den Zehn Geboten, dem Glauben und dem Vaterunser.',
    chapters: [
      {
        id: 'bb-unterricht',
        number: 'Eingang',
        title: 'Wie man recht und fruchtbar beten soll',
        subtitle: 'Aus dem Unterricht für Meister Peter den Barbier und die Gemeinde',
        keyQuote:
          'Es ist nicht not, daß das Gebet lang sei; aber daß es oft und brünstig sei, daran liegt’s.',
        paragraphs: [
          'Wenn ich fühle, daß ich durch fremde Geschäfte oder Gedanken kalt und unlustig zum Beten geworden bin, so nehme ich mein kleines Psalterbüchlein, laufe in die Kammer und fange an, die Zehn Gebote, den Glauben und etliche Sprüche Christi oder des Paulus bei mir selbst mündlich zu sprechen, gleichwie die Kinder.',
          'Darum ist es gut, daß man das Gebet am Morgen zum ersten Werk und am Abend zum letzten Werk mache, und sich wohl hüte vor jenen falschen Gedanken, die da sprechen: „Warte ein wenig, über eine Stunde will ich beten; ich muß zuvor dies oder das ausrichten.“',
          'Ein jegliches Gebet soll aus vier Stücken bestehen wie ein geflochtenes Kränzlein: erstlich eine Lehre aus dem Wort Gottes; zum anderen eine Danksagung; zum dritten eine Beichte und Sündenbekenntnis; und zum vierten eine herzliche Bitte.',
        ],
      },
      {
        id: 'bb-segen',
        number: 'Hausandacht',
        title: 'Gebet um Erleuchtung durch das Wort',
        subtitle: 'Aus dem Betbüchlein von 1522',
        keyQuote:
          'Herr, lehre uns dein Wort recht fassen, daß wir nicht Hörer allein, sondern Täter werden.',
        paragraphs: [
          'Allmächtiger, ewiger Gott, Vater der Barmherzigkeit! Wir danken dir, daß du uns aus lauter Güte dein heiliges, klares Evangelium wieder ans Licht gebracht hast. Vertreibe durch deinen Heiligen Geist alle Blindheit und Verstockung unserer Herzen.',
          'Gib uns einen Hunger und Durst nach deiner Gerechtigkeit, bewahre uns vor falschem Vertrauen auf eigene Werke, und laß uns in aller Not und Anfechtung bei dem einzigen Mittler Jesus Christus bleiben bis an unser Ende. Amen.',
        ],
      },
    ],
  },
  {
    id: 'schmalkaldische-artikel',
    title: 'Die Schmalkaldischen Artikel',
    shortTitle: 'Schmalkaldische Artikel',
    year: '1537',
    author: 'D. Martin Luther',
    latinSubtitle: 'Luthers geistliches Testament und Bekenntnisschrift',
    motif: 'shield',
    summary:
      'In schwerer Krankheit als geistliches Vermächtnis verfasst: Luthers unerschütterliches Zeugnis vom Hauptartikel der Rechtfertigung allein durch Christus und vom Wesen der wahren Kirche.',
    chapters: [
      {
        id: 'sa-hauptartikel',
        number: 'I. Hauptartikel',
        title: 'Vom Amt und Werk Jesu Christi',
        subtitle: 'Worauf alles im christlichen Glauben ruht',
        keyQuote:
          'Von diesem Artikel kann man nichts weichen oder nachgeben, es falle Himmel und Erde.',
        paragraphs: [
          'Hier ist der erste und Hauptartikel: Daß Jesus Christus, unser Gott und Herr, sei um unserer Sünden willen gestorben und um unserer Gerechtigkeit willen auferstanden; und er allein ist das Lamm Gottes, das der Welt Sünde trägt, und Gott hat unser aller Sünde auf ihn gelegt.',
          'Item, sie sind allzumal Sünder und werden ohne Verdienst gerecht aus seiner Gnade durch die Erlösung, so durch Christum Jesum geschehen ist in seinem Blut. Weil nun solches muß geglaubt werden und sonst mit keinem Werk, Gesetz noch Verdienst mag erlanget oder gefasset werden, so ist es klar und gewiß, daß allein solcher Glaube uns gerecht mache.',
          'Von diesem Artikel kann man nichts weichen oder nachgeben, es falle Himmel und Erde oder was nicht bleiben will. Und auf diesem Artikel stehet alles, was wir wider den Papst, Teufel und Welt lehren und leben.',
        ],
      },
      {
        id: 'sa-kirche',
        number: 'Von der Kirche',
        title: 'Was die heilige christliche Kirche sei',
        subtitle: 'Vom Trost der Brüder und vom Wort des Hirten',
        keyQuote:
          'Es weiß gottlob ein Kind von sieben Jahren, was die Kirche sei, nämlich die heiligen Gläubigen und die Schäflein, die ihres Hirten Stimme hören.',
        paragraphs: [
          'Denn wir gestehen ihnen nicht zu, daß sie die Kirche seien, noch hören wir ihnen zu in dem, was sie außer und wider Gottes Wort gebieten. Es weiß gottlob ein Kind von sieben Jahren, was die Kirche sei, nämlich die heiligen Gläubigen und die Schäflein, die ihres Hirten Stimme hören.',
          'Denn also beten die Kinder: „Ich glaube eine heilige christliche Kirche.“ Diese Heiligkeit bestehet nicht in Alben, Platten, langen Röcken oder äußerlichen Zeremonien, sondern im Wort Gottes und im rechten Glauben.',
          'Und Gott ist überaus reich in seiner Gnade: Durch das mündliche Wort, durch die Heilige Taufe, durch das Heilige Sakrament des Altars, durch das Amt der Schlüssel und durch das brüderliche Gespräch und den gegenseitigen Trost der Gläubigen schenket er uns Trost wider die Sünde.',
        ],
      },
    ],
  },
  {
    id: 'augsburgisches-bekenntnis',
    title: 'Das Augsburgische Bekenntnis',
    shortTitle: 'Confessio Augustana',
    year: '1530',
    author: 'Philipp Melanchthon & D. Martin Luther',
    latinSubtitle: 'Confessio Augustana · Grundbekenntnis der lutherischen Kirche',
    motif: 'shield',
    summary:
      'Das zentrale Bekenntnis der evangelisch-lutherischen Kirche (mit dem Artikel IV von der Rechtfertigung allein aus Glauben), überreicht auf dem Reichstag zu Augsburg 1530.',
    chapters: [
      {
        id: 'ca-art1',
        number: 'Artikel I & III',
        title: 'Von Gott und dem Sohn Gottes',
        subtitle: 'Übereinstimmung mit der alten christlichen Kirche',
        keyQuote:
          'Es wird einhelliglich gelehret und gehalten, daß ein einig göttlich Wesen sei, und doch drei Personen in demselbigen einigen göttlichen Wesen: Gott Vater, Gott Sohn, Gott Heiliger Geist.',
        paragraphs: [
          'Artikel I (Von Gott): Erstlich wird einträchtiglich gelehret und gehalten laut des Beschlusses Concilii Nicaeni, daß ein einig göttlich Wesen sei, welches genannt wird und wahrhaftiglich ist Gott, und sind doch drei Personen in demselbigen einigen göttlichen Wesen, gleich mächtig, gleich ewig: Gott Vater, Gott Sohn, Gott Heiliger Geist.',
          'Artikel III (Vom Sohn Gottes): Item wird gelehret, daß Gott der Sohn sei Mensch worden, geboren aus der reinen Jungfrau Maria, und daß die zwo Naturen, die göttliche und menschliche, in einer Person unzertrennlich vereinigt, ein Christus sind, welcher wahr Gott und wahr Mensch ist.',
        ],
      },
      {
        id: 'ca-art4',
        number: 'Artikel IV',
        title: 'Von der Rechtfertigung vor Gott',
        subtitle: 'Der Hauptartikel, mit dem die Kirche steht und fällt',
        keyQuote:
          'Wir erlangen Vergebung der Sünden und werden vor Gott gerecht nicht durch unser Verdienst, Werk und Genugtuung, sondern aus Gnaden um Christi willen durch den Glauben.',
        paragraphs: [
          'Weiter wird gelehret, daß wir Vergebung der Sünden und Gerechtigkeit vor Gott nicht erlangen mögen durch unser Verdienst, Werk und Genugtuung, sondern daß wir Vergebung der Sünden bekommen und vor Gott gerecht werden aus Gnaden um Christi willen durch den Glauben, so wir glauben, daß Christus für uns gelitten hat und daß uns um seinetwillen die Sünde vergeben, Gerechtigkeit und ewiges Leben geschenket wird.',
          'Denn diesen Glauben will Gott für Gerechtigkeit vor ihm halten und zurechnen, wie St. Paulus sagt zum Römer am 3. und 4. Kapitel.',
        ],
      },
      {
        id: 'ca-art7',
        number: 'Artikel VII',
        title: 'Von der Kirche und dem Predigtamt',
        subtitle: 'Satis est · Was zur wahren Einheit der Kirche genügt',
        keyQuote:
          'Zur wahren Einigkeit der christlichen Kirche ist genug, daß einträchtiglich nach reinem Verstand das Evangelium geprediget und die Sakramente dem göttlichen Wort gemäß gereicht werden.',
        paragraphs: [
          'Es wird auch gelehret, daß allezeit müsse eine heilige christliche Kirche sein und bleiben, welche ist die Versammlung aller Gläubigen, bei welchen das Evangelium rein geprediget und die heiligen Sakramente laut des Evangeliums gereichet werden.',
          'Denn dieses ist genug zu wahrer Einigkeit der christlichen Kirche, daß da einträchtiglich nach reinem Verstand das Evangelium geprediget und die Sakramente dem göttlichen Wort gemäß gereicht werden. Und ist nicht not zu wahrer Einigkeit der christlichen Kirche, daß allenthalben gleichförmige Zeremonien, von den Menschen eingesetzt, gehalten werden.',
        ],
      },
    ],
  },
  {
    id: 'vom-unfreien-willen',
    title: 'Vom unfreien Willen (De Servo Arbitrio)',
    shortTitle: 'Vom unfreien Willen',
    year: '1525',
    author: 'D. Martin Luther',
    latinSubtitle: 'De servo arbitrio · Wider Erasmus von Rotterdam',
    motif: 'cross',
    summary:
      'Luthers mächtigste Streitschrift zum Trost des angefochtenen Gewissens: Warum unsere Seligkeit nicht auf unserem wankenden Willen, sondern allein in Gottes fester Hand ruht.',
    chapters: [
      {
        id: 'sa-gewissheit',
        number: 'I. Teil',
        title: 'Der Heilige Geist ist kein Skeptiker',
        subtitle: 'Von der Klarheit der Heiligen Schrift und Gewissheit des Glaubens',
        keyQuote:
          'Der Heilige Geist ist kein Skeptiker; er hat nicht Zweifel oder Meinungen in unsere Herzen geschrieben, sondern Gewißheiten, die fester stehen als das Leben selbst.',
        paragraphs: [
          'Nichts ist bei den Christen bekannter und gewisser, denn daß man nichts Ungewisses glauben solle. Ein Christ muß seiner Sache und Lehre gewiß sein, oder er ist kein Christ.',
          'Hebe die Gewißheit der Behauptung auf, und du hebst das Christentum auf. Denn der Heilige Geist ist uns nicht als ein Zweifler gegeben, sondern als ein Tröster und Zeuge der Wahrheit, der uns über Tod und Hölle gewiß machet.',
        ],
      },
      {
        id: 'sa-trost',
        number: 'II. Teil',
        title: 'Der Trost, daß alles in Gottes Hand steht',
        subtitle: 'Warum Luther seine Rettung nicht dem eigenen freien Willen anvertrauen will',
        keyQuote:
          'Ich für meinen Teil bekenne: Selbst wenn mir ein freier Wille gegeben werden könnte, ich wollte ihn gar nicht annehmen; denn Gott hat meine Seligkeit außer meiner eigenen Willkür in seine Hand genommen.',
        paragraphs: [
          'Denn wenn meine Seligkeit in meine eigene Hand und Willkür gestellet wäre, so würden unter so vielen Gefahren, Mühen und Stürmen der Teufel meine arme Seele in einem Augenblick zerreißen; oder wenn keine Teufel wären, so würde ich selbst doch immer im Ungewissen schweben und in die Luft streichen.',
          'Nun aber hat Gott meine Seligkeit meiner Willkür entnommen und in die seine genommen; er hat mir verheißen, mich nicht durch mein Laufen und Rennen, sondern durch seine Barmherzigkeit zu bewahren: darum bin ich gewiß, daß er treu ist und nicht lügen wird.',
        ],
      },
    ],
  },
  {
    id: 'an-den-christlichen-adel',
    title: 'An den christlichen Adel deutscher Nation',
    shortTitle: 'An den Adel (1520)',
    year: '1520',
    author: 'D. Martin Luther',
    latinSubtitle: 'Von der Besserung des christlichen Standes · Das allgemeine Priestertum',
    motif: 'chalice',
    summary:
      'Eine der drei großen Reformationsschriften von 1520: Vom allgemeinen Priestertum aller Getauften und von der Verantwortung eines jeden Christen in Beruf, Haus und Gemeinde.',
    chapters: [
      {
        id: 'adel-priestertum',
        number: 'Die erste Mauer',
        title: 'Vom allgemeinen Priestertum aller Getauften',
        subtitle: 'Was uns alle zu Priestern vor Gott macht',
        keyQuote:
          'Alle Christen sind wahrhaft geistlichen Stands, und ist unter ihnen kein Unterschied denn des Amts halben allein.',
        paragraphs: [
          'Man hat erfunden, daß Papst, Bischöfe, Priester, Klostervolk sollten der geistliche Stand heißen; Fürsten, Herren, Handwerker und Ackerleute der weltliche Stand. Das ist wohl ein fein Kommentar und Gleißnerei; aber alle Christen sind wahrhaft geistlichen Stands, denn wir haben allesamt eine Taufe, ein Evangelium, einen Glauben und sind gleich Christen.',
          'Gleichwie ein Schuster, ein Schmied, ein Bauer ein jeglicher seines Handwerks Amt und Werk hat, und doch alle gleich geweihte Priester und Bischöfe sind; und ein jeglicher mit seinem Amt oder Werk dem anderen nützlich und dienstlich sein soll.',
        ],
      },
      {
        id: 'adel-alltag',
        number: 'Vom Beruf',
        title: 'Gottesdienst in Arbeit, Ehe und Alltag',
        subtitle: 'Wie christlicher Stand im täglichen Leben geübt wird',
        keyQuote:
          'Ein armer Tagelöhner oder eine Hausmutter im Glauben tut größere Werke als alle Möncherei ohne Glauben.',
        paragraphs: [
          'Siehe, da ist ein rechter christlicher Stand, wo man in Einfalt tut, was Gott einem jeglichen in seinem Beruf befohlen hat, dem Nächsten zu Nutz und zur Liebe.',
          'Darum bedarf es nicht langer Wallfahrten nach fernen Orten, sondern wer sein Haus regieret, Kinder christlich erziehet, seine Arbeit treulich verrichtet und den Armen hilft, der dienet Gott im allerhöchsten Gottesdienst.',
        ],
      },
    ],
  },
  {
    id: 'vom-abendmahl-christi',
    title: 'Vom Abendmahl Christi · Bekenntnis',
    shortTitle: 'Abendmahlsbekenntnis',
    year: '1528',
    author: 'D. Martin Luther',
    latinSubtitle: 'Confessio de Cena Domini · Luthers großes Bekenntnis vor dem Reichstag',
    motif: 'agnus',
    summary:
      'Luthers klares Bekenntnis zu den Einsetzungsworten „Das ist mein Leib“ — verbunden mit seinem berühmten persönlichen Glaubensbekenntnis im dritten Teil der Schrift.',
    chapters: [
      {
        id: 'ac-worte',
        number: 'I. Grund',
        title: 'Bei den klaren Worten Christi bleiben',
        subtitle: 'Warum der Glaube sich an das schlichte Wort des Herrn hält',
        keyQuote:
          'Es stehet da: „Nehmet hin und esset, das ist mein Leib.“ Da wollen wir uns nicht mit Vernünfteley abbringen lassen.',
        paragraphs: [
          'Wo wir Gottes Wort verlassen und menschliche Deutung über die klaren Worte Christi setzen, da ist kein Halten mehr. Christus ist mächtig und wahrhaftig genug, sein Wort zu halten, wie er’s gesprochen hat.',
          'Darum essen und trinken wir im Heiligen Abendmahl mit dem Munde Brot und Wein, und empfangen darin wahrhaftig und wesentlich den wahren Leib und das wahre Blut Christi, allen gläubigen Herzen zur Vergebung der Sünden und Stärkung des Glaubens.',
        ],
      },
      {
        id: 'ac-bekenntnis',
        number: 'III. Teil',
        title: 'Luthers persönliches Glaubensbekenntnis',
        subtitle: '„Dies ist mein Glaube, in dem ich sterben will“',
        keyQuote:
          'Ich weiß, daß ich auf mein Werk nicht bauen kann; allein auf Jesum Christum, meinen Herrn, der für mich gestorben ist.',
        paragraphs: [
          'Weil ich sehe, daß mein Tod nicht fern ist, will ich dieses mein Bekenntnis vor Gott und aller Welt hinterlassen, darinnen ich bis an mein Ende verharren will.',
          'Ich glaube von Herzen an den dreieinigen Gott, Vater, Sohn und Heiligen Geist, und daß allein Jesus Christus durch seinen Kreuzestod und seine Auferstehung meine vollkommene Erlösung und Gerechtigkeit geworden ist.',
        ],
      },
    ],
  },
  {
    id: 'konkordienformel',
    title: 'Die Konkordienformel (Epitome)',
    shortTitle: 'Konkordienformel',
    year: '1577',
    author: 'Martin Chemnitz, Jakob Andreae u. a.',
    latinSubtitle: 'Formula Concordiae · Einmütige Lehre nach dem Wort Gottes',
    motif: 'rose',
    summary:
      'Das abschließende Bekenntnis des Konkordienbuches (1580), das unter der Überschrift „Von der Regel und Richtschnur“ allein die Heilige Schrift als höchstes Urteil festlegt.',
    chapters: [
      {
        id: 'kf-schrift',
        number: 'Eingang',
        title: 'Die Heilige Schrift als einige Regel und Richtschnur',
        subtitle: 'Sola Scriptura in der lutherischen Bekenntnistreue',
        keyQuote:
          'Wir glauben, lehren und bekennen, daß die einige Regel und Richtschnur, nach welcher zugleich alle Lehren und Lehrer gerichtet und geurteilt werden sollen, sind allein die prophetischen und apostolischen Schriften Altes und Neues Testaments.',
        paragraphs: [
          'Andere Schriften aber der alten oder neuen Lehrer, wie sie Namen haben, sollen der Heiligen Schrift nicht gleich gehalten, sondern allesamt derselben unterworfen sein und anderergestalt nicht angenommen werden, denn als Zeugen, welchergestalt nach der Apostel Zeit solche Lehre der Propheten und Apostel erhalten worden.',
        ],
      },
      {
        id: 'kf-gesetz-evangelium',
        number: 'V. Artikel',
        title: 'Von Gesetz und Evangelium',
        subtitle: 'Das höchste Licht zum rechten Verständnis der ganzen Schrift',
        keyQuote:
          'Das Gesetz zeiget uns unsere Sünde und Gottes Zorn; das Evangelium aber verkündiget uns lauter Gnade und Trost in Christo.',
        paragraphs: [
          'Die Unterscheidung zwischen Gesetz und Evangelium ist ein sonderlich herrlich Licht, welches dazu dienet, daß Gottes Wort recht geteilet werde und der Verdienst Christi nicht verdunkelt werde.',
          'Alles, was die Sünde strafet und Gottes Zorn prediget, das gehört unter die Predigt des Gesetzes; das Evangelium aber ist eigentlich die selige Botschaft, daß Gott um Christi willen den reuigen Sündern alle Schuld umsonst vergibt.',
        ],
      },
    ],
  },
  {
    id: 'wahres-christentum',
    title: 'Vom wahren Christentum & Paradiesgärtlein',
    shortTitle: 'Wahres Christentum',
    year: '1605',
    author: 'Johann Arndt (1555–1621)',
    latinSubtitle: 'De Vero Christianismo · Alt-lutherisches Haus- und Trostbuch',
    motif: 'dove',
    summary:
      'Neben Luthers Katechismus das verbreitetste lutherische Andachtsbuch über Jahrhunderte: wie der lebendige Glaube an Christus das Herz täglich im Gebet erneuert.',
    chapters: [
      {
        id: 'wc-herz',
        number: 'I. Buch',
        title: 'Wie das Wort Gottes im Herzen lebendig wird',
        subtitle: 'Vom Unterschied zwischen bloßem Wissen und neuem Leben in Christo',
        keyQuote:
          'Das wahre Christentum bestehet nicht allein in Worten oder im äußerlichen Schein, sondern in lebendigem Glauben, der durch die Liebe tätig ist.',
        paragraphs: [
          'Viele meinen, es sei genug, die Lehre im Gedächtnis zu tragen; aber ein Christ soll Christum auch im Herzen tragen durch tägliche Buße, inniges Gebet und Geduld unter dem Kreuz.',
          'Wie ein guter Baum nicht anders kann denn gute Früchte bringen, also bringet der wahre Glaube, der aus Christi Wunden schöpfet, Sanftmut, Demut und Barmherzigkeit gegen den Nächsten.',
        ],
      },
      {
        id: 'wc-gebet',
        number: 'Paradiesgärtlein',
        title: 'Vom rechten Gespräch der Seele mit Gott',
        subtitle: 'Wie das Gebet die Flügel des Herzens ist',
        keyQuote:
          'Das Gebet ist nichts anderes denn ein kindliches Erheben des Herzens zu Gott in aller Not und Freude.',
        paragraphs: [
          'Wenn deine Seele trocken und matt ist, so höre darum nicht auf zu beten, sondern klopfe an wie ein dürstendes Kind an die Tür seines Vaters.',
          'Denn Gott siehet nicht auf zierliche, lange Worte, sondern auf das Seufzen des Herzens, das sich auf die Verheißung Jesu Christi verlässet.',
        ],
      },
    ],
  },
];
