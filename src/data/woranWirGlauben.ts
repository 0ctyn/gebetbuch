export interface BeliefArticle {
  id: string;
  number: string;
  titleDe: string;
  titleEn: string;
  titleLa: string;
  summaryDe: string;
  summaryEn: string;
  summaryLa: string;
  scriptureRef: string;
  scriptureDe: string;
  scriptureEn: string;
  scriptureLa: string;
  confessionSource: string;
}

export const WORAN_WIR_GLAUBEN_ARTICLES: BeliefArticle[] = [
  {
    id: 'dreieinigkeit',
    number: 'I. Artikel',
    titleDe: 'Der dreieinige Gott · Schöpfer, Erlöser, Heiligmacher',
    titleEn: 'The Triune God · Father, Son, and Holy Spirit',
    titleLa: 'De Deo Uno et Trino',
    summaryDe:
      'Wir glauben an den einen wahren Gott in drei Personen — Gott den Vater, der alles geschaffen hat und erhält; Gott den Sohn Jesus Christus, wahrer Gott und wahrer Mensch; und Gott den Heiligen Geist, der durch das Evangelium Glauben schafft.',
    summaryEn:
      'We confess one true God in three distinct persons: God the Father, Maker and Preserver of all; God the Son Jesus Christ, true God and true man; and God the Holy Spirit, who creates saving faith through the Gospel.',
    summaryLa:
      'Credimus in unum Deum in tribus personis: Patrem Creatorem, Filium Iesum Christum verum Deum et verum hominem, et Spiritum Sanctum vivificantem.',
    scriptureRef: 'Matthäus 28,19 & 2. Korinther 13,13 · Lutherbibel 1912',
    scriptureDe:
      'Darum gehet hin und lehret alle Völker und taufet sie im Namen des Vaters und des Sohnes und des Heiligen Geistes.',
    scriptureEn:
      'Go therefore and make disciples of all nations, baptizing them in the name of the Father and of the Son and of the Holy Spirit.',
    scriptureLa:
      'Euntes ergo docete omnes gentes, baptizantes eos in nomine Patris et Filii et Spiritus Sancti.',
    confessionSource: 'Augsburgisches Bekenntnis (CA I & III) · Ökumenische Symbole',
  },
  {
    id: 'sola-scriptura',
    number: 'II. Artikel',
    titleDe: 'Sola Scriptura · Die Heilige Schrift als alleinige Richtschnur',
    titleEn: 'Sola Scriptura · Holy Scripture Alone',
    titleLa: 'Sola Scriptura Sacra',
    summaryDe:
      'Die prophetischen und apostolischen Schriften Altes und Neues Testaments sind Gottes eigenes, irrtumsloses, klares Wort. Sie allein sind die oberste Quelle und Richtschnur aller christlichen Lehre, jedes Gebetes und Lebens.',
    summaryEn:
      'The prophetic and apostolic Scriptures of the Old and New Testaments are God’s inspired Word and the sole norm and rule by which all Christian doctrine and teaching must be judged.',
    summaryLa:
      'Sola Scriptura Sacra Veteris et Novi Testamenti est unica regula et norma secundum quam omnia dogmata iudicari oporteat.',
    scriptureRef: '2. Timotheus 3,16 & Psalm 119,105 · Lutherbibel 1912',
    scriptureDe:
      'Denn alle Schrift, von Gott eingegeben, ist nütze zur Lehre, zur Strafe, zur Besserung, zur Züchtigung in der Gerechtigkeit.',
    scriptureEn:
      'All Scripture is breathed out by God and profitable for teaching, for reproof, for correction, and for training in righteousness.',
    scriptureLa:
      'Omnis Scriptura divinitus inspirata utilis est ad docendum, ad arguendum, ad corrigendum et ad erudiendum in iustitia.',
    confessionSource: 'Konkordienformel · Eingang (1577)',
  },
  {
    id: 'solus-christus-fide',
    number: 'III. Artikel',
    titleDe: 'Sola Gratia & Sola Fide · Rechtfertigung allein durch Christus',
    titleEn: 'Grace Alone & Faith Alone · Justification in Christ',
    titleLa: 'Sola Gratia et Sola Fide in Solum Christum',
    summaryDe:
      'Kein Mensch kann sich durch eigene Werke oder Frömmigkeit vor Gott gerecht machen. Allein um des bitteren Leidens, Todes und der Auferstehung Jesu Christi willen schenkt Gott uns aus reiner Gnade Vergebung der Sünden durch den Glauben.',
    summaryEn:
      'No human being can earn righteousness before God by works or merit. Solely for the sake of Christ’s suffering, death, and resurrection, God freely forgives sins and counts us righteous through faith alone.',
    summaryLa:
      'Gratis iustificamur coram Deo propter solum Christum per fidem, sine operibus legis aut meritis nostris.',
    scriptureRef: 'Epheser 2,8–9 & Römer 3,28 · Lutherbibel 1912',
    scriptureDe:
      'Denn aus Gnaden seid ihr selig geworden durch den Glauben, und das nicht aus euch: Gottes Gabe ist es, nicht aus den Werken, auf daß sich nicht jemand rühme.',
    scriptureEn:
      'For by grace you have been saved through faith. And this is not your own doing; it is the gift of God, not a result of works, so that no one may boast.',
    scriptureLa:
      'Gratia enim estis salvati per fidem, et hoc non ex vobis: Dei donum est; non ex operibus, ut ne quis glorietur.',
    confessionSource: 'Augsburgisches Bekenntnis Artikel IV · Schmalkaldische Artikel',
  },
  {
    id: 'gnadenmittel',
    number: 'IV. Artikel',
    titleDe: 'Die Heiligen Sakramente · Taufe, Absolution & Abendmahl',
    titleEn: 'Means of Grace · Holy Baptism, Absolution & Lord’s Supper',
    titleLa: 'De Sanctis Sacramentis',
    summaryDe:
      'Gott handelt leibhaftig mit uns durch sein mündliches Evangelium und die von Christus selbst eingesetzten Sakramente: In der Heiligen Taufe werden Kinder und Erwachsene wiedergeboren; in Beichte und Absolution spricht Gott Sünden los; im Heiligen Abendmahl empfangen wir unter Brot und Wein den wahren Leib und das wahre Blut Christi.',
    summaryEn:
      'God delivers forgiveness to us concretely through His Word and the Sacraments instituted by Christ: Baptism washes and saves; Absolution frees the troubled conscience; in the Lord’s Supper we truly receive Christ’s body and blood in, with, and under bread and wine.',
    summaryLa:
      'Per Verbum et Sacramenta — Baptismum, Absolutionem et Sacram Cenam in qua verum Corpus et Sanguis Christi exhibentur — Deus gratiam suam largitur.',
    scriptureRef: 'Lukas 22,19–20 & Titus 3,5 · Lutherbibel 1912',
    scriptureDe:
      'Das ist mein Leib, der für euch gegeben wird; das tut zu meinem Gedächtnis. Dieser Kelch ist das neue Testament in meinem Blut, das für euch vergossen wird.',
    scriptureEn:
      'This is my body, which is given for you. Do this in remembrance of me. This cup that is poured out for you is the new covenant in my blood.',
    scriptureLa:
      'Hoc est corpus meum, quod pro vobis datur; hoc facite in meam commemorationem. Hic calix novum testamentum in sanguine meo.',
    confessionSource: 'Kleiner Katechismus · Augsburgisches Bekenntnis IX–X',
  },
  {
    id: 'kirche-und-hoffnung',
    number: 'V. Artikel',
    titleDe: 'Die Eine Kirche & Ewige Hoffnung',
    titleEn: 'The One Holy Church & Eternal Hope',
    titleLa: 'De Una Sancta Ecclesia et Vita Aeterna',
    summaryDe:
      'Es gibt allzeit eine heilige christliche Kirche — die Versammlung aller Gläubigen, bei welchen das Evangelium lauter gepredigt und die Sakramente recht gereicht werden. Wir warten getrost auf Christi Wiederkunft, die Auferstehung des Fleisches und das ewige Leben.',
    summaryEn:
      'There is and remains one holy Christian Church—the assembly of all believers among whom the Gospel is purely preached and the Sacraments rightly administered—awaiting Christ’s return and eternal life.',
    summaryLa:
      'Est una sancta Ecclesia perpetuo mansura, congregatio sanctorum in qua Evangelium pure docetur et Sacramenta recte administrantur.',
    scriptureRef: 'Offenbarung 21,3–4 · Lutherbibel 1912',
    scriptureDe:
      'Siehe da, die Hütte Gottes bei den Menschen! Und Gott wird abwischen alle Tränen von ihren Augen, und der Tod wird nicht mehr sein.',
    scriptureEn:
      'Behold, the dwelling place of God is with man. He will wipe away every tear from their eyes, and death shall be no more.',
    scriptureLa:
      'Ecce tabernaculum Dei cum hominibus! Et absterget Deus omnem lacrimam ab oculis eorum, et mors ultra non erit.',
    confessionSource: 'Augsburgisches Bekenntnis Artikel VII & XVII · Nicänum',
  },
];

export const NICENE_CREED_DE = `Ich glaube an den einen Gott, den Vater, den Allmächtigen, der alles geschaffen hat, Himmel und Erde, alles, was sichtbar und unsichtbar ist.

Und an den einen Herrn Jesus Christus, Gottes eingeborenen Sohn, aus dem Vater geboren vor aller Zeit: Gott von Gott, Licht vom Licht, wahrhaftiger Gott vom wahrhaftigen Gott, geboren, nicht geschaffen, eines Wesens mit dem Vater; durch ihn ist alles geschaffen. Für uns Menschen und zu unserem Heil ist er vom Himmel gekommen, hat Fleisch angenommen durch den Heiligen Geist von der Jungfrau Maria und ist Mensch geworden. Er wurde für uns gekreuzigt unter Pontius Pilatus, hat gelitten und ist begraben worden, ist am dritten Tage auferstanden nach der Schrift und aufgefahren in den Himmel. Er sitzt zur Rechten des Vaters und wird wiederkommen in Herrlichkeit, zu richten die Lebenden und die Toten; seiner Herrschaft wird kein Ende sein.

Und an den Heiligen Geist, der Herr ist und lebendig macht, der aus dem Vater und dem Sohn hervorgeht, der mit dem Vater und dem Sohn angebetet und verherrlicht wird, der gesprochen hat durch die Propheten; und die eine, heilige, allgemeine und apostolische Kirche. Ich bekenne die eine Taufe zur Vergebung der Sünden. Ich erwarte die Auferstehung der Toten und das Leben der kommenden Welt. Amen.`;

export const NICENE_CREED_EN = `I believe in one God, the Father Almighty, Maker of heaven and earth and of all things visible and invisible.

And in one Lord Jesus Christ, the only-begotten Son of God, begotten of His Father before all worlds, God of God, Light of Light, very God of very God, begotten, not made, being of one substance with the Father, by whom all things were made; who for us men and for our salvation came down from heaven and was incarnate by the Holy Spirit of the Virgin Mary and was made man; and was crucified also for us under Pontius Pilate. He suffered and was buried. And the third day He rose again according to the Scriptures and ascended into heaven and sits at the right hand of the Father. And He will come again with glory to judge both the living and the dead, whose kingdom will have no end.

And I believe in the Holy Spirit, the Lord and Giver of life, who proceeds from the Father and the Son, who with the Father and the Son together is worshiped and glorified, who spoke by the prophets. And I believe in one holy Christian and apostolic Church, I acknowledge one Baptism for the remission of sins, and I look for the resurrection of the dead and the life of the world to come. Amen.`;

export const NICENE_CREED_LA = `Credo in unum Deum, Patrem omnipotentem, factorem caeli et terrae, visibilium omnium et invisibilium. Et in unum Dominum Iesum Christum, Filium Dei unigenitum, et ex Patre natum ante omnia saecula: Deum de Deo, lumen de lumine, Deum verum de Deo vero, genitum, non factum, consubstantialem Patri: per quem omnia facta sunt. Qui propter nos homines et propter nostram salutem descendit de caelis, et incarnatus est de Spiritu Sancto ex Maria Virgine, et homo factus est. Crucifixus etiam pro nobis sub Pontio Pilato, passus et sepultus est, et resurrexit tertia die secundum Scripturas, et ascendit in caelum, sedet ad dexteram Patris. Et iterum venturus est cum gloria iudicare vivos et mortuos, cuius regni non erit finis. Et in Spiritum Sanctum, Dominum et vivificantem, qui ex Patre Filioque procedit, qui cum Patre et Filio simul adoratur et conglorificatur, qui locutus est per prophetas. Et unam sanctam catholicam et apostolicam Ecclesiam. Confiteor unum baptisma in remissionem peccatorum. Et exspecto resurrectionem mortuorum, et vitam venturi saeculi. Amen.`;
