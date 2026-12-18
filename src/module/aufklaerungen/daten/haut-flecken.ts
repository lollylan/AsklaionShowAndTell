import type { Krankheit } from './typen';

// Fleckige Hautveränderungen aus der Hausarztpraxis: seborrhoisches Ekzem (mit Kopfgneis beim
// Säugling und Abgrenzung zur Schuppenflechte), Kleiepilz (Pityriasis versicolor) und
// Weißfleckenkrankheit (Vitiligo). Alle drei sind nicht ansteckend; Schwerpunkt jeweils: was die
// Flecken bedeuten, warum sie wiederkommen, was hilft und wie viel Geduld es braucht.
// Vier feste Seiten, je mit eigener Zeichnung für Ursachen und Behandlung.
// Orientiert an: S1-Leitlinie Vitiligo (DDG, AWMF 013-093), Leitlinien und Empfehlungen der DDG
// zu Malassezia-Infektionen der Haut (Pityriasis versicolor, seborrhoisches Ekzem) sowie
// gesund.bund.de und DermIS.

export const HAUT_FLECKEN: Krankheit[] = [
  {
    id: 'seborrhoisches-ekzem',
    name: 'Seborrhoisches Ekzem',
    zusatz: 'Seborrhoische Dermatitis',
    gebiet: 'haut',
    suche:
      'seborrhoisches ekzem seborrhoische dermatitis seborrhoisch seborrhö seborrhoe ekzem schuppen kopfschuppen kopfhaut fettige schuppen gelbliche schuppen rote flecken augenbrauen nasenfalte nasolabialfalte nasenflügel nasenfluegel stirn haaransatz bart hinter den ohren brust brustbein rücken ruecken malassezia hefepilz pilz kopfgneis gneis säugling saeugling baby milchschorf ketoconazol ciclopirox antimykotikum pilzshampoo shampoo kortison hydrocortison pimecrolimus tacrolimus calcineurinhemmer schuppenflechte psoriasis sebopsoriasis stress winter parkinson',
    was: [
      'Das seborrhoische Ekzem ist eine häufige, harmlose Entzündung der Haut. Es ist nicht ansteckend.',
      'Typisch sind rote Stellen mit fettigen, gelblichen Schuppen. Sie jucken oft nur wenig.',
      'Betroffen sind Stellen mit vielen Talgdrüsen: Kopfhaut und Haaransatz, Augenbrauen, die Falten neben der Nase, hinter den Ohren und die Brustmitte.',
      'Das Ekzem kommt und geht, oft über Jahre. Bei Säuglingen heißt es Kopfgneis und verschwindet meist nach einigen Monaten von selbst.',
    ],
    ursachen: [
      'Auf jeder Haut lebt ein Hefepilz namens Malassezia. Er ernährt sich vom Hautfett.',
      'Bei manchen Menschen reagiert die Haut auf diesen Pilz zu stark und entzündet sich. Mit fehlender Sauberkeit hat das nichts zu tun.',
      'Schübe kommen oft bei Stress, Müdigkeit und im Winter, wenn die Luft trocken ist und wenig Sonne scheint. Männer haben es häufiger.',
      'Bei manchen Krankheiten, etwa bei Parkinson oder einer geschwächten Abwehr, tritt es öfter und stärker auf.',
    ],
    behandlung: [
      'Für die Kopfhaut gibt es ein Shampoo gegen Pilze, meist mit Ketoconazol. Es wird zwei- bis dreimal pro Woche aufgetragen, wirkt einige Minuten ein und wird dann ausgespült.',
      'Im Gesicht und an der Brust hilft eine Creme gegen Pilze. Bei starker Rötung kommt für wenige Tage ein mildes Kortison dazu, nicht länger.',
      'Ist es abgeheilt, beugt das Shampoo einmal pro Woche oder alle zwei Wochen neuen Schüben vor.',
      'Dicke, silbrige Schuppen und Stellen an Ellenbogen oder Knien sprechen eher für eine Schuppenflechte. Wenn es nicht besser wird, schauen wir deshalb noch einmal genau hin.',
    ],
    selbst: [
      'Waschen Sie Haut und Haare mit milden Mitteln und lauwarmem Wasser.',
      'Kratzen Sie Schuppen nicht ab. Benutzen Sie das Pilzshampoo auch dann weiter, wenn es besser ist.',
      'Beim Baby den Kopfgneis mit etwas Öl einweichen und dann sanft auswaschen. Nicht abkratzen.',
      'Sonne in Maßen, genug Schlaf und weniger Stress helfen vielen.',
    ],
    bilder: {
      ursachen: 'seborrhoisches-ekzem-ursachen',
      behandlung: 'seborrhoisches-ekzem-behandlung',
    },
    warnung:
      'Bitte rasch kommen, wenn sich der Ausschlag schnell ausbreitet, nässt, eitert oder Fieber dazukommt – beim Baby auch, wenn es schlecht trinkt oder der Ausschlag über den ganzen Körper geht.',
  },
  {
    id: 'kleiepilz',
    name: 'Kleiepilz',
    zusatz: 'Pityriasis versicolor',
    gebiet: 'haut',
    suche:
      'kleiepilz kleienpilz kleieflechte pityriasis versicolor tinea versicolor pityriasis malassezia hefepilz pilz hautpilz helle flecken weiße flecken weisse flecken braune flecken bräunliche flecken braeunliche flecken schuppen kleieartig hobelspan oberkörper oberkoerper rücken ruecken brust schultern sommer sonne bräunen braeunen schwitzen schweiß schweiss ketoconazol ciclopirox selendisulfid shampoo lösung loesung itraconazol fluconazol tabletten vorbeugen rückfall rueckfall wiederkehrend',
    was: [
      'Beim Kleiepilz entstehen am Oberkörper viele kleine, scharf begrenzte Flecken. Oft fließen sie zu größeren Flächen zusammen.',
      'Die Flecken sind hell oder bräunlich und schuppen ganz fein, wie Kleie. Fährt man mit dem Fingernagel darüber, lösen sich die Schuppen.',
      'Meist sind Brust, Rücken, Schultern und Hals betroffen. Die Flecken jucken kaum.',
      'Der Kleiepilz ist harmlos und nicht ansteckend.',
    ],
    ursachen: [
      'Auslöser ist ein Hefepilz, der bei jedem Menschen auf der Haut lebt. Bei Wärme und Schweiß vermehrt er sich stark.',
      'Deshalb kommt der Kleiepilz vor allem im Sommer, bei Sport, im feuchten Klima und bei fettiger Haut. Junge Erwachsene sind am häufigsten betroffen.',
      'Der Pilz bremst die Bräunung der Haut. Im Sommer bräunt die Haut drumherum, die Flecken bleiben hell und fallen erst dann richtig auf.',
      'Ansteckend ist er nicht, denn den Pilz hat jeder schon auf der Haut. Darum kommt er aber auch leicht wieder.',
    ],
    behandlung: [
      'Behandelt wird mit einem Mittel gegen Pilze, meist mit Ketoconazol als Shampoo oder Lösung. Sie tragen es auf die nasse Haut des ganzen Oberkörpers auf, lassen es einige Minuten einwirken und spülen es ab.',
      'Das machen Sie einige Tage hintereinander, so wie wir es Ihnen aufschreiben.',
      'Bei großen Flächen oder wenn es nicht reicht, gibt es Tabletten gegen Pilze für kurze Zeit.',
      'Der Pilz ist dann schnell weg, die Hautfarbe gleicht sich aber erst nach Wochen bis Monaten an. Helle Flecken heißen also nicht, dass die Behandlung nicht gewirkt hat.',
    ],
    selbst: [
      'Kommt der Kleiepilz immer wieder, wenden Sie das Shampoo vorbeugend an, zum Beispiel einmal im Monat und vor dem Sommer.',
      'Duschen Sie nach dem Sport und tragen Sie luftige Kleidung, die Schweiß aufnimmt.',
      'Meiden Sie fettige Cremes und Öle am Oberkörper.',
      'Sonne in Maßen hilft, dass sich die Farbe nach der Behandlung angleicht.',
    ],
    bilder: {
      ursachen: 'kleiepilz-sommer',
      behandlung: 'kleiepilz-behandlung',
    },
    warnung:
      'Bitte melden, wenn die Flecken nach der Behandlung weiter schuppen, sich ein einzelner Fleck verändert, wächst oder blutet, oder wenn der Pilz trotz Vorbeugung ständig wiederkommt.',
  },
  {
    id: 'vitiligo',
    name: 'Weißfleckenkrankheit',
    zusatz: 'Vitiligo',
    gebiet: 'haut',
    suche:
      'vitiligo weißfleckenkrankheit weissfleckenkrankheit weißflecken weissflecken weiße flecken weisse flecken scheckhaut pigment pigmentverlust pigmentzellen melanozyten melanin depigmentierung autoimmun schilddrüse schilddruese hashimoto tsh hände haende gesicht augen mund knie ellenbogen haare weiß köbner koebner kortison tacrolimus pimecrolimus calcineurinhemmer ruxolitinib jak-hemmer lichttherapie uv-b uvb 311 nm schmalspektrum camouflage abdecken make-up selbstbräuner selbstbraeuner sonnenschutz sonnenbrand seelisch belastend selbsthilfe',
    was: [
      'Bei der Weißfleckenkrankheit entstehen scharf begrenzte, milchig weiße Flecken auf der Haut. Sie schuppen nicht und jucken meist nicht.',
      'Häufig sind Hände, Gesicht um Augen und Mund, Achseln, Knie und Ellenbogen betroffen, oft auf beiden Körperseiten gleich. Auch Haare können dort weiß werden.',
      'Die Flecken sind nicht ansteckend und nicht gefährlich. Viele Betroffene belastet aber das Aussehen.',
      'Der Verlauf ist kaum vorherzusagen: Die Flecken können lange gleich bleiben, sich ausbreiten oder sich auch wieder färben.',
    ],
    ursachen: [
      'In der Haut sitzen Pigmentzellen, die den Farbstoff bilden. Bei der Weißfleckenkrankheit greift die eigene Abwehr diese Zellen an, bis sie verloren gehen.',
      'Die Neigung liegt oft in der Familie. Schübe können durch Stress, Sonnenbrand oder Verletzungen der Haut ausgelöst werden. An Reibestellen entstehen leichter neue Flecken.',
      'Oft kommen andere Autoimmunkrankheiten dazu, am häufigsten an der Schilddrüse, zum Beispiel Hashimoto. Deshalb kontrollieren wir den Schilddrüsenwert TSH im Blut.',
      'Ernährung oder fehlende Pflege sind nicht schuld.',
    ],
    behandlung: [
      'Behandelt wird vor allem, wenn die Flecken stören oder wachsen. Die Diagnose und die Planung macht meist die Hautärztin oder der Hautarzt.',
      'Cremes beruhigen die Abwehr in der Haut: Kortison oder Calcineurinhemmer, vor allem im Gesicht. Seit Kurzem gibt es auch eine Creme mit Ruxolitinib, die verordnet wird, wenn das Gesicht betroffen ist.',
      'Bei vielen Flecken hilft eine Lichttherapie mit UV-B-Licht, zwei- bis dreimal pro Woche. Gesicht und Hals färben sich am besten wieder, Hände und Füße schwerer.',
      'Jede Behandlung braucht Geduld: Erste Erfolge zeigen sich nach einigen Monaten.',
    ],
    selbst: [
      'Schützen Sie die weißen Stellen gut vor der Sonne. Sie bekommen schnell einen Sonnenbrand.',
      'Spezielles Abdeck-Make-up, die Camouflage, oder Selbstbräuner gleichen die Farbe aus.',
      'Vermeiden Sie Reibung, enge Kleidung und Verletzungen der Haut.',
      'Sprechen Sie an, wenn die Flecken Sie belasten. Selbsthilfegruppen und Gespräche helfen vielen.',
    ],
    bilder: {
      ursachen: 'vitiligo-ursachen',
      behandlung: 'vitiligo-behandlung',
    },
    warnung:
      'Bitte bald melden, wenn sich die Flecken rasch ausbreiten, bei Zeichen einer Schilddrüsenstörung wie Herzrasen, Müdigkeit oder Gewichtsänderung, oder wenn die Flecken Sie seelisch stark belasten.',
  },
];
