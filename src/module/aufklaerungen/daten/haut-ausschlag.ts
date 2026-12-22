import type { Krankheit } from './typen';

// Vier Hautausschläge, die in der Hausarztpraxis oft gezeigt und häufig verkannt werden:
//   - Röschenflechte (Pityriasis rosea): harmlos, heilt von selbst; Mutterfleck, Tannenbaum-Muster,
//     Geduld und Hautschonung, Hinweis für Schwangere.
//   - Wundsein in Hautfalten (Intertrigo): Wärme, Nässe, Reibung; trocken halten, Stoffstreifen,
//     Pilzcreme nur bei Pilz.
//   - Mundrose (periorale Dermatitis): Überpflegung und Kortison im Gesicht als Auslöser,
//     Nulltherapie als wichtigste Behandlung.
//   - Akne inversa (Hidradenitis suppurativa): chronische Entzündung der Haarwurzeln in den
//     Körperfalten, drei Stufen, Behandlung nach der S2k-Leitlinie von 2024 (AWMF 013-012).
// Weitere Quellen: gesund.bund.de (Intertrigo, Akne inversa), Fachinformationen für Ärzte und
// Patienten zu Pityriasis rosea und perioraler Dermatitis; für die beiden letzten gibt es keine
// deutsche Leitlinie. Fotos stehen in ../bildgebung.json (roeschenflechte, acne-inversa);
// Intertrigo und Mundrose bleiben ohne Foto.

export const HAUT_AUSSCHLAG: Krankheit[] = [
  {
    id: 'roeschenflechte',
    name: 'Röschenflechte',
    zusatz: 'Pityriasis rosea',
    gebiet: 'haut',
    suche:
      'röschenflechte roeschenflechte roschenflechte pityriasis rosea gibert schuppenröschen primärmedaillon primaermedaillon mutterfleck mutterplatte medaillon tannenbaum hautspaltlinien ovale flecken rumpf rücken ruecken brust bauch schuppen schuppung halskrause juckreiz ausschlag rosa rot fleckig herpesvirus hhv-6 hhv-7 nicht ansteckend heilt von selbst polidocanol kortisoncreme schwangerschaft schwanger',
    was: [
      'Die Röschenflechte ist ein harmloser Hautausschlag, der von selbst wieder verschwindet. Sie trifft vor allem junge Menschen zwischen 10 und 35 Jahren.',
      'Meist beginnt sie mit einem einzelnen ovalen, rosaroten Fleck am Rumpf, der am Rand fein schuppt. Er ist einige Zentimeter groß und heißt Mutterfleck.',
      'Ein bis zwei Wochen später folgen viele kleinere ovale Flecken an Brust, Bauch und Rücken. Am Rücken liegen sie schräg wie die Zweige eines Tannenbaums.',
      'Gesicht, Hände und Füße bleiben meist frei. Viele spüren Juckreiz, manche kaum, manche deutlich.',
    ],
    ursachen: [
      'Die Ursache ist nicht sicher geklärt. Vermutet werden bestimmte Herpesviren, die fast jeder seit der Kindheit in sich trägt und die wieder aktiv werden.',
      'Die Röschenflechte gilt als nicht ansteckend. Sie müssen niemanden meiden und dürfen zur Arbeit, in die Schule und zum Sport.',
      'Mit fehlender Sauberkeit hat sie nichts zu tun. Die meisten bekommen sie nur einmal im Leben.',
      'Ein Hautpilz, manche Medikamente oder eine Syphilis können ähnlich aussehen. Deshalb sehen wir uns den Ausschlag an und fragen nach neuen Medikamenten.',
    ],
    behandlung: [
      'Meist ist keine Behandlung nötig. Der Ausschlag heilt in der Regel in drei bis acht Wochen ab, manchmal dauert es bis zu drei Monate.',
      'Gegen den Juckreiz helfen leichte, kühlende Lotionen, zum Beispiel mit Polidocanol. Bei starkem Juckreiz kommen für kurze Zeit eine schwache Kortisoncreme oder Tabletten gegen Allergie dazu.',
      'Narben bleiben nicht. Auf dunklerer Haut können die Stellen noch eine Weile heller oder dunkler aussehen.',
      'Sind Sie schwanger, melden Sie sich bitte bald in Ihrer Frauenarztpraxis, vor allem in den ersten 15 Wochen.',
    ],
    selbst: [
      'Schonen Sie die Haut: kurz und lauwarm duschen, eine milde Waschlotion nehmen und nur trocken tupfen.',
      'Meiden Sie heiße Bäder, Sauna, starkes Schwitzen und scheuernde Kleidung. All das kann den Ausschlag anfachen und den Juckreiz verstärken.',
      'Tragen Sie lockere Kleidung aus Baumwolle. Zum Eincremen eignet sich eine leichte Lotion, sehr fette Salben sind ungünstig.',
      'Haben Sie Geduld. Dass in den ersten Wochen noch neue Flecken dazukommen, ist normal.',
    ],
    bilder: { behandlung: 'roeschenflechte-verlauf', selbst: 'roeschenflechte-selbst' },
    warnung:
      'Kommen Sie wieder, wenn der Ausschlag nach drei Monaten nicht abgeheilt ist, wenn Handflächen, Fußsohlen oder die Mundschleimhaut betroffen sind, wenn Fieber oder starkes Krankheitsgefühl dazukommen oder der Juckreiz Sie nicht schlafen lässt. In der Schwangerschaft bitte gleich melden.',
  },
  {
    id: 'intertrigo',
    name: 'Wundsein in Hautfalten',
    zusatz: 'Intertrigo, Hautwolf',
    gebiet: 'haut',
    suche:
      'intertrigo hautwolf wolf wund wundsein wundgescheuert wundreiben hautfalte hautfalten unter der brust brustfalte bauchfalte bauchschürze leiste leisten achsel pofalte gesäßfalte oberschenkel innenseite scheuern reibung schweiß schwitzen nässen brennen jucken rot rötung geruch hefepilz candida pilz soor windeldermatitis zinkpaste zinksalbe pilzcreme clotrimazol nystatin gaze kompresse leinenläppchen streifen trocken halten föhnen übergewicht adipositas diabetes inkontinenz bettlägerig pflege',
    was: [
      'Wo Haut auf Haut liegt, kann sie wund werden. Die Haut ist dann auf beiden Seiten der Falte rot, brennt oder juckt und nässt oft.',
      'Typische Stellen sind unter der Brust, in Bauchfalten, in den Leisten, in den Achseln, zwischen den Pobacken und an den Innenseiten der Oberschenkel.',
      'Besteht das Wundsein länger, können schmerzhafte Risse entstehen.',
      'Oft siedelt sich zusätzlich ein Hefepilz an. Dann sehen Sie häufig kleine rote Pünktchen oder Pusteln am Rand, und die Stelle riecht unangenehm.',
    ],
    ursachen: [
      'In der Falte reibt Haut auf Haut, und der Schweiß kann nicht verdunsten. Wärme, Nässe und Reibung weichen die oberste Hautschicht auf.',
      'Auf der aufgeweichten Haut vermehren sich Hefepilze, seltener Bakterien. Sie leben sonst harmlos auf der Haut.',
      'Häufiger ist das bei Übergewicht, Diabetes, starkem Schwitzen, Blasenschwäche, Bettlägerigkeit und geschwächter Abwehr.',
      'Es trifft aber auch Gesunde, etwa nach langem Wandern, Laufen oder Radfahren an warmen Tagen.',
    ],
    behandlung: [
      'Das Wichtigste: Die Falte muss trocken bleiben und darf nicht mehr scheuern. Bei leichtem Wundsein reicht das oft schon.',
      'Auf die gereizte Haut kommt dünn eine schützende Creme oder weiche Zinkpaste.',
      'Ist ein Pilz beteiligt, bekommen Sie eine Pilzcreme, meist für einige Wochen. Bei Bakterien hilft eine antibiotische Salbe.',
      'Bei starker Entzündung kommt für wenige Tage eine schwache Kortisoncreme dazu. Kehrt das Wundsein immer wieder, prüfen wir Ihren Blutzucker.',
    ],
    selbst: [
      'Waschen Sie die Falten täglich mit einer milden Waschlotion und trocknen Sie sie gründlich: sanft tupfen oder kühl föhnen.',
      'Legen Sie einen weichen Streifen aus Baumwolle oder Gaze in die Falte. Er saugt den Schweiß auf und trennt Haut von Haut. Wechseln Sie ihn täglich.',
      'Tragen Sie luftige Kleidung aus Baumwolle, beim Sport Funktionswäsche, und wechseln Sie Durchgeschwitztes bald.',
      'Lassen Sie so oft wie möglich Luft an die Stellen. Auf Dauer helfen Abnehmen und ein gut eingestellter Blutzucker.',
    ],
    bilder: {
      ursachen: 'intertrigo-ursachen',
      behandlung: 'intertrigo-behandlung',
      selbst: 'intertrigo-selbst',
    },
    warnung:
      'Kommen Sie zu uns, wenn es nach etwa einer Woche guter Pflege nicht besser wird, wenn die Stelle stark nässt, eitert, riecht oder die Rötung sich ausbreitet. Bei Fieber, starken Schmerzen oder einer rasch wachsenden, heißen Rötung bitte noch am selben Tag, besonders mit Diabetes.',
  },
  {
    id: 'periorale-dermatitis',
    name: 'Mundrose',
    zusatz: 'Periorale Dermatitis',
    gebiet: 'haut',
    suche:
      'mundrose periorale dermatitis perioral rosazeaartige dermatitis stewardessenkrankheit stewardessen-krankheit stewardess überpflegung ueberpflegung überpflegt zu viel creme kosmetik make-up feuchtigkeitscreme nachtcreme sonnencreme kortison cortison kortisoncreme hydrocortison steroid nasenspray asthmaspray ausschlag um den mund kinn nase nasolabialfalte augen periokulär knötchen pusteln pickel rötung brennen spannen freier rand lippen nulltherapie null-therapie schwarztee umschläge metronidazol erythromycin pimecrolimus doxycyclin minocyclin',
    was: [
      'Die Mundrose ist ein harmloser, aber lästiger Ausschlag im Gesicht. Rund um den Mund sitzen kleine rote Knötchen und Pusteln auf geröteter, leicht schuppender Haut.',
      'Typisch ist ein schmaler Streifen direkt um die Lippen, der frei bleibt. Der Ausschlag kann auch neben der Nase und um die Augen auftreten.',
      'Die Haut brennt und spannt, Juckreiz ist seltener. Mitesser wie bei Akne fehlen.',
      'Betroffen sind vor allem jüngere Frauen, aber auch Männer und Kinder. Die Mundrose ist nicht ansteckend und heilt in der Regel ohne Narben.',
    ],
    ursachen: [
      'Meist steckt zu viel Pflege dahinter: viele oder oft gewechselte Cremes, reichhaltige Tages- und Nachtcremes, Make-up, Sonnencreme. Die Schutzschicht der Haut quillt auf und wird durchlässig.',
      'Die gereizte Haut spannt, man cremt noch mehr, und es wird schlimmer. So entsteht ein Kreislauf.',
      'Der zweite große Auslöser ist Kortison im Gesicht, vor allem als Creme. Es bessert zunächst, doch nach dem Absetzen blüht der Ausschlag umso stärker auf.',
      'Wer empfindliche Haut hat oder zu Neurodermitis und Heuschnupfen neigt, bekommt die Mundrose leichter. Sonne kann sie verstärken.',
    ],
    behandlung: [
      'Die wichtigste Behandlung heißt Nulltherapie: Sie lassen im Gesicht alle Cremes, Make-up und Pflegeprodukte weg und waschen nur mit lauwarmem Wasser.',
      'Am Anfang wird es oft erst schlimmer, besonders nach Kortison. Das ist zu erwarten und kein Grund aufzugeben.',
      'Erste Besserung zeigt sich oft nach etwa drei Wochen. Bis alles abgeheilt ist, vergehen meist sechs bis zwölf Wochen, manchmal mehr.',
      'Reicht das nicht, verordnen wir ein Gel oder eine Creme, zum Beispiel mit Metronidazol, bei starkem Ausschlag für einige Wochen Tabletten mit einem Antibiotikum. Kortisoncremes helfen hier nicht, sie halten die Mundrose am Leben.',
    ],
    selbst: [
      'Halten Sie die Nulltherapie konsequent durch, auch wenn die Haut spannt. Jede neue Creme zum Beruhigen verlängert die Sache.',
      'Gegen das Spannen helfen kühle Umschläge mit schwarzem Tee: Tee abkühlen lassen, ein Tuch tränken und 10 bis 15 Minuten auflegen.',
      'Schützen Sie das Gesicht vor Sonne mit Hut und Schatten statt mit Sonnencreme.',
      'Nach dem Abheilen gilt: wenig Pflege, eine leichte Creme ohne Duftstoffe und nicht ständig wechseln.',
    ],
    bilder: {
      ursachen: 'periorale-dermatitis-kreislauf',
      behandlung: 'periorale-dermatitis-verlauf',
      selbst: 'periorale-dermatitis-selbst',
    },
    warnung:
      'Setzen Sie verordnete Kortisonsprays für Nase oder Lunge nicht eigenmächtig ab, sprechen Sie uns an. Kommen Sie wieder, wenn sich nach sechs Wochen ohne Cremes nichts bessert, wenn der Ausschlag sich stark ausbreitet, die Augenlider betroffen sind oder gelbe Krusten und Eiter auftreten.',
  },
  {
    id: 'acne-inversa',
    name: 'Akne inversa',
    zusatz: 'Hidradenitis suppurativa',
    gebiet: 'haut',
    suche:
      'akne inversa acne inversa hidradenitis suppurativa hs ai schweißdrüsenabszess schweissdruesenabszess schweißdrüsenentzündung abszess abszesse achsel achselhöhle leiste leisten genital gesäß po unter der brust knoten knötchen eiter fistel fisteln fistelgang gänge tunnel narben wiederkehrend immer wieder schub schübe hurley stufe stadium clindamycin doxycyclin rifampicin adalimumab secukinumab bimekizumab biologika operation ausschneiden deroofing rauchen rauchstopp übergewicht nassrasur selbsthilfe',
    seiten: [
      {
        id: 'was',
        titel: 'Was ist Akne inversa?',
        kurz: 'Die Krankheit',
        saetze: [
          'Akne inversa ist eine dauerhafte Entzündung der Haarwurzeln in den Körperfalten. Mit gewöhnlicher Akne hat sie trotz des Namens wenig zu tun.',
          'Es bilden sich tiefe, schmerzhafte Knoten und Abszesse, vor allem in den Achseln und Leisten, im Genital- und Afterbereich, am Gesäß und unter der Brust.',
          'Die Knoten kommen in Schüben wieder, oft an denselben Stellen. Sie können aufbrechen und Eiter entleeren; später entstehen Gänge unter der Haut und Narben.',
          'Die Krankheit ist nicht ansteckend und hat nichts mit fehlender Sauberkeit zu tun. Viele warten aus Scham jahrelang, dabei gilt: je früher behandelt wird, desto besser.',
        ],
      },
      {
        id: 'ursachen',
        titel: 'Wie entsteht sie?',
        kurz: 'Ursachen',
        bild: 'acne-inversa-haarwurzel',
        saetze: [
          'Der Haarkanal verstopft, staut sich und platzt in die Tiefe. Die Abwehr reagiert darauf übermäßig stark mit einer Entzündung. Bakterien sind nicht die eigentliche Ursache.',
          'Die Veranlagung spielt eine große Rolle: Bei etwa drei bis vier von zehn Betroffenen gibt es weitere Fälle in der Familie.',
          'Rauchen und Übergewicht sind die wichtigsten Verstärker. Dazu kommen Reibung, Schweiß, enge Kleidung und Nassrasur.',
          'Die Krankheit beginnt meist nach der Pubertät oder im jungen Erwachsenenalter.',
        ],
      },
      {
        id: 'stufen',
        titel: 'Drei Stufen',
        kurz: 'Stufen',
        bild: 'acne-inversa-stufen',
        saetze: [
          'Die Krankheit wird in drei Stufen eingeteilt. Danach richtet sich die Behandlung.',
          'Leicht: einzelne Knoten oder Abszesse, noch ohne Gänge und Narben.',
          'Mittel: Abszesse kehren wieder, es gibt einzelne Gänge und Narben, dazwischen liegt gesunde Haut.',
          'Schwer: Ein ganzes Gebiet ist von verbundenen Gängen, Abszessen und Narben durchzogen.',
        ],
      },
      {
        id: 'behandlung',
        titel: 'So wird behandelt',
        kurz: 'Behandlung',
        bild: 'acne-inversa-behandlung',
        saetze: [
          'Bei der leichten Form tragen Sie eine antibiotische Lösung mit Clindamycin auf. Einzelne akut entzündete Knoten lassen sich mit einer Kortisonspritze in den Knoten beruhigen.',
          'Bei mittlerer und schwerer Form kommen Antibiotika als Tabletten dazu, zum Beispiel Doxycyclin. Spätestens nach drei Monaten wird geprüft, ob das reicht.',
          'Reicht es nicht, gibt es Biologika: Spritzen unter die Haut, die die Entzündung gezielt bremsen. Das läuft über die Hautarztpraxis oder eine spezialisierte Klinik.',
          'Gänge und Narben heilen durch Medikamente nicht mehr ab, sie werden herausoperiert. Das bloße Aufschneiden eines Abszesses nimmt den Druck, verhindert aber nicht, dass er wiederkommt.',
        ],
      },
      {
        id: 'selbst',
        titel: 'Das können Sie selbst tun',
        kurz: 'Selbst tun',
        bild: 'acne-inversa-selbst',
        saetze: [
          'Hören Sie mit dem Rauchen auf, das ist der wichtigste bekannte Verstärker. Wir unterstützen Sie dabei.',
          'Bei Übergewicht hilft Abnehmen: weniger Reibung in den Falten, weniger Entzündung.',
          'Tragen Sie lockere, weiche Kleidung und rasieren Sie die Stellen nicht nass. Waschen Sie sie sanft, bei Bedarf mit einer antiseptischen Waschlotion.',
          'Drücken oder stechen Sie Knoten nicht selbst auf. Der Eiter kann dabei in die Tiefe gelangen.',
          'Die Krankheit belastet auch die Seele. Sprechen Sie mit uns darüber; vielen hilft der Austausch in einer Selbsthilfegruppe.',
        ],
      },
    ],
    warnung:
      'Kommen Sie bald bei einem neuen, stark schmerzhaften Knoten oder Abszess. Noch am selben Tag bei Fieber, Schüttelfrost, einer Rötung, die sich rasch ausbreitet, oder starkem Krankheitsgefühl. Und sprechen Sie uns an, wenn Sie sich niedergeschlagen fühlen oder sich immer mehr zurückziehen.',
  },
];
