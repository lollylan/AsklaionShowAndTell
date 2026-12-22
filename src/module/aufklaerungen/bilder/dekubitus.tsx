import { Etikett, F, Fluss, Pfeil, Unterzeile, Zeichnung, Zeiger } from './bausteine';

// Schnitt durch das Gewebe zwischen Knochen und Unterlage. Links entlastet: Die Blutgefäße
// sind offen. Rechts unter Druck: Der Knochen quetscht das Gewebe gegen die Unterlage, die
// Gefäße sind abgedrückt. In Bewegung fließt links das Blut, rechts stockt es vor der Druckstelle.

const L = 190;
const R = 530;
const BODEN = 470; // Hautoberfläche auf der Unterlage
const GEFAESSE = [330, 380, 430];

function Unterlage({ cx }: { cx: number }) {
  return (
    <g>
      <rect x={cx - 140} y={BODEN + 6} width="280" height="64" rx="10" fill={F.petrolDunkel} stroke={F.leise} strokeWidth="2" />
      {(cx === L ? [-110, 110] : [-100, -50, 0, 50, 100]).map((d) => (
        <path key={d} d={`M${cx + d - 12} ${BODEN + 56} l24 -36`} stroke={F.leise} strokeWidth="2" strokeLinecap="round" opacity="0.6" />
      ))}
    </g>
  );
}

export default function Dekubitus() {
  return (
    <Zeichnung titel="Schnitt durch das Gewebe zwischen Knochen und Unterlage. Links entlastet: Die Blutgefäße sind offen, das Blut fließt. Rechts unter Druck: Der Knochen quetscht Haut und Gewebe gegen die Unterlage, die Blutgefäße sind abgedrückt, das Gewebe bekommt keinen Sauerstoff.">
      <Etikett x={L} y={66} anker="middle">
        Entlastet
      </Etikett>
      <Unterzeile x={L} y={98} anker="middle">
        Blut fließt
      </Unterzeile>
      <Etikett x={R} y={66} anker="middle" farbe={F.kupferHell}>
        Unter Druck
      </Etikett>
      <Unterzeile x={R} y={98} anker="middle">
        Gefäße abgedrückt
      </Unterzeile>
      <path d="M360 130 L360 560" stroke={F.leise} strokeWidth="2" strokeDasharray="8 8" strokeLinecap="round" />

      {/* links: entlastet */}
      <rect x={L - 140} y="290" width="280" height={BODEN - 290} fill={F.petrol} />
      <path d={`M${L - 140} ${BODEN} L${L + 140} ${BODEN}`} stroke={F.linie} strokeWidth="4" strokeLinecap="round" />
      {GEFAESSE.map((y, i) => (
        <g key={y}>
          <path d={`M${L - 132} ${y} L${L + 132} ${y}`} stroke={F.petrolHell} strokeWidth="12" strokeLinecap="round" />
          <Fluss d={`M${L - 132} ${y} L${L + 132} ${y}`} breite={6} dauer={1.2} ab={i * 0.2} />
        </g>
      ))}
      <path d={`M${L - 80} 290 Q${L - 80} 200 ${L} 200 Q${L + 80} 200 ${L + 80} 290 Z`} fill={F.creme} stroke={F.linie} strokeWidth="4" strokeLinejoin="round" />
      <Unterlage cx={L} />

      {/* rechts: unter Druck */}
      <rect x={R - 140} y="290" width="280" height={BODEN - 290} fill={F.petrol} />
      <path d={`M${R - 70} 366 Q${R} 470 ${R + 70} 366 L${R + 56} ${BODEN} L${R - 56} ${BODEN} Z`} fill={F.kupfer} fillOpacity="0.6" />
      <path d={`M${R - 140} ${BODEN} L${R + 140} ${BODEN}`} stroke={F.linie} strokeWidth="4" strokeLinecap="round" />
      {GEFAESSE.map((y, i) => (
        <g key={y}>
          <path d={`M${R - 132} ${y} L${R - 86} ${y + (i === 2 ? 14 : 30)}`} stroke={F.petrolHell} strokeWidth="12" strokeLinecap="round" />
          <path d={`M${R + 132} ${y} L${R + 86} ${y + (i === 2 ? 14 : 30)}`} stroke={F.petrolHell} strokeWidth="12" strokeLinecap="round" />
          <Fluss d={`M${R - 132} ${y} L${R - 86} ${y + (i === 2 ? 14 : 30)}`} breite={6} dauer={3} ab={i * 0.2} />
        </g>
      ))}
      <path d={`M${R - 64} 452 L${R + 64} 452`} stroke={F.kupferHell} strokeWidth="4" strokeLinecap="round" strokeDasharray="3 10" />
      <path d={`M${R - 80} 372 Q${R - 80} 282 ${R} 282 Q${R + 80} 282 ${R + 80} 372 Q${R} 468 ${R - 80} 372 Z`} fill={F.creme} stroke={F.linie} strokeWidth="4" strokeLinejoin="round" />
      <Pfeil d={`M${R} 150 L${R} 262`} farbe={F.kupferHell} breite={9} />
      <Unterlage cx={R} />

      <Unterzeile x={L} y={254} anker="middle" farbe={F.tief}>
        Knochen
      </Unterzeile>
      <Unterzeile x={R} y={350} anker="middle" farbe={F.tief}>
        Knochen
      </Unterzeile>
      <Unterzeile x={L} y={BODEN + 46} anker="middle" farbe={F.linie}>
        Unterlage
      </Unterzeile>
      <Unterzeile x={R + 70} y={190} farbe={F.kupferHell}>
        Last
      </Unterzeile>

      <Etikett x={360} y={616} anker="middle" farbe={F.kupferHell}>
        Kein Blut, kein Sauerstoff
      </Etikett>
      <Unterzeile x={360} y={650} anker="middle">
        Haut und Gewebe sterben ab
      </Unterzeile>
      <Zeiger von={[470, 592]} nach={[R - 20, 456]} />
    </Zeichnung>
  );
}
