import type { Krankheit } from './typen';

// Rücken, Brustkorb und Muskeln: Morbus Bechterew (axiale Spondyloarthritis, entzündlicher
// Rückenschmerz), Skoliose bei Jugendlichen und Erwachsenen, Rippenprellung und Rippenbruch,
// Zerrung und Muskelfaserriss.
//
// Grundlagen: S3-Leitlinie „Axiale Spondyloarthritis inklusive Morbus Bechterew und Frühformen“
// (AWMF 060-003) und die Gesundheitsportale gesund.bund.de, gesundheitsinformation.de (IQWiG) und
// gesundheit.gv.at zu axialer Spondyloarthritis, Skoliose im Jugendalter, Muskelzerrung und
// Muskelfaserriss; zu Rippenverletzungen die Patienteninformationen zu Rippenfrakturen.
// Röntgenbilder stehen in ../bildgebung.json (skoliose, rippenprellung).
// Gradzahlen zur Skoliose nach der S2k-Leitlinie „Adoleszente idiopathische Skoliose“ (AWMF 151-002,
// 2023), für Laien zusammengefasst. Wochenangaben sind Richtwerte.

export const RUECKEN_MUSKELN: Krankheit[] = [
  {
    id: 'morbus-bechterew',
    name: 'Morbus Bechterew',
    zusatz: 'Axiale Spondyloarthritis',
    gebiet: 'bewegung',
    suche:
      'morbus bechterew bechterew axiale spondyloarthritis spondylarthritis axspa spondylitis ankylosans ankylosierende spondylitis entzündlicher rückenschmerz entzuendlicher rueckenschmerz rückenschmerzen nachts rueckenschmerzen morgensteifigkeit steifer rücken kreuzschmerz tiefsitzend gesäßschmerz gesaessschmerz iliosakralgelenk isg sakroiliitis kreuzdarmbeingelenk hla-b27 hla b27 rheuma wirbelsäule wirbelsaeule versteifung bambusstab bambuswirbelsäule uveitis iritis regenbogenhautentzündung regenbogenhautentzuendung rotes auge schuppenflechte psoriasis morbus crohn colitis ferse achillessehne enthesitis nsar ibuprofen naproxen biologika tnf-hemmer tnf-blocker adalimumab il-17 secukinumab jak-hemmer bechterew-gymnastik rheumatologe rauchen',
    seiten: [
      {
        id: 'was',
        titel: 'Was ist Morbus Bechterew?',
        kurz: 'Die Krankheit',
        saetze: [
          'Morbus Bechterew ist eine rheumatische Entzündung der Wirbelsäule. Fachleute sprechen von axialer Spondyloarthritis.',
          'Meist beginnt sie an den Gelenken zwischen Kreuzbein und Becken, tief unten im Rücken. Später können auch die kleinen Gelenke und Bänder der Wirbelsäule entzündet sein.',
          'Die Krankheit beginnt fast immer vor dem 45. Lebensjahr, oft zwischen 20 und 40 Jahren, und verläuft in Schüben.',
          'Unbehandelt kann die Wirbelsäule über Jahre verknöchern und steif werden. Mit Bewegung und den heutigen Medikamenten lässt sich das meist bremsen.',
        ],
      },
      {
        id: 'erkennen',
        titel: 'Woran erkennt man den entzündlichen Rückenschmerz?',
        kurz: 'Erkennen',
        bild: 'morbus-bechterew-schmerz',
        saetze: [
          'Der Schmerz kommt schleichend und hält länger als drei Monate an. Er sitzt tief im Kreuz oder im Gesäß, manchmal wechselnd rechts und links.',
          'Er ist in Ruhe am schlimmsten: Viele wachen in der zweiten Nachthälfte davon auf. Morgens ist der Rücken länger als eine halbe Stunde steif.',
          'Bewegung bessert den Schmerz, Ruhe nicht. Beim gewöhnlichen Rückenschmerz ist es meist umgekehrt.',
          'Zur Abklärung gehören Blutwerte, darunter Entzündungswerte und das Erbmerkmal HLA-B27, und ein MRT der Kreuz-Darmbein-Gelenke. Es zeigt die Entzündung früher als ein Röntgenbild.',
        ],
      },
      {
        id: 'begleiter',
        titel: 'Nicht nur der Rücken',
        kurz: 'Begleiter',
        bild: 'morbus-bechterew-koerper',
        saetze: [
          'Die Entzündung kann auch andere Stellen treffen. Am wichtigsten ist das Auge: Eine Regenbogenhautentzündung macht ein Auge plötzlich rot, schmerzhaft und lichtempfindlich.',
          'Entzünden können sich auch Sehnenansätze, vor allem an der Ferse, sowie Hüfte, Knie oder Schulter.',
          'Manche Betroffene haben zusätzlich eine Schuppenflechte oder eine chronische Darmentzündung.',
          'Eine Veranlagung spielt mit: Die meisten Betroffenen tragen das Erbmerkmal HLA-B27. Allein beweist es aber nichts, denn die meisten Träger bleiben gesund.',
        ],
      },
      {
        id: 'behandlung',
        titel: 'So wird behandelt',
        kurz: 'Behandlung',
        bild: 'morbus-bechterew-behandlung',
        saetze: [
          'Die Grundlage ist tägliche Bewegung und Krankengymnastik. Sie hält die Wirbelsäule beweglich und aufrecht.',
          'Gegen Schmerz und Entzündung helfen zuerst entzündungshemmende Schmerzmittel wie Ibuprofen oder Naproxen, oft mit Magenschutz. Wirkt ein Mittel nach einigen Wochen nicht genug, wird ein anderes versucht.',
          'Reicht das nicht, verordnet die Rheumatologin oder der Rheumatologe Biologika, die gezielt Entzündungsbotenstoffe hemmen. Sie werden gespritzt. Eine weitere Möglichkeit sind JAK-Hemmer als Tabletten.',
          'Diese Mittel dämpfen die Abwehr. Vorher werden Infektionen ausgeschlossen und Impfungen aufgefrischt, danach gibt es regelmäßige Kontrollen.',
        ],
      },
      {
        id: 'selbst',
        titel: 'Das können Sie selbst tun',
        kurz: 'Selbst tun',
        bild: 'morbus-bechterew-bewegung',
        saetze: [
          'Bewegen Sie sich jeden Tag und machen Sie Ihre Übungen zum Strecken und Aufrichten. Gut sind auch Schwimmen, Radfahren und Gymnastik in der Gruppe.',
          'Hören Sie mit dem Rauchen auf. Rauchen facht die Entzündung an und schadet der Atmung, wenn der Brustkorb steifer wird.',
          'Die Knochen können bei Morbus Bechterew brüchiger werden. Meiden Sie Sportarten mit hoher Sturz- und Stoßgefahr und beugen Sie Stürzen vor.',
          'Selbsthilfegruppen bieten Austausch und gemeinsame Gymnastik. Fragen Sie uns auch nach einer Rehabilitation.',
        ],
      },
    ],
    warnung:
      'Ein plötzlich rotes, schmerzhaftes, lichtempfindliches Auge gehört noch am selben Tag zur Augenärztin oder zum Augenarzt. Kommen Sie sofort bei neuen, starken Rückenschmerzen nach einem Sturz oder Stoß, auch nach einem leichten. Bei Taubheit oder Schwäche in den Beinen oder Störungen von Blase und Darm rufen Sie den Notruf 112.',
  },
  {
    id: 'skoliose',
    name: 'Skoliose',
    zusatz: 'Seitliche Verkrümmung der Wirbelsäule',
    gebiet: 'bewegung',
    suche:
      'skoliose scoliosis wirbelsäulenverkrümmung wirbelsaeulenverkruemmung verkrümmte wirbelsäule schiefe wirbelsäule schiefer rücken ruecken krummer rücken rippenbuckel lendenwulst schiefe schultern schulterschiefstand beckenschiefstand vorbeugetest vorneigetest adams-test idiopathische skoliose jugendliche pubertät pubertaet wachstum wachstumsschub mädchen maedchen cobb-winkel cobb winkel grad risser korsett chêneau cheneau mieder schroth physiotherapie krankengymnastik versteifung operation spondylodese erwachsene degenerative skoliose de-novo-skoliose altersskoliose verschleiß verschleiss rückenschmerzen beinlängendifferenz haltung schulranzen',
    seiten: [
      {
        id: 'was',
        titel: 'Was ist eine Skoliose?',
        kurz: 'Die Skoliose',
        saetze: [
          'Bei einer Skoliose ist die Wirbelsäule zur Seite gebogen und zugleich in sich verdreht. Von einer Skoliose spricht man ab einer Krümmung von 10 Grad im Röntgenbild.',
          'Meist entsteht sie im Wachstum, ohne erkennbare Ursache. Etwa zwei von hundert Jugendlichen zwischen 10 und 16 Jahren haben eine Skoliose, die meisten nur eine leichte.',
          'Mädchen sind häufiger betroffen, und bei ihnen wird die Krümmung öfter stärker.',
          'Mit schlechter Haltung, schwerem Schulranzen oder zu wenig Sport hat eine Skoliose nichts zu tun. Niemand ist schuld daran.',
        ],
      },
      {
        id: 'erkennen',
        titel: 'Woran erkennt man sie?',
        kurz: 'Erkennen',
        bild: 'skoliose-vorbeugen',
        saetze: [
          'Eine Skoliose tut im Jugendalter meist nicht weh. Sie fällt auf, weil eine Schulter höher steht, die Taille ungleich ist oder das Becken schief wirkt.',
          'Am deutlichsten wird sie beim Vorbeugen: Dann wölbt sich auf einer Seite der Rücken vor, der sogenannte Rippenbuckel.',
          'Bei Verdacht wird die Wirbelsäule im Stehen geröntgt. Darauf misst man den Krümmungswinkel, den Cobb-Winkel.',
          'Vorher wird geprüft, ob etwas anderes dahintersteckt, zum Beispiel unterschiedlich lange Beine.',
        ],
      },
      {
        id: 'jugend',
        titel: 'Im Wachstum: beobachten, Korsett, Operation',
        kurz: 'Im Wachstum',
        bild: 'skoliose-stufen',
        saetze: [
          'Entscheidend ist, wie stark die Krümmung ist und wie viel Wachstum noch bevorsteht. Je jünger das Kind, desto eher nimmt sie zu.',
          'Leichte Krümmungen zwischen 10 und 20 Grad werden nur beobachtet, mit Kontrollen alle vier bis sechs Monate. Krankengymnastik mit speziellen Übungen kann begleiten.',
          'Ab etwa 20 bis 25 Grad wird ein Korsett empfohlen, je nachdem, wo die Krümmung sitzt. Es wird den größten Teil von Tag und Nacht getragen, bis das Wachstum abgeschlossen ist. Je länger am Tag, desto besser wirkt es.',
          'Eine Operation kommt nur bei sehr starker Krümmung infrage, meist ab etwa 40 bis 50 Grad. Dabei wird die Wirbelsäule aufgerichtet und ein Abschnitt versteift.',
        ],
      },
      {
        id: 'erwachsene',
        titel: 'Skoliose bei Erwachsenen',
        kurz: 'Erwachsene',
        bild: 'skoliose-erwachsene',
        saetze: [
          'Ist das Wachstum abgeschlossen, bleiben die meisten Skoliosen stehen. Nur sehr starke Krümmungen über 50 Grad können langsam weiter zunehmen.',
          'Eine Skoliose kann auch erst im Alter entstehen, wenn Bandscheiben und Wirbelgelenke auf einer Seite stärker verschleißen.',
          'Dann stehen Rückenschmerzen im Vordergrund, manchmal mit Schmerzen, die ins Bein ziehen.',
          'Behandelt wird mit Muskeltraining, Krankengymnastik und bei Bedarf Schmerzmitteln. Operiert wird nur, wenn die Beschwerden den Alltag trotzdem stark einschränken oder Nerven eingeengt sind.',
        ],
      },
      {
        id: 'selbst',
        titel: 'Das können Sie selbst tun',
        kurz: 'Selbst tun',
        saetze: [
          'Halten Sie die Kontrolltermine ein, solange Ihr Kind wächst. So wird eine Zunahme rechtzeitig bemerkt.',
          'Sport ist erlaubt und erwünscht, auch im Verein und in der Schule. Er hält die Skoliose nicht auf, stärkt aber Rücken und Selbstvertrauen.',
          'Ein Korsett ist im Alltag eine Belastung. Sprechen Sie offen über Schwierigkeiten, denn es wirkt nur, wenn es wirklich getragen wird.',
          'Als Erwachsene oder Erwachsener bleiben Sie in Bewegung und kräftigen regelmäßig Rumpf und Rücken.',
        ],
      },
    ],
    warnung:
      'Kommen Sie zeitnah, wenn die Krümmung im Wachstum sichtbar zunimmt oder Ihr Kind starke oder nächtliche Rückenschmerzen hat. Taubheit, Schwäche in den Beinen oder Störungen beim Wasserlassen müssen sofort abgeklärt werden.',
  },
  {
    id: 'rippenprellung',
    name: 'Rippenprellung und Rippenbruch',
    zusatz: 'Rippenkontusion, Rippenfraktur',
    gebiet: 'bewegung',
    suche:
      'rippenprellung rippenbruch rippenfraktur rippenkontusion rippe geprellt rippe gebrochen angeknackste rippe rippenserienfraktur rippenserienbruch brustkorbprellung thoraxprellung thoraxtrauma brustkorb sturz stoß stoss hustenfraktur schmerzen beim atmen einatmen husten niesen lachen schonatmung flach atmen atemübungen atemuebungen lungenentzündung lungenentzuendung pneumonie pneumothorax lungenkollaps milz milzriss leber osteoporose röntgen roentgen thorax schmerzmittel ibuprofen paracetamol metamizol bandage rippengurt verband krankschreibung heilungsdauer wochen',
    was: [
      'Nach einem Sturz oder Stoß gegen den Brustkorb kann eine Rippe geprellt oder gebrochen sein. Beides tut ähnlich weh und lässt sich von außen oft nicht unterscheiden.',
      'Typisch ist ein stechender Schmerz an einer Stelle, der beim tiefen Einatmen, Husten, Niesen, Lachen und Drehen stärker wird.',
      'Ein Röntgenbild ist nicht immer nötig, denn eine einzelne geprellte oder gebrochene Rippe wird gleich behandelt. Geröntgt wird vor allem, um Verletzungen der Lunge auszuschließen.',
      'Die Schmerzen halten leider lange an: bei einer Prellung oft drei bis fünf Wochen, bei einem Bruch meist sechs bis acht Wochen. Nach etwa zwei Wochen wird es meist spürbar besser.',
    ],
    ursachen: [
      'Meist steckt ein Sturz, ein Stoß oder ein Unfall dahinter. Bei brüchigen Knochen kann schon ein leichter Sturz oder ein heftiger Hustenanfall eine Rippe brechen.',
      'Wer vor Schmerz nur flach atmet und das Husten unterdrückt, belüftet die Lunge schlecht. Dann droht eine Lungenentzündung, vor allem bei älteren Menschen und wenn mehrere Rippen gebrochen sind.',
      'Selten verletzt ein Bruchende die Lunge, sodass sie zusammenfällt. Das zeigt sich durch Luftnot.',
      'Unter den unteren Rippen liegen links die Milz und rechts die Leber. Nach einem kräftigen Stoß dorthin achten wir deshalb auch auf den Bauch.',
    ],
    behandlung: [
      'Rippen heilen von selbst. Einen Gips gibt es nicht, und operiert wird nur selten, etwa wenn viele Rippen gebrochen sind.',
      'Am wichtigsten sind ausreichend Schmerzmittel, in den ersten Tagen regelmäßig und nicht erst, wenn es unerträglich ist. Sie sollen so gut wirken, dass Sie tief atmen und abhusten können.',
      'Feste Verbände oder enge Gurte um den Brustkorb sind nicht sinnvoll: Sie behindern das Atmen.',
      'Bei mehreren gebrochenen Rippen, starker Luftnot oder schweren Vorerkrankungen ist eine Behandlung im Krankenhaus nötig.',
    ],
    selbst: [
      'Atmen Sie tagsüber etwa einmal pro Stunde mehrmals bewusst tief ein und husten Sie ab. Drücken Sie dabei ein Kissen oder die flache Hand gegen die schmerzende Stelle.',
      'Bleiben Sie in Bewegung: Gehen und leichte Tätigkeiten sind gut, Bettruhe nicht. Schweres Heben und Sport mit Stoßgefahr lassen Sie, bis es nicht mehr wehtut.',
      'In den ersten Tagen kann Kühlen lindern. Viele schlafen mit erhöhtem Oberkörper besser.',
      'Rauchen Sie möglichst nicht, solange die Rippe heilt. Es reizt die Bronchien und erhöht das Risiko für eine Lungenentzündung.',
    ],
    bilder: { ursachen: 'rippenprellung-atmen', behandlung: 'rippenprellung-verlauf', selbst: 'rippenprellung-atmen' },
    warnung:
      'Rufen Sie den Notruf 112 bei Luftnot, bei Bluthusten oder bei Schwindel, Kreislaufschwäche und Bauchschmerzen nach dem Unfall. Kommen Sie am selben Tag bei Fieber, Husten mit Auswurf oder wenn die Schmerzen trotz der Mittel zunehmen.',
  },
  {
    id: 'muskelfaserriss',
    name: 'Zerrung und Muskelfaserriss',
    zusatz: 'Muskelverletzung',
    gebiet: 'bewegung',
    suche:
      'zerrung muskelzerrung muskelfaserriss faserriss muskelbündelriss muskelbuendelriss muskelriss muskelverletzung sportverletzung gezerrt wade wadenzerrung oberschenkel oberschenkelzerrung hamstrings adduktoren leiste leistenzerrung stechender schmerz messerstich peitschenhieb delle bluterguss hämatom haematom blauer fleck verhärtung verhaertung muskelkater muskelkrampf pech-regel pech regel pause eis kompression hochlagern kühlen kuehlen druckverband bandage sportpause aufwärmen aufwaermen sprint fußball fussball tennis ibuprofen paracetamol physiotherapie ultraschall kompartmentsyndrom thrombose',
    was: [
      'Bei einer Zerrung ist der Muskel überdehnt: Er zieht, wird hart und krampft, aber die Fasern sind nicht gerissen.',
      'Beim Muskelfaserriss reißen Muskelfasern oder ganze Faserbündel. Das spüren Sie als plötzlichen Stich wie einen Messerstich; Weitermachen geht nicht. Oft folgen Schwellung und ein Bluterguss.',
      'Am häufigsten trifft es den Oberschenkel und die Wade. Ein Muskelkater ist etwas anderes: Er kommt erst ein bis zwei Tage nach der Belastung.',
      'Meist genügen das Gespräch und die Untersuchung. Ein Ultraschall oder MRT wird nur gemacht, wenn ein größerer Riss vermutet wird.',
    ],
    ursachen: [
      'Der Muskel wird in dem Moment überdehnt, in dem er sich kräftig anspannt, etwa beim Sprint, beim Abbremsen oder bei einem schnellen Richtungswechsel.',
      'Das Risiko steigt ohne Aufwärmen, bei Ermüdung, bei ungewohnten Bewegungen und mit dem Alter.',
      'Wer schon einmal eine Muskelverletzung hatte, verletzt sich an derselben Stelle leichter wieder, vor allem in den ersten Wochen danach.',
      'Fast immer heilt der Muskel ohne Folgen. Wird er zu früh voll belastet, kann er erneut reißen oder mit einer störenden Narbe heilen.',
    ],
    behandlung: [
      'Sofort gilt die PECH-Regel: Pause, Eis, Compression, Hochlagern. Hören Sie mit dem Sport auf, auch wenn es nur zieht.',
      'Kühlen Sie jeweils 10 bis 20 Minuten, mehrmals täglich, immer mit einem Tuch zwischen Eis und Haut. Ein elastischer Verband bremst die Schwellung; er darf nicht einschnüren.',
      'Gegen die Schmerzen können Sie für einige Tage Paracetamol oder Ibuprofen nehmen. Für Salben, Tapes oder Spritzen in den Muskel ist ein Nutzen nicht ausreichend belegt.',
      'Eine Zerrung ist bei guter Pflege meist nach etwa einer Woche überstanden, ein kleiner Faserriss nach etwa zwei Wochen. Größere Risse brauchen vier bis sechs Wochen oder länger. Operiert wird nur selten, etwa bei einem vollständigen Riss.',
    ],
    selbst: [
      'Schonen Sie den Muskel ein bis zwei Tage. Danach bewegen Sie ihn wieder vorsichtig im schmerzfreien Bereich, denn lange Ruhe verzögert die Heilung.',
      'Steigern Sie die Belastung in Stufen: erst Gehen, dann lockeres Laufen oder Radfahren, zuletzt Sprints und Wettkampf. Schmerz ist das Zeichen, einen Schritt zurückzugehen.',
      'Massieren und kräftiges Dehnen der frischen Verletzung lassen Sie in den ersten Tagen besser bleiben.',
      'Vorbeugen können Sie mit gründlichem Aufwärmen, regelmäßigem Kraft- und Ausdauertraining und rechtzeitigen Pausen, wenn Sie müde werden.',
    ],
    bilder: { behandlung: 'muskelfaserriss-pech', selbst: 'muskelfaserriss-aufbau' },
    warnung:
      'Kommen Sie am selben Tag, wenn Sie nicht mehr auftreten können, eine Delle im Muskel tasten oder ein großer Bluterguss entsteht, vor allem wenn Sie Blutverdünner nehmen. Wird der Muskel prall und hart, nehmen die Schmerzen stark zu oder wird der Fuß taub oder kalt, ist das ein Notfall: Notruf 112. Eine geschwollene, schmerzende Wade ohne Verletzung kann eine Thrombose sein.',
  },
];
