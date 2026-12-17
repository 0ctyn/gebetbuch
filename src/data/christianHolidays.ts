export type HolidayId =
  | 'advent'
  | 'christmas'
  | 'epiphany'
  | 'good_friday'
  | 'easter'
  | 'ascension'
  | 'pentecost'
  | 'reformation';

export interface HolidayScene {
  sceneNumber: number;
  titleDe: string;
  titleEn: string;
  titleLa: string;
  storyDe: string;
  storyEn: string;
  storyLa: string;
  bibleRef: string;
  bibleDe: string;
  bibleEn: string;
  bibleLa: string;
}

export interface HolidayStory {
  id: HolidayId;
  nameDe: string;
  nameEn: string;
  nameLa: string;
  dateHintDe: string;
  dateHintEn: string;
  imageUrl: string;
  imageAlt: string;
  captionDe: string;
  captionEn: string;
  hymnVerseDe: string;
  hymnSource: string;
  collectDe: string;
  collectEn: string;
  collectLa: string;
  scenes: HolidayScene[];
}

export const CHRISTIAN_HOLIDAY_STORIES: HolidayStory[] = [
  {
    id: 'advent',
    nameDe: 'Adventszeit · Die Ankunft des Königs',
    nameEn: 'Advent · Arrival of the King',
    nameLa: 'Tempus Adventus',
    dateHintDe: 'Vier Sonntage vor Weihnachten',
    dateHintEn: 'Four Sundays before Christmas',
    imageUrl: '/src/assets/images/selk_zionskirche_soltau_ext.jpg',
    imageAlt: 'Zionskirche der Selbständigen Evangelisch-Lutherischen Kirche (SELK) in Soltau',
    captionDe: 'Zionskirche (SELK), Soltau · Adventszeit im Erwartungslicht Christi',
    captionEn: 'Zionskirche (SELK), Soltau · Advent Expectation of Christ',
    hymnVerseDe:
      '„Wie soll ich dich empfangen und wie begegn ich dir, o aller Welt Verlangen, o meiner Seelen Zier?“',
    hymnSource: 'Paul Gerhardt (1653) · Evangelisches Gesangbuch',
    collectDe:
      'Erwecke, Herr Jesu Christe, deine Macht und komm mit großer Kraft, auf daß wir durch deine Gnade von aller Furcht erlöset und zu freudigem Empfang deines Reiches bereitet werden. Amen.',
    collectEn:
      'Stir up Your power, O Lord Jesus Christ, and come, that by Your protection we may be rescued from all peril and joyfully receive Your kingdom. Amen.',
    collectLa:
      'Excita, quaesumus, Domine Iesu Christe, potentiam tuam et veni, ut ab imminentibus peccatorum periculis te protegente eripiamur. Amen.',
    scenes: [
      {
        sceneNumber: 1,
        titleDe: 'Die Prophezeiung in der Dunkelheit',
        titleEn: 'The Prophecy in Darkness',
        titleLa: 'Prophetia in Tenebris',
        storyDe:
          'Lange bevor die Hirten auf den Feldern bei Bethlehem das Licht sahen, sprach Gott durch den Propheten Jesaja in eine angstvolle Welt hinein. Advent heißt: Wir warten nicht ins Leere, sondern auf den verheißenen Friedefürsten.',
        storyEn:
          'Long before the shepherds saw the light on Bethlehem’s fields, God spoke through Isaiah into a fearful world. Advent means we do not wait in emptiness, but upon the promised Prince of Peace.',
        storyLa:
          'Diu antequam pastores in agris Bethlehem lucem viderunt, Deus per Isaiam prophetam mundo promisit Principem Pacis.',
        bibleRef: 'Jesaja 9,1.5 · Lutherbibel 1912',
        bibleDe:
          'Das Volk, so im Finstern wandelt, sieht ein großes Licht; und über die da wohnen im finstern Lande, scheint es hell. Denn uns ist ein Kind geboren, ein Sohn ist uns gegeben, und die Herrschaft ist auf seiner Schulter; und er heißt Wunderbar, Rat, Kraft, Held, Ewig-Vater, Friedefürst.',
        bibleEn:
          'The people who walked in darkness have seen a great light... For to us a child is born, to us a son is given; and his name shall be called Wonderful Counselor, Mighty God, Everlasting Father, Prince of Peace.',
        bibleLa:
          'Populus qui ambulabat in tenebris vidit lucem magnam... Parvulus enim natus est nobis, et filius datus est nobis: Admirabilis, Consiliarius, Deus Fortis, Pater futuri saeculi, Princeps Pacis.',
      },
      {
        sceneNumber: 2,
        titleDe: 'Der Einzug des sanftmütigen Königs',
        titleEn: 'Entry of the Gentle King',
        titleLa: 'Adventus Regis Mansueti',
        storyDe:
          'Der kommende König kommt nicht mit Streitwagen und Schwert, sondern demütig und gerecht als Helfer für die Mühseligen. Er klopft durch sein Wort an die Tür eines jeden Herzens.',
        storyEn:
          'The coming King does not arrive with war-chariots and sword, but humbly and righteously as a Savior for the weary, knocking at every heart through His Word.',
        storyLa:
          'Rex venturus non cum curribus et gladio venit, sed mansuetus et iustus Salvator per verbum suum ad cor nostrum pulsat.',
        bibleRef: 'Sacharja 9,9 & Offenbarung 3,20 · Lutherbibel 1912',
        bibleDe:
          'Siehe, dein König kommt zu dir, ein Gerechter und ein Helfer, arm, und reitet auf einem Esel. Siehe, ich stehe vor der Tür und klopfe an. So jemand meine Stimme hören wird und die Tür auftun, zu dem werde ich eingehen.',
        bibleEn:
          'Behold, your king is coming to you; righteous and having salvation is he. Behold, I stand at the door and knock. If anyone hears my voice and opens the door, I will come in to him.',
        bibleLa:
          'Ecce Rex tuus venit tibi iustus et salvator. Ecce sto ad ostium et pulso: si quis audierit vocem meam et aperuerit ianuam, intrabo ad illum.',
      },
    ],
  },
  {
    id: 'christmas',
    nameDe: 'Weihnachten · Die Geburt unseres Heilands',
    nameEn: 'Christmas · Nativity of Our Savior',
    nameLa: 'Nativitas Domini Nostri Iesu Christi',
    dateHintDe: '24.–26. Dezember · Christfest',
    dateHintEn: 'December 24–26 · Feast of the Nativity',
    imageUrl: '/src/assets/images/selk_immanuelskirche_stuttgart.jpg',
    imageAlt: 'Immanuelskirche der Selbständigen Evangelisch-Lutherischen Kirche (SELK) in Stuttgart',
    captionDe: 'Immanuelskirche (SELK), Stuttgart · „Immanuel – Gott mit uns“',
    captionEn: 'Immanuelskirche (SELK), Stuttgart · "Immanuel—God with Us"',
    hymnVerseDe:
      '„Ach mein herzliebes Jesulein, mach dir ein rein sanft Bettelein, zu ruhen in meins Herzens Schrein, daß ich nimmer vergesse dein!“',
    hymnSource: 'D. Martin Luther (1535) · Vom Himmel hoch, da komm ich her',
    collectDe:
      'Allmächtiger Gott, der du diese heilige Nacht durch die Geburt deines eingebornen Sohnes erleuchtet hast: laß das helle Licht deines Evangeliums in unseren Herzen scheinen und uns einst das ewige Licht im Himmel schauen. Amen.',
    collectEn:
      'Almighty God, You have made this most holy night shine with the brightness of the true Light: grant that as we have known the mystery of Christ on earth, we may attain His eternal joy in heaven. Amen.',
    collectLa:
      'Deus, qui hanc sacratissimam noctem veri luminis fecisti illustratione clarescere: da, quaesumus, ut cuius lucis mysteria in terra cognovimus, eius quoque gaudiis in caelo perfruamur. Amen.',
    scenes: [
      {
        sceneNumber: 1,
        titleDe: 'Der Weg nach Bethlehem und die Krippe',
        titleEn: 'Journey to Bethlehem and the Manger',
        titleLa: 'Iter in Bethlehem et Praesepium',
        storyDe:
          'Im Römischen Reich geht ein Gebot zur Zählung aus, doch im Verborgenen lenkt Gott die Weltgeschichte auf eine unscheinbare Stadt im jüdischen Bergland. Weil in der Herberge kein Raum ist, legt sich der Schöpfer Himmels und der Erden in eine einfache Futterkrippe — für uns arm geworden.',
        storyEn:
          'An imperial decree sets the whole world in motion, yet God quietly guides history toward a humble town in Judea. Because there is no room in the inn, the Creator of heaven and earth lies in a simple manger—made poor for our sake.',
        storyLa:
          'Exiit edictum a Caesare Augusto; sed Deus occulto consilio ad humilem urbem Bethlehem historiae cursum dirigit, ubi Creator mundi in praesepio reclinatur.',
        bibleRef: 'Lukas 2,1.4–7 · Lutherbibel 1912',
        bibleDe:
          'Es begab sich aber zu der Zeit, daß ein Gebot von dem Kaiser Augustus ausging, daß alle Welt geschätzt würde. Da machte sich auf auch Joseph aus Galiläa in die Stadt Davids, die da heißt Bethlehem, mit seinem vertrauten Weibe. Und als sie daselbst waren, kam die Zeit, daß sie gebären sollte. Und sie gebar ihren ersten Sohn und wickelte ihn in Windeln und legte ihn in eine Krippe; denn sie hatten sonst keinen Raum in der Herberge.',
        bibleEn:
          'In those days a decree went out from Caesar Augustus that all the world should be registered. And Joseph also went up from Galilee to the city of David, which is called Bethlehem. And she gave birth to her firstborn son and wrapped him in swaddling cloths and laid him in a manger, because there was no place for them in the inn.',
        bibleLa:
          'Factum est autem in diebus illis, exiit edictum a Caesare Augusto... Et peperit filium suum primogenitum, et pannis eum involvit, et reclinavit eum in praesepio, quia non erat eis locus in diversorio.',
      },
      {
        sceneNumber: 2,
        titleDe: 'Die Botschaft an die Hirten auf dem Felde',
        titleEn: 'Tidings to the Shepherds',
        titleLa: 'Evangelium Pastoribus Nuntiatum',
        storyDe:
          'Nicht zuerst den Mächtigen im Palast zu Jerusalem wird die Botschaft verkündigt, sondern einfachen Hirten bei ihrer Nachtwache. Die Herrlichkeit des Herrn umleuchtet die Dunkelheit, und der Engel ruft das schönste Evangelium aus: „Euch ist heute der Heiland geboren!“',
        storyEn:
          'The glad tidings are not first announced to rulers in Jerusalem’s palaces, but to humble shepherds keeping watch by night. The glory of the Lord shines around them: "For unto you is born this day a Savior!"',
        storyLa:
          'Non regibus in palatiis, sed humilibus pastoribus noctu vigiliam agentibus angelus Domini magnam laetitiam annuntiat: Natus est vobis hodie Salvator!',
        bibleRef: 'Lukas 2,8–14 · Lutherbibel 1912',
        bibleDe:
          'Und es waren Hirten in derselben Gegend auf dem Felde bei den Hürden, die hüteten des Nachts ihre Herde. Und siehe, des Herrn Engel trat zu ihnen, und die Klarheit des Herrn leuchtete um sie; und sie fürchteten sich sehr. Und der Engel sprach zu ihnen: Fürchtet euch nicht! Siehe, ich verkündige euch große Freude, die allem Volk widerfahren wird; denn euch ist heute der Heiland geboren, welcher ist Christus, der Herr, in der Stadt David. Ehre sei Gott in der Höhe und Friede auf Erden und den Menschen ein Wohlgefallen!',
        bibleEn:
          'And in the same region there were shepherds out in the field, keeping watch over their flock by night. And the angel said to them, "Fear not, for behold, I bring you good news of great joy that will be for all the people. For unto you is born this day in the city of David a Savior, who is Christ the Lord. Glory to God in the highest, and on earth peace!"',
        bibleLa:
          'Et pastores erant in regione eadem vigilantes... Et dixit illis angelus: Nolite timere; ecce enim evangelizo vobis gaudium magnum, quia natus est vobis hodie Salvator, qui est Christus Dominus. Gloria in altissimis Deo, et in terra pax!',
      },
      {
        sceneNumber: 3,
        titleDe: 'Das Wort ward Fleisch und wohnete unter uns',
        titleEn: 'The Word Became Flesh',
        titleLa: 'Verbum Caro Factum Est',
        storyDe:
          'Der Evangelist Johannes blickt hinter das sichtbare Wunder der Krippe: Der von Ewigkeit bei Gott war, nimmt unsere Menschennatur an, um uns zu Kindern Gottes zu machen — aus Gnade um Gnade.',
        storyEn:
          'St. John looks behind the visible wonder of the manger: He who was from eternity with God takes on our human flesh to make us children of God—grace upon grace.',
        storyLa:
          'Ioannes evangelista mysterium incarnati Verbi aperit: Qui in principio erat apud Deum, carnem nostram assumpsit ut nos filios Dei faceret.',
        bibleRef: 'Johannes 1,14.16 · Lutherbibel 1912',
        bibleDe:
          'Und das Wort ward Fleisch und wohnete unter uns, und wir sahen seine Herrlichkeit, eine Herrlichkeit als des eingebornen Sohnes vom Vater, voller Gnade und Wahrheit. Und von seiner Fülle haben wir alle genommen Gnade um Gnade.',
        bibleEn:
          'And the Word became flesh and dwelt among us, and we have seen his glory, glory as of the only Son from the Father, full of grace and truth. For from his fullness we have all received, grace upon grace.',
        bibleLa:
          'Et Verbum caro factum est et habitavit in nobis, et vidimus gloriam eius, gloriam quasi Unigeniti a Patre, plenum gratiae et veritatis.',
      },
    ],
  },
  {
    id: 'epiphany',
    nameDe: 'Epiphanias · Das Licht der Heiden',
    nameEn: 'Epiphany · Light to the Nations',
    nameLa: 'Epiphania Domini',
    dateHintDe: '6. Januar · Erscheinung des Herrn',
    dateHintEn: 'January 6 · Manifestation of Christ',
    imageUrl: '/src/assets/images/selk_st_johannis_bleckmar_altar.jpg',
    imageAlt: 'Altarraum der St.-Johannis-Kirche (SELK) in Bleckmar',
    captionDe: 'Altarraum der St.-Johannis-Kirche (SELK), Bleckmar · Licht der Völker',
    captionEn: 'Sanctuary of St. John Lutheran Church (SELK), Bleckmar · Light to the Nations',
    hymnVerseDe:
      '„Wie schön leuchtet der Morgenstern voll Gnad und Wahrheit von dem Herrn, die süße Wurzel Jesse!“',
    hymnSource: 'Philipp Nicolai (1599) · Evangelisches Gesangbuch',
    collectDe:
      'Herr Gott, himmlischer Vater, der du deinen eingebornen Sohn durch einen Stern den Weisen aus Morgenland offenbaret hast: führe auch uns durch das Licht deines Wortes zu ihm, daß wir ihn im Glauben anbeten. Amen.',
    collectEn:
      'O God, by the leading of a star You manifested Your only Son to the peoples of the earth: lead us by Your Word to behold His glory by faith. Amen.',
    collectLa:
      'Deus, qui hodierna die Unigenitum tuum gentibus stella duce revelasti: concede propitius, ut qui iam te ex fide cognovimus, ad contemplandam speciem tuae celsitudinis perducamur. Amen.',
    scenes: [
      {
        sceneNumber: 1,
        titleDe: 'Der Stern über dem Hause',
        titleEn: 'The Star Over the House',
        titleLa: 'Stella Supra Domum',
        storyDe:
          'Aus dem fernen Morgenland brechen Weise auf, geleitet vom Zeichen des Himmels und der Schrift der Propheten. Als sie das Kind finden, fallen sie nieder und bringen Gold, Weihrauch und Myrrhe — Zeichen des Königs, des wahren Gottes und seines kommenden Leidens für uns.',
        storyEn:
          'Wise men set out from the East guided by the star and the prophetic Scriptures. Finding the Child, they fall down in worship with gold, frankincense, and myrrh—honoring the King, true God, and our Redeemer.',
        storyLa:
          'Magi ab Oriente stella duce profecti sunt; invento puero Iesu procidentes adoraverunt eum et obtulerunt aurum, thus et myrrham.',
        bibleRef: 'Matthäus 2,1–2.10–11 · Lutherbibel 1912',
        bibleDe:
          'Da Jesus geboren war zu Bethlehem im jüdischen Lande zur Zeit des Königs Herodes, siehe, da kamen die Weisen vom Morgenland gen Jerusalem und sprachen: Wo ist der neugeborne König der Juden? Wir haben seinen Stern gesehen im Morgenland und sind gekommen, ihn anzubeten. Da sie den Stern sahen, wurden sie hoch erfreut, und gingen in das Haus und fanden das Kindlein, und fielen nieder und beteten es an.',
        bibleEn:
          'Now after Jesus was born in Bethlehem of Judea in the days of Herod the king, behold, wise men from the east came to Jerusalem, saying, "Where is he who has been born king of the Jews? For we saw his star when it rose and have come to worship him." When they saw the star, they rejoiced exceedingly with great joy.',
        bibleLa:
          'Cum ergo natus esset Iesus in Bethlehem Iudae... ecce magi ab Oriente venerunt Ierosolymam dicentes: Ubi est qui natus est rex Iudaeorum? Vidimus enim stellam eius in Oriente et venimus adorare eum.',
      },
    ],
  },
  {
    id: 'good_friday',
    nameDe: 'Karfreitag · Das Opfer auf Golgatha',
    nameEn: 'Good Friday · Sacrifice at Calvary',
    nameLa: 'Feria Sexta in Parasceve',
    dateHintDe: 'Freitag vor Ostern · Passion des Herrn',
    dateHintEn: 'Friday before Easter · Passion of Our Lord',
    imageUrl: '/src/assets/images/selk_heilig_kreuz_berlin_wilmersdorf.jpg',
    imageAlt: 'Kirche Zum Heiligen Kreuz der SELK in Berlin-Wilmersdorf',
    captionDe: 'Kirche Zum Heiligen Kreuz (SELK), Berlin-Wilmersdorf · „Es ist vollbracht!“',
    captionEn: 'Holy Cross Church (SELK), Berlin-Wilmersdorf · "It Is Finished!"',
    hymnVerseDe:
      '„O Haupt voll Blut und Wunden, voll Schmerz und voller Hohn, o Haupt, zum Spott gebunden mit einer Dornenkron!“',
    hymnSource: 'Paul Gerhardt (1656) · Nach Bernhard von Clairvaux',
    collectDe:
      'Allmächtiger Gott, siehe gnädiglich an diese deine Gemeinde, für welche unser Herr Jesus Christus sich nicht gescheut hat, in der Sünder Hände übergeben zu werden und des Kreuzes Pein zu leiden. Amen.',
    collectEn:
      'Almighty God, look with mercy upon this Your family, for which our Lord Jesus Christ was willing to be betrayed into the hands of sinners and to suffer death upon the cross. Amen.',
    collectLa:
      'Respice, quaesumus, Domine, super hanc familiam tuam, pro qua Dominus noster Iesus Christus non dubitavit manibus tradi nocentium et crucis subire tormentum. Amen.',
    scenes: [
      {
        sceneNumber: 1,
        titleDe: 'Vater, vergib ihnen!',
        titleEn: 'Father, Forgive Them!',
        titleLa: 'Pater, Dimitte Illis',
        storyDe:
          'Um die sechste Stunde legt sich Finsternis über das ganze Land. Zwischen zwei Übeltätern hängt der Unschuldige am Holz. Sein erstes Wort am Kreuz ist kein Fluch über seine Feinde, sondern fürbittendes Erbarmen.',
        storyEn:
          'At the sixth hour darkness covers the whole land. Between two criminals hangs the Innocent One upon the wood. His first word from the cross is not vengeance, but interceding mercy.',
        storyLa:
          'Hora sexta tenebrae factae sunt super universam terram. Inter duos latrones pendet Innocens, pro inimicis suis orans.',
        bibleRef: 'Lukas 23,33–34.42–43 · Lutherbibel 1912',
        bibleDe:
          'Und als sie kamen an die Stätte, die da heißt Schädelstätte, kreuzigten sie ihn daselbst und die Übeltäter mit ihm, einen zur Rechten und einen zur Linken. Jesus aber sprach: Vater, vergib ihnen; denn sie wissen nicht, was sie tun! Und zu dem Übeltäter sprach er: Wahrlich, ich sage dir: Heute wirst du mit mir im Paradiese sein.',
        bibleEn:
          'And when they came to the place that is called The Skull, there they crucified him, and the criminals, one on his right and one on his left. And Jesus said, "Father, forgive them, for they know not what they do." And he said to the thief, "Truly, I say to you, today you will be with me in paradise."',
        bibleLa:
          'Et postquam venerunt in locum qui vocatur Calvariae, ibi crucifixerunt eum. Iesus autem dicebat: Pater, dimitte illis, non enim sciunt quid faciunt. Amen dico tibi: Hodie mecum eris in paradiso.',
      },
      {
        sceneNumber: 2,
        titleDe: 'Es ist vollbracht!',
        titleEn: 'It Is Finished!',
        titleLa: 'Consummatum Est',
        storyDe:
          'Der Vorhang im Tempel zerreißt von oben bis unten: Der Weg zu Gott steht jedem Sünder offen. Mit dem Ruf „Es ist vollbracht!“ bezahlt Christus unsere ganze Schuld ein für allemal.',
        storyEn:
          'The temple curtain tears from top to bottom: the way to God stands open for every sinner. With the cry "It is finished!" Christ pays our full debt once for all.',
        storyLa:
          'Velum templi scissum est a summo usque deorsum. Clamore „Consummatum est!“ Christus omne debitum nostrum semel persolvit.',
        bibleRef: 'Johannes 19,28–30 · Lutherbibel 1912',
        bibleDe:
          'Darnach, als Jesus wußte, daß schon alles vollbracht war, spricht er: Mich dürstet! Da nun Jesus den Essig genommen hatte, sprach er: Es ist vollbracht! und neigte das Haupt und verschied.',
        bibleEn:
          'After this, Jesus, knowing that all was now finished, said, "I thirst." When Jesus had received the sour wine, he said, "It is finished," and he bowed his head and gave up his spirit.',
        bibleLa:
          'Postea sciens Iesus quia iam omnia consummata sunt, dixit: Sitio. Cum ergo accepisset acetum, dixit: Consummatum est. Et inclinato capite tradidit spiritum.',
      },
    ],
  },
  {
    id: 'easter',
    nameDe: 'Ostern · Auferstehung unseres Herrn',
    nameEn: 'Easter · Resurrection of the Lord',
    nameLa: 'Pascha · Resurrectio Domini',
    dateHintDe: 'Ostersonntag & Osterzeit',
    dateHintEn: 'Easter Sunday & Paschal Season',
    imageUrl: '/src/assets/images/selk_st_johannis_bleckmar_ext.jpg',
    imageAlt: 'St.-Johannis-Kirche der Selbständigen Evangelisch-Lutherischen Kirche (SELK) in Bleckmar',
    captionDe: 'St.-Johannis-Kirche (SELK), Bleckmar · Der Tod ist verschlungen in den Sieg!',
    captionEn: 'St. John Lutheran Church (SELK), Bleckmar · Death Is Swallowed Up in Victory!',
    hymnVerseDe:
      '„Christ lag in Todesbanden für unsre Sünd gegeben; er ist wieder erstanden und hat uns bracht das Leben. Halleluja!“',
    hymnSource: 'D. Martin Luther (1524) · Evangelisches Gesangbuch',
    collectDe:
      'Allmächtiger Gott, der du durch deinen eingebornen Sohn den Tod überwunden und uns das Tor zum ewigen Leben aufgetan hast: gib, daß wir im Glauben an seine Auferstehung täglich zu einem neuen Leben erwecket werden. Amen.',
    collectEn:
      'Almighty God, through Your only-begotten Son Jesus Christ You overcame death and opened to us the gate of everlasting life: grant that we may rise daily in newness of life. Amen.',
    collectLa:
      'Deus, qui hodierna die per Unigenitum tuum aeternitatis nobis aditum devicta morte reserasti: vota nostra, quae praeveniendo aspiras, etiam adiuvando prosequere. Amen.',
    scenes: [
      {
        sceneNumber: 1,
        titleDe: 'Der Stein ist abgewälzet',
        titleEn: 'The Stone Rolled Away',
        titleLa: 'Lapis Revolutus',
        storyDe:
          'Früh am ersten Tag der Woche erbebt die Erde. Der Stein vor dem Felsengrab liegt beiseite gewälzt — nicht damit Christus herauskonnte, sondern damit die Jünger hineinsehen und glauben: Das Grab ist leer!',
        storyEn:
          'Early on the first day of the week the earth quakes. The stone is rolled back—not to let Christ out, but so His disciples may look inside and believe: the tomb is empty!',
        storyLa:
          'Mane prima sabbati factus est terraemotus magnus: angelus Domini revolvit lapidem ut discipuli sepulcrum vacuum viderent.',
        bibleRef: 'Matthäus 28,1–6 · Lutherbibel 1912',
        bibleDe:
          'Und siehe, es geschah ein großes Erdbeben. Denn der Engel des Herrn kam vom Himmel herab, trat hinzu und wälzte den Stein von der Tür und setzte sich darauf. Aber der Engel sprach zu den Weibern: Fürchtet euch nicht! Ich weiß, daß ihr Jesum, den Gekreuzigten, suchet. Er ist nicht hier; er ist auferstanden, wie er gesagt hat. Kommet her und sehet die Stätte, da der Herr gelegen hat.',
        bibleEn:
          'And behold, there was a great earthquake, for an angel of the Lord descended from heaven and rolled back the stone. But the angel said, "Do not be afraid, for I know that you seek Jesus who was crucified. He is not here, for he has risen, as he said."',
        bibleLa:
          'Et ecce terraemotus factus est magnus; angelus enim Domini descendit de caelo et revolvit lapidem. Dixit autem: Nolite timere; scio enim quod Iesum qui crucifixus est quaeritis. Non est hic; surrexit enim, sicut dixit.',
      },
      {
        sceneNumber: 2,
        titleDe: 'Auf dem Wege nach Emmaus',
        titleEn: 'On the Road to Emmaus',
        titleLa: 'In Itinere Emmaus',
        storyDe:
          'Am Abend des Ostertages geht der Auferstandene selbst unerkannt neben betrübten Jüngern, legt ihnen die Schrift aus und offenbart sich beim Brotbrechen: „Bleibe bei uns; denn es will Abend werden!“',
        storyEn:
          'On Easter evening the Risen Lord Himself walks with sorrowful disciples, opens the Scriptures, and makes Himself known in the breaking of bread: "Abide with us, for it is toward evening!"',
        storyLa:
          'Vespere diei Paschae ipse Dominus resuscitatus cum discipulis ambulans Scripturas aperuit et in fractione panis cognitus est.',
        bibleRef: 'Lukas 24,29–32 · Lutherbibel 1912',
        bibleDe:
          'Und sie nötigten ihn und sprachen: Bleibe bei uns; denn es will Abend werden, und der Tag hat sich geneiget. Und er ging hinein, bei ihnen zu bleiben. Und es geschah, da er mit ihnen zu Tische saß, nahm er das Brot, dankte, brach’s und gab’s ihnen. Da wurden ihre Augen geöffnet, und sie erkannten ihn.',
        bibleEn:
          'They urged him strongly, saying, "Stay with us, for it is toward evening and the day is now far spent." When he was at table with them, he took the bread and blessed and broke it and gave it to them. And their eyes were opened, and they recognized him.',
        bibleLa:
          'Et coegerunt illum dicentes: Mane nobiscum, quoniam advesperascit. Et factum est dum recumberet cum eis, accepit panem et benedixit ac fregit et porrigebat illis. Et aperti sunt oculi eorum, et cognoverunt eum.',
      },
    ],
  },
  {
    id: 'ascension',
    nameDe: 'Christi Himmelfahrt',
    nameEn: 'Ascension of Our Lord',
    nameLa: 'Ascensio Domini in Caelum',
    dateHintDe: '40 Tage nach Ostern',
    dateHintEn: '40 Days after Easter',
    imageUrl: '/src/assets/images/selk_trinitatiskirche_muenchen.jpg',
    imageAlt: 'Trinitatiskirche der Selbständigen Evangelisch-Lutherischen Kirche (SELK) in München',
    captionDe: 'Trinitatiskirche (SELK), München · Christus regiert zur Rechten des Vaters',
    captionEn: 'Trinity Church (SELK), Munich · Christ Reigns at the Father’s Right Hand',
    hymnVerseDe:
      '„Gen Himmel aufgefahren ist mit großer Freud Herr Jesus Christ, der Tod und Teufel überwunden hat.“',
    hymnSource: 'Alt-lutherisches Oster- und Himmelfahrtslied',
    collectDe:
      'Allmächtiger Gott, gleichwie wir glauben, daß dein eingeborner Sohn gen Himmel aufgefahren ist: so verleihe uns, daß wir auch im Herzen gen Himmel fahren und allezeit bei ihm wohnen. Amen.',
    collectEn:
      'Grant, Almighty God, that like as we believe Your only-begotten Son to have ascended into the heavens, so we may also in heart and mind thither ascend and continually dwell with Him. Amen.',
    collectLa:
      'Concede, quaesumus, omnipotens Deus, ut qui hodierna die Unigenitum tuum ad caelos ascendisse credimus, ipsi quoque mente in caelestibus habitemus. Amen.',
    scenes: [
      {
        sceneNumber: 1,
        titleDe: 'Mit erhobenen Händen gesegnet',
        titleEn: 'Blessed with Uplifted Hands',
        titleLa: 'Benedictio Domini Ascendentis',
        storyDe:
          'Vierzig Tage nach der Auferstehung führt Jesus seine Jünger hinaus bis gen Bethanien, hebt seine Hände auf, segnet sie und wird emporgehoben — nicht um uns zu verlassen, sondern um überall bei den Seinen zu sein und uns vor dem Vater zu vertreten.',
        storyEn:
          'Forty days after His resurrection Jesus leads His disciples out to Bethany, lifts up His hands, blesses them, and ascends—not abandoning us, but reigning everywhere with His Church and interceding for us.',
        storyLa:
          'Quadraginta dies post resurrectionem Dominus elevatis manibus discipulis benedixit et in caelum receptus est ut ubique nobiscum esset.',
        bibleRef: 'Apostelgeschichte 1,9–11 & Lukas 24,50–51 · Lutherbibel 1912',
        bibleDe:
          'Und da er solches gesagt, ward er aufgehoben zusehends, und eine Wolke nahm ihn auf vor ihren Augen weg. Dieser Jesus, welcher von euch ist aufgenommen gen Himmel, wird kommen, wie ihr ihn gesehen habt gen Himmel fahren.',
        bibleEn:
          'And when he had said these things, as they were looking on, he was lifted up, and a cloud took him out of their sight. This Jesus, who was taken up from you into heaven, will come in the same way as you saw him go into heaven.',
        bibleLa:
          'Et cum haec dixisset, videntibus illis elevatus est, et nubes suscepit eum ab oculis eorum. Hic Iesus qui assumptus est a vobis in caelum, sic veniet quemadmodum vidistis eum euntem in caelum.',
      },
    ],
  },
  {
    id: 'pentecost',
    nameDe: 'Pfingsten · Die Sendung des Heiligen Geistes',
    nameEn: 'Pentecost · Outpouring of the Spirit',
    nameLa: 'Dominica Pentecostes',
    dateHintDe: '50 Tage nach Ostern · Geburtstag der Kirche',
    dateHintEn: '50 Days after Easter',
    imageUrl: '/src/assets/images/selk_dreieinigkeitskirche_berlin_steglitz.jpg',
    imageAlt: 'Evangelisch-Lutherische Dreieinigkeitskirche (SELK) in Berlin-Steglitz',
    captionDe: 'Dreieinigkeitskirche (SELK), Berlin-Steglitz · Pfingstfest der Kirche',
    captionEn: 'Holy Trinity Lutheran Church (SELK), Berlin-Steglitz · Feast of Pentecost',
    hymnVerseDe:
      '„Komm, Heiliger Geist, Herre Gott, erfüll mit deiner Gnaden Gut deiner Gläubigen Herz, Mut und Sinn; dein brünstig Lieb entzünd in ihn’n!“',
    hymnSource: 'D. Martin Luther (1524) · Pfingstlied',
    collectDe:
      'Herr Gott, der du am Pfingstfest die Herzen der Gläubigen durch das Licht deines Heiligen Geistes unterwiesen hast: gib uns durch denselben Geist rechten Verstand und allezeit Freude an seinem heiligen Trost. Amen.',
    collectEn:
      'O God, who at Pentecost taught the hearts of Your faithful people by sending them the light of Your Holy Spirit: grant us by the same Spirit to have a right judgment in all things and evermore to rejoice in His holy comfort. Amen.',
    collectLa:
      'Deus, qui hodierna die corda fidelium Sancti Spiritus illustratione docuisti: da nobis in eodem Spiritu recta sapere et de eius semper consolatione gaudere. Amen.',
    scenes: [
      {
        sceneNumber: 1,
        titleDe: 'Brausen vom Himmel und feurige Zungen',
        titleEn: 'Rushing Wind and Tongues of Fire',
        titleLa: 'Sonitus de Caelo et Linguae Ignis',
        storyDe:
          'Am fünfzigsten Tag nach Ostern sind die Jünger einmütig beieinander. Plötzlich fährt ein Brausen vom Himmel, erfüllt das ganze Haus, und der Heilige Geist schenkt Mut, die großen Taten Gottes in allen Sprachen der Welt zu verkündigen.',
        storyEn:
          'On the fiftieth day after Easter the disciples are gathered together. Suddenly a sound like a rushing wind fills the house, and the Holy Spirit gives boldness to proclaim the mighty works of God in every tongue.',
        storyLa:
          'Cum complerentur dies Pentecostes, factus est repente de caelo sonus tamquam advenientis spiritus vehementis, et repleti sunt omnes Spiritu Sancto.',
        bibleRef: 'Apostelgeschichte 2,1–4.11 · Lutherbibel 1912',
        bibleDe:
          'Und als der Tag der Pfingsten erfüllet war, waren sie alle einmütig beieinander. Und es geschah schnell ein Brausen vom Himmel wie eines gewaltigen Windes und erfüllte das ganze Haus, da sie saßen. Und sie wurden alle voll des Heiligen Geistes und fingen an zu predigen mit anderen Zungen, wie der Geist ihnen gab auszusprechen.',
        bibleEn:
          'When the day of Pentecost arrived, they were all together in one place. And suddenly there came from heaven a sound like a mighty rushing wind, and they were all filled with the Holy Spirit and began to speak in other tongues as the Spirit gave them utterance.',
        bibleLa:
          'Et factus est repente de caelo sonus... Et repleti sunt omnes Spiritu Sancto, et coeperunt loqui variis linguis, prout Spiritus Sanctus dabat eloqui illis.',
      },
    ],
  },
  {
    id: 'reformation',
    nameDe: 'Reformationsfest · Allein aus Gnaden',
    nameEn: 'Reformation Day · Saved by Grace Alone',
    nameLa: 'Festum Reformationis (31. Octobris)',
    dateHintDe: '31. Oktober · Tag der 95 Thesen (1517)',
    dateHintEn: 'October 31 · Anniversary of 1517',
    imageUrl: '/src/assets/images/selk_st_johannes_oberursel.jpg',
    imageAlt: 'St.-Johannes-Kirche der Selbständigen Evangelisch-Lutherischen Kirche (SELK) in Oberursel (Taunus)',
    captionDe: 'St.-Johannes-Kirche (SELK), Oberursel · Allein aus Gnaden durch den Glauben',
    captionEn: 'St. John Lutheran Church (SELK), Oberursel · Saved by Grace Alone Through Faith',
    hymnVerseDe:
      '„Ein feste Burg ist unser Gott, ein gute Wehr und Waffen; er hilft uns frei aus aller Not, die uns jetzt hat betroffen.“',
    hymnSource: 'D. Martin Luther (1529) · Nach Psalm 46',
    collectDe:
      'Allmächtiger, barmherziger Gott, bewahre deine Christenheit bei dem klaren Licht deines heiligen Evangeliums und halte alle Finsternis des Irrtums fern von deiner Gemeinde; durch Jesum Christum, unsern Herrn. Amen.',
    collectEn:
      'Almighty and merciful God, preserve Your Church in the clear light of Your holy Gospel, and keep all darkness of error far from us; through Jesus Christ our Lord. Amen.',
    collectLa:
      'Omnipotens, misericors Deus, conserva Ecclesiam tuam in clara luce sancti Evangelii tui et repelle omnes tenebras erroris; per Christum Dominum nostrum. Amen.',
    scenes: [
      {
        sceneNumber: 1,
        titleDe: 'Die Wiederentdeckung der Gerechtigkeit Gottes',
        titleEn: 'Rediscovery of the Gospel',
        titleLa: 'Redemptio per Solam Fidem',
        storyDe:
          'Im Oktober 1517 ruft Martin Luther die Kirche zur Buße und zurück zum klaren Wort der Heiligen Schrift. Durch das Studium des Römerbriefes bricht das Licht durch: „Der Gerechte wird seines Glaubens leben!“ Nicht unsere Werke kaufen Gottes Gnade, sondern Christus schenkt sie umsonst.',
        storyEn:
          'In October 1517 Martin Luther calls the Church back to repentance and Holy Scripture. Through Romans the light breaks through: "The righteous shall live by faith!" Christ freely gives what works could never buy.',
        storyLa:
          'Mense Octobri anno MDXVII Martinus Lutherus Ecclesiam ad Scripturam Sacram revocavit: Iustus ex fide vivit, gratia gratis data per Christum!',
        bibleRef: 'Römer 3,23–24.28 & Epheser 2,8 · Lutherbibel 1912',
        bibleDe:
          'Sie sind allzumal Sünder und mangeln des Ruhms, den sie bei Gott haben sollten, und werden ohne Verdienst gerecht aus seiner Gnade durch die Erlösung, so durch Christum Jesum geschehen ist. So halten wir nun dafür, daß der Mensch gerecht werde ohne des Gesetzes Werke, allein durch den Glauben.',
        bibleEn:
          'For all have sinned and fall short of the glory of God, and are justified by his grace as a gift, through the redemption that is in Christ Jesus. For we hold that one is justified by faith apart from works of the law.',
        bibleLa:
          'Omnes enim peccaverunt et egent gloria Dei, iustificati gratis per gratiam ipsius per redemptionem quae est in Christo Iesu.',
      },
    ],
  },
];

function isSameLocalDay(a: Date, b: Date): boolean {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

function addDaysLocal(base: Date, days: number): Date {
  const d = new Date(base.getFullYear(), base.getMonth(), base.getDate());
  d.setDate(d.getDate() + days);
  return d;
}

/**
 * Anonymous Gregorian algorithm for Western Easter Sunday
 */
function getEasterSunday(year: number): Date {
  const a = year % 19;
  const b = Math.floor(year / 100);
  const c = year % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31); // 3=March, 4=April
  const day = ((h + l - 7 * m + 114) % 31) + 1;
  return new Date(year, month - 1, day);
}

function isAdventSunday(date: Date): boolean {
  if (date.getDay() !== 0) return false;
  const year = date.getFullYear();
  const christmasDay = new Date(year, 11, 25);
  const daysSinceSun = christmasDay.getDay() === 0 ? 7 : christmasDay.getDay();
  const fourthAdvent = new Date(year, 11, 25 - daysSinceSun);
  const firstAdvent = addDaysLocal(fourthAdvent, -21);
  for (let offset = 0; offset <= 21; offset += 7) {
    if (isSameLocalDay(date, addDaysLocal(firstAdvent, offset))) {
      return true;
    }
  }
  return false;
}

export function getActiveHolidaysForDate(date = new Date()): HolidayStory[] {
  const year = date.getFullYear();
  const month = date.getMonth() + 1;
  const day = date.getDate();
  const easter = getEasterSunday(year);

  const activeIds = new Set<HolidayId>();

  // 1.–4. Adventssonntag
  if (isAdventSunday(date)) {
    activeIds.add('advent');
  }

  // Weihnachten: Heiligabend (24.12.) sowie 1. & 2. Weihnachtstag (25.–26.12.)
  if (month === 12 && day >= 24 && day <= 26) {
    activeIds.add('christmas');
  }

  // Epiphanias: 6. Januar
  if (month === 1 && day === 6) {
    activeIds.add('epiphany');
  }

  // Karfreitag: Karfreitag (Ostern - 2 Tage)
  if (isSameLocalDay(date, addDaysLocal(easter, -2))) {
    activeIds.add('good_friday');
  }

  // Ostern: Ostersonntag & Ostermontag
  if (isSameLocalDay(date, easter) || isSameLocalDay(date, addDaysLocal(easter, 1))) {
    activeIds.add('easter');
  }

  // Christi Himmelfahrt: Ostern + 39 Tage
  if (isSameLocalDay(date, addDaysLocal(easter, 39))) {
    activeIds.add('ascension');
  }

  // Pfingsten: Pfingstsonntag & Pfingstmontag
  if (
    isSameLocalDay(date, addDaysLocal(easter, 49)) ||
    isSameLocalDay(date, addDaysLocal(easter, 50))
  ) {
    activeIds.add('pentecost');
  }

  // Reformationstag: 31. Oktober
  if (month === 10 && day === 31) {
    activeIds.add('reformation');
  }

  return CHRISTIAN_HOLIDAY_STORIES.filter((h) => activeIds.has(h.id));
}

