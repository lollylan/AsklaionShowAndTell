import { Etikett, F, Folge, Pfeil, Unterzeile, Zeichnung, Zeiger } from './bausteine';

// Umlagern: oben die Person vom Fußende her gesehen, abwechselnd leicht schräg auf einer Seite, auf
// dem Rücken und leicht schräg auf der anderen, jeweils mit einem Kissen im Rücken. Unten die
// Unterschenkel von der Seite: Kissen unter den Waden, die Ferse schwebt frei.
// In Bewegung erscheinen die drei Lagen nacheinander.

const BETT = 286;
const KOERPER = { fill: F.petrol, stroke: F.linie, strokeWidth: 4, strokeLinejoin: 'round' } as const;

/** Rumpf und Kopf vom Fußende her; neigung in Grad, negativ = linke Seite angehoben. */
function Lage({ cx, neigung }: { cx: number; neigung: number }) {
  const seite = Math.sign(neigung);
  return (
    <g>
      <rect x={cx - 100} y={BETT} width="200" height="26" rx="8" fill={F.petrolDunkel} stroke={F.leise} strokeWidth="2" />
      {seite !== 0 && (
        <path d={`M${cx + seite * 92} ${BETT - 2} L${cx + seite * 8} ${BETT - 2} L${cx + seite * 92} ${BETT - 50} Z`} fill={F.creme} stroke={F.linie} strokeWidth="4" strokeLinejoin="round" />
      )}
      <g transform={`rotate(${-neigung} ${cx - seite * 70} ${BETT})`}>
        <ellipse cx={cx} cy={BETT - 36} rx="74" ry="34" {...KOERPER} />
        <circle cx={cx} cy={BETT - 60} r="24" fill={F.petrolHell} stroke={F.linie} strokeWidth="4" />
      </g>
    </g>
  );
}

export default function DekubitusLagern() {
  return (
    <Zeichnung titel="Umlagern im Wechsel: leicht schräg auf eine Seite mit einem Kissen im Rücken, auf den Rücken, leicht schräg auf die andere Seite. Unten: ein Kissen unter den Waden, die Ferse liegt frei und berührt die Matratze nicht.">
      <Etikett x={50} y={66}>
        Regelmäßig umlagern
      </Etikett>
      <Unterzeile x={50} y={98}>
        im Wechsel, mit Kissen im Rücken
      </Unterzeile>

      <Folge ab={0.6}>
        <Lage cx={130} neigung={30} />
      </Folge>
      <Folge ab={1.8}>
        <Lage cx={360} neigung={0} />
      </Folge>
      <Folge ab={3}>
        <Lage cx={590} neigung={-30} />
      </Folge>
      <Pfeil d="M238 262 L256 262" farbe={F.leise} breite={4} />
      <Pfeil d="M468 262 L486 262" farbe={F.leise} breite={4} />
      <Unterzeile x={130} y={348} anker="middle" farbe={F.linie}>
        eine Seite
      </Unterzeile>
      <Unterzeile x={360} y={348} anker="middle" farbe={F.linie}>
        Rücken
      </Unterzeile>
      <Unterzeile x={590} y={348} anker="middle" farbe={F.linie}>
        andere Seite
      </Unterzeile>

      <path d="M50 390 L670 390" stroke={F.leise} strokeWidth="2" strokeDasharray="8 8" strokeLinecap="round" />

      {/* Unterschenkel von der Seite, Fuß rechts */}
      <rect x="50" y="622" width="620" height="30" rx="10" fill={F.petrolDunkel} stroke={F.leise} strokeWidth="2" />
      <rect x="150" y="574" width="290" height="48" rx="22" fill={F.creme} stroke={F.linie} strokeWidth="4" />
      <path d="M60 520 L470 532 L498 536 L500 470 Q520 458 536 474 L540 580 Q520 600 496 584 L470 576 L60 576 Z" {...KOERPER} />
      <path d="M486 606 L556 606" stroke={F.kupferHell} strokeWidth="4" strokeLinecap="round" strokeDasharray="3 9" />

      <Etikett x={670} y={452} anker="end" farbe={F.kupferHell}>
        Ferse liegt frei
      </Etikett>
      <Zeiger von={[610, 464]} nach={[524, 600]} />
      <Etikett x={50} y={452}>
        Kissen unter die Waden
      </Etikett>
      <Zeiger von={[250, 464]} nach={[290, 598]} />
      <Unterzeile x={360} y={692} anker="middle">
        heben und drehen, nicht über das Laken ziehen
      </Unterzeile>
    </Zeichnung>
  );
}
