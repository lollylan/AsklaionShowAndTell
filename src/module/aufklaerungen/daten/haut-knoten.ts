import type { Krankheit } from './typen';

// Flecken, Knoten und Verhornungen der Haut, die meist harmlos sind, aber richtig eingeordnet
// werden wollen: Muttermale beobachten (was normal ist, Selbstkontrolle, wann entfernt wird – als
// Ergänzung zum Eintrag „Schwarzer Hautkrebs“ in haut.ts, der Krebs, ABCDE-Regel und Behandlung
// erklärt), Lipom, Hühnerauge (mit Abgrenzung zur Dornwarze) und Steißbeinfistel.
// Orientiert an der S3-Leitlinie Prävention von Hautkrebs, der Krebsfrüherkennungs-Richtlinie des
// G-BA (Hautkrebs-Screening), den Angaben von gesund.bund.de zu Hühnerauge und Weichteilsarkomen
// (Warnzeichen bei Knoten) und der S3-Leitlinie Sinus pilonidalis (AWMF 081-009, Fassung 2026).
// Steißbeinfistel bewusst ohne Foto (Gesäßfalte), wie beim After.

export const HAUT_KNOTEN: Krankheit[] = [
  {
    id: 'muttermale',
    name: 'Muttermale beobachten',
    zusatz: 'Leberfleck, Pigmentnävus',
    gebiet: 'haut',
    suche:
      'muttermal muttermale leberfleck leberflecke leberflecken pigmentmal pigmentfleck naevus nävus naevi nävi naevuszellnaevus melanozytärer nävus pigmentnävus dysplastischer nävus atypisch brauner fleck dunkler fleck haut selbstkontrolle selbstuntersuchung hautcheck haut-check abcde hässliches entlein ugly duckling hautkrebsscreening hautkrebs-screening früherkennung vorsorge hautarzt dermatologe auflichtmikroskop dermatoskop fotodokumentation muttermal entfernen herausschneiden exzision lasern laser kosmetisch juckt blutet verändert sich sonnenschutz',
    seiten: [
      {
        id: 'was',
        titel: 'Was sind Muttermale?',
        kurz: 'Muttermale',
        saetze: [
          'Ein Muttermal ist eine gutartige Ansammlung von Pigmentzellen in der Haut. Das sind die Zellen, die der Haut ihre Farbe geben. Viele sagen auch Leberfleck dazu.',
          'Fast jeder Mensch hat Muttermale. Die meisten entstehen in der Kindheit und Jugend; wie viele es werden, liegt an der Veranlagung und an der Sonne, die die Haut abbekommen hat.',
          'Die allermeisten Muttermale bleiben ein Leben lang harmlos. Sie müssen weder behandelt noch entfernt werden.',
          'Beobachten lohnt sich trotzdem: Schwarzer Hautkrebs sieht am Anfang oft aus wie ein Muttermal. Früh erkannt, ist er meist heilbar.',
        ],
      },
      {
        id: 'auffaellig',
        titel: 'Harmlos oder auffällig?',
        kurz: 'Auffällig?',
        bild: 'muttermale-vergleich',
        saetze: [
          'Ein harmloses Muttermal ist meist rund oder oval, gleichmäßig braun, scharf begrenzt und eher klein. Vor allem bleibt es über Jahre gleich.',
          'Ihre Muttermale sehen sich untereinander ähnlich. Auffällig ist das „hässliche Entlein“: ein Fleck, der ganz anders aussieht als alle anderen.',
          'Auffällig ist auch jede Veränderung: Ein Fleck wächst, wird dunkler oder mehrfarbig, bekommt einen unscharfen Rand oder wird erhaben.',
          'Ein Fleck, der juckt, nässt oder blutet, ohne dass Sie sich verletzt haben, gehört ebenfalls angeschaut. Die genaue ABCDE-Regel finden Sie beim Thema „Schwarzer Hautkrebs“.',
        ],
      },
      {
        id: 'kontrolle',
        titel: 'So kontrollieren Sie Ihre Haut',
        kurz: 'Selbstkontrolle',
        bild: 'muttermale-selbstkontrolle',
        saetze: [
          'Sehen Sie sich alle paar Monate einmal ganz an: bei gutem Licht, vor einem großen Spiegel, mit einem Handspiegel für die Rückseite.',
          'Gehen Sie von Kopf bis Fuß vor. Gern vergessen werden Kopfhaut, die Haut hinter den Ohren, Rücken und Po, Fußsohlen, Zehenzwischenräume und Nägel.',
          'Für Rücken und Kopfhaut hilft eine zweite Person. Die Kopfhaut lässt sich mit einem Föhn Strähne für Strähne freilegen.',
          'Machen Sie Fotos von auffälligen Flecken, am besten mit einem Lineal daneben. So sehen Sie beim nächsten Mal sicher, ob sich etwas verändert hat.',
        ],
      },
      {
        id: 'arzt',
        titel: 'Screening und Hautarzt',
        kurz: 'Screening',
        bild: 'muttermale-vergleich',
        saetze: [
          'Ab 35 Jahren zahlt die gesetzliche Krankenkasse derzeit alle zwei Jahre ein Hautkrebs-Screening. Dabei wird die ganze Haut angeschaut. Manche Kassen zahlen es schon früher.',
          'Die Selbstkontrolle ersetzt das nicht – und umgekehrt: Zwischen den Terminen sind Sie es, der Veränderungen zuerst bemerkt.',
          'Haben Sie sehr viele Muttermale, etwa mehr als 50, ungewöhnlich aussehende Muttermale oder Hautkrebs in der Familie, sind Kontrollen in der Hautarztpraxis in kürzeren Abständen sinnvoll.',
          'Dort wird ein Fleck mit einem Auflichtmikroskop stark vergrößert angesehen. Manche Flecken werden fotografiert und nach einigen Monaten verglichen.',
        ],
      },
      {
        id: 'entfernen',
        titel: 'Wann wird ein Muttermal entfernt?',
        kurz: 'Entfernen',
        bild: 'muttermale-entfernen',
        saetze: [
          'Entfernt wird ein Muttermal, wenn es verdächtig aussieht. Es wird in örtlicher Betäubung ganz herausgeschnitten und immer unter dem Mikroskop untersucht.',
          'Lassen Sie Muttermale nicht weglasern oder verätzen, und versuchen Sie es nie selbst. Dann kann niemand mehr prüfen, was es war.',
          'Stört ein harmloses Muttermal nur das Aussehen, ist das Entfernen möglich, aber in der Regel keine Kassenleistung.',
        ],
      },
    ],
    warnung:
      'Bitte bald zeigen, wenn ein Muttermal wächst, seine Farbe oder Form verändert, juckt, nässt oder blutet, wenn ein neuer dunkler Fleck ganz anders aussieht als die übrigen oder wenn unter einem Nagel ein dunkler Streifen entsteht.',
  },
  {
    id: 'lipom',
    name: 'Lipom',
    zusatz: 'Fettgewebsknoten',
    gebiet: 'haut',
    bilder: { ursachen: 'lipom-vergleich', selbst: 'lipom-warnzeichen' },
    suche:
      'lipom lipome fettgewebsknoten fettknoten fettgeschwulst fettgewebsgeschwulst fettgewebstumor fettbeule knoten unter der haut knubbel beule weich verschieblich gutartig lipomatose multiple lipome familiär angiolipom liposarkom sarkom weichteiltumor weichteilsarkom grützbeutel atherom lymphknoten ultraschall sonographie mrt herausschneiden exzision operation örtliche betäubung kosmetisch narbe',
    was: [
      'Ein Lipom ist ein gutartiger Knoten aus Fettgewebe. Er liegt meist direkt unter der Haut, in einer dünnen Hülle.',
      'Er fühlt sich weich bis prall an, lässt sich unter der Haut hin und her schieben und tut in der Regel nicht weh. Die Haut darüber sieht normal aus.',
      'Lipome wachsen sehr langsam, oft über Jahre. Häufig sitzen sie an Rumpf, Schultern, Nacken, Armen oder Oberschenkeln.',
      'Sie sind häufig, vor allem ab dem mittleren Alter. Ein Lipom ist kein Krebs und wird praktisch nie zu Krebs.',
    ],
    ursachen: [
      'Warum Lipome entstehen, ist nicht genau bekannt. Oft liegt es in der Familie; manche Menschen haben gleich mehrere.',
      'Mit Übergewicht haben Lipome nichts zu tun. Durch Abnehmen verschwinden sie nicht.',
      'Meist reicht das Abtasten, um ein Lipom zu erkennen. Ein Grützbeutel sitzt dagegen in der Haut selbst, ist fester und hat oft eine kleine Pore.',
      'Sind wir unsicher, hilft ein Ultraschall. Sehr selten steckt hinter einem Knoten ein bösartiger Tumor des Weichgewebes – deshalb achten wir auf die Warnzeichen.',
    ],
    behandlung: [
      'Ein Lipom, das nicht stört, darf bleiben. Es muss nicht entfernt und nicht regelmäßig kontrolliert werden, solange es sich nicht verändert.',
      'Drückt es, schmerzt es, stört es an Kleidung oder Gurt oder belastet Sie das Aussehen, kann es herausgeschnitten werden – meist ambulant in örtlicher Betäubung.',
      'Dabei wird der Knoten samt Hülle entfernt und unter dem Mikroskop untersucht. Es bleibt eine kleine Narbe; selten kommt ein Lipom an derselben Stelle wieder.',
      'Ist der Knoten groß, liegt er tief oder wächst er rasch, wird er vor einem Eingriff genauer untersucht, meist mit einem MRT. Stört nur das Aussehen, zahlt die Kasse das Entfernen in der Regel nicht.',
    ],
    selbst: [
      'Tasten Sie den Knoten alle paar Monate ab, und merken Sie sich die Größe. Ein Foto mit Lineal oder ein Vergleich wie „kirschgroß“ hilft.',
      'Drücken und quetschen Sie nicht daran. Salben, Massagen oder Wärme lösen ein Lipom nicht auf.',
      'Zeigen Sie uns jeden neuen Knoten einmal, auch wenn er nicht weh tut.',
    ],
    warnung:
      'Bitte bald zeigen, wenn ein Knoten rasch wächst, größer als etwa fünf Zentimeter ist, hart ist oder sich nicht verschieben lässt, schmerzt oder tief im Muskel sitzt. Wird er rot, heiß und sehr schmerzhaft, kommen Sie am selben Tag.',
  },
  {
    id: 'huehnerauge',
    name: 'Hühnerauge',
    zusatz: 'Clavus',
    gebiet: 'haut',
    suche:
      'hühnerauge huehnerauge hühneraugen huehneraugen clavus klavus heloma leichdorn krähenauge hornhaut schwiele kallus verhornung hornkegel dorn kern zehe zehen kleiner zeh zwischen den zehen fußsohle fußballen druckstelle enge schuhe hammerzehe krallenzehe hallux valgus spreizfuß dornwarze warze unterschied salicylsäure hühneraugenpflaster harnstoff urea bimsstein fußbad druckschutz polsterring einlagen podologie podologe fußpflege diabetes diabetischer fuß',
    seiten: [
      {
        id: 'was',
        titel: 'Was ist ein Hühnerauge?',
        kurz: 'Hühnerauge',
        saetze: [
          'Ein Hühnerauge ist eine runde, dick verhornte Hautstelle. Es entsteht dort, wo die Haut immer wieder Druck und Reibung aushalten muss.',
          'In der Mitte sitzt ein harter, glasiger Kern aus Horn. Er reicht wie ein Dorn in die Tiefe und drückt auf die empfindliche Haut darunter.',
          'Deshalb tut ein Hühnerauge beim Stehen, Gehen und auf Druck oft stechend weh.',
          'Am häufigsten sitzt es auf den Zehen, über den Zehengelenken, an der Fußsohle oder zwischen zwei Zehen. Dort ist es durch die Feuchtigkeit weich und weißlich.',
        ],
      },
      {
        id: 'warze',
        titel: 'Hühnerauge oder Warze?',
        kurz: 'Oder Warze?',
        bild: 'huehnerauge-vergleich',
        saetze: [
          'An der Fußsohle wird ein Hühnerauge leicht mit einer Dornwarze verwechselt. Beide sind verhornt und tun beim Gehen weh.',
          'Das Hühnerauge hat in der Mitte einen glasigen Kern und sitzt genau an einer Druckstelle.',
          'Die Dornwarze hat keinen Kern, dafür oft kleine dunkle Pünktchen. Sie kommt von Viren, ist ansteckend und kann auch dort sitzen, wo nichts drückt.',
          'Die Behandlung ist verschieden. Sind Sie unsicher, sehen wir uns die Stelle an.',
        ],
      },
      {
        id: 'ursachen',
        titel: 'Wie entsteht es?',
        kurz: 'Ursachen',
        bild: 'huehnerauge-ursachen',
        saetze: [
          'Die Haut schützt sich gegen Druck, indem sie mehr Hornhaut bildet. Hält der Druck an einer kleinen Stelle an, wächst die Hornhaut dort nach innen.',
          'Der häufigste Grund sind Schuhe, die zu eng, zu spitz oder zu hoch sind. Die Haut wird zwischen Schuh und Knochen gequetscht.',
          'Fehlstellungen wie Hammerzehen, ein schiefer Großzeh oder ein Spreizfuß erhöhen den Druck an einzelnen Stellen. Sehr trockene Haut begünstigt Hühneraugen ebenfalls.',
          'Bleibt der Druck, wird das Hühnerauge dicker und reicht tiefer. Es kann sich dann entzünden.',
        ],
      },
      {
        id: 'behandlung',
        titel: 'So wird behandelt',
        kurz: 'Behandlung',
        bild: 'huehnerauge-behandlung',
        saetze: [
          'Am wichtigsten ist, den Druck wegzunehmen: Schuhe, die weit genug sind, dazu ringförmige Polster oder Einlagen. Ohne Druck bildet sich das Hühnerauge meist nach und nach zurück.',
          'Weichen Sie die Hornhaut in einem warmen Fußbad auf, und tragen Sie sie danach vorsichtig mit einem Bimsstein ab.',
          'Pflaster oder Lösungen mit Salicylsäure und Cremes mit Harnstoff weichen die Hornhaut zusätzlich auf. Nur auf gesunder Haut anwenden und die Haut ringsum schützen.',
          'Hartnäckige Hühneraugen entfernt die medizinische Fußpflege (Podologie) samt Kern. Bei einer Fehlstellung helfen Einlagen; nur selten ist eine Operation an der Zehe nötig.',
        ],
      },
      {
        id: 'selbst',
        titel: 'Das können Sie selbst tun',
        kurz: 'Selbst tun',
        bild: 'huehnerauge-behandlung',
        saetze: [
          'Achten Sie beim Schuhkauf darauf, dass die Zehen Platz haben und nichts drückt. Wechseln Sie die Schuhe öfter.',
          'Schneiden Sie nie selbst mit Messer, Hornhauthobel oder Rasierklinge. Die Gefahr, sich zu verletzen, ist groß.',
          'Cremen Sie trockene Füße regelmäßig ein, und trocknen Sie die Zehenzwischenräume gut ab.',
        ],
      },
    ],
    warnung:
      'Bei Diabetes, Durchblutungsstörungen oder Gefühlsstörungen an den Füßen bitte nichts selbst behandeln, auch nicht mit Hühneraugenpflastern – gehen Sie zur medizinischen Fußpflege oder zu uns. Kommen Sie, wenn die Stelle rot wird, anschwillt, eitert, aufgeht oder blutet.',
  },
  {
    id: 'steissbeinfistel',
    name: 'Steißbeinfistel',
    zusatz: 'Pilonidalsinus',
    gebiet: 'haut',
    suche:
      'steißbeinfistel steissbeinfistel steißfistel pilonidalsinus sinus pilonidalis pilonidalzyste pilonidalabszess haarnestgrübchen haarnest steißbeinzyste steißbeinabszess abszess po gesäßfalte pofalte rima ani analfalte steißbein pore grübchen pit fistel fistelgang nässt eiter eingewachsene haare pit picking sinusektomie exzision offene wundheilung karydakis limberg lappenplastik laser haarentfernung laserepilation rasur rasieren rückfall rezidiv ausduschen',
    seiten: [
      {
        id: 'was',
        titel: 'Was ist eine Steißbeinfistel?',
        kurz: 'Steißbeinfistel',
        saetze: [
          'Eine Steißbeinfistel ist eine Entzündung unter der Haut in der Gesäßfalte, über dem Steißbein. Fachwort: Pilonidalsinus.',
          'In der Mitte der Falte sieht man eine oder mehrere kleine Öffnungen, wie Poren. Darunter liegen ein Gang oder ein Hohlraum, in dem oft Haare stecken.',
          'Betroffen sind vor allem junge Erwachsene, Männer deutlich öfter als Frauen.',
          'Mit dem Steißbeinknochen und mit dem Darm hat die Fistel nichts zu tun. Sie ist auch kein Zeichen fehlender Sauberkeit.',
        ],
      },
      {
        id: 'ursachen',
        titel: 'Wie entsteht sie?',
        kurz: 'Ursachen',
        saetze: [
          'Abgebrochene Haare sammeln sich in der Gesäßfalte. Durch die Reibung beim Gehen und Sitzen bohren sie sich in die Haut.',
          'Der Körper wehrt sich gegen die Haare wie gegen einen Fremdkörper. Es entsteht eine Entzündung, die sich mit Bakterien anstecken und eitern kann.',
          'Das Risiko ist höher bei starker Behaarung, starkem Schwitzen und einer tiefen Gesäßfalte. Übergewicht fördert Beschwerden.',
          'Dass langes Sitzen allein eine Fistel auslöst, ist nicht bewiesen.',
        ],
      },
      {
        id: 'formen',
        titel: 'Drei Formen',
        kurz: 'Formen',
        bild: 'steissbeinfistel-formen',
        saetze: [
          'Ohne Beschwerden: Man sieht nur die kleinen Öffnungen, oft zufällig. Dann ist keine Behandlung nötig, auch keine vorbeugende Operation.',
          'Akut mit Abszess: Die Stelle schwillt in kurzer Zeit an, wird rot, heiß und sehr schmerzhaft. Sitzen ist kaum möglich, manchmal kommt Fieber dazu.',
          'Chronisch: Aus den Öffnungen kommt immer wieder Flüssigkeit, Eiter oder etwas Blut. Das zeigt sich als Flecken in der Unterwäsche, oft mit wenig Schmerzen.',
          'Von selbst heilt eine Fistel, die Beschwerden macht, nicht aus.',
        ],
      },
      {
        id: 'behandlung',
        titel: 'So wird behandelt',
        kurz: 'Behandlung',
        bild: 'steissbeinfistel-behandlung',
        saetze: [
          'Ein Abszess wird rasch geöffnet, damit der Eiter abfließt. Das nimmt den Schmerz sofort. Manchmal reicht das schon; sonst folgt später die eigentliche Operation.',
          'Bei der chronischen Form werden Öffnungen und Gänge in einer geplanten Operation entfernt. Salben oder Antibiotika allein beseitigen die Fistel nicht.',
          'Bei kleinen Befunden genügt oft ein kleiner Eingriff, bei dem nur die Öffnungen und der Gang ausgeschnitten werden. Das heilt schnell, die Fistel kommt aber etwas öfter wieder.',
          'Größere Fisteln werden ausgeschnitten. Die Wunde heilt dann offen, das dauert etwa ein bis drei Monate – oder sie wird mit verschobener Haut seitlich der Mitte verschlossen.',
        ],
      },
      {
        id: 'danach',
        titel: 'Nach der Operation',
        kurz: 'Danach',
        bild: 'steissbeinfistel-nachsorge',
        saetze: [
          'Eine offene Wunde duschen Sie täglich mit klarem Wasser aus, auch nach dem Stuhlgang. Danach kommt ein frischer Verband darauf.',
          'Rasieren Sie die Gesäßfalte nicht mit der Klinge. Das erhöht das Risiko, dass die Fistel wiederkommt.',
          'Eine Haarentfernung mit dem Laser kann Rückfälle seltener machen, vor allem bei jungen Menschen. Fragen Sie vorher nach den Kosten.',
          'Rauchen und starkes Übergewicht stören die Wundheilung. Eine Fistel kann auch nach Jahren wiederkommen – melden Sie sich, wenn es wieder nässt.',
        ],
      },
    ],
    warnung:
      'Kommen Sie am selben Tag, wenn in der Gesäßfalte eine schmerzhafte, rote, heiße Schwellung entsteht oder Fieber dazukommt. Bitte nicht selbst aufdrücken oder aufstechen.',
  },
];
