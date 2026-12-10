import type { Krankheit } from './typen';

// Autismus (Autismus-Spektrum-Störung), für Betroffene und Angehörige, Kinder wie Erwachsene.
// Sechs frei benannte Seiten nach dem Muster von ADHS: was es ist, woran man es merkt, woher es
// kommt (mit dem Impfmythos), wer die Diagnose stellt, welche Hilfen es gibt und was im Alltag
// und beim Arztbesuch hilft. Orientiert an der S3-Leitlinie Autismus-Spektrum-Störungen (AWMF).

export const AUTISMUS: Krankheit[] = [
  {
    id: 'autismus',
    name: 'Autismus',
    zusatz: 'Autismus-Spektrum-Störung',
    gebiet: 'kopf',
    suche:
      'autismus autist autistin autistisch autismus-spektrum-störung autismusspektrumstörung ass asperger asperger-syndrom frühkindlicher atypischer neurodivergent neurodivers reizüberflutung overload meltdown shutdown stimming routinen spezialinteressen blickkontakt soziale kommunikation diagnose autismus-ambulanz spz sozialpädiatrisches zentrum kinder- und jugendpsychiatrie frühförderung autismustherapie eingliederungshilfe schwerbehindertenausweis pflegegrad nachteilsausgleich impfung mmr behinderung',
    seiten: [
      {
        id: 'was',
        titel: 'Was ist Autismus?',
        kurz: 'Autismus',
        saetze: [
          'Autismus ist eine angeborene Besonderheit in der Entwicklung des Gehirns. Wahrnehmen, Denken und der Umgang mit anderen Menschen funktionieren anders – ein Leben lang.',
          'Man spricht von einem Spektrum: Manche Menschen sprechen nicht und brauchen viel Hilfe, andere leben ganz selbstständig und fallen kaum auf.',
          'Etwa einer von hundert Menschen ist autistisch. Viele erfahren es erst als Erwachsene, Frauen und Mädchen besonders oft spät.',
          'Autismus ist keine Krankheit, die man heilen muss. Mit Verständnis und der passenden Unterstützung kommen viele gut zurecht.',
        ],
      },
      {
        id: 'merkmale',
        titel: 'Woran merkt man Autismus?',
        kurz: 'Merkmale',
        bild: 'autismus-merkmale',
        saetze: [
          'Der Kontakt mit anderen fällt schwerer: Blickkontakt, Mimik, Ironie und unausgesprochene Regeln sind schwer zu deuten. Gespräche ohne klares Thema strengen an.',
          'Feste Abläufe geben Sicherheit. Unerwartete Änderungen lösen oft großen Stress aus.',
          'Viele haben Spezialinteressen, in denen sie sehr viel wissen, und wiederholen Bewegungen, etwa Wippen oder Händeflattern. Das beruhigt.',
          'Geräusche, Licht, Gerüche oder Berührungen werden oft viel stärker wahrgenommen. Zu viele Reize auf einmal führen zu Überlastung, Rückzug oder einem Zusammenbruch.',
        ],
      },
      {
        id: 'ursachen',
        titel: 'Woher kommt Autismus?',
        kurz: 'Ursachen',
        saetze: [
          'Autismus wird zum großen Teil vererbt. Oft haben auch Eltern, Geschwister oder andere Verwandte autistische Züge.',
          'Dazu kommen Einflüsse vor der Geburt, etwa eine sehr frühe Geburt oder einzelne Medikamente in der Schwangerschaft.',
          'Impfungen verursachen keinen Autismus. Das ist in großen Studien mit Millionen Kindern sicher widerlegt.',
          'Auch Erziehung, Bildschirme oder Ernährung sind nicht der Grund. Eltern sind nicht schuld.',
        ],
      },
      {
        id: 'diagnose',
        titel: 'Wer stellt die Diagnose?',
        kurz: 'Diagnose',
        bild: 'autismus-weg',
        saetze: [
          'Bei Kindern untersuchen ein Sozialpädiatrisches Zentrum (SPZ) oder die Kinder- und Jugendpsychiatrie. Bei Erwachsenen sind es Fachärztinnen und Fachärzte für Psychiatrie oder eine Autismus-Ambulanz.',
          'Dazu gehören ausführliche Gespräche, Beobachtung, Fragebögen und ein Blick in die Kindheit. Einen Bluttest oder ein Röntgenbild für Autismus gibt es nicht.',
          'Wir in der Hausarztpraxis prüfen vorher Hören, Sehen und andere körperliche Ursachen und stellen die Überweisung aus.',
          'Die Wartezeiten sind oft lang. Melden Sie sich früh an; die Terminservicestelle 116117 hilft bei der Suche.',
        ],
      },
      {
        id: 'hilfen',
        titel: 'Welche Hilfen gibt es?',
        kurz: 'Hilfen',
        bild: 'autismus-hilfen',
        saetze: [
          'Kleine Kinder bekommen Frühförderung, später oft eine Autismustherapie. Sie üben dort Verständigung, Alltag und den Umgang mit anderen.',
          'Ergotherapie, Logopädie und Verhaltenstherapie helfen je nach Bedarf, auch Erwachsenen.',
          'Gegen den Autismus selbst gibt es keine Tabletten. Medikamente helfen nur bei Begleitproblemen wie Schlafstörungen, Ängsten oder starker Reizbarkeit.',
          'Es gibt Unterstützung im Alltag: Schwerbehindertenausweis, Pflegegrad, Nachteilsausgleich in Schule und Beruf, Hilfe durch das Jugend- oder Sozialamt. Wir beraten Sie gern dazu.',
        ],
      },
      {
        id: 'alltag',
        titel: 'Im Alltag und bei uns',
        kurz: 'Alltag',
        bild: 'autismus-alltag',
        saetze: [
          'Klare Absprachen, feste Abläufe und Pläne mit Bildern geben Sicherheit. Kündigen Sie Änderungen früh an.',
          'Kopfhörer, Sonnenbrille und ein ruhiger Rückzugsort schützen vor zu vielen Reizen.',
          'Sagen Sie uns Bescheid, was Ihnen hilft: ein Termin am Rand der Sprechstunde, Warten draußen statt im Wartezimmer, eine Begleitperson.',
          'Wir erklären jeden Schritt vorher und fassen Sie nur nach Ankündigung an.',
        ],
      },
    ],
    warnung:
      'Bitte melden, wenn sich das Verhalten plötzlich ändert: mehr Rückzug, Unruhe, Schlaflosigkeit, Selbstverletzung oder Verlust von Fähigkeiten – oft stecken Schmerzen dahinter. Bei düsteren Gedanken sofort Hilfe holen: Telefonseelsorge 0800 111 0 111, im Notfall 112.',
  },
];
