import { Etikett, F, Folge, Unterzeile, Zeichnung } from './bausteine';

// Tränenfilm im Schnitt, zweimal untereinander: oben gesund mit geschlossener Fettschicht,
// unten beim trockenen Auge mit lückiger Fettschicht, dünnem Wasserfilm und gereizter Hornhaut.

const X0 = 250;
const X1 = 680;
const ZELLEN = Array.from({ length: 10 }, (_, i) => X0 + 22 + i * 43);

/** Hornhaut mit Zellen und Schleimschicht darüber, Oberkante bei y. */
function Hornhaut({ y, gereizt = false }: { y: number; gereizt?: boolean }) {
  return (
    <g>
      <rect x={X0} y={y - 8} width={X1 - X0} height="8" fill={F.leise} />
      <rect x={X0} y={y} width={X1 - X0} height="60" rx="6" fill={F.petrol} />
      <g fill="none" stroke={F.petrolHell} strokeWidth="3">
        {ZELLEN.map((x) => (
          <rect key={x} x={x - 16} y={y + 12} width="32" height="36" rx="10" />
        ))}
      </g>
      {gereizt && (
        <g fill={F.kupfer}>
          {[ZELLEN[1], ZELLEN[4], ZELLEN[7]].map((x) => (
            <circle key={x} cx={x} cy={y + 6} r="6" />
          ))}
        </g>
      )}
    </g>
  );
}

const Y_OBEN = 240;
const Y_UNTEN = 520;
const DAMPF = [470, 560, 640];

/** Tränenfilm gesund und beim trockenen Auge. */
export default function TrockenesAuge() {
  return (
    <Zeichnung titel="Der Tränenfilm auf der Hornhaut im Schnitt: oben gesund mit dicker Wasserschicht unter einer geschlossenen Fettschicht; unten beim trockenen Auge ist die Fettschicht lückig, das Wasser verdunstet, der Film ist dünn und die Hornhaut gereizt">
      {/* gesund */}
      <Etikett x={X0} y={130}>
        Gesund
      </Etikett>
      <rect x={X0} y={Y_OBEN - 78} width={X1 - X0} height="12" rx="6" fill={F.creme} />
      <rect x={X0} y={Y_OBEN - 66} width={X1 - X0} height="58" fill={F.petrolHell} opacity="0.75" />
      <Hornhaut y={Y_OBEN} />
      <Unterzeile x={40} y={Y_OBEN - 64} farbe={F.linie}>
        Fettschicht
      </Unterzeile>
      <Unterzeile x={40} y={Y_OBEN - 22} farbe={F.linie}>
        Wasser
      </Unterzeile>
      <Unterzeile x={40} y={Y_OBEN + 38} farbe={F.linie}>
        Hornhaut
      </Unterzeile>

      {/* trocken */}
      <Etikett x={X0} y={392} farbe={F.kupferHell}>
        Trockenes Auge
      </Etikett>
      {[
        [X0, 90],
        [X0 + 140, 60],
        [X0 + 270, 50],
        [X1 - 50, 50],
      ].map(([x, b]) => (
        <rect key={x} x={x} y={Y_UNTEN - 32} width={b} height="12" rx="6" fill={F.creme} />
      ))}
      <rect x={X0} y={Y_UNTEN - 20} width={X1 - X0} height="12" fill={F.petrolHell} opacity="0.75" />
      <Hornhaut y={Y_UNTEN} gereizt />
      <g className="trockenes-auge-dampf" fill="none" stroke={F.kupferHell} strokeWidth="4" strokeLinecap="round">
        {DAMPF.map((x) => (
          <path key={x} d={`M${x} ${Y_UNTEN - 44} q-10 -12 0 -24 q10 -12 0 -24`} />
        ))}
      </g>
      <Folge ab={1.2}>
        <Unterzeile x={X0} y={Y_UNTEN + 110}>
          Wasser verdunstet, Hornhaut gereizt
        </Unterzeile>
      </Folge>
    </Zeichnung>
  );
}
