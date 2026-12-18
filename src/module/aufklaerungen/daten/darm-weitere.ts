import type { Krankheit } from './typen';

// Weitere Darmthemen der Hausarztpraxis, alle mit den vier festen Seiten und je eigener Zeichnung:
//   - Chronische Verstopfung (Obstipation): wann es eine ist, Ursachen, Stufenplan der Behandlung,
//     Abführmittel sind bei richtiger Anwendung nicht schädlich, Toilettenhaltung mit Fußbank.
//     Orientiert an der S2k-Leitlinie Chronische Obstipation (DGVS/DGNM, AWMF 021-019).
//   - Divertikel und Divertikulitis: Unterschied, Beschwerden links unten, unkomplizierte
//     Entzündung oft ohne Antibiotika, Vorbeugung (Nüsse und Körner sind erlaubt).
//     Orientiert an der S3-Leitlinie Divertikelkrankheit/Divertikulitis (DGVS/DGAV, AWMF 021-020).
//   - Madenwürmer (Oxyuren, Enterobiasis): nächtlicher Juckreiz, Klebestreifen-Test, Mebendazol mit
//     Wiederholung nach zwei Wochen, ganze Familie mitbehandeln, Hygiene.
//     Orientiert an RKI und gesund.bund.de.

export const DARM_WEITERE: Krankheit[] = [
  {
    id: 'verstopfung',
    name: 'Chronische Verstopfung',
    zusatz: 'Obstipation',
    gebiet: 'bauch',
    suche:
      'verstopfung obstipation chronische obstipation stuhlgang stuhl hart harter stuhl pressen träger darm traeger darm darmträgheit darmtraegheit abführmittel abfuehrmittel laxans laxanzien macrogol movicol flohsamen flohsamenschalen psyllium ballaststoffe bisacodyl natriumpicosulfat laktulose lactulose prucaloprid opioide eisen schilddrüse schilddruese reizdarm fußbank fussbank toilettenhocker kotballen blähungen blaehungen bauchschmerzen',
    was: [
      'Von Verstopfung spricht man, wenn der Stuhlgang über Monate schwerfällt: Sie müssen stark pressen, der Stuhl ist hart oder klumpig, oder es bleibt das Gefühl, nicht leer zu sein.',
      'Auch seltener Stuhlgang gehört dazu – weniger als dreimal in der Woche. Normal ist alles von dreimal am Tag bis dreimal in der Woche.',
      'Der Stuhl bleibt lange im Dickdarm. Dort wird ihm immer mehr Wasser entzogen, er wird fest und schwer zu entleeren.',
      'Verstopfung ist sehr häufig, vor allem bei Frauen und im Alter. Sie ist lästig, aber meist nicht gefährlich.',
    ],
    ursachen: [
      'Oft kommt einiges zusammen: wenig Bewegung, wenig Ballaststoffe und zu wenig Trinken. Auch wer den Stuhldrang oft unterdrückt, macht es dem Darm schwer.',
      'Viele Medikamente verstopfen, vor allem starke Schmerzmittel (Opioide) und Eisentabletten, aber auch manche Mittel gegen Depression oder Bluthochdruck.',
      'Dahinter können auch eine Schilddrüsenunterfunktion, Diabetes, ein Reizdarm oder eine Störung des Beckenbodens stecken.',
      'Selten verengt etwas den Darm, etwa ein Tumor. Deshalb ist es wichtig, auf Warnzeichen zu achten.',
    ],
    behandlung: [
      'Wir gehen in Stufen vor. Zuerst kommen Ballaststoffe, genug Trinken und Bewegung. Gut helfen Flohsamenschalen, die im Darm aufquellen und den Stuhl weich machen.',
      'Reicht das nicht, kommt ein Abführmittel dazu. Gut verträglich ist Macrogol: Es hält Wasser im Stuhl und kann lange genommen werden. Andere Mittel sind Bisacodyl oder Natriumpicosulfat.',
      'Keine Sorge: Richtig angewendet schaden Abführmittel nicht, auch nicht über Jahre. Dass sich der Darm daran gewöhnt und träge wird, ist ein Irrtum.',
      'Hilft auch das nicht, gibt es weitere Medikamente und Untersuchungen beim Facharzt, zum Beispiel des Beckenbodens.',
    ],
    selbst: [
      'Essen Sie ballaststoffreich: Vollkorn, Gemüse, Obst, Hülsenfrüchte. Steigern Sie langsam, sonst bläht es.',
      'Trinken Sie über den Tag verteilt genug, und bewegen Sie sich täglich.',
      'Nehmen Sie sich Zeit, am besten nach dem Frühstück. Gehen Sie, sobald der Drang kommt.',
      'Stellen Sie die Füße auf eine Fußbank, sodass die Knie höher sind als die Hüfte, und beugen Sie sich leicht vor. So wird der Darmausgang gerade.',
    ],
    bilder: {
      ursachen: 'verstopfung-ursachen',
      behandlung: 'verstopfung-behandlung',
      selbst: 'verstopfung-selbst',
    },
    warnung:
      'Bitte kommen Sie bei Blut im Stuhl, ungewolltem Gewichtsverlust, wenn sich Durchfall und Verstopfung abwechseln oder die Verstopfung ab etwa 50 neu beginnt – dann ist eine Darmspiegelung sinnvoll. Sofort bei starken Bauchschmerzen, Erbrechen oder wenn keine Winde mehr abgehen.',
  },
  {
    id: 'divertikulitis',
    name: 'Divertikel und Divertikulitis',
    zusatz: 'Divertikelkrankheit',
    gebiet: 'bauch',
    suche:
      'divertikel divertikulitis divertikulose divertikelkrankheit divertikelentzündung divertikelentzuendung ausstülpung ausstuelpung darmwand dickdarm sigma sigmadivertikulitis linker unterbauch linksseitige appendizitis bauchschmerzen links unten fieber entzündung entzuendung abszess durchbruch perforation antibiotika operation sigmaresektion ballaststoffe nüsse nuesse körner koerner popcorn ultraschall ct crp darmspiegelung',
    was: [
      'Divertikel sind kleine Ausstülpungen der Darmwand, wie Säckchen nach außen. Sie sitzen meist im Dickdarm, oft links unten im Bauch.',
      'Im Alter haben viele Menschen Divertikel, die meisten merken nie etwas davon. Das heißt Divertikulose und muss nicht behandelt werden.',
      'Entzündet sich ein Divertikel, heißt das Divertikulitis. Typisch sind Schmerzen im linken Unterbauch, oft mit Fieber, Übelkeit, Verstopfung oder Durchfall.',
      'Wir tasten den Bauch, nehmen Blut ab und machen einen Ultraschall, manchmal ein CT.',
    ],
    ursachen: [
      'Mit dem Alter wird die Darmwand schwächer. Drückt der Darm beim Transport von festem Stuhl stark, stülpt sich die Wand an schwachen Stellen aus.',
      'Das Risiko steigt bei wenig Ballaststoffen, viel rotem Fleisch, Übergewicht, wenig Bewegung und Rauchen.',
      'Auch Schmerzmittel wie Ibuprofen oder Diclofenac und Kortison erhöhen das Risiko für eine schwere Entzündung.',
      'Selten kommt es zu Komplikationen: einer Eiteransammlung, einer Blutung oder einem Durchbruch der Darmwand.',
    ],
    behandlung: [
      'Eine leichte, unkomplizierte Entzündung behandeln wir meist zu Hause. Oft braucht es dabei kein Antibiotikum – wir kontrollieren Sie dann eng.',
      'Ein paar Tage leichte Kost oder Flüssiges entlasten den Darm. Gegen Schmerzen eignen sich Paracetamol oder Metamizol, nicht Ibuprofen.',
      'Bei Komplikationen, hohem Fieber oder schwachem Immunsystem gehört die Behandlung ins Krankenhaus, mit Antibiotika in die Vene.',
      'Eine Operation ist nur selten nötig. Nach dem Abheilen ist eine Darmspiegelung sinnvoll, wenn keine aktuelle vorliegt.',
    ],
    selbst: [
      'Essen Sie viele Ballaststoffe: Vollkorn, Gemüse, Obst, Hülsenfrüchte. Nüsse, Körner und Samen dürfen Sie ruhig essen.',
      'Bewegen Sie sich regelmäßig und halten Sie ein gesundes Gewicht.',
      'Hören Sie mit dem Rauchen auf, und essen Sie wenig rotes Fleisch.',
      'Nehmen Sie Schmerzmittel wie Ibuprofen nur, wenn nötig, und sprechen Sie mit uns.',
    ],
    bilder: {
      ursachen: 'divertikulitis-ursachen',
      behandlung: 'divertikulitis-behandlung',
      selbst: 'divertikulitis-selbst',
    },
    warnung:
      'Sofort kommen oder 112 bei starken, zunehmenden Bauchschmerzen, einem harten Bauch, hohem Fieber mit Schüttelfrost, Erbrechen oder Blut im Stuhl. Bitte auch melden, wenn es nach zwei bis drei Tagen nicht besser wird.',
  },
  {
    id: 'madenwuermer',
    name: 'Madenwürmer',
    zusatz: 'Oxyuren',
    gebiet: 'bauch',
    suche:
      'madenwürmer madenwuermer madenwurm oxyuren oxyuriasis enterobius enterobiasis würmer wuermer wurm wurmbefall wurmkur juckreiz after po popo nachts kinder kita kindergarten schule klebestreifen klebestreifentest tesafilm-test mebendazol pyrantel wurmmittel hygiene händewaschen haendewaschen fingernägel fingernaegel wäsche waesche 60 grad familie',
    was: [
      'Madenwürmer sind kleine, weiße Würmer, etwa einen Zentimeter lang, dünn wie ein Faden. Sie leben im Darm.',
      'Typisch ist starker Juckreiz am After, vor allem nachts. Dann kriechen die Weibchen heraus und legen ihre Eier ab. Kinder schlafen schlecht und sind unruhig.',
      'Madenwürmer sind die häufigsten Würmer bei uns und betreffen vor allem Kinder im Kita- und Grundschulalter. Mit fehlender Sauberkeit hat das nichts zu tun.',
      'Nachweisen lassen sie sich mit einem Klebestreifen: morgens vor dem Waschen kurz auf den After drücken, dann unter dem Mikroskop ansehen. Manchmal sieht man die Würmer auch im Stuhl.',
    ],
    ursachen: [
      'Die Eier gelangen über die Hände in den Mund. Beim Kratzen bleiben sie unter den Fingernägeln, und das Kind steckt sich immer wieder selbst an.',
      'Über Hände, Spielzeug, Bettwäsche, Handtücher und Staub stecken sich auch andere an, oft die ganze Familie.',
      'Die Eier überleben einige Tage bis Wochen in der Umgebung. Deshalb ist die Hygiene so wichtig.',
      'Haustiere übertragen keine Madenwürmer – sie kommen nur beim Menschen vor.',
    ],
    behandlung: [
      'Gut hilft ein Wurmmittel wie Mebendazol. Meist reicht eine Tablette.',
      'Nach zwei Wochen nehmen Sie die Tablette noch einmal. Die erste Gabe trifft nur die Würmer, nicht die Eier; die zweite erwischt die nachgewachsenen.',
      'Behandeln Sie alle im Haushalt zur selben Zeit mit, auch wenn sie keine Beschwerden haben. Sonst geht der Wurm hin und her.',
      'Für Schwangere und ganz kleine Kinder suchen wir ein passendes Mittel aus.',
    ],
    selbst: [
      'Fingernägel kurz schneiden und die Hände nach der Toilette und vor dem Essen gründlich waschen.',
      'Morgens den Po waschen oder duschen, so gehen die Eier der Nacht ab.',
      'Nachts eng anliegende Unterhose oder Schlafanzug tragen und täglich wechseln.',
      'Unterwäsche, Bettwäsche und Handtücher heiß waschen, mindestens bei 60 Grad.',
    ],
    bilder: {
      ursachen: 'madenwuermer-kreislauf',
      behandlung: 'madenwuermer-behandlung',
      selbst: 'madenwuermer-selbst',
    },
    warnung:
      'Bitte melden, wenn der Juckreiz nach der zweiten Tablette bleibt, bei Bauchschmerzen, Gewichtsverlust oder bei Mädchen mit Brennen beim Wasserlassen oder Ausfluss.',
  },
];
