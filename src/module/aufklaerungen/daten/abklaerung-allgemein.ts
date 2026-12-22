import type { Krankheit } from './typen';

// Allgemeine Beschwerden zum Abklären: Fieber beim Erwachsenen, geschwollene Lymphknoten,
// Nachtschweiß und ungewollter Gewichtsverlust. Alle vier sind Zeichen, keine Diagnosen, und
// hängen zusammen (Fieber, Nachtschweiß und Gewichtsverlust gemeinsam gelten als Warnzeichen).
// Die Seiten folgen dem hausärztlichen Vorgehen: Was ist noch normal, was ist häufig, was selten,
// wie wird abgeklärt, was kann man selbst tun. Eine eigene deutsche Leitlinie für Erwachsene gibt
// es zu keinem der vier Themen; die Grenzwerte (Fieber ab etwa 38 Grad, Lymphknoten über ein bzw.
// zwei Zentimeter, Kontrolle nach vier Wochen, Gewichtsverlust über fünf Prozent in sechs bis
// zwölf Monaten) folgen den üblichen allgemeinmedizinischen Übersichten (u. a. MSD Manual,
// S1-Leitlinie Lymphknotenvergrößerung der Kinderonkologie für die Tastkriterien).
// Dosierungen stehen bewusst nicht im Text.

export const ABKLAERUNG_ALLGEMEIN: Krankheit[] = [
  {
    id: 'fieber-erwachsene',
    name: 'Fieber',
    zusatz: 'beim Erwachsenen',
    gebiet: 'beschwerden',
    suche:
      'fieber erwachsene temperatur erhöhte temperatur erhoehte subfebril hohes fieber schüttelfrost schuettelfrost frösteln schwitzen fiebermessen thermometer messen rektal ohr stirn achsel infekt grippe erkältung erkaeltung corona blasenentzündung nierenbeckenentzündung lungenentzündung sepsis blutvergiftung hirnhautentzündung meningitis fieber unklarer ursache fuo reise tropen malaria paracetamol ibuprofen fiebersenker fiebersenkend wadenwickel trinken antibiotika',
    seiten: [
      {
        id: 'ueberblick',
        titel: 'Fieber: Was bedeutet das?',
        kurz: 'Überblick',
        saetze: [
          'Fieber ist keine Krankheit, sondern ein Zeichen. Der Körper stellt seine Temperatur absichtlich höher, weil die Abwehr dann besser gegen Erreger arbeitet.',
          'Normal sind um die 37 Grad, morgens etwas weniger, am späten Nachmittag etwas mehr. Ab etwa 38 Grad sprechen wir von Fieber, ab etwa 39 Grad von hohem Fieber.',
          'Am genauesten messen Sie im Po. Im Mund liegt der Wert etwa ein halbes Grad niedriger, an der Stirn und unter der Achsel ist die Messung am ungenauesten. Messen Sie immer an derselben Stelle.',
          'Schüttelfrost zeigt, dass die Temperatur gerade steigt. Schwitzen zeigt, dass sie wieder fällt.',
        ],
      },
      {
        id: 'ursachen',
        titel: 'Woher kommt das Fieber?',
        kurz: 'Ursachen',
        bild: 'fieber-erwachsene-ursachen',
        saetze: [
          'Weitaus am häufigsten ist ein Infekt: Erkältung, Grippe, Corona, Bronchitis, Mandelentzündung, Magen-Darm-Infekt oder Blasenentzündung.',
          'Oft verraten die Begleitbeschwerden den Ort: Husten und Halsweh, Brennen beim Wasserlassen, Schmerzen in der Flanke, Durchfall oder eine rote, heiße Hautstelle.',
          'Seltener stecken keine Erreger dahinter. Auch Rheuma und andere Entzündungskrankheiten, ein Blutgerinnsel, manche Medikamente und selten ein Tumor können Fieber machen.',
          'Bei älteren Menschen bleibt das Fieber oft niedrig oder fehlt ganz. Dann fallen eher Schwäche, Verwirrtheit oder Stürze auf.',
        ],
      },
      {
        id: 'abklaerung',
        titel: 'Wenn das Fieber bleibt',
        kurz: 'Abklärung',
        bild: 'fieber-erwachsene-verlauf',
        saetze: [
          'Ein gewöhnlicher Infekt fiebert meist wenige Tage und klingt dann von selbst ab.',
          'Hält das Fieber länger als drei Tage an, kommt es nach einer Pause wieder oder fehlt eine erkennbare Ursache, suchen wir gezielt: Gespräch, Abhören, Blick in Rachen und Ohren, Abtasten von Bauch und Lymphknoten, Blick auf die Haut.',
          'Je nach Verdacht kommen ein Urintest, Blutwerte mit Entzündungszeichen, ein Abstrich oder ein Röntgenbild der Lunge dazu.',
          'Wichtig für uns: Reisen in den letzten Monaten, Zeckenstiche, Tierkontakte, neue Medikamente, Operationen und ob Ihre Abwehr geschwächt ist.',
          'Antibiotika helfen nur gegen Bakterien. Bei den meisten fieberhaften Infekten sind Viren die Ursache.',
        ],
      },
      {
        id: 'selbst',
        titel: 'Das können Sie selbst tun',
        kurz: 'Selbst tun',
        saetze: [
          'Fieber muss nicht gesenkt werden, solange Sie es gut vertragen. Ruhen Sie sich aus und bleiben Sie zu Hause.',
          'Trinken Sie reichlich. Mit Fieber und Schwitzen verliert der Körper viel Flüssigkeit.',
          'Fühlen Sie sich sehr schlapp oder haben Sie Kopf- und Gliederschmerzen, helfen Paracetamol oder Ibuprofen. Halten Sie sich an die Packungsbeilage und achten Sie darauf, dass Erkältungsmittel oft denselben Wirkstoff schon enthalten.',
          'Leichte Kleidung und eine dünne Decke reichen. Mit einer Herz- oder Lungenkrankheit belastet Fieber stärker, dann senken Sie es früher.',
        ],
      },
    ],
    warnung:
      'Sofort ärztliche Hilfe, im Notfall 112: Fieber mit Verwirrtheit, mit starkem Kopfschmerz und steifem Nacken, mit Atemnot, mit kleinen roten bis violetten Hautflecken oder über 40 Grad. Noch am selben Tag melden: Fieber nach einer Fernreise oder bei geschwächter Abwehr, etwa unter Chemotherapie. Sonst kommen, wenn es länger als drei Tage anhält.',
  },
  {
    id: 'geschwollene-lymphknoten',
    name: 'Geschwollene Lymphknoten',
    zusatz: 'Lymphknotenschwellung',
    gebiet: 'beschwerden',
    suche:
      'lymphknoten geschwollen geschwollene lymphknotenschwellung lymphknotenvergrößerung lymphknotenvergroesserung lymphadenopathie lymphadenitis drüsen druesen knoten knubbel hals nacken kiefer achsel leiste schlüsselbein schluesselbein tastbar hart verschieblich druckschmerz infekt erkältung mandelentzündung zahn pfeiffersches drüsenfieber impfung katzenkratzkrankheit toxoplasmose tuberkulose hiv lymphom hodgkin lymphdrüsenkrebs metastase ultraschall sonographie biopsie gewebeprobe b-symptome',
    seiten: [
      {
        id: 'ueberblick',
        titel: 'Lymphknoten: Filter der Abwehr',
        kurz: 'Überblick',
        saetze: [
          'Lymphknoten sind kleine Filterstationen der Abwehr. Mehrere hundert sitzen im ganzen Körper; tasten kann man sie vor allem am Hals, in den Achseln und in den Leisten.',
          'Durch sie fließt die Gewebsflüssigkeit, die Lymphe. Abwehrzellen fangen darin Erreger ab und vermehren sich. Deshalb schwillt ein Knoten an, wenn er arbeitet.',
          'Ein geschwollener Lymphknoten heißt also meist nur: Die Abwehr ist in der Nähe beschäftigt.',
          'Kleine, weiche Knoten am Hals oder in der Leiste sind bei vielen Gesunden dauerhaft tastbar.',
        ],
      },
      {
        id: 'infekt',
        titel: 'Meist ein Infekt in der Nähe',
        kurz: 'Infekt',
        bild: 'geschwollene-lymphknoten-infekt',
        saetze: [
          'Am Hals schwellen die Knoten bei Erkältung, Mandelentzündung, entzündeten Zähnen oder Pfeifferschem Drüsenfieber.',
          'In der Achsel reagieren sie auf Entzündungen an Hand, Arm oder Brust, manchmal auch einige Tage auf eine Impfung in den Oberarm. In der Leiste auf Wunden an Bein und Fuß oder auf Infekte im Genitalbereich.',
          'Solche Knoten sind weich, lassen sich unter der Haut verschieben und tun beim Drücken weh.',
          'Sie gehen von selbst zurück. Das dauert oft länger als der Infekt selbst, nicht selten einige Wochen.',
        ],
      },
      {
        id: 'tasten',
        titel: 'Was der Tastbefund verrät',
        kurz: 'Tastbefund',
        bild: 'geschwollene-lymphknoten-tasten',
        saetze: [
          'Eher harmlos: kleiner als etwa ein Zentimeter, weich, gut verschieblich, druckschmerzhaft und mit einem Infekt aufgetreten.',
          'Genauer hinsehen müssen wir bei Knoten, die hart sind, sich nicht verschieben lassen, nicht wehtun, größer als zwei Zentimeter sind oder weiter wachsen.',
          'Auffällig sind auch Knoten über dem Schlüsselbein, Schwellungen an mehreren Körperstellen zugleich und Knoten, die nach vier Wochen nicht kleiner werden.',
          'Dahinter können seltenere Ursachen stecken: besondere Infektionen wie Tuberkulose oder HIV, entzündliche Erkrankungen wie Rheuma, eine Erkrankung des Lymphsystems oder Absiedlungen eines Tumors. Krebs findet sich aber nur bei wenigen.',
        ],
      },
      {
        id: 'abklaerung',
        titel: 'So klären wir ab',
        kurz: 'Abklärung',
        saetze: [
          'Wir fragen nach Dauer, Infekten, Fieber, Nachtschweiß, Gewicht, Reisen, Tierkontakten und Medikamenten. Dann tasten wir alle Lymphknotenstationen sowie Leber und Milz ab.',
          'Passt alles zu einem Infekt und fehlen Warnzeichen, warten wir ab und kontrollieren nach etwa vier Wochen.',
          'Bleibt der Knoten oder ist etwas auffällig, folgen Blutbild und Entzündungswerte, je nach Verdacht Tests auf bestimmte Erreger und ein Ultraschall.',
          'Lässt sich der Befund so nicht klären, wird ein Knoten in einem kleinen Eingriff entnommen und unter dem Mikroskop untersucht. Erst das gibt Sicherheit.',
        ],
      },
      {
        id: 'selbst',
        titel: 'Das können Sie selbst tun',
        kurz: 'Selbst tun',
        saetze: [
          'Tasten Sie höchstens einmal pro Woche nach. Ständiges Drücken reizt den Knoten.',
          'Notieren Sie, seit wann er da ist und ob er größer oder kleiner wird.',
          'Eine eigene Behandlung braucht der Knoten nicht. Heilt der Infekt aus, schwillt er von selbst ab.',
          'Kommen Sie zur vereinbarten Kontrolle, auch wenn Sie nichts mehr spüren.',
        ],
      },
    ],
    warnung:
      'Bitte bald zeigen: Knoten, die hart, unverschieblich oder größer als zwei Zentimeter sind, über dem Schlüsselbein sitzen, wachsen oder nach vier Wochen nicht zurückgehen, vor allem mit Fieber, Nachtschweiß oder ungewolltem Gewichtsverlust. Noch am selben Tag: stark schmerzender, geröteter, heißer Knoten oder Eiter.',
  },
  {
    id: 'nachtschweiss',
    name: 'Nachtschweiß',
    zusatz: 'starkes Schwitzen in der Nacht',
    gebiet: 'beschwerden',
    suche:
      'nachtschweiß nachtschweiss nächtliches schwitzen naechtliches schwitzen nachts schwitzen schweißausbruch schweissausbruch schweißgebadet durchgeschwitzt nass schlafanzug bettwäsche wechseln hyperhidrose hitzewallung wechseljahre menopause schilddrüse schilddruese überfunktion unterzucker hypoglykämie diabetes insulin antidepressiva medikamente nebenwirkung alkohol schlafzimmer bettdecke infekt tuberkulose endokarditis hiv lymphom b-symptome schlafapnoe reflux sodbrennen stress angst',
    seiten: [
      {
        id: 'ueberblick',
        titel: 'Nachtschweiß: Ab wann abklären?',
        kurz: 'Überblick',
        saetze: [
          'Nachts etwas zu schwitzen ist normal, besonders unter einer dicken Decke. Von Nachtschweiß sprechen wir, wenn Sie so nass aufwachen, dass Sie Schlafanzug oder Bettwäsche wechseln müssen, und das immer wieder.',
          'Meist ist die Ursache harmlos. Hält der Nachtschweiß über Wochen an, lohnt sich trotzdem eine Abklärung.',
          'Entscheidend ist, was dazukommt: Fieber, ungewollter Gewichtsverlust, Husten, geschwollene Lymphknoten oder starke Müdigkeit lenken den Blick auf eine Krankheit.',
          'Fehlen solche Zeichen und fühlen Sie sich sonst gesund, ist eine ernste Ursache unwahrscheinlich.',
        ],
      },
      {
        id: 'umgebung',
        titel: 'Schlafzimmer und Gewohnheiten',
        kurz: 'Gewohnheiten',
        bild: 'nachtschweiss-schlafzimmer',
        saetze: [
          'Am häufigsten liegt es an der Umgebung: Das Schlafzimmer ist zu warm, die Decke zu dick, Schlafanzug oder Bettwäsche lassen keine Luft durch.',
          'Alkohol am Abend, scharfes oder spätes, üppiges Essen, Nikotin und Koffein kurbeln das Schwitzen an.',
          'Auch Übergewicht, Stress, Sorgen und Albträume lassen nachts schwitzen.',
          'Ändern Sie zuerst diese Dinge für einige Wochen. Wird es damit besser, ist meist keine weitere Untersuchung nötig.',
        ],
      },
      {
        id: 'hormone',
        titel: 'Hormone und Medikamente',
        kurz: 'Hormone',
        bild: 'nachtschweiss-ursachen',
        saetze: [
          'In den Wechseljahren sind nächtliche Hitzewallungen sehr häufig. Die Hitze steigt plötzlich auf, danach folgt der Schweißausbruch.',
          'Eine Überfunktion der Schilddrüse lässt den Körper auf Hochtouren laufen: Schwitzen, Herzklopfen, Unruhe, Gewichtsverlust.',
          'Bei Diabetes kann nächtliches Schwitzen ein Zeichen für Unterzucker sein, vor allem unter Insulin.',
          'Viele Medikamente fördern das Schwitzen, zum Beispiel Mittel gegen Depressionen, Hormonpräparate, Kortison und fiebersenkende Schmerzmittel. Setzen Sie nichts selbst ab, sprechen Sie uns an.',
        ],
      },
      {
        id: 'krankheiten',
        titel: 'Seltener: Krankheiten',
        kurz: 'Krankheiten',
        bild: 'nachtschweiss-ursachen',
        saetze: [
          'Infektionen können über Wochen Nachtschweiß machen, meist zusammen mit Fieber, etwa eine Tuberkulose, eine Entzündung der Herzklappen oder HIV.',
          'Auch Atemaussetzer im Schlaf und Sodbrennen in der Nacht gehen oft mit Schwitzen einher.',
          'Selten ist Nachtschweiß ein Zeichen für eine Erkrankung des Lymphsystems oder einen anderen Tumor. Typisch ist dann die Verbindung mit Fieber und ungewolltem Gewichtsverlust.',
          'Oft findet sich trotz Untersuchung keine Ursache. Ohne weitere Beschwerden bleibt der Nachtschweiß dann in aller Regel harmlos.',
        ],
      },
      {
        id: 'abklaerung',
        titel: 'Abklären und selbst tun',
        kurz: 'Abklären',
        saetze: [
          'Wir fragen nach Dauer, Begleitbeschwerden, Medikamenten, Alkohol und Reisen. Wir untersuchen Sie, messen Temperatur und Gewicht und tasten die Lymphknoten ab.',
          'Oft genügen dann wenige Blutwerte: Blutbild, Entzündungswerte, Schilddrüse und Blutzucker. Weitere Untersuchungen wie ein Röntgenbild der Lunge folgen nur bei Verdacht.',
          'Führen Sie zwei Wochen ein kurzes Protokoll: Wie oft waren Sie nass, gab es abends Alkohol, wie hoch war die Temperatur? Wiegen Sie sich einmal pro Woche.',
          'Schlafen Sie kühl, mit leichter Decke und Nachtwäsche aus Baumwolle. Lassen Sie Alkohol und scharfes Essen am Abend weg.',
        ],
      },
    ],
    warnung:
      'Bitte bald kommen bei Nachtschweiß über mehrere Wochen zusammen mit Fieber, ungewolltem Gewichtsverlust, geschwollenen Lymphknoten, anhaltendem Husten oder blutigem Auswurf, Knochenschmerzen oder starker Abgeschlagenheit.',
  },
  {
    id: 'ungewollter-gewichtsverlust',
    name: 'Ungewollter Gewichtsverlust',
    zusatz: 'Abnehmen ohne Absicht',
    gebiet: 'beschwerden',
    suche:
      'gewichtsverlust ungewollt ungewollter unbeabsichtigt gewichtsabnahme abnehmen abgenommen abmagern abmagerung dünn duenn untergewicht kachexie appetitlosigkeit appetitlos kein appetit kein hunger mangelernährung mangelernaehrung sarkopenie muskelabbau hose zu weit schilddrüsenüberfunktion schilddruese diabetes zöliakie zoeliakie darmentzündung malabsorption depression demenz zähne zahnprothese schluckbeschwerden medikamente alkohol tumor krebs b-symptome wiegen waage trinknahrung hochkalorisch',
    seiten: [
      {
        id: 'ueberblick',
        titel: 'Abnehmen ohne Absicht',
        kurz: 'Überblick',
        saetze: [
          'Kleine Schwankungen des Gewichts von Tag zu Tag sind normal.',
          'Abklären sollten wir, wenn Sie ohne Absicht mehr als etwa fünf Prozent Ihres Gewichts in sechs bis zwölf Monaten verlieren. Bei 80 Kilo sind das 4 Kilo.',
          'Oft merkt man es zuerst an der Kleidung: Hose und Gürtel werden weiter, der Ring sitzt locker.',
          'Im Alter wiegt das besonders schwer. Mit dem Gewicht gehen Muskeln und Kraft verloren, und die Gefahr zu stürzen steigt.',
        ],
      },
      {
        id: 'essen',
        titel: 'Wenn zu wenig hineinkommt',
        kurz: 'Zu wenig Essen',
        bild: 'ungewollter-gewichtsverlust-bilanz',
        saetze: [
          'Häufig wird schlicht weniger gegessen, ohne dass es auffällt: Der Appetit fehlt, das Essen schmeckt nicht mehr, man ist schneller satt.',
          'Seelische Belastung gehört zu den häufigsten Ursachen: Depression, Trauer, Sorgen, Einsamkeit. Auch eine beginnende Demenz oder Alkohol können dahinterstehen.',
          'Manchmal liegt es an Mund und Hals: eine schlecht sitzende Prothese, Zahnschmerzen, ein trockener Mund oder Schluckbeschwerden.',
          'Viele Medikamente nehmen den Appetit oder machen Übelkeit. Bringen Sie bitte alle Ihre Mittel mit, auch die frei gekauften.',
        ],
      },
      {
        id: 'verbrauch',
        titel: 'Wenn der Körper mehr verbraucht',
        kurz: 'Mehr Verbrauch',
        bild: 'ungewollter-gewichtsverlust-bilanz',
        saetze: [
          'Nehmen Sie ab, obwohl Sie normal oder sogar mehr essen, denken wir an eine Überfunktion der Schilddrüse, einen entgleisten Diabetes oder einen Darm, der die Nahrung nicht richtig aufnimmt.',
          'Durchfall, fettiger Stuhl oder Bauchschmerzen weisen auf Magen, Darm oder Bauchspeicheldrüse hin, zum Beispiel auf eine Glutenunverträglichkeit oder eine chronische Darmentzündung.',
          'Lang dauernde Entzündungen und Infektionen sowie eine schwere Herz-, Lungen- oder Nierenkrankheit zehren am Körper.',
          'Auch ein Tumor kann sich zuerst durch Gewichtsverlust zeigen. Deshalb nehmen wir das Zeichen ernst. Die meisten Betroffenen haben aber keinen Krebs.',
        ],
      },
      {
        id: 'abklaerung',
        titel: 'So klären wir ab',
        kurz: 'Abklärung',
        bild: 'ungewollter-gewichtsverlust-abklaerung',
        saetze: [
          'Zuerst sichern wir den Befund: Wir wiegen Sie und vergleichen mit früheren Werten.',
          'Im Gespräch geht es um Appetit, Essen, Verdauung, Stimmung, Medikamente, Alkohol und Ihre Lebenssituation. Dazu kommt eine gründliche körperliche Untersuchung.',
          'Es folgen Blutwerte, etwa Blutbild, Entzündungswerte, Zucker, Schilddrüse, Leber und Niere, ein Urintest und oft ein Ultraschall des Bauches. Ausstehende Krebsvorsorge holen wir nach.',
          'Je nach Ergebnis geht es gezielt weiter, zum Beispiel mit einer Magen- oder Darmspiegelung. Ist alles unauffällig, kontrollieren wir Gewicht und Befinden nach einigen Wochen bis Monaten erneut.',
        ],
      },
      {
        id: 'selbst',
        titel: 'Das können Sie selbst tun',
        kurz: 'Selbst tun',
        saetze: [
          'Wiegen Sie sich einmal pro Woche: morgens, nüchtern, auf derselben Waage. Schreiben Sie die Werte auf.',
          'Essen Sie mehrere kleine Mahlzeiten und Zwischenmahlzeiten statt weniger großer.',
          'Reichern Sie das Essen an, etwa mit Sahne, Butter, Öl, Nüssen oder Käse. Essen Sie, was Ihnen schmeckt.',
          'In Gesellschaft isst es sich leichter. Reicht das nicht, kann Trinknahrung helfen. Sprechen Sie uns an.',
        ],
      },
    ],
    warnung:
      'Bitte rasch kommen bei Gewichtsverlust mit Fieber oder Nachtschweiß, Schluckbeschwerden, anhaltendem Erbrechen, Blut im Stuhl oder schwarzem Stuhl, Husten mit Blut, Knochenschmerzen, starkem Durst mit häufigem Wasserlassen, oder wenn Sie kaum noch essen und trinken können.',
  },
];
