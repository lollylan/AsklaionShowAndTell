import type { Krankheit } from './typen';

// Krätze (Skabies). Der Schwerpunkt liegt auf dem, was Betroffene selbst tun müssen: Tabletten
// (Ivermectin, erste Wahl) oder Creme (Permethrin) richtig anwenden, alle Kontaktpersonen
// gleichzeitig behandeln, Wäsche und Wohnung, und was nach der Behandlung normal ist. Fotos von Milbe und Haut stehen in ../bildgebung.json
// (kraetze--milbe hinter „Was ist das?“, kraetze dahinter).

export const KRAETZE: Krankheit[] = [
  {
    id: 'kraetze',
    name: 'Krätze',
    zusatz: 'Skabies',
    gebiet: 'haut',
    suche:
      'krätze kraetze skabies scabies sarcoptes scabiei milbe milben krätzmilbe kraetzmilbe milbengang gänge juckreiz nachts jucken fingerzwischenräume handgelenk achsel brustwarze nabel genital penis knötchen permethrin infectoscab ivermectin scabioral benzylbenzoat crotamiton borkenkrätze scabies crustosa norwegische ansteckend kontaktpersonen familie partner mitbehandeln kita schule gemeinschaftseinrichtung pflegeheim infektionsschutzgesetz wäsche waschen 60 grad plastiksack drei tage',
    seiten: [
      {
        id: 'was',
        titel: 'Was ist Krätze?',
        kurz: 'Krätze',
        saetze: [
          'Krätze kommt von winzigen Milben, die kaum einen halben Millimeter groß sind. Die Weibchen graben feine Gänge in die oberste Hautschicht und legen dort ihre Eier ab.',
          'Typisch ist starker Juckreiz, der nachts in der warmen Bettdecke am schlimmsten ist. Dazu kommen kleine Knötchen, Pusteln und Kratzspuren.',
          'Bevorzugt sind warme, dünne Hautstellen: zwischen den Fingern, an den Handgelenken, in den Achseln, am Nabel, an Brustwarzen, Po und Genitalien. Bei Säuglingen auch Kopf, Handflächen und Fußsohlen.',
          'Krätze hat nichts mit fehlender Sauberkeit zu tun. Sie kann jeden treffen und ist gut behandelbar.',
        ],
      },
      {
        id: 'ansteckung',
        titel: 'Wie steckt man sich an?',
        kurz: 'Ansteckung',
        bild: 'kraetze-ansteckung',
        saetze: [
          'Die Milben gehen bei engem, längerem Hautkontakt über, etwa beim Kuscheln, beim gemeinsamen Schlafen, beim Sex oder bei der Pflege. Ein kurzer Händedruck reicht meist nicht.',
          'Über Bettwäsche, Handtücher oder Polster stecken Sie sich nur selten an. Außerhalb der Haut überleben die Milben nur ein bis zwei Tage.',
          'Beim ersten Mal dauert es zwei bis fünf Wochen bis zum Juckreiz. Ansteckend sind Sie schon vorher – deshalb haben oft mehrere in der Familie Krätze, ohne es zu wissen.',
          'Haustiere übertragen die Krätze des Menschen nicht und müssen nicht behandelt werden.',
        ],
      },
      {
        id: 'behandlung',
        titel: 'So wird behandelt',
        kurz: 'Behandlung',
        bild: 'kraetze-behandlung',
        saetze: [
          'Meist bekommen Sie Tabletten mit Ivermectin. Wie viele, richtet sich nach Ihrem Körpergewicht; Sie nehmen sie auf einmal mit Wasser ein, auf nüchternen Magen.',
          'Nach zwei Wochen nehmen Sie die Tabletten ein zweites Mal. Die erste Dosis tötet die Milben, aber nicht die Eier – die zweite erwischt die Milben, die inzwischen geschlüpft sind.',
          'In der Schwangerschaft, bei kleinen Kindern oder wenn die Tabletten nicht reichen, gibt es eine Creme mit Permethrin. Sie kommt abends auf den ganzen Körper vom Hals bis zu den Zehen, auch zwischen Finger und Zehen und unter die Nägel.',
          'Die Creme bleibt 8 bis 12 Stunden über Nacht auf der Haut; Hände nach dem Waschen gleich nachcremen, morgens abduschen. Auch die Creme wird nach zwei Wochen wiederholt.',
        ],
      },
      {
        id: 'kontakte',
        titel: 'Alle gleichzeitig behandeln',
        kurz: 'Kontaktpersonen',
        bild: 'kraetze-kontakte',
        saetze: [
          'Alle, mit denen Sie in den letzten sechs Wochen engen Hautkontakt hatten, werden mitbehandelt: Familie, Partnerin oder Partner, auch wer gar nicht juckt.',
          'Wichtig ist, dass alle gleichzeitig behandelt werden, am selben Tag. Sonst geben Sie die Milben im Kreis immer wieder hin und her.',
          'Hat ein Kind Krätze, müssen die Eltern Kita oder Schule Bescheid geben. Nach der ersten richtigen Behandlung darf es meist wieder hin.',
          'Arbeiten Sie in der Pflege, in der Kinderbetreuung oder mit engem Körperkontakt, sprechen Sie mit uns, bevor Sie wieder hingehen.',
        ],
      },
      {
        id: 'waesche',
        titel: 'Wäsche und Wohnung',
        kurz: 'Wäsche',
        bild: 'kraetze-waesche',
        saetze: [
          'Ziehen Sie nach jeder Behandlung frische Kleidung an, und beziehen Sie das Bett neu.',
          'Kleidung, Bettwäsche und Handtücher der letzten drei Tage waschen Sie bei mindestens 50, besser 60 Grad.',
          'Was sich nicht so waschen lässt, etwa Schuhe, Kissen oder Kuscheltiere, kommt drei Tage gut verschlossen in einen Plastiksack. Danach sind die Milben tot.',
          'Polstermöbel und Teppiche saugen Sie einmal gründlich ab. Sprays und Desinfektionsmittel für die Wohnung sind nicht nötig.',
        ],
      },
      {
        id: 'danach',
        titel: 'Nach der Behandlung',
        kurz: 'Danach',
        bild: 'kraetze-juckreiz',
        saetze: [
          'Der Juckreiz kann noch zwei bis vier Wochen anhalten, obwohl die Milben tot sind. Das ist normal und kein Zeichen, dass die Behandlung nicht gewirkt hat.',
          'Cremen Sie die gereizte Haut mit einer rückfettenden Pflege ein. Gegen starken Juckreiz helfen Tabletten gegen Allergie oder kurz eine Kortisoncreme.',
          'Wiederholen Sie die Behandlung nicht auf eigene Faust. Vor allem zu häufiges Eincremen reizt die Haut und verlängert den Juckreiz.',
          'Nach zwei bis vier Wochen sehen wir uns Ihre Haut noch einmal an.',
        ],
      },
    ],
    warnung:
      'Kommen Sie wieder, wenn der Juckreiz nach vier Wochen nicht nachlässt oder stärker wird, neue Knötchen oder Gänge auftauchen, die Haut eitert oder gelbe Krusten bildet. Dicke, borkige Krusten, etwa bei Pflegebedürftigen, bitte gleich zeigen.',
  },
];
