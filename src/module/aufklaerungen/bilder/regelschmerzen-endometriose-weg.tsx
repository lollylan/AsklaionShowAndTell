import type { ReactNode } from 'react';
import { Etikett, F, Folge, Pfeil, Unterzeile, Zeichnung } from './bausteine';
import { Laparoskop, Schallkopf, Tagebuch, Zentrum } from './kinder-mann-frau-teile';

const ZEILEN = [110, 270, 430, 590];

/** Ein Zeichen in einem Kreis links, um die Zeilenmitte. */
function Rund({ y, children }: { y: number; children: ReactNode }) {
  return (
    <g transform={`translate(130 ${y})`}>
      <circle cx="0" cy="0" r="62" fill={F.petrolDunkel} stroke={F.leise} strokeWidth="3" />
      <g transform="scale(0.66)">{children}</g>
    </g>
  );
}

/** Der Weg zur Diagnose Endometriose: Tagebuch und Gespräch, Ultraschall, Bauchspiegelung, Zentrum. */
export default function RegelschmerzenEndometrioseWeg() {
  return (
    <Zeichnung titel="Der Weg zur Diagnose Endometriose von oben nach unten: Schmerztagebuch und Gespräch, Ultraschall durch die Scheide, Bauchspiegelung mit Gewebeprobe und bei schweren Fällen ein Endometriosezentrum">
      <Rund y={ZEILEN[0]}>
        <Tagebuch />
      </Rund>
      <Etikett x={220} y={ZEILEN[0] - 4}>
        Schmerztagebuch
      </Etikett>
      <Unterzeile x={220} y={ZEILEN[0] + 30}>
        und Gespräch
      </Unterzeile>
      <Folge ab={0.9}>
        <Pfeil d={`M130 ${ZEILEN[0] + 70} L130 ${ZEILEN[1] - 74}`} farbe={F.leise} />
        <Rund y={ZEILEN[1]}>
          <Schallkopf />
        </Rund>
        <Etikett x={220} y={ZEILEN[1] - 4}>
          Ultraschall
        </Etikett>
        <Unterzeile x={220} y={ZEILEN[1] + 30}>
          durch die Scheide
        </Unterzeile>
      </Folge>
      <Folge ab={1.8}>
        <Pfeil d={`M130 ${ZEILEN[1] + 70} L130 ${ZEILEN[2] - 74}`} farbe={F.leise} />
        <Rund y={ZEILEN[2]}>
          <Laparoskop />
        </Rund>
        <Etikett x={220} y={ZEILEN[2] - 4}>
          Bauchspiegelung
        </Etikett>
        <Unterzeile x={220} y={ZEILEN[2] + 30}>
          mit Gewebeprobe
        </Unterzeile>
      </Folge>
      <Folge ab={2.7}>
        <Pfeil d={`M130 ${ZEILEN[2] + 70} L130 ${ZEILEN[3] - 74}`} farbe={F.leise} />
        <Rund y={ZEILEN[3]}>
          <Zentrum />
        </Rund>
        <Etikett x={220} y={ZEILEN[3] + 9}>
          Endometriosezentrum
        </Etikett>
      </Folge>
    </Zeichnung>
  );
}
