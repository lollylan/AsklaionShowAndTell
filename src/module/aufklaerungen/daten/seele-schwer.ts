import type { Krankheit } from './typen';

// Schwerere seelische Erkrankungen aus hausärztlicher Sicht: erkennen, überweisen, begleiten.
//   - Zwangsstörung: Kreislauf aus Zwangsgedanke, Anspannung und Zwangshandlung; Verhaltenstherapie
//     mit Exposition als erste Wahl, SSRI als Ergänzung (S3-Leitlinie Zwangsstörungen,
//     AWMF 038-017, und die Patientenleitlinie dazu).
//   - Bipolare Störung: Hoch- und Tiefphasen, Vorbeugung mit Stimmungsstabilisierer, Rhythmus und
//     Frühwarnzeichen (S3-Leitlinie Bipolare Störungen, AWMF 038-019; gesund.bund.de).
//   - Psychose einschließlich Schizophrenie: entstigmatisierend erklärt, Vorboten, Verletzlichkeit
//     und Stress, Bausteine der Behandlung, Krisenplan (S3-Leitlinie Schizophrenie, AWMF 038-009;
//     gesund.bund.de).
// Bewusst ohne Fotos. Jede Warnung nennt Notruf und Telefonseelsorge.

export const SEELE_SCHWER: Krankheit[] = [
  {
    id: 'zwangsstoerung',
    name: 'Zwangsstörung',
    zusatz: 'Zwangsgedanken und Zwangshandlungen',
    gebiet: 'kopf',
    suche:
      'zwang zwänge zwaenge zwangsstörung zwangsstoerung zwangserkrankung zwangsgedanken zwangshandlungen zwangsneurose ocd waschzwang kontrollzwang putzzwang ordnungszwang zählzwang zaehlzwang wiederholen grübelzwang händewaschen haende waschen herd kontrollieren tür abschließen aufdringliche gedanken exposition reaktionsmanagement reaktionsverhinderung verhaltenstherapie kvt ssri sertralin fluoxetin paroxetin escitalopram fluvoxamin clomipramin angehörige angehoerige',
    bilder: { behandlung: 'zwangsstoerung-behandlung', selbst: 'zwangsstoerung-selbst' },
    was: [
      'Bei einer Zwangsstörung drängen sich immer wieder Gedanken auf, die Sie nicht wollen, oder Sie müssen bestimmte Handlungen ständig wiederholen. Beides kostet viel Zeit und Kraft.',
      'Zwangsgedanken drehen sich oft um Schmutz und Ansteckung, um mögliche Fehler oder darum, jemandem etwas anzutun. Sie machen Angst oder Ekel, gerade weil sie nicht zu Ihnen passen. Ein Zwangsgedanke ist kein Wunsch und keine Absicht.',
      'Zwangshandlungen sollen die Anspannung beruhigen: waschen, kontrollieren, zählen, ordnen oder im Kopf etwas wiederholen. Die Erleichterung hält nur kurz, dann geht es von vorn los.',
      'Die meisten Betroffenen wissen, dass das übertrieben ist, und schämen sich. Dabei ist die Zwangsstörung häufig: Etwa ein bis drei von hundert Menschen sind betroffen.',
    ],
    ursachen: [
      'Eine einzelne Ursache gibt es nicht. Veranlagung, Erfahrungen und Belastungen wirken zusammen.',
      'Im Gehirn melden bestimmte Regelkreise zu oft Gefahr. Das beruhigende Gefühl, dass etwas erledigt ist, stellt sich nicht ein.',
      'Der Zwang hält sich selbst am Leben: Jede Zwangshandlung nimmt kurz die Angst, und das Gehirn lernt, dass nur sie hilft. So wird der Kreis immer enger.',
      'Oft beginnt es schon in der Jugend oder im jungen Erwachsenenalter. Viele warten aus Scham sechs bis neun Jahre, bis sie Hilfe suchen. Je früher die Behandlung beginnt, desto besser.',
    ],
    behandlung: [
      'Am besten wirkt eine Verhaltenstherapie mit Übungen: Sie stellen sich Schritt für Schritt der Situation, die den Zwang auslöst, und lassen die Zwangshandlung weg.',
      'Dabei erleben Sie, dass die Anspannung von selbst nachlässt. Mit jeder Wiederholung wird sie schwächer.',
      'Medikamente können dazukommen, wenn die Therapie allein nicht reicht, nicht möglich ist oder Sie auf einen Platz warten. Eingesetzt werden bestimmte Antidepressiva, sogenannte SSRI.',
      'Sie wirken frühestens nach vier Wochen, deutlicher meist nach sechs bis acht. Bei guter Wirkung nehmen Sie sie ein bis zwei Jahre weiter und setzen sie dann sehr langsam ab, nie auf eigene Faust.',
    ],
    selbst: [
      'Sprechen Sie mit uns darüber. Wir kennen solche Gedanken, Sie müssen sich nicht schämen. Wir helfen Ihnen, einen Therapieplatz zu finden.',
      'Üben Sie zwischen den Therapiestunden weiter, regelmäßig und in kleinen Schritten vom Leichten zum Schweren. Rückschläge gehören dazu.',
      'Für Angehörige: Machen Sie bei den Zwängen nicht mit, kontrollieren Sie nicht mit und beruhigen Sie nicht immer wieder. Das ist gut gemeint, hält den Zwang aber am Leben. Besprechen Sie gemeinsam, was stattdessen hilft.',
      'Selbsthilfegruppen und gute Ratgeber können die Therapie unterstützen.',
    ],
    warnung:
      'Sprechen Sie uns bald an, wenn die Zwänge mehrere Stunden am Tag kosten, Sie kaum noch aus dem Haus kommen oder die Haut vom Waschen wund ist. Wenn Sie nicht mehr weiterwissen oder daran denken, sich etwas anzutun: Rund um die Uhr hilft die Telefonseelsorge 0800 111 0 111, im Notfall die 112.',
  },
  {
    id: 'bipolare-stoerung',
    name: 'Bipolare Störung',
    zusatz: 'manisch-depressive Erkrankung',
    gebiet: 'kopf',
    suche:
      'bipolar bipolare störung stoerung manisch depressiv manisch-depressiv manie manisch hypomanie hypomanisch hochphase tiefphase stimmungsschwankungen stimmungshoch himmelhoch jauchzend zu tode betrübt phasenprophylaxe stimmungsstabilisierer lithium lithiumspiegel valproat valproinsäure lamotrigin quetiapin aripiprazol olanzapin rapid cycling gemischte episode zyklothymie stimmungstagebuch frühwarnzeichen fruehwarnzeichen krisenplan schlafmangel',
    bilder: { behandlung: 'bipolare-stoerung-behandlung', selbst: 'bipolare-stoerung-selbst' },
    was: [
      'Bei einer bipolaren Störung schwankt die Stimmung weit über das normale Maß hinaus: Es gibt Phasen mit krankhaftem Hoch und Phasen mit tiefer Depression. Dazwischen liegen oft lange, ausgeglichene Zeiten.',
      'In der Manie sind Sie über Tage aufgedreht oder gereizt, brauchen kaum Schlaf, reden und planen viel und überschätzen sich. Viele geben zu viel Geld aus oder treffen Entscheidungen, die sie später bereuen.',
      'Eine leichtere Form heißt Hypomanie. Sie fühlt sich oft gut an und wird deshalb leicht übersehen.',
      'Zum Arzt gehen die meisten in der depressiven Phase. Deshalb wird die Krankheit anfangs oft für eine Depression gehalten, und bis zur richtigen Diagnose vergehen häufig fünf bis zehn Jahre.',
    ],
    ursachen: [
      'Etwa zwei von hundert Menschen sind betroffen. Meist beginnt die Krankheit vor dem 25. Lebensjahr.',
      'Die Veranlagung liegt oft in der Familie. Eine Phase wird häufig durch Stress, einschneidende Ereignisse, Schlafmangel, Alkohol oder Drogen angestoßen.',
      'Auch Antidepressiva allein können ein Hoch auslösen. Erzählen Sie uns deshalb von früheren Hochphasen, auch wenn sie angenehm waren.',
      'Ohne Behandlung kehren die Phasen meist wieder. In der Depression und wenn Hoch und Tief sich mischen, können Suizidgedanken auftreten. Das nehmen wir sehr ernst.',
    ],
    behandlung: [
      'Die Behandlung leitet eine Fachärztin oder ein Facharzt für Psychiatrie; wir überweisen Sie und begleiten Sie weiter. In einer schweren Phase ist manchmal die Klinik der sicherste Ort.',
      'In der akuten Phase bremsen Medikamente das Hoch oder lindern die Depression. Schulungen und Psychotherapie helfen, die Krankheit zu verstehen und Rückfällen vorzubeugen.',
      'Zur Vorbeugung nehmen Sie dauerhaft einen Stimmungsstabilisierer, auch wenn es Ihnen gut geht. Am besten belegt ist Lithium.',
      'Lithium braucht regelmäßige Blutkontrollen: Lithiumspiegel, Niere und Schilddrüse. Trinken Sie genug, und fragen Sie vor jedem neuen Medikament nach, auch bei Schmerzmitteln wie Ibuprofen oder Diclofenac und bei Wassertabletten.',
    ],
    selbst: [
      'Halten Sie einen festen Rhythmus: regelmäßig schlafen, essen und arbeiten. Zu wenig Schlaf kann ein Hoch anstoßen.',
      'Lernen Sie Ihre Frühwarnzeichen kennen, etwa weniger Schlaf, mehr Tatendrang, Gereiztheit oder Rückzug. Ein Stimmungstagebuch hilft dabei.',
      'Legen Sie in guten Zeiten einen Krisenplan fest: Wer darf Sie ansprechen, wen rufen Sie an, wer verwahrt im Hoch die Bankkarte? Beziehen Sie Ihre Angehörigen ein.',
      'Nehmen Sie die Medikamente weiter, auch wenn Sie sich gesund fühlen, und setzen Sie nichts allein ab. Verzichten Sie auf Alkohol und Drogen.',
    ],
    warnung:
      'Melden Sie sich gleich, wenn Sie kaum noch schlafen und sich trotzdem voller Energie fühlen oder wenn die Stimmung stark absackt. Unter Lithium: Zittern, Erbrechen, Durchfall, Schwindel oder Benommenheit sofort abklären lassen. Wenn Sie daran denken, sich etwas anzutun: Rund um die Uhr hilft die Telefonseelsorge 0800 111 0 111, im Notfall die 112.',
  },
  {
    id: 'psychose',
    name: 'Psychose',
    zusatz: 'auch Schizophrenie',
    gebiet: 'kopf',
    suche:
      'psychose psychotisch schizophrenie schizophren wahn wahnvorstellungen verfolgungswahn stimmen hören hoeren halluzinationen paranoid paranoia beobachtet verfolgt gesteuert realitätsverlust realitaetsverlust ersterkrankung prodrom vorboten frühwarnzeichen fruehwarnzeichen negativsymptome antipsychotika neuroleptika risperidon olanzapin aripiprazol quetiapin clozapin depot depotspritze cannabis drogenpsychose kiffen krisenplan behandlungsvereinbarung angehörige angehoerige sozialpsychiatrischer dienst gespaltene persönlichkeit',
    seiten: [
      {
        id: 'was',
        titel: 'Was ist eine Psychose?',
        kurz: 'Psychose',
        saetze: [
          'In einer Psychose verändert sich, wie Sie die Wirklichkeit erleben. Das Gehirn sortiert Eindrücke nicht mehr richtig: Unwichtiges wirkt plötzlich bedeutsam oder bedrohlich.',
          'Viele hören Stimmen, die sonst niemand hört, oder fühlen sich beobachtet, verfolgt oder von außen gesteuert. Für die Betroffenen ist das echt und oft sehr beängstigend.',
          'Die Schizophrenie ist eine Erkrankung, bei der solche Phasen auftreten. Mit einer gespaltenen Persönlichkeit hat sie nichts zu tun.',
          'Eine Psychose ist eine Krankheit des Gehirns, keine Charakterschwäche. Sie ist behandelbar. Menschen mit Psychose sind in aller Regel nicht gefährlich; sie haben vor allem selbst Angst.',
        ],
      },
      {
        id: 'anzeichen',
        titel: 'Frühe Zeichen und Verlauf',
        kurz: 'Anzeichen',
        bild: 'psychose-verlauf',
        saetze: [
          'Oft kündigt sich eine Psychose über Wochen oder Monate an: Schlafstörungen, Unruhe, Misstrauen, Rückzug von Freunden, Konzentrationsprobleme, ein Leistungsknick in Schule oder Beruf.',
          'In der akuten Phase kommen Stimmen, feste Überzeugungen, die andere nicht teilen, und sprunghaftes Denken dazu. Vielen fehlt dann das Gefühl, krank zu sein.',
          'Danach können Antrieb, Freude und Konzentration noch länger gedämpft sein. Das gehört zur Krankheit und ist keine Faulheit.',
          'Der Verlauf ist sehr verschieden. Bei etwa jedem Vierten bleibt es bei einer einzigen akuten Phase, andere erleben Rückfälle. Je früher behandelt wird, desto besser sind die Aussichten.',
        ],
      },
      {
        id: 'ursachen',
        titel: 'Wie entsteht eine Psychose?',
        kurz: 'Ursachen',
        bild: 'psychose-ursachen',
        saetze: [
          'Meist kommen Veranlagung und Belastung zusammen. Manche Menschen sind von Natur aus empfindlicher; dann bringt Stress das Fass leichter zum Überlaufen.',
          'Auslöser sind oft große Veränderungen im Leben, anhaltender Stress, Schlafmangel und Drogen. Vor allem Cannabis und Aufputschmittel erhöhen das Risiko.',
          'Auch körperliche Krankheiten und manche Medikamente können eine Psychose auslösen. Deshalb untersuchen wir beim ersten Mal auch den Körper, mit Blutwerten und meist einer Aufnahme vom Kopf.',
          'Niemand ist schuld an einer Psychose, weder Sie noch Ihre Familie.',
        ],
      },
      {
        id: 'behandlung',
        titel: 'So wird behandelt',
        kurz: 'Behandlung',
        bild: 'psychose-behandlung',
        saetze: [
          'Wir überweisen Sie rasch in fachärztliche Behandlung und begleiten Sie weiter. In einer schweren Krise ist die Klinik der richtige Ort.',
          'Medikamente gegen Psychosen, die Antipsychotika, dämpfen Stimmen und Ängste und schützen vor Rückfällen. Die Dosis soll so niedrig wie möglich sein; welches Mittel passt, entscheiden Sie mit.',
          'Genauso wichtig sind Gespräche und Psychotherapie, Schulungen für Sie und Ihre Familie und Hilfe bei Wohnen, Ausbildung und Arbeit.',
          'Setzen Sie die Medikamente nicht plötzlich ab, denn dann steigt das Rückfallrisiko deutlich. Stören Nebenwirkungen, sagen Sie es. Oft lässt sich etwas ändern.',
        ],
      },
      {
        id: 'selbst',
        titel: 'Das können Sie und Ihre Angehörigen tun',
        kurz: 'Selbst tun',
        bild: 'psychose-krisenplan',
        saetze: [
          'Lernen Sie Ihre persönlichen Frühwarnzeichen kennen und schreiben Sie einen Krisenplan: Woran merke ich es, was hilft mir, wen rufe ich an?',
          'Schlafen Sie regelmäßig, geben Sie dem Tag einen festen Rahmen und meiden Sie Cannabis, andere Drogen und viel Alkohol.',
          'Achten Sie auf Ihren Körper. Manche Medikamente fördern Gewichtszunahme, Zucker und Blutfette; kommen Sie deshalb zu den Kontrollen von Gewicht, Blutdruck, Blutwerten und EKG.',
          'Für Angehörige: Bleiben Sie ruhig und zugewandt, streiten Sie nicht über das, was die oder der Betroffene erlebt, und holen Sie sich selbst Unterstützung, etwa in einer Angehörigengruppe.',
        ],
      },
    ],
    warnung:
      'Holen Sie sofort Hilfe über den Notruf 112, wenn Stimmen Befehle geben, Sie sich oder andere in Gefahr sehen oder Sie daran denken, sich etwas anzutun. Rund um die Uhr hilft auch die Telefonseelsorge 0800 111 0 111. Melden Sie sich bei uns, sobald Frühwarnzeichen auftauchen, nicht erst, wenn es schlimm ist.',
  },
];
