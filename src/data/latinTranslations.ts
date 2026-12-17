export const CORE_PRAYERS_LA = {
  signOfCross: 'In nomine Patris, et Filii, et Spiritus Sancti. Amen.',
  creed:
    'Credo in Deum Patrem omnipotentem, Creatorem caeli et terrae. Et in Iesum Christum, Filium eius unicum, Dominum nostrum, qui conceptus est de Spiritu Sancto, natus ex Maria Virgine, passus sub Pontio Pilato, crucifixus, mortuus et sepultus, descendit ad inferos, tertia die resurrexit a mortuis, ascendit ad caelos, sedet ad dexteram Dei Patris omnipotentis, inde venturus est iudicare vivos et mortuos. Credo in Spiritum Sanctum, sanctam Ecclesiam catholicam, sanctorum communionem, remissionem peccatorum, carnis resurrectionem, vitam aeternam. Amen.',
  lordsPrayer:
    'Pater noster, qui es in caelis, sanctificetur nomen tuum. Adveniat regnum tuum. Fiat voluntas tua, sicut in caelo et in terra. Panem nostrum quotidianum da nobis hodie, et dimitte nobis debita nostra, sicut et nos dimittimus debitoribus nostris. Et ne nos inducas in tentationem, sed libera nos a malo. Quia tuum est regnum et potestas et gloria in saecula. Amen.',
  gloria:
    'Gloria Patri, et Filio, et Spiritui Sancto. Sicut erat in principio, et nunc, et semper, et in saecula saeculorum. Amen.',
  jesusPrayer: 'Domine Iesu Christe, Fili Dei, miserere mei peccatoris.',
  agnusDei: 'Agnus Dei, qui tollis peccata mundi, miserere nobis; dona nobis pacem.',
  kyrie: 'Kyrie eleison. Christe eleison. Kyrie eleison.',
  teDeum:
    'Te Deum laudamus: te Dominum confitemur. Te aeternum Patrem omnis terra veneratur. Tibi omnes angeli, tibi caeli et universae potestates proclamant: Sanctus, Sanctus, Sanctus Dominus Deus Sabaoth! Pleni sunt caeli et terra maiestatis gloriae tuae. Salvum fac populum tuum, Domine, et benedic hereditati tuae. In te, Domine, speravi: non confundar in aeternum. Amen.',
};

export const OFFICE_LA: Record<
  string,
  {
    title: string;
    opening: string;
    psalm: string;
    reading: string;
    canticle: string;
    lutherPrayer: string;
    collect: string;
    blessing: string;
  }
> = {
  matutin: {
    title: 'Matutina · Oratio Matutina',
    opening: 'V: Domine, labia mea aperies. — R: Et os meum annuntiabit laudem tuam. (Ps 51,17)',
    psalm:
      'Levavi oculos meos in montes, unde veniet auxilium mihi. Auxilium meum a Domino, qui fecit caelum et terram. Non det in commotionem pedem tuum, neque dormitet qui custodit te. Dominus custodiat te ab omni malo: custodiat animam tuam Dominus. (Ps 121)',
    reading:
      'Misericordiae Domini quia non sumus consumpti, quia non defecerunt miserationes eius; novae diluculo, multa est fides tua. Pars mea Dominus, dixit anima mea; propterea exspectabo eum. (Thr 3,22–24)',
    canticle:
      'Benedictus Dominus Deus Israel, quia visitavit et fecit redemptionem plebis suae, et erexit cornu salutis nobis in domo David pueri sui, per viscera misericordiae Dei nostri, in quibus visitavit nos oriens ex alto, ad dirigendos pedes nostros in viam pacis. (Lc 1,68–79)',
    lutherPrayer:
      'Gratias ago tibi, Pater caelestis, per Iesum Christum Filium tuum dilectum, quod me hac nocte ab omni damno et periculo custodieris; atque oro te, ut me hoc quoque die custodias a peccatis et omni malo, quo tibi omnia opera mea et vita placeant. Tibi enim me, corpus et animam meam et omnia in manus tuas commendo. Sanctus angelus tuus sit mecum, ne inimicus malus ullam in me potestatem inveniat. Amen.',
    collect:
      'Omnipotens, aeterne Deus, qui nos ad initium huius diei pervenire fecisti: tua nos hodie virtute conserva, ut in nullum peccatum declinemus, sed semper ad tuam iustitiam faciendam nostra procedant eloquia et opera; per Iesum Christum Dominum nostrum. Amen.',
    blessing:
      'Benedicat tibi Dominus et custodiat te; ostendat Dominus faciem suam tibi et misereatur tui; convertat Dominus vultum suum ad te et det tibi pacem. Amen. (Num 6,24–26)',
  },
  sext: {
    title: 'Hora Sexta · Oratio Meridiana',
    opening: 'V: Deus, in adiutorium meum intende. — R: Domine, ad adiuvandum me festina. (Ps 70,2)',
    psalm:
      'Deus noster refugium et virtus, adiutor in tribulationibus, quae invenerunt nos nimis. Propterea non timebimus, dum turbabitur terra, et transferentur montes in cor maris. Dominus virtutum nobiscum; susceptor noster Deus Iacob. Vacate et videte quoniam ego sum Deus. (Ps 46)',
    reading:
      'Qui dat lasso virtutem, et his qui non sunt, fortitudinem et robur multiplicat. Qui autem sperant in Domino mutabunt fortitudinem, assument pennas sicut aquilae, current et non laborabunt, ambulabunt et non deficient. (Is 40,29–31)',
    canticle:
      'Agnus Dei, qui tollis peccata mundi, miserere nobis. Agnus Dei, qui tollis peccata mundi, miserere nobis. Agnus Dei, qui tollis peccata mundi, dona nobis pacem.',
    lutherPrayer:
      'Domine Iesu Christe, vere Mediator et aeterne Pontifex, qui hora sexta pro nobis cruci affixus es: illumina mentes nostras in medio labore huius diei, confirma debiles, consolare maerentes et custodi corda nostra in pace tua usque ad vesperum. Amen.',
    collect:
      'Misericors Deus, qui aestum diei per crucem dilecti Filii tui sanctificasti: concede nobis in omnibus laboribus huius vitae cor quietum et fidens, quod in sola gratia tua requiescat. Amen.',
    blessing:
      'Et pax Dei, quae exsuperat omnem sensum, custodiat corda vestra et intelligentias vestras in Christo Iesu. Amen. (Phil 4,7)',
  },
  vesper: {
    title: 'Vesperae · Oratio Vespertina',
    opening: 'V: Dirigatur oratio mea sicut incensum in conspectu tuo. — R: Elevatio manuum mearum sacrificium vespertinum. (Ps 141,2)',
    psalm:
      'Dominus regit me, et nihil mihi deerit. In loco pascuae ibi me collocavit; super aquam refectionis educavit me; animam meam convertit. Nam et si ambulavero in valle umbrae mortis, non timebo mala, quoniam tu mecum es; virga tua et baculus tuus, ipsa me consolata sunt. (Ps 23)',
    reading:
      'Mane nobiscum, quoniam advesperascit et inclinata est iam dies. Et intravit cum illis. (Lc 24,29)',
    canticle: CORE_PRAYERS_LA.teDeum,
    lutherPrayer:
      'Domine, mane nobiscum, quoniam advesperascit et inclinata est dies. Expelle tenebras cordium nostrorum per claram lucem verbi tui. Dimitte nobis quae hodie peccavimus contra te et proximum nostrum, et gratia tua in vespere vitae nostrae non auferatur a nobis. Amen.',
    collect:
      'Deus, a quo sancta desideria, recta consilia et iusta sunt opera: da servis tuis illam quam mundus dare non potest pacem, ut et corda nostra mandatis tuis dedita, et hostium sublata formidine, tempora sint tua protectione tranquilla; per Iesum Christum Dominum nostrum. Amen.',
    blessing:
      'Gratia Domini nostri Iesu Christi et caritas Dei et communicatio Sancti Spiritus sit cum omnibus vobis! Amen. (2 Cor 13,13)',
  },
  komplet: {
    title: 'Completorium · Oratio Nocturna',
    opening: 'V: Adiutorium nostrum in nomine Domini. — R: Qui fecit caelum et terram. (Ps 124,8)',
    psalm:
      'Qui habitat in adiutorio Altissimi, in protectione Dei caeli commorabitur. Dicet Domino: Susceptor meus es tu et refugium meum, Deus meus, sperabo in eum. Quoniam angelis suis mandavit de te, ut custodiant te in omnibus viis tuis. (Ps 91)',
    reading:
      'Sobrii estote et vigilate, quia adversarius vester diabolus tamquam leo rugiens circuit quaerens quem devoret; cui resistite fortes in fide. (1 Petr 5,8–9)',
    canticle:
      'Nunc dimittis servum tuum, Domine, secundum verbum tuum in pace; quia viderunt oculi mei salutare tuum, quod parasti ante faciem omnium populorum, lumen ad revelationem gentium et gloriam plebis tuae Israel. (Lc 2,29–32)',
    lutherPrayer:
      'Gratias ago tibi, Pater caelestis, per Iesum Christum Filium tuum dilectum, quod me hoc die clementer custodieris; atque oro te, ut mihi remittas omnia peccata mea, ubicumque iniuste egerim, et me hac quoque nocte clementer custodias. Tibi enim me, corpus et animam meam et omnia in manus tuas commendo. Sanctus angelus tuus sit mecum, ne inimicus malus ullam in me potestatem inveniat. Amen.',
    collect:
      'Visita, quaesumus, Domine, habitationem istam, et omnes insidias inimici ab ea longe repelle; angeli tui sancti habitent in ea, qui nos in pace custodiant, et benedictio tua sit super nos semper; per Christum Dominum nostrum. Amen.',
    blessing:
      'In pace in idipsum dormiam et requiescam; quoniam tu, Domine, singulariter in spe constituisti me. Amen. (Ps 4,9)',
  },
};

export const MYSTERY_SET_LA: Record<
  string,
  { title: string; days: string; mysteries: Array<{ title: string; scripture: string; fruit: string }> }
> = {
  joyful: {
    title: 'Mysteria Gaudiosa (Incarnatio Christi)',
    days: 'Feria II & Sabbato',
    mysteries: [
      {
        title: 'Promissio Salvatoris · Emmanuel',
        scripture: 'Ecce virgo concipiet et pariet filium, et vocabitur nomen eius Emmanuel. (Is 7,14; Mt 1,23)',
        fruit: 'Humilitas et fides in promissione Dei',
      },
      {
        title: 'Cantus Zachariae · Benedictus',
        scripture: 'Benedictus Dominus Deus Israel, quia visitavit et fecit redemptionem plebis suae. (Lc 1,68)',
        fruit: 'Gaudium salutis et caritas',
      },
      {
        title: 'Nativitas Domini Nostri Iesu Christi',
        scripture: 'Nolite timere; ecce enim evangelizo vobis gaudium magnum... quia natus est vobis hodie Salvator. (Lc 2,10–11)',
        fruit: 'Paupertas spiritus et fiducia in Deum',
      },
      {
        title: 'Praesentatio Iesu in Templo · Nunc Dimittis',
        scripture: 'Nunc dimittis servum tuum, Domine, secundum verbum tuum in pace; quia viderunt oculi mei salutare tuum. (Lc 2,29–30)',
        fruit: 'Puritas cordis et pax Christi',
      },
      {
        title: 'Iesus Duodennis in Templo',
        scripture: 'Quid est quod me quaerebatis? Nesciebatis quia in his quae Patris mei sunt oportet me esse? (Lc 2,49)',
        fruit: 'Amor verbi Dei',
      },
    ],
  },
  luminous: {
    title: 'Mysteria Luminosa',
    days: 'Feria V',
    mysteries: [
      {
        title: 'Baptismus Domini in Iordane',
        scripture: 'Hic est Filius meus dilectus, in quo mihi complacui. (Mt 3,17)',
        fruit: 'Gratia sancti Baptismatis',
      },
      {
        title: 'Nuptiae in Cana Galilaeae',
        scripture: 'Hoc fecit initium signorum Iesus in Cana Galilaeae, et manifestavit gloriam suam. (Io 2,11)',
        fruit: 'Fiducia in verbum Christi',
      },
      {
        title: 'Praedicatio Regni Dei',
        scripture: 'Impletum est tempus, et appropinquavit regnum Dei; paenitemini et credite evangelio. (Mc 1,15)',
        fruit: 'Paenitentia quotidiana et fides viva',
      },
      {
        title: 'Transfiguratio Domini in Monte',
        scripture: 'Resplenduit facies eius sicut sol... Hic est Filius meus dilectus; ipsum audite! (Mt 17,2.5)',
        fruit: 'Vigilantia spiritualis',
      },
      {
        title: 'Institutio Sanctae Cenae',
        scripture: 'Hoc est corpus meum, quod pro vobis datur... Hic calix novum testamentum in sanguine meo. (Lc 22,19–20)',
        fruit: 'Reverentia erga Sacramentum Altaris',
      },
    ],
  },
  sorrowful: {
    title: 'Mysteria Dolorosa',
    days: 'Feria III & Feria VI',
    mysteries: [
      {
        title: 'Agonia Iesu in Horto Gethsemani',
        scripture: 'Pater, si vis, transfer calicem istum a me; verumtamen non mea voluntas, sed tua fiat. (Lc 22,42)',
        fruit: 'Subiectio voluntati Dei',
      },
      {
        title: 'Flagellatio Domini Nostri',
        scripture: 'Ipse autem vulneratus est propter iniquitates nostras... et livore eius sanati sumus. (Is 53,5)',
        fruit: 'Conversio a peccato',
      },
      {
        title: 'Coronatio Spinis',
        scripture: 'Et plectentes coronam de spinis posuerunt super caput eius. (Mt 27,29)',
        fruit: 'Patientia in opprobrio',
      },
      {
        title: 'Baiulatio Crucis',
        scripture: 'Si quis vult post me venire, abneget semetipsum et tollat crucem suam quotidie et sequatur me. (Lc 9,23)',
        fruit: 'Fidelis sequela sub cruce',
      },
      {
        title: 'Crucifixio et Mors Iesu',
        scripture: 'Cum ergo accepisset Iesus acetum, dixit: Consummatum est. Et inclinato capite tradidit spiritum. (Io 19,30)',
        fruit: 'Gratiarum actio pro redemptione',
      },
    ],
  },
  glorious: {
    title: 'Mysteria Gloriosa',
    days: 'Dominica & Feria IV',
    mysteries: [
      {
        title: 'Resurrectio Christi',
        scripture: 'Non est hic; surrexit enim, sicut dixit. (Mt 28,6)',
        fruit: 'Spes paschalis inconcussa',
      },
      {
        title: 'Ascensio Domini in Caelum',
        scripture: 'Hic Iesus, qui assumptus est a vobis in caelum, sic veniet quemadmodum vidistis eum euntem. (Act 1,11)',
        fruit: 'Desiderium patriae caelestis',
      },
      {
        title: 'Effusio Spiritus Sancti in Pentecoste',
        scripture: 'Et repleti sunt omnes Spiritu Sancto. (Act 2,4)',
        fruit: 'Fortitudo in confessione et oratione',
      },
      {
        title: 'Communio Sanctorum in Caelesti Ierusalem',
        scripture: 'Absterget Deus omnem lacrimam ab oculis eorum. (Apoc 21,4)',
        fruit: 'Consolatio vitae aeternae',
      },
      {
        title: 'Christus Rex Regum in Aeternum',
        scripture: 'In nomine Iesu omne genu flectatur, caelestium, terrestrium et infernorum. (Phil 2,10)',
        fruit: 'Adoratio et perseverantia',
      },
    ],
  },
};

export const MOOD_LA: Record<string, { label: string; verseLa: string }> = {
  freudig: {
    label: 'Gaudium et Gratiarum Actio',
    verseLa: 'Benedic, anima mea, Domino, et omnia quae intra me sunt, nomini sancto eius. (Ps 103,1)',
  },
  aengstlich: {
    label: 'In Angustia et Timore',
    verseLa: 'Ne timeas, quia ego tecum sum; ne declines, quia ego Deus tuus. (Is 41,10)',
  },
  traurig: {
    label: 'In Tristitia et Luctu',
    verseLa: 'Iuxta est Dominus iis qui tribulato sunt corde, et humiles spiritu salvabit. (Ps 34,19)',
  },
  muede: {
    label: 'In Lassitudine',
    verseLa: 'Venite ad me, omnes qui laboratis et onerati estis, et ego reficiam vos. (Mt 11,28)',
  },
  reumuettig: {
    label: 'Paenitentia et Contritio',
    verseLa: 'Cor mundum crea in me, Deus, et spiritum rectum innova in visceribus meis. (Ps 51,12)',
  },
  friedvoll: {
    label: 'In Pace et Silentio',
    verseLa: 'Nonne Deo subiecta erit anima mea? Ab ipso enim salutare meum. (Ps 62,2)',
  },
  angefochten: {
    label: 'In Tentatione',
    verseLa: 'In omnibus sumentes scutum fidei, in quo possitis omnia tela nequissimi ignea exstinguere. (Eph 6,16)',
  },
  vor_dem_essen: {
    label: 'Benedictio Mensae',
    verseLa: 'Oculi omnium in te sperant, Domine, et tu das escam illorum in tempore opportuno. (Ps 145,15)',
  },
};

export const PRAYER_LA_BY_ID: Record<string, string> = {
  'freudig-1':
    'Domine Deus omnipotens, Pater misericordiarum! Exsultat cor meum in te et celebrat bonitatem tuam, quam mihi indigno hodie praestitisti. Omne bonum corporis et animae ex sola benigna manu tua procedit. Custodi me a superbia, ut in omni laetitia ad te solum respiciam et tota vita tibi gratias agam. Amen.',
  'freudig-2':
    'Egredere, cor meum, et quaere gaudium in donis Dei tui. Si tam pulchra sunt quae hic in terra praebes, quanta erunt in caelesti tabernaculo! Praepara in me locum Spiritui tuo, ut radices agam in gratia tua. Amen.',
  'aengstlich-1':
    'Fidelis Deus et Pater, tu vides inquietudinem cordis mei et nosti omnes curas quae pacem meam turbant. Iussisti nos omnem sollicitudinem nostram proicere in te, quoniam tibi cura est de nobis. Ideo futurum meum et caros meos in manus tuas paternas depono. Seda tempestatem animae per verbum tuum certum. Amen.',
  'aengstlich-2':
    'Domine Iesu Christe, petra salutis meae! Cogitationes meae huc illuc feruntur, sed verbum tuum non vacillat. Adiuva incredulitatem meam, praecinge me pace tua et doce me nullum capillum de capite cadere sine voluntate tua. Amen.',
  'traurig-1':
    'Misericors Salvator Iesu Christe, qui ad sepulcrum Lazari ipse flevisti, tu scis quam gravis sit tristitia cordi humano. Non despicis lacrimas meas; esto lux mea in hac caligine, erige animam inclinatum et fac me fidelissimam praesentiam tuam sentire. Amen.',
  'traurig-2':
    'Domine Deus, Consolator omnium maerentium, cum cor terrenum frangitur et verba humana silent, loquere animae meae voce tua leni. Doce me sperare diem quo omnem lacrimam abstergebis. Amen.',
  'muede-1':
    'Domine Iesu, mitis et humilis corde! Vires meae deficiunt et pondus diei me premit. Accipe lassitudinem meam, refice corpus et animam sicut terram aridam pluvia gratiae tuae, et concede mihi requiem in bonitate tua. Amen.',
  'muede-2':
    'Pater in caelis, qui non dormis neque dormitas: cum progredi non possum, tu me et onus meum portas. Da mihi patientem quietem per Spiritum Sanctum tuum. Amen.',
  'reumuettig-1':
    'Omnipotens Deus, misericors Pater! Ego miser peccator confiteor tibi omnia peccata mea in cogitatione, verbo et opere commissa. Ex corde doleo et paenitentiam ago; rogo te per immensam misericordiam tuam et propter innocentem passionem et mortem dilecti Filii tui Iesu Christi, ut mihi propitius sis, omnia peccata mea remittas et Spiritus Sancti virtutem ad emendationem vitae largiaris. Amen.',
  'reumuettig-2':
    'Domine Iesu Christe, iustitia mea et pax mea! Non in operibus meis, sed in solo sancto sanguine tuo pro me effuso fiduciam pono. Dic animae meae verbum tuum: Confide, remittuntur tibi peccata tua! Amen.',
  'friedvoll-1':
    'Sancte, trine et une Deus, coram throno tuo strepitus mundi conticescit. Nihil in hac hora cupio nisi silere coram te, verbum tuum in corde servare et in gratia tua gaudere. Amen.',
  'friedvoll-2':
    'Domine Deus, Creator caeli et terrae, qui me cotidie et abundanter omnibus rebus necessariis sustentas ex mera paterna bonitate sine ullo merito meo: tibi gratias agere, te laudare et tibi servire debeo. Amen.',
  'angefochten-1':
    'Omnipotens Deus et Pater Domini nostri Iesu Christi! Adversarius et caro mea me graviter impugnant. Ex profundis clamo ad te: memento promissionis Baptismatis mei! Tu me nomine vocasti; tuus sum. Tene cor meum firmum in verbo tuo claro per virtutem crucis Christi. Amen.',
  'angefochten-2':
    'Domine Iesu, Victor peccati, mortis et diaboli! Robora infirmam fidem meam cum dubitationes surgunt, ut per veritatem evangelii tui vincam usque in finem. Amen.',
  'essen-1':
    'Oculi omnium in te sperant, Domine, et tu das illis escam in tempore opportuno. Aperis tu manum tuam et imples omne animal benedictione. Domine Deus, Pater caelestis, benedic nos et haec tua dona quae de tua largitate sumus sumpturi, per Iesum Christum Dominum nostrum. Amen.',
  'essen-2':
    'Veni, Domine Iesu, esto noster hospes et benedic quae nobis praeparasti, ut cum gratiarum actione dona tua accipiamus. Amen.',
};

export const BOOK_SUMMARIES_LA: Record<string, { title: string; summary: string; keyQuotes: Record<string, string> }> = {
  'kleiner-katechismus': {
    title: 'Parvus Catechismus · Enchiridion (1529)',
    summary:
      'Enchiridion doctrinae christianae pro pastoribus et patribusfamilias: Decalogus, Symbolum Apostolorum, Oratio Dominica, Baptismus, Confessio et Sacramentum Altaris.',
    keyQuotes: {
      'kk-vorrede':
        'Oro vos per Deum, dilecti domini et fratres, qui pastores aut concionatores estis, ut officium vestrum ex corde suscipiatis.',
      'kk-gebote': 'Debemus Deum super omnia timere, diligere et in eo confidere.',
      'kk-glaube':
        'Credo quod Iesus Christus, verus Deus ex Patre ab aeterno genitus et verus homo, sit Dominus meus.',
      'kk-vaterunser':
        'His verbis Deus nos benigne invitat, ut credamus eum esse verum Patrem nostrum et nos esse veros filios eius.',
      'kk-sakramente': 'Ubi enim remissio peccatorum est, ibi etiam vita et salus est.',
    },
  },
  'grosser-katechismus': {
    title: 'Catechismus Maior (1529)',
    summary:
      'Expositio amplior doctrinae christianae D. Martini Lutheri de primo praecepto, oratione dominica et sacramentis.',
    keyQuotes: {
      'gk-vorrede': 'Quamvis doctor sim et concionator, tamen ut puer catechismum lego et recito.',
      'gk-erstes-gebot': 'Cui cor tuum adhaeret et in quo confidis, ille revera Deus tuus est.',
      'gk-gebet': 'Deus non solum orare iubet, sed etiam certissime promittit se exauditurum.',
      'gk-sakrament': 'Baptismus est vestis quotidiana christiani, in qua semper ambulare debet.',
    },
  },
  'freiheit-christenmenschen': {
    title: 'Tractatus de Libertate Christiana (1520)',
    summary:
      'Scriptum celeberrimum de libertate fidei et servitute caritatis erga proximum.',
    keyQuotes: {
      'fc-thesen':
        'Christianus homo omnium dominus est liberrimus, nulli subiectus. Christianus homo omnium servus est officiosissimus, omnibus subiectus.',
      'fc-innerer-mensch':
        'Anima omnibus aliis rebus carere potest praeter verbum Dei; sine verbo Dei nulla re iuvari potest.',
      'fc-wechsel':
        'Ita Christus peccatum et mortem animae in se suscipit, eique vicissim iustitiam, vitam et salutem suam donat.',
      'fc-liebe': 'Bona opera non faciunt bonum virum, sed bonus vir facit bona opera.',
    },
  },
  'thesen-95': {
    title: 'Disputatio pro Declaratione Virtutis Indulgentiarum (1517)',
    summary:
      'Nonaginta quinque theses Wittenbergenses de vera paenitentia, caritate erga pauperes et vero thesauro Ecclesiae.',
    keyQuotes: {
      't95-busse':
        'Dominus et Magister noster Iesus Christus dicendo: Paenitentiam agite, omnem vitam fidelium paenitentiam esse voluit.',
      't95-ablass':
        'Docendi sunt christiani, quod dans pauperi aut mutuans egenti melius facit quam si venias redimat.',
      't95-schatz':
        'Verus thesaurus ecclesiae est sacrosanctum evangelium gloriae et gratiae Dei.',
    },
  },
  betbuechlein: {
    title: 'Libellus Precationum (1522)',
    summary:
      'Primum enchiridion orationis evangelicae pro laicis ad verbum Dei et Orationem Dominicam reductum.',
    keyQuotes: {
      'bb-unterricht': 'Non opus est ut oratio longa sit, sed ut frequens et fervens sit.',
      'bb-segen': 'Domine, doce nos verbum tuum recte capere, ut non auditores tantum, sed factores simus.',
    },
  },
  'schmalkaldische-artikel': {
    title: 'Articuli Smalcaldici (1537)',
    summary:
      'Testamentum spirituale Martini Lutheri de articulo principali iustificationis per solam fidem in Christo.',
    keyQuotes: {
      'sa-hauptartikel':
        'De hoc articulo cedi aut remitti nihil potest, etiamsi caelum et terra ruant.',
      'sa-kirche':
        'Scit enim, gratia Dei, puer septennis quid sit ecclesia, nempe sancti credentes et oviculae, quae vocem pastoris sui audiunt.',
    },
  },
  'augsburgisches-bekenntnis': {
    title: 'Confessio Augustana (1530)',
    summary:
      'Confessio fidei exhibita invictissimo Imp. Caesari Carolo V in Comitiis Augustanis de iustificatione per solam fidem.',
    keyQuotes: {
      'ca-art1':
        'Una est essentia divina quae appellatur et est Deus, et tamen tres sunt personae eiusdem essentiae: Pater, Filius et Spiritus Sanctus.',
      'ca-art4':
        'Docent quod homines non possint iustificari coram Deo propriis viribus, meritis aut operibus, sed gratis iustificentur propter Christum per fidem.',
      'ca-art7':
        'Ad veram unitatem ecclesiae satis est consentire de doctrina evangelii et de administratione sacramentorum.',
    },
  },
  'vom-unfreien-willen': {
    title: 'De Servo Arbitrio (1525)',
    summary:
      'Opus praeclarum D. Martini Lutheri adversus Erasmum Roterodamum de certitudine Scripturae et gratia salvifica.',
    keyQuotes: {
      'sa-gewissheit':
        'Spiritus Sanctus non est Scepticus, nec dubia aut opiniones in cordibus nostris scripsit, sed assertiones ipsa vita certiores.',
      'sa-trost':
        'Ego sane, si mihi liberum arbitrium dari posset, nollem mihi dari; Deus enim extra meum arbitrium salutem meam in suam manum suscepit.',
    },
  },
  'an-den-christlichen-adel': {
    title: 'Ad Nobilitatem Christianam (1520)',
    summary:
      'De sacerdotio omnium credentium per sanctum Baptismum et de vocatione christiana in omni opere cotidiano.',
    keyQuotes: {
      'adel-priestertum':
        'Omnes christiani vere sunt spiritualis status, nec est inter eos ullum discrimen nisi officii tantum.',
      'adel-alltag':
        'Humilis operarius aut materfamilias in fide maiora opera facit quam omnes caerimoniae sine fide.',
    },
  },
  'vom-abendmahl-christi': {
    title: 'Confessio de Cena Domini (1528)',
    summary:
      'Confessio D. Martini Lutheri de vera praesentia Corporis et Sanguinis Christi in Sacramento Altaris.',
    keyQuotes: {
      'ac-worte':
        'Scriptum est: Accipite et comedite, hoc est corpus meum. A claris Christi verbis nulla ratione humana dimovebimur.',
      'ac-bekenntnis':
        'Scio me nullis meis operibus fidere posse, sed soli Iesu Christo Domino meo, qui pro me mortuus est.',
    },
  },
  konkordienformel: {
    title: 'Formula Concordiae · Epitome (1577)',
    summary:
      'Conclusio Libri Concordiae de sola Scriptura Sacra tamquam unica norma et de discrimine Legis et Evangelii.',
    keyQuotes: {
      'kf-schrift':
        'Credimus, docemus et confitemur unicam regulam et normam, secundum quam omnia dogmata iudicari oporteat, esse solas propheticas et apostolicas Scripturas.',
      'kf-gesetz-evangelium':
        'Lex ostendit peccatum nostrum et iram Dei; Evangelium autem puram gratiam et consolationem in Christo annuntiat.',
    },
  },
  'wahres-christentum': {
    title: 'De Vero Christianismo (1605)',
    summary:
      'Libri quattuor Iohannis Arndtii de fide viva in Christo, paenitentia quotidiana et horto paradisiaco orationis.',
    keyQuotes: {
      'wc-herz':
        'Verus christianismus non in verbis tantum neque in externa specie consistit, sed in fide viva per caritatem operante.',
      'wc-gebet':
        'Oratio nihil aliud est quam filialis elevatio cordis ad Deum in omni necessitate et gaudio.',
    },
  },
};
