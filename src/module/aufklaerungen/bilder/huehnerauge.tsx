import { Etikett, F, Fluss, Folge, Pfeil, Unterzeile, Zeichnung, Zeiger } from './bausteine';

// Schnitt durch eine Zehe: Oben drückt der Schuh, unten liegt der Knochen. Dazwischen hat die Haut
// eine dicke Hornplatte gebildet, deren harter Kern wie ein Dorn in die Tiefe reicht und auf die
// empfindliche Haut drückt. In Bewegung wandern Druckpunkte von oben nach unten, der Kern erscheint.

const OBEN = 250; // Hautoberfläche

export default function Huehnerauge() {
  return (
    <Zeichnung titel="Schnitt durch die Haut einer Zehe: Von oben drückt der Schuh, darunter liegt der Knochen. Dazwischen hat sich eine dicke Hornplatte gebildet. Ihr harter Kern reicht wie ein Dorn in die Tiefe und drückt auf die empfindliche Haut, das schmerzt.">
      {/* Schuh */}
      <rect x="40" y="150" width="640" height="46" rx="12" fill={F.tief} stroke={F.linie} strokeWidth="4" />
      {[250, 360, 470].map((x) => (
        <g key={x}>
          <Pfeil d={`M${x} 204 L${x} 232`} farbe={F.leise} breite={5} />
          <Fluss d={`M${x} 200 L${x} 236`} farbe={F.linie} dauer={1.2} />
        </g>
      ))}

      {/* Hautschichten */}
      <rect x="40" y={OBEN + 150} width="640" height="130" rx="10" fill={F.petrolDunkel} />
      <rect x="40" y={OBEN + 34} width="640" height="120" fill={F.petrol} />
      <rect x="40" y={OBEN} width="640" height="36" fill={F.petrolHell} />

      {/* Knochen */}
      <path d="M150 560 C150 470 250 440 360 440 C470 440 570 470 570 560 Z" fill={F.creme} stroke={F.linie} strokeWidth="4" strokeLinejoin="round" />

      {/* Hornplatte und Kern */}
      <path
        d={`M210 ${OBEN + 4} C240 ${OBEN - 22} 300 ${OBEN - 30} 360 ${OBEN - 30} C420 ${OBEN - 30} 480 ${OBEN - 22} 510 ${OBEN + 4} C480 ${OBEN + 30} 430 ${OBEN + 36} 360 ${OBEN + 36} C290 ${OBEN + 36} 240 ${OBEN + 30} 210 ${OBEN + 4} Z`}
        fill={F.kupferHell}
        stroke={F.linie}
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <Folge ab={0.8} von={0.1}>
        <path
          d={`M316 ${OBEN + 6} L404 ${OBEN + 6} C398 ${OBEN + 70} 376 ${OBEN + 128} 360 ${OBEN + 142} C344 ${OBEN + 128} 322 ${OBEN + 70} 316 ${OBEN + 6} Z`}
          fill={F.kupfer}
          stroke={F.linie}
          strokeWidth="4"
          strokeLinejoin="round"
        />
      </Folge>

      {/* Schmerz an der Spitze */}
      <Folge ab={1.8} von={0}>
        <g stroke={F.kupferHell} strokeWidth="4" strokeLinecap="round">
          <path d={`M330 ${OBEN + 158} L314 ${OBEN + 172}`} />
          <path d={`M360 ${OBEN + 164} L360 ${OBEN + 184}`} />
          <path d={`M390 ${OBEN + 158} L406 ${OBEN + 172}`} />
        </g>
      </Folge>

      <Etikett x={60} y={110}>
        Schuh drückt
      </Etikett>
      <Zeiger von={[150, 122]} nach={[150, 172]} />

      <Etikett x={660} y={OBEN + 96} anker="end" farbe={F.kupferHell}>
        Harter Kern
      </Etikett>
      <Zeiger von={[486, OBEN + 86]} nach={[388, OBEN + 70]} />

      <Unterzeile x={60} y={236}>
        harte Haut
      </Unterzeile>
      <Zeiger von={[176, 230]} nach={[240, OBEN]} />
      <Etikett x={360} y={530} anker="middle" farbe={F.tief}>
        Knochen
      </Etikett>

      <Etikett x={360} y={636} anker="middle" farbe={F.kupferHell}>
        Der Kern drückt wie ein Dorn
      </Etikett>
      <Unterzeile x={360} y={668} anker="middle">
        die Haut wird zwischen Schuh und Knochen gequetscht
      </Unterzeile>
    </Zeichnung>
  );
}
