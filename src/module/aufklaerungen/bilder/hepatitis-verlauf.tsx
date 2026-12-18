import type { ReactNode } from 'react';
import { Etikett, F, Folge, Pfeil, Unterzeile, Zeichnung } from './bausteine';
import { LEBER } from './stoffwechsel-blut-teile';

const ICON_X = 160;
const TEXT_X = 300;
const STUFEN = [100, 260, 420, 580];
const S = 0.36;

/** Kleine Leber an einer Stufe; Inhalt (Herde, Narben) liegt darüber. */
function KleineLeber({ y, fuellung = F.petrol, children }: { y: number; fuellung?: string; children?: ReactNode }) {
  return (
    <g transform={`translate(${ICON_X} ${y})`}>
      <path d={LEBER} transform={`scale(${S})`} fill={fuellung} stroke={F.linie} strokeWidth={4 / S} strokeLinejoin="round" />
      {children}
    </g>
  );
}

/** Verlauf über Jahre: gesund, chronische Entzündung, Vernarbung, Leberkrebs. */
export default function HepatitisVerlauf() {
  return (
    <Zeichnung titel="Vier Stufen von oben nach unten über viele Jahre: gesunde Leber; die Entzündung bleibt und wird chronisch; die Leber vernarbt zur Zirrhose; daraus kann Leberkrebs entstehen">
      <Folge ab={0.4}>
        <KleineLeber y={STUFEN[0]} />
        <Etikett x={TEXT_X} y={STUFEN[0] + 9}>
          Gesunde Leber
        </Etikett>
      </Folge>

      <Pfeil d={`M${ICON_X} ${STUFEN[0] + 56} L${ICON_X} ${STUFEN[1] - 56}`} farbe={F.leise} breite={4} />
      <Folge ab={1.4}>
        <KleineLeber y={STUFEN[1]}>
          <circle cx="-30" cy="-6" r="12" fill={F.kupfer} />
          <circle cx="22" cy="-16" r="10" fill={F.kupfer} />
          <circle cx="-4" cy="18" r="9" fill={F.kupfer} />
        </KleineLeber>
        <Etikett x={TEXT_X} y={STUFEN[1] - 4}>
          Entzündung bleibt
        </Etikett>
        <Unterzeile x={TEXT_X} y={STUFEN[1] + 28}>
          chronisch, tut nicht weh
        </Unterzeile>
      </Folge>

      <Pfeil d={`M${ICON_X} ${STUFEN[1] + 56} L${ICON_X} ${STUFEN[2] - 56}`} farbe={F.leise} breite={4} />
      <Folge ab={2.6}>
        <KleineLeber y={STUFEN[2]} fuellung={F.petrolDunkel}>
          <path d="M-70 -20 L-40 -6 L-56 18 M-20 -40 L-6 -10 L20 -24 L44 -8 M-20 10 L6 20 L14 40 M30 0 L60 -26" fill="none" stroke={F.kupferHell} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        </KleineLeber>
        <Etikett x={TEXT_X} y={STUFEN[2] - 4}>
          Vernarbung
        </Etikett>
        <Unterzeile x={TEXT_X} y={STUFEN[2] + 28}>
          Leberzirrhose
        </Unterzeile>
      </Folge>

      <Pfeil d={`M${ICON_X} ${STUFEN[2] + 56} L${ICON_X} ${STUFEN[3] - 56}`} farbe={F.leise} breite={4} />
      <Folge ab={3.8}>
        <KleineLeber y={STUFEN[3]} fuellung={F.petrolDunkel}>
          <path d="M-70 -20 L-40 -6 L-56 18 M30 0 L60 -26" fill="none" stroke={F.kupferHell} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M-14 -24 C6 -36 34 -22 30 0 C26 22 0 30 -16 18 C-32 6 -30 -16 -14 -24 Z" fill={F.kupfer} stroke={F.linie} strokeWidth="3" />
        </KleineLeber>
        <Etikett x={TEXT_X} y={STUFEN[3] - 4} farbe={F.kupferHell}>
          Leberkrebs
        </Etikett>
        <Unterzeile x={TEXT_X} y={STUFEN[3] + 28}>
          nach vielen Jahren möglich
        </Unterzeile>
      </Folge>
    </Zeichnung>
  );
}
