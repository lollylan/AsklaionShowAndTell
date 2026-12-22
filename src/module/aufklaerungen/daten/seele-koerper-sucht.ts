import type { Krankheit } from './typen';

// Seele, Körper und Sucht: drei Themen, bei denen das Gespräch die wichtigste Behandlung ist.
//
// - Körperbeschwerden ohne klaren Befund (funktionelle Körperbeschwerden): nach der S3-Leitlinie
//   „Funktionelle Körperbeschwerden“ (AWMF 051-001) und der zugehörigen Patientenleitlinie.
//   Schwerpunkt: Die Beschwerden sind echt, gezielt statt immer weiter untersuchen, feste Termine,
//   Aktivität in kleinen Schritten.
// - Alkoholabhängigkeit: nach der S3-Leitlinie „Screening, Diagnose und Behandlung
//   alkoholbezogener Störungen“ (AWMF 076-001). Ergänzt den Eintrag „Alkohol: Wie viel ist zu
//   viel?“ (alkohol) um Erkennen der Abhängigkeit, Entzug, Entwöhnung, Rückfall und Hilfen.
// - Suizidgedanken und seelische Krise: entlastend und ohne Einzelheiten zu Methoden geschrieben,
//   mit klaren Hilfewegen (Notruf 112, Telefonseelsorge 0800 111 0 111, 0800 111 0 222, 116 123).
//
// Bewusst ohne Fotos.

export const SEELE_KOERPER_SUCHT: Krankheit[] = [
  {
    id: 'koerperbeschwerden-ohne-befund',
    name: 'Körperbeschwerden ohne klaren Befund',
    zusatz: 'Funktionelle Körperbeschwerden',
    gebiet: 'beschwerden',
    suche:
      'körperbeschwerden koerperbeschwerden ohne befund funktionelle beschwerden funktionell somatoform somatoforme störung stoerung somatisierung psychosomatisch psychosomatik körperliche belastungsstörung nichts gefunden alles in ordnung unklare beschwerden ohne ursache schmerzen überall herzstolpern herzrasen schwindel erschöpfung erschoepfung bauchschmerzen reizdarm kloßgefühl klossgefuehl kribbeln stress körper seele einbildung teufelskreis schonung aktivierung psychotherapie',
    seiten: [
      {
        id: 'was',
        titel: 'Was ist das?',
        kurz: 'Die Beschwerden',
        saetze: [
          'Manchmal macht der Körper deutliche Beschwerden, und trotzdem findet sich bei den Untersuchungen keine Krankheit, die sie ausreichend erklärt. Das nennt man funktionelle Körperbeschwerden.',
          'Häufig sind Schmerzen an wechselnden Stellen, Herzklopfen, Schwindel, Erschöpfung oder Beschwerden an Magen und Darm.',
          'Die Beschwerden sind echt und nicht eingebildet. Die Organe sind gesund gebaut, aber ihr Zusammenspiel ist aus dem Takt geraten.',
          'Das ist sehr häufig. Oft bessern sich die Beschwerden nach einiger Zeit wieder von selbst.',
        ],
      },
      {
        id: 'entstehung',
        titel: 'Wie entsteht das?',
        kurz: 'Entstehung',
        bild: 'koerperbeschwerden-ohne-befund-kreislauf',
        saetze: [
          'Körper und Seele hängen eng zusammen. Anspannung, Sorgen, wenig Schlaf oder eine überstandene Krankheit können den Körper empfindlicher machen.',
          'Wer eine Beschwerde spürt, achtet mehr darauf und macht sich Sorgen. Das erhöht die Anspannung, und die Beschwerde wird stärker.',
          'Viele schonen sich dann. Der Körper verliert dadurch Kraft und Übung, und alles strengt noch mehr an.',
          'So entsteht ein Kreislauf, der sich selbst antreibt. Niemand ist daran schuld, und man kann ihn an mehreren Stellen unterbrechen.',
        ],
      },
      {
        id: 'abklaerung',
        titel: 'Was wir untersuchen',
        kurz: 'Abklärung',
        saetze: [
          'Wir hören genau zu, untersuchen Sie und machen gezielt die Tests, die zu Ihren Beschwerden passen.',
          'Sind diese Befunde unauffällig, ist eine gefährliche Krankheit sehr unwahrscheinlich. Das ist eine gute Nachricht, auch wenn die Beschwerden noch da sind.',
          'Immer neue Untersuchungen helfen dann meist nicht weiter. Sie bringen oft Zufallsbefunde, die verunsichern, aber nichts erklären.',
          'Stattdessen sehen wir uns regelmäßig wieder und beobachten gemeinsam den Verlauf. Ändert sich etwas, untersuchen wir neu.',
        ],
      },
      {
        id: 'behandlung',
        titel: 'Was hilft?',
        kurz: 'Behandlung',
        bild: 'koerperbeschwerden-ohne-befund-schritte',
        saetze: [
          'Feste Termine bei uns geben Sicherheit, auch wenn es Ihnen gerade besser geht. Sie müssen nicht erst warten, bis es schlimm ist.',
          'Bewegung ist die wichtigste Behandlung. Beginnen Sie mit wenig und steigern Sie in kleinen Schritten, auch wenn die Beschwerden noch da sind.',
          'Entspannungsverfahren und ein geregelter Tag mit genug Schlaf beruhigen den Körper.',
          'Halten die Beschwerden an oder belasten sie stark, hilft eine Psychotherapie. Medikamente spielen nur eine Nebenrolle und werden, wenn überhaupt, zeitlich begrenzt eingesetzt.',
        ],
      },
      {
        id: 'selbst',
        titel: 'Das können Sie selbst tun',
        kurz: 'Selbst tun',
        bild: 'koerperbeschwerden-ohne-befund-schritte',
        saetze: [
          'Bleiben Sie aktiv und bei dem, was Ihnen wichtig ist: Arbeit, Familie, Freunde, Hobbys. Schonung und Rückzug machen die Beschwerden auf Dauer stärker.',
          'Planen Sie jeden Tag etwas Bewegung und etwas Angenehmes ein, und gönnen Sie sich Pausen.',
          'Suchen Sie nicht ständig im Internet nach Krankheiten, und prüfen Sie Ihren Körper nicht immer wieder. Das hält die Sorge wach.',
          'Bleiben Sie bei einer Praxis, die Sie gut kennt, statt viele Ärztinnen und Ärzte nacheinander aufzusuchen.',
        ],
      },
    ],
    warnung:
      'Kommen Sie bald, wenn sich die Beschwerden deutlich verändern oder etwas Neues dazukommt, etwa Fieber, ungewollter Gewichtsverlust, Blut im Stuhl oder Urin, Lähmungen oder Schmerzen, die Sie nachts wecken. Bei starken Brustschmerzen, Luftnot oder plötzlichen Lähmungen: 112. Sprechen Sie uns auch an, wenn die Beschwerden Sie verzweifeln lassen.',
  },
  {
    id: 'alkoholabhaengigkeit',
    name: 'Alkoholabhängigkeit',
    zusatz: 'Entzug, Entwöhnung und Hilfen',
    gebiet: 'kopf',
    suche:
      'alkoholabhängigkeit alkoholabhaengigkeit alkoholsucht alkoholkrank alkoholkrankheit alkoholismus alkoholiker sucht suchtkrank trinker abhängig abhaengig entzug entgiftung qualifizierter entzug entzugsklinik kalter entzug delir delirium tremens krampfanfall zittern schwitzen entwöhnung entwoehnung langzeittherapie reha suchtreha suchtberatung suchtberatungsstelle selbsthilfegruppe anonyme alkoholiker blaues kreuz kreuzbund guttempler rückfall rueckfall trocken abstinenz craving suchtdruck acamprosat naltrexon nalmefen angehörige angehoerige co-abhängigkeit',
    seiten: [
      {
        id: 'was',
        titel: 'Woran erkennt man eine Abhängigkeit?',
        kurz: 'Erkennen',
        saetze: [
          'Eine Alkoholabhängigkeit ist eine Krankheit, keine Willensschwäche. Sie entwickelt sich meist langsam über Jahre und kann jeden treffen.',
          'Typische Zeichen sind ein starkes Verlangen nach Alkohol und dass es schwerfällt, Beginn, Menge und Ende des Trinkens zu steuern.',
          'Der Körper gewöhnt sich: Sie vertragen mehr als früher, und ohne Alkohol kommen Zittern, Schwitzen, Unruhe oder schlechter Schlaf.',
          'Anderes wird vernachlässigt, und Sie trinken weiter, obwohl Gesundheit, Familie oder Arbeit schon leiden. Treffen mehrere dieser Zeichen zu, sprechen Sie mit uns.',
        ],
      },
      {
        id: 'entzug',
        titel: 'Der Entzug',
        kurz: 'Entzug',
        bild: 'alkoholabhaengigkeit-entzug',
        saetze: [
          'Hören Sie nicht plötzlich allein auf, wenn Sie täglich trinken. Der Körper kann mit Krampfanfällen oder einem Delir reagieren, das ist lebensgefährlich.',
          'Unter ärztlicher Begleitung ist der Entzug sicher. Medikamente lindern die Entzugszeichen und schützen vor Krampfanfällen.',
          'Bei starker Abhängigkeit, früheren Krampfanfällen, weiteren Krankheiten oder wenig Unterstützung zu Hause findet der Entzug im Krankenhaus statt.',
          'Am besten ist ein qualifizierter Entzug. Er dauert in der Regel drei Wochen und bereitet zugleich die weitere Behandlung vor.',
        ],
      },
      {
        id: 'weg',
        titel: 'Der Weg aus der Sucht',
        kurz: 'Der Weg',
        bild: 'alkoholabhaengigkeit-weg',
        saetze: [
          'Der erste Schritt ist das offene Gespräch, bei uns oder in einer Suchtberatungsstelle. Die Beratung dort ist kostenlos und vertraulich.',
          'Nach dem Entzug folgt möglichst ohne Pause die Entwöhnung. In dieser Behandlung lernen Sie über mehrere Wochen, ohne Alkohol zu leben, in einer Klinik oder ambulant.',
          'Den Entzug bezahlt die Krankenkasse, die Entwöhnung meist die Rentenversicherung. Die Suchtberatungsstelle hilft beim Antrag.',
          'Danach geben Nachsorge und eine Selbsthilfegruppe Halt. Rechnen Sie mit mindestens einem Jahr Begleitung.',
        ],
      },
      {
        id: 'rueckfall',
        titel: 'Rückfällen vorbeugen',
        kurz: 'Rückfall',
        bild: 'alkoholabhaengigkeit-rueckfall',
        saetze: [
          'Das Ziel bei einer Abhängigkeit ist, ganz ohne Alkohol zu leben. Ist das im Moment nicht möglich, ist auch weniger trinken ein Gewinn.',
          'Tabletten mit Acamprosat oder Naltrexon können das Verlangen dämpfen. Sie ergänzen die Behandlung, ersetzen sie aber nicht.',
          'Rückfälle kommen häufig vor. Ein Rückfall ist kein Scheitern, sondern ein Zeichen, dass Sie mehr Unterstützung brauchen.',
          'Melden Sie sich dann schnell bei uns oder Ihrer Beratungsstelle, ohne Scham. Je früher, desto leichter finden Sie zurück.',
        ],
      },
      {
        id: 'selbst',
        titel: 'Das können Sie und Ihre Familie tun',
        kurz: 'Selbst tun',
        bild: 'alkoholabhaengigkeit-rueckfall',
        saetze: [
          'Räumen Sie den Alkohol aus der Wohnung, und meiden Sie am Anfang Orte und Anlässe, an denen viel getrunken wird.',
          'Überlegen Sie vorher, was Sie tun, wenn das Verlangen kommt: jemanden anrufen, hinausgehen, etwas essen. Das Verlangen lässt nach einiger Zeit von selbst nach.',
          'Gehen Sie regelmäßig in eine Selbsthilfegruppe. Dort treffen Sie Menschen, die dasselbe erlebt haben.',
          'Angehörige dürfen sich selbst Hilfe holen. Suchtberatungsstellen und Selbsthilfegruppen sind auch für sie da.',
        ],
      },
    ],
    warnung:
      'Bei Krampfanfall, Verwirrtheit, starkem Zittern mit Fieber oder wenn Sie Dinge sehen oder hören, die nicht da sind: sofort 112. Das können Zeichen eines gefährlichen Entzugs sein. Wenn Sie nicht mehr weiterwissen: Die Telefonseelsorge hilft rund um die Uhr unter 0800 111 0 111.',
  },
  {
    id: 'suizidgedanken',
    name: 'Suizidgedanken und seelische Krise',
    zusatz: 'Wenn alles zu viel wird',
    gebiet: 'kopf',
    suche:
      'suizidgedanken suizid suizidalität suizidalitaet suizidal lebensmüde lebensmuede lebensüberdruss nicht mehr leben wollen sich etwas antun selbsttötung selbsttoetung selbstmord selbstmordgedanken freitod krise seelische krise lebenskrise psychische krise notfall verzweiflung hoffnungslos hoffnungslosigkeit ausweglos telefonseelsorge 0800 1110111 0800 1110222 116123 krisendienst krisentelefon notfallplan krisenplan sicherheitsplan psychiatrie klinik angehörige angehoerige',
    seiten: [
      {
        id: 'was',
        titel: 'Wenn alles zu viel wird',
        kurz: 'Die Krise',
        saetze: [
          'In schweren Krisen denken viele Menschen daran, nicht mehr leben zu wollen. Solche Gedanken sind häufiger, als man meint, und kein Grund, sich zu schämen.',
          'Meist steckt dahinter nicht der Wunsch zu sterben, sondern das Gefühl, so nicht mehr weiterleben zu können.',
          'Eine Krise engt den Blick ein. Man sieht dann nur noch einen Ausweg, obwohl es andere gibt.',
          'Dieser Zustand geht vorüber. Mit Unterstützung wird der Blick wieder weiter, und die Gedanken lassen nach.',
        ],
      },
      {
        id: 'hilfe',
        titel: 'Hier bekommen Sie sofort Hilfe',
        kurz: 'Sofort-Hilfe',
        bild: 'suizidgedanken-hilfe',
        saetze: [
          'Wenn Sie sich nicht mehr sicher fühlen: Rufen Sie die 112 an und bleiben Sie nicht allein.',
          'Die Telefonseelsorge erreichen Sie rund um die Uhr unter 0800 111 0 111, 0800 111 0 222 oder 116 123. Sie ist kostenfrei und anonym, auch per Chat und E-Mail.',
          'Sprechen Sie uns an. Sie bekommen kurzfristig einen Termin, und alles, was Sie sagen, bleibt vertraulich.',
          'Jede psychiatrische Klinik nimmt Sie im Notfall auf, Tag und Nacht und ohne Überweisung.',
        ],
      },
      {
        id: 'behandlung',
        titel: 'Wie es weitergeht',
        kurz: 'Behandlung',
        saetze: [
          'Darüber zu sprechen entlastet. Wir fragen offen nach Ihren Gedanken. Das verstärkt sie nicht, sondern nimmt Druck.',
          'Oft steckt eine Depression oder eine andere seelische Erkrankung dahinter. Sie lässt sich gut behandeln, mit Gesprächen, Psychotherapie und Medikamenten.',
          'Wir vereinbaren enge Termine und besprechen, was Sie in schweren Stunden tun und wen Sie anrufen.',
          'Reicht das nicht aus, bietet eine Klinik für einige Zeit Schutz und Ruhe. Das ist eine Hilfe und keine Strafe.',
        ],
      },
      {
        id: 'plan',
        titel: 'Ihr Plan für schwere Stunden',
        kurz: 'Krisenplan',
        bild: 'suizidgedanken-plan',
        saetze: [
          'Schreiben Sie in einer ruhigen Stunde auf, woran Sie merken, dass eine Krise beginnt.',
          'Notieren Sie, was Sie dann beruhigt oder ablenkt, und wen Sie anrufen können. Schreiben Sie die Nummern gleich dazu.',
          'Bringen Sie Dinge, mit denen Sie sich schaden könnten, aus Ihrer Reichweite, und verzichten Sie auf Alkohol. Er verstärkt düstere Gedanken.',
          'Tragen Sie den Plan bei sich. Reicht er nicht aus, wählen Sie die Telefonseelsorge oder die 112.',
        ],
      },
      {
        id: 'angehoerige',
        titel: 'Für Angehörige',
        kurz: 'Angehörige',
        bild: 'suizidgedanken-hilfe',
        saetze: [
          'Wenn Sie sich um jemanden sorgen: Fragen Sie direkt, ob er oder sie daran denkt, sich das Leben zu nehmen. Die Frage bringt niemanden erst auf die Idee.',
          'Hören Sie zu, und nehmen Sie ernst, was Sie hören. Sie müssen keine Lösung haben. Da sein hilft schon.',
          'Holen Sie Hilfe dazu, und begleiten Sie die Person zur Praxis oder in die Klinik. Versprechen Sie nicht, alles für sich zu behalten.',
          'Bei akuter Gefahr rufen Sie die 112 und bleiben bei der Person. Auch Sie selbst können die Telefonseelsorge anrufen.',
        ],
      },
    ],
    warnung:
      'Wenn Sie konkret daran denken, sich etwas anzutun, oder sich nicht mehr sicher fühlen: Bleiben Sie nicht allein und rufen Sie sofort die 112. Die Telefonseelsorge ist rund um die Uhr für Sie da, kostenfrei und anonym: 0800 111 0 111, 0800 111 0 222 oder 116 123.',
  },
];
