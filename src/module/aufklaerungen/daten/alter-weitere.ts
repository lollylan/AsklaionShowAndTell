import type { Krankheit } from './typen';

// Weitere Themen rund ums Älterwerden:
// - Zu wenig essen und trinken im Alter (Mangelernährung, Flüssigkeitsmangel): erkennen,
//   anreichern, trinken, Trinknahrung. Richtwerte (30 kcal und mindestens 1 g Eiweiß je kg
//   Körpergewicht, Flüssigkeit rund 30 ml je kg) nach der S3-Leitlinie „Klinische Ernährung und
//   Hydrierung im Alter“ (DGEM, AWMF 073-019, 2025).
// - Delir (plötzliche Verwirrtheit): Abgrenzung zur Demenz, Auslöser, Vorbeugung im Krankenhaus,
//   nach der S3-Leitlinie „Delir im höheren Lebensalter“ (AWMF 109-001, 2025) und ihrer
//   Patientenleitlinie.
// - Hitze: Schutz an heißen Tagen, Medikamente bei Hitze, Hitzeerschöpfung, Hitzschlag und Erste
//   Hilfe, nach gesund.bund.de („Hitze und Gesundheit“) und den Merkblättern der
//   Landesgesundheitsämter zu Medikamenten bei Hitze.

export const ALTER_WEITERE: Krankheit[] = [
  {
    id: 'mangelernaehrung-im-alter',
    name: 'Zu wenig essen und trinken im Alter',
    zusatz: 'Mangelernährung, Flüssigkeitsmangel',
    gebiet: 'alter',
    suche:
      'mangelernährung mangelernaehrung unterernährung untergewicht gewichtsverlust abnehmen abgenommen ungewollt appetitlosigkeit appetit kein hunger isst nicht mehr trinkt zu wenig trinken trinkmenge flüssigkeitsmangel fluessigkeitsmangel austrocknung ausgetrocknet exsikkose dehydratation dehydration durst sarkopenie muskelabbau muskelschwund gebrechlichkeit frailty eiweiß eiweiss protein kalorien anreichern trinknahrung astronautennahrung hochkalorisch zusatznahrung sondennahrung essen auf rädern raedern mittagstisch schluckstörung dysphagie zahnprothese kachexie senioren pflegeheim angehörige',
    seiten: [
      {
        id: 'was',
        titel: 'Wenn Essen und Trinken zu wenig werden',
        kurz: 'Worum es geht',
        saetze: [
          'Im Alter lassen Appetit und Durst nach. Viele essen und trinken dann weniger, als der Körper braucht, oft ohne es zu merken.',
          'Fehlen Energie und Eiweiß, baut der Körper Muskeln ab. Sie werden schwächer und stürzen leichter, Infekte dauern länger und Wunden heilen schlechter.',
          'Fehlt Flüssigkeit, drohen Schwindel, Verwirrtheit, Verstopfung und Harnwegsinfekte. Auch die Nieren leiden.',
          'Auch wer übergewichtig ist, kann mangelernährt sein. Entscheidend ist, ob Sie ungewollt abnehmen und Kraft verlieren.',
        ],
      },
      {
        id: 'erkennen',
        titel: 'Woran merken Sie es?',
        kurz: 'Erkennen',
        bild: 'mangelernaehrung-im-alter-erkennen',
        saetze: [
          'Wiegen Sie sich regelmäßig, am besten einmal im Monat, und schreiben Sie das Gewicht auf. Nehmen Sie ungewollt ab, sagen Sie es uns – auch wenn es nur wenige Kilo sind.',
          'Weitere Zeichen: Hose, Rock, Ring oder Zahnprothese sitzen plötzlich locker. Der Teller bleibt halb voll, Mahlzeiten fallen aus.',
          'Zu wenig Flüssigkeit zeigt sich oft durch Müdigkeit, Schwindel beim Aufstehen, neue Verwirrtheit oder wenig, dunklen Urin. Einzelne Zeichen wie trockene Haut oder ein trockener Mund sind im Alter aber unsicher.',
          'Wir suchen dann nach dem Grund: Zähne und Prothese, Schluckbeschwerden, Medikamente, die Appetit oder Geschmack nehmen, eine Depression, Einsamkeit oder eine andere Krankheit.',
        ],
      },
      {
        id: 'essen',
        titel: 'Essen: oft, klein und gehaltvoll',
        kurz: 'Essen',
        bild: 'mangelernaehrung-im-alter-essen',
        saetze: [
          'Als Richtwert braucht der Körper im Alter täglich etwa 30 Kilokalorien und mindestens 1 Gramm Eiweiß je Kilogramm Körpergewicht. Bei 70 Kilo sind das rund 2100 Kilokalorien und 70 Gramm Eiweiß.',
          'Essen Sie lieber oft kleine Portionen als selten große. Zwischenmahlzeiten wie Joghurt, Quark, Käsewürfel, Nüsse oder ein Stück Kuchen zählen mit.',
          'Reichern Sie Speisen an: Sahne, Butter, Öl, geriebener Käse, Ei oder Nussmus in Suppe, Brei und Soße bringen viel Energie, ohne dass die Portion größer wird. Eiweiß liefern Milchprodukte, Eier, Fisch, Fleisch und Hülsenfrüchte.',
          'Essen Sie, was Ihnen schmeckt, und möglichst in Gesellschaft. Strenge Diäten sind im hohen Alter selten sinnvoll – sprechen Sie mit uns, bevor Sie etwas weglassen.',
        ],
      },
      {
        id: 'trinken',
        titel: 'Genug trinken',
        kurz: 'Trinken',
        bild: 'mangelernaehrung-im-alter-trinken',
        saetze: [
          'Als Richtwert gelten rund 1,5 Liter Getränke am Tag. Bei Hitze, Fieber, Durchfall oder Erbrechen brauchen Sie mehr.',
          'Warten Sie nicht auf den Durst, er lässt im Alter nach. Trinken Sie zu jeder Mahlzeit und dazwischen, und stellen Sie Getränke sichtbar und griffbereit hin.',
          'Erlaubt ist, was Sie gern trinken: Wasser, Tee, Saftschorle, auch Kaffee zählt mit. Suppe, Obst und Joghurt bringen zusätzlich Flüssigkeit.',
          'Bei Herzschwäche oder Nierenschwäche gilt oft eine eigene Trinkmenge. Halten Sie sich dann an das, was wir mit Ihnen besprochen haben.',
        ],
      },
      {
        id: 'hilfe',
        titel: 'Wenn es allein nicht reicht',
        kurz: 'Hilfe',
        saetze: [
          'Reicht das normale Essen nicht, können wir Trinknahrung verordnen. Das sind kleine Flaschen mit viel Energie und Eiweiß; sie ergänzen die Mahlzeiten und ersetzen sie nicht.',
          'Trinken Sie sie in kleinen Schlucken zwischen den Mahlzeiten oder am Abend. Gut gekühlt schmeckt sie vielen besser.',
          'Hilfe im Alltag entlastet: Essen auf Rädern, ein Mittagstisch in der Nähe, Hilfe beim Einkaufen und Kochen. Mit einem Pflegegrad kann ein Pflegedienst beim Essen und Trinken unterstützen.',
          'Angehörige können viel tun: gemeinsam essen, Lieblingsspeisen mitbringen, Getränke anreichen und das Gewicht mit im Blick behalten.',
        ],
      },
    ],
    warnung:
      'Melden Sie sich am selben Tag, wenn ein älterer Mensch kaum noch trinkt, plötzlich verwirrt oder sehr schläfrig ist, beim Aufstehen fast umfällt oder kaum noch Urin lässt. Ist er kaum ansprechbar, rufen Sie die 112. Ungewollten Gewichtsverlust, Schluckbeschwerden oder häufiges Verschlucken sollten wir bald abklären.',
  },
  {
    id: 'delir',
    name: 'Plötzliche Verwirrtheit',
    zusatz: 'Delir',
    gebiet: 'alter',
    suche:
      'delir delirium akute verwirrtheit verwirrt verwirrtheitszustand durchgangssyndrom plötzlich ploetzlich durcheinander desorientiert orientierungslos halluzinationen sieht dinge nesteln unruhe unruhig schläfrig schlaefrig teilnahmslos apathisch hypoaktiv hyperaktiv postoperativ nach operation narkose krankenhaus intensivstation pflegeheim demenz abgrenzung unterschied harnwegsinfekt infekt flüssigkeitsmangel exsikkose medikamente schlafmittel benzodiazepine opioide anticholinerg alkoholentzug entzug brille hörgerät hoergeraet rooming-in angehörige vorbeugung prävention',
    seiten: [
      {
        id: 'was',
        titel: 'Was ist ein Delir?',
        kurz: 'Das Delir',
        saetze: [
          'Ein Delir ist eine plötzliche Verwirrtheit. Sie entsteht innerhalb von Stunden oder wenigen Tagen und trifft vor allem Menschen über 65.',
          'Betroffene können sich nicht mehr konzentrieren, wissen nicht, wo sie sind oder welcher Tag ist, und sehen manchmal Dinge, die nicht da sind.',
          'Typisch ist das Auf und Ab: Klare Stunden wechseln mit verwirrten, abends und nachts ist es oft am schlimmsten.',
          'Manche sind unruhig, ängstlich und nesteln. Andere werden still, schläfrig und teilnahmslos – dieses ruhige Delir wird leicht übersehen.',
        ],
      },
      {
        id: 'demenz',
        titel: 'Delir oder Demenz?',
        kurz: 'Oder Demenz?',
        bild: 'delir-demenz',
        saetze: [
          'Eine Demenz entwickelt sich schleichend über Monate und Jahre. Ein Delir beginnt plötzlich: Gestern war noch alles wie immer.',
          'Bei der Demenz ist der Zustand über den Tag meist ähnlich. Beim Delir schwankt er stark, und vor allem die Aufmerksamkeit ist gestört.',
          'Ein Delir bildet sich meist innerhalb von Tagen bis Wochen zurück, wenn die Ursache behandelt wird. Eine Demenz schreitet fort.',
          'Beides kann zusammenkommen: Menschen mit Demenz bekommen besonders leicht ein Delir. Wird jemand mit Demenz plötzlich deutlich verwirrter, unruhiger oder stiller, steckt oft ein Delir dahinter.',
        ],
      },
      {
        id: 'ausloeser',
        titel: 'Was löst ein Delir aus?',
        kurz: 'Auslöser',
        bild: 'delir-ausloeser',
        saetze: [
          'Ein Delir hat immer einen Auslöser. Häufig sind Infekte, etwa der Harnwege oder der Lunge, Fieber, zu wenig Flüssigkeit oder starke Schmerzen.',
          'Auch eine Operation, eine Narkose oder der Wechsel ins Krankenhaus oder Pflegeheim können es auslösen.',
          'Oft spielen Medikamente mit: neue Schlaf-, Beruhigungs- oder starke Schmerzmittel, aber auch das plötzliche Absetzen solcher Mittel oder von Alkohol.',
          'Manchmal ist es etwas Einfaches wie eine volle Blase, Verstopfung, schlechter Schlaf oder die fehlende Brille und das fehlende Hörgerät.',
        ],
      },
      {
        id: 'vorbeugen',
        titel: 'Vorbeugen im Krankenhaus',
        kurz: 'Vorbeugen',
        bild: 'delir-vorbeugen',
        saetze: [
          'Viele Delirien lassen sich verhindern, und zwar ohne Medikamente. Sagen Sie vor einem Krankenhausaufenthalt Bescheid, wenn es schon einmal ein Delir gab oder eine Demenz besteht.',
          'Packen Sie ein: Brille, Hörgeräte mit Batterien oder Ladegerät, Zahnprothese, Uhr, Kalender, Fotos der Familie und den aktuellen Medikamentenplan.',
          'Im Krankenhaus hilft: Brille und Hörgerät tragen, genug trinken und essen, früh wieder aufstehen und sich bewegen, tagsüber wach bleiben und nachts schlafen.',
          'Vertraute Menschen sind die beste Hilfe. Angehörige sollten oft da sein, ruhig sprechen und sagen, welcher Tag ist und was als Nächstes passiert. Fragen Sie, ob eine Begleitperson mit aufgenommen werden kann.',
        ],
      },
      {
        id: 'behandlung',
        titel: 'Behandlung und danach',
        kurz: 'Behandlung',
        saetze: [
          'Ein Delir ist ein Notfall und muss am selben Tag ärztlich abgeklärt werden. Gesucht und behandelt wird der Auslöser, etwa der Infekt, der Flüssigkeitsmangel oder die Schmerzen; alle Medikamente werden überprüft.',
          'Dazu kommen Ruhe, Orientierung, vertraute Menschen, Trinken, Bewegung und ein geregelter Wechsel von Tag und Nacht. Beruhigende Medikamente gibt es nur kurz und nur, wenn starke Angst oder Wahnvorstellungen anders nicht zu lindern sind.',
          'Als Angehörige müssen Sie nicht jede Verkennung richtigstellen, und diskutieren hilft nicht. Bleiben Sie ruhig, erklären Sie einfach und geben Sie Sicherheit.',
          'Nach einem Delir ist das Risiko für ein weiteres erhöht. Sagen Sie es deshalb bei jeder künftigen Klinikaufnahme. Bleiben Gedächtnisprobleme bestehen, prüfen wir das nach einigen Monaten noch einmal.',
        ],
      },
    ],
    warnung:
      'Wird ein älterer Mensch innerhalb von Stunden oder Tagen verwirrt, sehr unruhig oder ungewöhnlich schläfrig, braucht er noch am selben Tag ärztliche Hilfe. Rufen Sie die 112, wenn er kaum weckbar ist, hohes Fieber oder Luftnot hat, gestürzt ist oder Zeichen eines Schlaganfalls zeigt: hängender Mundwinkel, Lähmung, Sprachstörung.',
  },
  {
    id: 'hitzeschutz',
    name: 'Hitze: Schutz und Hitzschlag',
    zusatz: 'Hitzeerschöpfung, Hitzschlag',
    gebiet: 'alter',
    suche:
      'hitze hitzewelle hitzeschutz hitzschlag hitzeerschöpfung hitzeerschoepfung hitzekollaps hitzekrampf sonnenstich überhitzung ueberhitzung sommer heiß heiss tropennacht hitzewarnung wetterdienst dwd trinken flüssigkeit austrocknung exsikkose kreislauf schwindel kollaps lüften lueften abdunkeln kühlen kuehlen ventilator medikamente bei hitze wassertabletten diuretika entwässerung blutdruckmittel ace-hemmer sartane betablocker anticholinergika neuroleptika antidepressiva insulin lagerung pflaster fentanyl erste hilfe 112 senioren pflegebedürftige alleinlebend klimawandel',
    seiten: [
      {
        id: 'was',
        titel: 'Warum Hitze gefährlich ist',
        kurz: 'Hitze',
        saetze: [
          'Bei Hitze kühlt sich der Körper durch Schwitzen und weite Hautgefäße. Dabei verliert er Wasser und Salz, und der Blutdruck sinkt.',
          'Im Alter klappt das schlechter: Man schwitzt weniger, hat weniger Durst und merkt die Überhitzung später.',
          'Besonders gefährdet sind Menschen ab 65, Alleinlebende, Pflegebedürftige, Menschen mit chronischen Krankheiten sowie Säuglinge und Kleinkinder.',
          'Gefährlich wird es vor allem, wenn es mehrere Tage über 30 Grad heiß ist und nachts nicht unter 20 Grad abkühlt. Achten Sie auf die Hitzewarnungen des Deutschen Wetterdienstes.',
        ],
      },
      {
        id: 'schutz',
        titel: 'So kommen Sie durch heiße Tage',
        kurz: 'Schutz',
        bild: 'hitzeschutz-alltag',
        saetze: [
          'Lüften Sie nachts und früh am Morgen. Tagsüber bleiben die Fenster zu und Rollläden oder Vorhänge geschlossen. Halten Sie sich im kühlsten Raum auf.',
          'Trinken Sie regelmäßig, auch ohne Durst: Wasser, ungesüßten Tee oder Saftschorle, mindestens 1,5 bis 2 Liter am Tag. Meiden Sie Alkohol. Bei Herz- oder Nierenschwäche gilt die mit uns besprochene Menge.',
          'Meiden Sie die Mittagshitze und legen Sie Einkäufe und Bewegung auf den Morgen oder Abend. Tragen Sie leichte, luftige Kleidung und draußen eine Kopfbedeckung.',
          'Kühlen Sie sich ab: lauwarm duschen, kühle Arm- und Fußbäder, feuchte Tücher auf Stirn und Nacken. Essen Sie leicht, etwa Suppe, Obst und Gemüse.',
        ],
      },
      {
        id: 'medikamente',
        titel: 'Medikamente bei Hitze',
        kurz: 'Medikamente',
        bild: 'hitzeschutz-medikamente',
        saetze: [
          'Manche Medikamente machen Hitze gefährlicher: Wassertabletten entziehen zusätzlich Flüssigkeit und Salz, Blutdruckmittel können den Blutdruck zu stark senken.',
          'Andere bremsen das Schwitzen oder den Durst, etwa manche Mittel gegen Blasenschwäche, Parkinson, Depression, Psychosen oder Allergien. Schmerzmittel wie Ibuprofen belasten bei Flüssigkeitsmangel die Nieren.',
          'Ändern Sie nichts auf eigene Faust. Sprechen Sie vor dem Sommer mit uns: Wir gehen Ihren Medikamentenplan durch und legen fest, was an heißen Tagen angepasst wird. Bei Herzschwäche wiegen Sie sich täglich.',
          'Lagern Sie Medikamente kühl und trocken, die meisten nicht über 25 Grad, nie im Auto oder in der Sonne. Der Insulinvorrat gehört in den Kühlschrank. Wirkstoffpflaster können bei starker Wärme mehr Wirkstoff abgeben.',
        ],
      },
      {
        id: 'notfall',
        titel: 'Hitzeerschöpfung oder Hitzschlag?',
        kurz: 'Erkennen',
        bild: 'hitzeschutz-notfall',
        saetze: [
          'Eine Hitzeerschöpfung zeigt sich mit starkem Durst, Schwäche, Schwindel, Übelkeit, schnellem Puls und blasser, feuchter Haut.',
          'Dann sofort raus aus der Hitze, hinlegen, kühlen und trinken. Steigt die Körpertemperatur über 38 Grad oder ist es nach einer Stunde nicht besser, brauchen Sie ärztliche Hilfe.',
          'Der Hitzschlag ist lebensgefährlich: Die Körpertemperatur steigt über 40 Grad, die Haut ist heiß, der Mensch wird verwirrt, benommen oder bewusstlos, manchmal krampft er.',
          'Bei älteren Menschen entwickelt sich das oft schleichend über Tage in einer überhitzten Wohnung. Schauen Sie bei Hitze täglich nach alleinlebenden Angehörigen und Nachbarn.',
        ],
      },
      {
        id: 'erste-hilfe',
        titel: 'Erste Hilfe',
        kurz: 'Erste Hilfe',
        bild: 'hitzeschutz-erste-hilfe',
        saetze: [
          'Bei Verdacht auf einen Hitzschlag rufen Sie sofort die 112. Im Zweifel gehen Sie von einem Hitzschlag aus.',
          'Bringen Sie die Person in den Schatten oder einen kühlen Raum, lockern Sie enge Kleidung und ziehen Sie warme Sachen aus.',
          'Kühlen Sie so schnell wie möglich: feuchte, kühle Tücher auf Kopf, Nacken, Arme und Beine, dazu Luft zufächeln. Kühlpacks nur in ein Tuch gewickelt auflegen.',
          'Zu trinken gibt es nur, wenn die Person wach ist und sicher schlucken kann. Atmet sie nicht normal, beginnen Sie mit der Wiederbelebung.',
        ],
      },
    ],
    warnung:
      'Rufen Sie die 112 bei Verwirrtheit, Benommenheit oder Bewusstlosigkeit, einem Krampfanfall, heißer Haut mit einer Körpertemperatur um 40 Grad oder einem Kollaps in der Hitze. Fiebersenkende Mittel helfen bei einem Hitzschlag nicht – entscheidend ist das Kühlen.',
  },
];
