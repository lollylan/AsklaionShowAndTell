import type { Krankheit } from './typen';

// Vier Themen mit frei benannten Seiten, je eigener Zeichnung:
//  - Long COVID / Post-COVID und ME/CFS mit eigener Seite „Pacing“ (S1-Leitlinie Long/Post-COVID,
//    AWMF 020-027; NICE-Leitlinie ME/CFS). Kernbotschaft: kein forciertes Training bei
//    Belastungsintoleranz, Energie einteilen, Hilfen beantragen.
//  - Essstörungen: Magersucht, Bulimie, Binge-Eating (S3-Leitlinie Diagnostik und Behandlung der
//    Essstörungen, AWMF 051-026). Wertschätzend, ohne Vorwürfe; Seite für Angehörige.
//  - Posttraumatische Belastungsstörung (S3-Leitlinie PTBS, AWMF 155-001). Viele Geflüchtete in
//    der Praxis: Traumaambulanzen (SGB XIV) und psychosoziale Zentren ausdrücklich genannt.
//  - Insektengiftallergie (S2k-Leitlinie Bienen- und Wespengiftallergie; S2k-Leitlinie
//    Anaphylaxie) mit Seite „Das Notfallset“ samt Anwendung des Adrenalin-Autoinjektors.

export const SEELE_WEITERE: Krankheit[] = [
  {
    id: 'long-covid',
    name: 'Long COVID und ME/CFS',
    zusatz: 'Post-COVID-Syndrom, Chronisches Fatigue-Syndrom',
    gebiet: 'infekte',
    suche:
      'long covid longcovid long-covid post covid post-covid postcovid post-covid-syndrom pcs post-vac postvac me/cfs mecfs me cfs chronisches fatigue-syndrom chronisches erschöpfungssyndrom erschoepfung erschöpfung fatigue müdigkeit muedigkeit belastungsintoleranz pem post-exertionelle malaise crash zusammenbruch pacing energie einteilen brain fog gehirnnebel konzentrationsstörung konzentration gedächtnis luftnot atemnot herzrasen pots posturales tachykardiesyndrom stehtest schellong schlafstörung corona coronavirus sars-cov-2 nach infekt postinfektiös epstein-barr pfeiffersches drüsenfieber grippe reha wiedereingliederung pflegegrad schwerbehinderung gdb krankschreibung long-covid-ambulanz',
    seiten: [
      {
        id: 'was',
        titel: 'Was ist Long COVID?',
        kurz: 'Long COVID',
        saetze: [
          'Manche Menschen werden nach einer Corona-Infektion nicht richtig gesund. Halten Beschwerden länger als vier Wochen an, spricht man von Long COVID, nach mehr als zwölf Wochen von Post-COVID.',
          'Das kann auch nach einem milden Verlauf passieren, bei jungen und vorher gesunden Menschen.',
          'Bei vielen bessern sich die Beschwerden über Monate langsam. Bei einigen bleiben sie länger bestehen.',
          'Ähnliche Beschwerden gibt es auch nach anderen Infekten, etwa nach dem Pfeifferschen Drüsenfieber oder einer Grippe.',
        ],
      },
      {
        id: 'beschwerden',
        titel: 'Typische Beschwerden',
        kurz: 'Beschwerden',
        bild: 'long-covid-beschwerden',
        saetze: [
          'Am häufigsten ist eine starke Erschöpfung, die durch Schlaf nicht besser wird.',
          'Viele können sich schlecht konzentrieren, vergessen Dinge oder finden Wörter nicht. Man nennt das auch Gehirnnebel.',
          'Dazu kommen Luftnot, Herzrasen beim Aufstehen und Stehen, Kopf- und Muskelschmerzen und schlechter Schlaf.',
          'Besonders wichtig ist die Belastungsintoleranz: Nach Anstrengung geht es Stunden bis Tage später deutlich schlechter.',
        ],
      },
      {
        id: 'mecfs',
        titel: 'ME/CFS: die schwere Form',
        kurz: 'ME/CFS',
        bild: 'long-covid-crash',
        saetze: [
          'ME/CFS ist eine schwere, oft lang dauernde Erkrankung. Sie kann nach Corona entstehen, aber auch nach anderen Infekten.',
          'Ihr Kennzeichen ist der Crash: Schon kleine Anstrengungen – ein Einkauf, ein Gespräch, Duschen – führen mit Verzögerung zu einem Zusammenbruch der Kräfte.',
          'Dieser Rückfall kann Tage bis Wochen anhalten. Manche Betroffene sind dann ans Bett gebunden.',
          'ME/CFS ist eine körperliche Erkrankung und keine Einbildung. Die Diagnose stellen wir, wenn die Beschwerden über Monate bestehen und andere Ursachen ausgeschlossen sind.',
        ],
      },
      {
        id: 'abklaerung',
        titel: 'Was wir untersuchen',
        kurz: 'Abklärung',
        saetze: [
          'Zuerst schauen wir, ob etwas anderes dahintersteckt, das man gezielt behandeln kann.',
          'Dazu gehören Blutwerte, etwa für Blutarmut, Eisen, Schilddrüse, Entzündung und Zucker, außerdem ein EKG und bei Luftnot eine Lungenfunktion.',
          'Mit einem Stehtest messen wir Puls und Blutdruck im Liegen und Stehen. Steigt der Puls im Stehen stark an, spricht man von POTS.',
          'Auch Schlaf und Stimmung sprechen wir an. Nicht, weil die Beschwerden eingebildet wären, sondern weil Schlafprobleme und Niedergeschlagenheit mitbehandelt werden können.',
        ],
      },
      {
        id: 'pacing',
        titel: 'Pacing: Energie einteilen',
        kurz: 'Pacing',
        bild: 'long-covid-pacing',
        saetze: [
          'Eine Behandlung, die Long COVID oder ME/CFS heilt, gibt es bisher nicht. Das Wichtigste ist Pacing: die eigene Energie gut einteilen.',
          'Stellen Sie sich Ihre Kraft wie einen Akku vor. Bleiben Sie mit Ihren Tätigkeiten unter Ihrer Belastungsgrenze, auch an guten Tagen.',
          'Planen Sie feste Pausen ein, bevor Sie erschöpft sind. Verteilen Sie Aufgaben über den Tag und die Woche.',
          'Ein Tagebuch zeigt, was Ihnen Kraft kostet und was zu einem Crash führt. Bei Belastungsintoleranz bitte kein Training nach dem Motto „Zähne zusammenbeißen“ – das kann die Erkrankung verschlechtern.',
        ],
      },
      {
        id: 'hilfen',
        titel: 'Behandlung und Hilfen',
        kurz: 'Hilfen',
        bild: 'long-covid-hilfen',
        saetze: [
          'Einzelne Beschwerden behandeln wir gezielt, etwa Schlafstörungen, Schmerzen oder Herzrasen.',
          'Wir schreiben Sie krank, solange nötig. Danach hilft eine stufenweise Wiedereingliederung.',
          'Eine Reha ist möglich – wichtig ist eine Klinik, die Belastungsintoleranz kennt und darauf achtet.',
          'Bei starker Einschränkung können Sie einen Pflegegrad und einen Schwerbehindertenausweis beantragen.',
        ],
      },
    ],
    warnung:
      'Sofort 112 bei plötzlicher starker Luftnot, Brustschmerz, Ohnmacht oder einseitiger Lähmung. Bitte bald melden bei Beinschwellung, Fieber, starkem Gewichtsverlust oder düsteren Gedanken.',
  },
  {
    id: 'essstoerungen',
    name: 'Essstörungen',
    zusatz: 'Magersucht, Bulimie, Binge-Eating',
    gebiet: 'kopf',
    suche:
      'essstörung essstörungen essstoerung essstoerungen magersucht anorexie anorexia nervosa bulimie bulimia nervosa ess-brech-sucht essbrechsucht binge-eating binge eating essanfälle essanfall fressattacken heißhunger erbrechen abführmittel untergewicht abnehmen diät kalorien zählen figur gewicht körperbild schlankheit hungern ausbleiben der periode amenorrhoe kalium herzrhythmus osteoporose zahnschmelz psychotherapie klinik angehörige eltern beratungsstelle infotelefon biög bzga bundesinstitut für öffentliche gesundheit jugendliche',
    seiten: [
      {
        id: 'was',
        titel: 'Was sind Essstörungen?',
        kurz: 'Essstörungen',
        saetze: [
          'Bei einer Essstörung drehen sich Gedanken und Gefühle ständig um Essen, Gewicht und Figur. Sie ist eine ernste seelische Erkrankung und keine Frage des Willens.',
          'Bei der Magersucht hungern Betroffene sich stark untergewichtig und fühlen sich trotzdem zu dick.',
          'Bei der Bulimie kommt es zu Essanfällen. Danach versuchen Betroffene das Essen loszuwerden, etwa durch Erbrechen, Abführmittel, Fasten oder sehr viel Sport.',
          'Beim Binge-Eating gibt es ebenfalls Essanfälle, aber ohne Gegenmaßnahmen. Viele Betroffene haben deshalb Übergewicht.',
        ],
      },
      {
        id: 'anzeichen',
        titel: 'Woran merkt man es?',
        kurz: 'Anzeichen',
        bild: 'essstoerungen-anzeichen',
        saetze: [
          'Essen wird streng kontrolliert: Kalorien zählen, Mahlzeiten auslassen, immer mehr Lebensmittel meiden.',
          'Betroffene essen ungern mit anderen, verschwinden nach dem Essen auf die Toilette oder treiben übermäßig Sport.',
          'Gewicht und Figur bestimmen das Selbstwertgefühl. Oft kommen Scham, Heimlichkeit und Rückzug dazu.',
          'Essstörungen beginnen oft in der Jugend, können aber in jedem Alter und bei jedem Geschlecht auftreten.',
        ],
      },
      {
        id: 'koerper',
        titel: 'Folgen für den Körper',
        kurz: 'Körper',
        bild: 'essstoerungen-koerper',
        saetze: [
          'Hungern schwächt das Herz: Der Puls wird langsam, der Blutdruck niedrig, Betroffene frieren und werden schwindlig.',
          'Die Periode bleibt aus, Knochen werden brüchig, Haare fallen aus.',
          'Häufiges Erbrechen schädigt Zähne und Speiseröhre. Es senkt das Kalium im Blut, das kann gefährliche Herzrhythmusstörungen auslösen.',
          'Beim Binge-Eating steigen mit dem Gewicht das Risiko für Diabetes, Bluthochdruck und Gelenkbeschwerden.',
        ],
      },
      {
        id: 'behandlung',
        titel: 'So wird behandelt',
        kurz: 'Behandlung',
        bild: 'essstoerungen-weg',
        saetze: [
          'Der erste Schritt kann ein Gespräch bei uns sein. Wir messen Gewicht, Puls und Blutdruck, untersuchen das Blut und schreiben ein EKG.',
          'Die wichtigste Behandlung ist eine Psychotherapie. Dort geht es um Essen, aber auch um Gefühle, Selbstwert und Belastungen.',
          'Bei starkem Untergewicht, schnellem Gewichtsverlust oder gefährlichen Blutwerten ist eine Behandlung in einer Klinik nötig.',
          'Medikamente spielen nur eine Nebenrolle. Je früher die Behandlung beginnt, desto besser sind die Chancen auf Heilung.',
        ],
      },
      {
        id: 'selbst',
        titel: 'Das können Sie selbst tun',
        kurz: 'Selbst tun',
        saetze: [
          'Sprechen Sie mit jemandem, dem Sie vertrauen. Sie müssen das nicht allein schaffen.',
          'Regelmäßige Mahlzeiten, drei am Tag und dazu Zwischenmahlzeiten, helfen gegen Heißhunger und Essanfälle.',
          'Verzichten Sie auf Diäten, Waagen-Kontrolle und Seiten im Internet, die Hungern verherrlichen.',
          'Beratungsstellen helfen anonym und kostenlos, zum Beispiel das Infotelefon Essstörungen des Bundesinstituts für Öffentliche Gesundheit, früher BZgA: 0221 89 20 31.',
        ],
      },
      {
        id: 'angehoerige',
        titel: 'Für Angehörige',
        kurz: 'Angehörige',
        bild: 'essstoerungen-angehoerige',
        saetze: [
          'Sprechen Sie Ihre Sorge in Ruhe an, ohne Vorwürfe und ohne über Figur oder Gewicht zu urteilen.',
          'Sagen Sie, was Sie beobachten und was Sie fühlen: „Ich mache mir Sorgen um dich.“',
          'Rechnen Sie mit Abwehr. Bleiben Sie im Gespräch und bieten Sie Begleitung zum Arzt an.',
          'Holen Sie sich selbst Rat bei einer Beratungsstelle.',
        ],
      },
    ],
    warnung:
      'Sofort Hilfe holen (112) bei Ohnmacht, Herzrasen oder Herzstolpern, starker Schwäche nach Erbrechen, sehr starkem Untergewicht oder Suizidgedanken. Telefonseelsorge rund um die Uhr: 0800 111 0 111.',
  },
  {
    id: 'ptbs',
    name: 'Posttraumatische Belastungsstörung',
    zusatz: 'PTBS',
    gebiet: 'kopf',
    suche:
      'ptbs ptsd posttraumatische belastungsstörung posttraumatische belastungsstoerung trauma traumatisierung traumafolgestörung flashback flashbacks wiedererleben albträume alpträume albtraum vermeidung übererregung schreckhaft schlaflosigkeit unfall gewalt vergewaltigung krieg flucht geflüchtete flüchtlinge folter überfall katastrophe rettungsdienst akute belastungsreaktion traumatherapie emdr traumafokussierte psychotherapie kognitive verhaltenstherapie sertralin paroxetin venlafaxin traumaambulanz opferentschädigung soziales entschädigungsrecht sgb xiv psychosoziales zentrum baff 116117 terminservicestelle telefonseelsorge hilfetelefon gewalt gegen frauen stabilisierung atemübung',
    seiten: [
      {
        id: 'was',
        titel: 'Was ist eine PTBS?',
        kurz: 'PTBS',
        saetze: [
          'Eine PTBS kann nach einem extrem belastenden Erlebnis entstehen: einem schweren Unfall, Gewalt, sexuellen Übergriffen, Krieg, Folter oder Flucht.',
          'In den ersten Tagen und Wochen danach sind Angst, Unruhe, Schlafstörungen und belastende Erinnerungen eine normale Reaktion. Bei den meisten klingen sie von selbst ab.',
          'Bleiben die Beschwerden länger als einen Monat oder werden stärker, kann eine PTBS dahinterstecken. Manchmal beginnt sie auch erst Monate später.',
          'Eine PTBS ist keine Schwäche. Sie ist gut behandelbar.',
        ],
      },
      {
        id: 'anzeichen',
        titel: 'Woran merkt man eine PTBS?',
        kurz: 'Anzeichen',
        bild: 'ptbs-anzeichen',
        saetze: [
          'Wiedererleben: Erinnerungen drängen sich auf, als würde alles gerade noch einmal passieren. Man nennt das Flashback. Dazu kommen Albträume.',
          'Vermeidung: Betroffene meiden Orte, Menschen, Geräusche oder Gespräche, die an das Erlebte erinnern.',
          'Übererregung: ständige Anspannung, Schreckhaftigkeit, Reizbarkeit, schlechter Schlaf und Konzentrationsprobleme.',
          'Viele fühlen sich innerlich wie betäubt, schämen sich oder geben sich selbst die Schuld. Auch Kopf-, Bauch- und Rückenschmerzen sind häufig.',
        ],
      },
      {
        id: 'behandlung',
        titel: 'So wird behandelt',
        kurz: 'Behandlung',
        bild: 'ptbs-behandlung',
        saetze: [
          'Am besten hilft eine traumafokussierte Psychotherapie. Dabei wird das Erlebte Schritt für Schritt und in sicherem Rahmen verarbeitet.',
          'Bewährte Verfahren sind die traumafokussierte Verhaltenstherapie und EMDR, eine Methode mit Augenbewegungen.',
          'Am Anfang steht oft die Stabilisierung: Sicherheit im Alltag, besserer Schlaf und Übungen gegen Anspannung.',
          'Medikamente gegen Depression, etwa Sertralin, können ergänzend helfen. Beruhigungsmittel wie Benzodiazepine sind ungeeignet.',
        ],
      },
      {
        id: 'hilfe',
        titel: 'Wo gibt es Hilfe?',
        kurz: 'Hilfe',
        bild: 'ptbs-hilfe',
        saetze: [
          'Wir in der Hausarztpraxis hören zu, behandeln Schlaf- und Schmerzprobleme und überweisen weiter. Sagen Sie es uns, wenn Sie einen Dolmetscher brauchen.',
          'Einen Psychotherapieplatz vermittelt die Terminservicestelle unter 116117.',
          'Nach Gewalt helfen Traumaambulanzen schnell und ohne lange Anträge, nach dem Sozialen Entschädigungsrecht.',
          'Für Geflüchtete gibt es psychosoziale Zentren mit Therapie in vielen Sprachen. Frauen erreichen das Hilfetelefon Gewalt gegen Frauen unter 116 016.',
        ],
      },
      {
        id: 'selbst',
        titel: 'Das können Sie selbst tun',
        kurz: 'Selbst tun',
        bild: 'ptbs-atmung',
        saetze: [
          'Feste Tagesabläufe, regelmäßiger Schlaf und Bewegung geben Halt.',
          'Bei Anspannung hilft ruhiges Atmen: langsam ein, noch langsamer aus.',
          'Bei einem Flashback: Füße fest auf den Boden, umschauen und benennen, was Sie gerade sehen und hören.',
          'Alkohol und Drogen beruhigen nur kurz und machen die Beschwerden auf Dauer schlimmer.',
        ],
      },
    ],
    warnung:
      'Bei Gedanken, sich das Leben zu nehmen, sofort Hilfe holen: Notruf 112 oder Telefonseelsorge 0800 111 0 111, rund um die Uhr und anonym.',
  },
  {
    id: 'insektenstich-allergie',
    name: 'Allergie gegen Bienen und Wespen',
    zusatz: 'Insektengiftallergie',
    gebiet: 'infekte',
    suche:
      'insektengiftallergie insektenstich insektenstichallergie insektenstich-allergie bienenstich wespenstich bienengift wespengift biene wespe hornisse hummel stich allergie allergisch anaphylaxie anaphylaktischer schock allergischer schock große lokalreaktion schwellung nesselsucht quaddeln atemnot schwindel kreislauf notfallset notfallmedikamente adrenalin epinephrin adrenalin-autoinjektor autoinjektor adrenalinpen pen antihistaminikum cetirizin kortison prednisolon allergietest hauttest tryptase mastozytose hyposensibilisierung spezifische immuntherapie desensibilisierung allergiepass imker gärtner barfuß',
    seiten: [
      {
        id: 'was',
        titel: 'Normal oder allergisch?',
        kurz: 'Allergie',
        saetze: [
          'Normal ist nach einem Bienen- oder Wespenstich eine schmerzhafte, gerötete Schwellung von wenigen Zentimetern. Sie klingt nach ein bis zwei Tagen ab.',
          'Bei einer großen Lokalreaktion schwillt die Haut um den Stich herum stark an, mehr als zehn Zentimeter, oft über mehrere Tage. Das ist unangenehm, aber meist nicht gefährlich.',
          'Bei einer allergischen Allgemeinreaktion reagiert der ganze Körper: Quaddeln und Juckreiz am ganzen Körper, Atemnot, Schwindel oder Kreislaufversagen.',
          'Diese schwere Form heißt Anaphylaxie. Sie kann innerhalb von Minuten lebensgefährlich werden.',
        ],
      },
      {
        id: 'anaphylaxie',
        titel: 'Anaphylaxie erkennen',
        kurz: 'Anaphylaxie',
        bild: 'insektenstich-allergie-anaphylaxie',
        saetze: [
          'Haut: Juckreiz, Rötung und Quaddeln weit weg vom Stich, geschwollene Lippen oder Augenlider.',
          'Atemwege: Enge im Hals, Heiserkeit, pfeifende Atmung, Atemnot.',
          'Kreislauf: Schwindel, Herzrasen, Schwäche bis zur Bewusstlosigkeit. Dazu manchmal Übelkeit, Erbrechen oder Bauchkrämpfe.',
          'Die Zeichen beginnen meist in den ersten Minuten bis zu einer Stunde nach dem Stich. Wer schon einmal so reagiert hat, kann beim nächsten Stich wieder reagieren.',
        ],
      },
      {
        id: 'notfallset',
        titel: 'Das Notfallset',
        kurz: 'Notfallset',
        bild: 'insektenstich-allergie-notfallset',
        saetze: [
          'Nach einer Allgemeinreaktion bekommen Sie ein Notfallset: einen Adrenalin-Autoinjektor, meist zwei davon, dazu ein Mittel gegen Allergie und Kortison als Saft oder Tablette.',
          'Der Autoinjektor wird außen seitlich in den Oberschenkel gedrückt, auch durch die Hose. Einige Sekunden halten, so wie es auf der Packung steht.',
          'Adrenalin wirkt schnell und ist das wichtigste Mittel. Benutzen Sie es lieber einmal zu früh als zu spät.',
          'Tragen Sie das Set immer bei sich, achten Sie auf das Haltbarkeitsdatum und üben Sie mit einem Trainingsgerät.',
        ],
      },
      {
        id: 'notfall',
        titel: 'Im Notfall',
        kurz: 'Im Notfall',
        bild: 'insektenstich-allergie-lagerung',
        saetze: [
          'Bei Atemnot, Schwindel oder Quaddeln am ganzen Körper: sofort den Autoinjektor benutzen und 112 rufen.',
          'Bei Schwindel oder Kreislaufschwäche hinlegen und die Beine hochlegen. Bei Atemnot lieber aufrecht sitzen.',
          'Danach das Mittel gegen Allergie und das Kortison einnehmen. Bessert sich nichts, nach fünf bis fünfzehn Minuten den zweiten Autoinjektor benutzen.',
          'Bleiben Sie nicht allein. Auch wenn es Ihnen besser geht, müssen Sie danach ärztlich überwacht werden.',
        ],
      },
      {
        id: 'hyposensibilisierung',
        titel: 'Allergietest und Hyposensibilisierung',
        kurz: 'Hyposensibilisierung',
        bild: 'insektenstich-allergie-hypo',
        saetze: [
          'Nach einer Allgemeinreaktion überweisen wir Sie zur Allergologie. Haut- und Bluttests zeigen, ob Bienen- oder Wespengift schuld ist.',
          'Die Hyposensibilisierung gewöhnt den Körper an das Gift. Sie schützt die meisten Menschen sehr zuverlässig vor einer erneuten schweren Reaktion.',
          'Zu Beginn wird die Dosis gesteigert, oft in wenigen Tagen in einer Klinik. Danach bekommen Sie alle vier bis sechs Wochen eine Spritze.',
          'Die Behandlung dauert mindestens drei bis fünf Jahre. Bei Imkern und sehr schweren Reaktionen manchmal länger.',
        ],
      },
      {
        id: 'vorbeugung',
        titel: 'Stiche vermeiden',
        kurz: 'Vorbeugen',
        bild: 'insektenstich-allergie-vorbeugung',
        saetze: [
          'Draußen nicht barfuß laufen, vor allem nicht über Wiesen mit Klee.',
          'Getränke abdecken, mit Strohhalm trinken, nicht aus Dosen. Essen draußen nicht offen stehen lassen.',
          'Kommt eine Wespe, ruhig bleiben und nicht nach ihr schlagen.',
          'Das Notfallset immer dabeihaben.',
        ],
      },
    ],
    warnung:
      'Sofort 112 bei Atemnot, Schwellung im Mund oder Hals, Schwindel, Bewusstlosigkeit oder Quaddeln am ganzen Körper. Ein Stich in Mund oder Rachen ist auch ohne Allergie ein Notfall.',
  },
];
