import type { Krankheit } from './typen';

// Weitere Themen rund ums Gesundheitswesen, allgemein gehalten und nicht praxisspezifisch:
// Heilmittelverordnung (Physiotherapie, Ergotherapie, Logopädie: Rezept, Fristen, Zuzahlung),
// bundeseinheitlicher Medikationsplan, E-Rezept und elektronische Patientenakte,
// strukturierte Behandlungsprogramme (DMP) und Organspende.
//
// Stand Dezember 2026. Grundlagen: Heilmittel-Richtlinie des Gemeinsamen Bundesausschusses und
// Angaben der Kassenärztlichen Bundesvereinigung (Fristen, Zuzahlung 15 Euro je Verordnung ab
// 1. Januar 2027), § 31a SGB V (Medikationsplan; in der ePA ab Januar 2027), Angaben von
// Bundesgesundheitsministerium und KBV zu E-Rezept und ePA, DMP-Anforderungen-Richtlinie des
// G-BA, Transplantationsgesetz und Angaben der Bundesregierung (Widerspruchsregelung ab
// 1. Januar 2030, bis dahin Entscheidungslösung).

export const VERSORGUNG_WEITERE: Krankheit[] = [
  {
    id: 'heilmittelverordnung',
    name: 'Physiotherapie und Co. auf Rezept',
    zusatz: 'Heilmittelverordnung',
    gebiet: 'versorgung',
    suche:
      'heilmittel heilmittelverordnung heilmittelrezept rezept verordnung physiotherapie physio krankengymnastik kg manuelle therapie mt lymphdrainage massage waermetherapie fango ergotherapie ergo logopaedie logopädie sprachtherapie stimmtherapie schlucktherapie podologie fusspflege ernaehrungstherapie muster 13 frist 28 tage 14 tage dringlich dringlicher behandlungsbedarf verfallen unterbrechung zuzahlung 10 prozent 15 euro 10 euro befreiung belastungsgrenze blankoverordnung folgeverordnung langfristiger heilmittelbedarf besonderer verordnungsbedarf heilmittelkatalog hausbesuch budget',
    seiten: [
      {
        id: 'was',
        titel: 'Was sind Heilmittel?',
        kurz: 'Heilmittel',
        saetze: [
          'Heilmittel sind Behandlungen, die Therapeutinnen und Therapeuten mit Ihnen durchführen. Am bekanntesten ist die Physiotherapie, etwa Krankengymnastik, manuelle Therapie oder Lymphdrainage.',
          'Dazu gehören auch Ergotherapie, die Stimm-, Sprech-, Sprach- und Schlucktherapie, oft Logopädie genannt, die medizinische Fußbehandlung, also Podologie, und die Ernährungstherapie.',
          'Die Krankenkasse zahlt ein Heilmittel nur mit ärztlicher Verordnung. Welche Behandlung bei welcher Erkrankung möglich ist, steht im Heilmittelkatalog.',
          'Nicht verwechseln: Hilfsmittel sind Gegenstände wie Bandagen, Einlagen oder ein Rollator. Dafür gibt es ein eigenes Rezept.',
        ],
      },
      {
        id: 'rezept',
        titel: 'Was steht auf dem Rezept?',
        kurz: 'Rezept',
        bild: 'heilmittelverordnung-rezept',
        saetze: [
          'Auf der Verordnung stehen die Diagnose, das Heilmittel, die Zahl der Behandlungen und wie oft in der Woche Sie hingehen sollen.',
          'Können Sie die Wohnung aus medizinischen Gründen nicht verlassen, kreuzen wir Hausbesuch an. Eilt es, kreuzen wir dringlichen Behandlungsbedarf an.',
          'Mit dem Rezept suchen Sie sich selbst eine zugelassene Therapiepraxis aus. Sie haben die freie Wahl.',
          'Bei einigen Erkrankungen gibt es die Blankoverordnung, zum Beispiel bei bestimmten Schulterbeschwerden in der Physiotherapie. Dann steht nur die Diagnose auf dem Rezept; Art, Zahl und Häufigkeit der Behandlungen legt die Therapiepraxis fest.',
        ],
      },
      {
        id: 'fristen',
        titel: 'Diese Fristen gelten',
        kurz: 'Fristen',
        bild: 'heilmittelverordnung-fristen',
        saetze: [
          'Die Behandlung muss innerhalb von 28 Tagen nach dem Ausstellen beginnen. Ist dringlicher Behandlungsbedarf angekreuzt, sind es 14 Tage.',
          'Danach verfällt das Rezept, und Sie brauchen ein neues. Rufen Sie deshalb am besten noch am selben Tag in einer Therapiepraxis an.',
          'Zwischen zwei Terminen sollen in der Regel nicht mehr als 14 Tage liegen. Bei Urlaub oder Krankheit sprechen Sie das vorher mit der Therapiepraxis ab.',
          'Eine Blankoverordnung gilt 16 Wochen ab dem Ausstellen. Auch hier muss die Behandlung innerhalb von 28 Tagen beginnen.',
        ],
      },
      {
        id: 'kosten',
        titel: 'Was zahlen Sie dazu?',
        kurz: 'Zuzahlung',
        bild: 'heilmittelverordnung-zuzahlung',
        saetze: [
          'Gesetzlich Versicherte zahlen 10 Prozent der Behandlungskosten und dazu einen festen Betrag je Verordnung. Ab dem 1. Januar 2027 sind das 15 Euro, bis dahin 10 Euro.',
          'Die Zuzahlung geht an die Therapiepraxis. Lassen Sie sich eine Quittung geben und heben Sie sie auf.',
          'Kinder und Jugendliche unter 18 Jahren zahlen nichts dazu.',
          'Im Jahr müssen Sie insgesamt höchstens 2 Prozent Ihrer Bruttoeinnahmen zuzahlen, mit einer schweren chronischen Erkrankung 1 Prozent. Ist die Grenze erreicht, befreit Sie die Krankenkasse auf Antrag für den Rest des Jahres.',
        ],
      },
      {
        id: 'laenger',
        titel: 'Wenn es länger dauert',
        kurz: 'Länger',
        saetze: [
          'Reicht ein Rezept nicht, können wir ein weiteres ausstellen. Vorher schauen wir gemeinsam, was die Behandlung gebracht hat und ob sie weiter nötig ist.',
          'Für jede Erkrankung nennt der Heilmittelkatalog eine Menge an Behandlungen, mit der das Ziel meist erreicht ist. Mehr ist möglich, wenn es medizinisch begründet ist.',
          'Bei schweren, dauerhaften Erkrankungen, etwa nach einem Schlaganfall oder bei Multipler Sklerose, gibt es Sonderregeln. Dann sind Rezepte für bis zu zwölf Wochen möglich.',
          'Wir dürfen Heilmittel nur verordnen, wenn sie notwendig und wirtschaftlich sind. Nicht jeder Wunsch nach Massage oder Wärme lässt sich deshalb auf Kassenrezept erfüllen.',
        ],
      },
      {
        id: 'selbst',
        titel: 'Das können Sie selbst tun',
        kurz: 'Selbst tun',
        saetze: [
          'Kümmern Sie sich gleich um einen Termin. Ist eine Praxis voll, fragen Sie bei weiteren nach oder lassen Sie sich auf die Warteliste setzen.',
          'Machen Sie die Übungen, die Sie gezeigt bekommen, auch zu Hause. Die Termine allein reichen meist nicht.',
          'Sagen Sie Termine rechtzeitig ab. Sonst kann die Therapiepraxis Ihnen den Ausfall in Rechnung stellen.',
          'Erzählen Sie uns beim nächsten Besuch, was geholfen hat und was nicht.',
        ],
      },
    ],
    warnung:
      'Das Rezept verfällt, wenn die Behandlung nicht innerhalb von 28 Tagen beginnt, bei dringlichem Bedarf innerhalb von 14 Tagen. Werden die Schmerzen unter der Behandlung deutlich stärker oder kommen Taubheit oder Lähmungen dazu, melden Sie sich bitte gleich.',
  },
  {
    id: 'medikationsplan',
    name: 'Medikationsplan',
    zusatz: 'Bundeseinheitlicher Medikationsplan',
    gebiet: 'versorgung',
    suche:
      'medikationsplan medikamentenplan bundeseinheitlicher medikationsplan bmp emp elektronischer medikationsplan tablettenplan einnahmeplan medikamentenliste medikationsliste eml arzneimittel tabletten wirkstoff handelsname staerke dosierung morgens mittags abends zur nacht 1-0-1 barcode qr code anspruch drei medikamente 28 tage paragraf 31a sgb v polypharmazie wechselwirkung nebenwirkung selbstmedikation rezeptfrei johanniskraut apotheke krankenhaus entlassung epa patientenakte',
    seiten: [
      {
        id: 'was',
        titel: 'Wozu ein Medikationsplan?',
        kurz: 'Wozu?',
        saetze: [
          'Der Medikationsplan ist eine Liste aller Medikamente, die Sie nehmen, mit Dosis, Zeitpunkt und Grund. Er sieht in ganz Deutschland gleich aus.',
          'Mit dem Plan wissen Sie selbst jederzeit, was Sie wann nehmen sollen. Das hilft besonders, wenn Packungen wechseln oder etwas Neues dazukommt.',
          'Alle, die Sie behandeln, sehen auf einen Blick, was Sie schon bekommen. So fallen Doppelverordnungen und Mittel auf, die sich nicht vertragen.',
          'Im Notfall und im Krankenhaus spart der Plan wertvolle Zeit.',
        ],
      },
      {
        id: 'anspruch',
        titel: 'Wer bekommt einen Plan?',
        kurz: 'Anspruch',
        saetze: [
          'Als gesetzlich Versicherte haben Sie Anspruch auf einen Medikationsplan, wenn Sie mindestens drei verordnete Medikamente gleichzeitig über mindestens 28 Tage anwenden.',
          'Gezählt werden Mittel, die im ganzen Körper wirken, zum Beispiel Tabletten, Spritzen oder Wirkstoffpflaster.',
          'Meist erstellt die Hausarztpraxis den Plan, weil dort alles zusammenläuft. Fachärztinnen, Fachärzte und die Apotheke ergänzen ihn.',
          'Der Plan kostet Sie nichts. Fragen Sie danach, wenn Sie noch keinen haben.',
        ],
      },
      {
        id: 'lesen',
        titel: 'So lesen Sie den Plan',
        kurz: 'Lesen',
        bild: 'medikationsplan-lesen',
        saetze: [
          'Jede Zeile ist ein Medikament. Vorn steht der Wirkstoff, daneben der Name auf der Packung, die Stärke und die Form, etwa Tablette oder Tropfen.',
          'In der Mitte stehen vier Spalten: morgens, mittags, abends und zur Nacht. Die Zahl sagt, wie viel Sie jeweils nehmen. 1 – 0 – 1 – 0 heißt also: morgens eine, abends eine.',
          'Rechts stehen Hinweise, zum Beispiel vor dem Essen, und der Grund, etwa Blutdruck.',
          'Bekommen Sie in der Apotheke eine Packung mit anderem Namen, vergleichen Sie den Wirkstoff. Er bleibt derselbe.',
        ],
      },
      {
        id: 'aktuell',
        titel: 'Den Plan aktuell halten',
        kurz: 'Aktuell halten',
        bild: 'medikationsplan-aktuell',
        saetze: [
          'Ein Plan hilft nur, wenn er stimmt. Nehmen Sie ihn zu jedem Arztbesuch, in die Apotheke und ins Krankenhaus mit.',
          'Der Code auf dem Ausdruck enthält den ganzen Plan. Praxen und Apotheken können ihn einlesen und müssen nichts abtippen.',
          'Lassen Sie auch eintragen, was Sie ohne Rezept kaufen: Schmerzmittel, pflanzliche Mittel wie Johanniskraut, Vitamine und Mineralstoffe.',
          'Hat sich etwas geändert, lassen Sie sich einen neuen Ausdruck geben und werfen Sie den alten weg.',
        ],
      },
      {
        id: 'digital',
        titel: 'Der Plan in der Patientenakte',
        kurz: 'Digital',
        saetze: [
          'Ab Januar 2027 zieht der Medikationsplan Schritt für Schritt in die elektronische Patientenakte um. Praxen und Apotheken pflegen ihn dort gemeinsam.',
          'Sie können ihn in der App Ihrer Krankenkasse ansehen. Einen Ausdruck auf Papier bekommen Sie in der Praxis weiterhin.',
          'Die Medikationsliste in der Akte ist etwas anderes: Sie entsteht von selbst aus Ihren E-Rezepten und zeigt, was verordnet und abgegeben wurde.',
          'Der digitale Plan ist für Sie freiwillig.',
        ],
      },
      {
        id: 'selbst',
        titel: 'Das können Sie selbst tun',
        kurz: 'Selbst tun',
        saetze: [
          'Tragen Sie den Plan bei sich, zum Beispiel im Geldbeutel, oder machen Sie ein Foto mit dem Handy.',
          'Nehmen Sie Ihre Medikamente so, wie es im Plan steht. Passt etwas nicht, etwa weil Sie ein Mittel schlecht vertragen, sprechen Sie mit uns.',
          'Bringen Sie von Zeit zu Zeit alle Packungen mit, auch die selbst gekauften. Dann gleichen wir sie mit dem Plan ab.',
          'Sagen Sie Bescheid, wenn eine andere Praxis oder das Krankenhaus etwas geändert hat.',
        ],
      },
    ],
    warnung:
      'Setzen Sie kein Medikament auf eigene Faust ab und ändern Sie keine Dosis ohne Rücksprache. Neuer Schwindel, Stürze, Verwirrtheit, Blutungen oder Hautausschlag nach einem neuen Medikament: bitte melden. Bei Atemnot, Schwellung im Gesicht oder Bewusstlosigkeit sofort 112.',
  },
  {
    id: 'e-rezept-und-epa',
    name: 'E-Rezept und elektronische Patientenakte',
    zusatz: 'ePA',
    gebiet: 'versorgung',
    suche:
      'e-rezept erezept elektronisches rezept rezept einloesen einlösen gesundheitskarte versichertenkarte egk karte stecken app e-rezept-app krankenkassen-app ausdruck rezeptcode qr code token apotheke online-apotheke versandapotheke folgerezept wiederholungsrezept 28 tage gueltigkeit epa elektronische patientenakte patientenakte fuer alle opt-out widerspruch widersprechen ombudsstelle zugriff 90 tage drei tage medikationsliste befunde arztbrief laborbefund abrechnungsdaten verbergen loeschen datenschutz gesundheitsid pin nfc telematik',
    seiten: [
      {
        id: 'erezept',
        titel: 'Das E-Rezept',
        kurz: 'E-Rezept',
        saetze: [
          'Verschreibungspflichtige Medikamente bekommen gesetzlich Versicherte als E-Rezept. Es wird nicht mehr gedruckt, sondern sicher auf einem zentralen Server gespeichert.',
          'Die Apotheke ruft Ihr Rezept von dort ab. Dafür brauchen Sie Ihre Gesundheitskarte, eine App oder einen Ausdruck mit Code.',
          'Für ein Folgerezept müssen Sie oft nicht eigens in die Praxis kommen. Es liegt nach der Bestellung bereit, sobald es unterschrieben ist.',
          'Einige Verordnungen gibt es weiter auf Papier, etwa Rezepte für starke Schmerzmittel, die unter das Betäubungsmittelgesetz fallen.',
        ],
      },
      {
        id: 'einloesen',
        titel: 'So lösen Sie das Rezept ein',
        kurz: 'Einlösen',
        bild: 'e-rezept-und-epa-einloesen',
        saetze: [
          'Am einfachsten stecken Sie in der Apotheke Ihre Gesundheitskarte in das Lesegerät. Eine PIN brauchen Sie dafür nicht.',
          'Mit der E-Rezept-App oder der App Ihrer Krankenkasse sehen Sie Ihre Rezepte und können sie einer Apotheke schicken, auch einer Versandapotheke.',
          'Auf Wunsch bekommen Sie in der Praxis einen Ausdruck mit Code, den die Apotheke einscannt.',
          'Angehörige können das Rezept mit Ihrer Karte oder dem Ausdruck für Sie abholen. Lösen Sie es bald ein: Die Krankenkasse zahlt in der Regel nur innerhalb von 28 Tagen.',
        ],
      },
      {
        id: 'epa',
        titel: 'Die elektronische Patientenakte',
        kurz: 'Patientenakte',
        bild: 'e-rezept-und-epa-akte',
        saetze: [
          'Die elektronische Patientenakte, kurz ePA, ist ein digitaler Ordner für Ihre Gesundheitsdaten. Die Krankenkasse legt sie für alle Versicherten an, die nicht widersprochen haben.',
          'Praxen und Krankenhäuser stellen Befunde aus der aktuellen Behandlung ein: Arztbriefe, Laborwerte, Berichte von Untersuchungen und Operationen.',
          'Aus Ihren E-Rezepten entsteht von selbst eine Liste Ihrer Medikamente.',
          'So liegt Wichtiges an einem Ort, auch wenn Sie die Praxis wechseln oder ins Krankenhaus müssen. Ihre Krankenkasse kann die Befunde in der Akte nicht lesen.',
        ],
      },
      {
        id: 'zugriff',
        titel: 'Wer darf hineinsehen?',
        kurz: 'Zugriff',
        bild: 'e-rezept-und-epa-zugriff',
        saetze: [
          'Stecken Sie Ihre Gesundheitskarte in einer Praxis oder Klinik, darf diese 90 Tage lang in Ihre Akte schauen und Befunde einstellen. In der Apotheke sind es 3 Tage.',
          'In der App Ihrer Krankenkasse können Sie diese Zeit verkürzen oder verlängern und einzelne Praxen ganz sperren.',
          'Sie können dort auch Dokumente verbergen oder löschen. Gelöschtes lässt sich nicht zurückholen.',
          'Ohne Smartphone hilft Ihnen die Ombudsstelle Ihrer Krankenkasse.',
        ],
      },
      {
        id: 'widerspruch',
        titel: 'Sie entscheiden',
        kurz: 'Widerspruch',
        saetze: [
          'Die Patientenakte ist freiwillig. Wollen Sie gar keine, widersprechen Sie bei Ihrer Krankenkasse. Die Akte wird dann mit allen Daten gelöscht.',
          'Sie können auch nur einzelnen Dingen widersprechen, etwa der Medikamentenliste oder der Nutzung Ihrer Daten für die Forschung.',
          'Soll ein bestimmter Befund nicht in die Akte, sagen Sie es in der Praxis. Bei psychischen Erkrankungen, sexuell übertragbaren Infektionen und Schwangerschaftsabbrüchen weisen wir Sie eigens auf dieses Recht hin.',
          'Ergebnisse von Gentests kommen nur mit Ihrer ausdrücklichen Einwilligung hinein. Ihre Behandlung bleibt dieselbe, wie auch immer Sie sich entscheiden.',
        ],
      },
      {
        id: 'selbst',
        titel: 'Das können Sie selbst tun',
        kurz: 'Selbst tun',
        saetze: [
          'Haben Sie Ihre Gesundheitskarte immer dabei, in der Praxis und in der Apotheke.',
          'Richten Sie die App Ihrer Krankenkasse ein, wenn Sie Ihre Akte selbst ansehen und verwalten möchten. Die Krankenkasse hilft bei der Anmeldung.',
          'Ältere Befunde auf Papier können Sie selbst hochladen oder von der Krankenkasse einscannen lassen.',
          'Sagen Sie uns, wenn ein wichtiger Befund in der Akte fehlt oder etwas nicht stimmt.',
        ],
      },
    ],
    warnung:
      'Geht Ihre Gesundheitskarte verloren, lassen Sie sie sofort bei der Krankenkasse sperren – in der Apotheke lassen sich Rezepte damit ohne PIN einlösen. Geben Sie PIN und Zugangsdaten nie am Telefon, per E-Mail oder SMS heraus.',
  },
  {
    id: 'dmp',
    name: 'Behandlungsprogramm für chronisch Kranke',
    zusatz: 'DMP',
    gebiet: 'versorgung',
    suche:
      'dmp disease management programm disease-management-programm strukturiertes behandlungsprogramm chronikerprogramm chroniker chronisch krank einschreiben einschreibung teilnahmeerklaerung diabetes typ 1 typ 2 zucker koronare herzkrankheit khk asthma copd brustkrebs osteoporose rheumatoide arthritis rheuma herzinsuffizienz herzschwaeche rueckenschmerz depression adipositas schulung patientenschulung kontrolle quartal vierteljaehrlich halbjaehrlich dokumentation koordinierender arzt hausarzt krankenkasse bonus ausschreibung',
    seiten: [
      {
        id: 'was',
        titel: 'Was ist ein DMP?',
        kurz: 'DMP',
        saetze: [
          'DMP steht für Disease-Management-Programm. Auf Deutsch: ein strukturiertes Behandlungsprogramm der gesetzlichen Krankenkassen für Menschen mit einer chronischen Krankheit.',
          'Das Programm gibt einen festen Rahmen: regelmäßige Kontrollen, vereinbarte Ziele, Schulungen und eine Behandlung nach dem aktuellen Stand des Wissens.',
          'So fallen Verschlechterungen früh auf, und Folgeschäden und Krankenhausaufenthalte lassen sich oft vermeiden.',
          'Die Teilnahme ist freiwillig und kostet Sie nichts.',
        ],
      },
      {
        id: 'krankheiten',
        titel: 'Für welche Krankheiten?',
        kurz: 'Krankheiten',
        bild: 'dmp-krankheiten',
        saetze: [
          'Seit vielen Jahren gibt es Programme für Diabetes Typ 1 und Typ 2, die koronare Herzkrankheit, Asthma, COPD und Brustkrebs.',
          'Für Osteoporose und rheumatoide Arthritis gibt es Programme je nach Region und Krankenkasse.',
          'Für Herzschwäche, chronischen Rückenschmerz, Depression und starkes Übergewicht sind Programme beschlossen. Mitmachen konnte man dort Mitte 2026 aber noch nicht.',
          'Haben Sie mehrere dieser Krankheiten, können Sie an mehreren Programmen teilnehmen. Ob es bei Ihnen eines gibt, wissen wir oder Ihre Krankenkasse.',
        ],
      },
      {
        id: 'ablauf',
        titel: 'So läuft es ab',
        kurz: 'Ablauf',
        bild: 'dmp-ablauf',
        saetze: [
          'Zuerst bestätigen wir die Diagnose. Dann unterschreiben Sie die Teilnahmeerklärung, und wir melden Sie bei Ihrer Krankenkasse an.',
          'Eine Praxis koordiniert Ihre Behandlung, meist die Hausarztpraxis. Dort kommen Sie alle drei oder alle sechs Monate zur Kontrolle.',
          'Bei jedem Termin schauen wir nach festen Punkten, bei Diabetes zum Beispiel nach Blutzucker, Blutdruck und Füßen. Gemeinsam legen wir Ihre Ziele fest.',
          'Wenn nötig, überweisen wir Sie gezielt weiter, etwa zur Augenuntersuchung. Die Ergebnisse der Kontrollen gehen an eine Datenstelle und an Ihre Krankenkasse.',
        ],
      },
      {
        id: 'schulung',
        titel: 'Schulungen gehören dazu',
        kurz: 'Schulung',
        saetze: [
          'In einer Schulung lernen Sie in einer kleinen Gruppe, mit Ihrer Krankheit im Alltag umzugehen.',
          'Es geht zum Beispiel um Ernährung und Bewegung, um das richtige Inhalieren, das Messen von Blutzucker oder Blutdruck und darum, was im Notfall zu tun ist.',
          'Wer seine Krankheit versteht, kommt besser mit ihr zurecht und braucht seltener das Krankenhaus.',
          'Die Kosten der Schulung trägt die Krankenkasse.',
        ],
      },
      {
        id: 'regeln',
        titel: 'Freiwillig, aber verbindlich',
        kurz: 'Mitmachen',
        saetze: [
          'Das Programm lebt davon, dass Sie mitmachen. Kommen Sie zu den vereinbarten Kontrollen, auch wenn es Ihnen gerade gut geht.',
          'Fehlen zwei Kontrollen hintereinander oder lassen Sie zwei empfohlene Schulungen innerhalb von zwölf Monaten ohne Grund aus, beendet die Krankenkasse Ihre Teilnahme. Sie können sich später wieder einschreiben.',
          'Bringen Sie zu den Terminen Ihre eigenen Messwerte, Ihren Medikationsplan und Ihre Fragen mit.',
          'Sie können die Teilnahme jederzeit bei Ihrer Krankenkasse beenden. Manche Krankenkassen belohnen das Mitmachen mit einem Bonus; fragen Sie dort nach.',
        ],
      },
    ],
    warnung:
      'Das Programm ersetzt nicht den Termin zwischendurch. Geht es Ihnen schlechter, warten Sie nicht bis zur nächsten Kontrolle, sondern melden Sie sich. Bei Brustschmerz, schwerer Atemnot oder Lähmungen sofort 112.',
  },
  {
    id: 'organspende',
    name: 'Organspende',
    zusatz: 'Ausweis, Register, Entscheidung',
    gebiet: 'versorgung',
    suche:
      'organspende organspender organspendeausweis ausweis spenderausweis organspende-register organspenderegister register bfarm entscheidung entscheidungsloesung widerspruchsloesung widerspruchsregelung widerspruch 2030 transplantation transplantationsgesetz tpg hirntod irreversibler hirnfunktionsausfall gewebespende hornhaut niere leber herz lunge bauchspeicheldruese darm warteliste angehoerige lebendspende nierenspende patientenverfuegung infotelefon altersgrenze online-ausweis',
    seiten: [
      {
        id: 'was',
        titel: 'Worum geht es?',
        kurz: 'Organspende',
        saetze: [
          'Bei einer Organspende werden nach dem Tod Organe entnommen und schwer kranken Menschen eingesetzt. Für viele ist das die einzige Chance zu überleben.',
          'Gespendet werden können Herz, Lunge, Leber, Nieren, Bauchspeicheldrüse und Darm. Dazu kommen Gewebe wie die Hornhaut der Augen, Herzklappen oder Haut.',
          'In Deutschland warten mehr als 8.000 Menschen auf ein Organ, die meisten auf eine Niere. Es gibt viel weniger Spenden, als gebraucht werden.',
          'Ob Sie spenden möchten, ist allein Ihre Entscheidung. Jede Entscheidung ist in Ordnung – wichtig ist, dass Sie eine treffen und sie bekannt ist.',
        ],
      },
      {
        id: 'entscheidung',
        titel: 'Ihre Möglichkeiten',
        kurz: 'Entscheidung',
        bild: 'organspende-entscheidung',
        saetze: [
          'Sie können Ja sagen, also der Spende von Organen und Gewebe zustimmen.',
          'Sie können Ihr Ja einschränken: nur bestimmte Organe spenden oder einzelne ausnehmen.',
          'Sie können Nein sagen, also der Spende widersprechen.',
          'Oder Sie benennen eine Person Ihres Vertrauens, die nach Ihrem Tod für Sie entscheiden soll. Sprechen Sie vorher mit ihr.',
        ],
      },
      {
        id: 'festhalten',
        titel: 'So halten Sie es fest',
        kurz: 'Ausweis, Register',
        bild: 'organspende-festhalten',
        saetze: [
          'Im Organspendeausweis kreuzen Sie Ihre Entscheidung an und unterschreiben. Er kostet nichts und wird nirgends gemeldet; tragen Sie ihn bei Ihren Papieren.',
          'Im Organspende-Register tragen Sie Ihre Entscheidung online ein, unter organspende-register.de. Das geht ab 16 Jahren, kostet nichts und braucht die Online-Funktion des Personalausweises.',
          'Auch in der Patientenverfügung können Sie Ihre Entscheidung festhalten.',
          'Sie können Ihre Entscheidung jederzeit ändern; es gilt die zuletzt abgegebene Erklärung. Sagen Sie auch Ihren Angehörigen, was Sie möchten.',
        ],
      },
      {
        id: 'recht',
        titel: 'Was gilt heute, was ab 2030?',
        kurz: 'Rechtslage',
        bild: 'organspende-recht',
        saetze: [
          'Bis Ende 2029 gilt: Organe dürfen nur entnommen werden, wenn Sie zu Lebzeiten zugestimmt haben. Ist nichts bekannt, entscheiden die nächsten Angehörigen nach Ihrem vermuteten Willen.',
          'Ab dem 1. Januar 2030 gilt die Widerspruchsregelung: Erwachsene, die nichts erklärt haben, kommen dann grundsätzlich als Spender infrage. Wer das nicht möchte, widerspricht.',
          'Niemand wird zur Spende verpflichtet. Ein Widerspruch schließt die Entnahme aus.',
          'Für unter 18-Jährige gilt die neue Regelung nicht. Jugendliche können ab 14 Jahren selbst widersprechen und ab 16 Jahren selbst zustimmen.',
        ],
      },
      {
        id: 'ablauf',
        titel: 'Wann ist eine Spende möglich?',
        kurz: 'Ablauf',
        saetze: [
          'Voraussetzung ist der Hirntod: Das gesamte Gehirn ist endgültig und unumkehrbar ausgefallen. Das kommt nur auf der Intensivstation vor.',
          'Zwei erfahrene Ärztinnen oder Ärzte stellen den Hirntod unabhängig voneinander fest. Sie dürfen mit der Entnahme und der Transplantation nichts zu tun haben.',
          'Bis zur Entnahme halten Maschinen Atmung und Kreislauf aufrecht, damit die Organe durchblutet bleiben. Danach können sich die Angehörigen in Ruhe verabschieden.',
          'Eine feste Altersgrenze gibt es nicht; es zählt der Zustand der Organe. Auch mit Vorerkrankungen ist eine Spende oft möglich, das prüfen die Ärzte im Einzelfall.',
        ],
      },
      {
        id: 'fragen',
        titel: 'Fragen und Hilfe',
        kurz: 'Fragen',
        saetze: [
          'Fragen beantwortet das kostenlose Infotelefon Organspende: 0800 90 40 400, Montag bis Freitag von 9 bis 18 Uhr.',
          'Haben Sie eine Patientenverfügung, sollte sie zu Ihrer Entscheidung passen. Wer spenden möchte, sollte dort für kurze Zeit eine Behandlung auf der Intensivstation erlauben.',
          'Eine Niere oder ein Teil der Leber kann auch zu Lebzeiten gespendet werden. Dafür gelten eigene, strenge Regeln.',
          'Wir sprechen gern mit Ihnen darüber. Ihre Behandlung hängt nicht davon ab, wie Sie sich entscheiden.',
        ],
      },
    ],
    warnung:
      'Ab dem 1. Januar 2030 gilt die Widerspruchsregelung: Wer als Erwachsener keine Organe spenden möchte, muss das dann erklären. Halten Sie Ihre Entscheidung am besten schon jetzt im Ausweis oder im Register fest und sagen Sie sie Ihren Angehörigen.',
  },
];
