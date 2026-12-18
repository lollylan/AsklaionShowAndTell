import type { ReactNode } from 'react';
import { Etikett, F, Folge, Pfeil, Unterzeile, Zeichnung } from './bausteine';
import { Blutkoerperchen, Flamme, Kapsel, Niere, Tropfen } from './stoffwechsel-blut-teile';

const URSACHEN: {
  x: number;
  y: number;
  ex: number;
  ey: number;
  titel: string;
  zeile: string;
  bild: ReactNode;
}[] = [
  { x: 180, y: 210, ex: 0, ey: -120, titel: 'Eisenmangel', zeile: 'oft durch Blutverlust', bild: <Tropfen h={110} /> },
  { x: 540, y: 210, ex: 0, ey: -120, titel: 'B12, Folsäure', zeile: 'fehlen dem Körper', bild: <Kapsel farbe={F.kupferHell} /> },
  { x: 180, y: 510, ex: 0, ey: 120, titel: 'Nieren', zeile: 'zu wenig Hormon', bild: <Niere /> },
  { x: 540, y: 510, ex: 0, ey: 120, titel: 'Entzündung', zeile: 'Rheuma, Krebs', bild: <Flamme /> },
];

/** Vier häufige Ursachen führen zur Blutarmut in der Mitte. */
export default function BlutarmutUrsachen() {
  return (
    <Zeichnung titel="In der Mitte ein blasses rotes Blutkörperchen. Vier Ursachen zeigen darauf: Eisenmangel, oft durch Blutverlust; fehlendes Vitamin B12 oder Folsäure; schwache Nieren mit zu wenig Hormon; lang dauernde Entzündungen wie Rheuma oder Krebs">
      <g transform="translate(360 360)">
        <Blutkoerperchen r={62} blass />
      </g>
      {URSACHEN.map((u, i) => {
        const dx = u.x < 360 ? 1 : -1;
        const dy = u.y < 360 ? 1 : -1;
        return (
          <Folge key={u.titel} ab={0.6 + i * 0.8}>
            <g transform={`translate(${u.x} ${u.y})`}>{u.bild}</g>
            <Pfeil d={`M${u.x + dx * 62} ${u.y + dy * 62} L${360 - dx * 66} ${360 - dy * 58}`} farbe={F.leise} breite={4} />
            <Etikett x={u.x} y={u.y + u.ey + (u.ey < 0 ? -12 : 0)} anker="middle" farbe={i === 0 ? F.kupferHell : F.linie}>
              {u.titel}
            </Etikett>
            <Unterzeile x={u.x} y={u.y + u.ey + (u.ey < 0 ? 20 : 32)} anker="middle">
              {u.zeile}
            </Unterzeile>
          </Folge>
        );
      })}
    </Zeichnung>
  );
}
