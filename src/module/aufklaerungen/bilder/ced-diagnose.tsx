import { Etikett, F, Folge, KONTUR, Unterzeile, Wachsen, Zeichnung } from './bausteine';

const WELLE = 'M-130 -20 Q-104 -46 -78 -20 Q-52 -46 -26 -20 Q0 -46 26 -20 Q52 -46 78 -20 Q104 -46 130 -20';

/** Darmwand im Schnitt, um (0, 0), 260 breit; entzündet in Kupfer mit kleinen Geschwüren. */
function Wand({ entzuendet }: { entzuendet: boolean }) {
  const flaeche = `${WELLE} L130 40 L-130 40 Z`;
  return (
    <g>
      <path d={flaeche} fill={F.petrol} />
      {entzuendet && (
        <Folge ab={0.8}>
          <path d={flaeche} fill={F.kupfer} />
          <path d="M-60 -26 L-52 -4 L-44 -26 M40 -24 L48 -2 L56 -24" fill={F.tief} stroke={F.linie} strokeWidth="2.5" strokeLinejoin="round" />
        </Folge>
      )}
      <path d={WELLE} {...KONTUR} strokeWidth="3" />
      <path d="M-130 40 L130 40" {...KONTUR} strokeWidth="3" />
    </g>
  );
}

/** Messröhrchen, um die Mitte unten (0, 0): 60 breit, 220 hoch. */
function Roehrchen({ hoch }: { hoch: boolean }) {
  return (
    <g>
      <rect x="-30" y="-220" width="60" height="220" rx="14" fill={F.tief} />
      <Wachsen d={hoch ? 'M0 -8 L0 -190' : 'M0 -8 L0 -40'} farbe={hoch ? F.kupfer : F.petrolHell} breite={44} kappe="butt" dauer={hoch ? 2.4 : 1} ab={1.6} />
      <rect x="-30" y="-220" width="60" height="220" rx="14" {...KONTUR} strokeWidth="3" />
    </g>
  );
}

/** Reizdarm und CED nebeneinander: Darmwand und Calprotectin im Stuhl. */
export default function CedDiagnose() {
  return (
    <Zeichnung titel="Links Reizdarm: die Darmwand ist nicht entzündet, im Stuhltest ist wenig Calprotectin. Rechts chronisch entzündliche Darmerkrankung: die Darmwand ist entzündet mit kleinen Geschwüren, im Stuhltest ist viel Calprotectin">
      <Etikett x={190} y={70} anker="middle">
        Reizdarm
      </Etikett>
      <Unterzeile x={190} y={106} anker="middle">
        nicht entzündet
      </Unterzeile>
      <g transform="translate(190 200)">
        <Wand entzuendet={false} />
      </g>

      <Etikett x={530} y={70} anker="middle" farbe={F.kupferHell}>
        CED
      </Etikett>
      <Unterzeile x={530} y={106} anker="middle">
        entzündet
      </Unterzeile>
      <g transform="translate(530 200)">
        <Wand entzuendet />
      </g>

      <g transform="translate(190 590)">
        <Roehrchen hoch={false} />
      </g>
      <g transform="translate(530 590)">
        <Roehrchen hoch />
      </g>
      <Etikett x={360} y={470} anker="middle">
        Calprotectin
      </Etikett>
      <Unterzeile x={360} y={506} anker="middle">
        im Stuhl
      </Unterzeile>
      <Unterzeile x={190} y={640} anker="middle">
        wenig
      </Unterzeile>
      <Unterzeile x={530} y={640} anker="middle" farbe={F.kupferHell}>
        viel
      </Unterzeile>
    </Zeichnung>
  );
}
