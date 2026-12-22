import type { Krankheit } from './typen';

// Infekte der Atemwege und des Ohrs, die in „Infekte“ noch fehlten:
// - Keuchhusten (Pertussis), auch bei Erwachsenen: Verlauf in drei Phasen, Ansteckung, Antibiotika,
//   Meldepflicht und Besuchsverbot für Kita und Schule, Impfung nach STIKO. Grundlage: RKI-Ratgeber
//   Pertussis und die Empfehlungen der STIKO.
// - Pseudokrupp (Krupp-Syndrom beim Kind): was im Kehlkopf passiert, Verhalten im Anfall, Kortison,
//   wann der Notruf nötig ist. Grundlage: gesund.bund.de (Pseudokrupp).
// - Heiserkeit und Kehlkopfentzündung (Laryngitis): Ursachen, Stimme schonen, und ab wann der
//   Kehlkopf gespiegelt werden sollte (länger als drei Wochen).
// - Gehörgangsentzündung (Otitis externa, „Badeotitis“): Ohrentropfen, Ohr trocken halten,
//   Warnzeichen bei Diabetes. Die deutsche Leitlinie „Ohrenschmerzen“ (DEGAM) behandelt sie mit.
// Fotos (Gehörgang, Stimmlippen) stehen, soweit vorhanden, in ../bildgebung.json.

export const INFEKTE_ATEMWEGE: Krankheit[] = [
  {
    id: 'keuchhusten',
    name: 'Keuchhusten',
    zusatz: 'Pertussis',
    gebiet: 'infekte',
    suche:
      'keuchhusten pertussis bordetella stickhusten hustenanfälle hustenanfaelle anfallsartiger husten wochenlang husten 100-tage-husten hundert tage husten erbrechen nach husten keuchen einatmen juchzen säugling saeugling baby atemaussetzer atemstillstand apnoe erwachsene chronischer husten abstrich pcr azithromycin clarithromycin makrolid antibiotikum ansteckend tröpfchen troepfchen meldepflicht gesundheitsamt infektionsschutzgesetz kita schule besuchsverbot impfung tdap auffrischung tetanus diphtherie schwangere schwangerschaft nestschutz großeltern grosseltern kontaktpersonen',
    seiten: [
      {
        id: 'was',
        titel: 'Was ist Keuchhusten?',
        kurz: 'Keuchhusten',
        saetze: [
          'Keuchhusten ist eine Infektion der Atemwege durch Bakterien. Sie ist sehr ansteckend und zieht sich über viele Wochen hin.',
          'Die ersten ein bis zwei Wochen sehen aus wie eine Erkältung: Schnupfen, leichter Husten, kaum Fieber. Gerade dann sind Sie am ansteckendsten.',
          'Danach kommen über vier bis sechs Wochen Hustenanfälle, oft nachts, mit zähem Schleim, Würgen oder Erbrechen. Anschließend klingt der Husten über weitere Wochen langsam ab.',
          'Jugendliche und Erwachsene haben oft nur einen hartnäckigen Husten ohne die typischen Anfälle. Deshalb bleibt Keuchhusten bei ihnen häufig unerkannt.',
        ],
      },
      {
        id: 'ansteckung',
        titel: 'Ansteckung und Behandlung',
        kurz: 'Ansteckung',
        bild: 'keuchhusten-ansteckung',
        saetze: [
          'Die Bakterien werden beim Husten, Niesen und Sprechen über Tröpfchen weitergegeben. Bis zu den ersten Beschwerden vergehen meist neun bis zehn Tage.',
          'Ohne Behandlung sind Sie bis etwa drei Wochen nach Beginn der Hustenanfälle ansteckend. Mit einem Antibiotikum sind es nur noch etwa fünf Tage.',
          'Das Antibiotikum verkürzt den Husten nur, wenn es früh gegeben wird. Später schützt es vor allem die Menschen in Ihrer Umgebung.',
          'Nachgewiesen wird Keuchhusten in den ersten Wochen mit einem Abstrich tief aus der Nase, später über das Blut.',
        ],
      },
      {
        id: 'schutz',
        titel: 'Säuglinge schützen, Kita und Schule',
        kurz: 'Andere schützen',
        bild: 'keuchhusten-saeugling',
        saetze: [
          'Gefährlich ist Keuchhusten vor allem für junge Säuglinge. Sie husten oft kaum, können aber Atemaussetzer bekommen und müssen dann ins Krankenhaus.',
          'Halten Sie deshalb Abstand zu Säuglingen und Schwangeren, solange Sie ansteckend sind. Enge Kontaktpersonen bekommen manchmal vorbeugend ein Antibiotikum.',
          'Kita, Schule und andere Gemeinschaftseinrichtungen dürfen Erkrankte erst wieder besuchen, wenn sie nicht mehr ansteckend sind: in der Regel fünf Tage nach Beginn des Antibiotikums, ohne Antibiotikum drei Wochen nach Beginn des Hustens. Die Einrichtung muss informiert werden.',
          'Keuchhusten ist meldepflichtig. Die Meldung an das Gesundheitsamt übernehmen Praxis und Labor.',
        ],
      },
      {
        id: 'impfung',
        titel: 'Die Impfung schützt, aber nicht für immer',
        kurz: 'Impfung',
        bild: 'keuchhusten-impfung',
        saetze: [
          'Säuglinge werden mit zwei, vier und elf Monaten geimpft. Aufgefrischt wird mit fünf bis sechs Jahren und noch einmal zwischen neun und sechzehn Jahren.',
          'Erwachsene bekommen einmal eine Auffrischung, zusammen mit der nächsten Impfung gegen Tetanus und Diphtherie.',
          'Schwangere werden in jeder Schwangerschaft geimpft, zu Beginn des letzten Drittels. So bekommt das Kind schon vor der Geburt Abwehrstoffe mit.',
          'Wer engen Kontakt zu einem Neugeborenen hat oder im Gesundheitswesen oder in der Kinderbetreuung arbeitet, frischt alle zehn Jahre auf. Der Schutz lässt nach einigen Jahren nach, auch nach einer durchgemachten Erkrankung.',
        ],
      },
      {
        id: 'selbst',
        titel: 'Das können Sie selbst tun',
        kurz: 'Selbst tun',
        saetze: [
          'Haben Sie Geduld: Der Husten kann auch nach erfolgreicher Behandlung noch wochenlang anhalten. Das heißt nicht, dass Sie noch ansteckend sind.',
          'Trinken Sie reichlich, essen Sie lieber mehrere kleine Mahlzeiten, und sorgen Sie für kühle, rauchfreie Luft im Schlafzimmer.',
          'Hustensäfte und Hustenstiller helfen bei Keuchhusten kaum.',
          'Lassen Sie Ihren Impfpass ansehen, und sagen Sie Menschen Bescheid, mit denen Sie engen Kontakt hatten, vor allem Familien mit Säugling und Schwangeren.',
        ],
      },
    ],
    warnung:
      'Rufen Sie sofort den Notruf 112, wenn ein Säugling Atempausen hat, blau anläuft oder nicht mehr trinkt. Kommen Sie rasch wieder bei Atemnot, hohem Fieber, Erbrechen nach fast jedem Hustenanfall oder starken Schmerzen im Brustkorb.',
  },
  {
    id: 'pseudokrupp',
    name: 'Pseudokrupp',
    zusatz: 'Krupp-Syndrom, Kehlkopfentzündung beim Kind',
    gebiet: 'infekte',
    suche:
      'pseudokrupp pseudo-krupp krupp krupphusten krupp-syndrom kruppanfall croup laryngitis subglottica stenosierende laryngotracheitis bellender husten bellen seehund heiser kind kleinkind baby nachts atemnot pfeifen beim einatmen stridor einziehungen kehlkopf geschwollen parainfluenza erkältung erkaeltung kortison cortison zäpfchen zaepfchen prednison prednisolon dexamethason adrenalin inhalieren vernebler kühle luft kuehle luft fenster notruf 112 kinderarzt epiglottitis kehldeckelentzündung',
    seiten: [
      {
        id: 'was',
        titel: 'Was ist Pseudokrupp?',
        kurz: 'Pseudokrupp',
        saetze: [
          'Pseudokrupp ist eine Entzündung des Kehlkopfs bei kleinen Kindern, meist ausgelöst durch Erkältungsviren. Die Schleimhaut unterhalb der Stimmbänder schwillt an.',
          'Bei kleinen Kindern ist der Kehlkopf ohnehin eng. Schon eine geringe Schwellung macht den Luftweg deutlich schmaler.',
          'Typisch sind ein bellender Husten, Heiserkeit und ein pfeifendes Geräusch beim Einatmen. Meist beginnt es plötzlich am Abend oder in der Nacht, oft nach ein paar Tagen Schnupfen.',
          'Am häufigsten trifft es Kinder zwischen sechs Monaten und drei Jahren, vor allem im Herbst und Winter. Es klingt bedrohlich, verläuft aber meist leicht und ist nach etwa zwei Tagen vorbei.',
        ],
      },
      {
        id: 'anfall',
        titel: 'Was tun im Anfall?',
        kurz: 'Im Anfall',
        bild: 'pseudokrupp-anfall',
        saetze: [
          'Bleiben Sie ruhig und beruhigen Sie Ihr Kind. Angst und Weinen verstärken die Atemnot.',
          'Nehmen Sie das Kind aufrecht auf den Arm oder setzen Sie es auf Ihren Schoß. Im Sitzen atmet es leichter als im Liegen.',
          'Viele Eltern gehen mit dem warm eingepackten Kind ans offene Fenster. Dass kühle, feuchte Luft hilft, ist nicht sicher belegt, aber die Ruhe dabei tut gut.',
          'Haben Sie für solche Anfälle ein Kortison-Zäpfchen bekommen, geben Sie es jetzt wie besprochen.',
        ],
      },
      {
        id: 'behandlung',
        titel: 'So wird behandelt',
        kurz: 'Behandlung',
        saetze: [
          'Bei leichten Beschwerden braucht Ihr Kind oft kein Medikament. Zuwendung und Ruhe reichen dann.',
          'Sind die Beschwerden stärker, bekommt es einmal Kortison, als Zäpfchen oder zum Schlucken. Es lässt die Schleimhaut abschwellen; die einmalige Gabe gilt als gut verträglich.',
          'Bei deutlicher Atemnot inhaliert das Kind in der Klinik oder im Rettungswagen Adrenalin, das wirkt sehr schnell. Danach bleibt es einige Stunden zur Beobachtung.',
          'Antibiotika helfen nicht, weil Viren die Ursache sind. Lassen Sie Ihr Kind nach einem Anfall am nächsten Tag ansehen; in den folgenden Nächten kann er sich wiederholen.',
        ],
      },
      {
        id: 'notfall',
        titel: 'Wann ist es ein Notfall?',
        kurz: 'Notfall',
        bild: 'pseudokrupp-warnzeichen',
        saetze: [
          'Achten Sie auf den Brustkorb: Zieht sich die Haut zwischen den Rippen oder über dem Brustbein bei jedem Atemzug nach innen, strengt das Atmen Ihr Kind sehr an.',
          'Auch ein Pfeifen beim Einatmen, das in Ruhe nicht aufhört, ist ein Warnzeichen.',
          'Werden Lippen oder Gesicht bläulich oder grau, oder wird das Kind auffallend still und schläfrig, zählt jede Minute.',
          'Warten Sie in diesen Fällen nicht ab, und fahren Sie nicht selbst los. Rufen Sie den Rettungsdienst.',
        ],
      },
    ],
    warnung:
      'Rufen Sie sofort den Notruf 112 bei schwerer Atemnot, Einziehungen am Brustkorb, bläulichen Lippen, wenn das Kind apathisch wird oder wenn es plötzlich hohes Fieber hat, stark speichelt und nicht mehr schlucken mag.',
  },
  {
    id: 'heiserkeit',
    name: 'Heiserkeit und Kehlkopfentzündung',
    zusatz: 'Laryngitis',
    gebiet: 'infekte',
    suche:
      'heiserkeit heiser stimme weg stimmlos stimmverlust raue stimme kratzige stimme belegte stimme kehlkopfentzündung kehlkopfentzuendung laryngitis stimmbandentzündung stimmbänder stimmbaender stimmlippen räuspern raeuspern flüstern fluestern stimmschonung stimmruhe lehrer sänger saenger rauchen reflux sodbrennen asthmaspray kortisonspray stimmlippenknötchen knoetchen polyp stimmbandlähmung laehmung kehlkopfkrebs kehlkopfspiegelung laryngoskopie hno logopädie logopaedie dysphonie drei wochen',
    was: [
      'Die Stimme entsteht im Kehlkopf: Zwei Stimmlippen, oft Stimmbänder genannt, schwingen im Luftstrom. Sind sie entzündet und geschwollen, schwingen sie nicht mehr frei.',
      'Die Stimme klingt dann rau, belegt oder bleibt ganz weg. Dazu kommen oft Kratzen im Hals, Räusperzwang und Reizhusten.',
      'Eine akute Kehlkopfentzündung gehört meist zu einer Erkältung und bessert sich in ein bis zwei Wochen von selbst.',
      'Hält die Heiserkeit länger als drei Wochen an, sollte der Kehlkopf angesehen werden.',
    ],
    ursachen: [
      'Am häufigsten sind Erkältungsviren die Ursache. Bakterien sind selten beteiligt.',
      'Auch Überlastung reizt die Stimmlippen: langes, lautes Sprechen, Schreien, Singen oder ständiges Räuspern.',
      'Rauchen, Alkohol, trockene oder staubige Luft und aufsteigende Magensäure können den Kehlkopf dauerhaft reizen. Kortison-Sprays gegen Asthma machen manchmal ebenfalls heiser.',
      'Seltener stecken Knötchen oder Polypen an den Stimmlippen, eine Lähmung einer Stimmlippe oder ein Tumor dahinter. Wer raucht, hat ein höheres Risiko für Kehlkopfkrebs.',
    ],
    behandlung: [
      'Bei einer akuten Kehlkopfentzündung reicht es fast immer, die Stimme zu schonen und abzuwarten. Antibiotika helfen in aller Regel nicht.',
      'Bleibt die Heiserkeit länger als drei Wochen, überweisen wir Sie zur HNO-Ärztin oder zum HNO-Arzt. Dort wird der Kehlkopf mit einem Spiegel oder einer dünnen Kamera angesehen; das dauert wenige Minuten.',
      'Die weitere Behandlung richtet sich nach der Ursache: Rauchstopp, Behandlung von Sodbrennen, ein anderes Spray oder eine andere Inhaliertechnik.',
      'Bei überlasteter Stimme oder Knötchen hilft eine Stimmtherapie in der Logopädie. Nur selten ist ein kleiner Eingriff nötig.',
    ],
    selbst: [
      'Sprechen Sie wenig und in normaler, lockerer Tonlage. Flüstern Sie nicht: Das strengt die Stimmlippen noch mehr an.',
      'Trinken Sie reichlich, am besten Wasser oder Tee. Feuchte Raumluft und Inhalieren mit Wasserdampf tun dem Kehlkopf gut.',
      'Verzichten Sie auf Rauchen und Alkohol, und räuspern Sie sich möglichst nicht. Ein Schluck Wasser oder Schlucken hilft oft genauso.',
      'Benutzen Sie ein Kortison-Spray, dann spülen Sie nach jedem Inhalieren den Mund aus.',
    ],
    bilder: { ursachen: 'heiserkeit-ursachen', behandlung: 'heiserkeit-hno', selbst: 'heiserkeit-schonen' },
    warnung:
      'Rufen Sie den Notruf 112 bei Atemnot, pfeifendem Atemgeräusch oder wenn Sie nicht mehr schlucken können. Kommen Sie zeitnah, wenn die Heiserkeit länger als drei Wochen anhält, wenn Sie Blut husten, einen Knoten am Hals tasten, Schluckbeschwerden haben, ungewollt abnehmen oder wenn die Heiserkeit nach einer Operation am Hals aufgetreten ist.',
  },
  {
    id: 'gehoergangsentzuendung',
    name: 'Gehörgangsentzündung',
    zusatz: 'Otitis externa, Badeotitis',
    gebiet: 'infekte',
    suche:
      'gehörgangsentzündung gehoergangsentzuendung gehörgang gehoergang otitis externa badeotitis schwimmerohr schwimmbad taucherohr ohrenschmerzen ohr tut weh ohrmuschel ziehen tragus druckschmerz juckreiz ohr jucken ohr läuft laeuft ausfluss eiter dumpf hören hoeren wattestäbchen wattestaebchen ohrstöpsel ohrstoepsel kopfhörer kopfhoerer hörgerät hoergeraet pseudomonas pilz ohrpilz otomykose ohrentropfen ciprofloxacin kortison essigsäure streifen tamponade ohr trocken halten föhn foehn diabetes maligne nekrotisierende furunkel',
    was: [
      'Bei einer Gehörgangsentzündung ist die Haut im äußeren Gehörgang entzündet, also zwischen Ohrmuschel und Trommelfell. Das Mittelohr dahinter ist nicht betroffen.',
      'Das Ohr schmerzt, oft stark. Typisch ist: Es tut weh, wenn Sie an der Ohrmuschel ziehen oder auf den kleinen Knorpel vor dem Gehörgang drücken.',
      'Häufig juckt das Ohr zuerst. Später kann der Gehörgang zuschwellen, es läuft Flüssigkeit heraus, und Sie hören auf dieser Seite dumpf.',
      'Mit der richtigen Behandlung heilt die Entzündung meist innerhalb von sieben bis zehn Tagen ab.',
    ],
    ursachen: [
      'Meist sind Bakterien die Ursache, seltener Pilze. Sie dringen ein, wenn die dünne Haut im Gehörgang aufgeweicht oder verletzt ist.',
      'Häufiger Auslöser ist Wasser, das im Ohr stehen bleibt, etwa nach Schwimmen, Tauchen oder Duschen. Daher der Name Badeotitis.',
      'Wattestäbchen und Kratzen im Ohr verletzen die Haut und entfernen das schützende Ohrenschmalz.',
      'Auch Ohrstöpsel, Kopfhörer im Ohr und Hörgeräte halten den Gehörgang feucht. Menschen mit Ekzem, Schuppenflechte oder Diabetes sind anfälliger.',
    ],
    behandlung: [
      'Zuerst wird der Gehörgang angesehen und, wenn nötig, vorsichtig gereinigt. Erst dann kommen die Tropfen überall hin.',
      'Behandelt wird mit Ohrentropfen, die Keime abtöten, oft kombiniert mit Kortison gegen Schwellung und Juckreiz. Meist tropfen Sie etwa eine Woche lang.',
      'Gegen die Schmerzen helfen in den ersten Tagen Schmerzmittel wie Ibuprofen oder Paracetamol.',
      'Ist der Gehörgang stark zugeschwollen, legt die HNO-Praxis einen getränkten Streifen ein. Antibiotika als Tabletten sind nur selten nötig.',
    ],
    selbst: [
      'Zum Tropfen legen Sie sich auf die Seite, das kranke Ohr nach oben. Bleiben Sie danach einige Minuten so liegen, damit die Tropfen einwirken.',
      'Halten Sie das Ohr trocken, bis es abgeheilt ist: nicht schwimmen, und beim Duschen und Haarewaschen kein Wasser hineinlaufen lassen.',
      'Lassen Sie Wattestäbchen, Finger und Ohrstöpsel aus dem Gehörgang. Ein Hörgerät tragen Sie auf dieser Seite möglichst wenig.',
      'Zum Vorbeugen: Nach dem Baden den Kopf zur Seite neigen, damit das Wasser abläuft, und die Ohrmuschel abtrocknen.',
    ],
    bilder: { ursachen: 'gehoergangsentzuendung-ursachen', behandlung: 'gehoergangsentzuendung-tropfen', selbst: 'gehoergangsentzuendung-tropfen' },
    warnung:
      'Kommen Sie am selben Tag, wenn Sie Fieber bekommen, die Ohrmuschel oder die Haut hinter dem Ohr rot wird und anschwillt, eine Gesichtshälfte herabhängt oder die Schmerzen trotz Behandlung nach zwei bis drei Tagen nicht nachlassen. Haben Sie Diabetes oder eine Abwehrschwäche, zeigen Sie starke Ohrenschmerzen bitte immer gleich.',
  },
];
