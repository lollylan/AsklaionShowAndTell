import type { Krankheit } from './typen';

// Schwere Infektionen, bei denen es auf das Erkennen und auf den richtigen Weg ankommt.
//
// Tuberkulose: Ansteckung nur bei offener Lungentuberkulose, latente Infektion (angesteckt, aber
// nicht krank), Bluttest/Hauttest, Röntgen und Auswurf, sechs Monate Behandlung, Meldepflicht und
// Umgebungsuntersuchung durch das Gesundheitsamt. Grundlage: RKI-Ratgeber Tuberkulose, S2k-Leitlinie
// Tuberkulose im Erwachsenenalter und Empfehlungen zur Umgebungsuntersuchung (DZK).
// Ein Röntgenbild steht in ../bildgebung.json (tuberkulose, hinter „Welche Tests gibt es?“).
//
// Blutvergiftung (Sepsis): Warnzeichen, Notruf 112, Behandlung im Krankenhaus, Folgen und Nachsorge,
// Vorbeugung. Grundlage: S3-Leitlinie Sepsis (Deutsche Sepsis-Gesellschaft), gesund.bund.de und die
// Aufklärungskampagne „Deutschland erkennt Sepsis“. Bewusst ohne Foto.

export const INFEKTE_SCHWER: Krankheit[] = [
  {
    id: 'tuberkulose',
    name: 'Tuberkulose',
    zusatz: 'TBC',
    gebiet: 'infekte',
    suche:
      'tuberkulose tbc tb schwindsucht mycobacterium tuberculosis mykobakterien offene tuberkulose lungentuberkulose latente tuberkulöse infektion ltbi igra quantiferon t-spot interferon gamma test tuberkulin hauttest mendel mantoux röntgen thorax sputum auswurf kaverne husten drei wochen nachtschweiß nachtschweiss gewichtsverlust bluthusten isoniazid rifampicin pyrazinamid ethambutol vierfachtherapie sechs monate chemoprävention präventive therapie gesundheitsamt meldepflicht umgebungsuntersuchung kontaktperson ansteckung isolierung bcg impfung resistenz mdr',
    seiten: [
      {
        id: 'was',
        titel: 'Was ist Tuberkulose?',
        kurz: 'Tuberkulose',
        saetze: [
          'Tuberkulose ist eine Infektionskrankheit durch Bakterien. Meist befällt sie die Lunge, seltener Lymphknoten, Rippenfell, Knochen oder andere Organe.',
          'Typisch ist Husten, der länger als drei Wochen anhält, mit oder ohne Auswurf, selten mit Blut. Dazu kommen oft Nachtschweiß, leichtes Fieber, Müdigkeit und ungewollter Gewichtsverlust.',
          'Die Beschwerden beginnen schleichend. Manche Erkrankte merken lange kaum etwas.',
          'In Deutschland ist Tuberkulose selten geworden, es sind einige Tausend Erkrankungen im Jahr. Mit den richtigen Medikamenten heilt sie in aller Regel aus.',
        ],
      },
      {
        id: 'ansteckung',
        titel: 'Wie steckt man sich an?',
        kurz: 'Ansteckung',
        bild: 'tuberkulose-ansteckung',
        saetze: [
          'Ansteckend ist nur die offene Tuberkulose der Lunge. Beim Husten, Sprechen oder Singen gelangen winzige Tröpfchen mit Bakterien in die Luft, und andere atmen sie ein.',
          'Meist braucht es dafür viele Stunden gemeinsam in einem geschlossenen Raum. Am häufigsten stecken sich Menschen im selben Haushalt an.',
          'Über Händeschütteln, Geschirr, Kleidung oder Türklinken wird Tuberkulose nicht übertragen. Eine Tuberkulose außerhalb der Lunge ist im Alltag nicht ansteckend.',
          'Nach zwei bis drei Wochen wirksamer Behandlung sind Erkrankte in der Regel nicht mehr ansteckend.',
        ],
      },
      {
        id: 'latent',
        titel: 'Angesteckt heißt nicht krank',
        kurz: 'Latente Infektion',
        bild: 'tuberkulose-latent',
        saetze: [
          'Bei den meisten Menschen hält die Abwehr die Bakterien in Schach. Sie werden in der Lunge eingeschlossen und ruhen dort. Das nennt man eine latente Infektion.',
          'Mit einer latenten Infektion sind Sie gesund, haben keine Beschwerden und können niemanden anstecken.',
          'Nur etwa 5 bis 10 von 100 Angesteckten werden im Laufe des Lebens krank, am ehesten in den ersten zwei Jahren. Höher ist das Risiko bei kleinen Kindern und bei geschwächter Abwehr, etwa durch HIV oder Medikamente, die das Immunsystem bremsen.',
          'Eine vorbeugende Behandlung senkt dieses Risiko deutlich. Je nach Medikament dauert sie drei, vier oder neun Monate.',
        ],
      },
      {
        id: 'tests',
        titel: 'Welche Tests gibt es?',
        kurz: 'Tests',
        bild: 'tuberkulose-tests',
        saetze: [
          'Ein Bluttest oder ein Hauttest am Unterarm zeigt, ob Ihr Körper schon einmal Kontakt mit den Bakterien hatte. Bei Erwachsenen wird meist der Bluttest gemacht.',
          'Beide Tests schlagen frühestens sechs bis acht Wochen nach der Ansteckung an. Deshalb wird nach einem Kontakt oft erst später oder ein zweites Mal getestet.',
          'Ob jemand nur angesteckt oder wirklich krank ist, können diese Tests nicht unterscheiden. Dafür braucht es ein Röntgenbild der Lunge.',
          'Bei Verdacht auf eine Erkrankung wird außerdem Auswurf untersucht, meist drei Proben: unter dem Mikroskop, mit einem Erbgut-Test und in einer Kultur. Die Kultur dauert Wochen, zeigt aber auch, welche Medikamente wirken.',
        ],
      },
      {
        id: 'behandlung',
        titel: 'So wird behandelt',
        kurz: 'Behandlung',
        bild: 'tuberkulose-behandlung',
        saetze: [
          'Die Behandlung dauert in der Regel sechs Monate. In den ersten zwei Monaten nehmen Sie vier Medikamente gleichzeitig, danach vier Monate lang zwei.',
          'Sie nehmen die Tabletten jeden Tag, genau wie verordnet. Mehrere Mittel sind nötig, damit die Bakterien nicht unempfindlich werden.',
          'Auch wenn es Ihnen nach wenigen Wochen gut geht: Hören Sie nicht vorzeitig auf. Sonst kann die Krankheit zurückkommen, und die Medikamente wirken dann schlechter.',
          'Regelmäßig werden die Blutwerte, vor allem die der Leber, und die Augen kontrolliert. Eines der Mittel färbt Urin und Tränen orangerot, das ist harmlos. Es schwächt aber die Wirkung der Pille und einiger anderer Medikamente.',
        ],
      },
      {
        id: 'umgebung',
        titel: 'Gesundheitsamt und Kontaktpersonen',
        kurz: 'Kontaktpersonen',
        bild: 'tuberkulose-umgebung',
        saetze: [
          'Tuberkulose ist meldepflichtig. Das Gesundheitsamt meldet sich bei Ihnen und fragt, mit wem Sie vor der Diagnose viel Zeit in geschlossenen Räumen verbracht haben.',
          'Diese Kontaktpersonen werden untersucht, meist mit dem Bluttest, manchmal mit einem Röntgenbild. Kleine Kinder werden sofort untersucht und oft vorsorglich behandelt.',
          'Solange Sie ansteckend sind, bleiben Sie im Krankenhaus oder zu Hause, lüften viel und husten in ein Taschentuch. Wann Sie wieder zur Arbeit, in die Schule oder Kita dürfen, entscheidet das Gesundheitsamt mit Ihren Ärzten.',
          'Sind Sie selbst Kontaktperson, heißt das noch nicht, dass Sie sich angesteckt haben. Nehmen Sie die Termine wahr, auch wenn Sie sich gesund fühlen.',
        ],
      },
    ],
    warnung:
      'Husten länger als drei Wochen, Blut im Auswurf, Nachtschweiß, Fieber oder ungewollter Gewichtsverlust: bitte bald zeigen, besonders nach Kontakt zu einem Erkrankten. Während der Behandlung gleich melden bei gelber Haut oder gelben Augen, anhaltender Übelkeit, Sehstörungen, Kribbeln in Händen oder Füßen oder Hautausschlag. Bei viel Blut im Auswurf oder Atemnot 112.',
  },
  {
    id: 'sepsis',
    name: 'Blutvergiftung erkennen',
    zusatz: 'Sepsis',
    gebiet: 'infekte',
    suche:
      'sepsis blutvergiftung septischer schock septisch urosepsis infektion entgleist organversagen multiorganversagen warnzeichen verwirrtheit schnelle atmung atemnot herzrasen niedriger blutdruck schüttelfrost schuettelfrost fieber untertemperatur fleckige haut marmoriert kaum urin sterbenskrank krankheitsgefühl notfall notruf 112 intensivstation antibiotika infusion roter strich lymphbahn lymphangitis post-sepsis-syndrom spätfolgen spaetfolgen reha nachsorge milz splenektomie impfung pneumokokken grippe',
    seiten: [
      {
        id: 'was',
        titel: 'Was ist eine Blutvergiftung?',
        kurz: 'Blutvergiftung',
        saetze: [
          'Eine Blutvergiftung, mit Fachwort Sepsis, ist der schwerste Verlauf einer Infektion. Der Körper kann die Entzündung nicht mehr an einer Stelle begrenzen.',
          'Die Abwehr reagiert dann so heftig, dass sie die eigenen Organe schädigt: Kreislauf, Lunge, Nieren und Gehirn. Ohne schnelle Behandlung können sie versagen.',
          'Am Anfang steht immer eine Infektion. Am häufigsten ist es eine Lungenentzündung, ein Harnwegsinfekt oder eine Entzündung im Bauch, manchmal auch eine Wunde.',
          'Treffen kann es jeden. Besonders gefährdet sind Säuglinge, ältere Menschen und Menschen mit chronischen Krankheiten oder geschwächter Abwehr.',
        ],
      },
      {
        id: 'warnzeichen',
        titel: 'Die Warnzeichen',
        kurz: 'Warnzeichen',
        bild: 'sepsis-warnzeichen',
        saetze: [
          'Achten Sie bei jeder Infektion darauf, ob sich der Zustand plötzlich deutlich verschlechtert.',
          'Warnzeichen sind neue Verwirrtheit oder Benommenheit, schnelle Atmung oder Atemnot, Herzrasen und niedriger Blutdruck. Dazu kommt ein Krankheitsgefühl, wie Sie es noch nie erlebt haben, oder sehr starke Schmerzen.',
          'Oft bestehen Fieber und Schüttelfrost, manchmal ist die Temperatur aber auch zu niedrig. Die Haut kann kalt, feucht und fleckig sein, und es kommt kaum noch Urin.',
          'Ein roter Strich auf der Haut ist dagegen kein sicheres Zeichen. Er zeigt eine entzündete Lymphbahn. Zeigen Sie ihn trotzdem am selben Tag.',
        ],
      },
      {
        id: 'notfall',
        titel: 'Jede Stunde zählt',
        kurz: 'Notfall',
        bild: 'sepsis-notfall',
        saetze: [
          'Eine Sepsis ist ein Notfall wie Herzinfarkt oder Schlaganfall. Rufen Sie bei den Warnzeichen sofort die 112, und warten Sie nicht bis zum nächsten Morgen.',
          'Sagen Sie, dass eine Infektion besteht, und fragen Sie: Könnte es eine Sepsis sein?',
          'Im Krankenhaus bekommen Sie sofort Antibiotika und Flüssigkeit über die Vene, noch bevor alle Befunde da sind. Blutproben zeigen später, welcher Erreger es ist.',
          'Schwere Verläufe werden auf der Intensivstation behandelt. Manchmal muss der Infektionsherd operiert werden, etwa ein Abszess.',
        ],
      },
      {
        id: 'danach',
        titel: 'Die Zeit danach',
        kurz: 'Danach',
        bild: 'sepsis-danach',
        saetze: [
          'Mit der Entlassung ist eine Sepsis oft nicht vorbei. Etwa drei von vier Betroffenen haben danach noch Beschwerden.',
          'Häufig sind Muskelschwäche und schnelle Erschöpfung, Schmerzen oder Kribbeln, Probleme mit Gedächtnis und Konzentration, schlechter Schlaf, Ängste, Albträume oder gedrückte Stimmung.',
          'Vieles bessert sich über Wochen und Monate. Eine Reha, Krankengymnastik und bei Bedarf seelische Unterstützung helfen dabei.',
          'In der ersten Zeit sind Sie anfälliger für neue Infektionen. Kommen Sie bei Fieber oder einem neuen Infekt früh zu uns.',
        ],
      },
      {
        id: 'vorbeugen',
        titel: 'So beugen Sie vor',
        kurz: 'Vorbeugen',
        bild: 'sepsis-vorbeugen',
        saetze: [
          'Impfungen verhindern Infektionen, aus denen eine Sepsis werden kann, vor allem die gegen Pneumokokken und Grippe.',
          'Reinigen Sie Wunden und beobachten Sie sie. Rötung, Schwellung, Eiter oder zunehmender Schmerz gehören gezeigt.',
          'Nehmen Sie Infekte besonders ernst, wenn Sie chronisch krank sind, keine Milz mehr haben oder Medikamente nehmen, die die Abwehr bremsen. Antibiotika nehmen Sie genau so, wie sie verordnet sind.',
        ],
      },
    ],
    warnung:
      'Infektion und dazu neue Verwirrtheit, schnelle Atmung oder Atemnot, Herzrasen, kalte fleckige Haut, kaum Urin oder das Gefühl, sterbenskrank zu sein: sofort 112 rufen und nach Sepsis fragen. Nicht abwarten.',
  },
];
