import type { Krankheit } from './typen';

// Ansteckende Darmkeime, widerstandsfähige Bakterien und der Pilz im Mund.
//
// - Norovirus: ergänzt den allgemeinen Eintrag „Magen-Darm-Infekt“ (bauch.ts) um das, was beim
//   Norovirus besonders ist – Ansteckung, Hygiene zu Hause und die Fristen für Kita, Arbeit und
//   Besuche. Nach RKI-Ratgeber Norovirus-Gastroenteritis und dem Erregersteckbrief des
//   Bundesinstituts für Öffentliche Gesundheit (infektionsschutz.de).
// - Clostridien-Durchfall (Clostridioides difficile) nach Antibiotika: S2k-Leitlinie
//   Gastrointestinale Infektionen (AWMF 021-024, 11/2023), RKI-Ratgeber und Erregersteckbrief
//   (Stand 12/2025).
// - MRSA und andere widerstandsfähige Keime: Besiedlung, Sanierung, Kontrollabstriche, Alltag.
//   Nach RKI-Ratgeber Staphylokokken/MRSA und den Merkblättern der MRE-Netzwerke zur Sanierung
//   im häuslichen Bereich.
// - Mundsoor: Pilz im Mund, nach gesund.bund.de / gesundheitsinformation.de (orale Candidose).
//   Fotos stehen in ../bildgebung.json (mundsoor, hinter „Was ist das?“).

export const INFEKTE_DARM_KEIME: Krankheit[] = [
  {
    id: 'norovirus',
    name: 'Norovirus',
    zusatz: 'Ansteckender Brechdurchfall',
    gebiet: 'infekte',
    suche:
      'norovirus noroviren noro brechdurchfall erbrechen schwallartig durchfall magen-darm magendarm gastroenteritis ansteckend ansteckung hygiene händewaschen haende waschen desinfektion viruzid toilette wäsche 60 grad kita kindergarten schule wiederzulassung 48 stunden zwei tage lebensmittel küche koch gastronomie tätigkeitsverbot infektionsschutzgesetz gesundheitsamt pflegeheim altenheim krankenhaus besuch ausscheidung',
    seiten: [
      {
        id: 'was',
        titel: 'Was ist das Norovirus?',
        kurz: 'Norovirus',
        saetze: [
          'Noroviren sind die häufigsten Auslöser von Brechdurchfall. Die Krankheit beginnt schlagartig: mit heftigem, schwallartigem Erbrechen und starkem Durchfall.',
          'Dazu kommen oft Bauchschmerzen, Übelkeit, Gliederschmerzen und ein starkes Krankheitsgefühl, manchmal leichtes Fieber.',
          'Zwischen Ansteckung und Ausbruch liegen nur sechs Stunden bis etwa zwei Tage.',
          'So heftig es beginnt, so schnell ist es meist vorbei: Bei sonst Gesunden klingen die Beschwerden nach ein bis zwei Tagen ab.',
        ],
      },
      {
        id: 'ansteckung',
        titel: 'Warum ist es so ansteckend?',
        kurz: 'Ansteckung',
        bild: 'norovirus-ansteckung',
        saetze: [
          'Im Stuhl und im Erbrochenen stecken riesige Mengen an Viren. Für eine Ansteckung reichen schon sehr wenige davon.',
          'Meist wandern die Viren über die Hände: von der Toilette, der Türklinke oder dem Wasserhahn an die Hand und von dort in den Mund.',
          'Beim Erbrechen entstehen feinste Tröpfchen in der Luft. Wer daneben steht, kann sie einatmen oder verschlucken.',
          'Seltener kommen die Viren über Lebensmittel, etwa über Salat, rohe Meeresfrüchte oder verunreinigtes Wasser.',
          'Der Schutz nach einer Erkrankung hält nur kurz. Sie können sich später wieder anstecken, eine Impfung gibt es bisher nicht.',
        ],
      },
      {
        id: 'hygiene',
        titel: 'Hygiene zu Hause',
        kurz: 'Hygiene',
        bild: 'norovirus-hygiene',
        saetze: [
          'Waschen Sie die Hände gründlich mit Wasser und Seife: nach jedem Toilettengang, nach dem Wegwischen von Erbrochenem und vor dem Essen.',
          'Benutzen Sie eigene Handtücher und, wenn es geht, eine eigene Toilette. Kochen Sie nicht für andere, solange Sie krank sind.',
          'Erbrochenes und Stuhl rasch entfernen, am besten mit Einmaltüchern und Handschuhen. Toilette, Waschbecken und Türgriffe häufiger putzen – übliche Reiniger genügen meist.',
          'Bettwäsche, Handtücher und Waschlappen oft wechseln und bei mindestens 60 Grad waschen.',
        ],
      },
      {
        id: 'fristen',
        titel: 'Wann darf ich wieder unter Leute?',
        kurz: 'Fristen',
        bild: 'norovirus-fristen',
        saetze: [
          'Am ansteckendsten sind Sie, solange Sie erbrechen oder Durchfall haben, und noch zwei Tage danach. Bleiben Sie so lange zu Hause.',
          'Kinder unter sechs Jahren dürfen frühestens zwei Tage nach dem letzten Erbrechen oder Durchfall wieder in die Kita. Sagen Sie der Einrichtung Bescheid; ein Attest ist nicht nötig.',
          'Wer beruflich mit Lebensmitteln umgeht, darf krank nicht arbeiten und frühestens zwei Tage nach dem Abklingen wieder anfangen. Das gilt ebenso in Pflege und Kinderbetreuung.',
          'Besuche im Krankenhaus oder Pflegeheim verschieben Sie um mindestens zwei Tage nach dem Ende der Beschwerden.',
          'Im Stuhl sind die Viren noch ein bis zwei Wochen, manchmal länger. Achten Sie in dieser Zeit weiter besonders auf saubere Hände und eine saubere Toilette.',
        ],
      },
      {
        id: 'selbst',
        titel: 'Was hilft?',
        kurz: 'Was hilft',
        saetze: [
          'Ein Mittel gegen das Virus gibt es nicht, Antibiotika wirken nicht. Wichtig ist, Flüssigkeit und Salze zu ersetzen.',
          'Trinken Sie in kleinen Schlucken, immer wieder. Gut ist eine Trinklösung mit Salz und Zucker aus der Apotheke.',
          'Essen Sie leichte, salzhaltige Kost, sobald Sie wieder Appetit haben.',
          'Kleine Kinder, alte Menschen und chronisch Kranke trocknen schnell aus. Bei ihnen bitte früh melden.',
        ],
      },
    ],
    warnung:
      'Bitte melden, wenn Sie nichts bei sich behalten, kaum noch Wasser lassen, Ihnen schwindlig ist oder Sie benommen sind, bei Blut im Stuhl, hohem Fieber oder wenn es nach drei Tagen nicht besser wird. Bei Säuglingen und alten Menschen lieber früher.',
  },
  {
    id: 'clostridien-durchfall',
    name: 'Clostridien-Durchfall',
    zusatz: 'Clostridioides difficile, Durchfall nach Antibiotika',
    gebiet: 'infekte',
    bilder: { behandlung: 'clostridien-durchfall-behandlung', selbst: 'clostridien-durchfall-selbst' },
    suche:
      'clostridien clostridium clostridioides difficile c. diff cdiff cdi cdad durchfall nach antibiotika antibiotikum antibiotika-assoziierte diarrhoe pseudomembranöse kolitis colitis darmentzündung darmflora mikrobiom sporen toxin stuhlprobe fidaxomicin vancomycin metronidazol rückfall rezidiv stuhltransplantation stuhltransfer mikrobiotatransfer loperamid säureblocker magenschutz pantoprazol krankenhaus pflegeheim händewaschen seife',
    was: [
      'Clostridien sind Darmbakterien, die bei manchen Menschen in kleiner Zahl im Darm leben, ohne zu stören. Vermehren sie sich stark, bilden sie Giftstoffe, die den Dickdarm entzünden.',
      'Typisch ist plötzlicher, wässriger Durchfall, mehrmals am Tag und oft auffallend faulig riechend. Dazu kommen Bauchschmerzen, manchmal Fieber und Übelkeit.',
      'Meist beginnt es während einer Behandlung mit Antibiotika oder in den Tagen danach, selten erst nach Wochen.',
      'Den Nachweis bringt eine Stuhlprobe. Untersucht wird nur, wer Durchfall hat – den Keim ohne Beschwerden zu tragen, ist keine Krankheit.',
    ],
    ursachen: [
      'Ihre Darmflora hält die Clostridien normalerweise klein. Ein Antibiotikum trifft aber auch die nützlichen Darmbakterien – dann ist Platz frei, und die Clostridien breiten sich aus.',
      'Auslösen kann es fast jedes Antibiotikum. Das Risiko ist höher im Alter über 65, bei schweren Vorerkrankungen, geschwächter Abwehr und nach einem Aufenthalt im Krankenhaus.',
      'Auch Säureblocker für den Magen erhöhen das Risiko. Wir prüfen deshalb, ob Sie sie wirklich brauchen.',
      'Die Bakterien bilden widerstandsfähige Dauerformen, sogenannte Sporen. Sie überleben lange auf Toiletten, Türklinken und Händen und stecken so andere an.',
    ],
    behandlung: [
      'Wenn es geht, setzen wir das auslösende Antibiotikum ab. Bei leichten Beschwerden reicht das manchmal schon aus.',
      'Sonst bekommen Sie ein besonderes Antibiotikum, das gezielt im Darm wirkt, meist Fidaxomicin oder Vancomycin zum Einnehmen über zehn Tage.',
      'Mittel, die den Durchfall stoppen, etwa Loperamid, nehmen Sie bitte nicht. Sie halten die Giftstoffe im Darm zurück.',
      'Bei 10 bis 20 von 100 Betroffenen kommt der Durchfall nach einiger Zeit wieder. Dann wird erneut behandelt; nach mehreren Rückfällen kann in spezialisierten Zentren die Darmflora eines gesunden Spenders übertragen werden.',
      'Geht es Ihnen wieder gut, ist keine Kontrolle der Stuhlprobe nötig.',
    ],
    selbst: [
      'Waschen Sie die Hände gründlich mit Wasser und Seife, nach jedem Toilettengang und vor dem Essen. Desinfektionsmittel aus Alkohol tötet die Sporen nicht, Seife spült sie ab.',
      'Trinken Sie reichlich und essen Sie leicht verdaulich und ausreichend salzig.',
      'Eigene Handtücher, wenn möglich eine eigene Toilette, kein Essen für andere zubereiten. Wäsche und Handtücher getrennt bei mindestens 60 Grad waschen, Toilette und Griffe häufiger putzen.',
      'Achten Sie noch mindestens zwei Wochen nach dem Durchfall besonders auf saubere Hände. Sagen Sie künftig vor jedem Antibiotikum, dass Sie diese Erkrankung hatten.',
    ],
    warnung:
      'Bitte sofort melden bei starken Bauchschmerzen, hartem, geblähtem Bauch, Blut im Stuhl, hohem Fieber, Schwindel oder Benommenheit – oder wenn der Durchfall nach drei Tagen Behandlung nicht nachlässt. Auch wenn er nach der Behandlung wiederkommt.',
  },
  {
    id: 'mrsa',
    name: 'MRSA und andere widerstandsfähige Keime',
    zusatz: 'Multiresistente Erreger (MRE)',
    gebiet: 'infekte',
    suche:
      'mrsa methicillin resistenter staphylococcus aureus staphylokokken multiresistent multiresistente erreger keime mre mrgn 3mrgn 4mrgn vre esbl krankenhauskeim krankenhauskeime resistent resistenz besiedlung besiedelt kolonisation träger abstrich nase rachen leiste wunde screening sanierung dekolonisierung eradikation nasensalbe mupirocin octenidin rachenspülung waschlotion kontrollabstrich isolierung einzelzimmer pflegeheim pflegedienst dialyse katheter hygiene händedesinfektion',
    seiten: [
      {
        id: 'was',
        titel: 'Was sind widerstandsfähige Keime?',
        kurz: 'Die Keime',
        saetze: [
          'Auf unserer Haut und im Darm leben viele Bakterien, die uns nicht schaden. Manche sind gegen mehrere Antibiotika unempfindlich geworden – man nennt sie multiresistent.',
          'Der bekannteste ist MRSA. Das ist ein Hautkeim, der vor allem im Nasenvorhof sitzt, außerdem im Rachen, in den Achseln, in der Leiste und in Wunden.',
          'Andere widerstandsfähige Keime leben im Darm. Sie heißen zum Beispiel MRGN oder VRE.',
          'Diese Keime sind nicht aggressiver als gewöhnliche Bakterien. Kommt es aber zu einer Infektion, wirken weniger Antibiotika.',
        ],
      },
      {
        id: 'besiedlung',
        titel: 'Besiedelt heißt nicht krank',
        kurz: 'Besiedelt oder krank',
        bild: 'mrsa-besiedlung',
        saetze: [
          'Meist sitzt der Keim nur auf der Haut oder Schleimhaut. Das nennt man Besiedlung: Sie merken nichts davon und sind nicht krank.',
          'Zur Infektion kommt es erst, wenn der Keim in den Körper eindringt, etwa über eine Wunde, eine Operation oder einen Katheter. Dann drohen eitrige Entzündungen, selten eine Blutvergiftung.',
          'Gefährdet sind vor allem Menschen mit offenen Wunden, Kathetern, Dialyse, Diabetes oder geschwächter Abwehr – und Menschen, die oft im Krankenhaus sind.',
          'Für gesunde Angehörige ist das Risiko gering. Gefunden wird der Keim mit Abstrichen, meist aus Nase und Rachen.',
        ],
      },
      {
        id: 'sanierung',
        titel: 'Die Sanierung bei MRSA',
        kurz: 'Sanierung',
        bild: 'mrsa-sanierung',
        saetze: [
          'MRSA auf Haut und Schleimhaut lässt sich oft entfernen. Diese Behandlung heißt Sanierung und dauert fünf bis sieben Tage.',
          'Dreimal täglich kommt eine antibiotische Nasensalbe in beide Nasenlöcher, und dreimal täglich spülen und gurgeln Sie mit einer keimtötenden Lösung.',
          'Einmal täglich waschen Sie den ganzen Körper samt Haaren mit einer keimtötenden Waschlotion. Achten Sie auf die Einwirkzeit, die auf der Packung steht.',
          'Offene Wunden, Katheter oder Hautkrankheiten erschweren die Sanierung. Dann besprechen wir, ob und wann sie sinnvoll ist.',
        ],
      },
      {
        id: 'begleitend',
        titel: 'Was dazugehört – und die Kontrolle',
        kurz: 'Wäsche und Kontrolle',
        bild: 'mrsa-kontrolle',
        saetze: [
          'Während der Sanierung wechseln Sie täglich Bettwäsche, Schlafanzug, Unterwäsche, Handtücher und Waschlappen. Gewaschen wird bei mindestens 60 Grad.',
          'Zahnbürste, Kamm, Brille, Hörgerät und Zahnprothese täglich wechseln oder desinfizieren. Nehmen Sie Flüssigseife und Deospray statt Seifenstück und Deoroller.',
          'Frühestens drei Tage nach dem Ende machen wir Kontrollabstriche. Sind sie ohne Befund, gelten Sie als vorläufig frei.',
          'Weitere Abstriche folgen nach drei bis sechs Monaten und nach einem Jahr. Erst wenn auch diese unauffällig sind, gilt der Keim als verschwunden.',
        ],
      },
      {
        id: 'andere',
        titel: 'Keime im Darm: MRGN und VRE',
        kurz: 'Darmkeime',
        saetze: [
          'Widerstandsfähige Darmkeime lassen sich nicht wegbehandeln. Eine Sanierung wie bei MRSA gibt es für sie nicht.',
          'Oft verliert sich die Besiedlung mit der Zeit von selbst, vor allem wenn keine weiteren Antibiotika nötig sind.',
          'Zu Hause genügt gute Hygiene auf der Toilette: Hände gründlich waschen, eigenes Handtuch.',
          'Im Krankenhaus gelten je nach Keim besondere Regeln, manchmal ein Einzelzimmer. Das schützt die schwer kranken Mitpatienten.',
        ],
      },
      {
        id: 'alltag',
        titel: 'Alltag mit dem Keim',
        kurz: 'Alltag',
        bild: 'mrsa-alltag',
        saetze: [
          'Sie dürfen Ihr normales Leben führen: Familie umarmen, Besuch empfangen, einkaufen, in den Verein gehen.',
          'Waschen Sie die Hände gründlich, benutzen Sie eigene Handtücher, Waschlappen und Rasierer, und decken Sie Wunden mit einem sauberen Verband ab.',
          'Halten Sie Abstand zu Menschen mit offenen Wunden oder stark geschwächter Abwehr, solange der Keim nachweisbar ist.',
          'Sagen Sie in jeder Praxis, im Krankenhaus, beim Pflegedienst und in der Reha, dass bei Ihnen ein solcher Keim gefunden wurde – auch wenn spätere Abstriche unauffällig waren.',
        ],
      },
    ],
    warnung:
      'Bitte melden, wenn eine Wunde rot, heiß und geschwollen wird, eitert oder stärker schmerzt, wenn sich ein Abszess bildet oder Fieber und Schüttelfrost dazukommen. Brechen Sie eine begonnene Sanierung nicht von sich aus ab.',
  },
  {
    id: 'mundsoor',
    name: 'Mundsoor',
    zusatz: 'Pilz im Mund, orale Candidose',
    gebiet: 'infekte',
    bilder: {
      ursachen: 'mundsoor-ursachen',
      behandlung: 'mundsoor-behandlung',
      selbst: 'mundsoor-selbst',
    },
    suche:
      'mundsoor soor mundpilz pilz im mund pilzinfektion mundhöhle mundhoehle candida albicans hefepilz candidose kandidose weiße beläge weisser belag zunge wange gaumen abwischbar pelzig brennen geschmack mundwinkel rhagaden zahnprothese prothese gebiss kortisonspray asthmaspray inhalieren antibiotika diabetes mundtrockenheit chemotherapie immunschwäche hiv säugling baby stillen schnuller nystatin miconazol mundgel amphotericin lutschtablette fluconazol speiseröhre',
    was: [
      'Mundsoor ist eine Pilzinfektion der Mundschleimhaut. Der Auslöser ist ein Hefepilz, der bei vielen Menschen ohnehin im Mund lebt und sich nur unter bestimmten Bedingungen stark vermehrt.',
      'Sie sehen weiße, leicht erhabene Beläge an Zunge, Wangen oder Gaumen. Sie lassen sich abwischen; darunter ist die Schleimhaut rot und wund und blutet manchmal leicht.',
      'Der Mund fühlt sich pelzig an, das Essen schmeckt anders, manchmal brennt die Zunge. Auch eingerissene, gerötete Mundwinkel gehören dazu.',
      'Mundsoor ist meist harmlos und gut zu behandeln. Bei Säuglingen kommt er häufig vor.',
    ],
    ursachen: [
      'Der Pilz nutzt es aus, wenn das Gleichgewicht im Mund gestört ist. Häufig liegt es an einem Medikament.',
      'Typische Auslöser sind Kortisonsprays zum Inhalieren, Antibiotika über längere Zeit und eine Chemotherapie oder Bestrahlung.',
      'Auch eine Zahnprothese, ein trockener Mund und ein schlecht eingestellter Diabetes machen es dem Pilz leicht.',
      'Kommt der Soor ohne erkennbaren Grund oder immer wieder, suchen wir nach einer Ursache, zum Beispiel nach Diabetes oder einer Abwehrschwäche.',
    ],
    behandlung: [
      'Meist reicht ein Pilzmittel, das im Mund wirkt: ein Gel, eine Lösung oder Lutschtabletten, etwa mit Nystatin oder Miconazol.',
      'Sie wenden es mehrmals täglich nach dem Essen an und behalten es möglichst lange im Mund, bevor Sie es schlucken.',
      'Die Behandlung dauert meist ein bis zwei Wochen. Nehmen Sie das Mittel so lange wie verordnet, auch wenn die Beläge schon früher verschwinden.',
      'Bei hartnäckigem Befall, oder wenn das Schlucken schmerzt und die Speiseröhre betroffen sein könnte, gibt es Tabletten gegen den Pilz.',
      'Sagen Sie uns, welche Medikamente Sie nehmen, vor allem Blutverdünner. Manche Pilzmittel vertragen sich damit nicht.',
    ],
    selbst: [
      'Spülen Sie nach jedem Kortisonspray den Mund aus oder putzen Sie die Zähne. Eine Inhalierhilfe verringert, was im Mund hängen bleibt.',
      'Nehmen Sie die Zahnprothese nachts heraus, reinigen Sie sie täglich gründlich und behandeln Sie sie mit.',
      'Putzen Sie die Zähne mit einer weichen Bürste und wechseln Sie die Zahnbürste nach der Behandlung. Bei Säuglingen Schnuller und Sauger täglich auskochen.',
      'Solange der Mund wund ist: weiche, milde Kost, nichts Scharfes, Saures oder sehr Heißes.',
    ],
    warnung:
      'Bitte melden, wenn das Schlucken schmerzt oder Essen stecken bleibt, bei Fieber, wenn die Beläge nach einer Woche Behandlung nicht zurückgehen oder der Soor bald wiederkommt. Beläge, die sich nicht abwischen lassen, sollten wir uns immer ansehen.',
  },
];
