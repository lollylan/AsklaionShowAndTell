import type { Krankheit } from './typen';

// Weitere Untersuchungen, die Patientinnen und Patienten selbst mit vorbereiten:
//   - Urintest: Mittelstrahlurin richtig gewinnen, was die Felder des Teststreifens bedeuten,
//     wann eine Urinkultur dazukommt und was das Ergebnis verfälscht. Grundlage: S3-Leitlinie
//     „Unkomplizierte, bakterielle, ambulant erworbene Harnwegsinfektionen bei Erwachsenen“
//     (AWMF 043-044, Fassung 2024), Kapitel Uringewinnung und Urindiagnostik.
//   - Allergietest: Pricktest, Bluttest auf IgE, Pflastertest (Epikutantest), Provokation und
//     welche Medikamente vorher pausieren. Grundlage: Leitlinie „Hauttests zur Diagnostik von
//     allergischen Soforttyp-Reaktionen“ (DGAKI) und S3-Leitlinie „Durchführung des
//     Epikutantests mit Kontaktallergenen und Arzneimitteln“ (AWMF 013-018).
// Fotos zum Allergietest stehen in ../bildgebung.json (allergietest hinter „Pricktest“,
// allergietest--pflaster hinter „Pflastertest“).

export const UNTERSUCHUNGEN_WEITERE: Krankheit[] = [
  {
    id: 'urintest',
    name: 'Urintest',
    zusatz: 'Teststreifen und Urinkultur',
    gebiet: 'untersuchungen',
    suche:
      'urintest urinprobe urinuntersuchung urin abgeben urinbecher mittelstrahlurin mittelstrahl morgenurin spontanurin urinstreifen urinstix stix teststreifen streifentest urinstatus u-status leukozyten nitrit eiweiß eiweiss protein albumin blut im urin erythrozyten hämaturie haematurie zucker glukose glucose ketone keton ph-wert bilirubin urobilinogen dichte urinkultur uricult keimzahl antibiogramm resistenz bakterien im urin bakteriurie harnwegsinfekt blasenentzündung blasenentzuendung sediment sammelurin periode vitamin c katheterurin',
    seiten: [
      {
        id: 'wozu',
        titel: 'Wozu ein Urintest?',
        kurz: 'Wozu',
        saetze: [
          'Im Urin lassen sich viele Dinge schnell und ohne Nadel erkennen: Hinweise auf eine Blasenentzündung, auf Blut, Eiweiß oder Zucker.',
          'Wir machen den Test bei Brennen beim Wasserlassen, bei Schmerzen in der Flanke, bei Blut im Urin, bei Diabetes, Bluthochdruck oder zur Kontrolle der Nieren.',
          'Der erste Schritt ist ein Teststreifen, das Ergebnis haben Sie nach wenigen Minuten. Manchmal schicken wir den Urin zusätzlich ins Labor, etwa für eine Urinkultur.',
          'Wie gut das Ergebnis ist, hängt stark davon ab, wie die Probe gewonnen wird. Dabei können Sie viel richtig machen.',
        ],
      },
      {
        id: 'gewinnen',
        titel: 'Mittelstrahlurin: so geht es',
        kurz: 'Probe gewinnen',
        bild: 'urintest-mittelstrahl',
        saetze: [
          'Waschen Sie sich die Hände. Fassen Sie den Becher nur außen an, nicht am Rand und nicht innen.',
          'Frauen spreizen mit einer Hand die Schamlippen, Männer ziehen die Vorhaut zurück. Wenn wir eine Kultur planen, reinigen Sie die Harnröhrenöffnung vorher nur mit Wasser, ohne Seife und ohne Desinfektionsmittel.',
          'Lassen Sie die erste Portion in die Toilette laufen. Sie spült Keime aus der Harnröhre weg.',
          'Dann fangen Sie den mittleren Teil im Becher auf, ohne den Strahl zu unterbrechen. Der Becher muss nur etwa halb voll werden, der Rest geht wieder in die Toilette.',
          'Am besten ist Urin, der einige Stunden in der Blase war, zum Beispiel der Morgenurin. Bei Beschwerden nehmen wir aber auch jede andere Probe.',
        ],
      },
      {
        id: 'felder',
        titel: 'Was die Felder bedeuten',
        kurz: 'Die Felder',
        bild: 'urintest-felder',
        saetze: [
          'Der Streifen wird kurz in den Urin getaucht. Jedes Feld färbt sich, wenn ein bestimmter Stoff im Urin ist.',
          'Leukozyten sind weiße Blutkörperchen und zeigen eine Entzündung an. Nitrit entsteht durch bestimmte Bakterien. Beides zusammen spricht stark für eine Blasenentzündung.',
          'Blut kann von einer Entzündung, einem Stein oder der Periode kommen. Bleibt es bei einer Kontrolle nachweisbar, suchen wir nach der Ursache.',
          'Eiweiß kann auf eine Belastung der Nieren hinweisen. Kleine Mengen erkennt der Streifen nicht, dafür gibt es eine genauere Messung im Labor.',
          'Zucker findet sich bei hohem Blutzucker und bei manchen Diabetes-Tabletten, die Zucker über die Niere ausschwemmen. Ketone entstehen, wenn der Körper Fett statt Zucker verbrennt, etwa beim Fasten, bei Erbrechen oder bei entgleistem Diabetes.',
        ],
      },
      {
        id: 'kultur',
        titel: 'Die Urinkultur',
        kurz: 'Urinkultur',
        bild: 'urintest-kultur',
        saetze: [
          'Bei der Urinkultur wird der Urin im Labor auf einen Nährboden gegeben und warm gestellt. Sind Bakterien darin, wachsen sie zu sichtbaren Häufchen heran.',
          'So sehen wir, welcher Keim es ist, wie viele es sind und welches Antibiotikum gegen ihn wirkt. Das Ergebnis dauert meist ein bis zwei Tage, manchmal etwas länger.',
          'Bei einer einfachen Blasenentzündung einer sonst gesunden Frau ist das meist nicht nötig. Wir veranlassen die Kultur etwa bei Fieber, in der Schwangerschaft, bei Männern, bei häufigen Infekten oder wenn die Behandlung nicht anschlägt.',
          'Die Probe sollte möglichst vor der ersten Antibiotika-Tablette gewonnen werden.',
          'Wachsen mehrere verschiedene Keime, ist die Probe meist verunreinigt. Dann bitten wir Sie um eine neue.',
        ],
      },
      {
        id: 'grenzen',
        titel: 'Was das Ergebnis verfälscht',
        kurz: 'Verfälscht',
        bild: 'urintest-stoerer',
        saetze: [
          'Sagen Sie uns, wenn Sie Ihre Periode haben, Ausfluss bemerken oder hoch dosiertes Vitamin C einnehmen. Das alles kann den Streifen verfälschen.',
          'Bringen Sie eine Probe von zu Hause möglichst frisch. Geht das nicht gleich, stellen Sie sie verschlossen in den Kühlschrank und bringen Sie sie spätestens am nächsten Tag.',
          'Ein unauffälliger Streifen schließt eine Blasenentzündung nicht sicher aus. Umgekehrt brauchen Bakterien im Urin ohne Beschwerden meist keine Behandlung.',
          'Entscheidend ist deshalb immer das Ergebnis zusammen mit Ihren Beschwerden.',
        ],
      },
    ],
    warnung:
      'Melden Sie sich noch am selben Tag bei Fieber, Schüttelfrost, Schmerzen in der Flanke, sichtbarem Blut im Urin oder wenn Sie kaum noch Wasser lassen können. In der Schwangerschaft bitte schon bei leichten Beschwerden.',
  },
  {
    id: 'allergietest',
    name: 'Allergietest',
    zusatz: 'Pricktest, Bluttest, Pflastertest',
    gebiet: 'untersuchungen',
    suche:
      'allergietest allergie test allergietestung allergologie pricktest prick-test prick hauttest intrakutantest reibetest scratchtest quaddel histamin bluttest ige immunglobulin e spezifisches ige gesamt-ige rast sensibilisierung epikutantest pflastertest läppchentest laeppchentest patchtest kontaktallergie nickel duftstoffe provokation provokationstest nasal oral nahrungsmittel medikamentenallergie penicillin heuschnupfen pollen hausstaubmilben tierhaare katze insektengift wespe antihistaminika antihistaminikum cetirizin loratadin kortison cortison pausieren absetzen karenz igg-test',
    seiten: [
      {
        id: 'welcher',
        titel: 'Welcher Test wofür?',
        kurz: 'Überblick',
        saetze: [
          'Am Anfang steht immer das Gespräch: Wann treten die Beschwerden auf, wo, und wie schnell nach dem Kontakt? Daraus ergibt sich, was getestet wird.',
          'Kommen die Beschwerden innerhalb von Minuten, wie bei Heuschnupfen, Tierhaaren, Nahrungsmitteln oder Insektenstichen, helfen der Pricktest und der Bluttest.',
          'Kommt ein Ausschlag erst nach ein bis drei Tagen, wie bei Nickel, Duftstoffen oder Salben, hilft der Pflastertest.',
          'Bleibt die Frage offen, kann ein Provokationstest klären, ob Sie auf den Stoff wirklich reagieren.',
        ],
      },
      {
        id: 'prick',
        titel: 'Der Pricktest',
        kurz: 'Pricktest',
        bild: 'allergietest-prick',
        saetze: [
          'Auf die Innenseite des Unterarms kommen Tropfen mit verschiedenen Allergenen, zum Beispiel Pollen, Hausstaubmilben oder Tierhaaren.',
          'Durch jeden Tropfen wird die Haut mit einer feinen Lanzette ganz oberflächlich angestochen. Das piekst kurz, blutet aber nicht.',
          'Nach 15 bis 20 Minuten wird abgelesen. Wo Sie reagieren, entsteht eine juckende Quaddel wie nach einem Mückenstich, mit einem roten Hof.',
          'Zwei Tropfen dienen als Kontrolle: Histamin muss eine Quaddel machen, Kochsalzlösung darf es nicht. Nur dann ist der Test verwertbar.',
          'Der Juckreiz vergeht meist innerhalb einer Stunde. Bitte nicht kratzen.',
        ],
      },
      {
        id: 'blut',
        titel: 'Der Bluttest auf IgE',
        kurz: 'Bluttest',
        bild: 'allergietest-blut',
        saetze: [
          'Im Blut lassen sich Antikörper vom Typ IgE messen, die gegen ein bestimmtes Allergen gerichtet sind.',
          'Der Bluttest eignet sich, wenn ein Hauttest nicht geht: bei kranker Haut am Arm, bei kleinen Kindern oder wenn Sie Ihre Allergietabletten nicht pausieren können. Allergietabletten stören ihn nicht.',
          'Ein erhöhter Wert heißt zunächst nur, dass Ihr Körper den Stoff kennt. Fachleute nennen das Sensibilisierung. Eine Allergie ist es erst, wenn Sie bei Kontakt auch Beschwerden haben.',
          'Dasselbe gilt für den Pricktest. Deshalb testen wir gezielt nach Ihren Beschwerden und nicht auf Verdacht alles.',
          'Tests auf IgG gegen Nahrungsmittel zeigen keine Allergie und keine Unverträglichkeit. Fachgesellschaften raten davon ab.',
        ],
      },
      {
        id: 'pflaster',
        titel: 'Der Pflastertest',
        kurz: 'Pflastertest',
        bild: 'allergietest-pflaster',
        saetze: [
          'Beim Pflastertest, Fachwort Epikutantest, kommen Pflaster mit kleinen Kammern auf den oberen Rücken. In jeder Kammer ist ein möglicher Auslöser.',
          'Die Pflaster bleiben in der Regel zwei Tage auf der Haut. Nach dem Abnehmen wird das erste Mal abgelesen, am dritten oder vierten Tag noch einmal, manchmal zusätzlich nach einer Woche.',
          'Wo Sie reagieren, ist die Haut gerötet, verdickt und juckt, manchmal mit kleinen Bläschen.',
          'In dieser Zeit soll der Rücken trocken bleiben: nicht duschen, nicht baden, kein Sport und kein starkes Schwitzen. Auch nicht eincremen und nicht kratzen.',
          'In den Wochen davor bitte keine Sonnenbäder und kein Solarium am Rücken. Den Pflastertest macht meist die Hautarztpraxis.',
        ],
      },
      {
        id: 'provokation',
        titel: 'Der Provokationstest',
        kurz: 'Provokation',
        bild: 'allergietest-provokation',
        saetze: [
          'Beim Provokationstest bekommen Sie den verdächtigen Stoff unter Aufsicht: als Spray in die Nase, als Nahrungsmittel oder als Medikament in kleinen, steigenden Mengen.',
          'Nach jeder Stufe wird abgewartet und beobachtet. So zeigt sich, ob Sie wirklich reagieren und ab welcher Menge.',
          'Weil dabei auch eine stärkere Reaktion auftreten kann, findet der Test nur dort statt, wo sofort behandelt werden kann: in der Facharztpraxis oder in der Klinik.',
          'Danach bleiben Sie noch zur Beobachtung. Machen Sie solche Versuche nie allein zu Hause.',
        ],
      },
      {
        id: 'vorbereitung',
        titel: 'Vorher pausieren',
        kurz: 'Vorbereitung',
        bild: 'allergietest-pause',
        saetze: [
          'Allergietabletten, also Antihistaminika, unterdrücken die Reaktion der Haut. Vor einem Pricktest müssen sie pausieren, je nach Mittel meist drei bis sieben Tage. Wir sagen Ihnen, wie lange.',
          'Das gilt auch für manche Mittel gegen Reiseübelkeit, Schlafmittel, Hustensäfte und einige Mittel für die Seele. Bringen Sie deshalb Ihre Medikamentenliste mit.',
          'Kortisoncreme auf der Teststelle soll etwa eine Woche vorher weggelassen werden. Bei Kortisontabletten besprechen wir das im Einzelfall.',
          'Asthmasprays und Nasensprays mit Kortison nehmen Sie weiter. Setzen Sie nichts ab, ohne es mit uns zu besprechen.',
        ],
      },
    ],
    warnung:
      'Bekommen Sie nach einem Test Luftnot, Schwellungen im Gesicht oder am Hals, Schwindel, Herzrasen oder Ausschlag am ganzen Körper: sofort Bescheid sagen, zu Hause 112 rufen. Setzen Sie Asthma- und Kortisonmedikamente nie auf eigene Faust ab.',
  },
];
