export type MysterySetId = 'joyful' | 'luminous' | 'sorrowful' | 'glorious';
export type BeadPrayerId = 'jesus_prayer' | 'agnus_dei' | 'kyrie';

export interface MysteryItem {
  number: number;
  title: string;
  scriptureRef: string;
  scriptureText: string;
  meditation: string;
  fruit: string;
}

export interface MysterySet {
  id: MysterySetId;
  title: string;
  latinTitle: string;
  recommendedDays: string;
  weekdayIndices: number[];
  iconImage: string;
  iconTitle: string;
  mysteries: MysteryItem[];
}

export interface BeadPrayerOption {
  id: BeadPrayerId;
  title: string;
  subtitle: string;
  text: string;
  reference: string;
}

export const BEAD_PRAYERS: BeadPrayerOption[] = [
  {
    id: 'jesus_prayer',
    title: 'Das Jesusgebet',
    subtitle: 'Christozentrisches Herzensgebet',
    text: 'Herr Jesus Christus, Sohn Gottes, erbarme dich meiner, eines Sünders.',
    reference: 'Nach Lukas 18,13 · Lutherbibel 1912',
  },
  {
    id: 'agnus_dei',
    title: 'Agnus Dei (Lamm Gottes)',
    subtitle: 'Alt-lutherischer Buß- und Lobruf',
    text: 'Christe, du Lamm Gottes, der du trägst die Sünd’ der Welt, erbarm dich unser und gib uns deinen Frieden.',
    reference: 'Johannes 1,29 · Deutsche Messe (1526)',
  },
  {
    id: 'kyrie',
    title: 'Kyrie Eleison',
    subtitle: 'Altkirchlicher Bitt- und Gnadenruf',
    text: 'Herr, erbarme dich unser; Christe, erbarme dich unser; Herr, erbarme dich unser.',
    reference: 'Altlutherische Liturgie · Matthäus 15,22',
  },
];

export const MYSTERY_SETS: MysterySet[] = [
  {
    id: 'joyful',
    title: 'Freudenreiche Geheimnisse',
    latinTitle: 'Mysteria Gaudiosa',
    recommendedDays: 'Montag & Samstag',
    weekdayIndices: [1, 6],
    iconImage: '/src/assets/images/selk_immanuelskirche_stuttgart.jpg',
    iconTitle: 'Immanuelskirche (SELK), Stuttgart',
    mysteries: [
      {
        number: 1,
        title: 'Die Verheißung des Retters Immanuel',
        scriptureRef: 'Jesaja 7,14 & Matthäus 1,23 · Lutherbibel 1912',
        scriptureText:
          'Darum wird euch der Herr selbst ein Zeichen geben: Siehe, eine Jungfrau ist schwanger und wird einen Sohn gebären, den wird sie heißen Immanuel.',
        meditation:
          'Wir preisen die Treue Gottes, der schon durch die Propheten seinen eigenen Sohn als „Gott mit uns“ verhieß.',
        fruit: 'Demut und Glaube an Gottes Verheißung',
      },
      {
        number: 2,
        title: 'Der Lobgesang des Zacharias (Benedictus)',
        scriptureRef: 'Lukas 1,68.78–79 · Lutherbibel 1912',
        scriptureText:
          'Gelobet sei der HERR, der Gott Israels! Denn er hat besucht und erlöset sein Volk durch die herzliche Barmherzigkeit unsers Gottes, durch welche uns besucht hat der Aufgang aus der Höhe.',
        meditation:
          'Christus kommt als der Aufgang aus der Höhe in unsere Finsternis, um unsere Füße auf den Weg des Friedens zu richten.',
        fruit: 'Dankbarkeit für das Licht des Evangeliums',
      },
      {
        number: 3,
        title: 'Die Geburt unseres Herrn Jesus Christus',
        scriptureRef: 'Lukas 2,10–12 · Lutherbibel 1912',
        scriptureText:
          'Fürchtet euch nicht! Siehe, ich verkündige euch große Freude, die allem Volk widerfahren wird; denn euch ist heute der Heiland geboren, welcher ist Christus, der Herr, in der Stadt David.',
        meditation:
          'In Armut und Krippe liegt der ewige Gottessohn, damit wir durch seine Armut reich würden in Ewigkeit.',
        fruit: 'Geistliche Armut und Gottvertrauen',
      },
      {
        number: 4,
        title: 'Die Darstellung Jesu im Tempel (Simeons Lobgesang)',
        scriptureRef: 'Lukas 2,29–32 · Lutherbibel 1912',
        scriptureText:
          'HERR, nun lässest du deinen Diener in Frieden fahren, wie du gesagt hast; denn meine Augen haben deinen Heiland gesehen, welchen du bereitet hast vor allen Völkern, ein Licht, zu erleuchten die Heiden.',
        meditation:
          'Christus tritt unter das Gesetz, um uns vom Fluch des Gesetzes zu erlösen und uns in Gottes Frieden zu führen.',
        fruit: 'Reinheit des Herzens und Erwartung Christi',
      },
      {
        number: 5,
        title: 'Der zwölfjährige Jesus im Tempel',
        scriptureRef: 'Lukas 2,49 · Lutherbibel 1912',
        scriptureText:
          'Und er sprach zu ihnen: Was ist’s, daß ihr mich gesucht habt? Wisset ihr nicht, daß ich sein muß in dem, das meines Vaters ist?',
        meditation:
          'Das Wort Gottes ist die wahre Wohnung unserer Seele; wer Christus sucht, findet ihn dort, wo sein Wort verkündigt wird.',
        fruit: 'Liebe zum Worte Gottes',
      },
    ],
  },
  {
    id: 'luminous',
    title: 'Lichte Geheimnisse',
    latinTitle: 'Mysteria Luminosa',
    recommendedDays: 'Donnerstag',
    weekdayIndices: [4],
    iconImage: '/src/assets/images/selk_st_johannis_bleckmar_altar.jpg',
    iconTitle: 'Altarraum der St.-Johannis-Kirche (SELK), Bleckmar',
    mysteries: [
      {
        number: 1,
        title: 'Die Taufe unseres Herrn im Jordan',
        scriptureRef: 'Matthäus 3,16–17 · Lutherbibel 1912',
        scriptureText:
          'Und siehe, da tat sich der Himmel auf über ihm. Und eine Stimme vom Himmel herab sprach: Dies ist mein lieber Sohn, an welchem ich Wohlgefallen habe.',
        meditation:
          'Christus steigt hinab in unser Wasser, um die Heilige Taufe zu einem Bad der Wiedergeburt und Vergebung zu heiligen.',
        fruit: 'Dankbarkeit für die Heilige Taufe',
      },
      {
        number: 2,
        title: 'Das erste Zeichen zu Kana in Galiläa',
        scriptureRef: 'Johannes 2,11 · Lutherbibel 1912',
        scriptureText:
          'Das ist das erste Zeichen, das Jesus tat, geschehen zu Kana in Galiläa, und offenbarte seine Herrlichkeit. Und seine Jünger glaubten an ihn.',
        meditation:
          'Der Herr verwandelt die Wassertöpfe des alten Bundes in den köstlichen Wein seines Evangeliums.',
        fruit: 'Vertrauen auf Christi Wort und Güte',
      },
      {
        number: 3,
        title: 'Die Verkündigung des Reiches Gottes',
        scriptureRef: 'Markus 1,15 · Lutherbibel 1912',
        scriptureText:
          'Die Zeit ist erfüllet, und das Reich Gottes ist herbeigekommen. Tut Buße und glaubet an das Evangelium!',
        meditation:
          'Tägliche Reue und täglicher Glaube an die Vergebung der Sünden sind das Leben eines Christen.',
        fruit: 'Buße und lebendiger Glaube',
      },
      {
        number: 4,
        title: 'Die Verklärung auf dem Berge Tabor',
        scriptureRef: 'Matthäus 17,2.5 · Lutherbibel 1912',
        scriptureText:
          'Und er ward verklärt vor ihnen, und sein Angesicht leuchtete wie die Sonne, und seine Kleider wurden weiß wie ein Licht. Dies ist mein lieber Sohn; den sollt ihr hören!',
        meditation:
          'Auf dem Berg leuchtet die göttliche Herrlichkeit Christi hervor, um die Jünger vor dem Kreuz zu stärken.',
        fruit: 'Geistliche Wachsamkeit und Hören auf Christus',
      },
      {
        number: 5,
        title: 'Die Einsetzung des Heiligen Abendmahls',
        scriptureRef: 'Lukas 22,19–20 · Lutherbibel 1912',
        scriptureText:
          'Das ist mein Leib, der für euch gegeben wird; das tut zu meinem Gedächtnis. Dieser Kelch ist das neue Testament in meinem Blut, das für euch vergossen wird.',
        meditation:
          'Im Sakrament des Altars schenkt uns der Herr seinen wahren Leib und sein wahres Blut zur Vergebung der Sünden.',
        fruit: 'Ehrfurcht vor dem Heiligen Sakrament',
      },
    ],
  },
  {
    id: 'sorrowful',
    title: 'Schmerzhafte Geheimnisse',
    latinTitle: 'Mysteria Dolorosa',
    recommendedDays: 'Dienstag & Freitag',
    weekdayIndices: [2, 5],
    iconImage: '/src/assets/images/selk_heilig_kreuz_berlin_wilmersdorf.jpg',
    iconTitle: 'Kirche Zum Heiligen Kreuz (SELK), Berlin-Wilmersdorf',
    mysteries: [
      {
        number: 1,
        title: 'Die Todesangst Jesu in Gethsemane',
        scriptureRef: 'Lukas 22,42.44 · Lutherbibel 1912',
        scriptureText:
          'Vater, willst du, so nimm diesen Kelch von mir; doch nicht mein, sondern dein Wille geschehe! Und es kam, daß er mit dem Tode rang und betete heftiger.',
        meditation:
          'Christus trägt die Last unserer Sündenangst allein und lehrt uns in der Anfechtung das Beten zum Vater.',
        fruit: 'Ergebung in Gottes Willen',
      },
      {
        number: 2,
        title: 'Die Geißelung unseres Herrn',
        scriptureRef: 'Jesaja 53,5 · Lutherbibel 1912',
        scriptureText:
          'Aber er ist um unsrer Missetat willen verwundet und um unsrer Sünde willen zerschlagen. Die Strafe liegt auf ihm, auf daß wir Frieden hätten, und durch seine Wunden sind wir geheilet.',
        meditation:
          'Jeder Streich galt der Schuld, die wir nicht zahlen konnten; in seinen Wunden ist unser Heil.',
        fruit: 'Abkehr von der Sünde',
      },
      {
        number: 3,
        title: 'Die Dornenkrönung',
        scriptureRef: 'Matthäus 27,29 · Lutherbibel 1912',
        scriptureText:
          'Und flochten eine dornene Krone und setzten sie auf sein Haupt und ein Rohr in seine rechte Hand und beugten die Knie vor ihm und spotteten ihn.',
        meditation:
          'Der König der Ehren trägt die Dornen des Fluches auf seinem Haupt, um uns die Krone des Lebens zu erwerben.',
        fruit: 'Geduld in Spott und Niedrigkeit',
      },
      {
        number: 4,
        title: 'Die Kreuztragung nach Golgatha',
        scriptureRef: 'Lukas 9,23 · Lutherbibel 1912',
        scriptureText:
          'Will mir jemand nachfolgen, der verleugne sich selbst und nehme sein Kreuz auf sich täglich und folge mir nach.',
        meditation:
          'Unser Erlöser geht den Weg der Schmach voraus, damit wir unser Kreuz im Glauben tragen können.',
        fruit: 'Treue Nachfolge unter dem Kreuz',
      },
      {
        number: 5,
        title: 'Die Kreuzigung und der Tod Jesu',
        scriptureRef: 'Johannes 19,30 · Lutherbibel 1912',
        scriptureText:
          'Da nun Jesus den Essig genommen hatte, sprach er: Es ist vollbracht! und neigte das Haupt und verschied.',
        meditation:
          'Das Opfer ist einmal für allemal vollbracht. Alle Handschrift wider uns ist ans Kreuz geheftet.',
        fruit: 'Dankbarkeit für die vollbrachte Erlösung',
      },
    ],
  },
  {
    id: 'glorious',
    title: 'Glorreiche Geheimnisse',
    latinTitle: 'Mysteria Gloriosa',
    recommendedDays: 'Mittwoch & Sonntag',
    weekdayIndices: [0, 3],
    iconImage: '/src/assets/images/selk_dreieinigkeitskirche_berlin_steglitz.jpg',
    iconTitle: 'Dreieinigkeitskirche (SELK), Berlin-Steglitz',
    mysteries: [
      {
        number: 1,
        title: 'Die herrliche Auferstehung Christi',
        scriptureRef: 'Matthäus 28,5–6 · Lutherbibel 1912',
        scriptureText:
          'Fürchtet euch nicht! Ich weiß, daß ihr Jesum, den Gekreuzigten, suchet. Er ist nicht hier; er ist auferstanden, wie er gesagt hat.',
        meditation:
          'Tod und Hölle sind besiegt; Christi Auferstehung ist das Siegel unserer Rechtfertigung vor Gott.',
        fruit: 'Unerschütterliche Osterhoffnung',
      },
      {
        number: 2,
        title: 'Die Himmelfahrt unseres Herrn',
        scriptureRef: 'Apostelgeschichte 1,9.11 · Lutherbibel 1912',
        scriptureText:
          'Und da er solches gesagt, ward er aufgehoben zusehends, und eine Wolke nahm ihn auf vor ihren Augen weg. Dieser Jesus wird kommen, wie ihr ihn gesehen habt gen Himmel fahren.',
        meditation:
          'Unser Haupt sitzt zur Rechten des Vaters und vertritt uns unaufhörlich als einziger Mittler.',
        fruit: 'Sehnsucht nach dem himmlischen Vaterland',
      },
      {
        number: 3,
        title: 'Die Ausgießung des Heiligen Geistes zu Pfingsten',
        scriptureRef: 'Apostelgeschichte 2,3–4 · Lutherbibel 1912',
        scriptureText:
          'Und man sah an ihnen die Zungen zerteilt, wie von Feuer; und er setzte sich auf einen jeglichen unter ihnen, und sie wurden alle voll des Heiligen Geistes.',
        meditation:
          'Durch Wort und Sakrament beruft, sammelt, erleuchtet und heiligt der Heilige Geist die ganze Christenheit auf Erden.',
        fruit: 'Freimut im Bekenntnis und Gebet',
      },
      {
        number: 4,
        title: 'Die Gemeinde der Heiligen im himmlischen Jerusalem',
        scriptureRef: 'Offenbarung 21,3–4 · Lutherbibel 1912',
        scriptureText:
          'Siehe da, die Hütte Gottes bei den Menschen! Und er wird bei ihnen wohnen, und sie werden sein Volk sein; und Gott wird abwischen alle Tränen von ihren Augen.',
        meditation:
          'Wir schauen im Glauben auf die Vollendung der Kirche, wo alle selig Entschlafenen mit uns vor dem Lamm stehen.',
        fruit: 'Trost im Blick auf die Ewigkeit',
      },
      {
        number: 5,
        title: 'Christus, König aller Könige in Ewigkeit',
        scriptureRef: 'Philipper 2,9–11 · Lutherbibel 1912',
        scriptureText:
          'Darum hat ihn auch Gott erhöht und hat ihm einen Namen gegeben, der über alle Namen ist, daß in dem Namen Jesu sich beugen sollen alle derer Kniee, die im Himmel und auf Erden und unter der Erde sind.',
        meditation:
          'Alle Ehre, Macht und Herrschaft gebührt allein dem Lamm, das geschlachtet ist und regiert in Ewigkeit.',
        fruit: 'Anbetung und Beharrlichkeit bis ans Ende',
      },
    ],
  },
];

export function getSuggestedMysterySetId(date = new Date()): MysterySetId {
  const day = date.getDay();
  const match = MYSTERY_SETS.find((m) => m.weekdayIndices.includes(day));
  return match ? match.id : 'glorious';
}

export interface RosaryStep {
  index: number;
  kind: 'cross' | 'creed_bead' | 'intro_bead' | 'gloria' | 'decade_announce' | 'decade_bead' | 'decade_gloria' | 'closing';
  decadeNumber?: number;
  beadInDecade?: number;
  label: string;
  rubric: string;
}

export function buildRosarySteps(): RosaryStep[] {
  const steps: RosaryStep[] = [
    {
      index: 0,
      kind: 'cross',
      label: 'Am Kreuz · Eingang & Glaubensbekenntnis',
      rubric: 'Schlage das Kreuzzeichen: Im Namen des Vaters und des Sohnes und des Heiligen Geistes. Bete das Apostolische Glaubensbekenntnis.',
    },
    {
      index: 1,
      kind: 'creed_bead',
      label: 'Erste große Perle · Vaterunser',
      rubric: 'Bete das Vaterunser um das Wachstum des Reiches Gottes.',
    },
    {
      index: 2,
      kind: 'intro_bead',
      label: '1. Kleine Perle · Um rechten Glauben',
      rubric: 'Bete das gewählte Perlengebet um Beständigkeit im Glauben.',
    },
    {
      index: 3,
      kind: 'intro_bead',
      label: '2. Kleine Perle · Um lebendige Hoffnung',
      rubric: 'Bete das gewählte Perlengebet um feste Hoffnung auf Christus.',
    },
    {
      index: 4,
      kind: 'intro_bead',
      label: '3. Kleine Perle · Um tätige Liebe',
      rubric: 'Bete das gewählte Perlengebet um Liebe zu Gott und dem Nächsten.',
    },
    {
      index: 5,
      kind: 'gloria',
      label: 'Lobpreis · Ehre sei dem Vater',
      rubric: 'Sprich das Gloria Patri zum Abschluss der Eröffnung.',
    },
  ];

  let idx = 6;
  for (let d = 1; d <= 5; d++) {
    steps.push({
      index: idx++,
      kind: 'decade_announce',
      decadeNumber: d,
      label: `${d}. Gesätz · Geheimnis & Vaterunser`,
      rubric: 'Lies das Schriftwort aus der Lutherbibel 1912, betrachte das Geheimnis und bete das Vaterunser.',
    });
    for (let b = 1; b <= 10; b++) {
      steps.push({
        index: idx++,
        kind: 'decade_bead',
        decadeNumber: d,
        beadInDecade: b,
        label: `${d}. Gesätz · Perle ${b} von 10`,
        rubric: 'Halte diese Perle und bete still oder halblaut das gewählte Perlengebet.',
      });
    }
    steps.push({
      index: idx++,
      kind: 'decade_gloria',
      decadeNumber: d,
      label: `${d}. Gesätz · Ehre sei dem Vater`,
      rubric: 'Beschließe dieses Gesätz mit dem Lobpreis des dreieinigen Gottes.',
    });
  }

  steps.push({
    index: idx++,
    kind: 'closing',
    label: 'Abschluss · Te Deum Laudamus & Segen',
    rubric: 'Bete den altkirchlichen Lobgesang „Herr Gott, dich loben wir“ (Te Deum) und schließe mit dem Kreuzzeichen.',
  });

  return steps;
}

export const ROSARY_STEPS = buildRosarySteps();
