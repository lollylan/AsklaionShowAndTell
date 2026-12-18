import type { Krankheit } from './typen';

// Weitere Themen zu Herz und Gefäßen:
//   - Herzklappenfehler mit Schwerpunkt Aortenklappenverengung (Aortenstenose), kurz auch die
//     undichte Mitralklappe. Herzgeräusch, Herzultraschall, Warnzeichen bei Belastung, Kontrollen,
//     Klappenersatz per Operation oder Katheter (TAVI), sobald Beschwerden auftreten.
//     Orientiert an der ESC/EACTS-Leitlinie Herzklappenerkrankungen und den DGK-Pocket-Leitlinien.
//   - Bauchaortenaneurysma: einmaliger Ultraschall für Männer ab 65 (Kassenleistung), Kontrollen
//     nach Größe, Stent oder Operation ab etwa 5,5 cm (Frauen ab etwa 5 cm), Warnzeichen Riss.
//     Orientiert an der S3-Leitlinie Bauchaortenaneurysma (DGG, AWMF 004-014) und den ESVS-Empfehlungen.
//   - Lungenembolie: Gerinnsel meist aus einer Beinvene, Warnzeichen mit 112, Blutverdünnung
//     mindestens drei Monate, danach je nach Auslöser; Vorbeugen. Passt zu `thrombose` und
//     `gerinnungshemmer`. Orientiert an der S2k-Leitlinie Venenthrombose und Lungenembolie
//     (AWMF 065-002) und der ESC-Leitlinie Lungenembolie.
//   - Lipödem und Lymphödem im Vergleich, mit frei benannten Seiten (Unterschied, Lipödem,
//     Lymphödem mit Stemmer-Zeichen, Behandlung, Selbst tun). Orientiert an der S2k-Leitlinie
//     Lipödem (DGP, AWMF 037-012) und der S2k-Leitlinie Lymphödeme (AWMF 058-001).

export const GEFAESSE_WEITERE: Krankheit[] = [
  {
    id: 'aortenstenose',
    name: 'Herzklappenfehler',
    zusatz: 'Aortenklappenverengung (Aortenstenose)',
    gebiet: 'herz',
    suche:
      'herzklappe herzklappen herzklappenfehler klappenfehler aortenklappe aortenstenose aortenklappenstenose aortenklappenverengung verengte herzklappe verkalkte herzklappe verkalkung herzgeräusch herzgeraeusch geräusch geraeusch abhören abhoeren stethoskop herzultraschall echo echokardiographie echokardiografie tavi tavr katheterklappe klappenersatz herzklappenersatz künstliche herzklappe kuenstliche herzklappe bioklappe mechanische klappe herzoperation bikuspide zweisegelig mitralklappe mitralinsuffizienz undichte klappe klappeninsuffizienz mitraclip luftnot atemnot brustenge angina pectoris schwindel ohnmacht synkope herzschwäche herzschwaeche endokarditis herzpass',
    was: [
      'Die Herzklappen sind Ventile. Sie sorgen dafür, dass das Blut nur in eine Richtung fließt. Die Aortenklappe sitzt am Ausgang der linken Herzkammer zur Hauptschlagader.',
      'Bei einer Aortenstenose ist diese Klappe verkalkt und öffnet sich nicht mehr weit. Das Herz muss viel stärker drücken, sein Muskel wird mit der Zeit dick und steif.',
      'Lange merkt man nichts. Oft hören wir zuerst ein Geräusch beim Abhören. Der Herzultraschall zeigt dann genau, wie eng die Klappe ist.',
      'Eine Klappe kann auch undicht sein, am häufigsten die Mitralklappe. Dann fließt Blut zurück, und es kommt ebenfalls zu Luftnot. Kontrolle und Behandlung laufen ähnlich.',
    ],
    ursachen: [
      'Meist verkalkt die Klappe einfach mit dem Alter. Die Aortenstenose ist der häufigste Klappenfehler bei älteren Menschen.',
      'Was die Adern verkalken lässt, schadet auch der Klappe: Rauchen, Bluthochdruck, hohes Cholesterin und Diabetes.',
      'Manche Menschen haben von Geburt an eine Klappe mit nur zwei statt drei Segeln. Sie verkalkt oft schon früher, zwischen 50 und 70.',
      'Wird die Klappe sehr eng, kommen Luftnot, Brustenge und Schwindel bei Belastung. Ohne Behandlung schwächt das Herz dann rasch.',
    ],
    behandlung: [
      'Eine leichte oder mittlere Verengung ohne Beschwerden kontrollieren wir regelmäßig mit dem Herzultraschall, je nach Schwere alle paar Monate bis alle paar Jahre.',
      'Tabletten können die Klappe nicht weiten. Wir behandeln aber Blutdruck, Cholesterin und eine Herzschwäche mit.',
      'Machen sich Beschwerden bemerkbar oder lässt die Pumpkraft nach, bekommen Sie eine neue Klappe. Ein Team aus Herzchirurgie und Kardiologie wählt mit Ihnen den Weg.',
      'Bei der Operation wird die Klappe am offenen Herzen ausgetauscht. Vor allem bei Älteren wird die neue Klappe oft mit einem Katheter über die Leiste eingesetzt, das heißt TAVI.',
    ],
    selbst: [
      'Kommen Sie zu jeder Kontrolle, auch wenn es Ihnen gut geht.',
      'Achten Sie auf neue Luftnot, Brustenge oder Schwindel bei Belastung, und melden Sie sich gleich.',
      'Bleiben Sie im Alltag in Bewegung. Schwere Kraftanstrengung besprechen Sie bitte vorher mit uns.',
      'Pflegen Sie Ihre Zähne gut. Mit neuer Klappe tragen Sie den Klappenpass immer bei sich.',
    ],
    bilder: {
      behandlung: 'aortenstenose-behandlung',
      selbst: 'aortenstenose-zeichen',
    },
    warnung:
      'Sofort 112 bei Brustschmerz oder Brustenge, die nicht vergeht, bei starker Luftnot in Ruhe oder einer Ohnmacht. Bitte bald melden, wenn Sie bei Belastung neu Luftnot, Brustenge oder Schwindel bemerken.',
  },
  {
    id: 'bauchaortenaneurysma',
    name: 'Aussackung der Bauchschlagader',
    zusatz: 'Bauchaortenaneurysma',
    gebiet: 'herz',
    suche:
      'bauchaortenaneurysma baa aortenaneurysma aneurysma aussackung erweiterung ausweitung bauchschlagader hauptschlagader aorta bauchaorta schlagader geplatzt riss ruptur rupturiertes aneurysma screening vorsorge ultraschall sonografie sonographie männer ab 65 maenner ab 65 kassenleistung stent stentprothese evar endovaskulär endovaskulaer gefäßprothese gefaessprothese gefäßchirurgie gefaesschirurgie operation rauchen bluthochdruck pulsieren bauchschmerzen rückenschmerzen rueckenschmerzen',
    was: [
      'Die Bauchschlagader ist die große Schlagader, die das Blut vom Herzen durch den Bauch in Becken und Beine bringt. Sie ist normalerweise etwa zwei Zentimeter weit.',
      'Ist sie auf drei Zentimeter oder mehr erweitert, spricht man von einer Aussackung, einem Aneurysma. Meist liegt sie unterhalb der Nierenschlagadern.',
      'Eine Aussackung macht fast nie Beschwerden. Meist wird sie zufällig im Ultraschall gefunden.',
      'Gefährlich ist, dass sie reißen kann. Das ist ein lebensbedrohlicher Notfall.',
    ],
    ursachen: [
      'Die Wand der Schlagader wird mit dem Alter schwächer und gibt dem Druck nach.',
      'Am stärksten erhöht Rauchen das Risiko. Dazu kommen Bluthochdruck, verkalkte Adern, das männliche Geschlecht und ein Alter über 65.',
      'Hatte ein Bruder, eine Schwester oder ein Elternteil eine Aussackung, ist Ihr Risiko höher.',
      'Je größer die Aussackung ist und je schneller sie wächst, desto eher kann sie reißen.',
    ],
    behandlung: [
      'Männer ab 65 haben einmal Anspruch auf einen Ultraschall der Bauchschlagader, ohne Kosten. Er ist schmerzlos und dauert nur wenige Minuten.',
      'Eine kleine Aussackung kontrollieren wir mit Ultraschall. Je größer sie ist, desto häufiger.',
      'Ab etwa 5,5 Zentimetern bei Männern und etwa 5 Zentimetern bei Frauen oder wenn sie schnell wächst, wird sie behandelt.',
      'Meist wird dann über die Leiste eine Stent-Prothese eingesetzt, sonst in einer Operation ein Kunststoffrohr eingenäht. Beides macht die Gefäßchirurgie.',
    ],
    selbst: [
      'Hören Sie mit dem Rauchen auf. Das bremst das Wachstum am meisten.',
      'Lassen Sie Ihren Blutdruck gut einstellen, und nehmen Sie Ihre Tabletten regelmäßig.',
      'Halten Sie die Ultraschall-Termine ein, auch nach einer Stent-Prothese.',
      'Bewegung im Alltag ist gut. Erzählen Sie Ihren Geschwistern und Kindern davon.',
    ],
    bilder: {
      behandlung: 'bauchaortenaneurysma-groesse',
      selbst: 'bauchaortenaneurysma-selbst',
    },
    warnung:
      'Sofort 112 bei plötzlichen, stärksten Schmerzen im Bauch, Rücken oder in der Flanke, vor allem mit Schwäche, Schwindel oder Ohnmacht. Sagen Sie dann, dass Sie eine Aussackung der Bauchschlagader haben.',
  },
  {
    id: 'lungenembolie',
    name: 'Lungenembolie',
    zusatz: 'Blutgerinnsel in der Lunge',
    gebiet: 'herz',
    suche:
      'lungenembolie lungenarterienembolie lae le embolie gerinnsel blutgerinnsel lunge lungengefäß lungengefaess thrombose beinvenenthrombose tvt beinvene luftnot atemnot brustschmerz schmerzen beim atmen herzrasen bluthusten blut husten ohnmacht d-dimere ct gerinnungshemmer blutverdünner blutverduenner blutverdünnung blutverduennung antikoagulation heparin doak apixaban rivaroxaban edoxaban dabigatran thrombosespritze thromboseprophylaxe kompression kompressionsstrümpfe kompressionsstruempfe lange reise flug operation pille',
    was: [
      'Bei einer Lungenembolie verstopft ein Blutgerinnsel ein Blutgefäß in der Lunge.',
      'Meist hat sich das Gerinnsel in einer tiefen Beinvene gebildet, einer Thrombose. Ein Stück löst sich, wandert mit dem Blut durch das Herz und bleibt in der Lunge stecken.',
      'Dahinter bekommt die Lunge weniger Blut, das Blut nimmt weniger Sauerstoff auf, und das Herz muss stärker pumpen.',
      'Typisch sind plötzliche Luftnot, Schmerzen beim Atmen und Herzrasen. Eine Lungenembolie ist ein Notfall und wird im Krankenhaus abgeklärt.',
    ],
    ursachen: [
      'Die Ursachen sind dieselben wie bei einer Thrombose: Das Blut fließt langsam oder gerinnt leichter.',
      'Das ist so nach Operationen, bei Bettruhe, mit Gips oder auf langen Reisen.',
      'Auch die Pille und andere Hormone mit Östrogen, Schwangerschaft und die Zeit danach, Krebs, Übergewicht und Rauchen erhöhen das Risiko.',
      'Wer schon einmal eine Thrombose oder Embolie hatte oder in der Familie eine Neigung dazu, ist stärker gefährdet.',
    ],
    behandlung: [
      'Sie bekommen sofort einen Gerinnungshemmer, erst oft als Spritze, dann als Tablette. Er verhindert, dass das Gerinnsel wächst oder neue kommen. Den Rest baut der Körper selbst ab.',
      'Eine große Embolie, die den Kreislauf schwächt, wird auf der Intensivstation mit einem Mittel aufgelöst, das Gerinnsel löst, oder über einen Katheter entfernt.',
      'Die Blutverdünnung dauert mindestens drei Monate. Gab es einen klaren Auslöser wie eine Operation, kann sie danach oft enden. Sonst geht sie häufig dauerhaft weiter.',
      'Bleibt die Luftnot nach Monaten, untersuchen wir Lunge und Herz noch einmal genauer.',
    ],
    selbst: [
      'Nehmen Sie den Gerinnungshemmer jeden Tag zuverlässig.',
      'Bewegen Sie sich, sobald es geht, und steigern Sie langsam.',
      'Vorbeugen: Nach Operation oder Gips die Thrombosespritze wie verordnet, Kompressionsstrümpfe, wenn wir sie verschreiben.',
      'Auf Reisen aufstehen, Füße bewegen, genug trinken. Hören Sie mit dem Rauchen auf.',
    ],
    bilder: {
      behandlung: 'lungenembolie-behandlung',
      selbst: 'lungenembolie-vorbeugen',
    },
    warnung:
      'Sofort 112 bei plötzlicher Luftnot, Schmerzen beim Atmen, Herzrasen, Bluthusten oder Ohnmacht. Unter Blutverdünnung: starke Blutungen bitte sofort melden.',
  },
  {
    id: 'lipoedem-lymphoedem',
    name: 'Lipödem und Lymphödem',
    zusatz: 'Fettverteilungsstörung und Lymphstau',
    gebiet: 'herz',
    suche:
      'lipödem lipoedem lipodem lymphödem lymphoedem lymphodem lymphstau lymphe lymphbahnen lymphgefäße lymphgefaesse lymphknoten ödem oedem dicke beine dicke arme säulenbeine saeulenbeine reiterhosen fett fettverteilungsstörung fettverteilungsstoerung druckschmerz blaue flecken hämatome haematome stemmer stemmer-zeichen hautfalte zehe kastenzehen lymphdrainage manuelle lymphdrainage mld kpe entstauungstherapie kompression kompressionsstrumpf flachstrick maßanfertigung massanfertigung bandage liposuktion fettabsaugung brustkrebs bestrahlung wundrose erysipel wassertabletten diuretika',
    seiten: [
      {
        id: 'unterschied',
        titel: 'Lipödem oder Lymphödem?',
        kurz: 'Unterschied',
        saetze: [
          'Beides macht dicke Beine, manchmal auch dicke Arme. Es sind aber zwei verschiedene Krankheiten.',
          'Beim Lipödem ist das Fett vermehrt, gleichmäßig an beiden Beinen. Die Füße bleiben schlank.',
          'Beim Lymphödem staut sich Gewebewasser, weil die Lymphbahnen es nicht abtransportieren. Oft ist nur ein Bein betroffen, Fuß und Zehen mit.',
          'Beides ist chronisch, lässt sich aber gut lindern. Wassertabletten helfen bei keinem von beiden.',
        ],
      },
      {
        id: 'lipoedem',
        titel: 'Das Lipödem',
        kurz: 'Lipödem',
        saetze: [
          'Ein Lipödem haben fast nur Frauen. Es beginnt oft in Pubertät, Schwangerschaft oder Wechseljahren, und es liegt häufig in der Familie.',
          'Beine, manchmal auch Arme, sind von der Hüfte bis zum Knöchel kräftiger als der Oberkörper. Hände und Füße bleiben schlank.',
          'Die Beine schmerzen bei Druck oder Berührung, fühlen sich schwer an und bekommen leicht blaue Flecken.',
          'Das Fett lässt sich durch Diät kaum verringern. Übergewicht verstärkt die Beschwerden aber deutlich.',
        ],
      },
      {
        id: 'lymphoedem',
        titel: 'Das Lymphödem',
        kurz: 'Lymphödem',
        bild: 'lipoedem-lymphoedem-stemmer',
        saetze: [
          'Die Lymphbahnen leiten Gewebewasser ab. Selten sind sie von Geburt an schwach, meist sind sie geschädigt: nach einer Operation mit Entfernung von Lymphknoten, nach Bestrahlung, Verletzung oder Wundrose.',
          'Nach Brustkrebs schwillt deshalb manchmal der Arm an. Zu Beginn ist die Schwellung weich und morgens besser, später wird das Gewebe fest.',
          'Zum Prüfen heben wir die Haut über der zweiten Zehe zu einer Falte an. Gelingt das nicht, spricht das für ein Lymphödem.',
          'Gestaute Haut entzündet sich leichter. Eine Wundrose kann das Lymphödem weiter verschlimmern.',
        ],
      },
      {
        id: 'behandlung',
        titel: 'So wird behandelt',
        kurz: 'Behandlung',
        bild: 'lipoedem-lymphoedem-behandlung',
        saetze: [
          'Beim Lymphödem wird zuerst entstaut: mit Lymphdrainage, einer sanften Massage, und Bandagen, oft über einige Wochen.',
          'Danach halten flachgestrickte Kompressionsstrümpfe nach Maß das Ergebnis. Sie helfen auch beim Lipödem gegen Schmerzen und Spannung.',
          'Dazu kommen Bewegung, gute Hautpflege und ein gesundes Gewicht. Lymphdrainage braucht es beim Lipödem nur, wenn zusätzlich Wasser im Gewebe ist.',
          'Bleiben beim Lipödem trotz allem starke Beschwerden, kann in bestimmten Fällen Fett abgesaugt werden. Das klären wir mit der Fachpraxis.',
        ],
      },
      {
        id: 'selbst',
        titel: 'Das können Sie selbst tun',
        kurz: 'Selbst tun',
        bild: 'lipoedem-lymphoedem-selbst',
        saetze: [
          'Tragen Sie die Strümpfe jeden Tag, am besten gleich morgens.',
          'Bewegen Sie sich viel, gut ist Bewegung im Wasser, Gehen und Radfahren.',
          'Cremen Sie die Haut täglich, und versorgen Sie kleine Wunden und Fußpilz sofort.',
          'Halten Sie ein gesundes Gewicht. Sprechen Sie uns an, wenn die Krankheit Sie seelisch belastet.',
        ],
      },
    ],
    warnung:
      'Bitte sofort melden, wenn ein Bein oder Arm plötzlich rot, heiß und schmerzhaft wird, vor allem mit Fieber (Wundrose). Ein Bein plötzlich dick, warm und schmerzhaft: noch heute abklären. Dazu Luftnot: 112.',
  },
];
