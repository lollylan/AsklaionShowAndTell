import type { Krankheit } from './typen';

// Stoffwechsel, Leber und Blut, alle mit frei benannten Seiten und je eigener Zeichnung:
//   - Diabetes Typ 1: Unterschied zu Typ 2 (das Insulin fehlt, Autoimmunkrankheit, oft jung), immer
//     Insulin (Basis und Mahlzeiten, Pen, Pumpe, Sensor), Unterzucker erkennen und behandeln
//     (Traubenzucker, Glukagon-Nasenspray für Angehörige), Ketoazidose als Notfall, Sport und
//     Krankheitstage. Orientiert an der S3-Leitlinie Therapie des Typ-1-Diabetes (DDG, AWMF 057-013).
//     Abgestimmt mit diabetes-typ-2, insulin-spritzen und blutzucker-messen (gleiche Grenzwerte:
//     Unterzucker unter 70 mg/dl, vier Plättchen Traubenzucker, nach 15 Minuten nachmessen).
//   - Hepatitis B und C (A und E kurz): Übertragung, oft ohne Beschwerden, chronischer Verlauf mit
//     Zirrhose und Leberkrebs, Test im Check-up ab 35 (einmalig auf B und C), Impfung gegen B,
//     Hepatitis C mit Tabletten über 8 bis 12 Wochen meist heilbar, B gut kontrollierbar.
//     Orientiert an den RKI-Ratgebern Hepatitis B/D und Hepatitis C, den S3-Leitlinien Hepatitis B
//     (DGVS, AWMF 021-011) und Hepatitis C (DGVS, AWMF 021-012) sowie gesund.bund.de.
//   - Blutarmut (Anämie) allgemein: Hämoglobin, Beschwerden, häufige Ursachen, Suche nach der
//     Ursache (Blutbild, MCV, Ferritin), Behandlung nach Ursache, Warnzeichen. Vertieft wird in
//     eisenmangel und vitamin-b12-mangel. Orientiert an DGHO Onkopedia (Eisenmangel und
//     Eisenmangelanämie; Vitamin-B12-Mangel) und gesund.bund.de.

export const STOFFWECHSEL_BLUT: Krankheit[] = [
  {
    id: 'diabetes-typ-1',
    name: 'Diabetes Typ 1',
    zusatz: 'Insulinmangel-Diabetes',
    gebiet: 'stoffwechsel',
    suche:
      'diabetes typ 1 typ-1 typ1 typ-1-diabetes zuckerkrankheit jugenddiabetes juveniler diabetes lada autoimmun autoantikörper autoantikoerper insulinmangel bauchspeicheldrüse bauchspeicheldruese pankreas inselzellen betazellen insulin basalinsulin langzeitinsulin bolus mahlzeiteninsulin korrekturinsulin pen insulinpumpe pumpe sensor cgm glukosesensor closed loop aid hybrid broteinheit kohlenhydrate ke be unterzucker hypoglykämie hypoglykaemie traubenzucker glukagon nasenspray ketoazidose ketone azeton aceton übersäuerung uebersaeuerung sport krankheitstage hba1c zeit im zielbereich schulung',
    seiten: [
      {
        id: 'was',
        titel: 'Was ist Diabetes Typ 1?',
        kurz: 'Typ 1',
        bild: 'diabetes-typ-1',
        saetze: [
          'Beim Diabetes Typ 1 bildet der Körper kein eigenes Insulin mehr. Ohne Insulin kommt der Zucker nicht in die Zellen und staut sich im Blut.',
          'Die Ursache ist eine Fehlsteuerung der Abwehr: Sie zerstört die Zellen in der Bauchspeicheldrüse, die Insulin bilden. Mit Ernährung oder Lebensstil hat das nichts zu tun.',
          'Typ 1 beginnt oft bei Kindern und jungen Erwachsenen, kann aber in jedem Alter auftreten. Typisch sind starker Durst, viel Wasserlassen, Gewichtsverlust und Müdigkeit, oft innerhalb weniger Wochen.',
          'Beim häufigeren Typ 2 ist noch Insulin da, es wirkt nur schlechter. Beim Typ 1 fehlt es – darum brauchen Sie es von Anfang an und lebenslang.',
        ],
      },
      {
        id: 'insulin',
        titel: 'Insulin für den Tag',
        kurz: 'Insulin',
        bild: 'diabetes-typ-1-insulin',
        saetze: [
          'Die Behandlung ahmt die gesunde Bauchspeicheldrüse nach. Ein Basisinsulin deckt den Grundbedarf über Tag und Nacht.',
          'Zu jeder Mahlzeit kommt ein schnelles Insulin dazu. Die Menge richtet sich nach den Kohlenhydraten, die Sie essen, und nach dem aktuellen Zucker.',
          'Ist der Zucker zu hoch, gleichen Sie mit etwas Korrekturinsulin aus. Wie viel Sie brauchen, lernen Sie in einer Schulung.',
          'Betreut werden Sie meist zusammen mit einer Diabetes-Schwerpunktpraxis. Alle paar Monate zeigt der Langzeitwert HbA1c, wie gut es läuft.',
        ],
      },
      {
        id: 'technik',
        titel: 'Pen, Pumpe und Sensor',
        kurz: 'Pumpe, Sensor',
        bild: 'diabetes-typ-1-technik',
        saetze: [
          'Insulin spritzen Sie mit dem Pen oder geben es über eine Insulinpumpe. Die Pumpe gibt laufend kleine Mengen Basisinsulin über einen dünnen Schlauch unter die Haut.',
          'Ein Sensor am Arm oder Bauch misst den Zucker rund um die Uhr. Sie lesen ihn am Handy oder Lesegerät ab und sehen, wohin der Wert läuft.',
          'Bei vielen arbeiten Sensor und Pumpe heute zusammen: Die Pumpe passt das Insulin von selbst an. Zu den Mahlzeiten geben Sie trotzdem selbst Insulin ab.',
          'Fällt die Pumpe aus, fehlt schnell jedes Insulin. Haben Sie deshalb immer einen Pen als Ersatz dabei.',
        ],
      },
      {
        id: 'unterzucker',
        titel: 'Unterzucker erkennen und behandeln',
        kurz: 'Unterzucker',
        bild: 'diabetes-typ-1-unterzucker',
        saetze: [
          'Unter 70 mg/dl ist ein Unterzucker. Zeichen sind Zittern, Schwitzen, Herzklopfen, Heißhunger, Unruhe oder Verwirrtheit.',
          'Essen oder trinken Sie sofort schnellen Zucker: vier Plättchen Traubenzucker oder ein Glas Saft. Nach 15 Minuten nachmessen.',
          'Ist jemand nicht mehr ansprechbar, nichts in den Mund geben. Angehörige geben Glukagon als Nasenspray, bringen ihn in die stabile Seitenlage und rufen 112.',
          'Zeigen Sie Ihren Angehörigen, wo das Nasenspray liegt und wie es geht. Tragen Sie immer Traubenzucker bei sich.',
        ],
      },
      {
        id: 'ketoazidose',
        titel: 'Ketoazidose: ein Notfall',
        kurz: 'Ketoazidose',
        bild: 'diabetes-typ-1-ketoazidose',
        saetze: [
          'Fehlt Insulin, holt sich der Körper Energie aus dem Fett. Dabei entstehen Säuren, die Ketone, und das Blut wird sauer. Das heißt Ketoazidose.',
          'Sie entwickelt sich in Stunden bis Tagen: viel Durst, viel Wasserlassen, Übelkeit, Erbrechen, Bauchschmerzen, tiefes schnelles Atmen, Geruch nach Nagellack und große Müdigkeit.',
          'Auslöser sind eine vergessene Spritze, eine verstopfte Pumpe oder ein Infekt. Bei einem Zucker über 250 mg/dl messen Sie deshalb die Ketone im Blut oder Urin.',
          'Lassen Sie das Basisinsulin nie weg, auch wenn Sie nichts essen. Eine Ketoazidose gehört ins Krankenhaus.',
        ],
      },
      {
        id: 'alltag',
        titel: 'Sport, Krankheit und Alltag',
        kurz: 'Alltag',
        bild: 'diabetes-typ-1-alltag',
        saetze: [
          'Sport ist erwünscht. Vorher messen, Insulin verringern oder etwas essen, Traubenzucker dabeihaben. Unterzucker kann noch Stunden später kommen, auch nachts.',
          'Bei Infekten steigt der Zucker oft. Messen Sie alle zwei bis drei Stunden, auch die Ketone, und trinken Sie viel.',
          'Vor dem Autofahren messen. Alkohol nur mit etwas zu essen, er macht Unterzucker.',
          'Kommen Sie zu den Kontrollen von Augen, Nieren, Füßen und Schilddrüse.',
        ],
      },
    ],
    warnung:
      'Sofort 112 bei Bewusstlosigkeit oder Krampfanfall. Ins Krankenhaus bei Erbrechen, wenn Sie nichts bei sich behalten, bei hohen Ketonen, tiefem schnellem Atmen oder starker Schläfrigkeit.',
  },
  {
    id: 'hepatitis',
    name: 'Leberentzündung durch Viren',
    zusatz: 'Hepatitis B und C',
    gebiet: 'infekte',
    suche:
      'hepatitis virushepatitis leberentzündung leberentzuendung gelbsucht ikterus hepatitis a hepatitis b hepatitis c hepatitis e hav hbv hcv hev hbsag anti-hcv hcv-rna hbv-dna viruslast leber leberwerte leberzirrhose zirrhose leberkrebs hcc leberzellkrebs chronisch übertragung uebertragung blut sex geschlechtsverkehr kondom geburt schwangerschaft drogen spritzen nadel tätowieren taetowieren piercing impfung hepatitis-b-impfung check-up 35 gesundheitsuntersuchung screening daa sofosbuvir glecaprevir tenofovir entecavir tabletten heilbar',
    seiten: [
      {
        id: 'was',
        titel: 'Leberentzündung durch Viren',
        kurz: 'Hepatitis',
        bild: 'hepatitis',
        saetze: [
          'Hepatitis heißt Entzündung der Leber. Oft stecken Viren dahinter, vor allem Hepatitis B und C.',
          'Viele merken lange nichts. Manche fühlen sich müde, haben Übelkeit oder Druck im rechten Oberbauch, selten werden Augen und Haut gelb.',
          'Hepatitis A und E kommen über verunreinigtes Essen oder Wasser. Sie heilen fast immer von selbst aus.',
          'Hepatitis B und C dagegen können bleiben und die Leber über Jahre schädigen. Um sie geht es hier.',
        ],
      },
      {
        id: 'uebertragung',
        titel: 'So wird sie übertragen',
        kurz: 'Übertragung',
        bild: 'hepatitis-uebertragung',
        saetze: [
          'Hepatitis B und C werden über Blut übertragen, etwa über gemeinsam benutzte Spritzen, unsauberes Tätowieren oder Piercen, selten über Rasierer oder Zahnbürsten.',
          'Hepatitis B steckt auch beim Sex leicht an. Bei Hepatitis C ist das selten.',
          'Eine Mutter mit Hepatitis B kann ihr Kind bei der Geburt anstecken. Deshalb wird in der Schwangerschaft getestet, und das Neugeborene wird gleich geimpft.',
          'Über Händeschütteln, Umarmen, Husten oder gemeinsames Geschirr steckt man sich nicht an.',
        ],
      },
      {
        id: 'verlauf',
        titel: 'Oft still, aber folgenreich',
        kurz: 'Verlauf',
        bild: 'hepatitis-verlauf',
        saetze: [
          'Bei Erwachsenen heilt Hepatitis B meist von selbst aus. Bei Hepatitis C bleibt das Virus dagegen bei vielen im Körper.',
          'Bleibt die Entzündung länger als ein halbes Jahr, nennt man sie chronisch. Sie tut nicht weh, arbeitet aber still weiter.',
          'Über viele Jahre vernarbt die Leber. Am Ende kann eine Leberzirrhose stehen und daraus Leberkrebs entstehen.',
          'Darum lohnt es sich, eine Hepatitis früh zu finden, auch ohne Beschwerden.',
        ],
      },
      {
        id: 'test',
        titel: 'Test und Impfung',
        kurz: 'Test, Impfung',
        bild: 'hepatitis-test',
        saetze: [
          'Ein Bluttest zeigt, ob Sie Hepatitis B oder C haben oder hatten. Im Check-up ab 35 ist er einmal enthalten.',
          'Testen lassen sollten Sie sich auch bei erhöhten Leberwerten, nach einem Risiko oder wenn jemand in Ihrer Familie Hepatitis B hat.',
          'Gegen Hepatitis B gibt es eine gut verträgliche Impfung. Kinder werden standardmäßig geimpft, Erwachsene mit erhöhtem Risiko ebenfalls; die Kasse zahlt.',
          'Gegen Hepatitis A gibt es eine Reiseimpfung. Gegen Hepatitis C gibt es keine Impfung.',
        ],
      },
      {
        id: 'behandlung',
        titel: 'So wird behandelt',
        kurz: 'Behandlung',
        bild: 'hepatitis-behandlung',
        saetze: [
          'Hepatitis C ist heute fast immer heilbar: mit Tabletten über acht bis zwölf Wochen, meist gut verträglich. Danach ist das Virus weg.',
          'Bei chronischer Hepatitis B halten Tabletten das Virus dauerhaft in Schach. Nicht alle brauchen sie; das entscheidet die Fachärztin nach Blutwerten und Ultraschall.',
          'Wichtig sind regelmäßige Kontrollen von Blut und Leber, bei Vernarbung alle sechs Monate ein Ultraschall.',
          'Die Behandlung macht ein Leberzentrum oder eine Schwerpunktpraxis. Wir überweisen Sie dorthin.',
        ],
      },
      {
        id: 'selbst',
        titel: 'Das können Sie selbst tun',
        kurz: 'Selbst tun',
        bild: 'hepatitis-selbst',
        saetze: [
          'Lassen Sie sich gegen Hepatitis B impfen, wenn Sie ein Risiko haben.',
          'Kondome schützen beim Sex.',
          'Rasierer, Zahnbürste und Spritzbesteck nie teilen.',
          'Verzichten Sie auf Alkohol, und nehmen Sie Medikamente nur nach Absprache.',
        ],
      },
    ],
    warnung:
      'Bitte bald kommen bei gelben Augen oder gelber Haut, dunklem Urin oder hellem Stuhl. Sofort bei Verwirrtheit, Blut im Erbrochenen, schwarzem Stuhl oder einem schnell dicker werdenden Bauch.',
  },
  {
    id: 'blutarmut',
    name: 'Blutarmut',
    zusatz: 'Anämie',
    gebiet: 'stoffwechsel',
    suche:
      'blutarmut anämie anaemie anemie hämoglobin haemoglobin hb roter blutfarbstoff rote blutkörperchen rote blutkoerperchen erythrozyten blutbild mcv ferritin eisen eisenmangel vitamin b12 folsäure folsaeure retikulozyten blässe blaesse müdigkeit muedigkeit luftnot herzklopfen schwindel blutverlust blutung niere nierenschwäche nierenschwaeche epo erythropoetin chronische entzündung entzuendungsanämie thalassämie thalassaemie hämolyse haemolyse bluttransfusion transfusion',
    seiten: [
      {
        id: 'was',
        titel: 'Was ist Blutarmut?',
        kurz: 'Blutarmut',
        bild: 'blutarmut',
        saetze: [
          'Rote Blutkörperchen bringen Sauerstoff von der Lunge zu allen Organen. Dafür tragen sie den roten Blutfarbstoff, das Hämoglobin.',
          'Bei einer Blutarmut, auch Anämie, ist zu wenig Hämoglobin im Blut. Die Organe bekommen weniger Sauerstoff.',
          'Gemessen wird das im Blutbild. Von Blutarmut spricht man bei Frauen unter 12 und bei Männern unter 13 Gramm pro Deziliter.',
          'Blutarmut ist keine eigene Krankheit, sondern ein Zeichen. Wichtig ist immer: Woher kommt sie?',
        ],
      },
      {
        id: 'beschwerden',
        titel: 'Woran man sie merkt',
        kurz: 'Beschwerden',
        bild: 'blutarmut-beschwerden',
        saetze: [
          'Typisch sind Müdigkeit, Schwäche und Blässe, auch an den Lippen und unter den Fingernägeln.',
          'Bei Belastung kommt man schneller außer Atem, das Herz schlägt schnell. Manchen ist schwindlig, oder sie haben Kopfschmerzen.',
          'Entsteht die Blutarmut langsam, gewöhnt sich der Körper daran. Dann fällt sie oft nur zufällig im Blutbild auf.',
          'Bei Herzkranken kann sie Brustenge oder Luftnot verstärken.',
        ],
      },
      {
        id: 'ursachen',
        titel: 'Häufige Ursachen',
        kurz: 'Ursachen',
        bild: 'blutarmut-ursachen',
        saetze: [
          'Am häufigsten fehlt Eisen, oft durch Blutverlust: eine starke Regelblutung oder unbemerkte Blutungen in Magen oder Darm.',
          'Fehlt Vitamin B12 oder Folsäure, bildet das Knochenmark zu wenige und zu große Blutkörperchen.',
          'Schwache Nieren bilden zu wenig Erythropoetin, das Hormon, das die Blutbildung anregt.',
          'Lang dauernde Entzündungen wie Rheuma oder Krebs bremsen die Blutbildung. Seltener sind Erbanlagen, Krankheiten des Knochenmarks oder ein vorzeitiger Abbau der Blutkörperchen.',
        ],
      },
      {
        id: 'suche',
        titel: 'So finden wir die Ursache',
        kurz: 'Ursache suchen',
        bild: 'blutarmut-suche',
        saetze: [
          'Das Blutbild zeigt auch, wie groß die roten Blutkörperchen sind. Dieser Wert heißt MCV und weist uns die Richtung.',
          'Sind sie klein, fehlt meist Eisen. Das prüfen wir am Ferritin, dem Eisenspeicher.',
          'Sind sie groß, denken wir an Vitamin B12, Folsäure, Alkohol oder Medikamente. Sind sie normal groß, an Nieren, Entzündung oder eine frische Blutung.',
          'Dazu fragen wir nach Blutungen, Ernährung und Medikamenten. Je nach Befund folgen eine Magen- und Darmspiegelung oder ein Facharzt für Blutkrankheiten.',
        ],
      },
      {
        id: 'behandlung',
        titel: 'Behandelt wird die Ursache',
        kurz: 'Behandlung',
        bild: 'blutarmut-behandlung',
        saetze: [
          'Fehlt Eisen, füllen wir es mit Tabletten oder als Infusion auf. Genauso wichtig ist, eine Blutung zu finden und zu stoppen.',
          'Fehlt Vitamin B12 oder Folsäure, ersetzen wir es als Tablette oder Spritze.',
          'Bei schwachen Nieren kann die Nierenpraxis das fehlende Hormon als Spritze geben. Bei Entzündungen hilft es, die Grundkrankheit zu behandeln.',
          'Nur bei schwerer Blutarmut oder starker Blutung braucht es eine Bluttransfusion.',
        ],
      },
      {
        id: 'selbst',
        titel: 'Das können Sie selbst tun',
        kurz: 'Selbst tun',
        saetze: [
          'Nehmen Sie Eisen oder Vitamine so lange wie besprochen.',
          'Kommen Sie zur Kontrolle des Blutbildes.',
          'Sagen Sie uns, welche Medikamente Sie nehmen.',
          'Achten Sie auf Blut im Stuhl und auf eine sehr starke Regelblutung.',
        ],
      },
    ],
    warnung:
      'Sofort 112 bei Brustschmerz, Luftnot in Ruhe oder Ohnmacht. Bitte am selben Tag melden bei schwarzem Stuhl, Blut im Stuhl oder Erbrochenen, gelber Haut, Fieber mit vielen blauen Flecken oder wenn Sie rasch schwächer werden.',
  },
];
