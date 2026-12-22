import type { Krankheit } from './typen';

// Untersuchungen an Herz und Knochen und die großen Bildverfahren: Belastungs-EKG (Ergometrie),
// Herzultraschall (Echokardiografie), Röntgen, CT und MRT im Vergleich sowie die
// Knochendichtemessung (DXA). Sie vertiefen die Einträge EKG, Ultraschall und Osteoporose.
// Der Hinweis auf der letzten Seite heißt in diesem Gebiet „Wichtig“.
//
// Grundlagen: Manual der Deutschen Gesellschaft für Kardiologie zum Stellenwert der Ergometrie
// (2025), Nationale Versorgungsleitlinien Chronische KHK und Chronische Herzinsuffizienz,
// Bundesamt für Strahlenschutz (typische Dosiswerte, natürliche Strahlung, MRT),
// S3-Leitlinie Osteoporose des Dachverbands Osteologie (2023) und die Richtlinie des
// Gemeinsamen Bundesausschusses zur Osteodensitometrie. Echte Bilder (Röntgen, CT, MRT) stehen in
// ../bildgebung.json (roentgen-ct-mrt, hinter „MRT“).

export const UNTERSUCHUNGEN_HERZ_BILD: Krankheit[] = [
  {
    id: 'belastungs-ekg',
    name: 'Belastungs-EKG',
    zusatz: 'Ergometrie',
    gebiet: 'untersuchungen',
    suche:
      'belastungs-ekg belastungsekg belastungs ekg ergometrie ergometer fahrrad fahrradergometer laufband stresstest belastungstest herz unter belastung watt stufen zielpuls ausbelastung belastbarkeit brustschmerz angina pectoris khk herzkranzgefäße herzkranzgefaesse durchblutung st-senkung blutdruck unter belastung belastungshochdruck rhythmusstörung rhythmusstoerung herzstolpern sport sporttauglichkeit reha betablocker turnschuhe',
    seiten: [
      {
        id: 'wozu',
        titel: 'Wozu ein Belastungs-EKG?',
        kurz: 'Wozu',
        saetze: [
          'Manche Herzprobleme zeigen sich erst, wenn das Herz arbeiten muss. Beim Belastungs-EKG treten Sie auf einem Standfahrrad, während EKG, Puls und Blutdruck laufend gemessen werden.',
          'So sehen wir, wie belastbar Sie sind und wie Puls und Blutdruck bei Anstrengung ansteigen.',
          'Die Untersuchung hilft bei Beschwerden, die bei Anstrengung auftreten: Druck auf der Brust, Luftnot, Herzstolpern oder Schwindel.',
          'Oft geht es auch um die Frage, wie viel Sport oder Arbeit Sie sich zutrauen dürfen, etwa nach einer Herzerkrankung oder vor einem Trainingsbeginn.',
        ],
      },
      {
        id: 'vorbereitung',
        titel: 'So bereiten Sie sich vor',
        kurz: 'Vorbereitung',
        bild: 'belastungs-ekg-vorbereitung',
        saetze: [
          'Bringen Sie bequeme Kleidung, feste Sportschuhe und ein Handtuch mit.',
          'Kommen Sie nicht nüchtern, aber auch nicht mit vollem Magen: Eine kleine Mahlzeit einige Zeit vorher ist richtig.',
          'Nehmen Sie Ihre Medikamente wie gewohnt, wenn nichts anderes besprochen ist. Bei einzelnen Mitteln, etwa Betablockern, sagen wir Ihnen vorher, ob Sie sie an dem Tag weglassen sollen.',
          'Fühlen Sie sich krank, haben Sie Fieber oder einen frischen Infekt, verschieben wir den Termin.',
        ],
      },
      {
        id: 'ablauf',
        titel: 'So läuft es ab',
        kurz: 'Ablauf',
        bild: 'belastungs-ekg-stufen',
        saetze: [
          'Zuerst kleben wir die Elektroden auf die Brust, legen die Blutdruckmanschette an und schreiben ein EKG in Ruhe.',
          'Dann treten Sie gleichmäßig in die Pedale. Der Widerstand ist anfangs leicht und steigt alle paar Minuten um eine Stufe.',
          'Sie treten, bis Sie richtig angestrengt sind. Wir brechen früher ab, wenn Beschwerden auftreten oder EKG und Blutdruck es nahelegen.',
          'Danach treten Sie locker aus und ruhen sich aus, bis Puls und Blutdruck wieder unten sind. Das Treten selbst dauert meist höchstens eine Viertelstunde.',
        ],
      },
      {
        id: 'ergebnis',
        titel: 'Was das Ergebnis sagt',
        kurz: 'Ergebnis',
        bild: 'belastungs-ekg-ergebnis',
        saetze: [
          'Wir beurteilen, welche Stufe Sie erreicht haben und ob das zu Alter, Größe und Gewicht passt.',
          'Im EKG achten wir auf Veränderungen, die auf eine schlechte Durchblutung des Herzmuskels hinweisen, und auf Rhythmusstörungen unter Belastung.',
          'Auch der Blutdruck zählt: Steigt er bei Anstrengung sehr stark an, kann das ein früher Hinweis auf Bluthochdruck sein.',
          'Ein unauffälliges Ergebnis schließt verengte Herzkranzgefäße nicht sicher aus. Bleibt der Verdacht bestehen, folgen genauere Untersuchungen, zum Beispiel ein Herzultraschall unter Belastung oder ein CT der Herzkranzgefäße.',
        ],
      },
      {
        id: 'sicherheit',
        titel: 'Ist das gefährlich?',
        kurz: 'Sicherheit',
        saetze: [
          'Ernste Zwischenfälle sind selten. Während der ganzen Zeit sind Sie überwacht, eine Ärztin oder ein Arzt ist in der Nähe, Notfallausrüstung steht bereit.',
          'Sagen Sie sofort Bescheid, wenn Sie Brustschmerz, Schwindel, starke Luftnot oder Schmerzen in den Beinen bekommen. Sie müssen nichts durchhalten.',
          'Muskelkater oder müde Beine am nächsten Tag sind harmlos.',
        ],
      },
    ],
    warnung:
      'Haben Sie in den Tagen vor dem Termin neue oder stärkere Brustschmerzen, Schmerzen schon in Ruhe oder Luftnot, warten Sie nicht auf die Untersuchung, sondern melden Sie sich gleich. Bei anhaltendem Brustschmerz oder plötzlicher Luftnot: Notruf 112.',
  },
  {
    id: 'herzultraschall',
    name: 'Herzultraschall',
    zusatz: 'Echokardiografie',
    gebiet: 'untersuchungen',
    suche:
      'herzultraschall herzecho echo echokardiografie echokardiographie tte herzschall ultraschall herz herzklappen klappenfehler mitralklappe aortenklappe aortenstenose undicht insuffizienz verengt stenose pumpkraft pumpfunktion auswurffraktion ejektionsfraktion ef lvef herzschwäche herzschwaeche herzinsuffizienz herzgeräusch herzgeraeusch schluckecho tee transösophageal transoesophageal stressecho stress-echo belastungsecho herzbeutel erguss vorhof gerinnsel kardiologe kardiologie',
    seiten: [
      {
        id: 'was',
        titel: 'Was zeigt der Herzultraschall?',
        kurz: 'Was ist das',
        saetze: [
          'Der Herzultraschall zeigt das schlagende Herz als bewegtes Bild: die vier Herzhöhlen, die Herzwände und die vier Herzklappen.',
          'Wir sehen, wie kräftig das Herz pumpt, ob die Klappen dicht schließen und weit genug öffnen und ob der Herzmuskel verdickt oder eine Herzhöhle erweitert ist.',
          'Die Untersuchung ist sinnvoll bei Luftnot, geschwollenen Beinen, einem Herzgeräusch, nach einem Herzinfarkt, bei Vorhofflimmern und bei lange bestehendem Bluthochdruck.',
          'Sie arbeitet mit Schallwellen: keine Strahlung, keine Schmerzen, beliebig oft wiederholbar.',
        ],
      },
      {
        id: 'ablauf',
        titel: 'So läuft es ab',
        kurz: 'Ablauf',
        saetze: [
          'Eine Vorbereitung brauchen Sie nicht. Sie dürfen normal essen, trinken und Ihre Medikamente nehmen.',
          'Sie machen den Oberkörper frei und legen sich auf die linke Seite. So liegt das Herz näher an der Brustwand.',
          'Der Schallkopf wird mit etwas Gel an mehreren Stellen zwischen den Rippen aufgesetzt. Manchmal drückt er ein wenig, weh tut es nicht.',
          'Zwischendurch hören Sie ein Rauschen: So klingt der Blutfluss, wenn das Gerät ihn misst. Nach etwa 15 bis 30 Minuten ist alles vorbei.',
        ],
      },
      {
        id: 'pumpkraft',
        titel: 'Die Pumpkraft',
        kurz: 'Pumpkraft',
        bild: 'herzultraschall-pumpkraft',
        saetze: [
          'Ein wichtiger Wert im Befund ist die Auswurffraktion, abgekürzt EF. Sie sagt, wie viel Blut die linke Herzkammer bei einem Schlag auswirft.',
          'Ein gesundes Herz wirft gut die Hälfte des Blutes aus, das in der Kammer ist. Ganz leer wird die Kammer nie.',
          'Liegt der Wert bei 40 Prozent oder darunter, ist die Pumpkraft deutlich eingeschränkt. Dann helfen Medikamente, das Herz zu entlasten.',
          'Es gibt auch eine Herzschwäche mit normaler Pumpkraft: Der Herzmuskel ist dann zu steif und füllt sich schlecht. Auch das sieht man im Ultraschall.',
        ],
      },
      {
        id: 'klappen',
        titel: 'Die Herzklappen',
        kurz: 'Klappen',
        bild: 'herzultraschall-klappen',
        saetze: [
          'Die Herzklappen sind Ventile: Sie lassen das Blut nur in eine Richtung durch.',
          'Eine Klappe kann verengt sein, dann muss das Herz gegen einen Widerstand pumpen. Oder sie ist undicht, dann fließt ein Teil des Blutes zurück.',
          'Mit der Farbdarstellung wird der Blutfluss sichtbar, und wir können messen, wie stark der Fehler ist.',
          'Eine leichte Undichtigkeit ist sehr häufig und meist harmlos. Mittlere und schwere Klappenfehler kontrollieren wir in festen Abständen; manche müssen repariert oder ersetzt werden.',
        ],
      },
      {
        id: 'besondere',
        titel: 'Schluckecho und Stress-Echo',
        kurz: 'Sonderformen',
        bild: 'herzultraschall-schluckecho',
        saetze: [
          'Beim Schluckecho wird ein dünner Schlauch mit einem kleinen Schallkopf in die Speiseröhre geschoben. Von dort sieht man die Vorhöfe und Klappen besonders genau, zum Beispiel bei der Suche nach Blutgerinnseln.',
          'Dafür müssen Sie nüchtern sein. Der Rachen wird betäubt, auf Wunsch bekommen Sie ein Beruhigungsmittel. Danach dürfen Sie an dem Tag nicht selbst Auto fahren.',
          'Beim Stress-Echo wird das Herz unter Belastung geschallt, auf einem Fahrrad oder mit einem Medikament. So zeigt sich, ob Teile des Herzmuskels bei Anstrengung zu wenig Blut bekommen.',
        ],
      },
    ],
    warnung:
      'Der Ultraschall zeigt die Herzkranzgefäße nicht direkt. Bei anhaltendem Brustschmerz oder plötzlicher schwerer Luftnot gilt deshalb auch nach einem guten Befund: Notruf 112. Melden Sie sich bald, wenn Luftnot oder geschwollene Beine zunehmen oder Sie nachts nur noch mit erhöhtem Oberkörper schlafen können.',
  },
  {
    id: 'roentgen-ct-mrt',
    name: 'Röntgen, CT und MRT',
    zusatz: 'Bildgebung im Vergleich',
    gebiet: 'untersuchungen',
    suche:
      'röntgen roentgen röntgenbild roentgenbild röntgenaufnahme ct computertomografie computertomographie mrt mri kernspin kernspintomografie kernspintomographie magnetresonanztomografie magnetresonanztomographie röhre roehre schnittbild bildgebung radiologie radiologe strahlung strahlenbelastung röntgenstrahlen millisievert kontrastmittel jod gadolinium niere kreatinin schilddrüse schilddruese metformin allergie platzangst klaustrophobie beruhigungsmittel herzschrittmacher implantat metall piercing tätowierung taetowierung schwanger schwangerschaft röntgenpass roentgenpass überweisung ueberweisung',
    seiten: [
      {
        id: 'ueberblick',
        titel: 'Drei Verfahren, drei Stärken',
        kurz: 'Überblick',
        saetze: [
          'Röntgen, CT und MRT machen das Innere des Körpers sichtbar, aber auf verschiedene Weise. Welches Verfahren passt, hängt von der Frage ab.',
          'Das Röntgenbild ist ein schnelles Schattenbild, gut für Knochen und Lunge. Das CT zeigt den Körper mit Röntgenstrahlen in feinen Schichten. Die MRT arbeitet mit einem Magnetfeld und zeigt Weichteile besonders genau.',
          'Mehr Technik heißt nicht automatisch besser: Oft reichen Gespräch, Untersuchung und Ultraschall. Ein Bild lohnt sich, wenn sein Ergebnis die Behandlung ändert.',
          'Zufallsbefunde ohne Bedeutung sind häufig. Sie können beunruhigen und weitere Untersuchungen nach sich ziehen.',
        ],
      },
      {
        id: 'roentgen',
        titel: 'Röntgen',
        kurz: 'Röntgen',
        bild: 'roentgen-ct-mrt-schatten',
        saetze: [
          'Röntgenstrahlen gehen durch den Körper. Knochen halten viel davon zurück und erscheinen hell, Luft lässt fast alles durch und erscheint dunkel.',
          'Die Aufnahme dauert nur einen Augenblick. Meist werden zwei Bilder aus verschiedenen Richtungen gemacht.',
          'Röntgen eignet sich für Knochenbrüche, Gelenke, die Lunge und das Herz in der Übersicht.',
          'Die Strahlenmenge ist gering. Sagen Sie trotzdem vorher, wenn Sie schwanger sind oder sein könnten.',
        ],
      },
      {
        id: 'ct',
        titel: 'CT (Computertomografie)',
        kurz: 'CT',
        bild: 'roentgen-ct-mrt-ring',
        saetze: [
          'Beim CT liegen Sie auf einer Liege, die durch einen kurzen, offenen Ring fährt. Darin kreist eine Röntgenröhre um den Körper.',
          'Der Rechner setzt daraus Schicht für Schicht Bilder zusammen, wie Scheiben eines Brotes. Das dauert nur wenige Minuten.',
          'Das CT ist schnell und sehr genau bei Lunge, Bauch, Knochen und im Notfall, etwa nach einem Unfall oder bei Verdacht auf Schlaganfall.',
          'Die Strahlenmenge ist deutlich höher als beim Röntgen. Deshalb wird jedes CT einzeln abgewogen.',
        ],
      },
      {
        id: 'mrt',
        titel: 'MRT (Kernspin)',
        kurz: 'MRT',
        bild: 'roentgen-ct-mrt-roehre',
        saetze: [
          'Die MRT arbeitet mit einem starken Magnetfeld und Radiowellen, ganz ohne Röntgenstrahlen. Sie zeigt Gehirn, Rückenmark, Bandscheiben, Gelenke und Bauchorgane sehr genau.',
          'Sie liegen in einer Röhre und müssen still halten, oft eine halbe Stunde oder länger. Das Gerät klopft laut, deshalb bekommen Sie einen Gehörschutz und eine Klingel für den Notfall.',
          'Metall ist das Hauptproblem: Herzschrittmacher, Hörimplantate, Medikamentenpumpen, Metallsplitter und manche Gefäßclips müssen vorher geklärt sein. Künstliche Gelenke und Zahnfüllungen sind meist kein Hindernis.',
          'Bei Platzangst sagen Sie es schon bei der Anmeldung. Es helfen Augen schließen, Musik, eine Begleitperson, ein Beruhigungsmittel oder ein offeneres Gerät. Nach einem Beruhigungsmittel dürfen Sie nicht selbst Auto fahren.',
        ],
      },
      {
        id: 'strahlung',
        titel: 'Wie viel Strahlung ist das?',
        kurz: 'Strahlung',
        bild: 'roentgen-ct-mrt-strahlung',
        saetze: [
          'Jeder Mensch bekommt Strahlung aus der Natur ab, aus dem Boden, der Luft und dem Weltall: in Deutschland im Mittel etwa 2 Millisievert im Jahr.',
          'Ein Röntgenbild des Brustkorbs liegt bei etwa 0,04 Millisievert. Das entspricht der natürlichen Strahlung von rund einer Woche.',
          'Ein CT liegt je nach Körperregion bei etwa 2 bis 10 Millisievert, also bei der natürlichen Strahlung von einem bis mehreren Jahren.',
          'MRT und Ultraschall kommen ganz ohne Röntgenstrahlen aus. Frühere Bilder helfen, doppelte Aufnahmen zu vermeiden: Bringen Sie Befunde und Bilder mit.',
        ],
      },
      {
        id: 'kontrastmittel',
        titel: 'Kontrastmittel und Vorbereitung',
        kurz: 'Kontrastmittel',
        bild: 'roentgen-ct-mrt-vorher',
        saetze: [
          'Kontrastmittel machen Gefäße und Organe besser sichtbar. Es wird meist in eine Armvene gespritzt; ein kurzes Wärmegefühl beim CT ist normal.',
          'Das Kontrastmittel beim CT enthält Jod. Vorher sind deshalb oft aktuelle Nieren- und Schilddrüsenwerte nötig.',
          'Sagen Sie Bescheid, wenn Sie Metformin nehmen, eine kranke Niere oder Schilddrüse haben oder ein Kontrastmittel früher nicht vertragen haben.',
          'Trinken Sie danach reichlich, wenn nichts dagegen spricht.',
        ],
      },
    ],
    warnung:
      'Sagen Sie vor jeder Untersuchung, wenn Sie schwanger sind oder sein könnten, einen Herzschrittmacher oder andere Implantate tragen. Bekommen Sie nach einem Kontrastmittel Hautausschlag, Schwellungen im Gesicht oder Luftnot, melden Sie sich sofort beim Personal; zu Hause: Notruf 112.',
  },
  {
    id: 'knochendichtemessung',
    name: 'Knochendichtemessung',
    zusatz: 'DXA-Messung, Osteodensitometrie',
    gebiet: 'untersuchungen',
    suche:
      'knochendichtemessung knochendichte dxa dexa osteodensitometrie t-wert t-score twert z-wert z-score osteoporose osteopenie knochenschwund knochenbruch bruchrisiko frakturrisiko wirbelbruch schenkelhals hüfte huefte lendenwirbelsäule lendenwirbelsaeule kortison cortison wechseljahre kassenleistung igel selbstzahler kosten wiederholung fünf jahre fuenf jahre bisphosphonat mineralgehalt kalksalzgehalt',
    seiten: [
      {
        id: 'was',
        titel: 'Was wird gemessen?',
        kurz: 'Was ist das',
        saetze: [
          'Die Knochendichtemessung zeigt, wie viel Mineral im Knochen steckt. Je weniger, desto leichter bricht er.',
          'Das Standardverfahren heißt DXA. Es arbeitet mit sehr schwachen Röntgenstrahlen; die Strahlenmenge ist deutlich geringer als bei einem normalen Röntgenbild.',
          'Gemessen wird an der Lendenwirbelsäule und an der Hüfte. Dort sind Brüche durch Osteoporose besonders häufig und folgenreich.',
          'Die Messung allein ist keine Diagnose. Sie ist ein Baustein, um Ihr Risiko für Knochenbrüche einzuschätzen.',
        ],
      },
      {
        id: 'wer',
        titel: 'Für wen ist sie sinnvoll?',
        kurz: 'Für wen',
        bild: 'knochendichtemessung-risiko',
        saetze: [
          'Sinnvoll ist die Messung, wenn Ihr Risiko für Knochenbrüche erhöht ist und das Ergebnis über eine Behandlung entscheidet.',
          'Das gilt zum Beispiel nach einem Bruch ohne schweren Sturz, wenn Sie deutlich kleiner geworden sind, bei längerer Behandlung mit Kortison oder bei Krankheiten und Medikamenten, die den Knochen schwächen.',
          'Auch das Alter zählt: Nach der Leitlinie sollte allen ab etwa 70 Jahren angeboten werden, ihr Bruchrisiko abklären zu lassen.',
          'Die Krankenkasse zahlt, wenn wegen solcher Befunde eine Behandlung mit Medikamenten in Frage kommt. Zur reinen Vorsorge ohne Anlass müssen Sie die Messung selbst bezahlen.',
        ],
      },
      {
        id: 'ablauf',
        titel: 'So läuft es ab',
        kurz: 'Ablauf',
        saetze: [
          'Sie liegen in Alltagskleidung ruhig auf dem Rücken auf einer Liege. Metall wie Gürtel, Reißverschluss oder Bügel-BH im Messbereich legen Sie vorher ab.',
          'Ein Messarm fährt langsam über Lendenwirbelsäule und Hüfte. Sie spüren nichts davon, es gibt keine Spritze und keine Röhre.',
          'Nach wenigen Minuten ist die Messung vorbei. Nüchtern müssen Sie nicht sein.',
          'Sagen Sie vorher, wenn Sie schwanger sein könnten, ein künstliches Hüftgelenk haben oder in den letzten Tagen eine Untersuchung mit Kontrastmittel hatten.',
        ],
      },
      {
        id: 'twert',
        titel: 'Der T-Wert',
        kurz: 'T-Wert',
        bild: 'knochendichtemessung-twert',
        saetze: [
          'Das Ergebnis ist der T-Wert. Er vergleicht Ihre Knochendichte mit der von jungen, gesunden Erwachsenen.',
          'Ein T-Wert bis minus 1 gilt als normal. Zwischen minus 1 und minus 2,5 ist die Knochendichte vermindert; das ist eine Vorstufe und noch keine Krankheit.',
          'Ab minus 2,5 und darunter spricht man von Osteoporose.',
          'Im Befund steht oft auch ein Z-Wert. Er vergleicht Sie mit Menschen gleichen Alters.',
        ],
      },
      {
        id: 'weiter',
        titel: 'Was folgt daraus?',
        kurz: 'Wie weiter',
        bild: 'knochendichtemessung-risiko',
        saetze: [
          'Über die Behandlung entscheidet nicht der T-Wert allein, sondern Ihr gesamtes Bruchrisiko: Alter, Geschlecht, frühere Brüche, Stürze, Krankheiten und Medikamente zählen mit.',
          'Ist das Risiko niedrig, reichen Bewegung, eine kalziumreiche Ernährung und genug Vitamin D. Ist es hoch, kommen Medikamente dazu, die den Knochen schützen.',
          'Eine Kontrollmessung zahlt die Kasse in der Regel frühestens nach fünf Jahren, bei besonderem Grund auch früher.',
        ],
      },
    ],
    warnung:
      'Zeigen Sie sich bald, wenn Sie plötzlich starke Rückenschmerzen bekommen, auch ohne Sturz, wenn Sie merklich kleiner werden oder sich schon bei einem leichten Sturz etwas brechen. Dahinter kann ein Wirbelbruch durch Osteoporose stecken.',
  },
];
