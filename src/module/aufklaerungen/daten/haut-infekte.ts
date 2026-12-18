import type { Krankheit } from './typen';

// Bakterielle Hautinfekte und Läuse aus der Hausarztpraxis: Wundrose (Erysipel), Abszess und
// Furunkel, eingewachsener Zehennagel mit Nagelbettentzündung, Kopfläuse und Borkenflechte
// (Impetigo). Schwerpunkt jeweils: was Betroffene selbst tun können, wann es eilt und wann
// eine kleine Operation oder die Klinik nötig wird. Kopfläuse mit sechs frei benannten Seiten
// (Behandlungsplan und Auskämmen getrennt), die übrigen mit den vier festen Seiten.
// Orientiert an: S2k-Leitlinie Haut- und Weichgewebeinfektionen (PEG/DDG, AWMF 082-006),
// S1-Leitlinie Unguis incarnatus (DDG/AWMF), RKI-Ratgeber Kopflausbefall und RKI-Ratgeber
// Impetigo contagiosa sowie gesund.bund.de.

export const HAUT_INFEKTE: Krankheit[] = [
  {
    id: 'erysipel',
    name: 'Wundrose',
    zusatz: 'Erysipel',
    gebiet: 'haut',
    suche:
      'wundrose erysipel erysipelas rose rotlauf phlegmone zellulitis cellulitis streptokokken bakterien hautinfektion unterschenkel bein rot heiß überwärmt ueberwaermt geschwollen fieber schüttelfrost schuettelfrost eintrittspforte fußpilz fusspilz zehenzwischenräume zehenzwischenraeume wunde riss lymphödem lymphoedem ödem oedem penicillin phenoxymethylpenicillin penicillin v clindamycin infusion klinik hochlagern rand anzeichnen umranden stift kompression rückfall rueckfall wiederkehrend rezidiv prophylaxe',
    was: [
      'Bei der Wundrose haben sich Bakterien in der Haut ausgebreitet, meist Streptokokken. Die Haut entzündet sich in einer größeren Fläche.',
      'Typisch ist eine scharf begrenzte, leuchtende Rötung, die warm, geschwollen und schmerzhaft ist. Oft beginnt es plötzlich mit Fieber und Schüttelfrost.',
      'Am häufigsten ist der Unterschenkel betroffen, seltener Arm oder Gesicht.',
      'Mit Antibiotika heilt eine Wundrose gut aus. Unbehandelt kann sie sich aber tiefer ausbreiten und gefährlich werden.',
    ],
    ursachen: [
      'Die Bakterien brauchen eine kleine Eintrittspforte. Am Bein ist das oft eingerissene Haut zwischen den Zehen durch Fußpilz.',
      'Auch kleine Wunden, Kratzer, Insektenstiche, ein offenes Bein oder rissige, trockene Haut kommen infrage.',
      'Das Risiko steigt bei geschwollenen Beinen, einem Lymphödem, Venenschwäche, Diabetes und starkem Übergewicht.',
      'Wer einmal eine Wundrose hatte, bekommt sie leichter wieder – oft an derselben Stelle.',
    ],
    behandlung: [
      'Die Wundrose wird mit einem Antibiotikum behandelt, meist mit Penicillin als Tabletten, in der Regel sieben bis zehn Tage lang.',
      'Ist sie ausgedehnt, bei hohem Fieber oder im Gesicht, kommen Sie ins Krankenhaus und bekommen das Antibiotikum als Infusion.',
      'Wir umranden die Rötung mit einem Stift. So sehen wir beim nächsten Termin, ob sie zurückgeht.',
      'Kommt die Wundrose immer wieder, kann ein Antibiotikum über Monate vorbeugend sinnvoll sein.',
    ],
    selbst: [
      'Legen Sie das Bein hoch und schonen Sie sich in den ersten Tagen.',
      'Nehmen Sie das Antibiotikum bis zum Ende, auch wenn es schon besser ist.',
      'Behandeln Sie Fußpilz, trocknen Sie die Zehenzwischenräume gut ab und cremen Sie trockene Haut ein.',
      'Bei geschwollenen Beinen helfen Kompressionsstrümpfe, wenn die Entzündung abgeklungen ist.',
    ],
    bilder: {
      ursachen: 'erysipel-ursachen',
      behandlung: 'erysipel-behandlung',
      selbst: 'erysipel-selbst',
    },
    warnung:
      'Sofort melden, wenn sich die Rötung trotz Antibiotikum über den Strich hinaus ausbreitet, Blasen oder dunkle Stellen entstehen, die Schmerzen sehr stark werden, bei hohem Fieber, Schüttelfrost oder Verwirrtheit.',
  },
  {
    id: 'abszess',
    name: 'Abszess und Furunkel',
    zusatz: 'Eitrige Hautentzündung',
    gebiet: 'haut',
    suche:
      'abszess abzess abszeß eiterbeule eiter beule furunkel furunkulose karbunkel haarbalg haarbalgentzündung haarbalgentzuendung follikulitis pickel entzündet staphylokokken staphylococcus aureus pvl sanierung nasensalbe zugsalbe ichthyol schnitt eröffnen eroeffnen inzision spülen spuelen drainage achsel leiste po gesäß gesaess nacken gesicht oberlippe nase ausdrücken ausdruecken diabetes wiederkehrend immer wieder',
    was: [
      'Ein Abszess ist eine abgekapselte Ansammlung von Eiter unter der Haut. Die Stelle ist gerötet, geschwollen, warm und tut weh.',
      'Ein Furunkel ist ein Abszess, der von einem Haarbalg ausgeht. Mehrere zusammengewachsene Furunkel heißen Karbunkel.',
      'Häufige Stellen sind Nacken, Achseln, Leiste, Po und Oberschenkel, aber auch das Gesicht.',
      'Kleine Furunkel öffnen sich oft von selbst und heilen ab. Größere Abszesse muss man meist eröffnen.',
    ],
    ursachen: [
      'Meist sind Staphylokokken die Ursache. Diese Bakterien leben bei vielen Menschen harmlos auf der Haut und in der Nase.',
      'Durch kleine Verletzungen, Rasieren, Reibung oder Schwitzen gelangen sie in einen Haarbalg und lösen eine Entzündung aus.',
      'Das Risiko steigt bei Diabetes, starkem Übergewicht, einer geschwächten Abwehr und Hautkrankheiten wie Neurodermitis.',
      'Kommen Furunkel immer wieder, auch bei Angehörigen, steckt oft ein besonders aggressiver Staphylokokken-Stamm dahinter.',
    ],
    behandlung: [
      'Kleine Furunkel heilen oft mit warmen Umschlägen. Eine Zugsalbe kann bei kleinen Stellen helfen, dass sie reifen und sich öffnen.',
      'Einen größeren Abszess eröffnen wir mit einem kleinen Schnitt in örtlicher Betäubung. Der Eiter läuft ab, die Höhle wird gespült und oft mit einem Streifen versorgt.',
      'Antibiotika sind nur in bestimmten Fällen nötig: bei Fieber, ausgedehnter Rötung, im Gesicht, bei Diabetes oder geschwächter Abwehr.',
      'Bei immer wiederkehrenden Furunkeln prüfen wir den Blutzucker und machen Abstriche. Dann kann eine Sanierung helfen, mit Nasensalbe und Waschungen für die ganze Familie.',
    ],
    selbst: [
      'Drücken Sie einen Furunkel nie selbst aus, schon gar nicht im Gesicht an Nase oder Oberlippe.',
      'Legen Sie mehrmals täglich warme, feuchte Umschläge auf.',
      'Waschen Sie sich nach dem Berühren gründlich die Hände und benutzen Sie ein eigenes Handtuch.',
      'Ein offener Abszess wird sauber abgedeckt, der Verband regelmäßig gewechselt.',
    ],
    bilder: {
      behandlung: 'abszess-behandlung',
      selbst: 'abszess-selbst',
    },
    warnung:
      'Sofort kommen bei einem Furunkel im Gesicht, bei Fieber, einem roten Streifen auf der Haut, rasch zunehmender Rötung oder Schwellung oder starken Schmerzen.',
  },
  {
    id: 'eingewachsener-zehennagel',
    name: 'Eingewachsener Zehennagel',
    zusatz: 'Unguis incarnatus und Nagelbettentzündung (Paronychie)',
    gebiet: 'haut',
    suche:
      'eingewachsener zehennagel eingewachsener nagel nagel eingewachsen unguis incarnatus paronychie paronychia nagelbettentzündung nagelbettentzuendung nagelumlauf umlauf nagelwall nagelfalz großzehe grosszehe zeh fuß fuss eiter wildes fleisch granulationsgewebe nägel schneiden naegel schneiden gerade rund schuhe eng fußbad fussbad watte tamponade nagelspange spange podologe podologie fußpflege fusspflege keilexzision emmert emmert-plastik nagelkeil teilentfernung verödung veroedung phenol nagelwurzel operation diabetes diabetiker',
    was: [
      'Beim eingewachsenen Zehennagel drückt der seitliche Rand des Nagels in die Haut daneben, den Nagelwall. Meist ist der große Zeh betroffen.',
      'Erst ist die Stelle gerötet, geschwollen und tut beim Gehen weh. Später kann sie eitern und es wächst wildes Fleisch.',
      'Eine Nagelbettentzündung kann auch ohne eingewachsenen Nagel entstehen, etwa am Finger nach dem Zurückschieben der Nagelhaut.',
      'Früh behandelt heilt beides meist ohne Operation.',
    ],
    ursachen: [
      'Häufigster Grund sind zu kurz oder rund geschnittene Nägel. Die Ecke wächst dann in die Haut hinein.',
      'Enge oder spitze Schuhe drücken die Haut gegen den Nagel.',
      'Auch Schwitzen, sehr breite oder gebogene Nägel, Übergewicht und Stöße beim Sport spielen eine Rolle.',
      'In die verletzte Haut dringen Bakterien ein und lösen die Entzündung aus.',
    ],
    behandlung: [
      'Am Anfang helfen tägliche Fußbäder und ein kleines Wattebäuschchen, das den Nagelrand vorsichtig von der Haut abhebt.',
      'Eine Nagelspange vom Podologen richtet den Nagel langsam auf. Sie kann ärztlich verordnet werden.',
      'Eitert die Stelle, kommen eine desinfizierende Salbe und Verbände dazu, selten ein Antibiotikum.',
      'Hilft das nicht, entfernen wir in örtlicher Betäubung nur einen schmalen Streifen am Nagelrand und veröden dort die Nagelwurzel. Der Nagel wächst danach schmaler nach.',
    ],
    selbst: [
      'Schneiden Sie die Zehennägel gerade und nicht zu kurz. Die Ecken sollen über die Haut hinausragen.',
      'Tragen Sie bequeme Schuhe mit genug Platz für die Zehen.',
      'Machen Sie bei Rötung täglich ein warmes Fußbad und trocknen Sie den Fuß gut ab.',
      'Mit Diabetes nie selbst schneiden oder bohren. Gehen Sie zur medizinischen Fußpflege.',
    ],
    bilder: {
      ursachen: 'eingewachsener-zehennagel-ursachen',
      behandlung: 'eingewachsener-zehennagel-behandlung',
      selbst: 'eingewachsener-zehennagel-selbst',
    },
    warnung:
      'Bitte rasch kommen, wenn sich die Rötung über den Zeh ausbreitet, Sie Fieber bekommen oder einen roten Streifen sehen. Mit Diabetes oder schlechter Durchblutung schon bei den ersten Zeichen.',
  },
  {
    id: 'kopflaeuse',
    name: 'Kopfläuse',
    zusatz: 'Pediculosis capitis',
    gebiet: 'haut',
    suche:
      'kopfläuse kopflaeuse läuse laeuse laus kopflaus pediculosis capitis pediculus nissen eier juckreiz kopfhaut kind kinder kita kindergarten schule läusemittel laeusemittel dimeticon silikonöl silikonoel permethrin pyrethrum läusekamm laeusekamm nissenkamm auskämmen auskaemmen nass auskämmen pflegespülung haarspülung tag 1 tag 5 tag 9 tag 13 tag 17 wiederholen zweite behandlung wiederzulassung infektionsschutzgesetz rki bettwäsche bettwaesche mützen muetzen kämme kaemme bürsten buersten plastiktüte',
    seiten: [
      {
        id: 'was',
        titel: 'Was sind Kopfläuse?',
        kurz: 'Kopfläuse',
        saetze: [
          'Kopfläuse sind kleine Insekten, zwei bis drei Millimeter groß. Sie leben nur auf dem Kopf des Menschen und ernähren sich von Blut aus der Kopfhaut.',
          'Ihre Eier kleben sie fest an die Haare, dicht an der Kopfhaut. Die leeren Hüllen heißen Nissen.',
          'Oft juckt die Kopfhaut, besonders hinter den Ohren und im Nacken. Manchmal merkt man aber auch gar nichts.',
          'Läuse sind lästig, aber harmlos. Sie übertragen bei uns keine Krankheiten.',
        ],
      },
      {
        id: 'ansteckung',
        titel: 'Wie bekommt man Läuse?',
        kurz: 'Ansteckung',
        bild: 'kopflaeuse-ansteckung',
        saetze: [
          'Läuse krabbeln direkt von Kopf zu Kopf, wenn die Haare sich berühren, etwa beim Spielen, Kuscheln oder Zusammenstecken der Köpfe.',
          'Sie können weder springen noch fliegen. Über Mützen, Kämme oder Kissen geht es nur selten.',
          'Läuse haben nichts mit fehlender Sauberkeit zu tun. Häufiges Haarewaschen schützt nicht.',
          'Haustiere bekommen und übertragen keine Kopfläuse.',
        ],
      },
      {
        id: 'behandlung',
        titel: 'Der Behandlungsplan',
        kurz: 'Behandlungsplan',
        bild: 'kopflaeuse-plan',
        saetze: [
          'An Tag 1 kommt ein Läusemittel ins Haar, zum Beispiel mit Dimeticon. Halten Sie sich genau an die Einwirkzeit aus der Packungsbeilage.',
          'Danach kämmen Sie die Haare nass mit einem Läusekamm aus, ebenso an Tag 5, 9 und 13.',
          'An Tag 8, 9 oder 10 wird das Läusemittel ein zweites Mal aufgetragen. So erwischen Sie die Läuse, die inzwischen aus den Eiern geschlüpft sind.',
          'An Tag 17 kämmen Sie zur Kontrolle ein letztes Mal. Finden Sie keine Läuse mehr, ist die Behandlung geschafft.',
        ],
      },
      {
        id: 'kaemmen',
        titel: 'Richtig nass auskämmen',
        kurz: 'Auskämmen',
        bild: 'kopflaeuse-kaemmen',
        saetze: [
          'Waschen Sie die Haare und geben Sie reichlich Pflegespülung hinein. Dann können die Läuse nicht weglaufen.',
          'Kämmen Sie die Haare erst mit einem normalen Kamm durch, dann Strähne für Strähne mit dem Läusekamm, direkt vom Ansatz bis zu den Spitzen.',
          'Streifen Sie den Kamm nach jedem Zug auf einem Küchentuch ab und schauen Sie, ob Läuse daran hängen.',
          'Kämmen Sie den ganzen Kopf durch, das dauert je nach Haarlänge eine halbe Stunde oder länger.',
        ],
      },
      {
        id: 'familie',
        titel: 'Familie, Kita und Schule',
        kurz: 'Familie und Kita',
        bild: 'kopflaeuse-familie',
        saetze: [
          'Kontrollieren Sie alle in der Familie durch nasses Auskämmen. Behandelt wird nur, wer auch Läuse hat.',
          'Eltern müssen Kita oder Schule Bescheid geben, auch wenn es unangenehm ist. Nur so lassen sich andere Kinder rechtzeitig untersuchen.',
          'Nach der ersten richtigen Behandlung mit einem Läusemittel darf Ihr Kind wieder in Kita oder Schule.',
          'Sagen Sie auch Freunden Bescheid, mit denen Ihr Kind in letzter Zeit eng gespielt hat.',
        ],
      },
      {
        id: 'zuhause',
        titel: 'Was zu Hause nötig ist',
        kurz: 'Zu Hause',
        bild: 'kopflaeuse-zuhause',
        saetze: [
          'Kämme, Bürsten und Haarspangen reinigen Sie in heißer Seifenlösung.',
          'Schlafanzug, Bettwäsche und Handtücher wechseln Sie einmal.',
          'Mützen, Schals und Kuscheltiere mit Kopfkontakt kommen für drei Tage in eine verschlossene Plastiktüte.',
          'Großes Putzen und Sprays gegen Insekten sind nicht nötig.',
        ],
      },
    ],
    warnung:
      'Bitte melden, wenn nach der zweiten Behandlung noch lebende Läuse da sind, die Kopfhaut nässt oder eitert, bei Säuglingen und in der Schwangerschaft schon vor der Behandlung.',
  },
  {
    id: 'impetigo',
    name: 'Borkenflechte',
    zusatz: 'Impetigo contagiosa',
    gebiet: 'haut',
    suche:
      'borkenflechte impetigo impetigo contagiosa grindflechte schmierflechte eiterflechte krusten honiggelb honiggelbe krusten bläschen blaeschen blasen kinder kita kindergarten schule ansteckend staphylokokken streptokokken bakterien gesicht mund nase hände haende antiseptisch octenidin povidon jod antibiotische creme salbe retapamulin fusidinsäure fusidinsaeure tabletten cefalexin cefadroxil flucloxacillin wiederzulassung 24 stunden rki infektionsschutzgesetz neurodermitis kratzen nägel naegel handtuch',
    was: [
      'Die Borkenflechte ist eine oberflächliche, sehr ansteckende Hautinfektion durch Bakterien. Sie trifft vor allem Kinder.',
      'Es beginnt mit kleinen roten Flecken und Bläschen, die schnell platzen. Danach bilden sich typische honiggelbe Krusten.',
      'Meist sitzt sie im Gesicht um Mund und Nase, aber auch an den Händen oder anderen Stellen.',
      'Die Stellen jucken oft, tun aber kaum weh. Behandelt heilt die Borkenflechte meist in ein bis zwei Wochen ohne Narben.',
    ],
    ursachen: [
      'Auslöser sind Staphylokokken oder Streptokokken. Sie dringen durch kleine Risse, Kratzer oder Insektenstiche in die Haut ein.',
      'Kinder mit Neurodermitis oder anderen juckenden Hautkrankheiten sind besonders oft betroffen.',
      'Die Bakterien gehen über die Hände und über gemeinsame Handtücher, Waschlappen oder Spielzeug auf andere über.',
      'Durch Kratzen trägt man sie auch auf neue Stellen am eigenen Körper.',
    ],
    behandlung: [
      'Bei wenigen kleinen Stellen reicht eine desinfizierende oder antibiotische Creme. Die Krusten weichen Sie vorher mit feuchten Umschlägen vorsichtig auf.',
      'Ist eine größere Fläche betroffen oder bessert sich nichts, gibt es ein Antibiotikum als Saft oder Tabletten.',
      'Kita oder Schule müssen informiert werden. Ihr Kind darf 24 Stunden nach Beginn der Antibiotika wieder hin, ohne Antibiotika erst nach dem Abheilen.',
      'Kommt die Borkenflechte immer wieder, schauen wir nach einer Grunderkrankung der Haut und machen einen Abstrich.',
    ],
    selbst: [
      'Waschen Sie sich oft und gründlich die Hände.',
      'Halten Sie die Fingernägel kurz und nicht kratzen.',
      'Jeder bekommt ein eigenes Handtuch. Handtücher und Waschlappen bei 60 Grad waschen.',
      'Die Stellen möglichst nicht berühren und locker abdecken.',
    ],
    bilder: {
      ursachen: 'impetigo-ursachen',
      behandlung: 'impetigo-behandlung',
      selbst: 'impetigo-selbst',
    },
    warnung:
      'Bitte melden bei Fieber, wenn sich die Stellen rasch ausbreiten oder tiefe Geschwüre bilden. Sofort, wenn in den Wochen danach der Urin dunkel oder bräunlich wird oder das Gesicht anschwillt.',
  },
];
