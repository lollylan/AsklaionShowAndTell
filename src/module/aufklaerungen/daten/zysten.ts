import type { Krankheit } from './typen';

// Kapitel „Zysten“: ein Überblick (was eine Zyste ist, wie kontrolliert wird, wann es eilt) und
// je eine Unterseite für die häufigsten Zysten der Hausarztpraxis. Botschaft überall: meist
// harmlose Zufallsbefunde, oft mehrere; Kontrollen richten sich nach Zahl, Größe und Aussehen.
// Selten entzündet sich eine Zyste, blutet ein, platzt oder dreht sich am Stiel – das macht
// starke Schmerzen und muss rasch abgeklärt werden. Orientiert an EASL-Leitlinie zystische
// Lebererkrankungen (2022), Bosniak-Einteilung (2019), Europäischer Leitlinie zu zystischen
// Pankreasneoplasien (2018), S2k-Leitlinie Adnexbefunde und den Patienteninfos von gesund.bund.de.

export const ZYSTEN: Krankheit[] = [
  {
    id: 'zysten',
    name: 'Zysten – das Wichtigste',
    zusatz: 'Zyste als Zufallsbefund',
    gebiet: 'zysten',
    suche:
      'zyste zysten zystisch zufallsbefund ultraschall sono kontrolle hohlraum flüssigkeit bläschen gutartig harmlos stieldrehung torsion infektion entzündet geplatzt ruptur einblutung',
    seiten: [
      {
        id: 'was',
        titel: 'Was ist eine Zyste?',
        kurz: 'Zyste',
        bild: 'zysten',
        saetze: [
          'Eine Zyste ist ein kleiner Hohlraum mit einer dünnen Wand, gefüllt mit Flüssigkeit – wie ein Wasserbläschen im Gewebe.',
          'Zysten sind sehr häufig, und mit dem Alter werden es mehr. Oft findet man mehrere auf einmal.',
          'Meist werden sie zufällig im Ultraschall entdeckt und machen keine Beschwerden. Dort erscheinen sie als runder, glatter, schwarzer Fleck.',
          'Die allermeisten Zysten sind gutartig und ungefährlich. Eine einfache Zyste wird auch nicht zu Krebs.',
        ],
      },
      {
        id: 'kontrolle',
        titel: 'Wie oft wird kontrolliert?',
        kurz: 'Kontrolle',
        bild: 'zysten-kontrolle',
        saetze: [
          'Eine Zyste muss meist nicht behandelt werden. Es genügt, sie in gewissen Abständen anzuschauen, oft mit Ultraschall.',
          'Wie oft, hängt von Zahl, Größe und Aussehen ab: Kleine, glatte Zysten brauchen selten oder gar keine Kontrolle, große oder viele öfter.',
          'Hat eine Zyste Kammern, eine dicke Wand oder feste Anteile, schauen wir genauer hin, zum Beispiel mit MRT.',
          'Bleibt eine Zyste über die Zeit gleich, werden die Abstände länger. Behandelt wird nur, wenn sie Beschwerden macht oder sich verändert.',
        ],
      },
      {
        id: 'notfall',
        titel: 'Wann es eilt',
        kurz: 'Wann es eilt',
        bild: 'zysten-notfall',
        saetze: [
          'Selten kann sich eine Zyste entzünden. Dann kommen Fieber und Schmerzen an der Stelle dazu.',
          'Eine Zyste kann einbluten oder platzen. Das tut plötzlich weh.',
          'Zysten an einem Stiel, vor allem am Eierstock, können sich drehen. Dann wird das Organ abgeschnürt – ein Notfall mit heftigen Schmerzen.',
          'Diese Fälle sind selten, aber sie fallen auf: Die Schmerzen sind stark. Dann bitte nicht abwarten, sondern sofort abklären lassen.',
        ],
      },
    ],
    warnung:
      'Plötzliche, starke Schmerzen, Fieber mit Schmerzen oder Übelkeit und Erbrechen mit Bauchschmerzen: sofort in die Praxis, außerhalb der Sprechzeiten 116 117, bei sehr starken Schmerzen 112.',
  },
  {
    id: 'leberzyste',
    name: 'Leberzysten',
    zusatz: 'Zysten in der Leber',
    gebiet: 'zysten',
    suche: 'leberzyste leberzysten leber zyste hepatisch zystenleber polyzystische leber fensterung',
    seiten: [
      {
        id: 'was',
        titel: 'Was ist eine Leberzyste?',
        kurz: 'Leberzyste',
        bild: 'leberzyste',
        saetze: [
          'Leberzysten sind mit Flüssigkeit gefüllte Bläschen in der Leber. Etwa jeder Zehnte hat eine, Frauen etwas häufiger.',
          'Sie sind angeboren oder entstehen im Laufe des Lebens und wachsen meist kaum. Oft sind es mehrere.',
          'Die Leber arbeitet trotzdem ganz normal. Die Leberwerte im Blut bleiben unauffällig.',
          'Eine einfache Leberzyste ist gutartig und wird nicht bösartig.',
        ],
      },
      {
        id: 'kontrolle',
        titel: 'Kontrolle und Behandlung',
        kurz: 'Kontrolle',
        saetze: [
          'Eine typische, glatte Leberzyste braucht keine Behandlung. Ob und wie oft wir mit Ultraschall nachschauen, hängt von Größe und Zahl ab.',
          'Sieht eine Zyste nicht eindeutig einfach aus, folgt ein MRT. Bei sehr vielen Zysten prüfen wir auch die Nieren.',
          'Sehr große Zysten können auf Magen und Rippen drücken: Völlegefühl, Druck im rechten Oberbauch. Dann kann man sie operativ öffnen, meist mit einer Bauchspiegelung.',
        ],
      },
    ],
    warnung:
      'Selten blutet eine Leberzyste ein oder entzündet sich: plötzliche, starke Schmerzen im rechten Oberbauch, Fieber oder gelbe Augen – bitte sofort abklären lassen, bei sehr starken Schmerzen 112.',
  },
  {
    id: 'nierenzyste',
    name: 'Nierenzysten',
    zusatz: 'Zysten in der Niere',
    gebiet: 'zysten',
    suche:
      'nierenzyste nierenzysten niere zyste renal bosniak zystennieren polyzystische nierenerkrankung adpkd parapelvin',
    seiten: [
      {
        id: 'was',
        titel: 'Was ist eine Nierenzyste?',
        kurz: 'Nierenzyste',
        bild: 'nierenzyste',
        saetze: [
          'Nierenzysten sind sehr häufig: Mehr als die Hälfte der Menschen über 50 hat mindestens eine.',
          'Sie liegen am Rand der Niere oder in ihr, oft mehrere und in beiden Nieren.',
          'Einfache Nierenzysten machen keine Beschwerden und schaden der Niere nicht. Die Nierenwerte bleiben gut.',
          'Etwas anderes sind Zystennieren, eine erbliche Krankheit: Dabei sind beide Nieren voller Zysten und werden groß.',
        ],
      },
      {
        id: 'kontrolle',
        titel: 'Kontrolle und Behandlung',
        kurz: 'Kontrolle',
        saetze: [
          'Eine einfache, glatte Nierenzyste muss weder behandelt noch regelmäßig kontrolliert werden.',
          'Hat eine Zyste Trennwände, eine dicke Wand oder Kalk, ordnen wir sie mit CT oder MRT genauer ein. Je nach Befund folgen Kontrollen über einige Jahre.',
          'Bei Zystennieren kontrollieren wir regelmäßig Blutdruck und Nierenwerte, gemeinsam mit der Nierenfachärztin oder dem Nierenfacharzt.',
        ],
      },
    ],
    warnung:
      'Selten entzündet sich eine Nierenzyste oder blutet ein: plötzliche, starke Flankenschmerzen, Fieber oder Blut im Urin – bitte sofort abklären lassen, bei sehr starken Schmerzen 112.',
  },
  {
    id: 'pankreaszyste',
    name: 'Zysten in der Bauchspeicheldrüse',
    zusatz: 'Pankreaszysten',
    gebiet: 'zysten',
    suche:
      'pankreaszyste pankreaszysten bauchspeicheldrüse pankreas zyste ipmn muzinös seröses zystadenom pseudozyste endosonografie mrt mrcp',
    seiten: [
      {
        id: 'was',
        titel: 'Zysten in der Bauchspeicheldrüse',
        kurz: 'Pankreaszyste',
        bild: 'pankreaszyste',
        saetze: [
          'Die Bauchspeicheldrüse liegt hinter dem Magen. Sie bildet Verdauungssaft und Insulin.',
          'Kleine Zysten darin fallen oft zufällig im MRT oder CT auf, mit dem Alter immer häufiger. Sie machen fast nie Beschwerden.',
          'Die meisten bleiben ein Leben lang harmlos. Nach einer Entzündung der Bauchspeicheldrüse können sich Pseudozysten bilden, die oft von selbst verschwinden.',
          'Einige wenige Arten können sich über viele Jahre verändern. Deshalb werden diese Zysten genauer beobachtet als anderswo.',
        ],
      },
      {
        id: 'kontrolle',
        titel: 'Kontrolle und Behandlung',
        kurz: 'Kontrolle',
        saetze: [
          'Kontrolliert wird meist mit MRT, manchmal mit einem Ultraschall von innen über den Magen (Endosonografie).',
          'Die Abstände richten sich nach Größe und Aussehen: anfangs oft nach sechs bis zwölf Monaten, bleibt alles gleich, seltener.',
          'Wächst eine Zyste deutlich oder bekommt sie feste Anteile, wird sie in einer Fachklinik besprochen und manchmal operiert.',
        ],
      },
    ],
    warnung:
      'Plötzliche, starke Oberbauchschmerzen oder Fieber: sofort abklären lassen. Bitte auch melden bei gelber Haut oder gelben Augen, ungewolltem Gewichtsverlust oder neuem Diabetes.',
  },
  {
    id: 'eierstockzyste',
    name: 'Zysten am Eierstock',
    zusatz: 'Ovarialzysten',
    gebiet: 'zysten',
    suche:
      'eierstockzyste eierstockzysten ovarialzyste ovarialzysten ovar eierstock zyste follikelzyste gelbkörperzyste funktionelle zyste endometriose schokoladenzyste dermoidzyste stieldrehung torsion adnex frauenärztin gynäkologie',
    seiten: [
      {
        id: 'was',
        titel: 'Was ist eine Eierstockzyste?',
        kurz: 'Eierstockzyste',
        bild: 'eierstockzyste',
        saetze: [
          'In den Eierstöcken reift jeden Monat ein Bläschen mit einer Eizelle heran. Manchmal platzt es nicht und füllt sich weiter mit Flüssigkeit – dann ist es eine Zyste.',
          'Solche Zysten sind bei Frauen vor den Wechseljahren sehr häufig. Sie bilden sich meist innerhalb von ein bis drei Monaten von selbst zurück.',
          'Seltener sind andere Zysten, etwa bei Endometriose oder Dermoidzysten. Auch sie sind fast immer gutartig.',
          'Meist merkt man nichts. Manchmal ziehen sie im Unterbauch oder verändern die Regelblutung.',
        ],
      },
      {
        id: 'kontrolle',
        titel: 'Kontrolle und Behandlung',
        kurz: 'Kontrolle',
        saetze: [
          'Die Frauenärztin oder der Frauenarzt schaut mit Ultraschall durch die Scheide nach, meist erneut nach der nächsten Regelblutung oder nach sechs bis acht Wochen.',
          'Ist die Zyste dann verschwunden, ist nichts weiter zu tun. Bleibt sie oder wächst sie, wird sie weiter beobachtet oder entfernt.',
          'Nach den Wechseljahren entstehen keine Zysten aus dem Zyklus mehr. Dann wird jede neue Zyste genauer untersucht.',
          'Die Pille kann neuen Zysten aus dem Zyklus etwas vorbeugen, löst bestehende aber nicht schneller auf.',
        ],
      },
      {
        id: 'stieldrehung',
        titel: 'Notfall: Stieldrehung',
        kurz: 'Stieldrehung',
        bild: 'eierstockzyste-stieldrehung',
        saetze: [
          'Eine große Zyste kann den Eierstock schwer machen. Selten dreht er sich dann um seinen Stiel und die Blutgefäße werden abgedrückt.',
          'Das macht plötzlich heftige, einseitige Schmerzen im Unterbauch, oft mit Übelkeit und Erbrechen.',
          'Dann muss sofort operiert werden, damit der Eierstock erhalten bleibt. Auch eine geplatzte oder blutende Zyste macht starke Schmerzen.',
        ],
      },
    ],
    warnung:
      'Plötzliche, starke Unterbauchschmerzen, Übelkeit und Erbrechen, Kreislaufprobleme oder Fieber: sofort in die Klinik oder 112. Auch eine Schwangerschaft außerhalb der Gebärmutter kann so beginnen.',
  },
  {
    id: 'baker-zyste',
    name: 'Baker-Zyste',
    zusatz: 'Zyste in der Kniekehle',
    gebiet: 'zysten',
    suche: 'baker zyste bakerzyste baker-zyste kniekehle knie poplitealzyste kniekehlenzyste schwellung kniekehle arthrose meniskus',
    seiten: [
      {
        id: 'was',
        titel: 'Was ist eine Baker-Zyste?',
        kurz: 'Baker-Zyste',
        bild: 'baker-zyste',
        saetze: [
          'Die Baker-Zyste ist eine prall gefüllte Ausstülpung in der Kniekehle. Sie enthält Gelenkflüssigkeit aus dem Knie.',
          'Sie entsteht meist, wenn das Knie zu viel Flüssigkeit bildet – etwa bei Arthrose, einem Meniskusschaden oder Rheuma.',
          'Man spürt eine Schwellung und ein Spannungsgefühl in der Kniekehle, vor allem beim Beugen.',
          'Die Zyste selbst ist harmlos. Im Ultraschall sieht man sie gut.',
        ],
      },
      {
        id: 'behandlung',
        titel: 'Behandlung und Kontrolle',
        kurz: 'Behandlung',
        saetze: [
          'Behandelt wird vor allem das Knie: Bewegung, Kühlen und Schmerzmittel bei Bedarf. Beruhigt sich das Gelenk, wird die Zyste oft kleiner.',
          'Regelmäßige Kontrollen sind nur nötig, wenn sie wächst oder stört. Manchmal hilft eine Spritze ins Kniegelenk.',
          'Operiert wird selten, dann meist der Schaden im Knie und nicht die Zyste allein.',
          'Platzt die Zyste, läuft Flüssigkeit in die Wade. Die Wade wird plötzlich dick und schmerzt – das sieht aus wie eine Thrombose und muss am selben Tag abgeklärt werden.',
        ],
      },
    ],
    warnung:
      'Plötzlich dicke, schmerzende oder gerötete Wade: noch am selben Tag abklären lassen – es kann eine geplatzte Zyste, aber auch eine Thrombose sein.',
  },
  {
    id: 'ganglion',
    name: 'Überbein (Ganglion)',
    zusatz: 'Ganglion',
    gebiet: 'zysten',
    suche: 'überbein ueberbein ganglion handgelenk handrücken sehnenscheide fuß zyste gallertig',
    seiten: [
      {
        id: 'was',
        titel: 'Was ist ein Überbein?',
        kurz: 'Überbein',
        bild: 'ganglion',
        saetze: [
          'Ein Überbein ist eine kleine, pralle Zyste an einem Gelenk oder einer Sehnenscheide, meist am Handrücken oder Handgelenk.',
          'Trotz des Namens ist es kein Knochen. Es ist mit zäher, klarer Gelenkflüssigkeit gefüllt.',
          'Es ist gutartig, kann wachsen und wieder kleiner werden und verschwindet oft von selbst.',
          'Manchmal drückt es beim Abstützen oder auf einen Nerv.',
        ],
      },
      {
        id: 'behandlung',
        titel: 'Behandlung',
        kurz: 'Behandlung',
        saetze: [
          'Macht es keine Beschwerden, kann man abwarten. Eine regelmäßige Kontrolle ist nicht nötig.',
          'Bitte nicht daraufschlagen oder es selbst aufstechen – das schadet mehr, als es hilft.',
          'Stört es, kann man es mit einer Nadel absaugen. Es kommt danach aber oft wieder.',
          'Dauerhafter hilft eine kleine Operation, bei der der Stiel zum Gelenk mit entfernt wird.',
        ],
      },
    ],
    warnung:
      'Bitte melden bei Taubheit oder Kribbeln in den Fingern, Schwäche der Hand, Rötung und Überwärmung oder schnellem Wachstum.',
  },
  {
    id: 'gruetzbeutel',
    name: 'Grützbeutel (Atherom)',
    zusatz: 'Epidermoidzyste',
    gebiet: 'zysten',
    suche: 'grützbeutel gruetzbeutel atherom epidermoidzyste talgzyste trichilemmalzyste hautzyste knoten haut kopfhaut rücken entzündet abszess',
    seiten: [
      {
        id: 'was',
        titel: 'Was ist ein Grützbeutel?',
        kurz: 'Grützbeutel',
        bild: 'gruetzbeutel',
        saetze: [
          'Ein Grützbeutel ist eine Zyste direkt unter der Haut, gefüllt mit Hornmasse und Talg. Fachwort: Atherom oder Epidermoidzyste.',
          'Man tastet eine runde, verschiebliche Kugel, oft im Gesicht, am Hals, Rücken oder auf der Kopfhaut. Manchmal sieht man in der Mitte eine kleine Pore.',
          'Ein Grützbeutel ist gutartig und tut normalerweise nicht weh.',
          'Er kann aber anschwellen, sich röten und entzünden.',
        ],
      },
      {
        id: 'behandlung',
        titel: 'Behandlung',
        kurz: 'Behandlung',
        saetze: [
          'Bitte nicht ausdrücken. Das reizt die Zyste, und der Inhalt kann sich ins Gewebe verteilen und entzünden.',
          'Stört er nicht, darf er bleiben. Eine Kontrolle ist nicht nötig, solange er sich nicht verändert.',
          'Soll er weg, wird er in örtlicher Betäubung mit seiner Kapsel herausgeschnitten, am besten in einer ruhigen Phase.',
          'Ist er entzündet, wird er zuerst geöffnet und entleert. Die Kapsel entfernen wir später, sonst kommt er wieder.',
        ],
      },
    ],
    warnung:
      'Bitte rasch kommen, wenn der Knoten rot, heiß und sehr schmerzhaft wird, sich Eiter bildet, ein roter Streifen entsteht oder Fieber dazukommt.',
  },
  {
    id: 'schilddruesenzyste',
    name: 'Zysten in der Schilddrüse',
    zusatz: 'Schilddrüsenzyste',
    gebiet: 'zysten',
    suche:
      'schilddrüsenzyste schilddruesenzyste schilddrüse zyste zystischer knoten kolloidzyste struma knotenstruma hals punktion feinnadelpunktion tsh ultraschall',
    seiten: [
      {
        id: 'was',
        titel: 'Was ist eine Schilddrüsenzyste?',
        kurz: 'Schilddrüsenzyste',
        bild: 'schilddruesenzyste',
        saetze: [
          'Schilddrüsenzysten sind mit Flüssigkeit gefüllte Bläschen in der Schilddrüse. Sie sind sehr häufig, oft zusammen mit Knoten.',
          'Meist fallen sie zufällig im Ultraschall auf und machen keine Beschwerden. Oft sind es mehrere, wenige Millimeter groß.',
          'Rein flüssige Zysten sind gutartig. Die Schilddrüse arbeitet meist ganz normal.',
          'Große Zysten kann man am Hals sehen oder tasten. Manchmal drücken sie beim Schlucken.',
        ],
      },
      {
        id: 'kontrolle',
        titel: 'Kontrolle und Behandlung',
        kurz: 'Kontrolle',
        saetze: [
          'Wir bestimmen den Blutwert TSH und schauen die Zyste im Ultraschall an: Größe, Rand und ob feste Anteile darin sind.',
          'Kleine, rein flüssige Zysten brauchen keine oder nur seltene Kontrollen. Größere sehen wir anfangs nach sechs bis zwölf Monaten wieder an.',
          'Hat eine Zyste feste Anteile, wird sie wie ein Knoten beurteilt, manchmal mit einer feinen Nadel untersucht.',
          'Drückt eine große Zyste, kann man sie mit einer Nadel absaugen. Kommt sie wieder, hilft eine Verödung oder selten eine Operation.',
        ],
      },
    ],
    warnung:
      'Selten blutet eine Zyste ein: Der Hals schwillt plötzlich an und schmerzt – bitte am selben Tag kommen. Bei Atemnot oder starken Schluckbeschwerden sofort 112.',
  },
  {
    id: 'hodenzyste',
    name: 'Zysten am Hoden',
    zusatz: 'Nebenhodenzyste, Spermatozele',
    gebiet: 'zysten',
    suche:
      'hodenzyste hoden zyste nebenhodenzyste nebenhoden spermatozele samenzyste hydrozele wasserbruch hodensack skrotum knoten hoden urologie hodentorsion',
    seiten: [
      {
        id: 'was',
        titel: 'Was ist eine Zyste am Hoden?',
        kurz: 'Hodenzyste',
        bild: 'hodenzyste',
        saetze: [
          'Meist sitzt die Zyste nicht im Hoden selbst, sondern am Nebenhoden, der dem Hoden hinten oben aufliegt. Fachwort: Nebenhodenzyste oder Spermatozele.',
          'Solche Zysten sind sehr häufig und fast immer gutartig. Oft sind es mehrere, auf einer oder beiden Seiten.',
          'Man tastet eine kleine, glatte, pralle Kugel oberhalb des Hodens, die sich vom Hoden abgrenzen lässt.',
          'Sammelt sich Flüssigkeit um den ganzen Hoden, heißt das Wasserbruch (Hydrozele). Auch er ist meist harmlos.',
        ],
      },
      {
        id: 'kontrolle',
        titel: 'Kontrolle und Behandlung',
        kurz: 'Kontrolle',
        saetze: [
          'Jede neue Schwellung am Hoden gehört einmal untersucht. Mit Ultraschall erkennt man eine Zyste sicher und kann Hodenkrebs ausschließen.',
          'Eine Zyste am Nebenhoden muss nicht behandelt werden. Eigene Kontrollen sind nicht nötig, solange sie sich nicht verändert.',
          'Tasten Sie Ihre Hoden einmal im Monat ab. Fällt Ihnen etwas Neues auf, kommen Sie.',
          'Stört die Zyste beim Sitzen oder Sport oder wird sie sehr groß, kann sie operiert werden. Danach kann die Fruchtbarkeit auf dieser Seite leiden.',
        ],
      },
    ],
    warnung:
      'Plötzlicher, starker Schmerz im Hoden ist immer ein Notfall, auch bei Kindern und Jugendlichen: sofort in die Klinik oder 112 – der Hoden kann sich verdreht haben. Ein harter Knoten im Hoden selbst gehört rasch zur Urologie.',
  },
  {
    id: 'brustzyste',
    name: 'Zysten in der Brust',
    zusatz: 'Brustzyste',
    gebiet: 'zysten',
    suche: 'brustzyste brustzysten brust zyste mamma knoten brust tastbar mastopathie mammografie ultraschall brust punktion',
    seiten: [
      {
        id: 'was',
        titel: 'Was ist eine Brustzyste?',
        kurz: 'Brustzyste',
        bild: 'brustzyste',
        saetze: [
          'Brustzysten sind mit Flüssigkeit gefüllte Bläschen im Drüsengewebe der Brust. Sie sind sehr häufig, vor allem zwischen 35 und 50.',
          'Man tastet manchmal einen glatten, prallen, verschieblichen Knoten. Oft sind es mehrere, in einer oder beiden Brüsten.',
          'Vor der Regelblutung können sie größer werden und spannen.',
          'Einfache Zysten sind gutartig und erhöhen das Risiko für Brustkrebs nicht.',
        ],
      },
      {
        id: 'kontrolle',
        titel: 'Kontrolle und Behandlung',
        kurz: 'Kontrolle',
        saetze: [
          'Jeder neue Knoten in der Brust gehört untersucht. Mit Ultraschall erkennt man eine einfache Zyste sicher.',
          'Eine einfache Zyste braucht keine Behandlung und keine eigenen Kontrollen. Die üblichen Vorsorgetermine bleiben.',
          'Schmerzt eine große Zyste, kann man sie mit einer feinen Nadel absaugen.',
          'Sieht eine Zyste nicht eindeutig einfach aus, wird sie nach einigen Monaten kontrolliert oder eine Gewebeprobe entnommen.',
        ],
      },
    ],
    warnung:
      'Bitte jeden neuen oder wachsenden Knoten zeigen, ebenso Einziehungen der Haut oder Brustwarze, Ausfluss aus der Brustwarze oder eine gerötete, heiße, schmerzende Brust.',
  },
];
