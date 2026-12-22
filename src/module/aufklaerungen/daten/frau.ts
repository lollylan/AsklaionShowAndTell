import type { Krankheit } from './typen';

// Frauengesundheit aus hausärztlicher Sicht: Verhütung, prämenstruelles Syndrom, PCO-Syndrom und
// Brustkrebs mit Nachsorge. Bewusst ohne Fotos (Brust, Intimbereich), die Zeichnungen reichen.
//
// Verhütung: Überblick über die Methoden, Sicherheit, Thromboserisiko der Pille (Zahlen je
//   10.000 Frauen und Jahr nach dem Themendossier des BfArM zu kombinierten hormonalen
//   Kontrazeptiva), Notfallverhütung (Fristen nach gesund.bund.de). Orientiert an der
//   S3-Leitlinie Hormonelle Empfängnisverhütung (DGGG).
// Prämenstruelles Syndrom: vier feste Seiten, Häufigkeit und Beleglage der Behandlungen nach
//   gesundheitsinformation.de (IQWiG).
// PCO-Syndrom: S2k-Leitlinie Diagnostik und Therapie des polyzystischen Ovarsyndroms (AWMF
//   089-004) und Patientinnenleitlinie 2026. Seit Mai 2026 heißt die Störung international PMOS
//   (polyendokrines metabolisches Ovarialsyndrom); der Eintrag nennt beide Namen.
// Brustkrebs: Früherkennung nach der Krebsfrüherkennungs-Richtlinie (Mammographie-Screening 50
//   bis 75 Jahre; die Ausweitung auf 45 bis 49 Jahre hat der G-BA am 15.10.2026 beschlossen,
//   Anmeldung voraussichtlich ab August 2027), Zahlen des Zentrums für Krebsregisterdaten,
//   Nachsorge nach S3-Leitlinie Mammakarzinom und AGO-Empfehlungen 2026.

export const FRAU: Krankheit[] = [
  {
    id: 'verhuetung',
    name: 'Verhütung',
    zusatz: 'Empfängnisverhütung',
    gebiet: 'stoffwechsel',
    suche:
      'verhütung verhuetung empfängnisverhütung kontrazeption kontrazeptiva pille antibabypille mikropille minipille gestagenpille verhütungsring vaginalring verhütungspflaster dreimonatsspritze hormonstäbchen implantat spirale hormonspirale kupferspirale kupferkette kondom diaphragma sterilisation vasektomie pearl index sicherheit thrombose thromboserisiko levonorgestrel drospirenon desogestrel gestoden dienogest pille danach notfallverhütung notfallverhuetung ulipristal ulipristalacetat spirale danach pille vergessen kondom gerissen natürliche familienplanung zyklus app',
    seiten: [
      {
        id: 'ueberblick',
        titel: 'Welche Methoden gibt es?',
        kurz: 'Methoden',
        saetze: [
          'Verhütungsmittel lassen sich in vier Gruppen einteilen: Hormone, Spiralen, Barrieren wie das Kondom und die dauerhafte Sterilisation.',
          'Hormone gibt es als Pille, Ring, Pflaster, Dreimonatsspritze oder als Stäbchen unter der Haut. Die meisten verhindern den Eisprung.',
          'Die Spirale wird in der Frauenarztpraxis in die Gebärmutter eingesetzt, mit Kupfer oder mit einem Hormon. Sie bleibt je nach Modell mehrere Jahre liegen.',
          'Nur das Kondom schützt zusätzlich vor ansteckenden Krankheiten wie Chlamydien, Tripper oder HIV. Es lässt sich mit jeder anderen Methode verbinden.',
        ],
      },
      {
        id: 'sicherheit',
        titel: 'Wie sicher ist was?',
        kurz: 'Sicherheit',
        bild: 'verhuetung-sicherheit',
        saetze: [
          'Am sichersten sind Methoden, bei denen Sie nichts vergessen können: Spirale, Hormonstäbchen und Sterilisation. Damit wird weniger als eine von 100 Frauen im Jahr schwanger.',
          'Pille, Ring und Pflaster sind ebenso sicher, wenn Sie sie fehlerfrei anwenden. Im Alltag passieren aber Fehler, etwa eine vergessene Pille.',
          'Mit dem Kondom allein werden je nach Sorgfalt etwa 2 bis 12 von 100 Frauen im Jahr schwanger. Es kommt auf die passende Größe und die richtige Anwendung an.',
          'Einfache Zykluskalender und „Aufpassen“ sind deutlich unsicherer. Ganz ohne Verhütung werden etwa 85 von 100 Frauen innerhalb eines Jahres schwanger.',
        ],
      },
      {
        id: 'pille',
        titel: 'Pille, Ring und Pflaster',
        kurz: 'Pille',
        saetze: [
          'Die meisten Pillen enthalten zwei Hormone, ein Östrogen und ein Gestagen. Ring und Pflaster wirken genauso, Sie müssen aber nicht täglich daran denken.',
          'Nehmen Sie die Pille jeden Tag etwa zur gleichen Zeit. Haben Sie eine vergessen, steht im Beipackzettel, was zu tun ist – im Zweifel benutzen Sie zusätzlich Kondome.',
          'Auch bei Erbrechen, starkem Durchfall und manchen Medikamenten, zum Beispiel Johanniskraut oder Mitteln gegen Epilepsie, kann der Schutz nachlassen. Sagen Sie deshalb immer, dass Sie die Pille nehmen.',
          'Nicht geeignet sind Östrogene nach einer Thrombose, bei Migräne mit Aura, bei starkem Bluthochdruck und für Raucherinnen über 35. Dann gibt es Wege ohne Östrogen: Gestagenpille, Hormonspirale oder Kupferspirale.',
        ],
      },
      {
        id: 'thrombose',
        titel: 'Pille und Thrombose',
        kurz: 'Thrombose',
        bild: 'verhuetung-thrombose',
        saetze: [
          'Pille, Ring und Pflaster mit Östrogen erhöhen das Risiko für ein Blutgerinnsel in den Venen. Insgesamt bleibt eine Thrombose aber selten.',
          'Ohne hormonelle Verhütung bekommen etwa 2 von 10.000 Frauen im Jahr eine Thrombose. Mit einer Pille mit Levonorgestrel sind es 5 bis 7, mit Drospirenon, Desogestrel oder Gestoden 9 bis 12.',
          'Deshalb bekommen vor allem junge Frauen und alle, die zum ersten Mal die Pille nehmen, bevorzugt ein Präparat mit dem niedrigsten Risiko.',
          'Am höchsten ist das Risiko im ersten Jahr und nach einer Pause von vier Wochen oder mehr. Es steigt außerdem durch Rauchen, starkes Übergewicht, ein Alter über 35, Thrombosen in der Familie und langes Liegen.',
        ],
      },
      {
        id: 'notfall',
        titel: 'Wenn etwas schiefging',
        kurz: 'Pille danach',
        bild: 'verhuetung-notfall',
        saetze: [
          'Ist das Kondom gerissen oder die Pille vergessen, gibt es die „Pille danach“. Sie bekommen sie ohne Rezept in der Apotheke.',
          'Sie verschiebt den Eisprung. Je früher Sie sie nehmen, desto sicherer wirkt sie – am besten innerhalb von zwölf Stunden.',
          'Mit dem Wirkstoff Levonorgestrel wirkt sie bis zu drei Tage nach dem Sex, mit Ulipristalacetat bis zu fünf Tage. Nach dem Eisprung hilft sie nicht mehr.',
          'Auch eine Kupferspirale, bis zu fünf Tage danach eingesetzt, verhindert eine Schwangerschaft. Müssen Sie in den ersten vier Stunden nach der Tablette erbrechen, brauchen Sie eine neue.',
        ],
      },
      {
        id: 'auswahl',
        titel: 'Was passt zu mir?',
        kurz: 'Auswahl',
        saetze: [
          'Welche Methode passt, hängt von Alter, Gesundheit, Kinderwunsch und Alltag ab. Lassen Sie sich in der Frauenarztpraxis beraten.',
          'Bis zum 22. Geburtstag zahlt die gesetzliche Krankenkasse verschreibungspflichtige Verhütungsmittel, auf Rezept auch die Pille danach.',
          'Nach einer Pille danach verhüten Sie bis zur nächsten Regel zusätzlich mit Kondom. Bleibt die Regel mehr als eine Woche aus, machen Sie einen Schwangerschaftstest.',
        ],
      },
    ],
    warnung:
      'Unter Pille, Ring oder Pflaster sofort Hilfe holen (Notruf 112) bei plötzlicher Luftnot, Schmerzen in der Brust, einem geschwollenen, schmerzenden Bein, plötzlichen Sehstörungen, Lähmungen oder ungewohnt starken Kopfschmerzen.',
  },
  {
    id: 'pms',
    name: 'Beschwerden vor der Regel',
    zusatz: 'Prämenstruelles Syndrom (PMS, PMDS)',
    gebiet: 'stoffwechsel',
    suche:
      'pms pmds prämenstruelles syndrom praemenstruelles prämenstruelle dysphorische störung tage vor der regel periode menstruation zyklus zweite zyklushälfte lutealphase brustspannen blähbauch wassereinlagerung heißhunger reizbar gereizt stimmungsschwankungen niedergeschlagen weinerlich zyklustagebuch mönchspfeffer moenchspfeffer kalzium vitamin b6 johanniskraut ssri sertralin fluoxetin pille drospirenon ibuprofen',
    was: [
      'Beim prämenstruellen Syndrom, kurz PMS, kommen in den Tagen vor der Regel immer wieder körperliche und seelische Beschwerden.',
      'Typisch sind Brustspannen, ein aufgeblähter Bauch, Wassereinlagerungen, Kopfschmerzen, Heißhunger, Reizbarkeit, Niedergeschlagenheit und schlechter Schlaf.',
      'Die Beschwerden beginnen nach dem Eisprung, einige Tage bis zwei Wochen vor der Blutung. Mit der Regel lassen sie nach und sind spätestens an ihrem Ende vorbei.',
      'Leichte Beschwerden kennen die meisten Frauen. Bei 20 bis 40 von 100 ist der Alltag spürbar belastet. 3 bis 8 von 100 haben die schwere Form mit starken seelischen Beschwerden, die PMDS.',
    ],
    ursachen: [
      'Die Ursache ist nicht ganz geklärt. Vermutlich reagieren manche Frauen empfindlicher auf das natürliche Auf und Ab der Hormone im Zyklus, vor allem auf das Gelbkörperhormon.',
      'Auch der Botenstoff Serotonin im Gehirn scheint beteiligt zu sein. Das erklärt, warum die Stimmung so stark schwanken kann.',
      'PMS kommt in manchen Familien gehäuft vor. Stress und wenig Schlaf können die Beschwerden verstärken.',
      'Ähnliche Beschwerden machen eine Depression, eine Schilddrüsenstörung oder ein Reizdarm. Entscheidend ist der Rhythmus: Bei PMS gibt es nach der Regel beschwerdefreie Tage.',
    ],
    behandlung: [
      'Zuerst führen Sie zwei bis drei Monate ein Tagebuch. So sehen wir, ob die Beschwerden wirklich zum Zyklus gehören und was am meisten stört.',
      'Bei leichten Beschwerden reichen oft Bewegung, Entspannung und regelmäßiger Schlaf. Mönchspfeffer, Kalzium oder Vitamin B6 helfen manchen Frauen; sicher belegt ist das nicht.',
      'Gegen Schmerzen helfen Mittel wie Ibuprofen. Eine Pille, die den Eisprung unterdrückt, kann die Beschwerden lindern.',
      'Bei der schweren Form, der PMDS, wirken bestimmte Antidepressiva, die SSRI. Eine Verhaltenstherapie kann helfen, besser mit den schwierigen Tagen umzugehen.',
    ],
    selbst: [
      'Tragen Sie Beschwerden und Blutung täglich in einen Kalender oder eine App ein. Schon das Wissen, woher es kommt, entlastet viele.',
      'Bewegen Sie sich regelmäßig, am besten mit Ausdauersport, und schlafen Sie genug.',
      'Probieren Sie aus, ob Ihnen weniger Salz, Kaffee und Alkohol in der zweiten Zyklushälfte guttun.',
      'Legen Sie anstrengende Termine, wenn es geht, nicht in Ihre schwierigen Tage. Sagen Sie Ihrer Familie, was los ist.',
    ],
    bilder: {
      behandlung: 'pms-behandlung',
      selbst: 'pms-tagebuch',
    },
    warnung:
      'Bitte kommen Sie, wenn die Beschwerden Arbeit, Familie oder Partnerschaft stark belasten oder auch nach der Regel anhalten. Bei Gedanken, sich etwas anzutun: sofort Hilfe holen – Notruf 112 oder Telefonseelsorge 0800 111 0 111, rund um die Uhr und kostenlos.',
  },
  {
    id: 'pco-syndrom',
    name: 'PCO-Syndrom',
    zusatz: 'PCOS, neuer Name PMOS',
    gebiet: 'stoffwechsel',
    suche:
      'pco pcos pmos pco-syndrom polyzystisches ovarsyndrom ovarialsyndrom polyzystische ovarien polyendokrines metabolisches ovarialsyndrom eierstöcke eierstoecke eibläschen follikel zyklusstörung regel bleibt aus unregelmäßige periode amenorrhoe oligomenorrhoe hirsutismus behaarung damenbart akne haarausfall androgene testosteron männliche hormone amh insulinresistenz metformin pille letrozol clomifen kinderwunsch unerfüllter eisprung übergewicht abnehmen schwangerschaftsdiabetes gebärmutterschleimhaut',
    seiten: [
      {
        id: 'was',
        titel: 'Was ist das PCO-Syndrom?',
        kurz: 'PCO-Syndrom',
        saetze: [
          'Das PCO-Syndrom ist eine häufige Störung von Hormonen und Stoffwechsel bei Frauen zwischen der ersten Regel und den Wechseljahren.',
          'Typisch sind seltene oder ausbleibende Regelblutungen, mehr Körperbehaarung, Akne oder dünner werdendes Kopfhaar. Viele Betroffene haben außerdem Übergewicht.',
          'Der Name führt in die Irre: Es sind keine echten Zysten, sondern viele kleine Eibläschen, die am Rand des Eierstocks liegen bleiben und nicht ausreifen.',
          'Deshalb heißt die Störung seit 2026 offiziell PMOS, polyendokrines metabolisches Ovarialsyndrom. Gemeint ist dasselbe.',
        ],
      },
      {
        id: 'diagnose',
        titel: 'Wie wird es festgestellt?',
        kurz: 'Diagnose',
        bild: 'pco-syndrom-merkmale',
        saetze: [
          'Einen einzelnen Test gibt es nicht. Die Diagnose steht, wenn mindestens zwei von drei Merkmalen zutreffen.',
          'Erstens: zu viele männliche Hormone – im Blut gemessen oder sichtbar an Behaarung, Akne oder Haarausfall.',
          'Zweitens: ein seltener oder fehlender Eisprung. Darauf weisen Zyklen von mehr als 35 Tagen oder weniger als acht Blutungen im Jahr hin.',
          'Drittens: viele kleine Eibläschen im Ultraschall oder ein erhöhter AMH-Wert im Blut. Vorher werden andere Ursachen ausgeschlossen, etwa eine Störung der Schilddrüse.',
        ],
      },
      {
        id: 'stoffwechsel',
        titel: 'Den Stoffwechsel im Blick',
        kurz: 'Stoffwechsel',
        bild: 'pco-syndrom-kreislauf',
        saetze: [
          'Bei vielen Frauen mit PCO-Syndrom wirkt das Insulin schlechter. Der Körper schüttet mehr davon aus, und das treibt die Eierstöcke an, männliche Hormone zu bilden.',
          'Dadurch steigt das Risiko für Diabetes, auch in der Schwangerschaft, für Bluthochdruck und erhöhte Blutfette – unabhängig vom Gewicht, mit Übergewicht aber noch mehr.',
          'Deshalb prüfen wir den Blutzucker bei der Diagnose und danach je nach Risiko alle ein bis drei Jahre, dazu regelmäßig Blutdruck und Blutfette.',
          'Bleibt die Regel lange aus, baut sich die Gebärmutterschleimhaut immer weiter auf. Sie braucht dann Schutz durch ein Gestagen, etwa als Pille, Hormonspirale oder Tabletten.',
        ],
      },
      {
        id: 'behandlung',
        titel: 'So wird behandelt',
        kurz: 'Behandlung',
        bild: 'pco-syndrom-behandlung',
        saetze: [
          'Die Behandlung richtet sich danach, was Sie am meisten stört: der Zyklus, Haut und Haare, das Gewicht oder ein unerfüllter Kinderwunsch.',
          'Ohne Kinderwunsch ist die Pille das wichtigste Mittel. Sie regelt die Blutung, schützt die Schleimhaut und senkt die männlichen Hormone.',
          'Metformin, ein Diabetesmittel, verbessert die Wirkung des Insulins und kann Zyklus und Gewicht günstig beeinflussen. Ohne Diabetes ist es dafür nicht zugelassen; das besprechen wir vorher.',
          'Gegen störende Haare helfen Laser oder Epilation. Bei starkem Übergewicht können auch Abnehmspritzen infrage kommen.',
        ],
      },
      {
        id: 'kinderwunsch',
        titel: 'Kinderwunsch',
        kurz: 'Kinderwunsch',
        bild: 'pco-syndrom-behandlung',
        saetze: [
          'Die meisten Frauen mit PCO-Syndrom können schwanger werden. Manche brauchen Hilfe, weil der Eisprung selten kommt.',
          'Bei Übergewicht ist Abnehmen der erste Schritt: Schon fünf bis zehn Prozent weniger Gewicht können den Eisprung zurückbringen.',
          'Reicht das nicht, löst die Kinderwunschpraxis den Eisprung mit Tabletten aus. Erste Wahl ist Letrozol, eine Alternative ist Clomifen.',
          'Vor oder früh in der Schwangerschaft wird ein Zuckertest gemacht, weil Schwangerschaftsdiabetes beim PCO-Syndrom häufiger ist.',
        ],
      },
      {
        id: 'selbst',
        titel: 'Das können Sie selbst tun',
        kurz: 'Selbst tun',
        bild: 'pco-syndrom-kreislauf',
        saetze: [
          'Bewegung und eine ausgewogene Ernährung wirken direkt auf das Insulin – auch wenn Sie schlank sind.',
          'Bei Übergewicht bessert schon eine Abnahme von drei bis fünf Prozent Zyklus und Stoffwechsel.',
          'Notieren Sie Ihre Blutungen. Sprechen Sie an, wenn Stimmung, Körpergefühl oder Essverhalten Sie belasten – auch das gehört zum PCO-Syndrom.',
        ],
      },
    ],
    warnung:
      'Bitte melden Sie sich, wenn die Regel mehrere Monate ausbleibt, bei sehr starken oder ungewöhnlichen Blutungen, bei starkem Durst und häufigem Wasserlassen oder wenn Behaarung und Stimme sich rasch verändern.',
  },
  {
    id: 'brustkrebs',
    name: 'Brustkrebs und Nachsorge',
    zusatz: 'Mammakarzinom',
    gebiet: 'stoffwechsel',
    suche:
      'brustkrebs mammakarzinom mamma ca brusttumor knoten in der brust knubbel tastbefund mammographie mammografie screening früherkennung frueherkennung krebsvorsorge abtasten tastuntersuchung brustultraschall biopsie stanzbiopsie brustzentrum brusterhaltend mastektomie bestrahlung chemotherapie antihormontherapie tamoxifen aromatasehemmer letrozol anastrozol exemestan antikörper trastuzumab her2 hormonrezeptor brca familiärer brustkrebs nachsorge nachsorgeplan tumormarker lymphödem lymphoedem rückfall rezidiv metastasen fatigue reha',
    seiten: [
      {
        id: 'was',
        titel: 'Was ist Brustkrebs?',
        kurz: 'Brustkrebs',
        saetze: [
          'Brustkrebs ist die häufigste Krebsart bei Frauen: Etwa eine von acht erkrankt im Laufe ihres Lebens. Selten trifft es auch Männer.',
          'Der Tumor entsteht meist in den Milchgängen, seltener in den Drüsenläppchen. Früh erkannt, ist er heute meist heilbar.',
          'Zeichen können sein: ein neuer, derber Knoten in Brust oder Achsel, eine eingezogene Haut oder Brustwarze, Flüssigkeit aus der Brustwarze, eine Rötung oder eine veränderte Form.',
          'Die meisten Knoten sind gutartig, zum Beispiel Zysten. Sicherheit gibt aber nur die Untersuchung – bitte warten Sie nicht ab.',
        ],
      },
      {
        id: 'frueherkennung',
        titel: 'Früherkennung',
        kurz: 'Früherkennung',
        bild: 'brustkrebs-frueherkennung',
        saetze: [
          'Ab 30 können Sie einmal im Jahr Brust und Achselhöhlen in der Frauenarztpraxis abtasten lassen. Dabei wird Ihnen gezeigt, wie Sie sich selbst abtasten.',
          'Von 50 bis 75 werden Sie alle zwei Jahre zur Mammographie eingeladen, einer Röntgenuntersuchung der Brust. Die Teilnahme ist freiwillig.',
          'Neu beschlossen: Künftig gehören auch Frauen von 45 bis 49 dazu. Sie können sich voraussichtlich ab August 2027 selbst anmelden, Einladungen folgen ab 2028.',
          'Sind in Ihrer Familie mehrere Frauen an Brust- oder Eierstockkrebs erkrankt, vor allem in jungen Jahren, gibt es Beratung und engere Kontrollen in spezialisierten Zentren.',
        ],
      },
      {
        id: 'abklaerung',
        titel: 'Wenn etwas auffällt',
        kurz: 'Abklärung',
        saetze: [
          'Ein Tastbefund oder ein auffälliges Bild heißt noch nicht Krebs. Zuerst folgen Mammographie und Ultraschall.',
          'Bleibt der Verdacht, wird unter örtlicher Betäubung mit einer Nadel eine Gewebeprobe entnommen. Erst sie zeigt sicher, ob es Krebs ist.',
          'Die Probe verrät auch die Eigenschaften des Tumors: ob er auf Hormone reagiert und wie schnell er wächst. Danach richtet sich die Behandlung.',
          'Behandelt wird in zertifizierten Brustzentren. Dort planen Fachleute mehrerer Richtungen gemeinsam Ihren Weg.',
        ],
      },
      {
        id: 'behandlung',
        titel: 'So wird behandelt',
        kurz: 'Behandlung',
        bild: 'brustkrebs-behandlung',
        saetze: [
          'Fast immer gehört eine Operation dazu. Meist kann die Brust erhalten bleiben; danach wird sie bestrahlt.',
          'Reagiert der Tumor auf Hormone, nehmen Sie über mehrere Jahre eine Antihormontablette, etwa Tamoxifen oder einen Aromatasehemmer.',
          'Je nach Tumor kommen Chemotherapie, Antikörper oder andere gezielte Medikamente dazu, zum Teil schon vor der Operation.',
          'Welche Bausteine nötig sind, ist von Frau zu Frau verschieden. Fragen Sie nach, bis Sie Ihren Plan verstanden haben.',
        ],
      },
      {
        id: 'nachsorge',
        titel: 'Die Nachsorge',
        kurz: 'Nachsorge',
        bild: 'brustkrebs-nachsorge',
        saetze: [
          'Nach der Behandlung beginnt die Nachsorge, meist in der Frauenarztpraxis und in Absprache mit uns. Sie dauert mindestens fünf, oft zehn Jahre.',
          'In den ersten drei Jahren sind Gespräch und Untersuchung alle drei Monate vorgesehen, im vierten und fünften Jahr alle sechs Monate, danach einmal im Jahr.',
          'Einmal im Jahr wird eine Mammographie gemacht, bei Bedarf mit Ultraschall.',
          'Blutwerte, Tumormarker, Röntgen oder CT gehören ohne Beschwerden nicht dazu. Sie bringen dann keinen Vorteil und beunruhigen oft unnötig.',
        ],
      },
      {
        id: 'alltag',
        titel: 'Das können Sie selbst tun',
        kurz: 'Selbst tun',
        bild: 'brustkrebs-nachsorge',
        saetze: [
          'Bewegen Sie sich regelmäßig, am besten zweieinhalb Stunden in der Woche. Das hilft gegen Erschöpfung und wirkt sich günstig auf den Verlauf aus.',
          'Nehmen Sie die Antihormontablette durchgehend. Hitzewallungen oder Gelenkschmerzen lassen sich behandeln – sprechen Sie uns an, statt abzusetzen.',
          'Rauchen Sie nicht, trinken Sie wenig Alkohol. Unter Aromatasehemmern wird die Knochendichte geprüft.',
          'Angst vor einem Rückfall und Erschöpfung sind häufig. Krebsberatungsstellen, Selbsthilfegruppen und eine Reha helfen.',
        ],
      },
    ],
    warnung:
      'Bitte zeigen Sie zeitnah: einen neuen Knoten in Brust, Narbe oder Achsel, Hautveränderungen, einen geschwollenen Arm, neue anhaltende Knochenschmerzen, Husten oder Luftnot, starke Kopfschmerzen oder eine Blutung aus der Scheide.',
  },
];
