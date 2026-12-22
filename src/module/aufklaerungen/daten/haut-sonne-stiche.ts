import type { Krankheit } from './typen';

// Haut: Sonne, Stiche und Bisse.
//
// - Sonnenbrand und Sonnenallergie: Sonnenbrand erkennen und behandeln, die polymorphe
//   Lichtdermatose („Sonnenallergie“) und der Sonnenschutz. Angaben zum Schutz (ab UV-Index 3,
//   Lichtschutzfaktor mindestens 30, Menge, Nachcremen) nach dem Bundesamt für Strahlenschutz.
// - Insektenstiche und Bettwanzen: Mücken, Bremsen, Flöhe und Bettwanzen. Die Allergie gegen
//   Bienen und Wespen (insektenstich-allergie) und der Zeckenstich (zeckenstich) haben eigene
//   Einträge und werden hier nur abgegrenzt. Bettwanzen nach dem Ratgeber des Umweltbundesamts.
//   Fotos von Bettwanze und Stichen stehen in ../bildgebung.json (insektenstiche).
// - Tierbiss: Biss von Hund, Katze oder Mensch – Wunde spülen, immer zeigen, vorbeugendes
//   Antibiotikum bei Risikowunden, Tetanus, Tollwut (RKI-Ratgeber Tollwut, Stand Februar 2026;
//   Übersicht „Tier- und Menschenbissverletzungen“, Deutsches Ärzteblatt 2015). Die allgemeine
//   Wundversorgung steht im Eintrag wunden.

export const HAUT_SONNE_STICHE: Krankheit[] = [
  {
    id: 'sonnenbrand',
    name: 'Sonnenbrand und Sonnenallergie',
    zusatz: 'UV-Schaden, polymorphe Lichtdermatose, Sonnenschutz',
    gebiet: 'haut',
    suche:
      'sonnenbrand sonnenallergie sonne sonnenschutz sonnencreme sonnenmilch lichtschutzfaktor lsf spf uv uva uvb uv-index uv index uv-strahlung dermatitis solaris polymorphe lichtdermatose pld lichtdermatose lichtallergie lichtempfindlich photodermatose mallorca-akne mallorca akne sonnenekzem sonnenpickel hitzepickel juckende knötchen knoetchen bläschen blaeschen dekolleté dekollete rötung roetung verbrannt verbrennung blasen schälen schaelen after sun kühlen kuehlen sonnenstich hitzschlag solarium hauttyp hautkrebs urlaub strand berge schnee kinder säugling saeugling medikamente lichtempfindlichkeit johanniskraut doxycyclin',
    seiten: [
      {
        id: 'was',
        titel: 'Was ist ein Sonnenbrand?',
        kurz: 'Sonnenbrand',
        saetze: [
          'Ein Sonnenbrand ist eine Verbrennung der Haut durch die unsichtbaren UV-Strahlen der Sonne. Die Haut wird rot, heiß, spannt und schmerzt; bei einem schweren Sonnenbrand bilden sich Blasen.',
          'Tückisch ist: Sie merken ihn erst Stunden später. Am stärksten ist er meist nach 12 bis 24 Stunden – dann ist es längst zu spät, um in den Schatten zu gehen.',
          'UV-Strahlen kommen auch durch Wolken, und Wasser, Sand und Schnee werfen sie zurück. Auch im Schatten und beim Baden kann die Haut verbrennen.',
          'Jeder Sonnenbrand schädigt das Erbgut der Hautzellen. Die Haut vergisst das nicht: Viele Sonnenbrände, vor allem in der Kindheit, erhöhen das Risiko für Hautkrebs.',
        ],
      },
      {
        id: 'behandlung',
        titel: 'Sonnenbrand behandeln',
        kurz: 'Behandlung',
        bild: 'sonnenbrand-verlauf',
        saetze: [
          'Gehen Sie sofort aus der Sonne, und meiden Sie sie, bis die Haut ganz abgeheilt ist.',
          'Kühlen Sie mit feuchten, kühlen Umschlägen oder einer lauwarmen Dusche – kein Eis direkt auf die Haut. Danach tut eine leichte, kühlende Lotion gut. Trinken Sie reichlich.',
          'Gegen Schmerzen hilft ein entzündungshemmendes Schmerzmittel wie Ibuprofen, wenn Sie es vertragen. Bei starker Rötung kann für wenige Tage eine Kortisoncreme sinnvoll sein.',
          'Blasen stechen Sie bitte nicht auf, sie schützen die Wunde darunter. Nach einigen Tagen schält sich die Haut; nach ein bis zwei Wochen ist ein Sonnenbrand meist verheilt.',
        ],
      },
      {
        id: 'allergie',
        titel: 'Sonnenallergie',
        kurz: 'Sonnenallergie',
        bild: 'sonnenbrand-allergie',
        saetze: [
          'Was viele Sonnenallergie nennen, heißt in der Medizin polymorphe Lichtdermatose. Sie ist häufig und trifft vor allem junge Frauen und Menschen mit heller Haut.',
          'Stunden bis wenige Tage nach der ersten kräftigen Sonne im Frühjahr oder im Urlaub entstehen stark juckende Knötchen, Bläschen oder rote Flecken. Typische Stellen sind Dekolleté, Schultern, Arme, Handrücken und Beine.',
          'Der Ausschlag ist lästig, aber harmlos. Ohne weitere Sonne heilt er innerhalb von Tagen ab und hinterlässt keine Narben. Kühlen, eine Kortisoncreme für einige Tage und Tabletten gegen Allergie lindern den Juckreiz.',
          'Im Lauf des Sommers gewöhnt sich die Haut meist; im nächsten Frühjahr geht es oft von vorn los. Gewöhnen Sie die Haut deshalb langsam an die Sonne, und nehmen Sie eine Sonnencreme mit hohem Schutz auch gegen UV-A.',
          'Auch manche Medikamente machen die Haut lichtempfindlich, zum Beispiel einige Antibiotika, Entwässerungsmittel oder Johanniskraut. Fragen Sie uns, wenn Sie unsicher sind.',
        ],
      },
      {
        id: 'schutz',
        titel: 'So schützen Sie sich',
        kurz: 'Sonnenschutz',
        bild: 'sonnenbrand-schutz',
        saetze: [
          'Der UV-Index im Wetterbericht sagt, wie stark die Sonne heute ist. Ab einem Wert von 3 braucht die Haut Schutz, ab 8 bleiben Sie mittags am besten drinnen.',
          'Am wichtigsten sind Schatten in den Mittagsstunden, Kleidung, ein Hut und eine Sonnenbrille. Sonnencreme ist für die Stellen, die frei bleiben.',
          'Nehmen Sie mindestens Lichtschutzfaktor 30, für Kinder und sehr helle Haut 50 und mehr. Cremen Sie rechtzeitig vorher und reichlich ein: Für den ganzen Körper eines Erwachsenen sind das etwa vier gehäufte Esslöffel.',
          'Cremen Sie spätestens alle zwei Stunden und nach dem Baden nach. Das erhält den Schutz, verlängert ihn aber nicht. Säuglinge gehören gar nicht in die pralle Sonne.',
        ],
      },
    ],
    warnung:
      'Kommen Sie noch am selben Tag bei großen Blasen, Fieber, Schüttelfrost, starken Kopfschmerzen, Übelkeit oder Schwindel nach der Sonne – und immer, wenn ein Säugling oder Kleinkind einen Sonnenbrand hat. 112 bei Verwirrtheit, Bewusstlosigkeit oder Kreislaufkollaps.',
  },
  {
    id: 'insektenstiche',
    name: 'Insektenstiche und Bettwanzen',
    zusatz: 'Mücken, Bremsen, Flöhe, Bettwanzen',
    gebiet: 'haut',
    suche:
      'insektenstich insektenstiche stich stiche gestochen mücke muecke mückenstich mueckenstich stechmücke schnake gelse bremse bremsenstich kriebelmücke kriebelmuecke gnitze floh flöhe floehe flohstich flohbiss flohstiche katzenfloh hundefloh bettwanze bettwanzen wanze wanzen wanzenstich wanzenstiche wanzenstraße wanzenstrasse cimex lectularius cimikose quaddel quaddeln juckreiz jucken juckt schwellung kratzen aufgekratzt entzündet entzuendet entzündung eiter roter streifen lymphangitis blutvergiftung phlegmone erysipel kühlen kuehlen kortisoncreme antihistaminikum mückenschutz mueckenschutz repellent deet icaridin moskitonetz fliegengitter schädlingsbekämpfer schaedlingsbekaempfer kammerjäger kammerjaeger hotel reise koffer matratze',
    seiten: [
      {
        id: 'was',
        titel: 'Wer hat gestochen?',
        kurz: 'Stiche',
        saetze: [
          'Mücken hinterlassen einzelne juckende Quaddeln an unbedeckter Haut. Sie stechen vor allem abends und nachts.',
          'Bremsen und Kriebelmücken reißen die Haut regelrecht auf. Das tut sofort weh, blutet oft ein wenig und schwillt stärker an.',
          'Flohstiche sind kleine rote Punkte, die sehr jucken. Sie sitzen in Gruppen, meist an Knöcheln und Unterschenkeln.',
          'Bettwanzen stechen nachts im Bett. Typisch sind mehrere juckende Stiche in einer Reihe an Stellen, die nicht zugedeckt waren. Wie stark die Haut reagiert, ist von Mensch zu Mensch sehr verschieden.',
        ],
      },
      {
        id: 'behandlung',
        titel: 'Was hilft gegen Jucken und Schwellung?',
        kurz: 'Behandlung',
        saetze: [
          'Die meisten Stiche heilen in wenigen Tagen von selbst. Kühlen Sie die Stelle mit einem feuchten Tuch oder einem Kühlpack, das in ein Tuch gewickelt ist.',
          'Kratzen Sie möglichst nicht. Aufgekratzte Stiche jucken länger, und es können Bakterien eindringen.',
          'Gegen den Juckreiz gibt es kühlende Gele aus der Apotheke. Bei kräftiger Schwellung hilft für wenige Tage eine Kortisoncreme, bei vielen Stichen auch eine Tablette gegen Allergie.',
          'Ein gestochener Arm oder ein gestochenes Bein schwillt weniger an, wenn Sie es hochlagern.',
        ],
      },
      {
        id: 'entzuendung',
        titel: 'Entzündet oder allergisch?',
        kurz: 'Entzündung',
        bild: 'insektenstiche-entzuendung',
        saetze: [
          'Eine Rötung und Schwellung in den ersten ein bis zwei Tagen ist die normale Reaktion auf den Speichel des Insekts. Sie juckt mehr, als sie schmerzt, und geht von selbst zurück.',
          'Eine Entzündung durch Bakterien zeigt sich meist erst nach einigen Tagen: Die Rötung wird größer statt kleiner, die Stelle wird warm, hart und tut weh. Dazu können Eiter, ein roter Streifen am Arm oder Bein oder Fieber kommen. Dann brauchen Sie meist ein Antibiotikum.',
          'Nach einem Bienen- oder Wespenstich ist eine allergische Reaktion des ganzen Körpers möglich. Atemnot, Schwindel oder Quaddeln am ganzen Körper sind ein Notfall.',
          'Eine Zecke bleibt in der Haut stecken und muss entfernt werden. Breitet sich Tage bis Wochen später ein roter Fleck um die Stelle aus, zeigen Sie ihn uns.',
        ],
      },
      {
        id: 'bettwanzen',
        titel: 'Bettwanzen erkennen',
        kurz: 'Bettwanzen',
        bild: 'insektenstiche-bettwanzen',
        saetze: [
          'Bettwanzen sind flach, rotbraun und etwa fünf bis sechs Millimeter groß, also mit bloßem Auge zu sehen. Sie können weder fliegen noch springen.',
          'Tagsüber verstecken sie sich in Ritzen nahe am Bett: in Matratzennähten, im Lattenrost, hinter Fußleisten, Bildern und Steckdosen.',
          'Verräterisch sind kleine schwarze Kotpunkte, leere Häutungshüllen und Blutflecken auf dem Laken. Stiche allein beweisen keinen Befall.',
          'Bettwanzen haben nichts mit mangelnder Sauberkeit zu tun. Meist reisen sie im Koffer aus einer Unterkunft oder mit gebrauchten Möbeln ein. Krankheiten übertragen sie nach heutigem Wissen nicht.',
        ],
      },
      {
        id: 'loswerden',
        titel: 'Bettwanzen und Flöhe loswerden',
        kurz: 'Loswerden',
        bild: 'insektenstiche-loswerden',
        saetze: [
          'Bei Bettwanzen holen Sie eine Fachfirma für Schädlingsbekämpfung. Meist sind mehrere Behandlungen über einige Wochen nötig.',
          'Sprühen Sie nicht selbst mit Insektengift, und ziehen Sie nicht in ein anderes Zimmer um. Beides verteilt die Tiere nur in der Wohnung.',
          'Waschen Sie Bettwäsche und Kleidung bei 60 Grad. Was das nicht verträgt, lässt sich einfrieren. Fragen Sie die Fachfirma, wie lange.',
          'Flöhe kommen fast immer von Hund oder Katze. Lassen Sie das Tier beim Tierarzt behandeln, waschen Sie seine Decken heiß, und saugen Sie Polster, Teppiche und Ritzen gründlich ab.',
        ],
      },
      {
        id: 'schutz',
        titel: 'Stichen vorbeugen',
        kurz: 'Vorbeugen',
        saetze: [
          'Lange, helle und locker sitzende Kleidung, Fliegengitter am Fenster und ein Moskitonetz über dem Bett halten Mücken ab.',
          'Mückenschutzmittel für die Haut mit den Wirkstoffen DEET oder Icaridin wirken einige Stunden. Für Kinder und Schwangere gelten Einschränkungen; die Apotheke berät Sie.',
          'Auf Reisen: Stellen Sie den Koffer nicht aufs Bett, und sehen Sie sich Matratze und Bettgestell an. Waschen Sie die Kleidung nach der Rückkehr.',
          'Vor einer Reise in die Tropen lohnt sich eine reisemedizinische Beratung. Dort können Mücken Krankheiten wie Malaria oder Denguefieber übertragen.',
        ],
      },
    ],
    warnung:
      'Kommen Sie am selben Tag, wenn die Rötung sich ausbreitet, ein roter Streifen entsteht, die Stelle eitert oder Fieber dazukommt. 112 bei Atemnot, Schwindel, Kreislaufschwäche oder Quaddeln am ganzen Körper nach einem Stich – und bei einem Stich in Mund oder Rachen.',
  },
  {
    id: 'tierbiss',
    name: 'Tierbiss',
    zusatz: 'Biss von Hund, Katze oder Mensch',
    gebiet: 'haut',
    suche:
      'tierbiss biss bisswunde bissverletzung gebissen hundebiss katzenbiss menschenbiss hund katze kratzer katzenkratzer kratzwunde nagetier ratte maus kaninchen hamster pferd fledermaus fuchs affe wunde infektion entzündung entzuendung eiter phlegmone abszess blutvergiftung sepsis roter streifen lymphangitis pasteurella capnocytophaga antibiotikum amoxicillin clavulansäure clavulansaeure prophylaxe wundversorgung spülen spuelen nähen naehen offen lassen hand finger sehne gelenk handchirurgie tetanus wundstarrkrampf tollwut rabies tollwutimpfung immunglobulin postexpositionsprophylaxe pep reise ausland impfpass',
    seiten: [
      {
        id: 'was',
        titel: 'Warum Bisse tückisch sind',
        kurz: 'Bisswunde',
        saetze: [
          'Im Maul von Tieren und im Mund von Menschen leben sehr viele Bakterien. Ein Biss bringt sie tief ins Gewebe – deshalb entzünden sich Bisswunden viel häufiger als andere Wunden.',
          'Katzenbisse sehen harmlos aus und sind es am wenigsten. Die spitzen Zähne stechen wie Nadeln tief hinein, oft bis an Sehnen und Gelenke, und die kleine Öffnung verschließt sich gleich wieder.',
          'Hundebisse reißen und quetschen das Gewebe. Bei Kindern treffen sie oft Gesicht und Kopf.',
          'Auch der Biss eines Menschen ist gefährlich, ebenso eine Wunde am Fingerknöchel nach einem Schlag gegen Zähne.',
        ],
      },
      {
        id: 'erste-hilfe',
        titel: 'Was zuerst tun?',
        kurz: 'Erste Hilfe',
        bild: 'tierbiss-erste-hilfe',
        saetze: [
          'Spülen Sie die Wunde sofort gründlich mit Wasser und Seife aus. Eine stärkere Blutung stillen Sie mit festem Druck auf ein sauberes Tuch.',
          'Decken Sie die Wunde sauber ab, und zeigen Sie jede Bisswunde, die durch die Haut geht, noch am selben Tag in einer Praxis oder Notaufnahme. Das gilt auch für kleine Wunden.',
          'Bringen Sie Ihren Impfpass mit. Fragen Sie, wem das Tier gehört und ob es geimpft ist.',
          'Besonders eilig ist es bei Bissen an Hand, Fuß, Gesicht und über Gelenken, bei tiefen Katzenbissen, bei kleinen Kindern und bei Menschen mit Diabetes oder geschwächter Abwehr.',
        ],
      },
      {
        id: 'behandlung',
        titel: 'So wird behandelt',
        kurz: 'Behandlung',
        bild: 'tierbiss-behandlung',
        saetze: [
          'Wir reinigen und spülen die Wunde gründlich und entfernen zerstörtes Gewebe. Bei tiefen Bissen an Hand oder Gesicht überweisen wir Sie in die Chirurgie.',
          'Viele Bisswunden werden nicht zugenäht, sondern bleiben offen, damit Keime und Wundsekret abfließen können. Im Gesicht wird eher genäht.',
          'Bei Wunden mit hohem Risiko bekommen Sie für einige Tage vorbeugend ein Antibiotikum. Ist die Wunde schon entzündet, dauert die Behandlung länger; manchmal muss operiert werden.',
          'Eine gebissene Hand wird ruhiggestellt und hochgelagert. Wir sehen uns die Wunde nach ein bis zwei Tagen noch einmal an.',
        ],
      },
      {
        id: 'impfung',
        titel: 'Tetanus und Tollwut',
        kurz: 'Impfschutz',
        bild: 'tierbiss-tollwut',
        saetze: [
          'Bei jedem Biss prüfen wir Ihren Tetanus-Schutz und frischen die Impfung auf, wenn es nötig ist.',
          'Deutschland ist seit 2008 frei von Tollwut bei Hunden, Katzen und Füchsen. Nach dem Biss eines Tieres, das immer hier gelebt hat, ist deshalb in aller Regel keine Tollwut-Impfung nötig.',
          'Anders ist es bei Fledermäusen: Sie können auch bei uns ein Tollwutvirus tragen. Fassen Sie Fledermäuse nicht mit bloßen Händen an, und kommen Sie nach jedem Biss oder Kratzer sofort.',
          'Sofort handeln müssen Sie auch nach einem Biss im Ausland oder durch ein Tier, das aus dem Ausland mitgebracht wurde: gründlich mit Wasser und Seife waschen und am selben Tag zum Arzt. Rechtzeitig geimpft, lässt sich die Krankheit verhindern; ist sie ausgebrochen, verläuft sie tödlich.',
        ],
      },
      {
        id: 'selbst',
        titel: 'Darauf achten Sie zu Hause',
        kurz: 'Zu Hause',
        saetze: [
          'Halten Sie die verletzte Stelle ruhig und lagern Sie sie hoch. Lassen Sie den Verband so, wie wir es besprochen haben.',
          'Nehmen Sie ein verordnetes Antibiotikum so lange ein wie vereinbart, auch wenn die Wunde gut aussieht.',
          'Eine Entzündung beginnt oft schon am ersten oder zweiten Tag, nach Katzenbissen manchmal nach wenigen Stunden. Sehen Sie sich die Wunde deshalb täglich an.',
        ],
      },
    ],
    warnung:
      'Kommen Sie sofort wieder, auch nachts in die Notaufnahme, wenn Rötung, Schwellung oder Schmerz zunehmen, die Wunde pocht oder eitert, ein roter Streifen entsteht, Fieber oder Schüttelfrost auftreten oder sich ein Finger schlecht bewegen lässt. 112 bei starker Blutung, die nicht steht.',
  },
];
