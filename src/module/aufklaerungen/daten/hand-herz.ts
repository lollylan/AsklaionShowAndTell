import type { Krankheit } from './typen';

// Hand, Schleimbeutel und Herzstolpern: schnellender Finger, Dupuytren-Krankheit,
// Schleimbeutelentzündung (Ellenbogen, Knie, Hüfte) und Extrasystolen.
// Schnellender Finger und Dupuytren mit vier festen Seiten, Schwerpunkt: was man selbst merkt
// (Schnappen, Tischtest) und wann der Handchirurg dran ist. Die Schleimbeutelentzündung hat sechs
// frei benannte Seiten, eine je typischer Stelle; Warnzeichen ist die eitrige Entzündung.
// Herzstolpern mit vier festen Seiten: meist harmlos, Auslöser, Abklärung, wann es eilt.
// Orientiert an den Empfehlungen der Deutschen Gesellschaft für Handchirurgie, der S2e-Leitlinie
// Strahlentherapie gutartiger Erkrankungen (DEGRO), der ESC-Leitlinie zu ventrikulären
// Arrhythmien (2022, deutsche Pocket-Leitlinie der DGK) und gesund.bund.de.

export const HAND_HERZ: Krankheit[] = [
  {
    id: 'schnellender-finger',
    name: 'Schnellender Finger',
    zusatz: 'Tendovaginitis stenosans',
    gebiet: 'bewegung',
    suche:
      'schnellender finger schnappfinger springfinger triggerfinger trigger finger schnellender daumen schnappender finger tendovaginitis stenosans sehnenscheide sehnenscheidenentzündung sehnenscheidenentzuendung ringband a1-ringband ringbandspaltung knötchen knoetchen hohlhand beugesehne finger schnappt finger hängt finger haengt finger bleibt stecken kortison kortisonspritze triamcinolon schiene nachtschiene diabetes rheuma karpaltunnel handchirurgie operation hand',
    was: [
      'Beim schnellenden Finger bleibt die Beugesehne eines Fingers an einem engen Ringband hängen. Dieses Band hält die Sehne dicht am Knochen, dort, wo der Finger in die Hohlhand übergeht.',
      'Der Finger lässt sich dann nur mit einem Ruck beugen oder strecken – er schnappt. Am häufigsten sind Daumen und Ringfinger betroffen.',
      'Morgens ist es oft am schlimmsten. In der Hohlhand tasten Sie manchmal ein kleines, druckempfindliches Knötchen.',
      'Das ist lästig, aber nicht gefährlich. Manchmal geht es von selbst wieder weg.',
    ],
    ursachen: [
      'Die Sehne und ihre Hülle, die Sehnenscheide, sind verdickt. Dann gleitet die Sehne nicht mehr glatt durch das Ringband und hakt bei jeder Bewegung.',
      'Es trifft vor allem Menschen ab der Lebensmitte, Frauen etwas häufiger als Männer.',
      'Das Risiko steigt bei Diabetes und Rheuma und nach viel kräftigem Greifen, etwa bei Handarbeit oder im Garten.',
      'Oft kommt es zusammen mit einem Karpaltunnelsyndrom vor.',
    ],
    behandlung: [
      'Am Anfang helfen Schonung und eine Schiene, die den Finger nachts gestreckt hält, für einige Wochen.',
      'Reicht das nicht, spritzen wir Kortison in die Sehnenscheide. Das hilft vielen rasch. Bei Diabetes steigt danach für einige Tage der Blutzucker.',
      'Kommt das Schnappen wieder oder bleibt der Finger hängen, ist eine kleine Operation sinnvoll: Das Ringband wird gespalten. Das geht ambulant und in örtlicher Betäubung.',
      'Danach gleitet die Sehne wieder frei, und Sie dürfen die Finger bald wieder bewegen.',
    ],
    selbst: [
      'Bewegen Sie den Finger sanft und ohne Gewalt. Erzwingen Sie das Schnappen nicht.',
      'Wärme tut gut, zum Beispiel ein warmes Handbad am Morgen.',
      'Vermeiden Sie festen Druck auf die Hohlhand; dicke, gepolsterte Griffe an Werkzeug helfen.',
      'Bei Diabetes hilft ein gut eingestellter Blutzucker.',
    ],
    bilder: {
      behandlung: 'schnellender-finger-behandlung',
      selbst: 'schnellender-finger-selbst',
    },
    warnung:
      'Bitte bald kommen, wenn der Finger gebeugt stecken bleibt. Sofort kommen bei Rötung, Schwellung des ganzen Fingers, starken Schmerzen beim Strecken oder Fieber – das kann eine eitrige Sehnenscheidenentzündung sein, ein Notfall.',
  },
  {
    id: 'dupuytren',
    name: 'Dupuytren-Krankheit',
    zusatz: 'Morbus Dupuytren',
    gebiet: 'bewegung',
    suche:
      'dupuytren dupuytrensche kontraktur morbus dupuytren dupuytren-kontraktur dupuytren krankheit krumme finger krummer finger beugekontraktur knoten hohlhand strang stränge straenge palmarfibromatose palmaraponeurose fibromatose ringfinger kleinfinger tischtest hueston nadelfasziotomie nadelaponeurotomie fasziotomie fasziektomie aponeurektomie strahlentherapie bestrahlung röntgenreizbestrahlung handchirurgie handtherapie ergotherapie schiene ledderhose wikingerkrankheit',
    was: [
      'Bei der Dupuytren-Krankheit wächst in der Hohlhand festes Bindegewebe. Zuerst entstehen Knoten, später Stränge, die bis in die Finger ziehen.',
      'Die Stränge verkürzen sich langsam und ziehen die Finger krumm. Meist sind Ring- und Kleinfinger betroffen, oft an beiden Händen.',
      'Es tut meist nicht weh. Mit der Zeit lässt sich der Finger aber nicht mehr ganz strecken und stört, etwa beim Händeschütteln oder beim Griff in die Hosentasche.',
      'Die Krankheit schreitet sehr unterschiedlich schnell fort, oft über Jahre. Manchmal bleibt sie auch stehen.',
    ],
    ursachen: [
      'Die Neigung wird vererbt. Oft hatten schon Eltern oder Großeltern krumme Finger.',
      'Männer sind häufiger betroffen, meist ab der Lebensmitte.',
      'Rauchen, viel Alkohol und Diabetes erhöhen das Risiko.',
      'Die Krankheit ist gutartig. Mit Krebs hat sie nichts zu tun.',
    ],
    behandlung: [
      'Solange die Hand flach aufliegt, braucht es meist keine Behandlung. Im frühen Stadium mit Knoten kann eine Bestrahlung das Fortschreiten bremsen.',
      'Ist ein Finger krumm, kann der Strang mit einer Nadel durchtrennt werden (Nadelfasziotomie). Das geht in örtlicher Betäubung, und die Hand ist schnell wieder einsetzbar.',
      'Bei der Operation (Fasziektomie) wird das kranke Gewebe entfernt. Die Heilung dauert länger, dafür hält das Ergebnis oft länger.',
      'Danach helfen eine Schiene für die Nacht und Handtherapie. Die Krankheit kann wiederkommen, auch an anderer Stelle.',
    ],
    selbst: [
      'Machen Sie regelmäßig den Tischtest: Legen Sie die Hand flach auf den Tisch.',
      'Liegt sie nicht mehr flach auf, ist es Zeit für eine Vorstellung in der Handchirurgie.',
      'Dehnen oder Massieren hält die Krankheit leider nicht auf. Verzichten Sie aufs Rauchen und trinken Sie wenig Alkohol.',
      'Nach einem Eingriff: Üben Sie regelmäßig, was Sie in der Handtherapie gelernt haben.',
    ],
    bilder: {
      behandlung: 'dupuytren-behandlung',
      selbst: 'dupuytren-tischtest',
    },
    warnung:
      'Bitte melden, wenn ein Finger rasch krummer wird. Nach einem Eingriff sofort kommen bei Rötung, Fieber, starken Schmerzen oder einem tauben Finger.',
  },
  {
    id: 'schleimbeutelentzuendung',
    name: 'Schleimbeutelentzündung',
    zusatz: 'Bursitis',
    gebiet: 'bewegung',
    suche:
      'schleimbeutelentzündung schleimbeutelentzuendung schleimbeutel bursitis bursa olecrani bursitis olecrani olekranon olecranon ellenbogen studentenellenbogen bursitis praepatellaris präpatellar praepatellar kniescheibe knie fliesenleger putzfrauenknie hausmädchenknie bursitis trochanterica trochanter rollhügel rollhuegel seitlicher hüftschmerz hueftschmerz greater trochanteric pain syndrome gtps schwellung punktion kortison ibuprofen diclofenac kühlen kuehlen antibiotika eitrig septisch gicht rheuma bursektomie',
    seiten: [
      {
        id: 'was',
        titel: 'Was ist ein Schleimbeutel?',
        kurz: 'Schleimbeutel',
        saetze: [
          'Schleimbeutel sind kleine, flache Polster mit etwas Flüssigkeit. Sie liegen dort, wo Haut, Sehnen und Knochen aneinander reiben, und lassen sie gleiten.',
          'Bei einer Entzündung füllt sich der Beutel mit Flüssigkeit und schwillt an. Er kann schmerzen, drücken und warm sein.',
          'Auslöser sind meist Druck und Überlastung, seltener eine Verletzung, Gicht oder Rheuma.',
          'Gelangen Bakterien hinein, etwa durch eine kleine Wunde, entsteht eine eitrige Entzündung. Sie muss rasch behandelt werden.',
        ],
      },
      {
        id: 'ellenbogen',
        titel: 'Am Ellenbogen',
        kurz: 'Ellenbogen',
        bild: 'schleimbeutelentzuendung-ellenbogen',
        saetze: [
          'An der Spitze des Ellenbogens bildet sich eine weiche Schwellung, oft so groß wie ein Ei.',
          'Häufig kommt sie vom Aufstützen, etwa am Schreibtisch oder im Auto.',
          'Oft tut sie wenig weh, und der Arm lässt sich frei bewegen.',
          'Ist die Haut gerötet und heiß oder liegt eine Wunde darüber, können Bakterien dahinterstecken.',
        ],
      },
      {
        id: 'knie',
        titel: 'Am Knie',
        kurz: 'Knie',
        bild: 'schleimbeutelentzuendung-knie',
        saetze: [
          'Vor der Kniescheibe schwillt ein Schleimbeutel an. Die Stelle ist prall und tut beim Knien weh.',
          'Typisch ist das nach viel Knien, etwa beim Fliesenlegen, Putzen oder im Garten.',
          'Das Knie lässt sich meist gut beugen, denn die Flüssigkeit sitzt vor dem Gelenk, nicht darin.',
          'Kleine Schürfwunden am Knie sind ein Weg für Bakterien.',
        ],
      },
      {
        id: 'huefte',
        titel: 'An der Hüfte',
        kurz: 'Hüfte',
        bild: 'schleimbeutelentzuendung-huefte',
        saetze: [
          'An der Außenseite der Hüfte liegt ein Schleimbeutel über dem großen Rollhügel, einem Knochenvorsprung des Oberschenkels.',
          'Ist er gereizt, schmerzt die Hüfte außen, manchmal bis zum Knie hinunter. Liegen auf dieser Seite und Treppensteigen tun weh.',
          'Meist sind auch die Sehnen dort überlastet. Frauen ab der Lebensmitte sind häufiger betroffen.',
          'Anders als bei der Hüftarthrose schmerzt es außen, nicht in der Leiste.',
        ],
      },
      {
        id: 'behandlung',
        titel: 'So wird behandelt',
        kurz: 'Behandlung',
        bild: 'schleimbeutelentzuendung-behandlung',
        saetze: [
          'Wichtig ist, den Druck wegzunehmen und die Stelle einige Tage zu schonen. Kühlen lindert Schmerz und Schwellung.',
          'Entzündungshemmer wie Ibuprofen oder Diclofenac helfen, als Tablette oder als Gel.',
          'Bei starker Schwellung punktieren wir den Beutel und untersuchen die Flüssigkeit auf Bakterien und Kristalle. An der Hüfte helfen oft eine Kortisonspritze und Krankengymnastik.',
          'Bei Bakterien braucht es Antibiotika. Selten, bei Eiter oder ständigem Wiederkommen, wird der Schleimbeutel operativ entfernt.',
        ],
      },
      {
        id: 'selbst',
        titel: 'Das können Sie selbst tun',
        kurz: 'Selbst tun',
        bild: 'schleimbeutelentzuendung-selbst',
        saetze: [
          'Polstern Sie die Stelle: ein Kniekissen beim Knien, ein weiches Polster unter dem Ellenbogen.',
          'Bei Schmerzen an der Hüfte nicht auf der kranken Seite liegen, nachts ein Kissen zwischen die Knie.',
          'Halten Sie kleine Wunden über dem Gelenk sauber und decken Sie sie ab.',
        ],
      },
    ],
    warnung:
      'Sofort kommen bei Rötung, Überwärmung, Fieber oder einer Wunde über dem geschwollenen Schleimbeutel – das kann eine eitrige Entzündung sein.',
  },
  {
    id: 'extrasystolen',
    name: 'Herzstolpern',
    zusatz: 'Extrasystolen',
    gebiet: 'herz',
    suche:
      'herzstolpern extrasystolen extrasystole extraschlag extraschläge extraschlaege herzrhythmusstörung herzrhythmusstoerung rhythmusstörung aussetzer herzaussetzer stolpern herzklopfen palpitationen ves sves ventrikuläre supraventrikuläre ventrikulaere supraventrikulaere kammerextrasystolen kompensatorische pause herz setzt aus kaffee koffein alkohol nikotin stress schlafmangel schilddrüse schilddruese kalium magnesium ekg langzeit-ekg langzeitekg herzultraschall echokardiographie echo betablocker bisoprolol metoprolol ablation',
    was: [
      'Beim Herzstolpern schlägt das Herz zwischendurch einmal zu früh – ein Extraschlag. Danach folgt oft eine kleine Pause und dann ein besonders kräftiger Schlag.',
      'Man spürt das als Stolpern, Aussetzer, Klopfen im Hals oder als kurzen Ruck in der Brust.',
      'Fast jeder Mensch hat solche Extraschläge, die meisten merken sie nicht. Oft fallen sie in Ruhe auf, abends im Bett oder beim Liegen auf der linken Seite.',
      'Bei einem gesunden Herzen sind sie fast immer harmlos.',
    ],
    ursachen: [
      'Häufige Auslöser sind Kaffee, Alkohol, Nikotin, Stress und zu wenig Schlaf.',
      'Auch eine Schilddrüsenüberfunktion, zu wenig Kalium oder Magnesium im Blut und manche Medikamente können sie verstärken.',
      'Seltener steckt eine Herzkrankheit dahinter, etwa eine Durchblutungsstörung, eine Herzschwäche oder ein Herzklappenfehler.',
      'Oft findet sich aber gar kein besonderer Grund.',
    ],
    behandlung: [
      'Zuerst schreiben wir ein EKG. Treten die Schläge nur ab und zu auf, zeichnet ein Langzeit-EKG den Herzschlag über einen ganzen Tag oder länger auf.',
      'Im Blut prüfen wir Kalium, Magnesium und die Schilddrüse. Bei Verdacht auf eine Herzkrankheit folgt ein Herzultraschall.',
      'Ist das Herz gesund, braucht es meist keine Behandlung. Zu wissen, dass es harmlos ist, hilft oft schon.',
      'Stören die Schläge sehr oder sind es sehr viele, kann ein Betablocker helfen. Selten wird die Stelle, von der sie ausgehen, mit einem Katheter verödet.',
    ],
    selbst: [
      'Achten Sie darauf, wann das Stolpern kommt, und meiden Sie Ihre Auslöser: weniger Kaffee und Alkohol, nicht rauchen.',
      'Schlafen Sie ausreichend und gönnen Sie sich Pausen. Regelmäßige Bewegung tut dem Herzen gut.',
      'Lenken Sie sich ab: Je mehr man darauf achtet, desto stärker spürt man es.',
    ],
    bilder: {
      ursachen: 'extrasystolen-ausloeser',
      behandlung: 'extrasystolen-abklaerung',
      selbst: 'extrasystolen-ausloeser',
    },
    warnung:
      'Sofort 112 rufen bei Ohnmacht, Brustschmerz oder Atemnot. Bitte auch rasch kommen bei anhaltendem schnellem oder unregelmäßigem Herzrasen.',
  },
];
