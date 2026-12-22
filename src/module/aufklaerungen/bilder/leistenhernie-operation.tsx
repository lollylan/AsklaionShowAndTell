import { Etikett, F, Folge, Unterzeile, Zeichnung, Zeiger } from './bausteine';
import { Rumpf } from './leistenhernie';

// Zwei Wege der Operation nebeneinander: offen über einen Schnitt in der Leiste oder mit der
// Schlüssellochtechnik über drei kleine Schnitte. In beiden Fällen deckt ein Netz die Lücke ab;
// in Bewegung erscheint es nach den Schnitten.

function Netz() {
  return (
    <g transform="rotate(40 286 366)">
      <rect x="226" y="332" width="120" height="68" rx="12" fill={F.petrol} stroke={F.creme} strokeWidth="4" />
      <g stroke={F.creme} strokeWidth="2.5">
        {[246, 266, 286, 306, 326].map((x) => (
          <line key={x} x1={x} y1="336" x2={x} y2="396" />
        ))}
        {[349, 366, 383].map((y) => (
          <line key={y} x1="230" y1={y} x2="342" y2={y} />
        ))}
      </g>
    </g>
  );
}

function Schnitt({ x, y, lang = 16, winkel = 0 }: { x: number; y: number; lang?: number; winkel?: number }) {
  return (
    <line
      x1={x - lang}
      y1={y}
      x2={x + lang}
      y2={y}
      transform={`rotate(${winkel} ${x} ${y})`}
      stroke={F.kupferHell}
      strokeWidth="10"
      strokeLinecap="round"
    />
  );
}

export default function LeistenhernieOperation() {
  return (
    <Zeichnung titel="Zwei Operationswege beim Leistenbruch: links offen über einen Schnitt in der Leiste, rechts mit der Schlüssellochtechnik über drei kleine Schnitte. In beiden Fällen verstärkt ein Kunststoffnetz die Bauchwand über der Lücke.">
      {/* offen */}
      <g transform="translate(-36 60) scale(0.6)">
        <Rumpf />
        <Folge ab={1.4} von={0}>
          <Netz />
        </Folge>
        <Schnitt x={286} y={340} lang={52} winkel={40} />
      </g>

      {/* Schlüsselloch */}
      <g transform="translate(324 60) scale(0.6)">
        <Rumpf />
        <Folge ab={2.6} von={0}>
          <Netz />
        </Folge>
        <Schnitt x={360} y={200} />
        <Schnitt x={290} y={250} />
        <Schnitt x={430} y={250} />
      </g>

      <Etikett x={180} y={70} anker="middle">
        Offen
      </Etikett>
      <Etikett x={540} y={70} anker="middle">
        Schlüsselloch
      </Etikett>

      <Unterzeile x={180} y={470} anker="middle">
        ein Schnitt in der Leiste
      </Unterzeile>
      <Unterzeile x={540} y={470} anker="middle">
        drei kleine Schnitte
      </Unterzeile>

      <Etikett x={360} y={250} anker="middle" farbe={F.kupferHell}>
        Netz
      </Etikett>
      <Zeiger von={[324, 248]} nach={[176, 292]} />
      <Zeiger von={[396, 248]} nach={[464, 268]} />

      <Etikett x={360} y={590} anker="middle">
        Das Netz verstärkt die Bauchwand
      </Etikett>
      <Unterzeile x={360} y={624} anker="middle">
        es wächst ein und schützt vor einem Rückfall
      </Unterzeile>
    </Zeichnung>
  );
}
