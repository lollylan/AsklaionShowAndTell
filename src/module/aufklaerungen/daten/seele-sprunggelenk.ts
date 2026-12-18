import type { Krankheit } from './typen';

// Panikattacken, Abhängigkeit von Schlaf- und Beruhigungsmitteln und der umgeknickte Fuß.
//
// - Panikattacke und Panikstörung: sechs frei benannte Seiten (Attacke, Teufelskreis, harmlos und
//   einmal abklären, was im Anfall hilft, Vermeiden, Behandlung). Vertieft den Überblick
//   `angststoerung` (daten/kopf.ts), ohne ihn zu wiederholen. Orientiert an der S3-Leitlinie
//   Behandlung von Angststörungen (DGPPN u. a., AWMF 051-028).
// - Medikamentenabhängigkeit: sechs frei benannte Seiten, Schwerpunkt Benzodiazepine und
//   Z-Substanzen (Zolpidem, Zopiclon), Niedrigdosis-Abhängigkeit, Folgen im Alter, langsames
//   Ausschleichen; kurz Opioide und Kopfschmerz durch Schmerzmittel-Übergebrauch (10-Tage-Regel
//   wie in `kopfschmerz` und `migraene`). Passt zu `schlafstoerung` (höchstens etwa vier Wochen),
//   `alkohol` und `stuerze`. Orientiert an der S3-Leitlinie Medikamentenbezogene Störungen
//   (DGPPN/DG-Sucht, AWMF 038-025).
// - Umknicken (Außenbandverletzung am oberen Sprunggelenk): sechs frei benannte Seiten
//   (Verletzung, PECH, Röntgen nach den Ottawa-Regeln, funktionelle Behandlung mit Orthese,
//   Gleichgewichtstraining, Vorbeugen und chronische Instabilität). Orientiert an der
//   S2k-Leitlinie Frische Außenbandruptur am oberen Sprunggelenk / Sprunggelenkdistorsion
//   (DGU/AWMF).

export const SEELE_SPRUNGGELENK: Krankheit[] = [
  {
    id: 'panikattacken',
    name: 'Panikattacken',
    zusatz: 'Panikstörung',
    gebiet: 'kopf',
    suche:
      'panik panikattacke panikattacken panikstörung panikstoerung panic angstanfall angstattacke herzrasen herzklopfen luftnot atemnot erstickungsangst schwindel kribbeln taubheit zittern schwitzen todesangst angst verrückt zu werden kontrollverlust hyperventilation hyperventilieren teufelskreis der angst erwartungsangst angst vor der angst agoraphobie platzangst vermeidung vermeiden exposition konfrontation verhaltenstherapie kognitive verhaltenstherapie kvt psychotherapie ssri snri sertralin citalopram escitalopram paroxetin venlafaxin antidepressiva benzodiazepine lorazepam tavor beruhigungsmittel diga online-programm ekg schilddrüse schilddruese atmen ausatmen',
    seiten: [
      {
        id: 'was',
        titel: 'Was ist eine Panikattacke?',
        kurz: 'Panikattacke',
        saetze: [
          'Eine Panikattacke ist eine plötzliche, sehr starke Angst, oft wie aus heiterem Himmel. Der Körper schaltet auf Alarm, als ob echte Gefahr droht.',
          'Das Herz rast, Sie bekommen schlecht Luft, schwitzen und zittern. Oft kommen Schwindel, Druck in der Brust und Kribbeln in den Händen oder um den Mund dazu.',
          'Viele haben Todesangst oder fürchten, umzufallen oder verrückt zu werden.',
          'Kommen die Attacken immer wieder und wächst die Angst vor der nächsten, spricht man von einer Panikstörung.',
        ],
      },
      {
        id: 'teufelskreis',
        titel: 'Der Teufelskreis der Angst',
        kurz: 'Teufelskreis',
        bild: 'panikattacken-teufelskreis',
        saetze: [
          'Am Anfang steht oft ein harmloses Körpergefühl: Das Herz klopft schneller, etwa nach Kaffee, auf der Treppe oder bei Stress.',
          'Der Kopf deutet es als Gefahr: „Ist das ein Herzinfarkt?“ Die Angst steigt.',
          'Angst schüttet Stresshormone aus. Das Herz schlägt noch schneller, der Atem wird hastig – und das bestätigt die Angst.',
          'So schaukelt sich der Kreis in Sekunden hoch. Wer ihn kennt, kann ihn unterbrechen: Das ist Angst, keine Gefahr.',
        ],
      },
      {
        id: 'harmlos',
        titel: 'Gefährlich ist sie nicht',
        kurz: 'Harmlos',
        bild: 'panikattacken-welle',
        saetze: [
          'So schlimm sie sich anfühlt: Eine Panikattacke schadet dem Herzen nicht. Niemand erstickt daran oder fällt tot um.',
          'Die Angst erreicht nach wenigen Minuten ihren Höhepunkt und klingt dann von selbst wieder ab.',
          'Einmal untersuchen wir Sie gründlich: das Herz mit einem EKG und Blutwerte mit der Schilddrüse. So schließen wir eine körperliche Ursache aus.',
          'Ist alles in Ordnung, dürfen Sie sich darauf verlassen. Immer neue Untersuchungen beruhigen nur kurz und halten die Angst wach.',
        ],
      },
      {
        id: 'anfall',
        titel: 'Was im Anfall hilft',
        kurz: 'Im Anfall',
        bild: 'panikattacken-atmen',
        saetze: [
          'Sagen Sie sich: Das ist eine Panikattacke. Sie ist unangenehm, aber nicht gefährlich, und sie geht vorbei.',
          'Atmen Sie ruhig durch die Nase ein und langsam durch den Mund aus. Das Ausatmen darf doppelt so lange dauern wie das Einatmen.',
          'Bleiben Sie, wo Sie sind, statt zu flüchten. So erlebt Ihr Körper: Die Angst sinkt auch ohne Flucht.',
          'Richten Sie den Blick nach außen, zum Beispiel: Zählen Sie fünf Dinge, die Sie sehen.',
        ],
      },
      {
        id: 'vermeiden',
        titel: 'Vermeiden macht die Angst größer',
        kurz: 'Vermeiden',
        bild: 'panikattacken-vermeiden',
        saetze: [
          'Viele meiden nach einer Attacke die Orte, an denen sie passiert ist: Bus, Supermarkt, Menschenmengen oder das Autofahren.',
          'Kurz fühlt sich das leichter an. Aber Sie erleben nie, dass die Angst von selbst vergeht.',
          'So wird der Alltag immer enger, und die Angst wächst. Manche trauen sich kaum noch aus dem Haus.',
          'Der Weg zurück führt Schritt für Schritt in die gefürchteten Situationen hinein, am besten mit Anleitung.',
        ],
      },
      {
        id: 'behandlung',
        titel: 'So wird behandelt',
        kurz: 'Behandlung',
        bild: 'panikattacken-behandlung',
        saetze: [
          'Am besten hilft eine Verhaltenstherapie. Dort üben Sie, sich der Angst und den Körpergefühlen zu stellen.',
          'Bei starken Beschwerden helfen bestimmte Antidepressiva, etwa Sertralin, Citalopram oder Venlafaxin. Sie machen nicht abhängig.',
          'Beruhigungsmittel wie Lorazepam wirken schnell, machen aber abhängig. Sie sind keine Dauerlösung.',
          'Bis zum Therapieplatz helfen Ausdauersport und Online-Programme auf Rezept.',
        ],
      },
    ],
    warnung:
      'Brustschmerz, Atemnot oder Lähmungen, die neu oder anders sind als sonst: sofort 112. Wenn Sie daran denken, sich etwas anzutun: Telefonseelsorge 0800 111 0 111 oder 112.',
  },

  {
    id: 'medikamentenabhaengigkeit',
    name: 'Abhängig von Schlaf- und Beruhigungsmitteln',
    zusatz: 'Medikamentenabhängigkeit',
    gebiet: 'kopf',
    suche:
      'medikamentenabhängigkeit medikamentenabhaengigkeit medikamentensucht tablettensucht medikamentenmissbrauch abhängigkeit abhaengigkeit sucht schlafmittel schlaftabletten beruhigungsmittel beruhigungstabletten benzodiazepine benzos lorazepam tavor diazepam valium oxazepam bromazepam alprazolam lormetazepam temazepam z-substanzen z-drugs zolpidem zopiclon niedrigdosisabhängigkeit niedrigdosis gewöhnung gewoehnung toleranz entzug entzugserscheinungen absetzen ausschleichen krampfanfall rebound schlaflosigkeit sturz stürze stuerze gedächtnis gedaechtnis demenz alter opioide tilidin tramadol oxycodon morphin pregabalin schmerzmittel schmerzmittelkopfschmerz medikamentenübergebrauch medikamentenuebergebrauch 10-tage-regel suchtberatung schlafhygiene',
    seiten: [
      {
        id: 'was',
        titel: 'Wenn Tabletten abhängig machen',
        kurz: 'Abhängigkeit',
        saetze: [
          'Manche Medikamente können abhängig machen, vor allem Schlaf- und Beruhigungsmittel. Dazu gehören Benzodiazepine wie Lorazepam oder Diazepam und die Schlafmittel Zolpidem und Zopiclon.',
          'Sie wirken schnell und gut, aber nur für kurze Zeit. Der Körper gewöhnt sich daran, und die Wirkung lässt nach.',
          'Lässt man sie weg, schläft man schlechter oder wird unruhig. Also nimmt man sie weiter – ein Teufelskreis.',
          'Abhängigkeit ist eine Krankheit, keine Charakterschwäche. Sie lässt sich gut behandeln.',
        ],
      },
      {
        id: 'entstehung',
        titel: 'So entsteht die Abhängigkeit',
        kurz: 'Entstehung',
        bild: 'medikamentenabhaengigkeit-wochen',
        saetze: [
          'Abhängig machen können diese Mittel schon nach wenigen Wochen täglicher Einnahme.',
          'Oft bleibt die Dosis klein, und trotzdem gelingt das Weglassen nicht mehr. Das nennt man Niedrigdosis-Abhängigkeit.',
          'Deshalb verordnen wir Schlaf- und Beruhigungsmittel möglichst nur kurz, höchstens etwa vier Wochen.',
          'Achten Sie darauf, wenn Sie die Tablette brauchen, um durch die Nacht oder den Tag zu kommen, oder immer einen Vorrat haben möchten.',
        ],
      },
      {
        id: 'folgen',
        titel: 'Folgen im Alter',
        kurz: 'Folgen',
        bild: 'medikamentenabhaengigkeit-folgen',
        saetze: [
          'Im Alter baut der Körper diese Mittel langsamer ab. Sie wirken bis in den nächsten Tag hinein.',
          'Man ist benommen und unsicher auf den Beinen. Stürze und Knochenbrüche, etwa an der Hüfte, werden häufiger.',
          'Gedächtnis und Konzentration lassen nach. Das kann wie eine beginnende Demenz aussehen.',
          'Auch die Fahrtüchtigkeit leidet. Zusammen mit Alkohol wird die Wirkung gefährlich stark.',
        ],
      },
      {
        id: 'absetzen',
        titel: 'Langsam ausschleichen',
        kurz: 'Absetzen',
        bild: 'medikamentenabhaengigkeit-ausschleichen',
        saetze: [
          'Setzen Sie diese Mittel nie plötzlich ab. Ein kalter Entzug kann Krampfanfälle und Verwirrtheit auslösen.',
          'Gemeinsam verringern wir die Dosis in kleinen Schritten, über Wochen bis Monate. Das Tempo richtet sich nach Ihnen.',
          'In dieser Zeit können Schlaf und Unruhe vorübergehend schlechter werden. Das geht vorbei.',
          'Bei hoher Dosis oder wenn Alkohol dazukommt, ist ein Entzug im Krankenhaus sicherer.',
        ],
      },
      {
        id: 'schmerzmittel',
        titel: 'Schmerzmittel und Opioide',
        kurz: 'Schmerzmittel',
        bild: 'medikamentenabhaengigkeit-kalender',
        saetze: [
          'Starke Schmerzmittel wie Tilidin, Tramadol oder Oxycodon gehören zu den Opioiden. Über lange Zeit genommen, können auch sie abhängig machen.',
          'Wir prüfen deshalb regelmäßig mit Ihnen, ob sie noch helfen und nötig sind. Auch Pregabalin kann abhängig machen.',
          'Schon einfache Mittel wie Ibuprofen oder Paracetamol können selbst Kopfschmerzen auslösen, wenn man sie zu oft nimmt.',
          'Nehmen Sie Kopfschmerzmittel deshalb an höchstens zehn Tagen im Monat.',
        ],
      },
      {
        id: 'hilfe',
        titel: 'Hilfe und Selbst tun',
        kurz: 'Hilfe',
        bild: 'medikamentenabhaengigkeit-hilfe',
        saetze: [
          'Sprechen Sie uns offen an. Wir helfen ohne Vorwurf.',
          'Für besseren Schlaf: feste Aufstehzeit, kein Mittagsschlaf, abends kein Alkohol.',
          'Gegen Schlaflosigkeit hilft eine Verhaltenstherapie, auch als Online-Programm.',
          'Suchtberatungsstellen beraten kostenlos, auch Angehörige.',
        ],
      },
    ],
    warnung:
      'Nicht plötzlich absetzen. Bei Krampfanfall, Verwirrtheit oder Trugbildern im Entzug: 112. In seelischer Not hilft die Telefonseelsorge 0800 111 0 111.',
  },

  {
    id: 'umknicken',
    name: 'Umgeknickt',
    zusatz: 'Verstauchung und Außenbandverletzung am Sprunggelenk',
    gebiet: 'bewegung',
    suche:
      'umknicken umgeknickt umgeknickter fuß fuss verstauchung verstaucht distorsion sprunggelenk sprunggelenksdistorsion supinationstrauma inversionstrauma außenband aussenband außenbandriss aussenbandriss außenbandruptur bandriss bänderriss baenderriss bänderdehnung baenderdehnung bänderzerrung zerrung knöchel knoechel außenknöchel aussenknoechel geschwollen schwellung bluterguss blauer fleck pech pause eis kühlen kuehlen compression kompression hochlagern ottawa ottawa-regeln röntgen roentgen bruch fraktur orthese aircast schiene tape tapen bandage gips sportverletzung fußball fussball basketball wackelbrett einbeinstand gleichgewicht propriozeption instabilität instabilitaet chronische instabilität wackelig ibuprofen diclofenac thrombose',
    seiten: [
      {
        id: 'was',
        titel: 'Umgeknickt – was ist passiert?',
        kurz: 'Verletzung',
        saetze: [
          'Beim Umknicken kippt der Fuß nach innen weg. Dabei werden die Außenbänder am Knöchel gezerrt oder reißen ein.',
          'Der Knöchel schwillt an und tut weh, oft kommt ein Bluterguss dazu. Das Auftreten fällt schwer.',
          'Es ist eine der häufigsten Sportverletzungen. Meist heilt sie ohne Operation gut aus.',
          'Wichtig ist, einen Knochenbruch zu erkennen und das Gelenk danach wieder stabil zu machen.',
        ],
      },
      {
        id: 'sofort',
        titel: 'Sofort: PECH',
        kurz: 'PECH',
        bild: 'umknicken-pech',
        saetze: [
          'P wie Pause: Hören Sie sofort mit dem Sport auf und setzen Sie sich.',
          'E wie Eis: Kühlen Sie immer wieder etwa fünfzehn Minuten lang, mit Eis oder Kühlpack im Tuch, nie direkt auf der Haut.',
          'C wie Compression: Ein elastischer Verband drückt leicht und bremst die Schwellung.',
          'H wie Hochlagern: Legen Sie den Fuß höher als die Hüfte.',
        ],
      },
      {
        id: 'roentgen',
        titel: 'Muss geröntgt werden?',
        kurz: 'Röntgen',
        bild: 'umknicken-roentgen',
        saetze: [
          'Nicht jeder umgeknickte Fuß muss geröntgt werden. Ein paar einfache Prüfungen helfen bei der Entscheidung.',
          'Geröntgt wird, wenn Sie direkt danach und bei uns keine vier Schritte gehen können.',
          'Oder wenn es auf Druck an der Spitze oder Hinterkante eines Knöchels deutlich weh tut.',
          'Auch Druckschmerz am Fußaußenrand oder an der Fußinnenseite spricht für ein Röntgenbild. Sonst ist ein Bruch sehr unwahrscheinlich.',
        ],
      },
      {
        id: 'behandlung',
        titel: 'So wird behandelt',
        kurz: 'Behandlung',
        bild: 'umknicken-behandlung',
        saetze: [
          'Meist reicht eine Schiene, die Orthese. Sie stützt den Knöchel seitlich, Sie können damit aber gehen. Ein Gips ist selten nötig.',
          'Tragen Sie die Orthese meist etwa sechs Wochen. So lange brauchen die Bänder, um fest zu verheilen.',
          'Belasten Sie den Fuß, so weit es die Schmerzen zulassen. Frühe Bewegung lässt die Bänder besser heilen als Ruhigstellen.',
          'Gegen Schmerzen helfen für kurze Zeit Ibuprofen oder Diclofenac. Eine Operation braucht es nur selten.',
        ],
      },
      {
        id: 'uebungen',
        titel: 'Gleichgewicht trainieren',
        kurz: 'Übungen',
        bild: 'umknicken-uebungen',
        saetze: [
          'Nach dem Umknicken ist nicht nur das Band geschwächt. Auch das Gespür des Fußes für seine Lage ist gestört.',
          'Üben Sie deshalb früh das Gleichgewicht: auf einem Bein stehen, erst mit offenen, später mit geschlossenen Augen.',
          'Danach geht es auf weichem Untergrund weiter, etwa auf einem Kissen oder Wackelbrett. Zehenstand kräftigt die Wade.',
          'Oft verordnen wir dazu Physiotherapie.',
        ],
      },
      {
        id: 'vorbeugen',
        titel: 'Damit es nicht wieder passiert',
        kurz: 'Vorbeugen',
        bild: 'umknicken-instabil',
        saetze: [
          'Bleiben Sie bei den Übungen, auch wenn es nicht mehr weh tut.',
          'Steigen Sie langsam wieder in den Sport ein. Anfangs schützt eine Orthese oder ein Tape.',
          'Knickt der Fuß immer wieder um oder fühlt er sich wackelig an, sprechen Sie uns an.',
          'Dann kann eine bleibende Lockerung der Bänder dahinterstecken.',
        ],
      },
    ],
    warnung:
      'Bitte rasch kommen, wenn Sie nicht auftreten können, der Fuß schief steht, taub oder kalt wird oder die Schmerzen stark zunehmen. Bei Wadenschmerz und geschwollenem Bein: an eine Thrombose denken.',
  },
];
