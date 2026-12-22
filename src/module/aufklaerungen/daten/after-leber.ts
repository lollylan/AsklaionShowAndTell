import type { Krankheit } from './typen';

// Vier Themen rund um After und Leber:
//   - Analfissur (Riss am After): Teufelskreis aus Schmerz und verkrampftem Schließmuskel, weicher
//     Stuhl als Grundlage, Salben, Überweisung. Bewusst ohne Foto, wie die anderen After-Themen.
//     Orientiert an der S3-Leitlinie Analfissur (DGK/AWMF 081-010).
//   - Stuhlinkontinenz: Ursachen, Stufen der Behandlung, Alltagshilfen. Ohne Foto.
//   - Leberzirrhose: fünf frei benannte Seiten (mit eigener Seite zu den Folgen). Orientiert an
//     gesund.bund.de und der S2k-Leitlinie Komplikationen der Leberzirrhose (DGVS).
//   - Hämochromatose (Eisenspeicherkrankheit): Vererbung, Aderlass, was man selbst beachtet.
//     Orientiert an der EASL-Leitlinie Hämochromatose.

export const AFTER_LEBER: Krankheit[] = [
  {
    id: 'analfissur',
    name: 'Riss am After',
    zusatz: 'Analfissur',
    gebiet: 'bauch',
    bilder: {
      ursachen: 'analfissur-ursachen',
      behandlung: 'analfissur-behandlung',
      selbst: 'verstopfung-selbst',
    },
    suche:
      'analfissur afterriss einriss riss am after fissur anal analkanal po schmerzen beim stuhlgang brennen stechen blut am papier schließmuskel schliessmuskel krampf sphinkter vorpostenfalte wächtermal waechtermal mariske chronische fissur diltiazem nifedipin nitrat glyceroltrinitrat nitroglycerin salbe botulinumtoxin botox fissurektomie sphinkterotomie proktologe proktologie harter stuhl verstopfung flohsamen sitzbad',
    was: [
      'Eine Analfissur ist ein kleiner Riss in der empfindlichen Haut des Analkanals. Meist liegt er hinten, zum Steißbein hin.',
      'Typisch ist ein stechender oder brennender Schmerz beim Stuhlgang, der danach noch Minuten bis Stunden anhalten kann. Oft ist etwas hellrotes Blut am Papier.',
      'Frische Risse heilen häufig von selbst. Besteht ein Riss länger als etwa sechs bis acht Wochen, sprechen wir von einer chronischen Fissur.',
      'Dann sind die Ränder oft verdickt, und am Afterrand bildet sich eine kleine Hautfalte.',
    ],
    ursachen: [
      'Meist reißt die Haut durch harten Stuhl und starkes Pressen ein, seltener bei heftigem Durchfall.',
      'Der Schmerz lässt den Schließmuskel verkrampfen. Dadurch wird die Stelle schlechter durchblutet, und der Riss heilt nicht.',
      'Aus Angst vor dem Schmerz halten viele den Stuhl zurück. Er wird noch härter, und der Riss reißt beim nächsten Mal wieder auf – ein Teufelskreis.',
      'Liegt der Riss seitlich, gibt es mehrere Risse oder heilt er trotz Behandlung nicht, suchen wir nach anderen Gründen, etwa einer chronischen Darmentzündung oder einer Infektion.',
    ],
    behandlung: [
      'Am wichtigsten ist ein weicher, geformter Stuhl. Das gilt bei jedem Riss und beugt Rückfällen vor.',
      'Gegen den Schmerz helfen eine betäubende Salbe und warme Sitzbäder, die den Schließmuskel entspannen.',
      'Bei einer chronischen Fissur verordnen wir eine Salbe, die den Schließmuskel lockert und die Durchblutung verbessert. Sie wird mehrere Wochen lang aufgetragen. Salben mit Nitrat machen häufiger Kopfschmerzen als Salben mit einem Kalziumblocker.',
      'Heilt der Riss so nicht, überweisen wir in die proktologische Praxis. Dort kann Botulinumtoxin in den Schließmuskel gespritzt oder der Riss in einer kleinen Operation ausgeschnitten werden.',
    ],
    selbst: [
      'Essen Sie ballaststoffreich und trinken Sie genug. Flohsamenschalen mit viel Wasser machen den Stuhl weich und geschmeidig.',
      'Gehen Sie zur Toilette, sobald Sie müssen, und halten Sie den Stuhl nicht aus Angst zurück. Pressen Sie nicht; eine Fußbank erleichtert die Entleerung.',
      'Reinigen Sie den After mit lauwarmem Wasser und tupfen Sie ihn trocken. Feuchte Tücher mit Duftstoffen reizen die Haut.',
      'Bleiben Sie auch nach dem Abheilen bei den Ballaststoffen, sonst kommt der Riss leicht wieder.',
    ],
    warnung:
      'Fieber, eine pochende Schwellung oder Eiter am After (möglicher Abszess): am selben Tag in die Praxis. Blut im Stuhl klären wir immer ab, auch wenn ein Riss die Ursache zu sein scheint. Bitte melden, wenn es nach einigen Wochen nicht besser ist.',
  },
  {
    id: 'stuhlinkontinenz',
    name: 'Stuhlinkontinenz',
    zusatz: 'Ungewollter Stuhlabgang',
    gebiet: 'bauch',
    bilder: {
      ursachen: 'stuhlinkontinenz-ursachen',
      behandlung: 'stuhlinkontinenz-behandlung',
    },
    suche:
      'stuhlinkontinenz darminkontinenz anale inkontinenz analinkontinenz stuhlverlust stuhlschmieren stuhl nicht halten winde schleim schließmuskel schliessmuskel sphinkter beckenboden beckenbodentraining biofeedback loperamid flohsamen überlaufinkontinenz ueberlaufinkontinenz kotstau koprostase paradoxe diarrhoe dammriss geburt sakrale nervenstimulation neuromodulation schrittmacher analtampon einlagen vorlagen hilfsmittel stuhltagebuch proktologe',
    was: [
      'Bei einer Stuhlinkontinenz gehen Winde, Schleim oder Stuhl ungewollt ab. Das reicht von gelegentlichen Spuren in der Wäsche bis zum Verlust von festem Stuhl.',
      'Manche spüren den Drang, schaffen es aber nicht mehr rechtzeitig zur Toilette. Andere bemerken den Abgang gar nicht.',
      'Das ist häufiger, als man denkt: Schätzungsweise jeder Zwanzigste ist betroffen, im Alter mehr.',
      'Viele schweigen aus Scham. Dabei lässt sich fast immer etwas verbessern – sprechen Sie uns an.',
    ],
    ursachen: [
      'Damit der Darm dicht hält, müssen Schließmuskel, Beckenboden, Nerven und der Enddarm als Speicher zusammenarbeiten. Oft kommen mehrere Störungen zusammen.',
      'Dünner Stuhl ist schwer zu halten: Durchfall, ein Reizdarm, eine entzündliche Darmerkrankung oder Abführmittel können der Auslöser sein.',
      'Auch Verstopfung kann der Grund sein: Staut sich harter Stuhl im Enddarm, läuft dünner Stuhl daran vorbei. Das trifft vor allem ältere und bettlägerige Menschen.',
      'Der Schließmuskel kann durch Geburten, Operationen am After oder im Alter geschwächt sein. Nervenschäden, etwa bei Diabetes, nach einem Schlaganfall, bei Multipler Sklerose oder Demenz, stören Gefühl und Steuerung.',
    ],
    behandlung: [
      'Zuerst suchen wir die Ursache: Gespräch, Blick auf Ihre Medikamente und Tastuntersuchung des Enddarms. Bei Bedarf folgen Darmspiegelung, Ultraschall oder eine Druckmessung des Schließmuskels in der proktologischen Praxis.',
      'Der wichtigste Schritt ist ein geformter Stuhl: Ballaststoffe und Flohsamenschalen dicken dünnen Stuhl an. Bei Durchfall kann Loperamid in niedriger Dosis helfen, bei einem Stau im Enddarm das regelmäßige Entleeren mit Zäpfchen oder Einlauf.',
      'Beckenbodentraining unter Anleitung stärkt den Schließmuskel. Beim Biofeedback zeigt ein Gerät, ob Sie die richtigen Muskeln anspannen.',
      'Reicht das nicht, gibt es in spezialisierten Zentren weitere Möglichkeiten: einen Schrittmacher für die Beckennerven oder eine Operation am Schließmuskel.',
    ],
    selbst: [
      'Führen Sie ein bis zwei Wochen lang ein Tagebuch: Was haben Sie gegessen, wann war Stuhlgang, wann ging etwas ab? So finden wir Auslöser.',
      'Gehen Sie zu festen Zeiten zur Toilette, am besten nach den Mahlzeiten. Dann ist der Enddarm leer, wenn Sie unterwegs sind.',
      'Schützen Sie die Haut: mit lauwarmem Wasser reinigen, trocken tupfen und eine Zinksalbe dünn auftragen.',
      'Einlagen und Analtampons geben Sicherheit im Alltag. Fragen Sie uns nach einem Rezept für Hilfsmittel.',
    ],
    warnung:
      'Plötzlicher Stuhlverlust zusammen mit Taubheit am Gesäß oder an den Innenseiten der Oberschenkel, Lähmungen in den Beinen oder Problemen beim Wasserlassen: sofort Notruf 112. Blut im Stuhl, ungewollter Gewichtsverlust oder neu aufgetretener Durchfall: bald in die Praxis.',
  },
  {
    id: 'leberzirrhose',
    name: 'Leberzirrhose',
    zusatz: 'Vernarbte Leber',
    gebiet: 'bauch',
    suche:
      'leberzirrhose zirrhose schrumpfleber lebervernarbung narbenleber leberfibrose fibrose leberschaden alkohol fettleber hepatitis aszites bauchwasser bauchwassersucht ösophagusvarizen oesophagusvarizen krampfadern speiseröhre varizenblutung pfortader pfortaderhochdruck portale hypertension hepatische enzephalopathie leberkoma lactulose spironolacton betablocker carvedilol propranolol leberkrebs hcc gelbsucht ikterus elastografie fibroscan child pugh meld lebertransplantation spider naevi',
    seiten: [
      {
        id: 'was',
        titel: 'Was ist eine Leberzirrhose?',
        kurz: 'Die Krankheit',
        saetze: [
          'Bei einer Leberzirrhose ist die Leber vernarbt: Gesundes Gewebe wurde über Jahre durch hartes Narbengewebe ersetzt. Die Leber wird knotig und schrumpft.',
          'Lange merkt man davon nichts. Erste Zeichen sind oft nur Müdigkeit, Appetitlosigkeit, Gewichtsverlust oder Juckreiz.',
          'Später können Haut und Augen gelb werden. An der Haut zeigen sich kleine sternförmige Äderchen und gerötete Handflächen.',
          'Solange die Leber ihre Aufgaben noch schafft, heißt die Zirrhose kompensiert. Treten schwere Folgen auf, ist sie dekompensiert.',
        ],
      },
      {
        id: 'ursachen',
        titel: 'Ursachen',
        kurz: 'Ursachen',
        bild: 'leberzirrhose-ursachen',
        saetze: [
          'Die Zirrhose steht am Ende einer langen Schädigung der Leber. Die häufigsten Gründe sind Alkohol, eine Fettleber bei Übergewicht und Diabetes sowie eine chronische Hepatitis B oder C.',
          'Oft kommen mehrere Ursachen zusammen, zum Beispiel Fettleber und Alkohol.',
          'Seltener stecken Autoimmunerkrankungen der Leber, die Eisenspeicherkrankheit oder die Kupferspeicherkrankheit dahinter.',
          'Wird die Ursache behandelt, lässt sich das Fortschreiten oft aufhalten oder deutlich bremsen.',
        ],
      },
      {
        id: 'folgen',
        titel: 'Mögliche Folgen',
        kurz: 'Folgen',
        bild: 'leberzirrhose-folgen',
        saetze: [
          'Durch die vernarbte Leber fließt das Blut aus dem Darm schlechter. Es staut sich zurück und sucht sich Umwege.',
          'So entstehen Krampfadern in der Speiseröhre und im Magen. Platzen sie, kommt es zu einer gefährlichen Blutung.',
          'Im Bauch kann sich Wasser sammeln: Der Bauch wird dick, das Gewicht steigt. Dieses Bauchwasser kann sich entzünden.',
          'Giftstoffe, die die Leber nicht mehr abbaut, stören das Gehirn: Man wird müde, vergesslich und verwirrt. Außerdem steigt das Risiko für Leberkrebs.',
        ],
      },
      {
        id: 'behandlung',
        titel: 'So wird behandelt',
        kurz: 'Behandlung',
        bild: 'leberzirrhose-behandlung',
        saetze: [
          'Zuerst wird die Ursache behandelt: kein Alkohol, Abnehmen bei Fettleber, Medikamente gegen Hepatitis-Viren.',
          'Alle sechs Monate schauen wir mit Ultraschall nach der Leber, um Leberkrebs früh zu entdecken. Dazu kommen regelmäßige Blutwerte.',
          'Eine Magenspiegelung zeigt, ob Krampfadern in der Speiseröhre da sind. Dann senken Betablocker den Druck, oder die Krampfadern werden bei der Spiegelung mit Gummibändern abgebunden.',
          'Gegen Bauchwasser helfen wassertreibende Tabletten und weniger Salz, gegen die Verwirrtheit Lactulose. Bei fortgeschrittener Zirrhose prüft ein Zentrum, ob eine Lebertransplantation infrage kommt.',
        ],
      },
      {
        id: 'selbst',
        titel: 'Das können Sie selbst tun',
        kurz: 'Selbst tun',
        saetze: [
          'Trinken Sie gar keinen Alkohol – auch dann nicht, wenn er nicht die Ursache war. Rauchen Sie nicht.',
          'Essen Sie genug und eiweißreich, am besten mehrere kleine Mahlzeiten und noch eine am späten Abend. Hungern schadet, weil die Muskeln schnell abbauen.',
          'Nehmen Sie Medikamente nur nach Rücksprache, auch frei verkäufliche und pflanzliche. Schmerzmittel wie Ibuprofen oder Diclofenac sind ungünstig.',
          'Lassen Sie sich gegen Hepatitis A und B, Grippe und Pneumokokken impfen. Wiegen Sie sich regelmäßig: Eine schnelle Zunahme spricht für Bauchwasser.',
        ],
      },
    ],
    warnung:
      'Bluterbrechen oder schwarzer, teerartiger Stuhl: sofort Notruf 112. Am selben Tag melden bei Fieber, Bauchschmerzen, rasch dicker werdendem Bauch, Gelbfärbung oder wenn Sie verwirrt oder ungewöhnlich schläfrig sind.',
  },
  {
    id: 'haemochromatose',
    name: 'Eisenspeicherkrankheit',
    zusatz: 'Hämochromatose',
    gebiet: 'stoffwechsel',
    bilder: {
      ursachen: 'haemochromatose-ursachen',
      behandlung: 'haemochromatose-behandlung',
    },
    suche:
      'hämochromatose haemochromatose hamochromatose eisenspeicherkrankheit eisenüberladung eisenueberladung zu viel eisen ferritin erhöht hoch transferrinsättigung transferrinsaettigung hfe gen c282y h63d erblich vererbung gentest aderlass phlebotomie blutspende bronzediabetes leberzirrhose gelenkschmerzen fingergrundgelenke müdigkeit deferasirox chelat vitamin c eisenpräparate angehörige geschwister',
    was: [
      'Bei der Eisenspeicherkrankheit nimmt der Darm mehr Eisen aus der Nahrung auf, als der Körper braucht. Ausscheiden kann der Körper Eisen kaum.',
      'Das überschüssige Eisen lagert sich über Jahrzehnte in den Organen ab, vor allem in Leber, Bauchspeicheldrüse, Herz und Gelenken.',
      'Anfangs fehlen Beschwerden. Später kommen Müdigkeit und Gelenkschmerzen dazu, typisch an Zeige- und Mittelfinger, bei Männern auch Potenzprobleme.',
      'Unbehandelt drohen Leberzirrhose, Diabetes, Herzschwäche und eine bräunliche Haut. Früh erkannt, lässt sich das verhindern.',
    ],
    ursachen: [
      'Die Krankheit ist erblich. Meist ist ein Gen verändert, das die Eisenaufnahme steuert, das HFE-Gen.',
      'Krank werden kann nur, wer die Veränderung von beiden Eltern geerbt hat. Wer sie nur einmal trägt, bleibt in der Regel gesund, kann sie aber weitergeben.',
      'Nicht jeder mit zwei veränderten Genen bekommt Beschwerden. Männer erkranken häufiger und früher; Frauen sind durch die Regelblutung lange geschützt.',
      'Im Blut fällt die Krankheit früh auf: Die Transferrinsättigung und der Speicherwert Ferritin sind erhöht. Ein Gentest sichert die Diagnose. Geschwister, Eltern und Kinder sollten sich ebenfalls untersuchen lassen.',
    ],
    behandlung: [
      'Behandelt wird mit Aderlässen: Wie bei einer Blutspende wird etwa ein halber Liter Blut abgenommen. Der Körper bildet neues Blut und holt sich das Eisen dafür aus den Speichern.',
      'Anfangs ist das jede Woche oder alle zwei Wochen nötig, oft über viele Monate, bis die Speicher geleert sind. Ziel ist ein Ferritin im niedrigen Normalbereich, etwa 50 bis 100.',
      'Danach reichen einige Aderlässe im Jahr, ein Leben lang. Dazu kontrollieren wir regelmäßig Ferritin und Blutbild.',
      'Vertragen Sie Aderlässe nicht, etwa bei Blutarmut, gibt es Medikamente, die Eisen binden. Schäden, die schon da sind, bilden sich nicht immer zurück – deshalb ist der frühe Beginn so wichtig.',
    ],
    selbst: [
      'Nehmen Sie keine Eisenpräparate und keine Vitamin-C-Präparate, auch nicht in Multivitamin-Mitteln. Vitamin C steigert die Eisenaufnahme.',
      'Eine besondere Diät brauchen Sie nicht. Essen Sie normal und ausgewogen; die Aderlässe wirken viel stärker als jeder Verzicht.',
      'Trinken Sie wenig oder keinen Alkohol. Er belastet die Leber zusätzlich.',
      'Halten Sie die Termine zum Aderlass ein. Erzählen Sie Ihren Geschwistern, Eltern und Kindern von der Diagnose, damit sie sich testen lassen können.',
    ],
    warnung:
      'Die Krankheit ist kein Notfall, aber die Aderlässe sind auf Dauer nötig. Bitte melden bei gelber Haut, dickem Bauch, Luftnot, Herzstolpern, starkem Durst mit häufigem Wasserlassen oder wenn Ihnen nach dem Aderlass anhaltend schwindlig ist.',
  },
];
