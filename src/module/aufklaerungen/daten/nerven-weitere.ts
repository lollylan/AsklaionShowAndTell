import type { Krankheit } from './typen';

// Weitere Themen rund um Gehirn und Nerven:
//   - Gehirnerschütterung (leichtes Schädel-Hirn-Trauma): wann ins Krankenhaus, Beobachtung in den
//     ersten zwei Tagen, schrittweise zurück in Alltag, Arbeit und Sport. Grundlage: AWMF-Leitlinie
//     Schädel-Hirn-Trauma im Erwachsenenalter (008-001), gesundheitsinformation.de und
//     gesund.bund.de, Stufenplan nach dem Konsens zur Gehirnerschütterung im Sport (Amsterdam 2022).
//   - Zittern: verstärktes normales Zittern, essenzieller Tremor, Abgrenzung zu Parkinson.
//     Grundlage: S2k-Leitlinie Tremor der DGN (030-011, 2022).
//   - Multiple Sklerose: Zeichen, Schübe und Verlauf, Diagnose, Behandlung. Grundlage: S2k-Leitlinie
//     der DGN (030-050) und gesund.bund.de. Das MRT-Bild steht in ../bildgebung.json.
//   - Trigeminusneuralgie. Grundlage: S1-Leitlinie von DGN und DMKG (030-016, 2023).

export const NERVEN_WEITERE: Krankheit[] = [
  {
    id: 'gehirnerschuetterung',
    name: 'Gehirnerschütterung',
    zusatz: 'Leichtes Schädel-Hirn-Trauma',
    gebiet: 'kopf',
    suche:
      'gehirnerschütterung gehirnerschuetterung commotio cerebri kommotio leichtes schädel-hirn-trauma schaedel-hirn-trauma sht schädelprellung kopfverletzung kopf gestoßen angestoßen sturz auf den kopf schlag unfall fahrradsturz bewusstlos bewusstlosigkeit erinnerungslücke amnesie filmriss kopfschmerzen schwindel übelkeit erbrechen benommen lichtempfindlich beobachtung überwachung wecken ct computertomografie hirnblutung blutverdünner sport fußball kopfball return to sport return to play wiedereinstieg krankschreibung schule helm postkommotionelles syndrom',
    seiten: [
      {
        id: 'was',
        titel: 'Was ist eine Gehirnerschütterung?',
        kurz: 'Gehirnerschütterung',
        saetze: [
          'Bei einem Sturz oder Schlag auf den Kopf wird das Gehirn im Schädel kurz durchgeschüttelt. Danach arbeitet es für einige Zeit nicht wie gewohnt.',
          'Bleibende Schäden sind normalerweise nicht zu erwarten, und auf Bildern vom Kopf sieht man nichts. Die Gehirnerschütterung ist die leichteste und häufigste Kopfverletzung.',
          'Typisch sind Kopfschmerzen, Schwindel, Übelkeit, Benommenheit und eine Erinnerungslücke rund um den Unfall. Manche sind kurz bewusstlos, viele nicht.',
          'Oft stören Licht und Lärm, man ist müde, gereizt und kann sich schlecht konzentrieren. Manche Beschwerden zeigen sich erst nach ein bis zwei Tagen.',
        ],
      },
      {
        id: 'krankenhaus',
        titel: 'Wann ins Krankenhaus?',
        kurz: 'Krankenhaus',
        bild: 'gehirnerschuetterung-krankenhaus',
        saetze: [
          'Nach einer Bewusstlosigkeit, einem Krampfanfall oder bei wiederholtem Erbrechen rufen Sie sofort die 112. Mit einer Erinnerungslücke oder starken Kopfschmerzen gehören Sie noch am selben Tag ins Krankenhaus.',
          'Das gilt auch, wenn Sie Blutverdünner nehmen, schon älter sind oder Alkohol im Spiel war. Dann sind Blutungen im Kopf häufiger und schwerer zu erkennen.',
          'Im Krankenhaus wird entschieden, ob eine Computertomografie nötig ist. Sie zeigt nicht die Gehirnerschütterung, sondern schließt eine Blutung oder einen Bruch aus.',
          'Oft bleiben Sie zur Sicherheit etwa 24 Stunden zur Beobachtung.',
        ],
      },
      {
        id: 'erste-tage',
        titel: 'Die ersten zwei Tage',
        kurz: 'Erste Tage',
        bild: 'gehirnerschuetterung-erste-tage',
        saetze: [
          'Gönnen Sie sich ein bis zwei Tage Ruhe, körperlich und geistig. Strenge Bettruhe ist nicht nötig.',
          'Lassen Sie Handy, Computer und Fernseher möglichst aus. Trinken Sie keinen Alkohol, und fahren Sie nicht selbst Auto.',
          'Bleiben Sie in dieser Zeit nicht allein. Jemand sollte nach Ihnen sehen und die Warnzeichen kennen.',
          'Gegen Kopfschmerzen eignet sich Paracetamol. Andere Schmerzmittel bitte erst nach Rücksprache.',
        ],
      },
      {
        id: 'alltag',
        titel: 'Zurück in Alltag und Arbeit',
        kurz: 'Alltag',
        saetze: [
          'Nach den Ruhetagen steigern Sie sich Schritt für Schritt: erst Alltag und Spaziergänge, dann kurze Zeiten am Bildschirm, dann Arbeit oder Schule.',
          'Werden die Beschwerden dabei stärker, machen Sie eine Pause und gehen einen Schritt zurück. Leichte Bewegung ist erlaubt und hilft bei der Erholung.',
          'Die meisten sind nach einigen Tagen bis wenigen Wochen wieder beschwerdefrei. Wie lange Sie krankgeschrieben werden, richtet sich nach Ihren Beschwerden und Ihrer Arbeit.',
          'Sind Kopfschmerzen, Schwindel oder Konzentrationsprobleme nach drei Wochen noch nicht besser, kommen Sie bitte wieder.',
        ],
      },
      {
        id: 'sport',
        titel: 'Zurück zum Sport',
        kurz: 'Sport',
        bild: 'gehirnerschuetterung-sport',
        saetze: [
          'Am Unfalltag wird nicht weitergespielt. Sport mit Sturz- oder Zusammenprallgefahr gibt es erst wieder, wenn Sie im Alltag ganz beschwerdefrei sind.',
          'Dann geht es in Stufen weiter: lockeres Ausdauertraining, Übungen Ihrer Sportart, Training ohne Körperkontakt, volles Training, Wettkampf. Jede Stufe dauert mindestens einen Tag.',
          'Kommen Beschwerden zurück, gehen Sie eine Stufe zurück. Ein zweiter Stoß, bevor der erste ausgeheilt ist, kann gefährlich sein.',
        ],
      },
    ],
    warnung:
      'Sofort 112 bei Bewusstlosigkeit, zunehmenden Kopfschmerzen, wiederholtem Erbrechen, starker Schläfrigkeit oder wenn die Person schwer zu wecken ist, bei Verwirrtheit, Krampfanfall, ungleich großen Pupillen, Sehstörungen, Lähmungen, Sprachstörungen oder Blut oder klarer Flüssigkeit aus Nase oder Ohr. Bei älteren Menschen und unter Blutverdünnern kann eine Blutung auch erst nach Wochen auffallen.',
  },

  {
    id: 'zittern',
    name: 'Zittern',
    zusatz: 'Essenzieller Tremor',
    gebiet: 'kopf',
    suche:
      'zittern zittrig zitternde hände haende hände zittern tremor essenzieller tremor essentieller tremor familiärer tremor haltetremor aktionstremor intentionstremor ruhetremor kopfzittern kopfwackeln stimmzittern alterszittern verstärkter physiologischer tremor parkinson abgrenzung schilddrüse schilddruese überfunktion tsh medikamente nebenwirkung asthmaspray salbutamol lithium valproat antidepressiva kortison kaffee koffein stress aufregung unterzucker alkohol entzug propranolol betablocker primidon topiramat tiefe hirnstimulation fokussierter ultraschall spirale schrift tasse verschütten',
    seiten: [
      {
        id: 'was',
        titel: 'Wenn die Hände zittern',
        kurz: 'Zittern',
        bild: 'zittern-ursachen',
        saetze: [
          'Ein leichtes Zittern hat jeder Mensch. Aufregung, Kälte, Erschöpfung oder viel Kaffee machen es stärker.',
          'Ist das Zittern erst seit Wochen oder Monaten da, steckt oft eine behandelbare Ursache dahinter. Am häufigsten sind das Medikamente oder eine Überfunktion der Schilddrüse.',
          'Zittern können zum Beispiel Asthmasprays, manche Mittel gegen Depressionen, Lithium oder Valproat auslösen. Auch ein Alkoholentzug gehört dazu.',
          'Wir gehen deshalb Ihre Medikamente durch und bestimmen im Blut den Schilddrüsenwert.',
        ],
      },
      {
        id: 'essenziell',
        titel: 'Essenzieller Tremor',
        kurz: 'Essenziell',
        saetze: [
          'Der essenzielle Tremor ist die häufigste Form von dauerhaftem Zittern. Essenziell heißt: Eine andere Krankheit steckt nicht dahinter.',
          'Beide Hände zittern, wenn Sie etwas halten oder tun: beim Trinken, beim Essen mit dem Löffel, beim Schreiben. In Ruhe ist das Zittern meist weg.',
          'Manchmal zittern auch Kopf oder Stimme. Das Zittern besteht über Jahre, nimmt langsam zu und wird im Alter häufiger.',
          'Oft sind mehrere in der Familie betroffen. Vielen fällt auf, dass etwas Alkohol das Zittern kurz bessert – als Behandlung taugt das nicht.',
        ],
      },
      {
        id: 'parkinson',
        titel: 'Ist das Parkinson?',
        kurz: 'Parkinson?',
        bild: 'zittern-parkinson',
        saetze: [
          'Viele fürchten bei Zittern Parkinson. Beides lässt sich meist gut unterscheiden.',
          'Bei Parkinson zittert die Hand vor allem in Ruhe, etwa im Schoß oder beim Gehen, und meist zuerst nur auf einer Seite. Beim Zugreifen wird es weniger.',
          'Dazu kommen bei Parkinson langsame, kleine Bewegungen und steife Muskeln: Die Schrift wird kleiner, die Schritte kürzer, ein Arm schwingt nicht mehr mit.',
          'Sind wir unsicher oder kommt etwas dazu, etwa ein unsicherer Gang, überweisen wir Sie zur Neurologin oder zum Neurologen.',
        ],
      },
      {
        id: 'behandlung',
        titel: 'So wird behandelt',
        kurz: 'Behandlung',
        saetze: [
          'Stört das Zittern kaum, braucht es keine Medikamente. Der essenzielle Tremor ist lästig, schadet dem Körper aber nicht.',
          'Sonst ist der Betablocker Propranolol am besten untersucht. Er passt nicht für jeden, zum Beispiel nicht bei Asthma oder sehr langsamem Puls.',
          'Alternativen sind Primidon und Topiramat. Sie werden in kleinen Schritten gesteigert und können müde machen.',
          'Die Mittel dämpfen das Zittern, bringen es aber selten ganz weg. Bei schwerem Zittern trotz Tabletten kommen in spezialisierten Zentren eine tiefe Hirnstimulation oder eine Behandlung mit gebündeltem Ultraschall infrage.',
        ],
      },
      {
        id: 'selbst',
        titel: 'Das können Sie selbst tun',
        kurz: 'Selbst tun',
        bild: 'zittern-selbst',
        saetze: [
          'Weniger Kaffee, schwarzer Tee und Energydrinks, genug Schlaf und weniger Zeitdruck nehmen dem Zittern oft die Spitze.',
          'Im Alltag helfen schwere Tassen, die nur halb gefüllt sind, ein Strohhalm und Besteck mit dickem Griff. Stützen Sie beim Trinken und Schreiben die Ellenbogen auf.',
          'Trinken Sie keinen Alkohol gegen das Zittern. Danach wird es stärker, und es droht Gewöhnung.',
        ],
      },
    ],
    warnung:
      'Bitte bald kommen, wenn das Zittern innerhalb weniger Wochen neu auftritt, nur eine Seite betrifft oder in Ruhe da ist, wenn Bewegungen langsamer werden, Gang oder Sprache unsicher werden, Sie abnehmen oder Herzrasen haben oder das Zittern mit einem neuen Medikament begann. Setzen Sie Medikamente nicht auf eigene Faust ab.',
  },

  {
    id: 'multiple-sklerose',
    name: 'Multiple Sklerose',
    zusatz: 'MS',
    gebiet: 'kopf',
    suche:
      'multiple sklerose ms encephalomyelitis disseminata schub schübe schuebe schubförmig progredient entmarkung myelin myelinscheide nervenhülle entzündungsherde herde läsionen sehnerventzündung sehnerv optikusneuritis sehstörung doppelbilder kribbeln taubheit taubheitsgefühl gefühlsstörung lähmung spastik gangstörung blasenstörung fatigue erschöpfung uhthoff wärme kernspintomografie mrt nervenwasser liquor lumbalpunktion oligoklonale banden kortison methylprednisolon stoßtherapie immuntherapie interferon glatirameracetat dimethylfumarat teriflunomid fingolimod natalizumab ocrelizumab neurologe kinderwunsch schwangerschaft impfung rauchen vitamin d',
    seiten: [
      {
        id: 'was',
        titel: 'Was ist Multiple Sklerose?',
        kurz: 'MS',
        saetze: [
          'Multiple Sklerose, kurz MS, ist eine chronische Entzündung in Gehirn und Rückenmark. Das eigene Abwehrsystem greift dabei die Hülle der Nervenfasern an.',
          'Diese Hülle wirkt wie die Isolierung eines Kabels. Ist sie beschädigt, kommen Signale langsamer oder gar nicht mehr an.',
          'Die Entzündungsherde können an vielen Stellen sitzen. Deshalb sieht MS bei jedem Menschen anders aus.',
          'MS beginnt meist zwischen 20 und 40 Jahren, Frauen trifft es etwa dreimal so oft wie Männer. Sie ist nicht ansteckend.',
        ],
      },
      {
        id: 'zeichen',
        titel: 'Woran merkt man MS?',
        kurz: 'Zeichen',
        bild: 'multiple-sklerose-zeichen',
        saetze: [
          'Häufige erste Zeichen sind verschwommenes Sehen auf einem Auge, oft mit Schmerzen beim Bewegen des Auges, oder Kribbeln und Taubheit an Armen, Beinen oder Rumpf.',
          'Auch Schwäche oder Steifigkeit in den Beinen, ein unsicherer Gang, Doppelbilder und Probleme mit der Blase kommen vor.',
          'Sehr viele leiden unter einer bleiernen Erschöpfung, der Fatigue. Sie gehört zur Krankheit und hat nichts mit Faulheit zu tun.',
          'Wärme, Fieber oder Anstrengung können alte Beschwerden für kurze Zeit verstärken. Das ist kein neuer Schub.',
        ],
      },
      {
        id: 'verlauf',
        titel: 'Schübe und Verlauf',
        kurz: 'Verlauf',
        bild: 'multiple-sklerose-verlauf',
        saetze: [
          'Meist beginnt MS in Schüben: Neue Beschwerden entwickeln sich über Stunden bis Tage, halten mindestens einen Tag an und bilden sich über Wochen ganz oder teilweise zurück.',
          'Zwischen zwei Schüben können Monate oder Jahre liegen.',
          'Bei einem Teil der Betroffenen nehmen die Beschwerden später langsam und stetig zu. Seltener, bei etwa 10 bis 15 von 100, verläuft MS von Anfang an schleichend ohne Schübe.',
          'Wie es im Einzelfall weitergeht, lässt sich nicht sicher vorhersagen. Mit den heutigen Behandlungen verläuft MS bei vielen deutlich milder als früher.',
        ],
      },
      {
        id: 'diagnose',
        titel: 'So wird MS festgestellt',
        kurz: 'Diagnose',
        bild: 'multiple-sklerose-diagnose',
        saetze: [
          'Bei Verdacht überweisen wir Sie rasch zur Neurologin oder zum Neurologen.',
          'Die wichtigste Untersuchung ist die Kernspintomografie von Kopf und Rückenmark. Sie zeigt die Entzündungsherde als helle Flecken.',
          'Dazu kommt meist eine Untersuchung des Nervenwassers. Es wird mit einer feinen Nadel am unteren Rücken entnommen.',
          'Außerdem wird gemessen, wie schnell die Sehnerven leiten. Blutuntersuchungen schließen Krankheiten aus, die ähnlich aussehen können.',
        ],
      },
      {
        id: 'behandlung',
        titel: 'So wird behandelt',
        kurz: 'Behandlung',
        bild: 'multiple-sklerose-behandlung',
        saetze: [
          'Im Schub gibt es Kortison in hoher Dosis, meist als Infusion über drei bis fünf Tage. Damit klingt der Schub schneller ab.',
          'Die Dauerbehandlung bremst das Abwehrsystem, damit weniger Schübe und neue Herde entstehen. Es gibt Spritzen, Tabletten und Infusionen; welche passt, entscheiden Sie mit der Neurologie.',
          'Diese Mittel brauchen regelmäßige Kontrollen, etwa von Blutbild und Leberwerten, und können anfälliger für Infekte machen.',
          'Gegen einzelne Beschwerden helfen Physiotherapie, Ergotherapie, Medikamente gegen Muskelsteife oder Blasenprobleme und eine Reha.',
        ],
      },
      {
        id: 'selbst',
        titel: 'Das können Sie selbst tun',
        kurz: 'Selbst tun',
        saetze: [
          'Bewegen Sie sich regelmäßig. Sport schadet bei MS nicht, sondern bessert Kraft, Gleichgewicht und Erschöpfung.',
          'Hören Sie mit dem Rauchen auf, denn Rauchen verschlechtert den Verlauf.',
          'Halten Sie Ihre Impfungen aktuell, und besprechen Sie sie vor Beginn einer Dauerbehandlung. Impfungen lösen keine MS aus.',
          'Kinder bekommen ist mit MS gut möglich. Sprechen Sie den Wunsch früh an, weil manche Medikamente vorher umgestellt werden müssen.',
        ],
      },
    ],
    warnung:
      'Bitte innerhalb weniger Tage melden bei neuen Beschwerden, die länger als einen Tag anhalten: Sehstörung, Taubheit, Schwäche, unsicherer Gang oder Blasenstörung. Unter einer Dauerbehandlung bei Fieber oder Zeichen eines Infekts gleich kommen. Bei plötzlicher Lähmung oder Sprachstörung innerhalb von Minuten sofort 112 – das kann ein Schlaganfall sein.',
  },

  {
    id: 'trigeminusneuralgie',
    name: 'Trigeminusneuralgie',
    zusatz: 'Blitzartiger Gesichtsschmerz',
    gebiet: 'kopf',
    suche:
      'trigeminusneuralgie trigeminus neuralgie gesichtsschmerz gesichtsnerv nervus trigeminus drillingsnerv tic douloureux blitzartig einschießend stromschlag elektrisierend wange oberkiefer unterkiefer zahnschmerz zähne kauen sprechen zähneputzen zaehneputzen rasieren luftzug berührung triggerpunkt gefäß-nerven-kontakt gefäßschlinge carbamazepin oxcarbazepin lamotrigin gabapentin pregabalin baclofen natrium hyponatriämie blutbild leberwerte mikrovaskuläre dekompression jannetta thermokoagulation gamma knife radiochirurgie neurologe neurochirurgie kernspintomografie mrt multiple sklerose',
    was: [
      'Bei der Trigeminusneuralgie schießen blitzartig sehr heftige Schmerzen in eine Gesichtshälfte, wie ein Stromschlag.',
      'Eine Attacke dauert nur Bruchteile einer Sekunde bis höchstens zwei Minuten, kann sich aber viele Male am Tag wiederholen. Dazwischen sind die meisten schmerzfrei.',
      'Betroffen sind meist Wange, Oberkiefer oder Unterkiefer, seltener Stirn und Auge. Auslöser sind oft Kleinigkeiten: Kauen, Sprechen, Zähneputzen, Rasieren oder ein kalter Luftzug.',
      'Die Krankheit ist selten und beginnt meist nach dem 50. Lebensjahr.',
    ],
    ursachen: [
      'Der Trigeminus ist der Gefühlsnerv des Gesichts. Er hat drei Äste: für Stirn und Auge, für Wange und Oberkiefer und für den Unterkiefer.',
      'Meist drückt nahe am Hirnstamm ein Blutgefäß auf den Nerv. An der Druckstelle leidet seine Hülle, und schon harmlose Berührungen lösen Schmerzsignale aus.',
      'Seltener steckt eine andere Krankheit dahinter, etwa Multiple Sklerose oder ein gutartiger Tumor. Deshalb gehört eine Kernspintomografie des Kopfes zur Abklärung.',
      'Anfangs wird der Schmerz oft für Zahnschmerz gehalten. Eine Kontrolle in der Zahnarztpraxis ist sinnvoll – Zähne ziehen hilft gegen die Neuralgie aber nicht.',
    ],
    behandlung: [
      'Übliche Schmerzmittel wie Ibuprofen oder Paracetamol helfen bei diesem Nervenschmerz nicht.',
      'Erste Wahl ist Carbamazepin, ein Mittel, das überreizte Nerven beruhigt. Die Dosis wird langsam gesteigert, bis die Attacken ausbleiben. Eine Alternative ist Oxcarbazepin.',
      'Anfangs sind Schwindel, Müdigkeit und ein unsicherer Gang möglich. Wir kontrollieren Blutbild, Leberwerte und Natrium, in den ersten Wochen häufiger.',
      'Reichen Tabletten nicht aus oder werden sie nicht vertragen, kann eine Operation helfen, bei der das Gefäß vom Nerv gelöst und abgepolstert wird. Daneben gibt es kleinere Eingriffe am Nerv und eine gezielte Bestrahlung.',
    ],
    selbst: [
      'Nehmen Sie die Tabletten regelmäßig und nicht nur bei Schmerzen. Sie wirken vorbeugend.',
      'Carbamazepin verträgt sich mit vielen Medikamenten nicht, auch die Pille kann unsicher werden. Nennen Sie es bei jedem neuen Rezept.',
      'In schlimmen Phasen helfen weiche, lauwarme Speisen, Kauen auf der anderen Seite und ein Schal gegen Wind und Kälte. Essen und trinken Sie trotzdem genug.',
      'Die Krankheit macht oft lange Pausen. Sind Sie länger beschwerdefrei, kann die Dosis in Absprache schrittweise gesenkt werden.',
    ],
    bilder: { ursachen: 'trigeminusneuralgie-ursache', behandlung: 'trigeminusneuralgie-behandlung' },
    warnung:
      'Bitte rasch melden bei Hautausschlag, Fieber, Halsschmerzen oder blauen Flecken unter Carbamazepin, bei starkem Schwindel, Verwirrtheit oder Doppelbildern. Kommen Sie auch, wenn der Schmerz dauerhaft wird, das Gesicht taub wird oder beide Seiten betroffen sind. Können Sie vor Schmerz kaum noch essen und trinken oder sind Sie verzweifelt, melden Sie sich sofort; in der Krise hilft die Telefonseelsorge 0800 111 0 111, im Notfall 112.',
  },
];
