import type { Krankheit } from './typen';

// Nerven und Gefäße: Gesichtslähmung (idiopathische Fazialisparese), Parkinson, Epilepsie
// und Raynaud-Syndrom.
//
// - Fazialisparese: vier feste Seiten, Schwerpunkt Abgrenzung zum Schlaganfall (Stirn!),
//   frühes Kortison und Schutz des Auges. Orientiert an der S2k-Leitlinie „Therapie der
//   idiopathischen Fazialisparese“ (DGN/AWMF).
// - Parkinson: sechs frei benannte Seiten (Krankheit, Zeichen, frühe Zeichen, Medikamente,
//   Therapien, Selbst tun). Orientiert an der S2k-Leitlinie „Parkinson-Krankheit“ (DGN/AWMF).
// - Epilepsie: sechs frei benannte Seiten, die letzte ist „Erste Hilfe beim Anfall“, damit die
//   Warnung (wann 112) direkt darunter steht. Orientiert an der S2k-Leitlinie „Erster
//   epileptischer Anfall und Epilepsien im Erwachsenenalter“ (DGN/AWMF) und den
//   Begutachtungsleitlinien zur Kraftfahreignung (BASt).
// - Raynaud: vier feste Seiten, primär (harmlos) gegen sekundär (abklären). Orientiert an der
//   AWMF-Leitlinie zum Raynaud-Phänomen (Deutsche Gesellschaft für Angiologie).

export const NERVEN: Krankheit[] = [
  {
    id: 'fazialisparese',
    name: 'Gesichtslähmung',
    zusatz: 'Fazialisparese',
    gebiet: 'kopf',
    suche:
      'fazialisparese facialisparese fazialis facialis gesichtslähmung gesichtslaehmung gesichtsnerv gesichtsnervenlähmung idiopathisch bell bells palsy hängender mundwinkel haengender mundwinkel auge schließt nicht lidschluss stirnrunzeln mimik borreliose borrelien zecke zeckenstich lyme neuroborreliose herpes zoster oticus ramsay hunt gürtelrose ohr kortison prednisolon tränenersatz augensalbe uhrglasverband schlaganfall halbseitig gesichtsübungen',
    was: [
      'Bei einer Gesichtslähmung arbeitet der Gesichtsnerv einer Seite nicht mehr. Er steuert die Muskeln für Mimik, Lidschluss und Mund.',
      'Plötzlich, oft über Nacht, hängt eine Gesichtshälfte. Das Auge schließt nicht mehr ganz, der Mundwinkel hängt, beim Trinken läuft etwas heraus.',
      'Typisch: Auch die Stirn lässt sich auf dieser Seite nicht mehr runzeln. Manche spüren Schmerzen hinter dem Ohr, schmecken weniger oder hören Geräusche lauter.',
      'Die Gesichtslähmung ist unangenehm, aber meist nicht gefährlich. Ein Schlaganfall muss trotzdem sicher ausgeschlossen werden.',
    ],
    ursachen: [
      'Meist findet sich keine Ursache. Vermutlich schwillt der Nerv in seinem engen Knochenkanal am Ohr an und wird dort abgedrückt.',
      'Seltener stecken Borrelien nach einem Zeckenstich dahinter oder eine Gürtelrose am Ohr mit Bläschen und starken Ohrenschmerzen.',
      'Beim Schlaganfall hängt meist nur die untere Gesichtshälfte, die Stirn bewegt sich noch. Oft kommen ein schwacher Arm oder Bein oder Sprachstörungen dazu.',
      'Sind Sie unsicher, ob es ein Schlaganfall ist, rufen Sie sofort 112.',
    ],
    behandlung: [
      'Kortison wirkt am besten, wenn es früh beginnt, möglichst innerhalb von drei Tagen. Sie nehmen meist zehn Tage lang Prednisolon-Tabletten.',
      'Das Auge muss geschützt werden, weil es austrocknet: tagsüber Tränenersatz-Tropfen, nachts Augensalbe und ein Uhrglasverband.',
      'Wir untersuchen Ohr und Gesicht und klären Borrelien oder Gürtelrose ab. Dann gibt es Antibiotika oder Virusmittel, oft überweisen wir zur Neurologie.',
      'Die Lähmung bildet sich bei den meisten über Wochen bis Monate ganz oder fast ganz zurück.',
    ],
    selbst: [
      'Schützen Sie das Auge: Tropfen oft nehmen, nachts Salbe und Uhrglasverband, draußen eine Brille gegen Wind und Staub.',
      'Üben Sie vor dem Spiegel: Stirn runzeln, Augen schließen, lächeln, Backen aufblasen – mehrmals täglich, ohne Kraft.',
      'Essen Sie langsam und auf der gesunden Seite. Nach dem Essen den Mund ausspülen.',
      'Haben Sie Geduld. Die Rückkehr der Bewegung dauert oft Wochen.',
    ],
    bilder: {
      ursachen: 'fazialisparese-schlaganfall',
      behandlung: 'fazialisparese-behandlung',
      selbst: 'fazialisparese-uebungen',
    },
    warnung:
      'Sofort 112 bei Schwäche von Arm oder Bein, Sprachstörung, Doppelbildern oder starkem Schwindel. Bitte rasch kommen bei einem roten, schmerzenden Auge, Bläschen am Ohr oder wenn es nach drei Wochen nicht besser wird.',
  },

  {
    id: 'parkinson',
    name: 'Parkinson',
    zusatz: 'Morbus Parkinson',
    gebiet: 'kopf',
    suche:
      'parkinson morbus parkinson parkinson-krankheit parkinsonsyndrom schüttellähmung schuettellaehmung zittern tremor ruhetremor rigor steifheit akinese bradykinese verlangsamung kleinschrittig gang trippeln freezing schrift mikrographie leise stimme riechstörung riechen rem-schlaf traumschlaf verstopfung depression dopamin substantia nigra levodopa l-dopa dopaminagonist pramipexol ropinirol rotigotin mao-b rasagilin safinamid tiefe hirnstimulation neurologe physiotherapie ergotherapie logopädie sturz metoclopramid haloperidol',
    seiten: [
      {
        id: 'was',
        titel: 'Was ist Parkinson?',
        kurz: 'Parkinson',
        saetze: [
          'Bei Parkinson gehen langsam Nervenzellen im Gehirn zugrunde, die den Botenstoff Dopamin bilden. Sie liegen tief im Hirnstamm, in der „schwarzen Substanz“.',
          'Dopamin brauchen wir, damit Bewegungen flüssig und ohne Nachdenken ablaufen. Fehlt es, wird alles langsamer und mühsamer.',
          'Parkinson beginnt meist nach dem sechzigsten Lebensjahr und schreitet über viele Jahre langsam fort.',
          'Heilen kann man es bisher nicht. Aber es lässt sich gut behandeln, und viele leben lange selbstständig.',
        ],
      },
      {
        id: 'zeichen',
        titel: 'Woran merkt man Parkinson?',
        kurz: 'Zeichen',
        bild: 'parkinson-zeichen',
        saetze: [
          'Die Hand zittert in Ruhe, oft erst auf einer Seite. Bei Bewegung wird das Zittern weniger.',
          'Bewegungen werden langsam und klein: Die Schritte trippeln, die Arme schwingen kaum mit, die Schrift wird zum Zeilenende immer kleiner.',
          'Die Muskeln sind steif, das Gesicht zeigt weniger Mimik, die Stimme wird leise und monoton.',
          'Später wird das Gleichgewicht unsicher, das Risiko zu stürzen steigt.',
        ],
      },
      {
        id: 'frueh',
        titel: 'Frühe Zeichen',
        kurz: 'Früh',
        saetze: [
          'Manche Zeichen kommen schon Jahre vor dem Zittern: Viele riechen schlechter, ohne es zu merken.',
          'Typisch ist ein unruhiger Traumschlaf: Man spricht, schlägt oder tritt im Schlaf, als würde man den Traum ausleben.',
          'Häufig sind auch Verstopfung, Niedergeschlagenheit und Ängste.',
          'Diese Zeichen allein bedeuten noch keinen Parkinson. Sprechen Sie uns an, wenn mehrere zusammenkommen.',
        ],
      },
      {
        id: 'medikamente',
        titel: 'Medikamente',
        kurz: 'Medikamente',
        bild: 'parkinson-medikamente',
        saetze: [
          'Die Diagnose stellt die Neurologin oder der Neurologe, vor allem durch Untersuchung und das Ansprechen auf Medikamente.',
          'Levodopa ersetzt das fehlende Dopamin und wirkt am stärksten. Dazu kommen andere Mittel, etwa Dopamin-Agonisten oder MAO-B-Hemmer.',
          'Nehmen Sie die Tabletten pünktlich nach Plan. Levodopa am besten eine halbe Stunde vor dem Essen, weil Eiweiß die Aufnahme bremst.',
          'Setzen Sie Parkinson-Mittel nie plötzlich ab. Später kann ein Gerät mit Pumpe oder eine Hirnstimulation helfen.',
        ],
      },
      {
        id: 'therapien',
        titel: 'Üben hilft',
        kurz: 'Therapien',
        saetze: [
          'Physiotherapie trainiert Gang, Gleichgewicht und Beweglichkeit und senkt das Sturzrisiko.',
          'Ergotherapie übt Handgriffe im Alltag, etwa Anziehen, Schreiben und Essen.',
          'Logopädie hilft, wieder laut und deutlich zu sprechen und sicher zu schlucken.',
          'Wir verordnen diese Therapien auf Rezept, auch dauerhaft.',
        ],
      },
      {
        id: 'selbst',
        titel: 'Das können Sie selbst tun',
        kurz: 'Selbst tun',
        saetze: [
          'Bewegen Sie sich jeden Tag: Gehen, Radfahren, Tanzen oder Tai-Chi halten länger beweglich.',
          'Machen Sie die Wohnung sicher: Teppiche weg, Licht in der Nacht, Haltegriffe im Bad.',
          'Tragen Sie Ihren Medikamentenplan immer bei sich.',
          'Manche Mittel verschlechtern Parkinson, etwa Metoclopramid gegen Übelkeit oder Haloperidol. Weisen Sie jeden Arzt auf Ihren Parkinson hin.',
        ],
      },
    ],
    warnung:
      'Bitte sofort melden bei Fieber mit starker Steifheit, plötzlicher Unbeweglichkeit, Verwirrtheit oder Trugbildern, Problemen beim Schlucken oder nach einem Sturz.',
  },

  {
    id: 'epilepsie',
    name: 'Epilepsie',
    zusatz: 'Krampfanfälle',
    gebiet: 'kopf',
    suche:
      'epilepsie epileptisch anfall krampfanfall krampf krämpfe kraempfe grand mal petit mal absence fokaler anfall generalisierter anfall tonisch-klonisch zuckungen bewusstlos zungenbiss erster anfall eeg mrt antiepileptika anfallssuppressiva antikonvulsiva levetiracetam lamotrigin valproat valproinsäure lacosamid notfallmedikament midazolam status epilepticus erste hilfe stabile seitenlage autofahren fahreignung führerschein schwangerschaft folsäure schlafmangel alkohol flackerlicht fotosensibel',
    seiten: [
      {
        id: 'was',
        titel: 'Was ist ein Anfall?',
        kurz: 'Anfall',
        saetze: [
          'Bei einem epileptischen Anfall feuern Nervenzellen im Gehirn plötzlich alle gleichzeitig – wie ein Gewitter. Nach Sekunden bis wenigen Minuten ist es meist vorbei.',
          'Je nachdem, wo das Gewitter stattfindet, zuckt ein Arm, man ist kurz abwesend oder man stürzt bewusstlos und krampft am ganzen Körper.',
          'Viele Menschen haben einmal im Leben einen einzelnen Anfall. Von Epilepsie spricht man erst, wenn Anfälle wiederkommen können.',
          'Epilepsie ist häufig und gut behandelbar. Die meisten werden mit Medikamenten anfallsfrei.',
        ],
      },
      {
        id: 'arten',
        titel: 'Anfallsarten',
        kurz: 'Anfallsarten',
        saetze: [
          'Beim fokalen Anfall ist nur ein Teil des Gehirns betroffen. Dann zuckt zum Beispiel eine Hand, es kribbelt, oder man nestelt und schmatzt, ohne es zu merken.',
          'Beim generalisierten Anfall ist das ganze Gehirn beteiligt. Typisch ist der große Anfall: Bewusstlosigkeit, Steifwerden, dann rhythmische Zuckungen.',
          'Bei Absencen, vor allem bei Kindern, ist man nur wenige Sekunden „weg“ und starrt vor sich hin.',
          'Ein fokaler Anfall kann sich auf das ganze Gehirn ausbreiten.',
        ],
      },
      {
        id: 'abklaerung',
        titel: 'Nach dem ersten Anfall',
        kurz: 'Abklärung',
        saetze: [
          'Ein erster Anfall wird immer im Krankenhaus oder bei der Neurologie abgeklärt.',
          'Dazu gehören eine Hirnstrommessung (EEG), ein MRT vom Kopf und Blutwerte.',
          'Manchmal hat ein Anfall einen klaren Auslöser, etwa Alkoholentzug, sehr niedrigen Blutzucker oder Fieber. Dann ist es keine Epilepsie.',
          'Wichtig sind Ihre Beobachtungen: Was haben Angehörige gesehen? Ein Handyvideo hilft sehr.',
        ],
      },
      {
        id: 'behandlung',
        titel: 'Behandlung und Auslöser',
        kurz: 'Behandlung',
        bild: 'epilepsie-ausloeser',
        saetze: [
          'Medikamente gegen Anfälle, etwa Levetiracetam oder Lamotrigin, beruhigen die Nervenzellen. Sie wirken nur, wenn Sie sie regelmäßig nehmen.',
          'Nicht eigenmächtig absetzen: Das kann schwere Anfälle auslösen.',
          'Typische Auslöser sind Schlafmangel, Alkohol und vergessene Tabletten. Nur bei wenigen löst Flackerlicht einen Anfall aus.',
          'Manche bekommen ein Notfallmedikament für die Wangentasche. Angehörige lernen, wann sie es geben.',
        ],
      },
      {
        id: 'alltag',
        titel: 'Alltag mit Epilepsie',
        kurz: 'Alltag',
        saetze: [
          'Nach einem Anfall dürfen Sie eine Zeit lang nicht Auto fahren, meist mehrere Monate. Wie lange, sagt Ihnen die Neurologin oder der Neurologe.',
          'Baden und schwimmen Sie nicht allein, duschen ist sicherer als baden. Vorsicht auf Leitern und an Maschinen.',
          'Planen Sie eine Schwangerschaft mit der Neurologie. Valproat schadet dem Ungeborenen stark und wird nur in Ausnahmefällen gegeben.',
          'Ein Anfallskalender hilft, Auslöser und Wirkung der Tabletten zu erkennen.',
        ],
      },
      {
        id: 'erste-hilfe',
        titel: 'Erste Hilfe beim Anfall',
        kurz: 'Erste Hilfe',
        bild: 'epilepsie-erste-hilfe',
        saetze: [
          'Ruhe bewahren und auf die Uhr schauen.',
          'Vor Verletzungen schützen: Kopf polstern, Gegenstände wegräumen.',
          'Nichts in den Mund stecken und nicht festhalten.',
          'Danach in die stabile Seitenlage bringen und dabeibleiben, bis die Person wieder wach ist.',
        ],
      },
    ],
    warnung:
      'Sofort 112, wenn der Anfall länger als fünf Minuten dauert, Anfälle direkt hintereinander kommen, die Person nicht wieder aufwacht, sich verletzt hat oder es der erste Anfall ist.',
  },

  {
    id: 'raynaud',
    name: 'Raynaud-Syndrom',
    zusatz: 'Weißfingerkrankheit',
    gebiet: 'herz',
    suche:
      'raynaud raynaud-syndrom raynaud-phänomen raynaud-phaenomen weißfinger weissfinger weißfingerkrankheit leichenfinger kalte finger weiße finger blaue finger durchblutungsstörung finger gefäßkrampf vasospasmus kälte stress sklerodermie systemische sklerose kollagenose lupus rheuma ana kapillarmikroskopie betablocker vibration presslufthammer nifedipin amlodipin kalziumantagonist handschuhe taschenwärmer rauchen fingerkuppe geschwür',
    was: [
      'Beim Raynaud-Syndrom verkrampfen sich die kleinen Blutgefäße der Finger anfallsartig, meist bei Kälte oder Aufregung.',
      'Die Finger werden erst weiß, weil kein Blut mehr ankommt, dann blau, und beim Aufwärmen rot. Das kribbelt, schmerzt oder fühlt sich taub an.',
      'Ein Anfall dauert Minuten bis etwa eine halbe Stunde. Manchmal sind auch Zehen, Nase oder Ohren betroffen.',
      'Meist ist es harmlos und lästig. Wichtig ist, ob eine andere Krankheit dahintersteckt.',
    ],
    ursachen: [
      'Beim primären Raynaud gibt es keine andere Krankheit. Er beginnt oft in jungen Jahren, betrifft vor allem Frauen und beide Hände gleich.',
      'Beim sekundären Raynaud steckt etwas dahinter: rheumatische Krankheiten wie Sklerodermie oder Lupus, Medikamente wie Betablocker, oder jahrelange Arbeit mit vibrierenden Geräten.',
      'Hinweise darauf sind ein Beginn erst im höheren Alter, nur eine Hand, offene Stellen an den Fingerkuppen oder Gelenkschmerzen.',
      'Wir untersuchen Blutwerte, etwa Rheuma-Antikörper. Bei Verdacht schaut die Fachärztin mit einem Mikroskop auf die kleinsten Gefäße am Nagelfalz.',
    ],
    behandlung: [
      'Meist reicht es, Kälte zu meiden und die Hände warm zu halten.',
      'Bei häufigen, starken Anfällen helfen Tabletten, die die Gefäße weit stellen, etwa Nifedipin oder Amlodipin, vor allem im Winter.',
      'Wir prüfen Ihre Medikamente, ob eines die Anfälle fördert.',
      'Beim sekundären Raynaud behandelt die Fachärztin oder der Facharzt auch die Grunderkrankung. Bei offenen Stellen gibt es stärkere Mittel.',
    ],
    selbst: [
      'Halten Sie den ganzen Körper warm, nicht nur die Hände: Handschuhe, Mütze, Schichten.',
      'Taschenwärmer helfen unterwegs. Vor dem Griff ins Tiefkühlfach Handschuhe anziehen.',
      'Hören Sie mit dem Rauchen auf, es verengt die Gefäße.',
      'Im Anfall: Hände unter lauwarmes Wasser halten oder in die Achseln stecken.',
    ],
    bilder: {
      ursachen: 'raynaud-ursachen',
      selbst: 'raynaud-selbst',
    },
    warnung:
      'Bitte rasch kommen bei offenen Stellen oder schwarzen Flecken an den Fingerkuppen, wenn ein Finger dauerhaft weiß oder blau bleibt, oder wenn nur eine Hand betroffen ist.',
  },
];
