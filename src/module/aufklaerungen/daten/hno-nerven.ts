import type { Krankheit } from './typen';

// Vier Themen aus Ohr, Nase und Beinen, alle unter „Kopf, Nerven und Seele“:
//
// Tinnitus und Hörsturz: sechs frei benannte Seiten (Tinnitus, Ursachen, Hörsturz, Wann es eilt,
// Behandlung, Selbst tun). Botschaft: Ohrgeräusch meist harmlos, plötzlicher Hörverlust zeitnah
// zum HNO-Arzt, mit neurologischen Ausfällen sofort 112. Orientiert an der S1-Leitlinie Hörsturz
// (HNO-Gesellschaft, AWMF 2024) und der S3-Leitlinie Chronischer Tinnitus (AWMF): Hörgerät,
// Counselling, kognitive Verhaltenstherapie; keine Infusionen, Durchblutungsmittel oder Ginkgo.
//
// Nasenbluten: fünf frei benannte Seiten mit Schwerpunkt Erste Hilfe (Kopf nach vorn, Nasenflügel
// 10–15 Minuten drücken) und Vorbeugen. Orientiert an den Empfehlungen der HNO-Gesellschaft und
// gesund.bund.de.
//
// Unruhige Beine (Restless-Legs-Syndrom) und nächtliche Wadenkrämpfe: vier feste Seiten mit je
// eigener Zeichnung. Orientiert an der S2k-Leitlinie Restless-Legs-Syndrom (DGN/DGSM, AWMF:
// Eisen bei Ferritin unter 75 µg/l, Augmentation unter Dopamin-Mitteln) und der S1-Leitlinie
// Crampi/Muskelkrampf (DGN, AWMF: Dehnen, Magnesium unsicher, Chinin nur ausnahmsweise).

export const HNO_NERVEN: Krankheit[] = [
  {
    id: 'tinnitus-hoersturz',
    name: 'Tinnitus und Hörsturz',
    zusatz: 'Ohrgeräusch und plötzlicher Hörverlust',
    gebiet: 'kopf',
    suche:
      'tinnitus tinitus ohrgeräusch ohrgeraeusch ohrensausen ohrenpfeifen pfeifen rauschen summen brummen piepen fiepen klingeln im ohr hörsturz hoersturz plötzlicher hörverlust ploetzlicher hoerverlust akuter hörverlust schwerhörig schwerhoerig watte im ohr druck auf dem ohr innenohr hörschnecke haarzellen lärm laerm knalltrauma konzert gehörschutz gehoerschutz hörgerät hoergeraet hörtest audiogramm hno kortison prednisolon glukokortikoide counselling verhaltenstherapie kvt diga app retraining infusion ginkgo durchblutung stress',
    seiten: [
      {
        id: 'tinnitus',
        titel: 'Was ist Tinnitus?',
        kurz: 'Tinnitus',
        saetze: [
          'Tinnitus ist ein Geräusch im Ohr, das nur Sie hören: Pfeifen, Rauschen, Summen oder Brummen.',
          'Fast jeder kennt das kurz, etwa nach einem lauten Konzert. Hält es länger als drei Monate an, spricht man von chronischem Tinnitus.',
          'Das Geräusch entsteht im Hörsystem selbst, oft weil Sinneszellen im Innenohr geschwächt sind. Das Gehirn dreht die Lautstärke dann gleichsam höher.',
          'Meist ist Tinnitus harmlos. Wie sehr er stört, hängt stark davon ab, wie viel Aufmerksamkeit er bekommt.',
        ],
      },
      {
        id: 'ursachen',
        titel: 'Woher kommt das Ohrgeräusch?',
        kurz: 'Ursachen',
        bild: 'tinnitus-hoersturz-ursachen',
        saetze: [
          'Häufige Auslöser sind Lärm, etwa Konzerte, Maschinen oder laute Kopfhörer, und ein nachlassendes Gehör im Alter.',
          'Auch Stress, Anspannung und schlechter Schlaf können ein Ohrgeräusch auslösen oder lauter machen.',
          'Seltener stecken Ohrenschmalz, eine Mittelohrentzündung, Verspannungen in Nacken oder Kiefer oder Medikamente dahinter.',
          'Ein Geräusch im Takt des Herzschlags oder nur auf einer Seite schauen wir genauer an.',
        ],
      },
      {
        id: 'hoersturz',
        titel: 'Was ist ein Hörsturz?',
        kurz: 'Hörsturz',
        bild: 'tinnitus-hoersturz-hoersturz',
        saetze: [
          'Bei einem Hörsturz hören Sie plötzlich auf einem Ohr schlechter, meist ohne erkennbaren Grund. Es fühlt sich an wie Watte im Ohr.',
          'Oft kommen ein Ohrgeräusch, ein Druckgefühl und manchmal leichter Schwindel dazu. Schmerzen gehören nicht dazu.',
          'Die genaue Ursache ist unbekannt. Vermutet werden Durchblutungsstörungen, Entzündungen oder Stress im Innenohr.',
          'Bei einem leichten Hörsturz erholt sich das Gehör oft von selbst, manchmal schon nach wenigen Tagen.',
        ],
      },
      {
        id: 'eilt',
        titel: 'Wann es eilt',
        kurz: 'Wann es eilt',
        bild: 'tinnitus-hoersturz-eile',
        saetze: [
          'Ein neues Ohrgeräusch ohne Hörverlust dürfen Sie einige Tage beobachten. Bleibt es oder stört es sehr, kommen Sie zu uns.',
          'Hören Sie plötzlich auf einem Ohr schlechter, lassen Sie das zeitnah untersuchen, in den nächsten Tagen beim HNO-Arzt. Ein Notfall ist der Hörsturz allein nicht.',
          'Kommen starker Schwindel, eine Lähmung im Gesicht, Sprach- oder Sehstörungen dazu, kann ein Schlaganfall dahinterstecken. Dann sofort 112 rufen.',
          'Nach einem Knall, einem Unfall oder mit starken Ohrenschmerzen und Fieber bitte noch am selben Tag ärztlich untersuchen lassen.',
        ],
      },
      {
        id: 'behandlung',
        titel: 'So wird behandelt',
        kurz: 'Behandlung',
        saetze: [
          'Beim Hörsturz misst die HNO-Ärztin oder der HNO-Arzt mit einem Hörtest, wie stark das Gehör betroffen ist. Je nach Befund hilft Kortison, meist als Tabletten für einige Tage.',
          'Beim Tinnitus suchen wir zuerst behandelbare Ursachen: Blick ins Ohr, Hörtest, Blutdruck, Medikamente. Hören Sie schlechter, hilft oft ein Hörgerät, auch gegen das Geräusch.',
          'Bei anhaltendem Tinnitus helfen eine gründliche Aufklärung (Counselling) und eine Verhaltenstherapie, auch als App auf Rezept. Sie lernen, dem Geräusch weniger Beachtung zu schenken.',
          'Infusionen, Durchblutungsmittel, Ginkgo oder Nahrungsergänzungsmittel helfen nachweislich nicht. Ein Medikament, das Tinnitus heilt, gibt es nicht.',
        ],
      },
      {
        id: 'selbst',
        titel: 'Das können Sie selbst tun',
        kurz: 'Selbst tun',
        bild: 'tinnitus-hoersturz-selbst',
        saetze: [
          'Meiden Sie völlige Stille. Leise Musik oder Naturgeräusche im Hintergrund lenken vom Ohrgeräusch ab.',
          'Schützen Sie Ihre Ohren vor Lärm, etwa mit Gehörschutz. Kopfhörer nicht zu laut stellen.',
          'Entspannung, Bewegung und guter Schlaf machen das Geräusch oft leiser.',
          'Vielen hilft der Austausch in einer Selbsthilfegruppe.',
        ],
      },
    ],
    warnung:
      'Sofort 112, wenn zum Hörverlust Schwindel, Lähmungen, Sprach- oder Sehstörungen kommen. Bei plötzlichem Hörverlust auf einem Ohr in den nächsten Tagen zum HNO-Arzt.',
  },
  {
    id: 'nasenbluten',
    name: 'Nasenbluten',
    zusatz: 'Epistaxis',
    gebiet: 'kopf',
    suche:
      'nasenbluten nase blutet blutende nase epistaxis locus kiesselbachi kiesselbach gefäßgeflecht gefaessgeflecht nasenscheidewand trockene luft heizungsluft schnäuzen schnaeuzen nasebohren nasenbohren erste hilfe kopf nach vorn nacken nasenflügel nasenfluegel zusammendrücken kühlen kuehlen tamponade veröden veroeden verödung hno gerinnungshemmer blutverdünner blutverduenner ass marcumar phenprocoumon apixaban rivaroxaban edoxaban bluthochdruck nasensalbe meerwasserspray dexpanthenol luftbefeuchter kinder',
    seiten: [
      {
        id: 'was',
        titel: 'Was ist Nasenbluten?',
        kurz: 'Nasenbluten',
        saetze: [
          'Nasenbluten ist häufig und meist harmlos. Es sieht oft schlimmer aus, als es ist.',
          'Fast immer blutet es vorn in der Nase an der Nasenscheidewand. Dort liegt ein dichtes Geflecht feiner Äderchen direkt unter der dünnen Schleimhaut.',
          'Seltener blutet es weiter hinten. Das betrifft eher ältere Menschen und ist schwerer zu stillen.',
          'Kinder und ältere Menschen haben besonders oft Nasenbluten.',
        ],
      },
      {
        id: 'ursachen',
        titel: 'Woher kommt das Bluten?',
        kurz: 'Ursachen',
        saetze: [
          'Trockene Heizungsluft, kräftiges Schnäuzen, Niesen und Nasebohren verletzen die feinen Äderchen leicht.',
          'Auch Schnupfen, Allergien, Nasensprays über lange Zeit und Stöße auf die Nase machen die Schleimhaut empfindlich.',
          'Gerinnungshemmer wie ASS oder andere Blutverdünner lassen es länger bluten. Ein hoher Blutdruck kann eine Blutung verstärken.',
          'Blutet es sehr oft ohne klaren Grund, prüfen wir Blutbild, Gerinnung und Blutdruck.',
        ],
      },
      {
        id: 'erste-hilfe',
        titel: 'Erste Hilfe: so stoppen Sie die Blutung',
        kurz: 'Erste Hilfe',
        bild: 'nasenbluten-erste-hilfe',
        saetze: [
          'Setzen Sie sich aufrecht hin und beugen Sie den Kopf nach vorn. Nicht in den Nacken legen, sonst läuft das Blut in Rachen und Magen.',
          'Drücken Sie die weichen Nasenflügel mit Daumen und Zeigefinger fest zusammen, 10 bis 15 Minuten lang, ohne zwischendurch loszulassen. Atmen Sie durch den Mund.',
          'Ein kaltes, feuchtes Tuch oder ein Kühlpack im Nacken kann zusätzlich helfen.',
          'Spucken Sie Blut im Mund aus, statt es zu schlucken. Danach einige Stunden nicht schnäuzen und nicht schwer heben.',
        ],
      },
      {
        id: 'arzt',
        titel: 'Wenn es nicht aufhört oder oft wiederkommt',
        kurz: 'Beim Arzt',
        saetze: [
          'Hört die Blutung nicht auf, legen wir oder die HNO-Ärztin eine abschwellende Watte oder eine Tamponade in die Nase.',
          'Blutet es immer wieder an derselben Stelle, kann die HNO-Ärztin das Äderchen veröden. Das geht meist schnell und mit örtlicher Betäubung.',
          'Nehmen Sie Gerinnungshemmer, setzen Sie diese nicht selbst ab. Wir besprechen gemeinsam, ob etwas geändert werden muss.',
          'Wir messen auch Ihren Blutdruck und behandeln ihn, wenn er dauerhaft zu hoch ist.',
        ],
      },
      {
        id: 'vorbeugen',
        titel: 'So beugen Sie vor',
        kurz: 'Vorbeugen',
        bild: 'nasenbluten-vorbeugen',
        saetze: [
          'Pflegen Sie die Nase mit einer Nasensalbe oder einem Meerwasserspray, vor allem im Winter.',
          'Lüften Sie regelmäßig und sorgen Sie für feuchte Raumluft.',
          'Schnäuzen Sie sanft, bohren Sie nicht in der Nase und niesen Sie mit offenem Mund.',
        ],
      },
    ],
    warnung:
      'Notruf 112 oder Bereitschaftsdienst 116117, wenn es nach 20 Minuten Drücken noch blutet, sehr stark blutet, nach einem Unfall oder Schlag auf den Kopf, oder wenn Ihnen schwindelig wird und Sie blass werden.',
  },
  {
    id: 'restless-legs',
    name: 'Unruhige Beine',
    zusatz: 'Restless-Legs-Syndrom',
    gebiet: 'kopf',
    suche:
      'restless legs restless-legs-syndrom rls unruhige beine zappelbeine kribbeln in den beinen bewegungsdrang beine abends nachts nicht stillhalten schlafstörung schlafstoerung einschlafen willis-ekbom eisenmangel ferritin eisen eiseninfusion nierenschwäche nierenschwaeche dialyse schwangerschaft dopamin dopaminagonist pramipexol ropinirol rotigotin levodopa l-dopa augmentation gabapentin pregabalin opioide oxycodon antidepressiva antihistaminika metoclopramid neuroleptika wechseldusche',
    was: [
      'Beim Restless-Legs-Syndrom haben Sie in Ruhe einen starken Drang, die Beine zu bewegen. Oft kommen Kribbeln, Ziehen oder Brennen tief in den Beinen dazu.',
      'Die Beschwerden kommen vor allem abends und nachts, im Sitzen oder Liegen. Bewegung bessert sie sofort, aber nur, solange Sie sich bewegen.',
      'Viele schlafen deshalb schlecht ein, wachen nachts auf und sind am Tag müde.',
      'Unruhige Beine sind häufig, vor allem im Alter und bei Frauen. Gefährlich sind sie nicht, sie können aber sehr belasten.',
    ],
    ursachen: [
      'Oft liegt die Neigung in der Familie, dann findet sich kein anderer Grund. Die Beschwerden beginnen dann häufig schon in jüngeren Jahren.',
      'Häufig steckt ein Eisenmangel dahinter. Das Gehirn braucht Eisen, um den Botenstoff Dopamin zu bilden.',
      'Auch eine Nierenschwäche, eine Schwangerschaft und manche Medikamente lösen unruhige Beine aus oder verstärken sie: einige Mittel gegen Depression, Allergietabletten, Neuroleptika und Metoclopramid gegen Übelkeit.',
      'Alkohol, Koffein, Nikotin und Schlafmangel machen die Beschwerden oft schlimmer.',
    ],
    behandlung: [
      'Zuerst prüfen wir Ihr Blut, vor allem den Eisenspeicher (Ferritin), und Ihre Medikamente.',
      'Liegt das Ferritin unter 75 µg/l, füllen wir den Eisenspeicher auf, mit Tabletten oder einer Infusion. Das allein bessert die Beschwerden oft deutlich.',
      'Reicht das nicht, helfen Medikamente in niedriger Dosis: Gabapentin oder Pregabalin, Mittel, die wie Dopamin wirken, oder bei schweren Beschwerden Opioide.',
      'Dopamin-Mittel können nach Monaten oder Jahren die Beschwerden verstärken (Augmentation). Deshalb die Dosis nie selbst erhöhen.',
    ],
    selbst: [
      'Bewegen Sie sich regelmäßig am Tag, aber nicht zu heftig am späten Abend.',
      'Dehnen, Massieren der Waden oder eine Wechseldusche lindern akute Beschwerden.',
      'Meiden Sie abends Alkohol, Kaffee, schwarzen Tee und Nikotin.',
      'Gehen Sie zu festen Zeiten ins Bett und planen Sie bei langem Sitzen Pausen ein.',
    ],
    bilder: {
      ursachen: 'restless-legs-ursachen',
      behandlung: 'restless-legs-behandlung',
      selbst: 'restless-legs-selbst',
    },
    warnung:
      'Bitte melden, wenn die Beschwerden unter Behandlung früher am Tag beginnen, stärker werden oder in die Arme gehen. Auch bei Schwäche, Taubheit oder Schmerzen in den Beinen.',
  },
  {
    id: 'wadenkraempfe',
    name: 'Nächtliche Wadenkrämpfe',
    zusatz: 'Muskelkrampf, Crampus',
    gebiet: 'kopf',
    suche:
      'wadenkrampf wadenkrämpfe wadenkraempfe krampf in der wade muskelkrampf crampi crampus nächtliche krämpfe naechtliche kraempfe beinkrampf fußkrampf fusskrampf zehenkrampf dehnen dehnübung magnesium chinin kalium kalzium elektrolyte flüssigkeitsmangel fluessigkeitsmangel diuretika wassertabletten statine schwangerschaft diabetes polyneuropathie nierenschwäche thrombose',
    was: [
      'Bei einem Wadenkrampf zieht sich der Wadenmuskel plötzlich schmerzhaft zusammen und wird hart. Der Fuß streckt sich dabei oft nach unten.',
      'Meist kommt der Krampf nachts oder in Ruhe und dauert Sekunden bis wenige Minuten. Danach kann die Wade noch eine Weile wehtun.',
      'Fast jeder kennt das, im Alter werden Krämpfe häufiger.',
      'In den meisten Fällen sind Wadenkrämpfe harmlos, und es steckt keine Krankheit dahinter.',
    ],
    ursachen: [
      'Oft sind die Wadenmuskeln verkürzt, etwa durch viel Sitzen, wenig Dehnen oder Liegen mit gestreckten Füßen.',
      'Nach viel Sport, bei zu wenig Trinken und in der Schwangerschaft kommen Krämpfe häufiger vor.',
      'Manche Medikamente fördern Krämpfe, zum Beispiel Wassertabletten und Cholesterinsenker (Statine).',
      'Seltener stecken Diabetes, Nervenschäden, eine Nierenschwäche oder ein Mangel an Salzen im Blut wie Magnesium, Kalium oder Kalzium dahinter.',
    ],
    behandlung: [
      'Im Krampf hilft Dehnen: Ziehen Sie Zehen und Fuß kräftig zu sich heran, oder stehen Sie auf und treten Sie mit der ganzen Sohle auf.',
      'Lockern Sie danach die Wade mit leichter Massage oder Wärme.',
      'Bei häufigen Krämpfen prüfen wir Ihre Medikamente und das Blut, etwa Salze, Nieren- und Zuckerwerte.',
      'Magnesium kann man ausprobieren; bei älteren Menschen ist der Nutzen nicht belegt, in der Schwangerschaft hilft es eher. Chinin geben wir wegen seiner Nebenwirkungen nur ausnahmsweise.',
    ],
    selbst: [
      'Dehnen Sie die Waden jeden Abend vor dem Schlafengehen, zum Beispiel an der Wand, je Bein etwa eine halbe Minute.',
      'Trinken Sie über den Tag genug, wenn Ihnen wegen Herz oder Nieren keine Trinkmenge vorgegeben ist.',
      'Achten Sie darauf, dass die Bettdecke die Füße nachts nicht nach unten drückt.',
    ],
    bilder: {
      behandlung: 'wadenkraempfe-dehnen',
      selbst: 'wadenkraempfe-wand',
    },
    warnung:
      'Sofort melden bei einer einseitig geschwollenen, warmen und schmerzhaften Wade: Verdacht auf Thrombose. Bitte auch kommen bei Schwäche, Taubheit oder Muskelschwund.',
  },
];
