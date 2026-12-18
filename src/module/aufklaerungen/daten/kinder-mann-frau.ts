import type { Krankheit } from './typen';

// Drei Themen aus Kinder-, Männer- und Frauengesundheit, alle mit frei benannten Seiten:
//
// - Kinderkrankheiten mit Ausschlag: Hand-Fuß-Mund-Krankheit, Ringelröteln, Windpocken, Masern
//   und eine Seite zu Kita, Schule und Schwangeren. Scharlach hat einen eigenen Eintrag.
//   Orientiert an den RKI-Ratgebern (Hand-Fuß-Mund-Krankheit, Ringelröteln, Windpocken, Masern),
//   den Empfehlungen der STIKO und dem Infektionsschutzgesetz (§ 34, Masernschutzgesetz).
// - Nebenhoden- und Prostataentzündung, mit der Hodenverdrehung (Hodentorsion) als Notfall.
//   Orientiert an der EAU-Leitlinie Urologische Infektionen und der S3-Leitlinie
//   Harnwegsinfektionen (AWMF); Dosierungen bewusst nicht im Text.
// - Regelschmerzen und Endometriose: was normal ist, was hilft, wann es nicht mehr normal ist,
//   Endometriose, Diagnose und Behandlung. Orientiert an der S2k-Leitlinie Diagnostik und Therapie
//   der Endometriose (AWMF, DGGG) und gesund.bund.de.

export const KINDER_MANN_FRAU: Krankheit[] = [
  {
    id: 'kinderkrankheiten',
    name: 'Kinderkrankheiten mit Ausschlag',
    zusatz: 'Hand-Fuß-Mund, Ringelröteln, Windpocken, Masern',
    gebiet: 'infekte',
    suche:
      'kinderkrankheiten kinderkrankheit ausschlag exanthem kind kinder fieber flecken bläschen blaeschen hand-fuß-mund-krankheit hand fuss mund krankheit hfmk coxsackie enteroviren ringelröteln ringelroeteln parvovirus b19 erythema infectiosum ohrfeigengesicht windpocken varizellen varicella wilde blattern sternenhimmel masern morbilli koplik mmr mmrv impfung stiko masernschutzgesetz impfpflicht impfpass kita kindergarten schule infektionsschutzgesetz ifsg besuchsverbot wiederzulassung meldepflicht gesundheitsamt schwangere schwangerschaft aciclovir juckreiz paracetamol',
    seiten: [
      {
        id: 'ueberblick',
        titel: 'Kinderkrankheiten mit Ausschlag',
        kurz: 'Überblick',
        saetze: [
          'Viele Viren lösen bei Kindern Fieber und einen Ausschlag aus. Die meisten Kinderkrankheiten heilen von selbst ab.',
          'Wie der Ausschlag aussieht und wo er beginnt, verrät oft schon, welche Krankheit es ist.',
          'Hand-Fuß-Mund-Krankheit und Ringelröteln sind meist harmlos. Windpocken und Masern sind sehr ansteckend, Masern sind gefährlich. Gegen beide schützt eine Impfung.',
          'Scharlach wird durch Bakterien ausgelöst und mit Antibiotikum behandelt. Dazu gibt es eine eigene Aufklärung.',
        ],
      },
      {
        id: 'hand-fuss-mund',
        titel: 'Hand-Fuß-Mund-Krankheit',
        kurz: 'Hand-Fuß-Mund',
        bild: 'kinderkrankheiten-hand-fuss-mund',
        saetze: [
          'Sie beginnt mit Fieber und Halsschmerzen. Dann kommen schmerzhafte Bläschen im Mund und rote Flecken oder Bläschen an Handflächen und Fußsohlen, oft auch am Po.',
          'Auslöser sind Darmviren. Sie stecken über Speichel, Bläschen und Stuhl an, im Stuhl noch wochenlang.',
          'Eine Behandlung gegen das Virus gibt es nicht. Wichtig ist, dass Ihr Kind genug trinkt. Kühle, weiche Speisen und ein Fiebermittel wie Paracetamol lindern die Schmerzen im Mund.',
          'Nach etwa einer Woche ist es vorbei. Wochen später lösen sich manchmal Finger- oder Fußnägel ab. Das ist harmlos, sie wachsen nach.',
        ],
      },
      {
        id: 'ringelroeteln',
        titel: 'Ringelröteln',
        kurz: 'Ringelröteln',
        bild: 'kinderkrankheiten-ringelroeteln',
        saetze: [
          'Zuerst wirkt es wie eine leichte Erkältung. Dann werden beide Wangen knallrot, wie nach einer Ohrfeige, und an Armen und Beinen erscheint ein Ausschlag wie Girlanden.',
          'Der Ausschlag kann wochenlang kommen und gehen, etwa nach Wärme oder Sonne. Wenn er da ist, steckt Ihr Kind kaum noch an.',
          'Erwachsene haben oft Gelenkschmerzen. Eine Impfung gibt es nicht.',
          'Achtung in der Schwangerschaft: Das Virus kann dem ungeborenen Kind schaden. Schwangere mit Kontakt melden sich bitte gleich in der Frauenarztpraxis. Ein Bluttest zeigt, ob sie geschützt sind.',
        ],
      },
      {
        id: 'windpocken',
        titel: 'Windpocken',
        kurz: 'Windpocken',
        bild: 'kinderkrankheiten-windpocken',
        saetze: [
          'Windpocken beginnen mit Fieber und stark juckenden roten Flecken. Daraus werden Bläschen, die aufplatzen und verkrusten. Alle Stufen gibt es gleichzeitig, auch auf der Kopfhaut und im Mund.',
          'Sie sind sehr ansteckend, über die Luft auch auf mehrere Meter. Ansteckend ist man ein bis zwei Tage vor dem Ausschlag, bis alle Bläschen verkrustet sind.',
          'Gegen den Juckreiz helfen kühlende Lotionen und Tropfen gegen Juckreiz. Schneiden Sie die Nägel kurz, damit keine Narben entstehen. Gegen Fieber eignet sich Paracetamol, Kinder dürfen keine Acetylsalicylsäure bekommen.',
          'Die STIKO empfiehlt zwei Impfungen, mit elf und mit fünfzehn Monaten, meist zusammen mit der Masernimpfung. Das Virus bleibt im Körper und kann später eine Gürtelrose auslösen.',
        ],
      },
      {
        id: 'masern',
        titel: 'Masern',
        kurz: 'Masern',
        bild: 'kinderkrankheiten-masern',
        saetze: [
          'Masern beginnen wie eine schwere Erkältung: hohes Fieber, Schnupfen, Husten und rote, lichtempfindliche Augen. Nach einigen Tagen kommt ein großfleckiger Ausschlag, erst hinter den Ohren, dann am ganzen Körper.',
          'Masern sind eine der ansteckendsten Krankheiten überhaupt und gefährlich: Lungen- und Ohrenentzündungen sind häufig, selten eine Gehirnentzündung. Die Abwehr ist danach lange geschwächt.',
          'Den sicheren Schutz geben zwei Impfungen, die erste mit elf, die zweite mit fünfzehn Monaten. Nach dem Masernschutzgesetz ist sie Pflicht für Kita und Schule.',
          'Erwachsene, die nach 1970 geboren sind, sollten ihren Impfpass prüfen lassen. Fehlende Impfungen holen wir nach.',
        ],
      },
      {
        id: 'kita',
        titel: 'Kita, Schule und Schwangere',
        kurz: 'Kita und Schule',
        bild: 'kinderkrankheiten-kita',
        saetze: [
          'Masern und Windpocken: Kita und Schule sind verboten. Informieren Sie die Einrichtung, wir melden es dem Gesundheitsamt.',
          'Wieder hin dürfen Kinder bei Windpocken, wenn alle Bläschen verkrustet sind, bei Masern frühestens fünf Tage nach Beginn des Ausschlags.',
          'Ringelröteln und Hand-Fuß-Mund: in der Regel kein Ausschluss. Ihr Kind darf wieder hin, wenn es fieberfrei ist und sich wohlfühlt.',
          'Schwangere mit Kontakt zu einer dieser Krankheiten melden sich bitte gleich.',
        ],
      },
    ],
    warnung:
      'Sofort melden oder 112: Ihr Kind ist kaum wach zu bekommen, hat einen steifen Nacken, einen Krampfanfall, Atemnot oder trinkt kaum. Ebenso bei Fieber mit Flecken, die unter einem daraufgedrückten Glas nicht verblassen. Bei Verdacht auf Masern bitte vorher anrufen.',
  },
  {
    id: 'nebenhoden-prostatitis',
    name: 'Nebenhoden- und Prostataentzündung',
    zusatz: 'Epididymitis, Prostatitis',
    gebiet: 'bauch',
    suche:
      'nebenhodenentzündung nebenhodenentzuendung nebenhoden epididymitis orchitis epididymoorchitis hodenentzündung hoden hodenschmerz hodenschwellung hodensack skrotum prostataentzündung prostataentzuendung prostata prostatitis akute prostatitis chronische prostatitis beckenschmerzsyndrom cpps chronisches beckenschmerzsyndrom dammschmerz damm brennen wasserlassen harnverhalt fieber schüttelfrost chlamydien gonokokken tripper e. coli antibiotika ceftriaxon doxycyclin levofloxacin ciprofloxacin tamsulosin alphablocker hodenbänkchen hochlagern kühlen hodentorsion hodenverdrehung samenstrang notfall urologie männer jungen',
    seiten: [
      {
        id: 'nebenhoden',
        titel: 'Was ist eine Nebenhodenentzündung?',
        kurz: 'Nebenhoden',
        saetze: [
          'Der Nebenhoden liegt hinten am Hoden. Dort reifen die Samenzellen. Bei einer Entzündung schwillt er an und schmerzt, meist auf einer Seite.',
          'Die Schmerzen beginnen langsam und werden über Stunden bis Tage stärker. Oft kommen Fieber und Brennen beim Wasserlassen dazu.',
          'Meist steigen Keime über Harnröhre und Samenleiter auf. Bei jüngeren Männern sind es oft Erreger, die beim Sex übertragen werden, wie Chlamydien. Bei älteren Männern sind es meist Keime aus den Harnwegen.',
          'Ganz plötzlicher, starker Hodenschmerz ist dagegen ein Notfall: Der Hoden kann sich verdreht haben.',
        ],
      },
      {
        id: 'nebenhoden-behandlung',
        titel: 'So wird die Nebenhodenentzündung behandelt',
        kurz: 'Behandlung',
        bild: 'nebenhoden-prostatitis-behandlung',
        saetze: [
          'Wir untersuchen Urin und machen einen Abstrich oder Urintest auf Geschlechtskrankheiten. Ein Ultraschall zeigt, ob der Hoden gut durchblutet ist.',
          'Sie bekommen ein Antibiotikum, meist für ein bis zwei Wochen. Nehmen Sie es so lange wie besprochen.',
          'Liegt eine Geschlechtskrankheit zugrunde, müssen sich Ihre Sexualpartner mitbehandeln lassen. Bis alle ausbehandelt sind, bitte kein Sex.',
          'Hochlagern, Kühlen, Schonung und Schmerzmittel wie Ibuprofen lindern. Der Schmerz lässt in wenigen Tagen nach, die Schwellung braucht oft Wochen.',
        ],
      },
      {
        id: 'prostata',
        titel: 'Akute Prostataentzündung',
        kurz: 'Prostata',
        bild: 'nebenhoden-prostatitis-prostata',
        saetze: [
          'Die Prostata liegt unter der Blase und umschließt die Harnröhre. Ist sie akut entzündet, kommen oft plötzlich Fieber und Schüttelfrost.',
          'Typisch sind Brennen beim Wasserlassen, häufiger Harndrang, ein schwacher Strahl und Schmerzen am Damm, also zwischen Hodensack und After.',
          'Die Behandlung ist ein Antibiotikum über mehrere Wochen, damit die Keime nicht in der Prostata bleiben. Bei hohem Fieber oder wenn kein Urin mehr kommt, gehört man in die Klinik.',
          'Der PSA-Wert ist bei einer Entzündung oft erhöht. Messen Sie ihn deshalb frühestens einige Wochen danach.',
        ],
      },
      {
        id: 'chronisch',
        titel: 'Chronische Beckenschmerzen',
        kurz: 'Chronisch',
        bild: 'nebenhoden-prostatitis-becken',
        saetze: [
          'Halten Schmerzen in Damm, Becken, Hoden oder beim Wasserlassen länger als drei Monate an, spricht man vom chronischen Beckenschmerzsyndrom.',
          'Meist finden sich dabei keine Keime. Verspannte Beckenbodenmuskeln, gereizte Nerven und Stress spielen eine Rolle. Gefährlich ist es nicht, und es ist kein Krebs.',
          'Ein Antibiotikum hilft nur, wenn Keime gefunden werden. Sonst helfen mehrere Bausteine zusammen: Tabletten, die die Prostata entspannen, Schmerzmittel, Wärme und Beckenboden-Physiotherapie.',
          'Bewegung und ein guter Umgang mit Stress gehören dazu. Oft braucht es Geduld, bis es besser wird.',
        ],
      },
      {
        id: 'torsion',
        titel: 'Achtung: Hodenverdrehung',
        kurz: 'Notfall',
        bild: 'nebenhoden-prostatitis-torsion',
        saetze: [
          'Dreht sich der Hoden um seinen Samenstrang, wird er nicht mehr durchblutet. Das heißt Hodentorsion.',
          'Typisch: ein plötzlicher, sehr starker Schmerz, oft mit Übelkeit. Am häufigsten bei Jungen und jungen Männern, auch aus dem Schlaf heraus.',
          'Nur eine schnelle Operation rettet den Hoden. Es zählen Stunden.',
          'Nicht abwarten und nicht selbst behandeln, sondern sofort in die Klinik.',
        ],
      },
    ],
    warnung:
      'Plötzlicher, starker Hodenschmerz, vor allem bei Jungen und jungen Männern: sofort in die Klinik oder 112, auch nachts. Kommt kein Urin mehr oder haben Sie hohes Fieber mit Schüttelfrost: noch heute kommen.',
  },
  {
    id: 'regelschmerzen-endometriose',
    name: 'Regelschmerzen und Endometriose',
    zusatz: 'Dysmenorrhö, Endometriose',
    gebiet: 'stoffwechsel',
    suche:
      'regelschmerzen regelschmerz periodenschmerzen periode menstruation menstruationsschmerzen menstruationsbeschwerden regelblutung regel tage unterleibsschmerzen unterbauchschmerzen krämpfe dysmenorrhö dysmenorrhoe prostaglandine endometriose endometrioseherde schokoladenzyste endometriom adenomyose gebärmutter gebaermutter gebärmutterschleimhaut eierstock bauchspiegelung laparoskopie ultraschall unerfüllter kinderwunsch unfruchtbarkeit kinderwunschzentrum endometriosezentrum schmerzen beim sex dyspareunie wärmflasche ibuprofen naproxen pille gestagen dienogest langzyklus frauenarzt gynäkologie',
    seiten: [
      {
        id: 'regelschmerzen',
        titel: 'Regelschmerzen: Was ist normal?',
        kurz: 'Regelschmerzen',
        saetze: [
          'Viele Frauen haben in den ersten Tagen der Regel krampfartige Schmerzen im Unterbauch, oft bis in Rücken und Beine. Manchmal kommen Übelkeit, Durchfall oder Kopfschmerzen dazu.',
          'Der Grund sind Botenstoffe, die Prostaglandine. Sie lassen die Gebärmutter sich zusammenziehen, damit die Schleimhaut abgestoßen wird.',
          'Solche Schmerzen beginnen meist kurz vor oder mit der Blutung und dauern ein bis drei Tage.',
          'Vor allem junge Frauen sind betroffen. Mit den Jahren oder nach einer Geburt wird es oft leichter.',
        ],
      },
      {
        id: 'linderung',
        titel: 'Was hilft bei Regelschmerzen?',
        kurz: 'Was hilft',
        bild: 'regelschmerzen-endometriose-hilfe',
        saetze: [
          'Wärme entspannt: eine Wärmflasche auf dem Bauch, ein warmes Bad.',
          'Bewegung und Sport lindern die Schmerzen, auch Spazierengehen hilft.',
          'Ibuprofen oder Naproxen bremsen die Prostaglandine. Nehmen Sie sie früh, gleich wenn die Schmerzen beginnen, und für ein bis zwei Tage regelmäßig.',
          'Auch die Pille und andere Hormone zur Verhütung machen die Regel meist schwächer und weniger schmerzhaft.',
        ],
      },
      {
        id: 'nicht-normal',
        titel: 'Wann ist es nicht mehr normal?',
        kurz: 'Nicht normal',
        bild: 'regelschmerzen-endometriose-zeichen',
        saetze: [
          'Die Schmerzen sind trotz Schmerzmittel so stark, dass Sie in Schule, Ausbildung oder Arbeit fehlen.',
          'Sie haben auch Schmerzen beim Sex, beim Stuhlgang oder beim Wasserlassen, besonders während der Regel.',
          'Die Schmerzen werden mit den Jahren stärker oder kommen auch außerhalb der Regel.',
          'Sie wünschen sich ein Kind, und es klappt nicht. Dann sollte immer auch an eine Endometriose gedacht werden.',
        ],
      },
      {
        id: 'endometriose',
        titel: 'Was ist Endometriose?',
        kurz: 'Endometriose',
        bild: 'regelschmerzen-endometriose-herde',
        saetze: [
          'Bei der Endometriose wächst Gewebe, das der Gebärmutterschleimhaut ähnelt, außerhalb der Gebärmutter: am Bauchfell, an den Eierstöcken, manchmal an Darm oder Blase.',
          'Diese Herde reagieren auf die Hormone des Zyklus. Sie entzünden sich, bluten und können vernarben und verkleben. Das macht die Schmerzen.',
          'Schätzungen nach ist etwa jede zehnte Frau betroffen. Endometriose ist gutartig und kein Krebs. Nach den Wechseljahren wird sie meist ruhig.',
          'Am Eierstock kann sich eine mit altem Blut gefüllte Zyste bilden, eine sogenannte Schokoladenzyste.',
        ],
      },
      {
        id: 'diagnose',
        titel: 'Wie wird Endometriose erkannt?',
        kurz: 'Diagnose',
        bild: 'regelschmerzen-endometriose-weg',
        saetze: [
          'Bis zur Diagnose vergehen oft viele Jahre, weil starke Regelschmerzen lange als normal gelten. Nehmen Sie Ihre Schmerzen ernst.',
          'Die Frauenärztin fragt genau nach, untersucht und macht einen Ultraschall durch die Scheide. Ein Schmerztagebuch hilft dabei.',
          'Sicher nachweisen lässt sich Endometriose mit einer Bauchspiegelung und einer Gewebeprobe. Herde können dabei gleich entfernt werden.',
          'Eine Bauchspiegelung ist nicht immer nötig, bevor eine Behandlung beginnt. Bei schweren Fällen hilft ein Endometriosezentrum.',
        ],
      },
      {
        id: 'behandlung',
        titel: 'So wird Endometriose behandelt',
        kurz: 'Behandlung',
        bild: 'regelschmerzen-endometriose-behandlung',
        saetze: [
          'Hormone lassen die Herde ruhen: meist ein Gestagen oder die Pille ohne Pause durchgehend genommen.',
          'Dazu kommen Schmerzmittel, Wärme und Bewegung, manchmal Physiotherapie.',
          'Eine Operation entfernt Herde und Zysten.',
          'Bei Kinderwunsch hilft ein Kinderwunschzentrum. Viele Frauen werden trotzdem schwanger.',
        ],
      },
    ],
    warnung:
      'Plötzliche, sehr starke Unterbauchschmerzen, Fieber, Kreislaufprobleme oder eine sehr starke Blutung: bitte sofort melden. Wenn Sie schwanger sein könnten, immer gleich – dann muss eine Eileiterschwangerschaft ausgeschlossen werden.',
  },
];
