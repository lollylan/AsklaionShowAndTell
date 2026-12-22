import type { Krankheit } from './typen';

// Drei Themen aus der Männergesundheit, alle mit frei benannten Seiten und bewusst ohne Fotos
// (Intimbereich), nur mit Zeichnungen.
//
// - Vorhautverengung (Phimose) bei Jungen und Erwachsenen, mit der Paraphimose als Notfall.
//   Orientiert an der S2k-Leitlinie „Phimose und Paraphimose bei Kindern und Jugendlichen“
//   (AWMF 006-052, Stand 12/2021, verlängert) und an gesund.bund.de. Die Eichelentzündung hat
//   einen eigenen Eintrag (balanitis.ts).
// - Hodenschmerz: plötzlicher Hodenschmerz als Notfall, die Hodenverdrehung (Hodentorsion) und
//   ihre Abgrenzung zur Nebenhodenentzündung, die einen eigenen Eintrag hat
//   (kinder-mann-frau.ts). Orientiert an der S2k-Leitlinie „Akutes Skrotum im Kindes- und
//   Jugendalter“ (AWMF 006-023, in Überarbeitung) und gängigen Nachschlagewerken.
// - Testosteronmangel (Hypogonadismus des Mannes): wann messen, wann behandeln. Orientiert an der
//   Leitlinie der European Association of Urology (EAU) zum männlichen Hypogonadismus.

export const MANN: Krankheit[] = [
  {
    id: 'vorhautverengung',
    name: 'Vorhautverengung',
    zusatz: 'Phimose, Paraphimose',
    gebiet: 'bauch',
    suche:
      'vorhautverengung vorhautenge phimose paraphimose spanischer kragen vorhaut enge vorhaut vorhaut zu eng vorhaut geht nicht zurück vorhaut geht nicht zurueck vorhautverklebung verklebt präputium praeputium eichel penis glied jungen kinder säugling ballonieren kortisonsalbe kortison betamethason mometason clobetasol beschneidung zirkumzision circumcision vorhautplastik erweiterungsplastik frenulum vorhautbändchen vorhautbaendchen bändchen zu kurz lichen sclerosus narben einriss riss schmerzen erektion sex wasserlassen harnstrahl balanitis diabetes urologe kinderchirurg notfall',
    seiten: [
      {
        id: 'was',
        titel: 'Was ist eine Vorhautverengung?',
        kurz: 'Was ist das?',
        saetze: [
          'Die Vorhaut bedeckt die Eichel. Bei einer Vorhautverengung, der Phimose, lässt sie sich nicht oder nur unter Schmerzen über die Eichel zurückziehen.',
          'Bei kleinen Jungen ist das normal. Bei Jugendlichen und Männern sollte sich die Vorhaut frei zurückstreifen lassen, auch bei steifem Glied.',
          'Eine enge Vorhaut allein ist noch keine Krankheit. Behandelt wird, wenn sie Beschwerden macht: Schmerzen, Einrisse, Entzündungen, Probleme beim Wasserlassen oder beim Sex.',
          'Manchmal ist nur das Vorhautbändchen zu kurz. Dann spannt es bei der Erektion oder reißt ein. Ein kleiner Eingriff hilft.',
        ],
      },
      {
        id: 'kinder',
        titel: 'Bei Jungen meist normal',
        kurz: 'Bei Jungen',
        bild: 'vorhautverengung-kinder',
        saetze: [
          'Fast alle Jungen kommen mit einer engen, verklebten Vorhaut zur Welt. Das schützt die Eichel.',
          'Die Vorhaut löst und weitet sich von selbst, oft erst im Schulalter. Mit sieben Jahren ist sie noch bei etwa jedem zweiten Jungen eng, mit zehn Jahren bei etwa jedem dritten.',
          'Am Ende der Pubertät ist es nur noch etwa einer von hundert.',
          'Ziehen Sie die Vorhaut nie mit Gewalt zurück. Das tut weh und hinterlässt kleine Risse und Narben, die sie erst richtig eng machen.',
          'Bläht sich die Vorhaut beim Wasserlassen kurz auf, ist das bei kleinen Jungen meist harmlos. Waschen von außen genügt.',
        ],
      },
      {
        id: 'erwachsene',
        titel: 'Wenn die Vorhaut später eng wird',
        kurz: 'Später eng',
        bild: 'vorhautverengung-erwachsene',
        saetze: [
          'Wird die Vorhaut erst später eng, stecken meist Narben dahinter: nach wiederholten Entzündungen oder kleinen Einrissen.',
          'Häufig ist auch eine Hautkrankheit der Grund, der Lichen sclerosus. Die Vorhaut wird dabei weißlich, derb und eng. Er sollte immer behandelt werden.',
          'Diabetes fördert Entzündungen an Eichel und Vorhaut. Wird die Vorhaut neu eng, prüfen wir deshalb auch den Blutzucker.',
          'Typisch sind Schmerzen oder Einrisse bei der Erektion und beim Sex, ein dünner Harnstrahl und Entzündungen, die immer wiederkommen.',
        ],
      },
      {
        id: 'behandlung',
        titel: 'Salbe oder Operation',
        kurz: 'Behandlung',
        bild: 'vorhautverengung-behandlung',
        saetze: [
          'Zuerst wird meist eine Kortisonsalbe versucht: ein- bis zweimal täglich dünn auf den engen Ring der Vorhaut, vier Wochen lang.',
          'Bei den meisten wird die Vorhaut damit weit genug. Reicht es noch nicht, kann die Behandlung einmal wiederholt werden.',
          'Hilft die Salbe nicht, oder ist die Vorhaut stark vernarbt, wird operiert. Meist ist das die Beschneidung, bei der die Vorhaut entfernt wird. Manchmal lässt sie sich erweitern und erhalten.',
          'Kinder bekommen dafür eine Narkose, bei Jugendlichen und Erwachsenen reicht oft eine örtliche Betäubung.',
        ],
      },
      {
        id: 'paraphimose',
        titel: 'Notfall: Die Vorhaut klemmt hinter der Eichel',
        kurz: 'Notfall',
        bild: 'vorhautverengung-paraphimose',
        saetze: [
          'Wird eine enge Vorhaut hinter die Eichel gezogen und nicht wieder nach vorn geschoben, kann sie dort festklemmen. Das heißt Paraphimose.',
          'Der enge Ring schnürt ein. Vorhaut und Eichel schwellen an und schmerzen, das Zurückschieben gelingt dann nicht mehr.',
          'Das ist ein Notfall. In der Praxis oder Klinik wird die Schwellung ausgedrückt und die Vorhaut wieder nach vorn gebracht, meist mit örtlicher Betäubung.',
          'Vorbeugen: Schieben Sie die Vorhaut nach dem Waschen und nach dem Sex immer wieder ganz nach vorn.',
        ],
      },
    ],
    warnung:
      'Sofort kommen oder in die Notaufnahme, auch nachts: wenn die zurückgezogene Vorhaut festsitzt und die Eichel anschwillt. Am selben Tag melden, wenn kaum noch Urin kommt oder die Vorhaut stark gerötet und geschwollen ist.',
  },
  {
    id: 'hodenschmerz',
    name: 'Hodenschmerz',
    zusatz: 'akutes Skrotum, Hodentorsion',
    gebiet: 'beschwerden',
    suche:
      'hodenschmerz hodenschmerzen hoden schmerz schmerzen im hoden hodensack skrotum akutes skrotum hodentorsion hodenverdrehung verdrehter hoden torsion samenstrang samenstrangtorsion hydatide hydatidentorsion anhängsel anhaengsel nebenhodenentzündung nebenhodenentzuendung epididymitis orchitis leistenbruch eingeklemmt hernie harnleiterstein nierenstein nierenkolik hodenprellung tritt schlag verletzung hodentumor hodenkrebs knoten krampfader varikozele übelkeit erbrechen bauchweh bauchschmerzen jungen jugendliche notfall 112 urologie kinderchirurgie ultraschall doppler operation orchidopexie',
    seiten: [
      {
        id: 'notfall',
        titel: 'Plötzlicher Hodenschmerz ist ein Notfall',
        kurz: 'Notfall',
        saetze: [
          'Ein plötzlicher, starker Schmerz im Hoden oder Hodensack gilt als Notfall, bis das Gegenteil bewiesen ist. Das gilt besonders für Jungen und junge Männer.',
          'Der Hoden kann sich verdreht haben. Dann bekommt er kein Blut mehr und nimmt schon nach wenigen Stunden Schaden.',
          'In den ersten sechs Stunden lässt er sich meist retten. Danach sinkt die Chance schnell, nach zwölf Stunden ist er oft verloren.',
          'Deshalb nicht abwarten und nicht erst einen Termin ausmachen: sofort in die Klinik oder 112.',
        ],
      },
      {
        id: 'torsion',
        titel: 'Die Hodenverdrehung',
        kurz: 'Verdrehung',
        bild: 'hodenschmerz-torsion',
        saetze: [
          'Der Hoden hängt am Samenstrang, darin laufen seine Blutgefäße. Dreht sich der Hoden um diesen Strang, werden sie abgeklemmt. Das heißt Hodentorsion.',
          'Am häufigsten trifft es Jugendliche, seltener Säuglinge und Erwachsene. Oft passiert es ohne Anlass, auch nachts im Schlaf.',
          'Der Schmerz ist schlagartig da und sehr stark. Er zieht in Leiste und Unterbauch, oft mit Übelkeit und Erbrechen. Der Hoden steht höher und quer.',
          'In der Klinik wird sofort operiert: Der Hoden wird zurückgedreht und festgenäht, zur Sicherheit auch der Hoden der anderen Seite.',
          'Manchmal dreht sich der Hoden von selbst zurück, und der Schmerz verschwindet. Lassen Sie das trotzdem rasch abklären, es kann wieder passieren.',
        ],
      },
      {
        id: 'unterschied',
        titel: 'Verdrehung oder Entzündung?',
        kurz: 'Unterschied',
        bild: 'hodenschmerz-vergleich',
        saetze: [
          'Bei der Verdrehung ist der Schmerz schlagartig da, oft mit Übelkeit und meist ohne Fieber. Sie trifft vor allem Jungen und Jugendliche.',
          'Bei der Nebenhodenentzündung kommt der Schmerz langsam, über Stunden bis Tage. Oft sind Fieber und Brennen beim Wasserlassen dabei. Sie trifft meist erwachsene Männer.',
          'Sicher unterscheiden lässt sich das von außen nicht. Ein Ultraschall zeigt, ob der Hoden durchblutet ist.',
          'Bleibt ein Zweifel, wird operiert und nachgesehen. Das ist sicherer, als abzuwarten.',
        ],
      },
      {
        id: 'andere',
        titel: 'Was sonst dahinterstecken kann',
        kurz: 'Andere Ursachen',
        bild: 'hodenschmerz-ursachen',
        saetze: [
          'Bei Jungen vor der Pubertät verdreht sich oft nur ein kleines Anhängsel am Hoden. Das ist harmlos und heilt mit Schonung und Schmerzmittel. Ob es das ist, muss aber die Klinik klären.',
          'Ein eingeklemmter Leistenbruch macht eine schmerzhafte Schwellung in Leiste oder Hodensack, die sich nicht wegdrücken lässt. Auch das ist ein Notfall.',
          'Ein Stein im Harnleiter kann bis in den Hoden ausstrahlen. Der Hoden selbst ist dann unauffällig.',
          'Nach einem Tritt oder Schlag: Lässt der Schmerz nicht bald nach oder schwillt der Hodensack an, bitte am selben Tag untersuchen lassen.',
          'Ein Knoten im Hoden ohne Schmerz ist kein Notfall, gehört aber bald untersucht.',
        ],
      },
      {
        id: 'tun',
        titel: 'Was tun bei Hodenschmerz?',
        kurz: 'Was tun?',
        bild: 'hodenschmerz-tun',
        saetze: [
          'Plötzlicher, starker Schmerz: sofort in die Klinik oder 112, auch nachts und am Wochenende.',
          'Bis dahin am besten nichts essen und nichts trinken, falls eine Narkose nötig wird.',
          'Warten Sie nicht ab, ob es von selbst besser wird. Falsche Scham kostet Zeit.',
          'Für Eltern: Jungen klagen oft nur über Bauchweh. Fragen Sie bei plötzlichen Bauchschmerzen nach dem Hoden und schauen Sie nach.',
        ],
      },
    ],
    warnung:
      'Plötzlicher, starker Hodenschmerz: sofort in die Klinik oder 112, nicht abwarten. Das gilt auch bei Hodenschmerz mit Übelkeit oder Erbrechen und bei einer schmerzhaften Schwellung in der Leiste. Lässt der Schmerz von selbst nach, trotzdem am selben Tag untersuchen lassen.',
  },
  {
    id: 'testosteronmangel',
    name: 'Testosteronmangel',
    zusatz: 'Hypogonadismus beim Mann',
    gebiet: 'stoffwechsel',
    suche:
      'testosteronmangel testosteron mangel niedriges testosteron testosteronwert testosteronspiegel hypogonadismus altershypogonadismus late onset hypogonadism andropause wechseljahre mann klimakterium virile männerhormon maennerhormon geschlechtshormon androgene libido lust keine lust erektionsstörung erektionsstoerung potenz morgenerektion müdigkeit muedigkeit antriebslos muskelabbau bauchfett übergewicht uebergewicht adipositas diabetes opioide kortison anabolika doping hoden hirnanhangdrüse hirnanhangdruese hypophyse lh fsh shbg prolaktin freies testosteron testosterongel testosteronspritze depotspritze testosteronundecanoat ersatztherapie hormontherapie kinderwunsch unfruchtbarkeit spermien hämatokrit haematokrit psa prostata knochenschwund osteoporose urologe endokrinologe androloge',
    seiten: [
      {
        id: 'was',
        titel: 'Was ist ein Testosteronmangel?',
        kurz: 'Was ist das?',
        saetze: [
          'Testosteron ist das wichtigste männliche Geschlechtshormon. Es wird in den Hoden gebildet, gesteuert von der Hirnanhangdrüse.',
          'Ein Mangel liegt nur vor, wenn zwei Dinge zusammenkommen: typische Beschwerden und ein wiederholt zu niedriger Blutwert.',
          'Am deutlichsten weisen sexuelle Beschwerden darauf hin: weniger Lust, Erektionsstörungen und seltener Erektionen am Morgen.',
          'Müdigkeit, wenig Antrieb, gedrückte Stimmung, weniger Kraft und mehr Bauchfett können dazukommen. Sie haben aber oft andere Gründe.',
        ],
      },
      {
        id: 'ursachen',
        titel: 'Woher kommt ein Mangel?',
        kurz: 'Ursachen',
        bild: 'testosteronmangel-ursachen',
        saetze: [
          'Am häufigsten drücken Übergewicht, Diabetes Typ 2 und andere lange Krankheiten den Wert. Die Hoden sind dann gesund, aber gebremst.',
          'Auch Medikamente senken Testosteron, vor allem starke Schmerzmittel aus der Gruppe der Opioide und Kortison über längere Zeit. Ebenso Anabolika, oft noch lange nach dem Absetzen.',
          'Seltener sind die Hoden selbst geschädigt, etwa von Geburt an, nach einer Entzündung, Operation, Chemotherapie oder Bestrahlung. Oder die Hirnanhangdrüse gibt zu wenig Signal.',
          'Mit dem Alter sinkt Testosteron nur langsam. Die meisten älteren Männer haben normale Werte.',
        ],
      },
      {
        id: 'messen',
        titel: 'Wann und wie wird gemessen?',
        kurz: 'Messen',
        bild: 'testosteronmangel-messen',
        saetze: [
          'Gemessen wird nur bei Beschwerden. Eine Messung ohne Anlass, nur zur Vorsorge, wird nicht empfohlen.',
          'Der Wert schwankt über den Tag. Blut wird deshalb morgens zwischen sieben und zehn Uhr abgenommen, nüchtern.',
          'Ist der Wert niedrig, wird er an einem anderen Tag noch einmal bestimmt. Während einer akuten Krankheit ist er oft nur vorübergehend niedrig.',
          'Ab 12 Nanomol pro Liter, das sind 3,5 Nanogramm pro Milliliter, ist ein Mangel unwahrscheinlich. Unter 8 Nanomol pro Liter ist er deutlich. Dazwischen entscheiden Beschwerden und weitere Werte.',
          'Dazu kommen die Steuerhormone der Hirnanhangdrüse. Sie zeigen, ob die Ursache im Hoden oder in der Steuerung liegt.',
        ],
      },
      {
        id: 'behandlung',
        titel: 'Wann wird behandelt?',
        kurz: 'Behandlung',
        bild: 'testosteronmangel-behandlung',
        saetze: [
          'Zuerst geht es an die Ursache: abnehmen, mehr Bewegung, den Diabetes gut einstellen, wenn möglich ein Medikament wechseln. Das hilft auch gegen die Beschwerden.',
          'Bleiben Beschwerden und niedrige Werte, kann Testosteron ersetzt werden: als Gel, das täglich auf die Haut kommt, oder als Depotspritze etwa alle drei Monate.',
          'Nicht bei Kinderwunsch: Testosteron von außen bremst die Samenbildung. Auch nicht bei Prostata- oder Brustkrebs, bei zu dickem Blut und bei schwerer Herzschwäche.',
          'Vorher und unter der Behandlung werden Blutbild und PSA-Wert kontrolliert und die Prostata untersucht: nach drei, sechs und zwölf Monaten, danach einmal im Jahr.',
          'Sexuelle Beschwerden bessern sich oft nach etwa drei Monaten. Dann prüfen wir gemeinsam, ob die Behandlung hilft.',
        ],
      },
      {
        id: 'selbst',
        titel: 'Das können Sie selbst tun',
        kurz: 'Selbst tun',
        bild: 'testosteronmangel-selbst',
        saetze: [
          'Nehmen Sie am Bauch ab. Bauchfett senkt Testosteron, und wenig Testosteron fördert Bauchfett.',
          'Bewegen Sie sich regelmäßig, am besten auch mit Krafttraining. Schlafen Sie genug und trinken Sie wenig Alkohol.',
          'Finger weg von Testosteron, Anabolika und Hormonmitteln aus dem Internet oder dem Fitnessstudio. Sie legen die eigene Bildung lahm und können unfruchtbar machen.',
          'Wenn Sie ein Gel verwenden: Hände waschen und die Stelle bedecken. Kinder und Frauen dürfen nicht mit dem Gel in Berührung kommen.',
        ],
      },
    ],
    warnung:
      'Kein Testosteron bei Kinderwunsch und nie ohne ärztliche Kontrolle. Unter der Behandlung bitte melden bei einem geschwollenen, schmerzenden Bein, Luftnot, Brustschmerz oder wenn das Wasserlassen schwerer wird.',
  },
];
