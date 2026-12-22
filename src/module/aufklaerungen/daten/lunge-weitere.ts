import type { Krankheit } from './typen';

// Weitere Themen zu Lunge und Atmung:
//
// - Pneumothorax (Lungenkollaps): was passiert, wer ihn bekommt, Beobachten, Absaugen, Drainage,
//   Operation, und was danach gilt (Rauchstopp, Fliegen, Tauchen). Grundlage: S3-Leitlinie
//   „Diagnostik und Therapie von Spontanpneumothorax und postinterventionellem Pneumothorax“
//   (AWMF 010-007, 2018, wird überarbeitet).
// - Lungenrundherd und Lungenkrebs: der Zufallsbefund im CT, wann kontrolliert und wann abgeklärt
//   wird, Lungenkrebs in Kürze und die Früherkennung mit Niedrigdosis-CT für starke Raucherinnen
//   und Raucher (Kassenleistung seit 1. April 2026). Grundlage: S3-Leitlinie Lungenkarzinom
//   (AWMF 020-007OL) mit dem Vorgehen bei zufällig entdeckten Rundherden, Krebsfrüherkennungs-
//   Richtlinie des G-BA und Lungenkrebs-Früherkennungs-Verordnung.
// - Sarkoidose: Entzündungsknötchen in Lunge, Lymphknoten und anderen Organen, akute und
//   schleichende Form, Diagnose, Abwarten oder Kortison, Kontrollen. Grundlage: Positionspapier
//   der DGP zur Therapie der Sarkoidose (2023), ERS-Leitlinie 2021, Patienteninformation von
//   Bundesärztekammer und ÄZQ.
//
// Röntgen- und CT-Bilder stehen in ../bildgebung.json.

export const LUNGE_WEITERE: Krankheit[] = [
  {
    id: 'pneumothorax',
    name: 'Lungenkollaps',
    zusatz: 'Pneumothorax',
    gebiet: 'lunge',
    suche:
      'pneumothorax pneu lungenkollaps kollabierte lunge zusammengefallene lunge lunge eingefallen luft im brustkorb luft im rippenfell pleuraspalt brustfell rippenfell spontanpneumothorax spannungspneumothorax ventil stechender brustschmerz einseitig atemnot luftnot bulla bullae blaeschen bläschen emphysem copd rippenbruch punktion drainage thoraxdrainage bülau buelau schlauch absaugen nadel aspiration operation schluesselloch schlüsselloch vats pleurodese rueckfall rückfall rezidiv rauchen fliegen flugreise flugzeug tauchen geraetetauchen gerätetauchen',
    was: [
      'Die Lunge liegt wie ein Ballon im Brustkorb und haftet über einen hauchdünnen Spalt an der Brustwand. Gelangt Luft in diesen Spalt, löst sich die Lunge von der Wand und fällt ganz oder teilweise zusammen.',
      'Typisch ist ein plötzlicher, stechender Schmerz auf einer Seite der Brust, der beim Einatmen stärker wird. Dazu kommen oft Luftnot und trockener Reizhusten.',
      'Ein kleiner Pneumothorax macht manchmal nur wenig Beschwerden. Sicher erkennen lässt er sich mit einem Röntgenbild oder einem Ultraschall des Brustkorbs.',
      'Selten strömt wie durch ein Ventil immer mehr Luft nach und drückt auf Herz und Gefäße. Dieser Spannungspneumothorax ist ein Notfall.',
    ],
    ursachen: [
      'Am häufigsten platzt ohne erkennbaren Anlass ein kleines Bläschen an der Oberfläche der Lunge. Das trifft vor allem junge, große, schlanke Männer, die sonst gesund sind.',
      'Rauchen erhöht das Risiko deutlich.',
      'Auch eine vorgeschädigte Lunge kann undicht werden, etwa bei COPD oder einem Lungenemphysem. Dann sind die Beschwerden meist stärker, weil die Lunge weniger Reserve hat.',
      'Weitere Auslöser sind Verletzungen wie ein Rippenbruch oder ein Eingriff am Brustkorb. Körperliche Anstrengung ist dagegen meist nicht schuld: Die meisten Lungenkollapse passieren in Ruhe.',
    ],
    behandlung: [
      'Bei Verdacht gehören Sie in die Klinik. Die Behandlung richtet sich nach Ihren Beschwerden und danach, wie viel Luft im Spalt ist.',
      'Ein kleiner Pneumothorax ohne Luftnot kann beobachtet werden: Der Körper nimmt die Luft nach und nach von selbst auf. Röntgenkontrollen zeigen, ob sich die Lunge wieder anlegt.',
      'Bei einem größeren Kollaps oder bei Luftnot wird die Luft abgesaugt, mit einer Nadel oder über einen dünnen Schlauch zwischen den Rippen. Diese Drainage wird unter örtlicher Betäubung gelegt.',
      'Kommt der Pneumothorax wieder oder schließt sich das Leck nicht, wird meist eine Operation durch kleine Schnitte empfohlen. Dabei werden die Bläschen entfernt, und die Lunge wird so an der Brustwand befestigt, dass sie kaum noch zusammenfallen kann.',
    ],
    selbst: [
      'Hören Sie mit dem Rauchen auf. Das senkt das Risiko für einen Rückfall deutlich.',
      'Bei etwa zwei bis drei von zehn Betroffenen kommt es später noch einmal dazu. Sie kennen die Zeichen jetzt: Lassen Sie sich dann sofort untersuchen.',
      'Fliegen Sie erst wieder, wenn die Lunge im Röntgenbild vollständig anliegt und Ihre Ärztin oder Ihr Arzt es freigegeben hat.',
      'Tauchen mit Druckluftgerät ist nach einem Lungenkollaps in der Regel dauerhaft tabu. Normaler Sport ist nach der Ausheilung wieder möglich.',
    ],
    bilder: { behandlung: 'pneumothorax-behandlung', selbst: 'pneumothorax-danach' },
    warnung:
      'Rufen Sie sofort den Notruf 112 bei plötzlichem stechendem Brustschmerz mit Luftnot, bei rasch zunehmender Atemnot, Herzrasen, blauen Lippen oder Kreislaufschwäche. Das gilt auch, wenn nach einem Pneumothorax dieselben Beschwerden wiederkommen.',
  },
  {
    id: 'lungenrundherd',
    name: 'Lungenrundherd und Lungenkrebs',
    zusatz: 'Zufallsbefund im CT, Früherkennung',
    gebiet: 'lunge',
    suche:
      'lungenrundherd rundherd lungenherd lungenknoten knoten in der lunge fleck auf der lunge schatten auf der lunge nodulus pulmonaler rundherd zufallsbefund inzidentell ct computertomographie computertomografie verlaufskontrolle kontrolle ct-kontrolle milchglas subsolide pet-ct pet biopsie gewebeprobe punktion bronchoskopie lungenspiegelung lungenkrebs lungenkarzinom bronchialkarzinom lungentumor tumor krebs raucher raucherin rauchen packungsjahre pack years frueherkennung früherkennung lungenkrebsscreening lungenkrebs-screening screening niedrigdosis-ct low dose ct ldct kassenleistung radon asbest bluthusten blut im auswurf lungenkrebszentrum',
    seiten: [
      {
        id: 'rundherd',
        titel: 'Was ist ein Lungenrundherd?',
        kurz: 'Rundherd',
        saetze: [
          'Ein Lungenrundherd ist ein kleiner, rundlicher Fleck im Lungengewebe, höchstens drei Zentimeter groß. Er macht keine Beschwerden und fällt meist zufällig in einem CT auf.',
          'Solche Flecken sind häufig, und die allermeisten sind harmlos: Narben nach alten Entzündungen, kleine Lymphknoten oder gutartige Knoten.',
          'Nur ein kleiner Teil ist ein früher Lungenkrebs. Deshalb wird jeder Rundherd eingeordnet, in Ruhe, aber verlässlich.',
          'Wie hoch das Risiko ist, hängt vor allem von der Größe und vom Aussehen ab, von Ihrem Alter und davon, ob Sie rauchen oder geraucht haben.',
        ],
      },
      {
        id: 'kontrolle',
        titel: 'Kontrollieren oder abklären?',
        kurz: 'Kontrollen',
        bild: 'lungenrundherd-kontrolle',
        saetze: [
          'Sehr kleine Herde unter etwa fünf Millimetern brauchen bei niedrigem Risiko meist keine Kontrolle.',
          'Mittlere Herde von etwa fünf bis acht Millimetern werden mit dem CT nachkontrolliert: meist nach drei Monaten, nach einem halben bis einem Jahr und noch einmal nach etwa zwei Jahren.',
          'Bleibt der Herd in dieser Zeit gleich groß, gilt er als gutartig, und die Kontrollen enden. Wächst er, wird er abgeklärt.',
          'Herde über acht Millimeter oder mit auffälliger Form werden gleich genauer untersucht.',
          'Alte Aufnahmen helfen sehr: War der Fleck schon vor Jahren da, ist das beruhigend. Bringen Sie frühere Bilder und Befunde mit.',
        ],
      },
      {
        id: 'abklaerung',
        titel: 'So wird abgeklärt',
        kurz: 'Abklärung',
        bild: 'lungenrundherd-abklaerung',
        saetze: [
          'Ein PET-CT zeigt, ob der Herd viel Zucker verbraucht. Das spricht für aktives Gewebe, also eine Entzündung oder einen Tumor.',
          'Sicherheit gibt nur eine Gewebeprobe. Sie wird bei einer Lungenspiegelung oder mit einer feinen Nadel durch die Brustwand gewonnen, gesteuert im CT.',
          'Ist Krebs sehr wahrscheinlich, wird der Herd manchmal gleich mit einer Schlüsselloch-Operation entfernt und untersucht.',
          'Die Abklärung läuft über eine Lungenfachpraxis oder ein Lungenkrebszentrum. Wir überweisen Sie und besprechen die Ergebnisse mit Ihnen.',
        ],
      },
      {
        id: 'krebs',
        titel: 'Lungenkrebs',
        kurz: 'Lungenkrebs',
        saetze: [
          'Lungenkrebs entsteht meist aus der Schleimhaut der Bronchien. Der mit Abstand wichtigste Auslöser ist das Rauchen; auch Passivrauchen, Radon, Asbest und Feinstaub spielen eine Rolle.',
          'Am Anfang macht er oft keine Beschwerden. Warnzeichen sind Husten, der über Wochen bleibt oder sich verändert, Blut im Auswurf, Luftnot, Brustschmerz, Heiserkeit und ungewollter Gewichtsverlust.',
          'Früh erkannt, kann Lungenkrebs oft durch eine Operation oder eine gezielte Bestrahlung geheilt werden.',
          'In späteren Stadien kommen Chemotherapie, Immuntherapie und zielgerichtete Medikamente dazu. Welche Behandlung passt, legt ein Team im Lungenkrebszentrum gemeinsam mit Ihnen fest.',
        ],
      },
      {
        id: 'frueherkennung',
        titel: 'Früherkennung für starke Raucher',
        kurz: 'Früherkennung',
        bild: 'lungenrundherd-frueherkennung',
        saetze: [
          'Seit April 2026 zahlen die gesetzlichen Krankenkassen eine Früherkennung von Lungenkrebs mit einem Niedrigdosis-CT, einmal alle zwölf Monate.',
          'Anspruch haben Sie zwischen 50 und 75 Jahren, wenn Sie mindestens 25 Jahre geraucht haben und auf mindestens 15 Packungsjahre kommen. Ein Packungsjahr heißt: ein Jahr lang täglich eine Schachtel mit 20 Zigaretten.',
          'Das gilt auch, wenn Sie aufgehört haben, solange der Rauchstopp weniger als zehn Jahre zurückliegt.',
          'Zuerst prüft eine hausärztliche oder internistische Praxis, ob Sie die Voraussetzungen erfüllen, und bespricht mit Ihnen Nutzen und Risiken. Dann bekommen Sie eine Überweisung in eine dafür zugelassene radiologische Praxis.',
          'Der Nachteil: Oft werden harmlose Rundherde gefunden, die kontrolliert werden müssen und beunruhigen. Auffällige Bilder beurteilt deshalb immer eine zweite Radiologin oder ein zweiter Radiologe mit.',
        ],
      },
      {
        id: 'selbst',
        titel: 'Das können Sie selbst tun',
        kurz: 'Selbst tun',
        saetze: [
          'Der Rauchstopp ist das Wirksamste, in jedem Alter und auch mit einem Rundherd. Wir helfen Ihnen dabei.',
          'Halten Sie die Kontrolltermine ein, auch wenn Sie sich gesund fühlen. Ein Rundherd macht keine Beschwerden, auch dann nicht, wenn er wächst.',
          'Heben Sie CT-Befunde und Bilder auf, und bringen Sie sie zu jedem Termin mit.',
          'Warten macht Sorgen, das ist normal. Sprechen Sie uns an, wenn die Angst Sie stark belastet.',
        ],
      },
    ],
    warnung:
      'Melden Sie sich bald, auch vor dem nächsten Kontrolltermin, bei Blut im Auswurf, neuem oder verändertem Husten über mehrere Wochen, zunehmender Luftnot, anhaltendem Brustschmerz, Heiserkeit oder ungewolltem Gewichtsverlust. Bei viel Blut im Auswurf oder starker Atemnot: Notruf 112.',
  },
  {
    id: 'sarkoidose',
    name: 'Sarkoidose',
    zusatz: 'Morbus Boeck',
    gebiet: 'lunge',
    suche:
      'sarkoidose sarcoidose sarkoidosis morbus boeck boecksche krankheit besnier boeck schaumann granulom granulome granulomatose entzuendungsknoetchen entzündungsknötchen lymphknoten hilus bihilaer bihilär lymphadenopathie loefgren löfgren loefgren-syndrom erythema nodosum knotenrose sprunggelenke gelenkschmerzen fieber trockener husten muedigkeit müdigkeit fatigue luftnot uveitis regenbogenhautentzuendung augen herzsarkoidose neurosarkoidose hautsarkoidose lupus pernio kalzium calcium hyperkalzaemie nierensteine ace interleukin kortison cortison prednisolon methotrexat mtx azathioprin immunsuppressiva lungenfibrose bronchoskopie lungenfacharzt pneumologe',
    seiten: [
      {
        id: 'was',
        titel: 'Was ist Sarkoidose?',
        kurz: 'Sarkoidose',
        saetze: [
          'Bei der Sarkoidose bildet das Abwehrsystem winzige Entzündungsknötchen, sogenannte Granulome. Sie sind gutartig: Sarkoidose ist kein Krebs und nicht ansteckend.',
          'Fast immer sind die Lunge und die Lymphknoten zwischen den Lungenflügeln betroffen. Die Knötchen können aber in jedem Organ sitzen.',
          'Die Krankheit ist selten: Etwa vier von 10 000 Menschen haben sie. Meist beginnt sie zwischen 20 und 40 Jahren.',
          'Die Ursache ist nicht geklärt. Vermutlich reagiert das Abwehrsystem über; eine erbliche Veranlagung spielt wahrscheinlich mit.',
        ],
      },
      {
        id: 'anzeichen',
        titel: 'Woran merkt man sie?',
        kurz: 'Anzeichen',
        bild: 'sarkoidose-organe',
        saetze: [
          'Etwa jeder Zweite hat gar keine Beschwerden. Die Sarkoidose fällt dann zufällig auf einem Röntgenbild auf.',
          'Die schleichende Form macht Müdigkeit, trockenen Husten, Luftnot bei Belastung und manchmal Gewichtsabnahme.',
          'Die akute Form beginnt plötzlich mit Fieber, schmerzhaften rotblauen Knoten an den Unterschenkeln und geschwollenen, schmerzenden Sprunggelenken. Sie heißt Löfgren-Syndrom und heilt meist innerhalb von zwei Jahren von selbst aus.',
          'An anderen Organen zeigt sie sich zum Beispiel durch gerötete, lichtempfindliche Augen oder schlechteres Sehen, Hautknötchen, Herzstolpern, Nierensteine oder selten eine Gesichtslähmung.',
        ],
      },
      {
        id: 'diagnose',
        titel: 'So wird sie festgestellt',
        kurz: 'Diagnose',
        saetze: [
          'Röntgen oder CT des Brustkorbs zeigen vergrößerte Lymphknoten und oft feine Fleckchen in der Lunge. Die Lungenfunktion misst, ob die Atmung eingeschränkt ist.',
          'Blut und Urin zeigen unter anderem, ob Kalzium, Nieren und Leber in Ordnung sind.',
          'Zur Sicherung wird meist eine kleine Gewebeprobe entnommen, oft bei einer Lungenspiegelung. Beim typischen Löfgren-Syndrom kann darauf verzichtet werden.',
          'Weil die Sarkoidose andere Organe unbemerkt befallen kann, gehören ein EKG und eine Untersuchung beim Augenarzt dazu.',
        ],
      },
      {
        id: 'behandlung',
        titel: 'So wird behandelt',
        kurz: 'Behandlung',
        bild: 'sarkoidose-behandlung',
        saetze: [
          'Viele Betroffene brauchen keine Medikamente: Die Sarkoidose verschwindet oft nach Monaten bis Jahren von selbst. Dann genügen regelmäßige Kontrollen, am Anfang alle drei bis sechs Monate.',
          'Behandelt wird, wenn die Lunge schlechter arbeitet, die Beschwerden stark sind oder Herz, Augen, Nerven oder Nieren betroffen sind.',
          'Das wichtigste Medikament ist Kortison, meist als Tablette. Die Dosis wird schrittweise verringert; die Behandlung dauert oft sechs Monate bis zwei Jahre.',
          'Reicht das nicht oder wird auf Dauer zu viel Kortison gebraucht, kommen Medikamente dazu, die das Abwehrsystem bremsen, zum Beispiel Methotrexat. Die Behandlung steuert die Lungenfachpraxis.',
        ],
      },
      {
        id: 'selbst',
        titel: 'Das können Sie selbst tun',
        kurz: 'Selbst tun',
        saetze: [
          'Setzen Sie Kortison nie auf eigene Faust ab. Der Körper stellt unter der Behandlung seine eigene Kortisonbildung ein und braucht Zeit, sie wieder aufzunehmen.',
          'Nehmen Sie die Kontrollen wahr, auch wenn es Ihnen gut geht. Dazu gehört einmal im Jahr der Augenarzt, denn ein Befall der Augen macht nicht immer Beschwerden.',
          'Nach dem Ende der Behandlung wird noch etwa drei Jahre nachkontrolliert, weil Rückfälle möglich sind.',
          'Nehmen Sie Vitamin D und Kalzium nur nach Rücksprache ein, weil der Kalziumspiegel bei Sarkoidose ansteigen kann. Rauchen Sie nicht, und bleiben Sie in Bewegung.',
        ],
      },
    ],
    warnung:
      'Melden Sie sich rasch bei zunehmender Luftnot, Herzstolpern oder Herzrasen, bei geröteten, schmerzenden Augen oder schlechterem Sehen, bei Lähmungen oder Gefühlsstörungen. Bei Ohnmacht, starker Atemnot oder Brustschmerz: Notruf 112.',
  },
];
