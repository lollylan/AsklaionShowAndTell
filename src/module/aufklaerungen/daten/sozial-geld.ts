import type { Krankheit } from './typen';

// Geld und Rechte bei langer Krankheit: Krankengeld, Erwerbsminderungsrente,
// Schwerbehindertenausweis sowie Arbeitsunfall und Berufskrankheit.
// Grundlage sind die Gesetzestexte (Stand Dezember 2026): SGB V §§ 16, 46 bis 48 und 51
// (Krankengeld), SGB III § 145 (Arbeitslosengeld bei geminderter Leistungsfähigkeit),
// SGB VI §§ 37, 43, 101 und 102 (Erwerbsminderungsrente, Altersrente für schwerbehinderte
// Menschen), SGB IX §§ 2, 152, 168, 173 und 208 (Schwerbehinderung), § 33b EStG
// (Pauschbetrag), SGB VII §§ 8, 9, 46, 47, 56, 193 und 202 (Unfallversicherung), dazu die
// Angaben der Deutschen Rentenversicherung und der Deutschen Gesetzlichen Unfallversicherung.
// Geldbeträge stehen nur dort, wo sie sich selten ändern; sonst wird auf die Stelle
// verwiesen, die den aktuellen Wert nennt.

export const SOZIAL_GELD: Krankheit[] = [
  {
    id: 'krankengeld',
    name: 'Krankengeld',
    zusatz: 'Geld von der Krankenkasse bei langer Krankheit',
    gebiet: 'arbeit',
    suche:
      'krankengeld lange krank langzeitkrank krankenkasse lohnfortzahlung entgeltfortzahlung sechs wochen 78 wochen aussteuerung ausgesteuert blockfrist dieselbe krankheit luecke lueckenlos folgebescheinigung arbeitsunfaehig au krankschreibung hoehe 70 prozent brutto netto reha aufforderung zehn wochen frist medizinischer dienst fallmanagement urlaub ausland arbeitslosengeld nahtlosigkeit auszahlschein geld bei krankheit',
    seiten: [
      {
        id: 'was',
        titel: 'Was ist Krankengeld?',
        kurz: 'Was ist das?',
        saetze: [
          'Sind Sie krankgeschrieben, zahlt zuerst Ihr Arbeitgeber den Lohn weiter – in der Regel sechs Wochen lang.',
          'Sind Sie wegen derselben Krankheit länger krank, springt danach Ihre gesetzliche Krankenkasse ein. Dieses Geld heißt Krankengeld.',
          'Die Kasse meldet sich meist von selbst bei Ihnen und fragt Ihren Verdienst beim Arbeitgeber ab.',
          'Familienversicherte haben keinen Anspruch. Selbstständige bekommen Krankengeld nur, wenn sie es mitversichert haben.',
        ],
      },
      {
        id: 'hoehe',
        titel: 'Wie viel Geld bekomme ich?',
        kurz: 'Wie viel?',
        bild: 'krankengeld-hoehe',
        saetze: [
          'Krankengeld ist weniger als Ihr Lohn: 70 Prozent vom Brutto, aber höchstens 90 Prozent vom Netto.',
          'Davon gehen noch Ihre Beiträge zur Renten-, Arbeitslosen- und Pflegeversicherung ab.',
          'Für sehr hohe Einkommen gibt es eine Obergrenze, die jedes Jahr neu festgelegt wird.',
          'Wie viel es bei Ihnen genau ist, rechnet Ihre Krankenkasse aus. Fragen Sie früh nach, damit Sie planen können.',
        ],
      },
      {
        id: 'luecke',
        titel: 'Krankschreibung ohne Lücke',
        kurz: 'Ohne Lücke',
        bild: 'krankengeld-luecke',
        saetze: [
          'Krankengeld gibt es nur, solange Sie ohne Lücke krankgeschrieben sind.',
          'Die nächste Krankschreibung muss spätestens am nächsten Werktag nach dem letzten krankgeschriebenen Tag ausgestellt sein. Der Samstag zählt dabei nicht als Werktag.',
          'Endet Ihre Krankschreibung an einem Freitag, reicht also der Montag. Sicherer ist es, Sie kommen schon am letzten Tag oder kurz davor.',
          'Machen Sie den nächsten Termin am besten gleich aus, wenn Sie bei uns sind.',
        ],
      },
      {
        id: 'dauer',
        titel: 'Wie lange gibt es Krankengeld?',
        kurz: 'Wie lange?',
        saetze: [
          'Wegen derselben Krankheit gibt es Krankengeld höchstens 78 Wochen innerhalb von drei Jahren. Die Wochen mit Lohn vom Arbeitgeber zählen dabei mit.',
          'Kommt während der Krankschreibung eine zweite Krankheit dazu, verlängert das die Zeit nicht.',
          'Auch die Wochen einer stufenweisen Wiedereingliederung zählen mit.',
          'Wann Ihr Krankengeld genau endet, teilt Ihnen die Krankenkasse rechtzeitig mit.',
        ],
      },
      {
        id: 'kasse',
        titel: 'Post und Anrufe von der Krankenkasse',
        kurz: 'Post der Kasse',
        saetze: [
          'Bei langer Krankheit fragt die Kasse nach, wie es weitergeht. Sie darf uns Fragebögen schicken und den Medizinischen Dienst einschalten.',
          'Sie kann Sie auffordern, innerhalb von zehn Wochen eine Reha zu beantragen. Nehmen Sie diese Frist ernst: Ohne Antrag fällt das Krankengeld weg.',
          'Aus einem solchen Reha-Antrag kann später ein Rentenantrag werden. Lassen Sie sich dazu beraten, bevor Sie etwas zurückziehen.',
          'Wollen Sie während des Krankengelds ins Ausland reisen, brauchen Sie vorher die Zustimmung Ihrer Kasse.',
          'Bringen Sie Briefe der Kasse gern mit. Wir besprechen, was zu tun ist.',
        ],
      },
      {
        id: 'danach',
        titel: 'Wenn das Krankengeld endet',
        kurz: 'Danach',
        saetze: [
          'Geht es Ihnen besser, ist die stufenweise Wiedereingliederung oft der beste Weg zurück in die Arbeit.',
          'Sind Sie nach 78 Wochen weiter krank, endet das Krankengeld. Melden Sie sich dann sofort bei der Agentur für Arbeit: Sie können Arbeitslosengeld bekommen, auch wenn Sie noch krank sind und Ihre Stelle behalten.',
          'Können Sie auf Dauer nicht mehr oder nur noch wenige Stunden arbeiten, kommt eine Erwerbsminderungsrente in Frage.',
        ],
      },
    ],
    warnung:
      'Keine Lücke entstehen lassen: Die nächste Krankschreibung muss spätestens am nächsten Werktag nach dem letzten Tag ausgestellt sein. Sonst kann das Krankengeld wegfallen.',
  },
  {
    id: 'erwerbsminderungsrente',
    name: 'Erwerbsminderungsrente',
    zusatz: 'Rente, wenn die Gesundheit das Arbeiten nicht mehr zulässt',
    gebiet: 'arbeit',
    suche:
      'erwerbsminderungsrente erwerbsminderung em-rente em rente erwerbsunfaehig erwerbsunfaehigkeit erwerbsunfaehigkeitsrente eu-rente berufsunfaehig fruehrente fruehrentner rente wegen krankheit volle teilweise halbe rente drei stunden sechs stunden rentenversicherung drv rentenantrag gutachten gutachter reha vor rente befristet zeitrente verlaengerung weiterzahlungsantrag hinzuverdienst hinzuverdienstgrenze arbeitsmarktrente wartezeit pflichtbeitraege widerspruch ablehnung',
    seiten: [
      {
        id: 'was',
        titel: 'Was ist eine Erwerbsminderungsrente?',
        kurz: 'Was ist das?',
        saetze: [
          'Können Sie wegen Krankheit oder Behinderung auf Dauer nicht mehr oder nur noch wenig arbeiten, zahlt die Rentenversicherung eine Erwerbsminderungsrente.',
          'Entscheidend ist, wie viele Stunden am Tag Sie noch arbeiten können – und zwar in irgendeiner Arbeit, nicht nur in Ihrem bisherigen Beruf.',
          'Unter drei Stunden am Tag gibt es die volle Rente. Bei drei bis unter sechs Stunden gibt es die teilweise Rente; sie ist halb so hoch.',
          'Wer sechs Stunden oder mehr arbeiten kann, bekommt keine Erwerbsminderungsrente.',
        ],
      },
      {
        id: 'voraussetzungen',
        titel: 'Wer bekommt sie?',
        kurz: 'Wer?',
        saetze: [
          'Sie müssen in der Regel mindestens fünf Jahre rentenversichert sein.',
          'In den letzten fünf Jahren vor der Erwerbsminderung müssen drei Jahre mit Pflichtbeiträgen liegen, zum Beispiel aus einer Beschäftigung.',
          'Es gibt Ausnahmen, etwa nach einem Arbeitsunfall oder kurz nach der Ausbildung. Ob Sie die Bedingungen erfüllen, sagt Ihnen die Rentenversicherung.',
          'Die Rente gibt es längstens, bis Sie das Alter für die reguläre Altersrente erreichen. Danach wird sie in eine Altersrente umgewandelt.',
        ],
      },
      {
        id: 'antrag',
        titel: 'Der Weg zum Bescheid',
        kurz: 'Antrag',
        bild: 'erwerbsminderungsrente-antrag',
        saetze: [
          'Den Antrag stellen Sie bei der Deutschen Rentenversicherung – online, mit Formularen oder in einer Beratungsstelle. Die Beratung dort kostet nichts.',
          'Es gilt: Reha vor Rente. Die Rentenversicherung prüft zuerst, ob eine Reha Ihre Arbeitsfähigkeit bessern kann.',
          'Sie holt Befunde bei Ihren Ärzten ein und schickt Sie oft zu einer Begutachtung. Wir schreiben auf Anfrage einen Befundbericht.',
          'Beschreiben Sie dem Gutachter einen normalen Tag: was geht, was nicht geht und wie lange Sie durchhalten.',
          'Bis zum Bescheid vergehen oft mehrere Monate.',
        ],
      },
      {
        id: 'dauer',
        titel: 'Befristet oder auf Dauer?',
        kurz: 'Befristung',
        bild: 'erwerbsminderungsrente-dauer',
        saetze: [
          'Meist wird die Rente auf Zeit bewilligt, für höchstens drei Jahre.',
          'Eine befristete Rente beginnt in der Regel erst im siebten Monat nach Eintritt der Erwerbsminderung. Bis dahin bekommen Sie meist Krankengeld oder Arbeitslosengeld.',
          'Die Verlängerung müssen Sie selbst beantragen – am besten einige Monate vor Ablauf.',
          'Unbefristet gibt es die Rente, wenn eine Besserung unwahrscheinlich ist. Davon geht man spätestens nach insgesamt neun Jahren Befristung aus.',
        ],
      },
      {
        id: 'geld',
        titel: 'Höhe und Hinzuverdienst',
        kurz: 'Geld',
        saetze: [
          'Wie hoch Ihre Rente wäre, steht in der jährlichen Renteninformation unter „Rente wegen voller Erwerbsminderung“.',
          'Sie dürfen dazuverdienen, aber nur bis zu einer Grenze, die jedes Jahr neu festgelegt wird. 2026 waren es bei voller Erwerbsminderung rund 20.760 Euro im Jahr, bei teilweiser mindestens rund 41.500 Euro.',
          'Was darüber liegt, wird zum Teil auf die Rente angerechnet. Die Arbeit muss außerdem zu den Stunden passen, die Sie laut Bescheid noch schaffen.',
          'Melden Sie jede Arbeit der Rentenversicherung, auch einen Minijob.',
          'Reicht die Rente nicht zum Leben, können Sie beim Sozialamt Unterstützung beantragen.',
        ],
      },
      {
        id: 'abgelehnt',
        titel: 'Wenn der Antrag abgelehnt wird',
        kurz: 'Abgelehnt?',
        saetze: [
          'Nicht selten wird ein Antrag zuerst abgelehnt. Sie können innerhalb eines Monats schriftlich Widerspruch einlegen.',
          'Hilfe bekommen Sie bei Sozialverbänden, Gewerkschaften oder Fachanwälten für Sozialrecht.',
          'Sagen Sie uns Bescheid: Aktuelle Befunde und Berichte von Fachärzten können den Ausschlag geben.',
        ],
      },
    ],
    warnung:
      'Fristen beachten: Widerspruch nur innerhalb eines Monats nach dem Bescheid. Eine befristete Rente läuft von selbst aus – die Verlängerung rechtzeitig vorher beantragen.',
  },
  {
    id: 'schwerbehindertenausweis',
    name: 'Schwerbehindertenausweis',
    zusatz: 'Grad der Behinderung (GdB), Antrag und Merkzeichen',
    gebiet: 'arbeit',
    suche:
      'schwerbehindertenausweis schwerbehinderung schwerbehindert behinderung behindertenausweis grad der behinderung gdb gds versorgungsamt landesamt antrag feststellung feststellungsbescheid merkzeichen g ag b h bl gl rf tbl gehbehindert begleitperson hilflos blind gehoerlos parkausweis wertmarke nachteilsausgleich kuendigungsschutz integrationsamt inklusionsamt zusatzurlaub pauschbetrag steuer gleichstellung altersrente verschlimmerungsantrag neufeststellung aenderungsantrag widerspruch',
    seiten: [
      {
        id: 'was',
        titel: 'Was ist der Grad der Behinderung?',
        kurz: 'Was ist das?',
        saetze: [
          'Schränkt Sie eine Krankheit oder Behinderung voraussichtlich länger als sechs Monate im Alltag ein, können Sie das amtlich feststellen lassen.',
          'Das Amt legt einen Grad der Behinderung fest, kurz GdB – in Zehnerschritten von 20 bis 100.',
          'Ab einem GdB von 50 gelten Sie als schwerbehindert und bekommen auf Antrag den Schwerbehindertenausweis.',
          'Es zählt nicht die Diagnose, sondern wie stark sie Ihr tägliches Leben einschränkt.',
        ],
      },
      {
        id: 'antrag',
        titel: 'So stellen Sie den Antrag',
        kurz: 'Antrag',
        bild: 'schwerbehindertenausweis-antrag',
        saetze: [
          'Den Antrag stellen Sie beim Versorgungsamt. Es heißt je nach Bundesland anders; oft geht der Antrag auch online.',
          'Geben Sie alle Erkrankungen an und alle Ärzte und Kliniken, die Sie behandeln. Das Amt fordert dort die Befunde an.',
          'Legen Sie wichtige Berichte gleich in Kopie bei, das spart Zeit.',
          'Beschreiben Sie, was im Alltag nicht mehr geht: Treppen, Wege, Anziehen, Konzentration, Schlaf.',
          'Entschieden wird meist nach Aktenlage, ohne Untersuchung. Das dauert oft mehrere Monate.',
        ],
      },
      {
        id: 'gesamt',
        titel: 'Mehrere Krankheiten',
        kurz: 'Mehrere Leiden',
        saetze: [
          'Haben Sie mehrere Leiden, werden die einzelnen Grade nicht zusammengezählt.',
          'Das Amt bewertet, wie sich alles zusammen auf Ihr Leben auswirkt. Das stärkste Leiden gibt meist den Ausschlag.',
          'Zweimal ein GdB von 30 ergibt deshalb nicht 60, sondern oft nur 30 oder 40.',
          'Im Bescheid steht, welche Leiden berücksichtigt wurden. Fehlt etwas Wichtiges, lohnt sich ein Widerspruch.',
        ],
      },
      {
        id: 'merkzeichen',
        titel: 'Die Merkzeichen',
        kurz: 'Merkzeichen',
        bild: 'schwerbehindertenausweis-merkzeichen',
        saetze: [
          'Zusätzlich zum GdB kann der Ausweis Buchstaben tragen, die Merkzeichen. Sie müssen im Antrag mit beantragt werden.',
          'G bedeutet erheblich gehbehindert, aG außergewöhnlich gehbehindert. Mit aG gibt es den blauen Parkausweis.',
          'B heißt: Eine Begleitperson darf in Bus und Bahn kostenlos mitfahren. H steht für hilflos, also dauernd auf Hilfe angewiesen.',
          'Bl steht für blind, Gl für gehörlos, TBl für taubblind. RF ermäßigt den Rundfunkbeitrag.',
          'Mit bestimmten Merkzeichen können Sie mit einer Wertmarke Busse und Bahnen im Nahverkehr nutzen.',
        ],
      },
      {
        id: 'vorteile',
        titel: 'Was bringt der Ausweis?',
        kurz: 'Vorteile',
        saetze: [
          'Im Beruf: fünf Tage zusätzlicher Urlaub im Jahr bei einer Fünf-Tage-Woche und ein besonderer Kündigungsschutz. Nach sechs Monaten im Betrieb muss das Integrationsamt einer Kündigung vorher zustimmen.',
          'Bei der Steuer gibt es schon ab einem GdB von 20 einen Pauschbetrag, der mit dem GdB steigt.',
          'Mit einem GdB ab 50 und 35 Versicherungsjahren können Sie früher in Altersrente gehen.',
          'Mit einem GdB von 30 oder 40 können Sie sich bei der Agentur für Arbeit gleichstellen lassen, wenn Ihr Arbeitsplatz wegen der Behinderung gefährdet ist.',
          'Ob Sie den Ausweis im Betrieb vorlegen, entscheiden Sie selbst. Urlaub und Kündigungsschutz gibt es aber nur, wenn der Arbeitgeber davon weiß.',
        ],
      },
      {
        id: 'bescheid',
        titel: 'Nach dem Bescheid',
        kurz: 'Bescheid',
        saetze: [
          'Halten Sie den GdB für zu niedrig, können Sie innerhalb eines Monats Widerspruch einlegen. Sozialverbände helfen dabei.',
          'Wird Ihre Gesundheit später schlechter, können Sie eine neue Feststellung beantragen.',
          'Der Ausweis ist meist befristet. Beantragen Sie die Verlängerung einige Monate vor dem Ablauf.',
        ],
      },
    ],
    warnung:
      'Bei einem Antrag auf Neufeststellung prüft das Amt alles neu. Der GdB kann dann auch sinken. Besprechen Sie vorher mit uns, ob sich der Antrag lohnt.',
  },
  {
    id: 'arbeitsunfall',
    name: 'Arbeitsunfall und Berufskrankheit',
    zusatz: 'Berufsgenossenschaft, Unfallkasse, Durchgangsarzt',
    gebiet: 'arbeit',
    suche:
      'arbeitsunfall wegeunfall schulunfall kindergartenunfall betriebsunfall unfall arbeit weg berufskrankheit bk berufsgenossenschaft bg unfallkasse unfallversicherung gesetzliche unfallversicherung dguv durchgangsarzt d-arzt darzt bg-arzt unfallanzeige verbandbuch verletztengeld verletztenrente unfallrente mde minderung der erwerbsfaehigkeit homeoffice laermschwerhoerigkeit asbest handekzem hautkrankheit heller hautkrebs staublunge bk-anzeige',
    seiten: [
      {
        id: 'was',
        titel: 'Was ist ein Arbeitsunfall?',
        kurz: 'Arbeitsunfall',
        saetze: [
          'Ein Arbeitsunfall ist ein Unfall bei der Arbeit. Dazu zählt auch der direkte Weg zur Arbeit und zurück, der Wegeunfall.',
          'Versichert ist auch der Umweg, um Ihr Kind in die Kita oder zur Betreuung zu bringen, und die Arbeit im Homeoffice.',
          'Zuständig ist dann nicht die Krankenkasse, sondern die gesetzliche Unfallversicherung: die Berufsgenossenschaft oder die Unfallkasse.',
          'Genauso versichert sind Kinder in Kita und Schule und Studierende.',
        ],
      },
      {
        id: 'melden',
        titel: 'Was tun nach dem Unfall?',
        kurz: 'Was tun?',
        bild: 'arbeitsunfall-ablauf',
        saetze: [
          'Sagen Sie Ihrem Arbeitgeber sofort Bescheid, auch bei einem Unfall auf dem Weg.',
          'Lassen Sie auch kleine Verletzungen im Betrieb aufschreiben, zum Beispiel im Verbandbuch. Das hilft, falls später Beschwerden kommen.',
          'Sagen Sie in jeder Praxis und Klinik gleich am Anfang, dass es ein Arbeitsunfall war. Abgerechnet wird dann mit der Berufsgenossenschaft, nicht mit Ihrer Krankenkasse.',
          'Sind Sie länger als drei Tage arbeitsunfähig, muss Ihr Arbeitgeber den Unfall der Berufsgenossenschaft melden.',
        ],
      },
      {
        id: 'darzt',
        titel: 'Der Durchgangsarzt',
        kurz: 'D-Arzt',
        bild: 'arbeitsunfall-ablauf',
        saetze: [
          'Durchgangsärzte, kurz D-Ärzte, sind Unfallchirurgen oder Orthopäden mit besonderer Zulassung der Unfallversicherung. Es gibt sie in Praxen und in Kliniken.',
          'In der Hausarztpraxis dürfen wir Sie erstversorgen.',
          'Zum D-Arzt müssen Sie, wenn Sie über den Unfalltag hinaus nicht arbeiten können oder die Behandlung voraussichtlich länger als eine Woche dauert.',
          'Der D-Arzt entscheidet, wie und wo weiterbehandelt wird, und schreibt Sie krank.',
          'Mit einer reinen Augen- oder Ohrenverletzung dürfen Sie direkt zum Augenarzt oder HNO-Arzt.',
        ],
      },
      {
        id: 'leistungen',
        titel: 'Was zahlt die Unfallversicherung?',
        kurz: 'Leistungen',
        saetze: [
          'Die Unfallversicherung zahlt Behandlung, Medikamente, Hilfsmittel und Reha. Gesetzliche Zuzahlungen wie bei der Krankenkasse fallen dafür in der Regel nicht an.',
          'In den ersten sechs Wochen zahlt wie sonst Ihr Arbeitgeber den Lohn. Danach gibt es Verletztengeld: 80 Prozent vom Brutto, höchstens das Netto. Ausgezahlt wird es meist über Ihre Krankenkasse.',
          'Bleibt ein dauerhafter Schaden, der Ihre Erwerbsfähigkeit länger als 26 Wochen um mindestens 20 Prozent mindert, können Sie eine Rente bekommen.',
          'Wenn nötig, hilft die Unfallversicherung auch bei der Rückkehr in den Beruf oder bei einer Umschulung.',
        ],
      },
      {
        id: 'berufskrankheit',
        titel: 'Was ist eine Berufskrankheit?',
        kurz: 'Berufskrankheit',
        bild: 'arbeitsunfall-berufskrankheit',
        saetze: [
          'Eine Berufskrankheit entsteht nicht durch einen Unfall, sondern durch die Arbeit über lange Zeit.',
          'Welche Krankheiten dazu zählen, steht in einer amtlichen Liste. Beispiele sind Schwerhörigkeit durch Lärm, Hautkrankheiten an den Händen, Lungenkrankheiten durch Stäube oder Asbest und heller Hautkrebs nach vielen Jahren Arbeit in der Sonne.',
          'Vermuten wir eine Berufskrankheit, müssen wir das der Unfallversicherung melden. Sie prüft dann Ihre Arbeitsgeschichte und holt oft ein Gutachten ein.',
          'Um die Anerkennung zu bekommen, müssen Sie Ihren Beruf nicht aufgeben. Oft helfen Schutzmaßnahmen am Arbeitsplatz.',
        ],
      },
      {
        id: 'tipps',
        titel: 'Das können Sie selbst tun',
        kurz: 'Selbst tun',
        saetze: [
          'Schreiben Sie sich auf, wann, wo und wie der Unfall passiert ist und wer ihn gesehen hat.',
          'Erzählen Sie uns von Ihrer Arbeit: Lärm, Staub, Chemikalien, schweres Heben, Feuchtarbeit. Manchmal liegt dort die Ursache Ihrer Beschwerden.',
          'Gegen einen Bescheid der Unfallversicherung können Sie innerhalb eines Monats Widerspruch einlegen.',
        ],
      },
    ],
    warnung:
      'Sagen Sie bei jeder Behandlung gleich, dass es ein Arbeits- oder Wegeunfall war. Bei schweren Verletzungen nicht selbst fahren, sondern den Notruf 112 wählen.',
  },
];
