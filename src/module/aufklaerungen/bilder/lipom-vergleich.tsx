import type { ReactNode } from 'react';
import { Etikett, F, KONTUR, Unterzeile, Zeichnung } from './bausteine';

// Lipom und Grützbeutel im Hautschnitt nebeneinander: Das Lipom liegt unter der Haut im
// Fettgewebe, der Grützbeutel in der Haut selbst und hat oft eine Pore. Unten: im Zweifel Ultraschall.

const OBEN = 190;
const BREITE = 290;

function Schnitt({ x, id, children }: { x: number; id: string; children: ReactNode }) {
  return (
    <g>
      <defs>
        <clipPath id={id}>
          <rect x={x} y={OBEN} width={BREITE} height="260" rx="16" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${id})`}>
        <rect x={x} y={OBEN} width={BREITE} height="26" fill={F.petrolHell} />
        <rect x={x} y={OBEN + 26} width={BREITE} height="74" fill={F.petrol} />
        <rect x={x} y={OBEN + 100} width={BREITE} height="160" fill={F.petrolDunkel} />
        {children}
      </g>
      <rect x={x} y={OBEN} width={BREITE} height="260" rx="16" {...KONTUR} />
    </g>
  );
}

export default function LipomVergleich() {
  const a = 50;
  const b = 380;
  return (
    <Zeichnung titel="Zwei Hautschnitte nebeneinander. Links ein Lipom: ein weicher Fettknoten unter der Haut. Rechts ein Grützbeutel: eine festere Kapsel in der Haut selbst mit einer kleinen Pore an der Oberfläche. Im Zweifel hilft ein Ultraschall.">
      {/* Lipom: tief, in der Unterhaut */}
      <Schnitt x={a} id="lipom-vergleich-lipom">
        <ellipse cx={a + BREITE / 2} cy={OBEN + 176} rx="96" ry="52" fill={F.kupferHell} stroke={F.linie} strokeWidth="4" />
        {[
          [-44, -8, 22],
          [0, -16, 24],
          [44, -6, 22],
          [-20, 20, 20],
          [26, 22, 20],
        ].map(([dx, dy, r]) => (
          <circle key={`${dx}`} cx={a + BREITE / 2 + dx} cy={OBEN + 176 + dy} r={r} fill="none" stroke={F.kupfer} strokeWidth="3" />
        ))}
      </Schnitt>

      {/* Grützbeutel: in der Haut, mit Pore */}
      <Schnitt x={b} id="lipom-vergleich-gruetz">
        <path d={`M${b + BREITE / 2} ${OBEN} L${b + BREITE / 2} ${OBEN + 50}`} stroke={F.tief} strokeWidth="8" strokeLinecap="round" />
        <ellipse cx={b + BREITE / 2} cy={OBEN + 82} rx="62" ry="48" fill={F.creme} stroke={F.linie} strokeWidth="5" />
        {[
          [-26, -10],
          [0, -22],
          [24, -8],
          [-12, 14],
          [16, 18],
        ].map(([dx, dy]) => (
          <circle key={`${dx}`} cx={b + BREITE / 2 + dx} cy={OBEN + 82 + dy} r="6" fill={F.leise} />
        ))}
      </Schnitt>

      <Unterzeile x={a + 14} y={OBEN - 14}>
        Haut
      </Unterzeile>
      <Unterzeile x={a + 14} y={OBEN + 246} farbe={F.leise}>
        Unterhaut
      </Unterzeile>
      <Unterzeile x={b + BREITE / 2} y={OBEN - 14} anker="middle">
        Pore
      </Unterzeile>

      <Etikett x={a + BREITE / 2} y={110} anker="middle" farbe={F.kupferHell}>
        Lipom
      </Etikett>
      <Etikett x={b + BREITE / 2} y={110} anker="middle">
        Grützbeutel
      </Etikett>

      <Unterzeile x={a + BREITE / 2} y={496} anker="middle">
        unter der Haut
      </Unterzeile>
      <Unterzeile x={a + BREITE / 2} y={524} anker="middle">
        weich, verschieblich
      </Unterzeile>
      <Unterzeile x={b + BREITE / 2} y={496} anker="middle">
        in der Haut selbst
      </Unterzeile>
      <Unterzeile x={b + BREITE / 2} y={524} anker="middle">
        fester, oft mit Pore
      </Unterzeile>

      <Etikett x={360} y={626} anker="middle">
        Meist reicht das Abtasten
      </Etikett>
      <Unterzeile x={360} y={658} anker="middle">
        im Zweifel hilft ein Ultraschall
      </Unterzeile>
    </Zeichnung>
  );
}
