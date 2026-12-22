import type { Krankheit } from './typen';

// Weitere Beschwerden an Gelenken, Sehnen und Nerven von Knie, Hand, Ellenbogen und Fuß:
// Meniskusschaden (Riss durch Unfall oder Verschleiß; frei benannte Seiten, weil die Frage
// „erst Übungen oder gleich operieren?“ eine eigene Seite braucht), Sehnenscheidenentzündung
// am Handgelenk (Tendovaginitis de Quervain), Golferellenbogen (mediale Epicondylopathie, das
// Gegenstück zum Tennisellenbogen) und Morton-Neurom (gedrückter Nerv am Vorfuß).
// Bewusst ohne Fotos: Von außen sieht man bei allen vier Beschwerden kaum etwas, und ein MRT
// hilft Laien hier nicht weiter. Die Zeichnungen zeigen, wo es sitzt.
// Orientiert an der S2k-Leitlinie Meniskuserkrankungen (DGOU/AWMF), dem Konsens der
// europäischen Kniegesellschaft ESSKA zu verschleißbedingten Meniskusschäden, den
// Gesundheitsinformationen des IQWiG zu Meniskusriss sowie Tennis- und Golferarm und der
// Cochrane-Übersicht zum Morton-Neurom (2024). Für de Quervain gibt es keine deutsche Leitlinie.

export const GELENKE_WEITERE: Krankheit[] = [
  {
    id: 'meniskusschaden',
    name: 'Meniskusschaden',
    zusatz: 'Meniskusriss',
    gebiet: 'bewegung',
    suche:
      'meniskus meniskusschaden meniskusriss meniskusriß meniskuslaesion meniskusläsion meniskopathie innenmeniskus aussenmeniskus außenmeniskus knie knieschmerz knieschmerzen gelenkspalt korbhenkelriss lappenriss blockade knie blockiert einklemmen verdreht fussball fußball verschleiß verschleiss degenerativ arthroskopie kniespiegelung meniskusnaht teilentfernung meniskusglättung mrt knie physiotherapie krankengymnastik übungen uebungen kniearthrose',
    seiten: [
      {
        id: 'was',
        titel: 'Was ist das?',
        kurz: 'Der Meniskus',
        saetze: [
          'In jedem Knie liegen zwei halbmondförmige Knorpelscheiben: der Innen- und der Außenmeniskus. Sie verteilen den Druck, dämpfen Stöße und halten das Knie stabil.',
          'Ein Meniskus kann einreißen oder mit den Jahren mürbe werden. Dann schmerzt es am Gelenkspalt, innen oder außen, vor allem beim Drehen, Hocken und Treppensteigen.',
          'Manchmal schwillt das Knie an, oder es fühlt sich an, als klemme etwas.',
          'Verschleiß am Meniskus ist ab der Lebensmitte sehr häufig und macht oft gar keine Beschwerden. Ein auffälliges MRT erklärt deshalb nicht automatisch Ihre Schmerzen.',
        ],
      },
      {
        id: 'ursachen',
        titel: 'Unfall oder Verschleiß',
        kurz: 'Ursachen',
        bild: 'meniskusschaden-ursachen',
        saetze: [
          'Beim Unfall wird das gebeugte, belastete Knie verdreht, etwa beim Fußball, Handball oder Skifahren. Oft knackt es, und das Knie schwillt an.',
          'Viel häufiger ist Verschleiß: Das Gewebe wird mit den Jahren spröde. Dann reicht eine kleine Bewegung, zum Beispiel das Aufstehen aus der Hocke.',
          'Das Risiko steigt durch viel Knien und Hocken im Beruf, starkes Übergewicht und ein altes, gerissenes Kreuzband.',
          'Oft besteht gleichzeitig eine Arthrose im Knie. Ein Meniskusschaden erhöht auf Dauer auch selbst das Risiko dafür.',
        ],
      },
      {
        id: 'uebungen',
        titel: 'Zuerst Übungen',
        kurz: 'Übungen',
        bild: 'meniskusschaden-uebungen',
        saetze: [
          'Bei einem Riss durch Verschleiß sind gezielte Übungen die wichtigste Behandlung. Sie kräftigen die Muskeln an Oberschenkel und Hüfte und machen das Knie stabiler.',
          'Die Übungen wirken nur, wenn Sie sie regelmäßig machen, über mehrere Wochen bis Monate. Am Anfang zeigt Ihnen die Physiotherapie, wie es richtig geht.',
          'Schmerzmittel wie Ibuprofen oder Diclofenac helfen für kurze Zeit. Eine Bandage und bei Übergewicht das Abnehmen können zusätzlich entlasten.',
          'Eine Kniespiegelung bringt bei Verschleißrissen in Studien keinen Vorteil gegenüber Übungen. Deshalb raten wir davon meist ab, erst recht bei Arthrose.',
        ],
      },
      {
        id: 'operation',
        titel: 'Wann wird operiert?',
        kurz: 'Operation',
        bild: 'meniskusschaden-operation',
        saetze: [
          'Eine Operation ist sinnvoll, wenn ein abgerissenes Stück das Knie blockiert und es sich nicht mehr ganz strecken oder beugen lässt.',
          'Auch nach einem frischen Unfall, vor allem bei jüngeren Menschen oder wenn zugleich ein Kreuzband gerissen ist, wird meist operiert.',
          'Bleiben die Beschwerden trotz konsequenter Übungen über mehrere Wochen bis Monate stark, überweisen wir Sie ebenfalls. Vor der Operation wird ein MRT gemacht.',
          'Operiert wird durch kleine Schnitte per Kniespiegelung. Wenn möglich wird der Riss genäht, sonst nur das kaputte Stück entfernt. Nach einer Naht dauert die Erholung deutlich länger.',
        ],
      },
      {
        id: 'selbst',
        titel: 'Das können Sie selbst tun',
        kurz: 'Selbst tun',
        bild: 'meniskusschaden-selbst',
        saetze: [
          'Nach einer frischen Verletzung: Knie schonen, hochlegen und mehrmals am Tag etwa eine Viertelstunde kühlen, mit einem Tuch zwischen Eis und Haut.',
          'Bleiben Sie danach in Bewegung. Radfahren, Schwimmen und Gehen auf ebenem Boden tun dem Knie gut.',
          'Meiden Sie tiefes Hocken, Knien und Drehen unter Last, solange es schmerzt.',
          'Machen Sie Ihre Übungen jeden Tag. Sie dürfen anstrengen, sollen aber nicht stark schmerzen.',
        ],
      },
    ],
    warnung:
      'Bitte gleich kommen, wenn sich das Knie nicht mehr strecken lässt, nach einem Unfall stark anschwillt, wegknickt oder Sie nicht mehr auftreten können. Sofort auch bei einem heißen, roten Knie mit Fieber oder einer geschwollenen, schmerzhaften Wade.',
  },
  {
    id: 'sehnenscheidenentzuendung',
    name: 'Sehnenscheidenentzündung am Handgelenk',
    zusatz: 'Tendovaginitis de Quervain',
    gebiet: 'bewegung',
    suche:
      'sehnenscheidenentzündung sehnenscheidenentzuendung sehnenscheide tendovaginitis de quervain quervain morbus de quervain tendovaginitis stenosans tenosynovitis erstes strecksehnenfach sehnenfach daumen daumenschmerz daumenseite handgelenk handgelenkschmerz finkelstein test eichhoff mama daumen mütterdaumen muetterdaumen babydaumen stillzeit baby heben hausfrauendaumen handydaumen überlastung ueberlastung daumenschiene schiene orthese kortisonspritze kortison spaltung sehnenfach',
    was: [
      'An der Daumenseite des Handgelenks laufen zwei Daumensehnen durch einen engen Kanal, das Sehnenfach. Ist das Gleitgewebe dort verdickt, reiben die Sehnen, und das schmerzt.',
      'Typisch ist ein Schmerz an der Daumenseite des Handgelenks beim Greifen, Heben und Auswringen. Er kann in den Daumen und den Unterarm ziehen.',
      'Oft ist die Stelle etwas geschwollen und tut auf Druck weh. Legen Sie den Daumen in die Faust und knicken die Hand zur Kleinfingerseite, sticht es genau dort.',
      'Die Beschwerden sind lästig, aber gutartig. Meist heilen sie ohne Operation aus.',
    ],
    ursachen: [
      'Meist ist es eine Überlastung durch immer gleiche Bewegungen von Daumen und Handgelenk: Heben mit abgespreiztem Daumen, Wringen, kräftiges Zugreifen.',
      'Frauen sind deutlich häufiger betroffen als Männer.',
      'Sehr typisch ist es bei Eltern in den Monaten nach der Geburt. Das Baby wird viele Male am Tag mit abgespreizten Daumen hochgehoben. Vermutlich spielen auch die Hormone in Schwangerschaft und Stillzeit mit.',
      'Schmerzen etwas weiter vorn am Daumenballen kommen eher von einer Arthrose im Daumensattelgelenk. Das unterscheiden wir bei der Untersuchung.',
    ],
    behandlung: [
      'Zuerst wird entlastet: Die auslösenden Bewegungen meiden Sie für einige Wochen. Dabei hilft eine Schiene, die Handgelenk und Daumen ruhig hält.',
      'Gegen die Schmerzen helfen ein Schmerzgel oder für kurze Zeit Tabletten wie Ibuprofen.',
      'Reicht das nicht, hilft den meisten eine Kortisonspritze an das Sehnenfach. Manchmal ist nach einigen Wochen eine zweite nötig. Selten bleibt an der Stelle ein heller Fleck oder eine kleine Delle in der Haut.',
      'Nur wenn nach Monaten nichts hilft, wird das Sehnenfach in einem kurzen ambulanten Eingriff geöffnet. In der Stillzeit lohnt es sich oft abzuwarten: Danach klingt es häufig von selbst ab.',
    ],
    selbst: [
      'Heben Sie Ihr Kind mit flachen Händen wie mit einer Schaufel, eine Hand unter dem Po, eine unter Rücken und Kopf. Die Daumen liegen an, das Handgelenk bleibt gerade.',
      'Greifen Sie mit der ganzen Hand statt nur mit Daumen und Zeigefinger. Wechseln Sie öfter die Seite und machen Sie Pausen.',
      'Bei frischem Schmerz tut Kühlen gut. Tragen Sie die Schiene so, wie wir es besprochen haben.',
      'Lässt der Schmerz nach, bewegen Sie Daumen und Handgelenk wieder sanft und steigern die Belastung langsam.',
    ],
    bilder: {
      ursachen: 'sehnenscheidenentzuendung-ursachen',
      behandlung: 'sehnenscheidenentzuendung-behandlung',
      selbst: 'sehnenscheidenentzuendung-selbst',
    },
    warnung:
      'Bitte melden, wenn das Handgelenk rot, heiß und stark geschwollen ist oder Fieber dazukommt, wenn Finger taub werden oder die Kraft fehlt, nach einem Sturz auf die Hand oder wenn es nach einigen Wochen Schonung nicht besser wird.',
  },
  {
    id: 'golferellenbogen',
    name: 'Golferellenbogen',
    zusatz: 'Golferarm, mediale Epicondylopathie',
    gebiet: 'bewegung',
    suche:
      'golferellenbogen golferarm golfarm golfer ellenbogen epicondylitis epikondylitis epicondylopathie epikondylopathie medial ulnaris humeri ulnar innen innenseite ellenbogenschmerz ellbogen ellenbogen unterarm beugesehnen beuger sehnenansatz werferellenbogen kletterellenbogen tennisarm tennisellenbogen überlastung ueberlastung dehnen dehnübungen kräftigen exzentrisch hantel spange bandage epicondylitisspange kortisonspritze stoßwelle stosswelle eswt ellennerv musikantenknochen',
    was: [
      'Innen am Ellenbogen, an einem Knochenvorsprung, setzen die Sehnen der Muskeln an, die Handgelenk und Finger beugen. Beim Golferellenbogen ist dieser Sehnenansatz überlastet und gereizt.',
      'Es schmerzt innen am Ellenbogen, oft bis in den Unterarm: beim festen Zugreifen, Tragen, Händedruck oder wenn Sie die Hand gegen Widerstand beugen. Der Knochenvorsprung tut auf Druck weh.',
      'Es ist das Gegenstück zum Tennisellenbogen, der außen sitzt, und kommt seltener vor.',
      'Die Beschwerden sind harmlos, brauchen aber Geduld. Meist verschwinden sie nach einigen Monaten, oft auch ohne große Behandlung.',
    ],
    ursachen: [
      'Dahinter stecken viele kleine Überlastungen: kräftiges Greifen, Schrauben, Hämmern, schweres Tragen oder Werfen. Golf ist nur selten der Grund.',
      'Häufig trifft es Menschen im mittleren Alter, die handwerklich arbeiten, viel im Garten sind, klettern oder Krafttraining machen.',
      'Die Sehne ist dabei weniger entzündet als abgenutzt: Es entstehen feine Schäden, die bei ständiger Belastung nicht ausheilen.',
      'Direkt hinter dem Knochenvorsprung läuft der Ellennerv. Kribbeln oder Taubheit im kleinen Finger und Ringfinger zeigen, dass er mitgereizt ist. Das sehen wir uns genauer an.',
    ],
    behandlung: [
      'Zuerst entlasten: Tätigkeiten, die den Schmerz auslösen, schränken Sie für einige Tage bis Wochen ein. Ganz ruhigstellen müssen Sie den Arm nicht.',
      'Am wichtigsten sind Dehn- und Kräftigungsübungen, am besten etwa dreimal täglich über ein bis drei Monate. Sie beginnen, sobald der Schmerz es zulässt.',
      'Ein Schmerzgel oder für kurze Zeit Tabletten lindern, beschleunigen die Heilung aber nicht. Ob eine Bandage oder Spange hilft, ist unklar. Sie können es ausprobieren.',
      'Mit Kortisonspritzen sind wir zurückhaltend: Sie lindern kurz, nach einigen Monaten sind die Schmerzen aber oft stärker als ohne Spritze. Für Stoßwellen ist der Nutzen nicht belegt. Operiert wird nur selten und erst nach vielen Monaten.',
    ],
    selbst: [
      'Dehnen: Strecken Sie den Arm nach vorn, Handfläche nach oben. Ziehen Sie mit der anderen Hand die Finger sanft nach unten, bis es an der Innenseite des Unterarms zieht. Kurz halten, einige Male wiederholen.',
      'Kräftigen: Legen Sie den Unterarm auf den Tisch, Handfläche nach oben, in der Hand eine kleine Wasserflasche. Heben Sie die Hand mithilfe der anderen an und lassen Sie sie allein ganz langsam sinken.',
      'Im Alltag: Tragen Sie Schweres mit beiden Händen nah am Körper, nutzen Sie dicke Griffe und machen Sie Pausen.',
      'Steigern Sie die Belastung langsam. Ein leichtes Ziehen beim Üben ist in Ordnung, starker Schmerz nicht.',
    ],
    bilder: {
      ursachen: 'golferellenbogen-ursachen',
      behandlung: 'golferellenbogen-behandlung',
      selbst: 'golferellenbogen-uebungen',
    },
    warnung:
      'Bitte melden bei Kribbeln oder Taubheit im kleinen Finger und Ringfinger, wenn die Hand an Kraft verliert, der Ellenbogen geschwollen, rot oder heiß ist, es in Ruhe und nachts stark schmerzt oder nach einem Sturz. Auch wenn es nach einigen Wochen Üben gar nicht besser wird.',
  },
  {
    id: 'morton-neurom',
    name: 'Morton-Neurom',
    zusatz: 'Nervenschmerz am Vorfuß',
    gebiet: 'bewegung',
    suche:
      'morton neurom morton-neurom mortonneurom morton neuralgie mortonsche neuralgie morton metatarsalgie interdigitalneurom interdigitales neurom vorfuß vorfuss vorfußschmerz vorfussschmerz ballenschmerz fußballen fussballen zehen zehenschmerz brennen stechen elektrisieren taubheit kribbeln steinchen im schuh sockenfalte mittelfußköpfchen mittelfussknochen spreizfuß spreizfuss hallux enge schuhe hohe absätze absaetze pumps einlagen pelotte kortisonspritze nerv entfernen neurektomie',
    was: [
      'Zwischen den Mittelfußknochen laufen feine Nerven zu den Zehen. Beim Morton-Neurom ist einer davon verdickt, weil er dauernd gedrückt wird, meist zwischen der dritten und vierten Zehe.',
      'Es ist kein Tumor, sondern eine gutartige Verdickung aus Narbengewebe um den Nerv.',
      'Typisch ist ein brennender oder stechender Schmerz am Fußballen, der in zwei benachbarte Zehen schießt. Die Zehen können kribbeln oder taub sein.',
      'Viele haben das Gefühl, auf einem Steinchen oder einer Sockenfalte zu gehen. In engen Schuhen wird es schlimmer. Schuh ausziehen und den Fuß kneten lindert rasch.',
    ],
    ursachen: [
      'Die wichtigste Ursache ist Druck von außen: Vorn enge Schuhe pressen die Mittelfußknochen zusammen, hohe Absätze verlagern das Gewicht auf den Vorfuß.',
      'Auch ein Spreizfuß oder ein Ballenzeh begünstigen es. Frauen im mittleren Alter sind deutlich häufiger betroffen als Männer.',
      'Viel Belastung auf dem Vorfuß, etwa beim Laufen, und enge Sportschuhe können den Nerv zusätzlich reizen.',
      'Vorfußschmerzen haben auch andere Gründe, zum Beispiel überlastete Gelenke oder einen Ermüdungsbruch. Deshalb tasten wir den Fuß ab und drücken den Vorfuß zusammen. Ultraschall oder MRT braucht es nur im Zweifel.',
    ],
    behandlung: [
      'Am Anfang stehen die Schuhe: vorn weit, flacher Absatz, weiche Sohle. Das allein hilft vielen.',
      'Dazu kommen Einlagen mit einer Pelotte. Das kleine Polster sitzt hinter dem Fußballen, spreizt die Knochen etwas und nimmt Druck vom Nerv.',
      'Reicht das nicht, kann eine Spritze mit einem örtlichen Betäubungsmittel an den Nerv helfen, am besten unter Ultraschall. Kortison dazu bringt in Studien keinen sicheren Zusatznutzen und kann Haut und Fettpolster dünner machen.',
      'Erst wenn über Monate nichts hilft, wird operiert und der verdickte Nerv meist entfernt. Danach bleibt eine taube Stelle zwischen den beiden Zehen. Gelegentlich kommen die Schmerzen wieder.',
    ],
    selbst: [
      'Prüfen Sie Ihre Schuhe: Die Zehen müssen sich darin frei bewegen können. Kaufen Sie Schuhe am Nachmittag, dann sind die Füße am breitesten.',
      'Lassen Sie hohe Absätze und spitze Schuhe möglichst weg.',
      'Bei Schmerzen: Schuh aus, Vorfuß kneten, kurz kühlen. Tragen Sie die Einlagen in allen Schuhen, in denen Sie viel gehen.',
      'Radfahren und Schwimmen belasten den Vorfuß weniger als Laufen und Springen.',
    ],
    bilder: {
      ursachen: 'morton-neurom-ursachen',
      behandlung: 'morton-neurom-behandlung',
      selbst: 'morton-neurom-selbst',
    },
    warnung:
      'Bitte melden, wenn der Fuß geschwollen, rot oder heiß ist, der Schmerz plötzlich nach einem Fehltritt oder nach viel Laufen begann oder beide Füße taub werden. Bei Diabetes jede Wunde am Fuß zeigen. Kommen Sie auch, wenn es trotz weiter Schuhe und Einlagen nach einigen Wochen nicht besser wird.',
  },
];
