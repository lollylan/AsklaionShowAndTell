import type { Krankheit } from './typen';

// Blutungen zum Abklären und Darmpolypen.
//
// - Blut im Stuhl: Beschwerde mit mehreren möglichen Quellen. Die Farbe weist den Weg (hellrot vom
//   After, dunkelrot aus dem Dickdarm, schwarzer Teerstuhl aus dem Magen), dazu das Vorgehen in der
//   Hausarztpraxis. Einzelheiten zu Hämorrhoiden, Divertikeln, Magengeschwür und Darmspiegelung
//   stehen in den eigenen Einträgen.
// - Blut im Urin (Hämaturie): sichtbares Blut wird immer abgeklärt; Blut nur im Teststreifen wird
//   erst wiederholt und dann nach Risiko entweder urologisch abgeklärt oder jährlich kontrolliert
//   (DEGAM-S1-Handlungsempfehlung „Nicht sichtbare Hämaturie“, AWMF 053-028, Stand 2020, in
//   Überarbeitung).
// - Darmpolypen: Arten, Weg vom Adenom zum Krebs, Abtragung und die Abstände bis zur nächsten
//   Darmspiegelung nach der S3-Leitlinie Kolorektales Karzinom (Leitlinienprogramm Onkologie,
//   Fassung 2025; AWMF 021-007OL), für Laien auf die häufigsten Fälle vereinfacht.

export const ABKLAERUNG_BLUT: Krankheit[] = [
  {
    id: 'blut-im-stuhl',
    name: 'Blut im Stuhl',
    zusatz: 'Darmblutung, Teerstuhl',
    gebiet: 'beschwerden',
    suche:
      'blut im stuhl blutiger stuhl stuhlgang blut am toilettenpapier klopapier blutung after po darm darmblutung rektale blutung haematochezie hämatochezie teerstuhl melaena meläna schwarzer stuhl hellrot dunkelrot haemorrhoiden hämorrhoiden analfissur einriss divertikel divertikelblutung polyp darmkrebs kolitis colitis magengeschwuer magengeschwür ulkus magenblutung blutverduenner blutverdünner eisentabletten rote bete darmspiegelung koloskopie',
    seiten: [
      {
        id: 'ueberblick',
        titel: 'Blut im Stuhl: Was bedeutet das?',
        kurz: 'Überblick',
        saetze: [
          'Blut im Stuhl oder am Toilettenpapier erschreckt. Meist steckt etwas Harmloses dahinter, etwa Hämorrhoiden oder ein kleiner Einriss am After.',
          'Die Farbe gibt einen ersten Hinweis. Hellrotes Blut kommt meist vom After oder aus dem Enddarm. Dunkelrotes Blut, das mit dem Stuhl vermischt ist, kommt eher aus dem Dickdarm.',
          'Schwarzer, klebriger Stuhl heißt Teerstuhl. Er entsteht, wenn Blut aus dem Magen oder dem Zwölffingerdarm auf dem langen Weg durch den Darm zersetzt wird.',
          'Auch wenn die Ursache meist harmlos ist: Blut im Stuhl lassen Sie bitte immer ärztlich abklären, auch wenn es von selbst wieder aufhört.',
        ],
      },
      {
        id: 'after',
        titel: 'Hellrotes Blut: meist vom After',
        kurz: 'After',
        bild: 'haemorrhoiden',
        saetze: [
          'Vergrößerte Hämorrhoiden bluten hellrot und ohne Schmerzen. Das Blut liegt auf dem Stuhl, tropft in die Toilette oder ist am Papier.',
          'Ein kleiner Einriss der Afterhaut, die Analfissur, blutet nur wenig. Er tut aber beim Stuhlgang und danach stechend weh.',
          'Beides kommt oft von hartem Stuhl und starkem Pressen. Weicher Stuhl durch Ballaststoffe und genug Trinken ist dann die wichtigste Behandlung.',
          'Bekannte Hämorrhoiden können eine zweite Blutungsquelle weiter oben verdecken. Bei neuen oder veränderten Blutungen schauen wir deshalb genauer hin.',
        ],
      },
      {
        id: 'darm',
        titel: 'Blut aus dem Dickdarm',
        kurz: 'Dickdarm',
        bild: 'blut-im-stuhl-darm',
        saetze: [
          'Divertikel sind kleine Ausstülpungen der Darmwand. Sie können plötzlich und kräftig bluten, meist ohne Schmerzen. Oft hört die Blutung von selbst auf.',
          'Polypen und Darmkrebs bluten meist nur wenig und immer wieder. Oft sieht man das Blut gar nicht; es fällt erst durch eine Blutarmut oder im Stuhltest auf.',
          'Entzündungen des Darms machen blutigen Durchfall, oft mit Schleim, Bauchkrämpfen und Fieber. Das gibt es bei Infekten und bei chronisch entzündlichen Darmerkrankungen.',
          'Im höheren Alter können auch erweiterte Äderchen in der Darmwand bluten. Blutverdünner verstärken jede Blutung, sind aber selten die alleinige Ursache.',
        ],
      },
      {
        id: 'schwarz',
        titel: 'Schwarzer Stuhl',
        kurz: 'Schwarzer Stuhl',
        bild: 'magengeschwuer',
        saetze: [
          'Teerstuhl ist tiefschwarz, klebrig und riecht auffallend streng. Die häufigste Ursache ist ein Geschwür im Magen oder im Zwölffingerdarm.',
          'Solche Geschwüre entstehen vor allem durch den Magenkeim Helicobacter und durch Schmerzmittel wie Ibuprofen, Diclofenac oder ASS.',
          'Teerstuhl ist ein Notfall, besonders mit Schwindel, Schwäche, Herzrasen oder Bluterbrechen. Die Blutungsquelle wird dann rasch mit einer Magenspiegelung gesucht und gestillt.',
          'Harmlos schwarz färben Eisentabletten, Kohletabletten und Heidelbeeren. Rote Bete färbt den Stuhl rot. Der Stuhl ist dann normal geformt, und Sie fühlen sich wohl.',
        ],
      },
      {
        id: 'abklaerung',
        titel: 'So klären wir ab',
        kurz: 'Abklärung',
        bild: 'blut-im-stuhl-abklaerung',
        saetze: [
          'Wir fragen nach Farbe, Menge, Schmerzen, Stuhlgewohnheiten, Medikamenten und nach Darmkrebs in der Familie.',
          'Dann sehen wir den After an und tasten den Enddarm mit dem Finger aus. Ein Blutbild zeigt, ob Sie schon Blut verloren haben.',
          'Die wichtigste Untersuchung ist die Darmspiegelung. Wir empfehlen sie vor allem ab etwa 50 Jahren, bei Warnzeichen, bei Darmkrebs in der Familie oder wenn es trotz Behandlung weiter blutet.',
          'Ein Stuhltest auf verstecktes Blut hilft bei sichtbarem Blut nicht weiter. Er ist für die Vorsorge ohne Beschwerden gedacht.',
        ],
      },
    ],
    warnung:
      'Rufen Sie den Notruf 112 bei viel Blut, schwarzem Teerstuhl, Bluterbrechen, Schwindel, Herzrasen oder Ohnmacht. Kommen Sie bald bei Blut, das mit dem Stuhl vermischt ist, bei ungewolltem Gewichtsverlust, verändertem Stuhlgang über Wochen, Blutarmut oder blutigem Durchfall mit Fieber.',
  },
  {
    id: 'blut-im-urin',
    name: 'Blut im Urin',
    zusatz: 'Hämaturie',
    gebiet: 'beschwerden',
    suche:
      'blut im urin blutiger urin roter urin brauner urin haematurie hämaturie makrohaematurie makrohämaturie mikrohaematurie mikrohämaturie nicht sichtbare haematurie erythrozyten ery teststreifen urinstreifen urinstix urintest blasenentzuendung blasenentzündung harnwegsinfekt nierenstein harnleiterstein prostata blasenkrebs blasentumor nierentumor nierenentzuendung glomerulonephritis eiweiss im urin proteinurie blasenspiegelung zystoskopie urologe urologie nephrologe rote bete regelblutung periode sport blutverduenner blutverdünner',
    seiten: [
      {
        id: 'ueberblick',
        titel: 'Blut im Urin: sichtbar oder nur im Test',
        kurz: 'Überblick',
        saetze: [
          'Blut im Urin kann man sehen: Der Urin ist rosa, rot oder braun wie Cola. In der Fachsprache heißt das sichtbare Hämaturie.',
          'Oder es fällt nur am Teststreifen auf, während der Urin ganz normal aussieht. Das ist viel häufiger und meist harmlos.',
          'Schon wenige Tropfen Blut färben den Urin kräftig rot. Die Farbe sagt deshalb wenig darüber, wie viel Blut Sie verlieren.',
          'Sichtbares Blut im Urin klären wir immer ab, auch wenn nichts wehtut und es von selbst wieder verschwindet.',
        ],
      },
      {
        id: 'ursachen',
        titel: 'Woher kann das Blut kommen?',
        kurz: 'Ursachen',
        bild: 'blut-im-urin-quellen',
        saetze: [
          'Am häufigsten ist eine Blasenentzündung: Brennen beim Wasserlassen, häufiger Harndrang und manchmal sichtbar blutiger Urin.',
          'Steine in Niere oder Harnleiter machen heftige, wellenförmige Schmerzen in der Flanke und oft Blut im Urin.',
          'Bei Männern blutet nicht selten die vergrößerte Prostata. Seltener steckt eine Erkrankung der Nieren dahinter; dann ist oft auch Eiweiß im Urin und der Blutdruck erhöht.',
          'Ein Tumor von Blase oder Niere ist selten, blutet aber typischerweise ohne Schmerzen. Das Risiko steigt mit dem Alter und durch Rauchen.',
        ],
      },
      {
        id: 'stoerfaktoren',
        titel: 'Nicht immer ist es Blut',
        kurz: 'Störfaktoren',
        saetze: [
          'Nicht jeder rote Urin enthält Blut. Rote Bete, Brombeeren, Rhabarber und einige Medikamente färben ihn rötlich.',
          'Der Teststreifen reagiert sehr empfindlich. Während der Regelblutung, nach starker körperlicher Anstrengung, nach dem Sex oder bei einem Infekt ist er oft vorübergehend auffällig.',
          'Deshalb wiederholen wir einen auffälligen Test erst einmal: am besten mit dem Morgenurin aus dem Mittelstrahl und nicht während der Periode.',
          'Blutverdünner allein erklären Blut im Urin nicht. Sie machen eine Blutungsquelle nur leichter sichtbar. Setzen Sie sie bitte nicht auf eigene Faust ab.',
        ],
      },
      {
        id: 'test',
        titel: 'Blut nur im Teststreifen',
        kurz: 'Nur im Test',
        bild: 'blut-im-urin-kontrolle',
        saetze: [
          'Ist der Teststreifen ohne Beschwerden auffällig, wiederholen wir ihn nach etwa einer Woche, bei unklarem Ergebnis ein drittes Mal. Erst wenn zwei Tests Blut anzeigen, gilt der Befund als bestätigt.',
          'Dann messen wir den Blutdruck, bestimmen den Nierenwert im Blut und suchen nach Eiweiß im Urin. Sind diese Werte auffällig, überweisen wir gezielt weiter.',
          'Ist sonst alles in Ordnung, besprechen wir zwei Wege: die Überweisung zur Urologie mit Ultraschall und Blasenspiegelung oder das beobachtende Abwarten mit einer Kontrolle einmal im Jahr.',
          'Die Entscheidung hängt von Ihrem Risiko ab: Alter, Geschlecht, Rauchen, Blasenkrebs in der Familie oder beruflicher Umgang mit bestimmten Chemikalien. Unter 35 Jahren ist ein Tumor sehr unwahrscheinlich.',
        ],
      },
      {
        id: 'abklaerung',
        titel: 'Sichtbares Blut: so klären wir ab',
        kurz: 'Abklärung',
        bild: 'blut-im-urin-quellen',
        saetze: [
          'Zuerst untersuchen wir den Urin auf Entzündungszeichen und Bakterien. Eine Blasenentzündung behandeln wir und prüfen danach, ob das Blut verschwunden ist.',
          'Dazu kommen Blutwerte für die Nieren und ein Ultraschall von Nieren und Blase.',
          'Findet sich keine eindeutige Erklärung, überweisen wir zur Urologie. Dort wird meist die Blase gespiegelt: Ein dünnes, biegsames Instrument wird mit einem betäubenden Gel durch die Harnröhre geschoben.',
          'Je nach Befund folgt eine Schichtaufnahme von Nieren und Harnleitern. Bei Hinweisen auf eine Nierenerkrankung überweisen wir in die Nierenfachpraxis.',
        ],
      },
    ],
    warnung:
      'Kommen Sie sofort oder rufen Sie den Notruf 112, wenn Sie wegen Blutklumpen kein Wasser mehr lassen können, bei heftigen Flankenschmerzen, bei Fieber mit Schüttelfrost oder nach einem Unfall. Sichtbares Blut im Urin ohne Schmerzen zeigen Sie bitte innerhalb weniger Tage, auch wenn es wieder aufgehört hat.',
  },
  {
    id: 'darmpolypen',
    name: 'Darmpolypen',
    zusatz: 'Kolonpolypen, Adenome',
    gebiet: 'bauch',
    suche:
      'darmpolyp darmpolypen polyp polypen kolonpolyp dickdarmpolyp adenom adenome tubulaer tubulär villoes villös serratiert sessil gesaegt gesägt hyperplastisch dysplasie intraepitheliale neoplasie vorstufe darmkrebs kolorektales karzinom polypektomie polypenabtragung schlinge abtragung mukosaresektion piecemeal kontrollkoloskopie kontrollspiegelung kontrolle nachsorge abstand intervall darmspiegelung koloskopie histologie befund familie',
    seiten: [
      {
        id: 'was',
        titel: 'Was sind Darmpolypen?',
        kurz: 'Polypen',
        saetze: [
          'Darmpolypen sind Wucherungen der Schleimhaut, die in den Dickdarm hineinragen. Manche sitzen an einem Stiel wie ein Pilz, andere wachsen breit oder ganz flach.',
          'Sie sind häufig und werden mit dem Alter häufiger. Die allermeisten machen keine Beschwerden und werden zufällig bei einer Darmspiegelung entdeckt.',
          'Nur selten bluten sie sichtbar oder sondern Schleim ab. Kleine, unbemerkte Blutungen kann der Stuhltest der Vorsorge aufdecken.',
          'Polypen sind zunächst gutartig. Aus bestimmten Arten kann aber über Jahre Darmkrebs werden. Deshalb werden sie entfernt.',
        ],
      },
      {
        id: 'entstehung',
        titel: 'Vom Polyp zum Krebs',
        kurz: 'Entstehung',
        bild: 'darmpolypen-entstehung',
        saetze: [
          'Entscheidend ist die Art des Polypen, die erst das Labor bestimmt. Adenome und sogenannte gesägte Polypen gelten als Vorstufen von Darmkrebs. Kleine hyperplastische Polypen im Enddarm sind harmlos.',
          'Der Weg vom kleinen Adenom zum Krebs dauert meist viele Jahre. Diese Zeit nutzt die Vorsorge.',
          'Je größer ein Polyp ist und je stärker seine Zellen verändert sind, desto höher ist das Risiko.',
          'Polypen entstehen häufiger mit zunehmendem Alter, bei Polypen oder Darmkrebs in der Familie, durch Rauchen, Alkohol, Übergewicht, wenig Bewegung und viel rotes Fleisch und Wurst.',
        ],
      },
      {
        id: 'abtragung',
        titel: 'So werden Polypen entfernt',
        kurz: 'Abtragung',
        bild: 'darmspiegelung-schlinge',
        saetze: [
          'Polypen werden gleich bei der Darmspiegelung entfernt, meist mit einer feinen Drahtschlinge. Das tut nicht weh.',
          'Sehr kleine Polypen werden mit einer kleinen Zange abgeknipst. Große, flache Polypen werden mit Flüssigkeit unterspritzt und manchmal in mehreren Teilen abgetragen.',
          'Jeder Polyp geht ins Labor. Dort zeigt sich, welche Art es war und ob er vollständig entfernt ist.',
          'Selten blutet es an der Stelle nach, auch noch bis zu zwei Wochen später. Eine Verletzung der Darmwand ist sehr selten. Blutverdünner besprechen wir vor der Spiegelung.',
        ],
      },
      {
        id: 'kontrolle',
        titel: 'Wann wieder zur Spiegelung?',
        kurz: 'Kontrolle',
        bild: 'darmpolypen-kontrolle',
        saetze: [
          'Wer einmal Polypen hatte, bekommt häufiger wieder welche. Der Abstand bis zur nächsten Darmspiegelung richtet sich nach Zahl, Größe und Art der entfernten Polypen.',
          'Bei einem oder zwei kleinen Adenomen reicht die Kontrolle nach sieben bis zehn Jahren. Bei drei oder vier kleinen Adenomen erfolgt sie nach drei bis fünf Jahren.',
          'War ein Adenom einen Zentimeter groß oder größer oder waren die Zellen stärker verändert, wird nach drei Jahren kontrolliert. Bei fünf oder mehr Adenomen noch früher. Für gesägte Polypen gelten ähnliche Regeln.',
          'Wurde ein großer Polyp in mehreren Teilen abgetragen, wird die Stelle schon nach etwa sechs Monaten nachgesehen. Den Abstand, der für Sie gilt, nennt der Befundbericht.',
        ],
      },
      {
        id: 'selbst',
        titel: 'Das können Sie selbst tun',
        kurz: 'Selbst tun',
        saetze: [
          'Nehmen Sie den empfohlenen Kontrolltermin wahr, und heben Sie den Befundbericht auf. Ein Stuhltest ersetzt die Kontrollspiegelung nicht.',
          'Sagen Sie Ihren Eltern, Geschwistern und Kindern Bescheid. Wurde bei Ihnen ein Adenom vor dem 50. Lebensjahr entdeckt, wird ihnen eine frühere Darmspiegelung empfohlen.',
          'Sie senken Ihr Risiko, wenn Sie nicht rauchen, wenig Alkohol trinken, sich regelmäßig bewegen und Ihr Gewicht halten.',
          'Essen Sie reichlich Ballaststoffe aus Vollkorn, Gemüse und Hülsenfrüchten und nur selten rotes Fleisch und Wurst.',
        ],
      },
    ],
    warnung:
      'Nach einer Polypenabtragung: Melden Sie sich sofort bei starken Bauchschmerzen, hartem Bauch, Fieber oder mehr als nur etwas Blut aus dem After, auch noch bis zwei Wochen danach. Blut im Stuhl oder einen veränderten Stuhlgang zwischen den Kontrollen schieben Sie bitte nicht bis zum nächsten Termin auf.',
  },
];
