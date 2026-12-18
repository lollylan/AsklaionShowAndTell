import type { Krankheit } from './typen';

// Nägel, Schweiß und Mund aus der Hausarztpraxis: Nagelpilz (Onychomykose), starkes Schwitzen
// (Hyperhidrose) und das Doppelthema Aphthen und Mundgeruch. Schwerpunkt jeweils: was
// Betroffene selbst tun können, welche Behandlung in welcher Reihenfolge sinnvoll ist und wann
// eine andere Ursache abgeklärt werden muss. Nagelpilz und Schwitzen mit den vier festen Seiten,
// Aphthen und Mundgeruch mit sechs frei benannten Seiten (vier zu Aphthen, zwei zum Mundgeruch).
// Orientiert an: S1-Leitlinie Onychomykose (DDG, AWMF), S1-Leitlinie Definition und Therapie der
// primären Hyperhidrose (DDG, AWMF), Patienteninformationen der DGZMK zu Aphthen und
// Mundgeruch sowie gesund.bund.de. Passt zu den Einträgen fusspilz (Nagelpilz als Folge von
// Fußpilz) und iontophorese (Stufen der Hyperhidrose-Behandlung).

export const HAUT_MUND: Krankheit[] = [
  {
    id: 'nagelpilz',
    name: 'Nagelpilz',
    zusatz: 'Onychomykose',
    gebiet: 'haut',
    suche:
      'nagelpilz nagel pilz onychomykose onychomycosis tinea unguium nagelmykose fußnagel fussnagel zehennagel fingernagel gelber nagel gelbe nägel gelbe naegel weißer nagel weisser nagel verdickt dick bröckelig broeckelig brüchig bruechig krümelig kruemelig verfärbt verfaerbt dermatophyten fadenpilze trichophyton hefepilz candida schimmelpilz probe nagelprobe nagelspäne nagelspaene pilzkultur mikroskop pcr nagellack antimykotischer lack amorolfin ciclopirox harnstoff urea nagelablösung terbinafin itraconazol fluconazol tabletten leberwerte schuppenflechte psoriasis nagelpsoriasis verletzung druck fußpilz fusspilz socken 60 grad schuhe desinfizieren schuhspray podologe fußpflege fusspflege diabetes durchblutung rückfall rueckfall geduld',
    was: [
      'Beim Nagelpilz haben sich Pilze im Nagel festgesetzt, meist an den Zehen, seltener an den Fingern. Am häufigsten sind es dieselben Fadenpilze wie beim Fußpilz.',
      'Der Nagel wird gelblich oder weißlich, trüb und dick. Er bröckelt, und darunter sammeln sich krümelige Reste.',
      'Meist beginnt das am vorderen Rand und wandert langsam zur Nagelwurzel. Schmerzen macht Nagelpilz selten, er heilt aber auch nicht von selbst.',
      'Nicht jeder verfärbte Nagel ist Pilz: Schuppenflechte, Druck im Schuh oder eine Verletzung sehen ähnlich aus. Deshalb untersuchen wir vor der Behandlung eine Probe.',
    ],
    ursachen: [
      'Fast immer geht ein Fußpilz voraus. Die Pilze wandern von der Haut zwischen den Zehen in den Nagel.',
      'Sie mögen es warm und feucht: in engen Schuhen, Sportsocken, im Schwimmbad und in der Sauna.',
      'Kleine Verletzungen und Druck auf den Nagel erleichtern den Pilzen den Weg.',
      'Das Risiko steigt mit dem Alter, bei Diabetes, schlechter Durchblutung der Beine und geschwächter Abwehr. Oft haben mehrere in der Familie Nagelpilz.',
    ],
    behandlung: [
      'Zuerst nehmen wir ein paar Nagelspäne ab und lassen sie im Labor untersuchen. So wissen wir sicher, dass es Pilz ist.',
      'Sind nur wenige Nägel vorn betroffen, genügt ein Nagellack oder eine Lösung gegen Pilze, etwa mit Amorolfin oder Ciclopirox. Vorher den Nagel abfeilen; eine Harnstoffpaste kann kranke Nagelteile ablösen.',
      'Sind viele Nägel oder die Nagelwurzel befallen, braucht es Tabletten, meist Terbinafin über etwa drei Monate. Vorher und währenddessen kontrollieren wir die Leberwerte.',
      'Ein Fußpilz wird immer mitbehandelt. Und Sie brauchen Geduld: Ein Zehennagel braucht etwa ein Jahr, bis er gesund nachgewachsen ist.',
    ],
    selbst: [
      'Tragen Sie Lack oder Lösung regelmäßig auf, bis der Nagel ganz gesund nachgewachsen ist – nicht vorher aufhören.',
      'Waschen Sie Socken und Handtücher bei 60 °C. Sprühen Sie die Schuhe mit einem Mittel gegen Pilze ein und lassen Sie sie gut trocknen.',
      'Trocknen Sie die Zehenzwischenräume gut ab und tragen Sie in Schwimmbad und Sauna Badeschuhe.',
      'Benutzen Sie eigene Nagelscheren und Feilen. Mit Diabetes lassen Sie die Nägel bei der medizinischen Fußpflege kürzen.',
    ],
    bilder: {
      ursachen: 'nagelpilz-ursachen',
      behandlung: 'nagelpilz-behandlung',
      selbst: 'nagelpilz-selbst',
    },
    warnung:
      'Bitte rasch kommen, wenn der Zeh rot, heiß und geschwollen wird, eitert oder stark schmerzt. Mit Diabetes oder schlechter Durchblutung schon bei kleinen Wunden am Fuß.',
  },
  {
    id: 'hyperhidrose',
    name: 'Starkes Schwitzen',
    zusatz: 'Hyperhidrose',
    gebiet: 'haut',
    suche:
      'starkes schwitzen schwitzen übermäßiges schwitzen uebermaessiges schwitzen hyperhidrose hyperhidrosis schweiß schweiss schweißhände schweisshaende schwitzige hände schwitzige haende schweißfüße schweissfuesse achselschweiß achselschweiss achseln achselnässe gesicht stirn schweißdrüsen schweissdruesen primär primaer sekundär sekundaer nachtschweiß nachtschweiss nächtliches schwitzen naechtliches schwitzen schilddrüse schilddruese überfunktion ueberfunktion wechseljahre hitzewallungen infekt fieber medikamente antidepressiva gewichtsverlust antitranspirant deo deodorant aluminiumchlorid aluminium iontophorese leitungswasser botulinumtoxin botox spritzen glycopyrronium creme tabletten anticholinergika methantheliniumbromid bornaprin salbei operation saugkürettage saugkuerettage sympathektomie',
    was: [
      'Schwitzen ist normal: Es kühlt den Körper bei Wärme, Sport oder Aufregung. Bei der Hyperhidrose schwitzt man aber viel mehr, als der Körper zum Kühlen braucht.',
      'Meist sind bestimmte Stellen betroffen: Achseln, Handflächen, Fußsohlen, manchmal Gesicht und Stirn – und zwar auf beiden Seiten gleich.',
      'Das beginnt oft schon in Kindheit oder Jugend. Im Schlaf hört das Schwitzen meist auf.',
      'Mit mangelnder Hygiene hat das nichts zu tun. Viele schämen sich, dabei lässt es sich gut behandeln.',
    ],
    ursachen: [
      'Meist gibt es keine andere Krankheit dahinter. Dann spricht man von primärer Hyperhidrose: Die Nerven regen gesunde Schweißdrüsen zu stark an. Oft liegt das in der Familie.',
      'Seltener ist das Schwitzen die Folge von etwas anderem: einer Überfunktion der Schilddrüse, einem Infekt, den Wechseljahren, Übergewicht, Unterzucker oder Medikamenten wie manchen Antidepressiva.',
      'Darauf achten wir besonders, wenn das Schwitzen erst im Erwachsenenalter beginnt, am ganzen Körper auftritt oder nachts.',
      'Starkes nächtliches Schwitzen mit Fieber oder Gewichtsverlust klären wir immer genauer ab.',
    ],
    behandlung: [
      'Die Behandlung geht in Stufen vor. Zuerst probieren wir ein starkes Antitranspirant mit Aluminiumchlorid aus der Apotheke.',
      'Für Hände und Füße ist die Leitungswasser-Iontophorese der nächste Schritt: Sie baden sie regelmäßig in Wasser mit schwachem Strom. Das Gerät kann verordnet werden.',
      'An den Achseln helfen Spritzen mit Botulinumtoxin für mehrere Monate. Für die Achseln gibt es auch eine Creme gegen das Schwitzen.',
      'Reicht das nicht, kommen Tabletten in Frage, die das Schwitzen am ganzen Körper bremsen; sie machen oft einen trockenen Mund. Eine Operation ist nur selten nötig.',
    ],
    selbst: [
      'Tragen Sie das Antitranspirant abends auf die ganz trockene Haut auf und waschen Sie es morgens ab. Anfangs täglich, später reichen oft ein bis zwei Mal pro Woche.',
      'Brennt oder juckt die Haut, setzen Sie ein paar Tage aus. Nicht direkt nach dem Rasieren auftragen.',
      'Wählen Sie luftige Kleidung, Schuhe aus Leder und Socken, die Feuchtigkeit aufnehmen. Wechseln Sie die Schuhe täglich.',
      'Scharfes Essen, Alkohol und heiße Getränke können das Schwitzen verstärken.',
    ],
    bilder: {
      ursachen: 'hyperhidrose-ursachen',
      behandlung: 'hyperhidrose-behandlung',
      selbst: 'hyperhidrose-selbst',
    },
    warnung:
      'Bitte kommen Sie zur Abklärung, wenn Sie nachts stark schwitzen und dazu Fieber haben oder ungewollt abnehmen, wenn das Schwitzen plötzlich am ganzen Körper beginnt oder mit Herzrasen und Zittern.',
  },
  {
    id: 'aphthen-mundgeruch',
    name: 'Aphthen und Mundgeruch',
    zusatz: 'Aphthen, Halitosis',
    gebiet: 'kopf',
    suche:
      'aphthen aphthe afte aften mundgeschwür mundgeschwuer geschwür im mund geschwuer im mund wunde im mund bläschen im mund blaeschen im mund mundschleimhaut zahnfleisch zunge lippe wange stomatitis aphthosa habituelle aphthen rezidivierende aphthen schmerzen beim essen betäubungsgel betaeubungsgel lidocain chlorhexidin mundspülung mundspuelung kortison haftsalbe triamcinolon vitamin b12 eisen folsäure folsaeure zöliakie zoeliakie morbus crohn darmentzündung darmentzuendung behcet natriumlaurylsulfat zahnpasta mundgeruch mundgeruch halitosis halitose foetor ex ore schlechter atem atem riecht zungenbelag zungenreiniger zungenschaber zahnfleischentzündung zahnfleischentzuendung parodontitis zahnzwischenräume zahnzwischenraeume zahnseide interdentalbürste interdentalbuerste zahnarzt professionelle zahnreinigung mundtrockenheit trockener mund mandeln mandelsteine nase nasennebenhöhlen nasennebenhoehlen magen reflux',
    seiten: [
      {
        id: 'aphthen',
        titel: 'Was sind Aphthen?',
        kurz: 'Aphthen',
        saetze: [
          'Aphthen sind kleine, runde, offene Stellen in der Mundschleimhaut. Sie haben einen weißlich-gelben Belag und einen roten Rand.',
          'Sie sitzen meist an der Innenseite von Lippen und Wangen, am Zungenrand oder am Übergang zum Zahnfleisch.',
          'Aphthen tun weh, besonders beim Essen und Sprechen. Sie sind aber harmlos und nicht ansteckend.',
          'Die meisten heilen in ein bis zwei Wochen von selbst und ohne Narbe ab.',
        ],
      },
      {
        id: 'ausloeser',
        titel: 'Woher kommen Aphthen?',
        kurz: 'Auslöser',
        saetze: [
          'Warum Aphthen entstehen, ist nicht ganz geklärt. Die Neigung liegt oft in der Familie.',
          'Häufige Auslöser sind kleine Verletzungen: ein Biss in die Wange, eine harte Zahnbürste, eine Zahnspange oder eine drückende Prothese.',
          'Auch Stress, die Monatsblutung und bei manchen saure oder scharfe Speisen können Aphthen auslösen.',
          'Bei einigen helfen Zahnpasten ohne den Schaumstoff Natriumlaurylsulfat.',
        ],
      },
      {
        id: 'behandlung',
        titel: 'Was hilft bei Aphthen?',
        kurz: 'Was hilft?',
        bild: 'aphthen-mundgeruch-heilung',
        saetze: [
          'Aphthen heilen von selbst. Die Behandlung lindert die Schmerzen, bis es so weit ist.',
          'Ein Gel mit einem leichten Betäubungsmittel vor dem Essen nimmt den Schmerz. Eine desinfizierende Mundspülung oder ein schützendes Gel helfen beim Abheilen.',
          'Bei großen oder sehr schmerzhaften Aphthen verschreiben wir eine Haftsalbe mit Kortison.',
          'Meiden Sie, solange es weh tut, saure, scharfe und harte Speisen und putzen Sie mit einer weichen Zahnbürste.',
        ],
      },
      {
        id: 'abklaeren',
        titel: 'Wenn Aphthen immer wiederkommen',
        kurz: 'Abklären',
        bild: 'aphthen-mundgeruch-abklaeren',
        saetze: [
          'Kommen Aphthen sehr oft wieder, untersuchen wir das Blut auf Vitamin B12, Eisen und Folsäure. Ein Mangel lässt sich gut ausgleichen.',
          'Manchmal stecken Darmkrankheiten dahinter, etwa eine Glutenunverträglichkeit (Zöliakie) oder eine chronische Darmentzündung.',
          'Drückt eine Prothese oder eine scharfe Zahnkante, hilft der Zahnarzt.',
          'Eine wunde Stelle im Mund, die nach drei Wochen nicht abgeheilt ist, muss immer angeschaut werden – besonders bei Rauchern.',
        ],
      },
      {
        id: 'mundgeruch',
        titel: 'Mundgeruch: Woher kommt er?',
        kurz: 'Mundgeruch',
        bild: 'aphthen-mundgeruch-quellen',
        saetze: [
          'Morgens ist ein leichter Mundgeruch normal, weil im Schlaf wenig Speichel fließt.',
          'Anhaltender Mundgeruch kommt fast immer aus dem Mund selbst. Bakterien zersetzen Essensreste und abgestorbene Zellen, dabei entstehen übel riechende Gase.',
          'Die wichtigste Quelle ist der Belag auf dem hinteren Zungenrücken. Dazu kommen Zahnzwischenräume, entzündetes Zahnfleisch, kariöse Zähne und Prothesen.',
          'Selten kommt er aus Nase, Nebenhöhlen, Mandeln oder dem Magen, sehr selten von einer Krankheit des Stoffwechsels.',
        ],
      },
      {
        id: 'mundgeruch-selbst',
        titel: 'Was hilft gegen Mundgeruch?',
        kurz: 'Was hilft?',
        bild: 'aphthen-mundgeruch-zunge',
        saetze: [
          'Reinigen Sie täglich die Zunge mit einem Zungenreiniger, von hinten nach vorn.',
          'Putzen Sie zweimal am Tag die Zähne und reinigen Sie die Zwischenräume. Trinken Sie genug.',
          'Bleibt der Geruch, gehen Sie zum Zahnarzt: Zahnreinigung und Zahnfleischbehandlung helfen meist.',
        ],
      },
    ],
    warnung:
      'Bitte abklären lassen: eine wunde Stelle im Mund, die nach drei Wochen nicht heilt, Aphthen mit Fieber oder auch an Augen oder Genitalien, und Mundgeruch mit Schluckbeschwerden oder Gewichtsverlust.',
  },
];
