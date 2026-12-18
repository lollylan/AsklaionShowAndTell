import type { Krankheit } from './typen';

// Pfeiffersches Drüsenfieber, Scheidenpilz mit bakterieller Vaginose und Ohrenschmalzpfropf.
//
// Pfeiffersches Drüsenfieber (EBV): vier feste Seiten. Schwerpunkt auf dem, was hilft (Schonung,
// Schmerzmittel, kein Antibiotikum – Amoxicillin macht oft Ausschlag) und der Sportpause wegen
// der vergrößerten Milz (Milzriss). Orientiert am RKI-Ratgeber Ebstein-Barr-Virus-Infektionen
// und der S2k-Leitlinie Halsschmerzen bzw. DEGAM-Leitlinie Halsschmerzen.
//
// Scheidenpilz und bakterielle Vaginose: fünf frei benannte Seiten, weil sich die beiden oft
// verwechseln lassen (Vergleich zuerst, dann je eine Seite, Behandlung, Selbst tun). Orientiert an
// der S2k-Leitlinie Vulvovaginalkandidose (AWMF 015-072) und der AWMF-Leitlinie Bakterielle
// Vaginose in Gynäkologie und Geburtshilfe (015-028). Bewusst ohne Fotos (Intimbereich).
//
// Ohrenschmalzpfropf (Cerumen obturans): vier feste Seiten. Das Vorgehen gibt der Arzt der Praxis
// vor: kein Wattestäbchen, gelegentlich Olivenöl zum Aufweichen, spülen mit einem Spray dafür
// (Audispray adult – der Markenname ist hier ausdrücklich gewünscht), sonst zum HNO-Arzt zum
// Absaugen. Ergänzt nach der Leitlinie der amerikanischen HNO-Gesellschaft (AAO-HNS, Cerumen
// Impaction 2017) und den Patienteninfos von gesund.bund.de.

export const INFEKTE_HNO: Krankheit[] = [
  {
    id: 'pfeiffersches-druesenfieber',
    name: 'Pfeiffersches Drüsenfieber',
    zusatz: 'Infektiöse Mononukleose',
    gebiet: 'infekte',
    suche:
      'pfeiffersches drüsenfieber pfeiffersches drusenfieber druesenfieber drüsenfieber pfeiffer mononukleose mononucleose infektiöse mononukleose mono ebv epstein-barr-virus epstein barr ebstein barr herpesvirus kusskrankheit kuss krankheit studentenfieber halsschmerzen mandelentzündung angina beläge lymphknoten geschwollen fieber milz milzschwellung splenomegalie milzriss milzruptur müdigkeit erschöpfung abgeschlagenheit leber leberwerte gelbsucht amoxicillin ampicillin ausschlag exanthem sportverbot sportpause jugendliche',
    was: [
      'Das Pfeiffersche Drüsenfieber ist eine Virusinfektion. Es trifft vor allem Jugendliche und junge Erwachsene.',
      'Typisch sind starke Halsschmerzen mit dicken, weißen Belägen auf den Mandeln, Fieber und geschwollene Lymphknoten am Hals.',
      'Oft schwellen auch die Milz und die Leber an. Viele fühlen sich danach noch Wochen müde und schlapp.',
      'Bei kleinen Kindern verläuft es meist so leicht, dass es niemand bemerkt. Die Krankheit heilt fast immer folgenlos aus.',
    ],
    ursachen: [
      'Auslöser ist das Epstein-Barr-Virus aus der Familie der Herpesviren. Fast alle Erwachsenen hatten es schon einmal, oft unbemerkt.',
      'Es steckt im Speichel und wird beim Küssen, über gemeinsame Gläser oder Besteck weitergegeben. Daher der Name „Kusskrankheit“.',
      'Bis die Krankheit ausbricht, vergehen etwa vier bis sechs Wochen. Noch Wochen danach kann der Speichel ansteckend sein.',
      'Das Virus bleibt lebenslang im Körper, schläft aber meist. Ein zweites Mal krank wird man in der Regel nicht.',
    ],
    behandlung: [
      'Gegen das Virus selbst gibt es kein Medikament. Der Körper wird von allein damit fertig.',
      'Antibiotika helfen nicht. Amoxicillin führt bei Pfeifferschem Drüsenfieber sogar oft zu einem kräftigen Hautausschlag.',
      'Gegen Schmerzen und Fieber helfen Ibuprofen oder Paracetamol. Gurgeln und Lutschtabletten lindern die Halsschmerzen.',
      'Die Diagnose sichert ein Bluttest, dabei schauen wir auch auf Leber und Blutbild. Schwellen die Mandeln so stark, dass das Atmen schwerfällt, hilft kurz Kortison.',
    ],
    selbst: [
      'Schonen Sie sich, bis Fieber und Müdigkeit vorbei sind. Trinken Sie viel, essen Sie weich und lassen Sie Alkohol weg.',
      'Wegen der Milz: mindestens drei, besser vier Wochen kein Kontaktsport, kein Kraftsport und nichts Schweres heben.',
      'Danach langsam wieder anfangen. Die Müdigkeit kann Wochen dauern.',
      'Teilen Sie keine Gläser und küssen Sie in dieser Zeit niemanden.',
    ],
    bilder: {
      ursachen: 'pfeiffersches-druesenfieber-ursachen',
      behandlung: 'pfeiffersches-druesenfieber-behandlung',
      selbst: 'pfeiffersches-druesenfieber-sport',
    },
    warnung:
      'Sofort 112 bei plötzlichen starken Bauchschmerzen links oben, oft mit Schmerz in der linken Schulter, Schwindel oder Schwäche – die Milz kann reißen. Sofort kommen bei Atemnot, wenn Sie kaum noch schlucken können, und bei gelber Haut oder gelben Augen.',
  },
  {
    id: 'scheidenpilz',
    name: 'Scheidenpilz und bakterielle Vaginose',
    zusatz: 'Vulvovaginalkandidose und Aminkolpitis',
    gebiet: 'infekte',
    suche:
      'scheidenpilz scheidenpilzinfektion vaginalpilz vaginalmykose pilz scheide vagina vulva intimbereich candida hefepilz soor vulvovaginalkandidose vaginalkandidose kolpitis scheidenentzündung bakterielle vaginose vaginose aminkolpitis gardnerella fischgeruch fischiger geruch ausfluss fluor jucken juckreiz brennen scheidenflora milchsäurebakterien laktobazillen ph-wert clotrimazol vaginaltablette vaginalzäpfchen creme metronidazol clindamycin fluconazol milchsäure schwangerschaft antibiotika diabetes intimpflege intimwaschlotion scheidenspülung frauenärztin frauenarzt gynäkologe gynaekologe',
    seiten: [
      {
        id: 'was',
        titel: 'Scheidenpilz oder Vaginose?',
        kurz: 'Was ist was?',
        bild: 'scheidenpilz',
        saetze: [
          'Juckreiz, Brennen oder veränderter Ausfluss haben meist eine von zwei harmlosen Ursachen: einen Scheidenpilz oder eine bakterielle Vaginose.',
          'Beim Scheidenpilz juckt und brennt es stark. Der Ausfluss ist weißlich und krümelig und riecht nicht.',
          'Bei der bakteriellen Vaginose ist der Ausfluss dünnflüssig und grau-weiß und riecht fischig, oft stärker nach dem Sex. Jucken ist eher selten.',
          'Beide sind keine Frage mangelnder Hygiene. Sie werden unterschiedlich behandelt, deshalb lohnt der genaue Blick.',
        ],
      },
      {
        id: 'pilz',
        titel: 'Scheidenpilz',
        kurz: 'Scheidenpilz',
        bild: 'scheidenpilz-ursachen',
        saetze: [
          'Hefepilze, meist Candida, leben bei vielen Frauen unbemerkt in der Scheide. Erst wenn sie sich stark vermehren, machen sie Beschwerden.',
          'Drei von vier Frauen haben mindestens einmal im Leben einen Scheidenpilz.',
          'Das Gleichgewicht kippt leichter nach Antibiotika, bei Diabetes, in der Schwangerschaft und durch Hormone, zum Beispiel die Pille.',
          'Die Scheide und die Schamlippen sind oft gerötet und geschwollen. Auch Wasserlassen und Sex können brennen.',
        ],
      },
      {
        id: 'vaginose',
        titel: 'Bakterielle Vaginose',
        kurz: 'Vaginose',
        bild: 'scheidenpilz-flora',
        saetze: [
          'In einer gesunden Scheide halten Milchsäurebakterien das Milieu sauer. So haben andere Keime keine Chance.',
          'Bei der bakteriellen Vaginose gehen die Milchsäurebakterien zurück, und andere Bakterien wie Gardnerella wuchern. Sie machen den fischigen Geruch.',
          'Das Gleichgewicht stören Scheidenspülungen, Intimwaschlotionen, Rauchen und häufig wechselnde Partner. Es ist aber keine Geschlechtskrankheit.',
          'In der Schwangerschaft kann eine Vaginose das Risiko einer Frühgeburt erhöhen. Dann immer zur Frauenärztin.',
        ],
      },
      {
        id: 'behandlung',
        titel: 'So wird behandelt',
        kurz: 'Behandlung',
        bild: 'scheidenpilz-behandlung',
        saetze: [
          'Gegen den Scheidenpilz helfen Vaginaltabletten mit Clotrimazol für die Scheide und eine Creme für außen. Beides gibt es rezeptfrei in der Apotheke.',
          'Den Partner nur mitbehandeln, wenn er selbst Beschwerden hat, etwa Rötung oder Jucken an der Eichel.',
          'Die bakterielle Vaginose wird mit Metronidazol behandelt, als Tabletten oder in der Scheide. Dafür braucht es ein Rezept.',
          'Bitte zur Frauenärztin, wenn Sie schwanger sind, die Beschwerden zum ersten Mal haben oder sie immer wiederkommen.',
        ],
      },
      {
        id: 'selbst',
        titel: 'Das können Sie selbst tun',
        kurz: 'Selbst tun',
        bild: 'scheidenpilz-selbst',
        saetze: [
          'Waschen Sie den Intimbereich nur mit klarem Wasser. Keine Intimwaschlotionen, Sprays oder Scheidenspülungen.',
          'Tragen Sie locker sitzende Unterwäsche aus Baumwolle.',
          'Nach der Toilette von vorn nach hinten abwischen.',
          'Bei häufigen Rückfällen können Milchsäure-Zäpfchen helfen. Fragen Sie uns.',
        ],
      },
    ],
    warnung:
      'Bitte zu uns oder zur Frauenärztin bei Fieber, Schmerzen im Unterbauch, Blutungen außerhalb der Regel, Bläschen oder Wunden, gelb-grünem oder schaumigem Ausfluss und wenn es nach einer Woche Behandlung nicht besser ist.',
  },
  {
    id: 'ohrenschmalz',
    name: 'Ohrenschmalzpfropf',
    zusatz: 'Cerumen obturans',
    gebiet: 'kopf',
    suche:
      'ohrenschmalz ohrenschmalzpfropf ohrschmalz ohrenschmalzpfropfen pfropf pfropfen cerumen zerumen cerumen obturans zeruminalpfropf ohr verstopft zugeschwollen dumpf hören hörminderung schwerhörig schwerhoerig druckgefühl ohrgeräusch pfeifen tinnitus wattestäbchen wattestaebchen q-tip qtip ohrenstäbchen olivenöl olivenoel ohrentropfen ohrspülung ohrspray spülspray audispray audispray adult meerwasser absaugen hno hno-arzt ohrenarzt hörgerät hoergeraet in-ear kopfhörer ohrstöpsel gehörgang gehoergang trommelfell',
    was: [
      'Ohrenschmalz ist normal und wichtig. Es fettet die Haut im Gehörgang und hält Staub und Keime fern.',
      'Das Ohr reinigt sich selbst: Beim Kauen und Sprechen wandert das Ohrenschmalz langsam nach außen.',
      'Manchmal staut es sich und verschließt den Gehörgang wie ein Stöpsel. Das nennt man Ohrenschmalzpfropf.',
      'Man hört dann dumpf, das Ohr fühlt sich zu an, manchmal pfeift oder rauscht es. Oft passiert das plötzlich, wenn beim Duschen Wasser hineinläuft.',
    ],
    ursachen: [
      'Der häufigste Grund sind Wattestäbchen. Sie schieben das Ohrenschmalz tiefer hinein, statt es herauszuholen.',
      'Wattestäbchen können außerdem die zarte Haut im Gehörgang verletzen und sogar das Trommelfell.',
      'Öfter betroffen sind Menschen mit Hörgerät, In-Ear-Kopfhörern oder Ohrstöpseln, weil der Gehörgang verschlossen ist.',
      'Auch enge Gehörgänge und das Alter spielen mit: Das Ohrenschmalz wird dann trockener und fester.',
    ],
    behandlung: [
      'Zuerst aufweichen: einige Tage lang abends ein paar Tropfen Olivenöl ins Ohr geben und kurz einwirken lassen.',
      'Dann ausspülen, mit einem Spray, das dafür gemacht ist, zum Beispiel Audispray adult aus der Apotheke.',
      'Hilft das nicht, gehen Sie zur HNO-Ärztin oder zum HNO-Arzt. Dort wird das Ohrenschmalz abgesaugt.',
      'Bei einem Loch im Trommelfell oder nach einer Ohroperation bitte kein Öl und kein Spülen.',
    ],
    selbst: [
      'Keine Wattestäbchen, Haarnadeln oder Finger in den Gehörgang.',
      'Reinigen Sie nur die Ohrmuschel außen, zum Beispiel mit einem Waschlappen.',
      'Neigt Ihr Ohr zu Pfropfen, geben Sie gelegentlich ein paar Tropfen Olivenöl hinein.',
      'Mit Hörgerät die Ohren regelmäßig kontrollieren lassen.',
    ],
    bilder: {
      ursachen: 'ohrenschmalz-wattestaebchen',
      behandlung: 'ohrenschmalz-behandlung',
      selbst: 'ohrenschmalz-selbst',
    },
    warnung:
      'Nicht selbst behandeln, sondern zu uns oder zum HNO-Arzt bei Ohrenschmerzen, Ausfluss aus dem Ohr, Fieber, Schwindel oder wenn Sie plötzlich auf einem Ohr schlecht hören.',
  },
];
