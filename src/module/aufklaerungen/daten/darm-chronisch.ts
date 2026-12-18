import type { Krankheit } from './typen';

// Chronische und wiederkehrende Erkrankungen von Magen und Darm, je mit eigenen Zeichnungen:
//   - Chronisch entzündliche Darmerkrankungen (Morbus Crohn und Colitis ulcerosa): Unterschied in
//     Ort und Ausbreitung, Schübe, Langzeittherapie (Mesalazin, Kortison nur im Schub,
//     Immuntherapie und Biologika), Abgrenzung zum Reizdarm, häufigere Darmspiegelungen zur
//     Krebsvorsorge, Rauchen schadet bei Crohn. Sechs frei benannte Seiten.
//     Orientiert an den S3-Leitlinien Colitis ulcerosa (AWMF 021-009) und Morbus Crohn
//     (AWMF 021-004) der DGVS.
//   - Zöliakie und Laktoseintoleranz: Zöliakie als Autoimmunerkrankung, Antikörpertest
//     (Transglutaminase-IgA mit Gesamt-IgA) und Spiegelung vor dem Weglassen von Gluten, danach
//     lebenslang streng glutenfrei; Laktose als Enzymmangel, H2-Atemtest, die Menge macht's,
//     Hartkäse meist verträglich. Sechs frei benannte Seiten. Ergänzt die Seiten Gluten und
//     Laktose unter „Unverträglichkeiten“. Orientiert an der S2k-Leitlinie Zöliakie (DGVS,
//     AWMF 021-021) und gesund.bund.de.
//   - Magengeschwür und Zwölffingerdarmgeschwür mit Helicobacter: Ursachen Helicobacter und
//     Schmerzmittel (NSAR, ASS), Atem- oder Stuhltest (zwei Wochen vorher keine Säureblocker),
//     Eradikation über 10 bis 14 Tage mit Kontrolltest, Warnzeichen Blutung und Durchbruch.
//     Vier feste Seiten. Orientiert an der S2k-Leitlinie Helicobacter pylori und
//     gastroduodenale Ulkuskrankheit (DGVS, AWMF 021-001).

export const DARM_CHRONISCH: Krankheit[] = [
  {
    id: 'ced',
    name: 'Morbus Crohn und Colitis ulcerosa',
    zusatz: 'Chronisch entzündliche Darmerkrankungen (CED)',
    gebiet: 'bauch',
    suche:
      'ced chronisch entzündliche darmerkrankung chronisch entzuendliche darmerkrankung morbus crohn crohn colitis ulcerosa kolitis colitis darmentzündung darmentzuendung ileitis terminalis ileum dünndarm duenndarm dickdarm enddarm proktitis schub schübe schuebe remission blutiger durchfall schleim fisteln fistel abszess stenose engstelle calprotectin stuhltest darmspiegelung koloskopie mrt ultraschall mesalazin 5-asa sulfasalazin kortison cortison budesonid prednisolon azathioprin methotrexat biologika biologikum antikörper antikoerper infliximab adalimumab vedolizumab ustekinumab risankizumab jak-hemmer tofacitinib upadacitinib immuntherapie immunsuppression rauchen rauchstopp darmkrebs überwachung ueberwachung reizdarm gelenke augen haut eisenmangel b12 osteoporose impfungen',
    seiten: [
      {
        id: 'was',
        titel: 'Was ist eine CED?',
        kurz: 'Die Krankheit',
        saetze: [
          'Bei einer chronisch entzündlichen Darmerkrankung ist der Darm immer wieder entzündet. Die beiden wichtigsten heißen Morbus Crohn und Colitis ulcerosa.',
          'Typisch sind Durchfall über Wochen, Bauchschmerzen, Müdigkeit und Gewichtsverlust. Bei der Colitis ulcerosa ist oft Blut und Schleim im Stuhl.',
          'Die Krankheit beginnt meist zwischen 15 und 35 Jahren und begleitet einen ein Leben lang. Mit guter Behandlung führen die meisten ein ganz normales Leben.',
          'Manchmal sind auch Gelenke, Haut oder Augen mitbetroffen.',
        ],
      },
      {
        id: 'unterschied',
        titel: 'Crohn und Colitis: der Unterschied',
        kurz: 'Unterschied',
        bild: 'ced-unterschied',
        saetze: [
          'Morbus Crohn kann den ganzen Verdauungsweg befallen, vom Mund bis zum After. Am häufigsten ist das Ende des Dünndarms betroffen.',
          'Beim Crohn wechseln kranke und gesunde Abschnitte. Die Entzündung geht durch alle Schichten der Darmwand; so können Engstellen und Fisteln entstehen.',
          'Die Colitis ulcerosa betrifft nur den Dickdarm. Sie beginnt immer am Enddarm und breitet sich ohne Lücke nach oben aus.',
          'Sie bleibt in der Schleimhaut, der innersten Schicht. Deshalb blutet sie leicht.',
        ],
      },
      {
        id: 'ursachen',
        titel: 'Woher kommt sie?',
        kurz: 'Ursachen',
        bild: 'ced-schub',
        saetze: [
          'Die eigene Abwehr reagiert im Darm zu stark, auch auf harmlose Darmbakterien. Dazu kommen Erbanlagen und Einflüsse der Umwelt.',
          'Sie ist nicht ansteckend, und Sie sind nicht schuld daran. Stress oder ein bestimmtes Essen lösen sie nicht aus.',
          'Typisch ist ein Verlauf in Schüben: Wochen mit Entzündung wechseln mit ruhigen Zeiten, oft über Monate oder Jahre.',
          'Rauchen verschlechtert den Morbus Crohn deutlich: mehr Schübe, mehr Operationen.',
        ],
      },
      {
        id: 'diagnose',
        titel: 'Reizdarm oder Entzündung?',
        kurz: 'Diagnose',
        bild: 'ced-diagnose',
        saetze: [
          'Ein Reizdarm macht ähnliche Beschwerden, aber der Darm ist dabei nicht entzündet. Er ist viel häufiger und harmlos.',
          'Hinweise auf eine Entzündung sind Blut im Stuhl, Durchfall in der Nacht, Fieber und Gewichtsverlust.',
          'Ein Stuhltest auf Calprotectin zeigt, ob der Darm entzündet ist. Ist er unauffällig, ist eine CED unwahrscheinlich.',
          'Sicher wird die Diagnose mit einer Darmspiegelung mit Gewebeproben, dazu Ultraschall oder MRT des Darms. Die Behandlung führt eine Magen-Darm-Praxis mit uns zusammen.',
        ],
      },
      {
        id: 'behandlung',
        titel: 'So wird behandelt',
        kurz: 'Behandlung',
        bild: 'ced-behandlung',
        saetze: [
          'Ziel ist, den Schub zu beruhigen und dann die Ruhe zu halten. Meist braucht es dafür Medikamente auf Dauer, auch wenn es Ihnen gut geht.',
          'Bei der Colitis ulcerosa hilft oft Mesalazin, als Tablette, Zäpfchen oder Schaum. Im Schub kommt Kortison dazu, aber nur für kurze Zeit.',
          'Reicht das nicht, dämpfen Mittel die überschießende Abwehr, etwa Azathioprin oder moderne Antikörper (Biologika) als Spritze oder Infusion.',
          'Vor dieser Behandlung prüfen wir Ihren Impfschutz. Bei Engstellen, Fisteln oder wenn nichts hilft, kann eine Operation nötig sein.',
        ],
      },
      {
        id: 'selbst',
        titel: 'Das können Sie selbst tun',
        kurz: 'Selbst tun',
        bild: 'ced-selbst',
        saetze: [
          'Nehmen Sie Ihre Medikamente regelmäßig, auch in guten Zeiten.',
          'Hören Sie mit dem Rauchen auf, vor allem bei Morbus Crohn.',
          'Gehen Sie zu den Darmspiegelungen: Ab etwa acht Jahren Krankheit steigt das Risiko für Darmkrebs, deshalb wird öfter nachgesehen.',
          'Eine besondere Diät heilt nicht. Essen Sie ausgewogen; im Schub darf es leichte Kost sein.',
        ],
      },
    ],
    warnung:
      'Sofort kommen oder 112 bei starken Bauchschmerzen, hohem Fieber, viel Blut im Stuhl, mehr als sechs blutigen Durchfällen am Tag oder einem harten, aufgeblähten Bauch mit Erbrechen.',
  },
  {
    id: 'zoeliakie-laktose',
    name: 'Zöliakie und Laktoseintoleranz',
    zusatz: 'Glutenunverträglichkeit und Milchzuckerunverträglichkeit',
    gebiet: 'bauch',
    suche:
      'zöliakie zoeliakie coeliakie celiac sprue einheimische sprue gluten glutenunverträglichkeit glutenunvertraeglichkeit glutenfrei glutensensitivität glutensensitivitaet weizen dinkel roggen gerste hafer ähre aehre durchgestrichene ähre transglutaminase ttg iga gesamt-iga antikörper antikoerper endomysium ema dünndarm duenndarm zotten dünndarmbiopsie duenndarmbiopsie magenspiegelung probe autoimmun laktose lactose laktoseintoleranz lactoseintoleranz milchzucker milchzuckerunverträglichkeit laktase lactase laktasemangel enzym enzymmangel h2-atemtest wasserstoff atemtest laktosefrei laktase-tabletten hartkäse hartkaese parmesan emmentaler bergkäse joghurt milch kalzium calcium blähungen blaehungen durchfall eisenmangel osteoporose',
    seiten: [
      {
        id: 'was',
        titel: 'Zwei verschiedene Unverträglichkeiten',
        kurz: 'Überblick',
        saetze: [
          'Beide machen ähnliche Beschwerden: Blähungen, Bauchschmerzen und Durchfall. Dahinter steckt aber etwas ganz anderes.',
          'Die Zöliakie ist eine Autoimmunerkrankung: Das Klebereiweiß Gluten bringt die eigene Abwehr dazu, die Schleimhaut des Dünndarms anzugreifen.',
          'Die Laktoseintoleranz ist ein Enzymmangel: Dem Darm fehlt die Schere, die den Milchzucker spaltet. Die Schleimhaut bleibt gesund.',
          'Darum ist die Behandlung so verschieden: Bei Zöliakie streng und lebenslang, bei Laktose nach Gefühl und Menge.',
        ],
      },
      {
        id: 'zoeliakie',
        titel: 'Zöliakie',
        kurz: 'Zöliakie',
        bild: 'zoeliakie-laktose-zotten',
        saetze: [
          'Bei Zöliakie werden die feinen Falten des Dünndarms, die Zotten, flach. Dann nimmt der Darm Nährstoffe schlechter auf.',
          'Die Beschwerden reichen von Durchfall und Gewichtsverlust bis zu Müdigkeit, Eisenmangel oder brüchigen Knochen. Manche merken fast nichts.',
          'Sie kann in jedem Alter beginnen und liegt oft in der Familie. Auch bei Diabetes Typ 1 oder Schilddrüsenentzündung kommt sie häufiger vor.',
          'Sie ist keine Allergie und keine Laune des Magens: Auch kleine Mengen Gluten schädigen den Darm weiter.',
        ],
      },
      {
        id: 'test',
        titel: 'Erst testen, dann weglassen',
        kurz: 'Test',
        bild: 'zoeliakie-laktose-test',
        saetze: [
          'Ganz wichtig: Lassen Sie Gluten nicht auf eigene Faust weg, bevor getestet ist. Sonst heilt der Darm, und die Tests werden falsch unauffällig.',
          'Zuerst bestimmen wir im Blut Antikörper gegen Transglutaminase und dazu den Gesamtwert eines Abwehrstoffes (IgA), damit kein Mangel das Ergebnis verfälscht.',
          'Sind die Antikörper erhöht, folgt bei Erwachsenen eine Magenspiegelung mit Gewebeproben aus dem Dünndarm. Erst sie sichert die Diagnose.',
          'Erst danach beginnt die glutenfreie Ernährung.',
        ],
      },
      {
        id: 'glutenfrei',
        titel: 'Leben ohne Gluten',
        kurz: 'Glutenfrei',
        bild: 'zoeliakie-laktose-glutenfrei',
        saetze: [
          'Die einzige Behandlung ist eine streng glutenfreie Ernährung, ein Leben lang. Dann erholt sich der Darm, und die Beschwerden gehen meist zurück.',
          'Gluten steckt in Weizen, Dinkel, Roggen und Gerste. Erlaubt sind Reis, Mais, Kartoffeln, Hirse und Buchweizen.',
          'Schon Krümel schaden: Achten Sie auf getrennte Toaster und Brettchen und auf das Zeichen mit der durchgestrichenen Ähre.',
          'Eine Ernährungsberatung hilft sehr. Nach einem Jahr prüfen wir die Antikörper; Eltern, Geschwister und Kinder sollten sich testen lassen.',
        ],
      },
      {
        id: 'laktose',
        titel: 'Laktoseintoleranz',
        kurz: 'Laktose',
        bild: 'zoeliakie-laktose-laktose',
        saetze: [
          'Milchzucker wird im Dünndarm vom Enzym Laktase gespalten. Bei vielen Menschen wird es nach der Kindheit weniger – das ist weltweit eher die Regel als die Ausnahme.',
          'Ungespalten wandert der Milchzucker in den Dickdarm. Dort vergären ihn Bakterien zu Gasen: Blähungen, Krämpfe und Durchfall.',
          'Sichern lässt sich das mit einem Atemtest: Sie trinken nüchtern Milchzucker, und wir messen über einige Stunden Wasserstoff in der Atemluft.',
          'Auch nach einem Darminfekt oder bei anderen Darmerkrankungen fehlt das Enzym manchmal eine Zeit lang.',
        ],
      },
      {
        id: 'menge',
        titel: 'Bei Laktose macht die Menge',
        kurz: 'Menge',
        bild: 'zoeliakie-laktose-menge',
        saetze: [
          'Laktose schadet dem Darm nicht. Sie müssen sie nicht ganz meiden, sondern nur so viel, dass es Ihnen gut geht.',
          'Ein Schluck Milch im Kaffee oder ein Joghurt geht meist gut, vor allem zu einer Mahlzeit.',
          'Hartkäse wie Parmesan, Emmentaler oder Bergkäse und Butter enthalten kaum Laktose.',
          'Streichen Sie Milchprodukte nicht ganz: Ihre Knochen brauchen das Kalzium.',
        ],
      },
    ],
    warnung:
      'Bitte abklären lassen bei ungewolltem Gewichtsverlust, Blut im Stuhl, Durchfall in der Nacht oder Eisenmangel.',
  },
  {
    id: 'magengeschwuer',
    name: 'Magengeschwür',
    zusatz: 'Magen- und Zwölffingerdarmgeschwür, Helicobacter',
    gebiet: 'bauch',
    suche:
      'magengeschwür magengeschwuer magengeschwüre ulkus ulcus ulcus ventriculi ulcus duodeni ulkuskrankheit peptisches ulkus zwölffingerdarmgeschwür zwoelffingerdarmgeschwuer zwölffingerdarm zwoelffingerdarm duodenum geschwür geschwuer helicobacter helicobacter pylori hp bakterium magenkeim eradikation eradikationstherapie vierfachtherapie quadrupeltherapie tripeltherapie bismut amoxicillin clarithromycin metronidazol tetracyclin säureblocker saeureblocker protonenpumpenhemmer ppi pantoprazol omeprazol esomeprazol atemtest harnstoff-atemtest stuhltest stuhlantigen magenspiegelung gastroskopie schmerzmittel nsar ibuprofen diclofenac naproxen ass aspirin kortison blutverdünner blutverduenner teerstuhl schwarzer stuhl bluterbrechen kaffeesatz magenblutung durchbruch perforation oberbauchschmerzen nüchternschmerz nuechternschmerz rauchen',
    was: [
      'Ein Geschwür ist eine offene, wunde Stelle in der Schleimhaut, die tiefer geht als eine einfache Entzündung. Es sitzt im Magen oder im Zwölffingerdarm, dem ersten Stück Darm dahinter.',
      'Typisch sind brennende oder bohrende Schmerzen im Oberbauch. Beim Magengeschwür oft nach dem Essen, beim Zwölffingerdarmgeschwür eher nüchtern oder nachts, und Essen lindert.',
      'Manche haben kaum Beschwerden. Besonders unter Schmerzmitteln fällt ein Geschwür manchmal erst durch eine Blutung auf.',
      'Sicher sehen kann man es nur bei einer Magenspiegelung. Dabei werden auch Gewebeproben genommen.',
    ],
    ursachen: [
      'Die häufigste Ursache ist das Bakterium Helicobacter. Es lebt in der Schleimhaut des Magens und schwächt ihren Schutz, sodass die Säure sie angreift.',
      'Die zweite große Ursache sind Schmerzmittel wie Ibuprofen, Diclofenac oder ASS. Das Risiko steigt im Alter, bei hoher Dosis und zusammen mit Kortison oder Blutverdünnern.',
      'Rauchen verzögert die Heilung. Stress allein macht kaum ein Geschwür, außer bei schwerer Krankheit im Krankenhaus.',
      'Unbehandelt kann ein Geschwür bluten oder die Wand durchbrechen. Beides ist ein Notfall.',
    ],
    behandlung: [
      'Säureblocker wie Pantoprazol lassen das Geschwür in einigen Wochen abheilen. Schmerzmittel, die schaden, setzen wir wenn möglich ab.',
      'Helicobacter suchen wir mit einem Atem- oder Stuhltest oder bei der Spiegelung. Zwei Wochen vorher dürfen Sie keine Säureblocker nehmen, sonst stimmt der Test nicht.',
      'Ist er da, beseitigen wir ihn mit mehreren Medikamenten zusammen über 10 bis 14 Tage: einem Säureblocker und meist zwei Antibiotika, oft mit Bismut. Bismut färbt den Stuhl schwarz; das ist harmlos.',
      'Frühestens vier Wochen danach prüfen wir mit einem neuen Test, ob er weg ist. Ein Magengeschwür wird zudem nach einigen Wochen nachgespiegelt.',
    ],
    selbst: [
      'Nehmen Sie alle Tabletten der Kombination vollständig und nach Plan, auch wenn es schon besser ist.',
      'Kommen Sie zum Kontrolltest. Ohne ihn wissen wir nicht, ob der Keim weg ist.',
      'Nehmen Sie Schmerzmittel wie Ibuprofen nur nach Rücksprache. Bei dauerhaftem ASS gehört oft ein Magenschutz dazu.',
      'Hören Sie mit dem Rauchen auf und trinken Sie wenig Alkohol.',
    ],
    bilder: {
      ursachen: 'magengeschwuer-ursachen',
      behandlung: 'magengeschwuer-behandlung',
      selbst: 'magengeschwuer-selbst',
    },
    warnung:
      'Sofort 112 bei Erbrechen von Blut oder Kaffeesatz, schwarzem, klebrigem Stuhl ohne Bismut-Einnahme, Schwindel oder Ohnmacht, oder bei plötzlichem, heftigem Bauchschmerz mit hartem Bauch.',
  },
];
