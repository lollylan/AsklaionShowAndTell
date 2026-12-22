import type { Krankheit } from './typen';

// Schnarchen, Schlafmessung und Kiefer.
//
// Schnarchen: das einfache Schnarchen ohne Atemaussetzer, abgegrenzt von der Schlafapnoe (eigener
// Eintrag in lunge.ts). Nach der S3-Leitlinie „Diagnostik und Therapie des Schnarchens des
// Erwachsenen“ (AWMF 017-068): keine Krankheit, Behandlung nur auf Wunsch.
//
// Schlafmessung und Schlaflabor: Messung zu Hause (Polygraphie) und Nacht im Schlaflabor
// (Polysomnographie). Stufen, Messgrößen und Dauer nach der Richtlinie des Gemeinsamen
// Bundesausschusses zu Polygraphie und Polysomnographie bei schlafbezogenen Atmungsstörungen.
//
// Kiefergelenkbeschwerden und Zähneknirschen: Beschwerden von Kaumuskeln und Kiefergelenk (CMD)
// und Pressen oder Knirschen (Bruxismus) nach der S3-Leitlinie „Diagnostik und Behandlung von
// Bruxismus“ (AWMF 083-027). Behandelt wird in der Zahnarztpraxis; hier steht, was man selbst
// tun kann und welche Kieferschmerzen eilen.

export const SCHLAF_KIEFER: Krankheit[] = [
  {
    id: 'schnarchen',
    name: 'Schnarchen',
    zusatz: 'ohne Atemaussetzer',
    gebiet: 'lunge',
    suche:
      'schnarchen schnarcher schnarcht rhonchopathie saegen sägen laut nachts partner partnerin gaumensegel zaepfchen zäpfchen weicher gaumen rachen rueckenlage rückenlage seitenlage seitenschlaefer alkohol uebergewicht übergewicht nase verstopft nasenspreizer nasenpflaster schnarchschiene zahnschiene unterkieferprotrusionsschiene protrusionsschiene ups schlafapnoe atempausen atemaussetzer abgrenzung hno',
    seiten: [
      {
        id: 'was',
        titel: 'Was ist Schnarchen?',
        kurz: 'Schnarchen',
        saetze: [
          'Im Schlaf erschlaffen die Muskeln im Rachen, und der Atemweg wird enger. Die Atemluft bringt dann das weiche Gewebe zum Flattern, vor allem das Gaumensegel mit dem Zäpfchen.',
          'Schnarchen ist sehr häufig und nimmt mit dem Alter zu. Männer schnarchen öfter als Frauen.',
          'Beim einfachen Schnarchen bleibt der Atemweg offen: Die Atmung läuft gleichmäßig weiter, und Sie schlafen erholsam.',
          'Nach heutigem Wissen ist einfaches Schnarchen keine Krankheit. Behandelt wird es, wenn es Sie oder die Menschen im selben Zimmer stört.',
        ],
      },
      {
        id: 'ursachen',
        titel: 'Was das Schnarchen verstärkt',
        kurz: 'Verstärker',
        saetze: [
          'Übergewicht ist der wichtigste Verstärker. Fett am Hals und an der Zunge engt den Rachen ein.',
          'Alkohol am Abend und Schlaf- oder Beruhigungsmittel lassen die Muskeln noch mehr erschlaffen. Auch Rauchen fördert das Schnarchen.',
          'In Rückenlage sinkt die Zunge nach hinten. Viele schnarchen nur oder vor allem auf dem Rücken.',
          'Eine verstopfte Nase zwingt zum Atmen durch den Mund, etwa bei Schnupfen, Allergie oder schiefer Nasenscheidewand. Auch ein langes Gaumensegel oder große Mandeln spielen eine Rolle.',
        ],
      },
      {
        id: 'apnoe',
        titel: 'Harmlos oder Schlafapnoe?',
        kurz: 'Schlafapnoe?',
        bild: 'schnarchen-apnoe',
        saetze: [
          'Wichtig ist die Abgrenzung zur Schlafapnoe. Dort fällt der Atemweg ganz zu, und die Atmung setzt immer wieder für Sekunden aus.',
          'Dafür sprechen Atempausen, die andere bei Ihnen beobachten, Aufschrecken mit Luftnot und ein unruhiger Schlaf.',
          'Am Tag fallen starke Müdigkeit, ungewolltes Einnicken, Kopfschmerzen am Morgen und Konzentrationsprobleme auf. Auch ein Bluthochdruck, der sich schwer einstellen lässt, kann ein Hinweis sein.',
          'Dann wird Ihr Schlaf gemessen, zuerst mit einem kleinen Gerät zu Hause. Oft gehört auch ein Blick in Nase und Rachen in der HNO-Praxis dazu.',
        ],
      },
      {
        id: 'hilfe',
        titel: 'Was hilft?',
        kurz: 'Was hilft?',
        bild: 'schnarchen-hilfe',
        saetze: [
          'Nehmen Sie ab, wenn Sie übergewichtig sind. Verzichten Sie abends auf Alkohol und möglichst auf das Rauchen; Schlafmittel nur nach Rücksprache.',
          'Schlafen Sie auf der Seite, wenn Sie vor allem auf dem Rücken schnarchen. Ein Kissen oder eine Weste mit Polster im Rücken verhindert das Zurückdrehen.',
          'Eine Zahnschiene aus der Zahnarztpraxis hält den Unterkiefer nachts etwas vorn und den Rachen weiter. Ist vor allem die Nase eng, lohnt es sich, die Nase behandeln zu lassen.',
          'Operationen am Gaumen kommen nur in ausgewählten Fällen infrage. Die Kosten für die Behandlung von reinem Schnarchen tragen die Krankenkassen meist nicht.',
        ],
      },
    ],
    warnung:
      'Lassen Sie es abklären, wenn jemand bei Ihnen Atempausen bemerkt, Sie nachts mit Luftnot aufschrecken oder tagsüber immer wieder einnicken. Wer am Steuer mit dem Schlaf kämpft, fährt nicht weiter.',
  },
  {
    id: 'schlaflabor',
    name: 'Schlafmessung und Schlaflabor',
    zusatz: 'Polygraphie, Polysomnographie',
    gebiet: 'untersuchungen',
    suche:
      'schlaflabor schlafmessung schlafuntersuchung schlafscreening polygraphie polygrafie pg polysomnographie polysomnografie psg schlafapnoe screening apnoe atemaussetzer atempausen schnarchen ahi apnoe-hypopnoe-index nasenbrille brustgurt fingerclip sauerstoff saettigung sättigung hirnstroeme hirnströme eeg schlafstadien tiefschlaf cpap maske einstellung muedigkeit müdigkeit tagesschlaefrigkeit tagesschläfrigkeit sekundenschlaf lungenarzt pneumologe hno schlafmedizin',
    seiten: [
      {
        id: 'wozu',
        titel: 'Wozu wird der Schlaf gemessen?',
        kurz: 'Wozu?',
        saetze: [
          'Die Messung zeigt, ob Ihre Atmung im Schlaf aussetzt, wie oft das passiert und ob dabei der Sauerstoff im Blut abfällt.',
          'Anlass sind meist lautes Schnarchen mit beobachteten Atempausen, starke Müdigkeit am Tag oder ein Bluthochdruck, der sich schwer einstellen lässt.',
          'Die Abklärung läuft in Stufen: zuerst das Gespräch mit einem Fragebogen zur Müdigkeit und die Untersuchung, dann eine Messung zu Hause. Ins Schlaflabor müssen Sie nur, wenn danach noch Fragen offen sind.',
          'Beide Messungen tun nicht weh und sind ungefährlich.',
        ],
      },
      {
        id: 'zuhause',
        titel: 'Die Messung zu Hause',
        kurz: 'Zu Hause',
        bild: 'schlaflabor-zuhause',
        saetze: [
          'Sie bekommen ein kleines Gerät mit nach Hause, meist aus einer Lungen- oder HNO-Praxis. Dort wird Ihnen gezeigt, wie Sie es abends anlegen.',
          'Ein dünner Schlauch an der Nase misst den Atemstrom. Gurte um Brust und Bauch messen die Atembewegung, ein Clip am Finger den Sauerstoff im Blut und den Puls.',
          'Das Gerät erfasst auch das Schnarchen und die Lage, in der Sie schlafen. Sie schlafen damit eine Nacht im eigenen Bett; für ein brauchbares Ergebnis sind mindestens sechs Stunden nötig.',
          'Am nächsten Tag geben Sie das Gerät zurück. Die Kurven werden ärztlich ausgewertet und mit Ihnen besprochen.',
        ],
      },
      {
        id: 'labor',
        titel: 'Die Nacht im Schlaflabor',
        kurz: 'Schlaflabor',
        bild: 'schlaflabor-nacht',
        saetze: [
          'Im Schlaflabor schlafen Sie in einem Einzelzimmer, in der Regel zwei Nächte hintereinander.',
          'Zusätzlich zu Atmung, Sauerstoff und Herzschlag werden hier die Hirnströme, die Augenbewegungen und die Muskelspannung gemessen. Dafür werden kleine Messfühler auf Kopfhaut, Gesicht und Beine geklebt.',
          'So lässt sich erkennen, wie tief Sie schlafen und wie oft Sie unbemerkt aufwachen. Kamera und Mikrofon zeichnen Bewegungen und Geräusche auf, und eine Fachkraft ist die ganze Nacht da.',
          'Trotz der Kabel schlafen die meisten besser als erwartet. Zur Toilette können Sie jederzeit, die Kabel werden dafür kurz abgesteckt.',
        ],
      },
      {
        id: 'ergebnis',
        titel: 'Was das Ergebnis bedeutet',
        kurz: 'Ergebnis',
        bild: 'schlaflabor-ergebnis',
        saetze: [
          'Gezählt wird, wie oft pro Stunde Schlaf die Atmung aussetzt oder deutlich flacher wird. Diese Zahl heißt Apnoe-Hypopnoe-Index, kurz AHI.',
          'Unter 5 pro Stunde gilt als normal. 5 bis 15 ist eine leichte, 15 bis 30 eine mittelschwere und über 30 eine schwere Schlafapnoe.',
          'Für die Behandlung zählt nicht nur die Zahl, sondern auch, wie müde Sie am Tag sind und welche Erkrankungen an Herz und Kreislauf Sie haben.',
          'Je nach Befund kommen Abnehmen, Schlafen in Seitenlage, eine Zahnschiene oder eine Atemmaske infrage. Die Maske wird in der Regel im Schlaflabor eingestellt.',
        ],
      },
      {
        id: 'vorbereitung',
        titel: 'So bereiten Sie sich vor',
        kurz: 'Vorbereitung',
        bild: 'schlaflabor-zuhause',
        saetze: [
          'Verbringen Sie den Tag wie gewohnt, aber ohne Mittagsschlaf. Ab dem Nachmittag bitte keinen Kaffee, keinen schwarzen Tee und keinen Alkohol.',
          'Nehmen Sie Ihre Medikamente wie immer, wenn nichts anderes besprochen ist. Bringen Sie Ihren Medikamentenplan mit.',
          'Nagellack oder künstliche Nägel an einem Finger bitte entfernen, sonst misst der Clip ungenau. Fürs Schlaflabor kommen Sie mit gewaschenen Haaren ohne Gel oder Spray und ohne Creme im Gesicht.',
        ],
      },
    ],
    warnung:
      'Wenn Sie am Steuer oder an Maschinen mit dem Schlaf kämpfen, fahren Sie bitte nicht selbst, bis das Ergebnis da ist und die Behandlung wirkt. Sagen Sie das bei der Anmeldung dazu, dann bekommen Sie schneller einen Termin.',
  },
  {
    id: 'kieferschmerz-knirschen',
    name: 'Kiefergelenkbeschwerden und Zähneknirschen',
    zusatz: 'CMD, Bruxismus',
    gebiet: 'kopf',
    bilder: { behandlung: 'kieferschmerz-knirschen-schiene', selbst: 'kieferschmerz-knirschen-selbst' },
    suche:
      'kiefergelenk kiefer kieferschmerzen kieferknacken knacken kiefersperre kieferklemme mund geht nicht auf zaehneknirschen zähneknirschen knirschen pressen zaehne zähne zusammenbeissen zusammenbeißen bruxismus schlafbruxismus wachbruxismus cmd craniomandibulaere craniomandibuläre kraniomandibulaere dysfunktion kaumuskel masseter schlaefe schläfe gesichtsschmerz ohrenschmerzen kopfschmerz aufbissschiene knirscherschiene beissschiene beißschiene schiene zahnarzt physiotherapie stress verspannung abrieb',
    was: [
      'Viele Menschen pressen oder knirschen mit den Zähnen, nachts im Schlaf oder tagsüber bei Anspannung, meist ohne es zu merken. Das Fachwort ist Bruxismus.',
      'Knirschen allein ist keine Krankheit. Es kann aber die Kaumuskeln und die Kiefergelenke überlasten und die Zähne abnutzen.',
      'Typisch sind Schmerzen oder Verspannung in Wange und Schläfe, oft morgens, Knacken oder Reiben im Kiefergelenk vor dem Ohr und ein Mund, der nicht mehr richtig aufgeht.',
      'Dazu kommen häufig Kopfschmerzen, Ohrenschmerzen bei gesundem Ohr oder empfindliche Zähne. Solche Beschwerden von Kaumuskeln und Kiefergelenk heißen zusammen CMD.',
    ],
    ursachen: [
      'Eine einzelne Ursache gibt es meist nicht. Am Tag steckt oft Anspannung dahinter; das nächtliche Knirschen wird im Schlaf vom Gehirn gesteuert.',
      'Verstärkt wird es durch viel Kaffee, Nikotin und Alkohol, durch schlechten Schlaf, Schlafapnoe und Sodbrennen. Auch manche Medikamente können Knirschen auslösen, etwa einige Mittel gegen Depression.',
      'Der Biss spielt eine kleinere Rolle, als man früher dachte. Zähne abzuschleifen, um das Knirschen zu beseitigen, wird nicht empfohlen.',
      'Knacken im Gelenk ohne Schmerzen ist häufig und muss meist nicht behandelt werden.',
    ],
    behandlung: [
      'Erste Anlaufstelle ist die Zahnarztpraxis. Dort werden Zähne, Kaumuskeln und Kiefergelenke untersucht.',
      'Eine Schiene für die Nacht schützt Zähne, Füllungen und Zahnersatz vor Abrieb. Das Pressen selbst stellt sie nicht ab, und die Muskeln entspannt sie nur vorübergehend.',
      'Gegen Schmerzen und Verspannung hilft Physiotherapie mit Übungen für zu Hause. Sinnvoll sind auch Entspannungsverfahren, bei großer Belastung eine Verhaltenstherapie.',
      'Medikamente gegen das Knirschen werden nicht empfohlen. Spritzen mit Botulinumtoxin in den Kaumuskel sind möglich, wenn nichts anderes hilft; die gesetzliche Kasse zahlt sie in der Regel nicht.',
    ],
    selbst: [
      'Der Merksatz für den Tag: Lippen zu, Zähne auseinander. In Ruhe berühren sich die Zähne nicht, die Zunge liegt locker am Gaumen.',
      'Kleben Sie farbige Punkte an Bildschirm, Handy oder Lenkrad. Bei jedem Blick darauf prüfen Sie: Presse ich gerade? Dann lassen Sie locker.',
      'Wärme und sanftes Massieren von Wange und Schläfe lösen die Verspannung. In schmerzhaften Phasen lieber weiche Kost, kein Kaugummi und nicht an Nägeln oder Stiften kauen.',
      'Abends weniger Kaffee, Alkohol und Nikotin. Dazu Bewegung und eine feste Entspannungsübung.',
    ],
    warnung:
      'Sofort 112, wenn Schmerzen im Unterkiefer zusammen mit Druck in der Brust, Luftnot oder kaltem Schweiß auftreten – das kann vom Herzen kommen. Rasch zum Arzt, wenn Sie über 50 sind und neu Schmerzen beim Kauen mit Kopfschmerz an der Schläfe oder Sehstörungen haben, wenn der Mund plötzlich nicht mehr auf- oder zugeht oder die Wange mit Fieber anschwillt.',
  },
];
