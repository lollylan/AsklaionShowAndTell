import type { Krankheit } from './typen';

// Weitere Herzthemen: Herzinfarkt, Herzschrittmacher und Herzmuskelentzündung.
//
// Herzinfarkt: das akute Ereignis – Warnzeichen, Notruf 112, Behandlung im Herzkatheter und die
// Zeit danach mit Medikamenten, Reha und Herzsport. Die Vorgeschichte (verengte Herzkranzgefäße,
// Risiken, Stent im Einzelnen) steht im Eintrag „Koronare Herzkrankheit“ (khk) in ./herz.ts; die
// Seite mit den Warnzeichen nutzt dieselbe Zeichnung wie „Brustschmerz“.
// Grundlage: ESC-Leitlinie Akutes Koronarsyndrom 2023 mit Kommentar der DGK, Nationale
// VersorgungsLeitlinie Chronische KHK, Deutsche Herzstiftung, Deutsche Rentenversicherung
// (Anschlussrehabilitation), Wiederbelebung nach dem Deutschen Rat für Wiederbelebung.
//
// Herzschrittmacher: wann er nötig ist, wie er eingesetzt wird, Alltag mit Geräten, Kontrollen und
// Batterie; der Defibrillator (ICD) wird kurz miterklärt. Röntgenbild und Foto des Geräts stehen in
// ../bildgebung.json (herzschrittmacher, hinter „Was ist das?“).
// Grundlage: ESC-Leitlinie Schrittmacher- und Resynchronisationstherapie 2021, Stellungnahme von
// DGK und DGAUM zu elektromagnetischen Störungen im Alltag (2019), Deutsche Herzstiftung.
//
// Herzmuskelentzündung: meist Folge eines Virusinfekts, Schonung und Sportpause als Kern der
// Behandlung. Grundlage: ESC-Leitlinie Myokarditis und Perikarditis 2025, ESC-Leitlinie
// Sportkardiologie 2020, Deutsche Herzstiftung.

export const HERZ_WEITERE: Krankheit[] = [
  {
    id: 'herzinfarkt',
    name: 'Herzinfarkt',
    zusatz: 'Myokardinfarkt',
    gebiet: 'herz',
    suche:
      'herzinfarkt herzanfall herzattacke myokardinfarkt infarkt akutes koronarsyndrom acs stemi nstemi brustschmerz brustenge angina pectoris vernichtungsschmerz kalter schweiß schweiss übelkeit uebelkeit luftnot notruf 112 rettungsdienst notarzt herzdruckmassage wiederbelebung reanimation defibrillator aed herzkatheter stent ballon bypass lyse troponin ekg ass clopidogrel prasugrel ticagrelor plättchenhemmer plaettchenhemmer blutverdünner blutverduenner statin cholesterinsenker betablocker ace-hemmer reha anschlussheilbehandlung ahb anschlussrehabilitation herzsport herzsportgruppe herzgruppe rauchstopp frauen',
    seiten: [
      {
        id: 'was',
        titel: 'Was passiert beim Herzinfarkt?',
        kurz: 'Herzinfarkt',
        saetze: [
          'Die Herzkranzgefäße versorgen den Herzmuskel mit Blut. Beim Herzinfarkt verschließt sich eines davon plötzlich.',
          'Meist reißt eine Ablagerung in der Gefäßwand ein. An dieser Stelle bildet sich ein Blutgerinnsel und verstopft das Gefäß.',
          'Der Herzmuskel dahinter bekommt keinen Sauerstoff mehr. Nach kurzer Zeit beginnt er abzusterben.',
          'Je schneller das Gefäß wieder offen ist, desto mehr Herzmuskel bleibt erhalten. Deshalb zählt jede Minute.',
        ],
      },
      {
        id: 'zeichen',
        titel: 'Daran erkennen Sie ihn',
        kurz: 'Warnzeichen',
        bild: 'herzinfarkt-zeichen',
        saetze: [
          'Typisch sind starker Druck, Enge oder Brennen hinter dem Brustbein, die länger als fünf Minuten anhalten und in Ruhe nicht nachlassen.',
          'Der Schmerz kann in den linken Arm oder in beide Arme, in Hals, Kiefer, Rücken oder Oberbauch ausstrahlen.',
          'Dazu kommen oft kalter Schweiß, Blässe, Übelkeit, Luftnot und große Angst.',
          'Bei Frauen, älteren Menschen und bei Diabetes fehlt der starke Brustschmerz häufiger. Dann stehen Luftnot, Übelkeit, Schmerzen im Oberbauch oder Rücken und plötzliche Schwäche im Vordergrund.',
        ],
      },
      {
        id: 'notruf',
        titel: 'Sofort 112 rufen',
        kurz: 'Notruf',
        bild: 'herzinfarkt-notruf',
        saetze: [
          'Rufen Sie bei diesen Zeichen sofort die 112 und sagen Sie: Verdacht auf Herzinfarkt. Warten Sie nicht ab, auch nicht nachts oder am Wochenende.',
          'Fahren Sie nicht selbst in die Klinik und lassen Sie sich nicht fahren. Im Rettungswagen beginnt die Behandlung schon unterwegs.',
          'Bis Hilfe kommt: Setzen Sie sich mit erhöhtem Oberkörper hin, öffnen Sie enge Kleidung und bleiben Sie nicht allein. Schließen Sie die Haustür auf.',
          'Wird jemand bewusstlos und atmet nicht normal, beginnen Sie sofort mit der Herzdruckmassage: fest und schnell auf die Mitte der Brust drücken, etwa zweimal pro Sekunde, bis der Rettungsdienst übernimmt.',
        ],
      },
      {
        id: 'klinik',
        titel: 'Behandlung in der Klinik',
        kurz: 'Klinik',
        bild: 'khk-stent',
        saetze: [
          'EKG und Blutwerte zeigen, ob es ein Herzinfarkt ist. Dann geht es meist sofort ins Herzkatheterlabor.',
          'Über eine Schlagader am Handgelenk oder in der Leiste wird ein dünner Schlauch bis zum Herzen geschoben. Sie sind dabei wach, die Einstichstelle wird örtlich betäubt.',
          'Das verschlossene Gefäß wird mit einem Ballon geöffnet und mit einem Stent gestützt, einem feinen Röhrchen aus Metallgitter.',
          'Sind viele Gefäße stark verengt, kann später eine Bypass-Operation nötig sein. Die ersten Tage werden Sie am Monitor überwacht.',
        ],
      },
      {
        id: 'danach',
        titel: 'Die Zeit danach',
        kurz: 'Danach',
        bild: 'herzinfarkt-danach',
        saetze: [
          'Nach dem Infarkt schützen Medikamente vor einem zweiten: ASS auf Dauer und ein zweiter Plättchenhemmer, meist für zwölf Monate. Beide halten den Stent offen.',
          'Dazu kommt ein Cholesterinsenker, der das LDL-Cholesterin deutlich senkt, und je nach Befund Mittel für Blutdruck und Herzkraft.',
          'An die Klinik schließt sich meist eine Reha an, in der Regel etwa drei Wochen. Dort bauen Sie unter Aufsicht Ihre Belastbarkeit wieder auf.',
          'Danach geht es in einer Herzsportgruppe weiter. Regelmäßige Kontrollen übernehmen wir gemeinsam mit Ihrer Kardiologie, auf Wunsch im Behandlungsprogramm DMP.',
        ],
      },
      {
        id: 'selbst',
        titel: 'Das können Sie selbst tun',
        kurz: 'Selbst tun',
        bild: 'herzinfarkt-danach',
        saetze: [
          'Setzen Sie Ihre Herzmedikamente nie eigenmächtig ab, auch nicht vor einer Operation oder beim Zahnarzt. Fragen Sie vorher immer nach.',
          'Hören Sie mit dem Rauchen auf. Bewegen Sie sich regelmäßig und essen Sie mediterran.',
          'Niedergeschlagenheit und Angst sind nach einem Infarkt häufig. Sprechen Sie uns darauf an.',
        ],
      },
    ],
    warnung:
      'Brustschmerz, Enge oder Luftnot länger als fünf Minuten: sofort 112 – auch wenn Sie schon einen Stent haben.',
  },

  {
    id: 'herzschrittmacher',
    name: 'Herzschrittmacher',
    zusatz: 'Schrittmacher und Defibrillator',
    gebiet: 'herz',
    suche:
      'herzschrittmacher schrittmacher pacemaker pm sm aggregat sonde elektrode zu langsamer puls bradykardie av-block sinusknoten sick sinus pausen schwindel ohnmacht synkope defibrillator defi icd schock crt resynchronisation kabelloser schrittmacher schrittmacherausweis ausweis kontrolle abfrage nachsorge telemedizin batterie aggregatwechsel handy smartphone induktionsherd magnet mrt kernspin flughafen sicherheitskontrolle diebstahlsicherung autofahren sport',
    seiten: [
      {
        id: 'was',
        titel: 'Was macht ein Herzschrittmacher?',
        kurz: 'Schrittmacher',
        saetze: [
          'Ein Herzschrittmacher ist ein kleines Gerät mit Batterie, etwa so groß wie eine Streichholzschachtel. Er sitzt unter der Haut unterhalb des Schlüsselbeins.',
          'Über ein oder zwei dünne Kabel, die Sonden, ist er mit dem Herzen verbunden. Darüber beobachtet er jeden Herzschlag.',
          'Schlägt das Herz zu langsam oder setzt es aus, gibt er einen schwachen Stromimpuls ab. Den spüren Sie nicht, aber das Herz schlägt weiter.',
          'Schlägt das Herz von selbst schnell genug, bleibt der Schrittmacher still.',
        ],
      },
      {
        id: 'wann',
        titel: 'Wann braucht man einen?',
        kurz: 'Wann?',
        bild: 'herzschrittmacher-puls',
        saetze: [
          'Das Herz hat einen eigenen Taktgeber und Leitungsbahnen, die den Takt weitergeben. Im Alter können beide nachlassen.',
          'Dann wird der Puls zu langsam oder es entstehen Pausen. Die Folgen sind Schwindel, Ohnmacht, Luftnot oder Leistungsschwäche.',
          'Häufige Gründe sind ein kranker Taktgeber, der Sinusknoten, oder eine blockierte Überleitung, der AV-Block. Nachgewiesen wird das im EKG oder Langzeit-EKG.',
          'Vorher prüfen wir, ob etwas anderes den Puls bremst, zum Beispiel ein Medikament oder die Schilddrüse.',
        ],
      },
      {
        id: 'einsetzen',
        titel: 'So wird er eingesetzt',
        kurz: 'Einsetzen',
        saetze: [
          'Der Eingriff findet meist in örtlicher Betäubung statt und dauert oft etwa eine Stunde. Viele bleiben nur ein bis zwei Tage in der Klinik.',
          'Über einen kleinen Schnitt unter dem Schlüsselbein werden die Sonden durch eine Vene bis ins Herz geschoben und dort befestigt.',
          'Das Gerät kommt in eine kleine Tasche unter der Haut. Dann wird es eingestellt und die Wunde vernäht.',
          'In den ersten Wochen wachsen die Sonden ein. Heben Sie den Arm auf dieser Seite so lange nicht über Schulterhöhe und tragen Sie nichts Schweres. Die Klinik sagt Ihnen, wie lange.',
        ],
      },
      {
        id: 'alltag',
        titel: 'Leben mit Schrittmacher',
        kurz: 'Alltag',
        bild: 'herzschrittmacher-alltag',
        saetze: [
          'Die meisten merken im Alltag nichts von ihrem Schrittmacher. Haushaltsgeräte, Mikrowelle, Fernseher und Computer sind unbedenklich.',
          'Auch das Handy stört moderne Geräte kaum; tragen Sie es nur nicht in der Brusttasche über dem Gerät. Halten Sie am Induktionsherd und an induktiven Ladestationen etwas Abstand und gehen Sie zügig durch Diebstahlsicherungen im Kaufhaus.',
          'Tragen Sie Ihren Schrittmacherausweis immer bei sich. Zeigen Sie ihn am Flughafen und vor jeder Untersuchung oder Operation, vor allem vor einem MRT.',
          'Sport, Reisen und Sexualität sind möglich. Wann Sie wieder Auto fahren dürfen, sagt Ihnen die Klinik.',
        ],
      },
      {
        id: 'kontrollen',
        titel: 'Kontrollen und Defibrillator',
        kurz: 'Kontrollen',
        bild: 'herzschrittmacher-kontrollen',
        saetze: [
          'Der Schrittmacher wird regelmäßig von außen abgefragt, meist alle sechs bis zwölf Monate. Das tut nicht weh und dauert wenige Minuten.',
          'Dabei sieht man auch, wie voll die Batterie ist. Sie hält viele Jahre, oft um die zehn. Dann wird das Gerät in einem kleinen Eingriff getauscht, die Sonden bleiben meist.',
          'Ein Defibrillator, kurz ICD, sieht ähnlich aus und kann zusätzlich mehr: Bei lebensgefährlichem Herzrasen gibt er einen Stromstoß ab und rettet so das Leben.',
          'Nach einem einzelnen Schock, wenn es Ihnen danach gut geht, melden Sie sich zeitnah zur Kontrolle. Bei mehreren Schocks oder Beschwerden rufen Sie die 112.',
        ],
      },
    ],
    warnung:
      'Schwindel, Ohnmacht oder sehr langsamer Puls trotz Schrittmacher, Rötung, Schwellung oder Nässen an der Narbe, Fieber: bitte gleich melden. Mehrere Schocks vom Defibrillator: 112.',
  },

  {
    id: 'herzmuskelentzuendung',
    bilder: { ursachen: 'herzmuskelentzuendung-ursachen', behandlung: 'herzmuskelentzuendung-sportpause', selbst: 'herzmuskelentzuendung-sportpause' },
    name: 'Herzmuskelentzündung',
    zusatz: 'Myokarditis',
    gebiet: 'herz',
    suche:
      'herzmuskelentzündung herzmuskelentzuendung myokarditis myocarditis perimyokarditis herzbeutelentzündung perikarditis verschleppte grippe verschleppter infekt erkältung erkaeltung virus viren corona covid impfung mrna sport nach infekt sportpause sportverbot schonung herzstolpern herzrasen rhythmusstörungen luftnot müdigkeit muedigkeit brustschmerz troponin herzultraschall echo herz-mrt kardio-mrt herzschwäche dilatative kardiomyopathie plötzlicher herztod',
    was: [
      'Bei einer Herzmuskelentzündung ist der Herzmuskel entzündet, meist als Folge eines Virusinfekts wie Erkältung, Grippe oder Magen-Darm-Infekt.',
      'Die Beschwerden sind oft unauffällig: Sie werden nach einem Infekt nicht richtig fit, sind schnell erschöpft und bekommen bei Belastung schlecht Luft.',
      'Dazu können Herzstolpern, Herzrasen, Brustschmerzen oder geschwollene Beine kommen.',
      'Meist heilt die Entzündung folgenlos aus. Selten schwächt sie das Herz dauerhaft oder löst gefährliche Rhythmusstörungen aus.',
    ],
    ursachen: [
      'Am häufigsten sind Viren der Auslöser. Seltener sind es Bakterien, eine fehlgeleitete Abwehr, Medikamente oder Drogen.',
      'Sehr selten tritt sie nach einer mRNA-Impfung gegen Corona auf, vor allem bei jungen Männern, und verläuft dann meist mild.',
      'Wer sich trotz Infekt körperlich stark belastet, erhöht das Risiko, dass das Herz mitbetroffen wird.',
      'Gefährlich ist Sport mit entzündetem Herzmuskel: Er kann schwere Rhythmusstörungen auslösen.',
    ],
    behandlung: [
      'Bei Verdacht machen wir ein EKG und nehmen Blut ab. Die Kardiologie untersucht das Herz mit Ultraschall und oft im MRT. Zu Beginn werden Sie meist in der Klinik überwacht.',
      'Das Wichtigste ist körperliche Schonung, bis die Entzündung abgeklungen ist. Ein Medikament gegen die Viren gibt es meist nicht.',
      'Ist das Herz geschwächt oder schlägt es unregelmäßig, bekommen Sie Medikamente, die es entlasten und den Rhythmus stabilisieren.',
      'Sport und schwere körperliche Arbeit sind tabu, oft für drei bis sechs Monate, bei mildem Verlauf manchmal kürzer. Wann Sie wieder anfangen dürfen, entscheidet die Kardiologie nach einer Kontrolle.',
    ],
    selbst: [
      'Halten Sie die Sportpause ein, auch wenn Sie sich schon besser fühlen. Alltag und ruhige Spaziergänge sind in Absprache erlaubt.',
      'Verzichten Sie auf Alkohol und nehmen Sie Schmerzmittel wie Ibuprofen nur nach Rücksprache.',
      'Beginnen Sie nach der Freigabe langsam und steigern Sie sich über Wochen.',
      'Für später gilt: bei Fieber und Infekt kein Sport. Kurieren Sie Infekte aus, bevor Sie wieder trainieren.',
    ],
    warnung:
      'Brustschmerz, Luftnot in Ruhe, Ohnmacht oder anhaltendes Herzrasen: sofort 112.',
  },
];
