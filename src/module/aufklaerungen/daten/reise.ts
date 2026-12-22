import type { Krankheit } from './typen';

// Gesund auf Reisen: Reisedurchfall, Reiseapotheke und Reisethrombose. Drei Themen für das
// Gespräch vor dem Urlaub, jeweils mit dem Schwerpunkt auf dem, was Reisende selbst tun können,
// und den Zeichen, bei denen sie ärztliche Hilfe brauchen. Reiseimpfungen und Malaria stehen
// im eigenen Modul Reiseimpfung und werden hier nur gestreift.
//
// Quellen: S2k-Leitlinie Gastrointestinale Infektionen der DGVS (AWMF 021-024, Stand 11/2023,
// Kapitel Reisediarrhö), gesundheitsinformation.de „Reisedurchfall“; S3-Leitlinie Prophylaxe der
// venösen Thromboembolie (AWMF 003-001, Stand 01/2026); Bundesinstitut für Arzneimittel und
// Medizinprodukte „Reisen mit Betäubungsmitteln“, gesund.bund.de „Reiseplanung bei
// gesundheitlichen Einschränkungen“, Bundesgesundheitsministerium zum Reisebedarf nach § 73 AMG.

export const REISE: Krankheit[] = [
  {
    id: 'reisedurchfall',
    name: 'Reisedurchfall',
    zusatz: 'Reisediarrhö',
    gebiet: 'infekte',
    suche:
      'reisedurchfall reisediarrhoe reisediarrhö durchfall urlaub fernreise tropen montezumas rache traveller diarrhea etec coli shigellen salmonellen campylobacter lamblien giardien amöben amoeben norovirus leitungswasser eiswürfel eiswuerfel salat buffet trinklösung trinkloesung elektrolyte rehydratation orale rehydratationslösung loperamid racecadotril azithromycin antibiotikum notfall kohletabletten austrocknung fieber nach reise malaria rückkehr rueckkehr essen hygiene kochen schälen schaelen',
    seiten: [
      {
        id: 'was',
        titel: 'Was ist Reisedurchfall?',
        kurz: 'Reisedurchfall',
        saetze: [
          'Reisedurchfall ist die häufigste Erkrankung auf Fernreisen, vor allem in warmen Ländern mit einfacher Hygiene.',
          'Die Erreger, meist Bakterien, seltener Viren oder Parasiten, kommen über verunreinigtes Wasser, Essen oder die Hände in den Darm.',
          'Typisch sind wässriger Durchfall, Bauchkrämpfe und Übelkeit, manchmal Erbrechen und leichtes Fieber.',
          'Meist ist es lästig, aber harmlos und nach wenigen Tagen von selbst vorbei. Gefährlich wird vor allem der Verlust von Flüssigkeit und Salzen.',
        ],
      },
      {
        id: 'vorbeugen',
        titel: 'So beugen Sie vor',
        kurz: 'Vorbeugen',
        bild: 'reisedurchfall-vorbeugen',
        saetze: [
          'Trinken Sie nur Wasser aus verschlossenen Flaschen oder abgekochtes Wasser. Das gilt auch fürs Zähneputzen. Auf Eiswürfel verzichten Sie besser.',
          'Essen Sie, was frisch durchgegart und noch heiß ist. Obst schälen Sie selbst.',
          'Meiden Sie Salat und rohes Gemüse, rohen Fisch und rohes Fleisch, Speiseeis und Speisen, die lange offen standen.',
          'Waschen Sie sich oft die Hände mit Seife, vor allem vor dem Essen und nach der Toilette. Antibiotika zur Vorbeugung werden nicht empfohlen.',
        ],
      },
      {
        id: 'behandeln',
        titel: 'Selbst behandeln',
        kurz: 'Selbst behandeln',
        bild: 'reisedurchfall-trinken',
        saetze: [
          'Das Wichtigste ist Trinken, in kleinen Schlucken und reichlich. Am besten ist eine Trinklösung mit Salz und Zucker aus der Apotheke; nehmen Sie ein paar Beutel mit.',
          'Ohne Apotheke mischen Sie selbst: auf einen Liter abgekochtes oder abgefülltes Wasser 4 Teelöffel Zucker, ¾ Teelöffel Salz und ein Glas Orangensaft.',
          'Ein Durchfallstopper wie Loperamid kann helfen, etwa vor einer langen Fahrt. Nehmen Sie ihn höchstens zwei Tage und nicht bei Fieber oder Blut im Stuhl.',
          'Essen Sie, worauf Sie Appetit haben, zum Beispiel Reis, Bananen oder Zwieback. Kohletabletten helfen nicht nachweislich.',
        ],
      },
      {
        id: 'arzt',
        titel: 'Wann zum Arzt?',
        kurz: 'Wann zum Arzt?',
        bild: 'reisedurchfall-arzt',
        saetze: [
          'Suchen Sie auch im Urlaubsland ärztliche Hilfe bei hohem Fieber, Blut oder Schleim im Stuhl, starken Bauchschmerzen oder wenn Sie nichts bei sich behalten.',
          'Gleiches gilt, wenn es nach zwei bis drei Tagen nicht besser wird. Kleine Kinder, ältere und chronisch kranke Menschen trocknen schneller aus und sollten früher gehen.',
          'Antibiotika brauchen Sie nur bei schwerem Verlauf. Ob Sie wegen einer Vorerkrankung ein Notfall-Antibiotikum mitnehmen sollten, besprechen wir vor der Reise.',
          'Nehmen Sie Wassertabletten, Blutdruckmittel oder Metformin, fragen Sie vorher, was Sie bei Durchfall pausieren. Die Pille wirkt bei starkem Durchfall nicht mehr sicher.',
        ],
      },
    ],
    warnung:
      'Fieber während oder nach einer Reise in ein Malariagebiet muss noch am selben Tag ärztlich abgeklärt werden, auch Wochen nach der Rückkehr und auch mit Durchfall. Bitte melden Sie sich auch, wenn der Durchfall zu Hause länger als zwei Wochen anhält.',
  },
  {
    id: 'reiseapotheke',
    name: 'Reiseapotheke',
    zusatz: 'Medikamente auf Reisen',
    gebiet: 'versorgung',
    suche:
      'reiseapotheke urlaub reise medikamente mitnehmen handgepäck handgepaeck flugzeug koffer dauermedikamente vorrat medikationsplan bescheinigung ärztliche aerztliche attest zoll einfuhr betäubungsmittel betaeubungsmittel btm schengen bescheinigung opioide morphin fentanyl oxycodon tilidin methylphenidat adhs cannabis substitution gesundheitsamt beglaubigung insulin pen spritzen kühlen kuehlen kühltasche zeitverschiebung pille gerinnungshemmer auslandskrankenversicherung rücktransport ruecktransport pflaster verband fieberthermometer sonnenschutz mückenschutz mueckenschutz trinklösung reiseübelkeit reiseuebelkeit checkliste',
    seiten: [
      {
        id: 'inhalt',
        titel: 'Was gehört hinein?',
        kurz: 'Inhalt',
        saetze: [
          'Eine Reiseapotheke hilft bei kleinen Beschwerden unterwegs. Was hineingehört, hängt von Reiseziel, Dauer und Ihren Erkrankungen ab.',
          'Zur Grundausstattung gehören ein Mittel gegen Schmerzen und Fieber, eine Trinklösung und ein Mittel gegen Durchfall, dazu je nach Bedarf etwas gegen Reiseübelkeit und Allergie.',
          'Für kleine Verletzungen: Pflaster, Verband, Wunddesinfektion, eine Pinzette und ein Fieberthermometer.',
          'Denken Sie an Sonnenschutz und in warmen Ländern an Mückenschutz. Mit Kindern packen Sie Mittel ein, die für ihr Alter passen.',
        ],
      },
      {
        id: 'dauermedikamente',
        titel: 'Ihre Dauermedikamente',
        kurz: 'Dauermedikamente',
        bild: 'reiseapotheke-handgepaeck',
        saetze: [
          'Nehmen Sie von Ihren Medikamenten genug für die ganze Reise mit und dazu eine Reserve, falls sich die Rückreise verzögert.',
          'Wichtige Medikamente gehören ins Handgepäck, am besten in der Originalpackung. Ein Koffer kann verloren gehen, und im Frachtraum kann es sehr kalt werden.',
          'Insulin und andere kühlpflichtige Mittel reisen in einer Isoliertasche. Lassen Sie Medikamente nie im heißen Auto liegen.',
          'Bei Zeitverschiebung ändern sich die Einnahmezeiten. Bei Insulin, Gerinnungshemmern, der Pille oder Mitteln gegen Epilepsie besprechen wir das vorher.',
        ],
      },
      {
        id: 'papiere',
        titel: 'Bescheinigungen',
        kurz: 'Bescheinigungen',
        bild: 'reiseapotheke-papiere',
        saetze: [
          'Nehmen Sie Ihren Medikationsplan mit. Darauf stehen die Wirkstoffe, und nach ihnen findet man im Ausland ein passendes Mittel.',
          'Für Spritzen, Insulinpens und größere Mengen an Medikamenten ist eine ärztliche Bescheinigung sinnvoll, am besten auch auf Englisch.',
          'Für Betäubungsmittel, etwa starke Schmerzmittel oder manche Mittel bei ADHS, brauchen Sie im Schengen-Raum eine eigene Bescheinigung. Wir füllen sie aus, die Gesundheitsbehörde beglaubigt sie. Sie gilt höchstens 30 Tage.',
          'Außerhalb des Schengen-Raums gelten die Regeln des Reiselandes. Manche Länder verbieten einzelne Mittel ganz. Fragen Sie rechtzeitig bei der Botschaft des Landes nach.',
        ],
      },
      {
        id: 'vorher',
        titel: 'Vor der Abreise',
        kurz: 'Vor der Abreise',
        saetze: [
          'Kommen Sie einige Wochen vor der Reise, wenn Sie Impfungen, Bescheinigungen oder neue Rezepte brauchen.',
          'Prüfen Sie Ihre Krankenversicherung fürs Ausland. Eine Reisekrankenversicherung mit Rücktransport ist bei Fernreisen sehr zu empfehlen.',
          'Kaufen Sie Medikamente möglichst vor der Reise. In manchen Ländern sind gefälschte Mittel im Umlauf.',
          'Schauen Sie die Reiseapotheke vor jeder Reise durch: Abgelaufenes aussortieren und ersetzen.',
        ],
      },
    ],
    warnung:
      'Lassen Sie Ihre Dauermedikamente auf Reisen nicht weg, und ändern Sie die Dosis nicht auf eigene Faust. Für Betäubungsmittel brauchen Sie die beglaubigte Bescheinigung, sonst kann es bei der Einreise ernste Schwierigkeiten geben. Bitte sprechen Sie uns rechtzeitig an.',
  },
  {
    id: 'reisethrombose',
    name: 'Thrombose auf Reisen vorbeugen',
    zusatz: 'Reisethrombose',
    gebiet: 'herz',
    suche:
      'reisethrombose thrombose reise langstreckenflug flug flugzeug fliegen bus auto bahn langes sitzen economy class syndrom touristenklasse beinvenenthrombose lungenembolie gerinnsel vorbeugen prophylaxe thromboseprophylaxe fußwippe fusswippe venengymnastik venenpumpe wadenpumpe kompressionsstrümpfe kompressionsstruempfe reisestrümpfe stützstrümpfe stuetzstruempfe heparin spritze thrombosespritze ass aspirin pille hormone schwangerschaft krampfadern übergewicht uebergewicht trinken alkohol gangplatz',
    seiten: [
      {
        id: 'was',
        titel: 'Was ist eine Reisethrombose?',
        kurz: 'Reisethrombose',
        saetze: [
          'Wer viele Stunden mit angewinkelten Beinen sitzt, bewegt die Wadenmuskeln kaum. Das Blut in den Beinvenen fließt dann langsamer.',
          'Selten bildet sich dabei ein Gerinnsel in einer tiefen Beinvene, eine Thrombose. Das kann im Flugzeug passieren, genauso aber in Auto, Bus oder Bahn.',
          'Von Bedeutung sind Reisen, bei denen Sie länger als etwa vier bis sechs Stunden am Stück sitzen. Je länger die Reise, desto höher das Risiko.',
          'Für gesunde Menschen ist das Risiko sehr gering: Nach langen Flügen trifft es etwa zwei von zehntausend Reisenden.',
        ],
      },
      {
        id: 'risiko',
        titel: 'Wer braucht mehr Schutz?',
        kurz: 'Ihr Risiko',
        bild: 'reisethrombose-stufen',
        saetze: [
          'Wie viel Vorbeugung nötig ist, hängt von Ihrem persönlichen Risiko ab.',
          'Am stärksten erhöht ist es, wenn Sie schon einmal eine Thrombose oder Lungenembolie hatten, bei einer Krebserkrankung, einer bekannten Gerinnungsstörung oder sehr starkem Übergewicht.',
          'Weitere Risiken sind eine Operation oder schwere Verletzung in den letzten Wochen, ein Gips, hohes Alter, Schwangerschaft und Wochenbett, Hormone wie die Pille, ausgeprägte Krampfadern und Thrombosen in der Familie.',
          'Trifft etwas davon auf Sie zu, sprechen Sie uns rechtzeitig vor der Reise an.',
        ],
      },
      {
        id: 'vorbeugen',
        titel: 'Das hilft allen',
        kurz: 'Bewegen und trinken',
        bild: 'reisethrombose-fusswippe',
        saetze: [
          'Bewegen Sie die Füße im Sitzen: abwechselnd Fersen und Fußspitzen anheben, immer wieder. Das spannt die Waden an und pumpt das Blut zum Herzen.',
          'Stehen Sie regelmäßig auf und gehen Sie ein paar Schritte. Auf Autofahrten machen Sie Pausen. Ein Platz am Gang macht das Aufstehen leichter.',
          'Trinken Sie ausreichend, am besten Wasser. Mit Alkohol halten Sie sich zurück.',
          'Tragen Sie lockere Kleidung, und schlagen Sie die Beine nicht übereinander.',
        ],
      },
      {
        id: 'struempfe',
        titel: 'Strümpfe und Spritze',
        kurz: 'Strümpfe und Spritze',
        bild: 'reisethrombose-stufen',
        saetze: [
          'Bei erhöhtem Risiko empfehlen wir zusätzlich wadenlange Kompressionsstrümpfe. Sie müssen gut passen und werden im Fachgeschäft angemessen.',
          'Nur bei hohem Risiko kann eine Heparinspritze kurz vor der Abreise sinnvoll sein. Das entscheiden wir im Einzelfall mit Ihnen.',
          'Nehmen Sie ohnehin einen Gerinnungshemmer, nehmen Sie ihn wie gewohnt weiter. Eine zusätzliche Spritze brauchen Sie dann nicht.',
          'ASS wird zur Vorbeugung einer Reisethrombose nicht empfohlen. Für gesunde Reisende sind weder Strümpfe noch Medikamente nötig.',
        ],
      },
    ],
    warnung:
      'Schwillt ein Bein an, schmerzt oder spannt die Wade, gehen Sie noch am selben Tag zum Arzt, auch wenn die Reise schon Tage oder Wochen her ist. Bei plötzlicher Atemnot oder Brustschmerz rufen Sie sofort den Notruf 112.',
  },
];
