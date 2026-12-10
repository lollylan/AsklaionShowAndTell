import type { ReactNode } from 'react';
import { Etikett, F, Folge, KONTUR, Pfeil, Unterzeile, Zeichnung } from './bausteine';

const KX = 110;
const TX = 196;
const ZEILEN = [140, 360, 580];

function Station({ y, wichtig = false, children }: { y: number; wichtig?: boolean; children: ReactNode }) {
  return (
    <g>
      <circle cx={KX} cy={y} r="64" {...KONTUR} stroke={wichtig ? F.kupfer : F.linie} strokeWidth={wichtig ? 6 : 4} fill={F.petrolDunkel} />
      <g transform={`translate(${KX} ${y})`}>{children}</g>
    </g>
  );
}

/** Weg von der Hausarztpraxis über die Diagnose zu den Hilfen bei Autismus. */
export default function AutismusWeg() {
  return (
    <Zeichnung titel="Weg in drei Stationen von oben nach unten: zuerst die Hausarztpraxis, die Hören und Sehen prüft und überweist; dann die Diagnose, bei Kindern im Sozialpädiatrischen Zentrum oder der Kinder- und Jugendpsychiatrie, bei Erwachsenen in der Psychiatrie oder Autismus-Ambulanz; zuletzt, hervorgehoben, die passenden Hilfen planen">
      {/* 1 Hausarztpraxis */}
      <Folge ab={0.6}>
        <Station y={ZEILEN[0]}>
          <path d="M-32 -2 L0 -30 L32 -2 L32 30 L-32 30 Z" {...KONTUR} strokeWidth="3" fill={F.petrol} />
          <path d="M0 -2 L0 22 M-12 10 L12 10" fill="none" stroke={F.linie} strokeWidth="6" strokeLinecap="round" />
        </Station>
        <Etikett x={TX} y={ZEILEN[0] - 8}>
          Hausarztpraxis
        </Etikett>
        <Unterzeile x={TX} y={ZEILEN[0] + 26}>
          Hören und Sehen prüfen, Überweisung
        </Unterzeile>
      </Folge>

      <Folge ab={1.3}>
        <Pfeil d={`M${KX} ${ZEILEN[0] + 80} L${KX} ${ZEILEN[1] - 84}`} farbe={F.leise} />
      </Folge>

      {/* 2 Diagnose: Sprechblase und Fragebogen */}
      <Folge ab={1.8}>
        <Station y={ZEILEN[1]}>
          <path d="M-40 -30 L4 -30 Q10 -30 10 -24 L10 -2 Q10 4 4 4 L-22 4 L-32 14 L-30 4 L-40 4 Q-46 4 -46 -2 L-46 -24 Q-46 -30 -40 -30 Z" {...KONTUR} strokeWidth="3" fill={F.petrol} />
          <rect x="4" y="-8" width="38" height="46" rx="4" {...KONTUR} strokeWidth="3" fill={F.petrolDunkel} />
          <path d="M12 4 L34 4 M12 16 L34 16 M12 28 L26 28" fill="none" stroke={F.leise} strokeWidth="3" strokeLinecap="round" />
        </Station>
        <Etikett x={TX} y={ZEILEN[1] - 30}>
          Diagnose
        </Etikett>
        <Unterzeile x={TX} y={ZEILEN[1] + 4}>
          Kinder: SPZ oder Jugendpsychiatrie
        </Unterzeile>
        <Unterzeile x={TX} y={ZEILEN[1] + 34}>
          Erwachsene: Psychiatrie oder
        </Unterzeile>
        <Unterzeile x={TX} y={ZEILEN[1] + 62}>
          Autismus-Ambulanz
        </Unterzeile>
      </Folge>

      <Folge ab={2.5}>
        <Pfeil d={`M${KX} ${ZEILEN[1] + 80} L${KX} ${ZEILEN[2] - 84}`} farbe={F.leise} />
      </Folge>

      {/* 3 Hilfen planen: Puzzleteile greifen ineinander */}
      <Folge ab={3.0}>
        <Station y={ZEILEN[2]} wichtig>
          <path d="M-36 -30 L-6 -30 Q-10 -42 0 -42 Q10 -42 6 -30 L6 -30 L6 -6 Q18 -10 18 0 Q18 10 6 6 L6 30 L-36 30 Z" {...KONTUR} strokeWidth="3" fill={F.petrol} />
          <path d="M10 -30 L38 -30 L38 30 L10 30 L10 10 Q22 14 22 0 Q22 -14 10 -10 Z" {...KONTUR} strokeWidth="3" fill={F.kupferHell} />
        </Station>
        <Etikett x={TX} y={ZEILEN[2] - 8} farbe={F.kupferHell}>
          Hilfen planen
        </Etikett>
        <Unterzeile x={TX} y={ZEILEN[2] + 26}>
          Förderung, Therapie, Anträge
        </Unterzeile>
      </Folge>
    </Zeichnung>
  );
}
