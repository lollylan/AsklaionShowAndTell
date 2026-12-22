import type { Krankheit } from './typen';

// Haut und chronische Wunden im Alter: Juckreiz bei trockener Haut (Pruritus, Xerosis),
// offenes Bein (Ulcus cruris, venös und arteriell) und Druckgeschwür (Dekubitus).
// Schwerpunkt ist jeweils, was Betroffene und Angehörige selbst tun können: Basispflege,
// Kompression und Bewegung, Umlagern und früh erkennen.
// Grundlagen: S2k-Leitlinie Diagnostik und Therapie des chronischen Pruritus (AWMF 013-048),
// S2k-Leitlinie Diagnostik und Therapie des Ulcus cruris venosum (AWMF 037-009),
// S2k-Leitlinie Medizinische Kompressionstherapie der Extremitäten (AWMF 037-005),
// Einteilung des Dekubitus nach EPUAP, Expertenstandard Dekubitusprophylaxe in der Pflege (DNQP),
// dazu die Patienteninformationen von gesund.bund.de und gesundheitsinformation.de.

export const HAUT_ALTER_WUNDEN: Krankheit[] = [
  {
    id: 'juckreiz-trockene-haut',
    name: 'Juckreiz und trockene Haut im Alter',
    zusatz: 'Pruritus, Xerosis',
    gebiet: 'haut',
    suche:
      'juckreiz jucken juckt pruritus chronischer pruritus xerosis xerose xerosis cutis trockene haut altershaut alterspruritus pruritus senilis exsikkationsekzem austrocknungsekzem eczema craquele schuppig rissig spannt schienbein winter heizungsluft kratzen kratzspuren basispflege rückfettend rueckfettend eincremen creme lotion harnstoff urea glycerin menthol polidocanol kühlen kuehlen duschen seife syndet kortisoncreme antihistaminika niere leber galle diabetes schilddrüse schilddruese eisenmangel medikamente opioide abklären abklaeren blutabnahme',
    seiten: [
      {
        id: 'was',
        titel: 'Warum juckt die Haut im Alter?',
        kurz: 'Trockene Haut',
        saetze: [
          'Mit den Jahren bildet die Haut weniger Fett und speichert weniger Wasser. Die Schutzschicht wird dünn und rissig, die Haut trocknet aus.',
          'Trockene Haut ist im Alter eine der häufigsten Ursachen für Juckreiz. Sie spannt, schuppt fein und zeigt manchmal feine Risse wie ein ausgetrocknetes Flussbett.',
          'Am häufigsten juckt es an den Schienbeinen, an den Armen und am Rücken. Im Winter bei trockener Heizungsluft ist es meist schlimmer.',
          'Hält der Juckreiz länger als sechs Wochen an, heißt er chronisch. Dann schauen wir genauer nach der Ursache.',
        ],
      },
      {
        id: 'ursachen',
        titel: 'Was noch dahinterstecken kann',
        kurz: 'Ursachen',
        bild: 'juckreiz-trockene-haut-ursachen',
        saetze: [
          'Oft kommen mehrere Ursachen zusammen. Neben trockener Haut sind das vor allem Hautkrankheiten wie Ekzeme, Schuppenflechte, Nesselsucht oder Krätze.',
          'Auch innere Erkrankungen können jucken, ohne dass man an der Haut viel sieht: eine schwache Niere, Leber und Galle, Diabetes, die Schilddrüse oder Eisenmangel. Selten steckt eine Bluterkrankung dahinter.',
          'Manche Medikamente lösen Juckreiz aus, zum Beispiel starke Schmerzmittel aus der Gruppe der Opioide. Bringen Sie deshalb Ihren Medikamentenplan mit, auch frei gekaufte Mittel.',
          'Wir sehen uns die ganze Haut an und nehmen meist Blut ab. Je nach Ergebnis folgen ein Ultraschall oder die Überweisung in eine Hautarztpraxis.',
        ],
      },
      {
        id: 'pflege',
        titel: 'Basispflege: waschen und cremen',
        kurz: 'Pflege',
        bild: 'juckreiz-trockene-haut-pflege',
        saetze: [
          'Das Wichtigste ist die tägliche Pflege. Cremen Sie die Haut mindestens einmal am Tag mit einer rückfettenden Creme oder Lotion ein, am besten gleich nach dem Duschen.',
          'Gut sind Pflegemittel mit Harnstoff, auch Urea genannt, oder mit Glycerin. Sie binden Wasser in der Haut. Auf rissiger Haut kann Harnstoff kurz brennen.',
          'Duschen Sie kurz und lauwarm statt heiß, und baden Sie selten. Nehmen Sie ein mildes, seifenfreies Waschmittel und nur dort, wo es nötig ist.',
          'Tupfen Sie die Haut danach sanft trocken, statt zu rubbeln. Einreibungen mit Alkohol trocknen die Haut zusätzlich aus.',
        ],
      },
      {
        id: 'lindern',
        titel: 'Was gegen das Jucken hilft',
        kurz: 'Juckreiz lindern',
        bild: 'juckreiz-trockene-haut-lindern',
        saetze: [
          'Kratzen lindert nur kurz. Es verletzt die Haut, und die gereizte Haut juckt dann noch mehr – ein Kreislauf, der sich selbst antreibt.',
          'Besser ist Kühlen: ein feuchter, kühler Umschlag oder eine kühlende Lotion, etwa mit Menthol. Halten Sie die Nägel kurz, und drücken oder klopfen Sie die Stelle, statt zu kratzen.',
          'Tragen Sie weiche, luftige Kleidung aus Baumwolle und keine Wolle direkt auf der Haut. Schlafen Sie eher kühl, und sorgen Sie im Winter für nicht zu trockene Raumluft.',
          'Sind Stellen entzündet oder aufgekratzt, verschreiben wir für kurze Zeit eine Kortisoncreme. Tabletten gegen Allergie helfen bei trockener Haut meist wenig. Findet sich eine andere Ursache, wird diese behandelt.',
        ],
      },
    ],
    warnung:
      'Kommen Sie zeitnah, wenn der Juckreiz länger als sechs Wochen anhält, am ganzen Körper auftritt oder Sie nicht mehr schlafen lässt. Das gilt besonders bei Gewichtsverlust, Nachtschweiß, Fieber, gelber Haut, dunklem Urin oder wenn auch Angehörige jucken.',
  },
  {
    id: 'offenes-bein',
    name: 'Offenes Bein',
    zusatz: 'Ulcus cruris',
    gebiet: 'haut',
    suche:
      'offenes bein ulcus cruris ulkus unterschenkelgeschwür unterschenkelgeschwuer beingeschwür beingeschwuer ulcus cruris venosum arteriosum mixtum venös venoes arteriell chronische wunde wunde heilt nicht knöchel knoechel innenknöchel venenschwäche venenschwaeche chronisch venöse insuffizienz cvi krampfadern postthrombotisches syndrom pavk durchblutungsstörung durchblutungsstoerung kompression kompressionsverband wickeln binden kurzzugbinden ulkusstrumpf klettbandage kompressionsstrümpfe kompressionsstruempfe wundversorgung wundauflage verbandwechsel wundreinigung debridement feuchte wundbehandlung knöchel-arm-index abi duplex ultraschall wundrose wundmanagement',
    seiten: [
      {
        id: 'was',
        titel: 'Was ist ein offenes Bein?',
        kurz: 'Offenes Bein',
        saetze: [
          'Ein offenes Bein ist eine Wunde am Unterschenkel, die über Wochen nicht zuheilt. Heilt eine Wunde nach acht Wochen nicht, gilt sie als chronisch.',
          'Die Wunde ist nicht nur ein Hautproblem. Fast immer stecken kranke Blutgefäße dahinter: am häufigsten die Venen, seltener die Arterien, manchmal beide.',
          'Oft kündigt sie sich über Jahre an: geschwollene, schwere Beine, braune und harte Haut am Knöchel, Juckreiz. Dann genügt ein kleiner Stoß oder Kratzer, und die Haut geht auf.',
          'Ein offenes Bein kann heilen. Dafür muss aber die Ursache behandelt werden; eine Salbe oder ein Pflaster allein reicht nicht.',
        ],
      },
      {
        id: 'ursachen',
        titel: 'Venen oder Arterien?',
        kurz: 'Ursache',
        bild: 'offenes-bein-ursachen',
        saetze: [
          'Bei der Venenschwäche schließen die Venenklappen nicht mehr. Das Blut staut sich im Unterschenkel, der Druck schädigt die Haut. Die Wunde sitzt meist am Innenknöchel und nässt, das Bein ist geschwollen.',
          'Bei verengten Arterien kommt zu wenig Blut im Bein an. Die Wunde sitzt eher am Außenknöchel, am Schienbein oder an den Zehen, ist oft klein und schmerzt stark. Der Fuß ist kühl und blass.',
          'Deshalb wird jede solche Wunde untersucht, bevor behandelt wird: Wir tasten die Fußpulse und messen den Blutdruck an Arm und Knöchel. Ein Ultraschall zeigt Venen und Arterien.',
          'Auch Diabetes, Druckstellen oder selten ein Hauttumor können eine Wunde offen halten. Heilt sie trotz richtiger Behandlung nicht, wird spätestens nach etwa zwölf Wochen eine kleine Gewebeprobe entnommen.',
        ],
      },
      {
        id: 'kompression',
        titel: 'Kompression: das Wichtigste bei Venen',
        kurz: 'Kompression',
        bild: 'offenes-bein-kompression',
        saetze: [
          'Beim venösen offenen Bein ist Druck von außen die wichtigste Behandlung. Er presst die Venen zusammen, das gestaute Blut fließt ab, das Bein schwillt ab, und die Wunde kann heilen.',
          'Am Anfang wird das Bein meist mit Binden gewickelt, bis die Schwellung weg ist. Danach gibt es Wickelsysteme mit Klettverschluss oder zweilagige Strümpfe, die über den Wundverband passen.',
          'Die Kompression wirkt am besten, wenn Sie damit gehen: Die Wadenmuskeln pumpen das Blut gegen den festen Verband nach oben.',
          'Sind die Arterien verengt, kann fester Druck schaden. Dann wird die Kompression angepasst oder weggelassen, und zuerst wird die Durchblutung verbessert, etwa mit einem Eingriff an den Gefäßen.',
        ],
      },
      {
        id: 'wunde',
        titel: 'So wird die Wunde versorgt',
        kurz: 'Wundversorgung',
        bild: 'offenes-bein-wunde',
        saetze: [
          'Beim Verbandwechsel wird die Wunde gespült und gereinigt. Beläge und abgestorbenes Gewebe werden entfernt, weil die Wunde darunter nicht heilt.',
          'Wunden heilen am besten feucht. Deshalb kommt eine Wundauflage darauf, die die Wunde feucht hält und überschüssige Flüssigkeit aufnimmt. Welche passt, hängt davon ab, wie stark die Wunde nässt.',
          'Die Haut um die Wunde ist empfindlich und reagiert leicht allergisch. Pflegen Sie sie mit einer einfachen Creme ohne Duftstoffe, und geben Sie nichts auf eigene Faust in die Wunde.',
          'Antibiotika sind nur bei einer Infektion nötig. Schmerzen beim Verbandwechsel sagen Sie uns bitte, dagegen lässt sich etwas tun.',
        ],
      },
      {
        id: 'selbst',
        titel: 'Das können Sie selbst tun',
        kurz: 'Selbst tun',
        bild: 'offenes-bein-selbst',
        saetze: [
          'Bewegen Sie sich jeden Tag: Gehen ist die beste Medizin für die Venen. Im Sitzen hilft es, mit den Füßen zu wippen und zu kreisen.',
          'Langes Stehen und Sitzen mit hängenden Beinen staut das Blut. Legen Sie die Beine bei Venenschwäche zwischendurch hoch.',
          'Haben Sie Geduld: Die Heilung dauert oft Monate. Manchmal hilft ein Eingriff an den kranken Venen, damit die Wunde schneller heilt und seltener wiederkommt.',
          'Ist die Wunde zu, geht es mit Kompressionsstrümpfen weiter, und zwar auf Dauer. Ohne sie kommt das offene Bein oft wieder. Nicht rauchen und gute Blutzuckerwerte schützen die Gefäße.',
        ],
      },
    ],
    warnung:
      'Melden Sie sich gleich, wenn sich das Bein um die Wunde rötet, heiß wird oder anschwillt, die Wunde eitert oder übel riecht, die Schmerzen deutlich zunehmen oder Fieber dazukommt. Werden unter dem Verband die Zehen kalt, blau oder taub, nehmen Sie ihn ab und rufen Sie an.',
  },
  {
    id: 'dekubitus',
    name: 'Druckgeschwür',
    zusatz: 'Dekubitus',
    gebiet: 'alter',
    suche:
      'druckgeschwür druckgeschwuer dekubitus dekubitalulkus dekubitalgeschwür wundliegen wundgelegen durchliegen durchgelegen druckstelle drucknekrose druckverletzung bettlägerig bettlaegerig pflegebedürftig pflegebeduerftig rollstuhl lähmung laehmung steißbein steissbein kreuzbein ferse hüfte huefte sitzbein hinterkopf fingertest rötung roetung nicht wegdrückbar stadien grade kategorien epuap umlagern lagern lagerung positionswechsel 30 grad lagerung freilagerung fersen frei wechseldruckmatratze weichlagerungsmatratze antidekubitusmatratze sitzkissen scherkräfte scherkraefte inkontinenz mangelernährung mangelernaehrung eiweiß eiweiss wundversorgung häusliche krankenpflege haeusliche krankenpflege angehörige angehoerige',
    seiten: [
      {
        id: 'was',
        titel: 'Was ist ein Druckgeschwür?',
        kurz: 'Druckgeschwür',
        saetze: [
          'Ein Druckgeschwür entsteht, wenn Haut und Gewebe zu lange zwischen einem Knochen und der Unterlage eingeklemmt sind. Die kleinen Blutgefäße werden abgedrückt, das Gewebe bekommt keinen Sauerstoff mehr.',
          'Gesunde Menschen spüren den Druck und bewegen sich, auch im Schlaf. Wer sich nicht selbst bewegen kann oder den Druck nicht spürt, bleibt liegen, und die Haut nimmt Schaden.',
          'Zum Druck kommt oft Reibung, etwa wenn jemand im Bett nach unten rutscht oder über das Laken gezogen wird. Feuchte Haut durch Schweiß oder Urin ist zusätzlich verletzlich.',
          'Ein Druckgeschwür ist kein Schicksal. Viele lassen sich verhindern, wenn die gefährdeten Stellen regelmäßig entlastet und angesehen werden.',
        ],
      },
      {
        id: 'stellen',
        titel: 'Wo es entsteht und wer gefährdet ist',
        kurz: 'Gefährdete Stellen',
        bild: 'dekubitus-stellen',
        saetze: [
          'Gefährdet sind Stellen, an denen der Knochen dicht unter der Haut liegt. Im Liegen sind das vor allem Steißbein, Fersen, Hüften, Schulterblätter, Ellenbogen, Knöchel und Hinterkopf.',
          'Im Sitzen lastet das Gewicht auf den Sitzbeinen und dem Steiß. Auch Schläuche, Falten im Laken oder schlecht sitzende Hilfsmittel können drücken.',
          'Das Risiko ist hoch bei Bettlägerigkeit, im Rollstuhl, bei Lähmungen, Diabetes, Durchblutungsstörungen, Mangelernährung und Inkontinenz.',
          'Wer schon einmal ein Druckgeschwür hatte, bekommt an derselben Stelle leichter wieder eines.',
        ],
      },
      {
        id: 'stadien',
        titel: 'Früh erkennen: vier Stadien',
        kurz: 'Stadien',
        bild: 'dekubitus-stadien',
        saetze: [
          'Am Anfang ist die Haut nur gerötet, aber noch heil. Der Fingertest hilft: Drücken Sie etwa drei Sekunden mit dem Finger auf die Rötung und lassen Sie los. Bleibt sie rot, statt weiß zu werden, ist das ein Druckgeschwür im ersten Stadium.',
          'Im zweiten Stadium ist die oberste Hautschicht verletzt. Es zeigt sich eine Blase oder eine flache, offene Stelle.',
          'Im dritten Stadium sind alle Hautschichten zerstört, die Wunde reicht bis ins Fettgewebe. Im vierten liegen Muskeln, Sehnen oder Knochen frei.',
          'Unter Schorf oder dunkel verfärbter Haut kann der Schaden tiefer sein, als er aussieht. Bei dunkler Haut ist eine Rötung schwer zu sehen; achten Sie dann auf Wärme, Schwellung, Verhärtung und Schmerz.',
        ],
      },
      {
        id: 'vorbeugen',
        titel: 'Vorbeugen: bewegen und umlagern',
        kurz: 'Vorbeugen',
        bild: 'dekubitus-lagern',
        saetze: [
          'Das Wichtigste ist Bewegung. Jede Lageänderung entlastet die Haut, auch eine kleine. Fördern Sie alles, was die Person selbst noch kann.',
          'Wer sich nicht selbst bewegt, wird regelmäßig umgelagert: abwechselnd auf den Rücken und leicht schräg auf die rechte und die linke Seite. Wie oft, richtet sich nach der Haut und wird mit dem Pflegedienst festgelegt.',
          'Die Fersen liegen frei, mit einem Kissen unter den Waden. Beim Umlagern heben oder drehen Sie die Person, statt sie über das Laken zu ziehen.',
          'Bei hohem Risiko verordnen wir eine druckverteilende Matratze oder ein Sitzkissen. Im Rollstuhl wird das Gewicht häufig verlagert. Sehen Sie die gefährdeten Stellen jeden Tag an.',
        ],
      },
      {
        id: 'behandlung',
        titel: 'Behandlung und Pflege',
        kurz: 'Behandlung',
        bild: 'dekubitus-behandlung',
        saetze: [
          'Ohne Druckentlastung heilt kein Druckgeschwür. Die betroffene Stelle darf nicht mehr belastet werden, bis sie verheilt ist.',
          'Offene Wunden werden gereinigt und feucht verbunden, abgestorbenes Gewebe wird entfernt. Bei tiefen Wunden helfen manchmal ein Sogverband oder eine Operation.',
          'Eine Wunde braucht Baustoff zum Heilen: genug Eiweiß, Kalorien und Flüssigkeit. Halten Sie die Haut sauber und trocken, und wechseln Sie Einlagen häufig.',
          'Kleine Druckgeschwüre heilen bei guter Behandlung oft in wenigen Wochen, tiefe brauchen viel länger. Für die Wundversorgung zu Hause können wir häusliche Krankenpflege verordnen. Schmerzen lassen sich behandeln.',
        ],
      },
    ],
    warnung:
      'Entlasten Sie jede Rötung, die beim Fingerdruck nicht weiß wird, sofort und zeigen Sie sie uns am selben oder nächsten Tag. Rufen Sie gleich an, wenn eine Wunde größer wird, eitert, übel riecht, schwarz wird oder wenn Fieber, Schüttelfrost oder Verwirrtheit dazukommen.',
  },
];
