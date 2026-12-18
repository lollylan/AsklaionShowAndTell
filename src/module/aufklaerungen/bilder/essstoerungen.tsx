import type { ReactNode } from 'react';
import { Etikett, F, Folge, KONTUR, Pfeil, Unterzeile, Zeichnung } from './bausteine';

const FELD_B = 210;
const FELD_X = [30, 255, 480];
const FELD_Y = 320;

/** Teller um (0, 0); `children` liegt darauf. */
function Teller({ children }: { children?: ReactNode }) {
  return (
    <g>
      <ellipse cx="0" cy="10" rx="74" ry="30" fill={F.creme} stroke={F.linie} strokeWidth="4" />
      <ellipse cx="0" cy="8" rx="48" ry="18" fill="none" stroke={F.leise} strokeWidth="3" />
      {children}
    </g>
  );
}

function Feld({ i, ab, name, zeilen, children }: { i: number; ab: number; name: string; zeilen: string[]; children: ReactNode }) {
  const mx = FELD_X[i] + FELD_B / 2;
  return (
    <Folge ab={ab}>
      <rect x={FELD_X[i]} y={FELD_Y} width={FELD_B} height="370" rx="22" fill={F.petrolDunkel} stroke={F.leise} strokeWidth="2" />
      <g transform={`translate(${mx} ${FELD_Y + 110})`}>{children}</g>
      <Etikett x={mx} y={FELD_Y + 250} anker="middle">
        {name}
      </Etikett>
      {zeilen.map((z, k) => (
        <Unterzeile key={z} x={mx} y={FELD_Y + 288 + k * 30} anker="middle">
          {z}
        </Unterzeile>
      ))}
    </Folge>
  );
}

/**
 * Oben kreisen die Gedanken um Essen, Gewicht und Figur (Teller, Waage, Spiegel). Unten die drei
 * häufigsten Essstörungen: Magersucht, Bulimie, Binge-Eating.
 */
export default function Essstoerungen() {
  return (
    <Zeichnung titel="Oben drei Zeichen im Kreis: Teller, Waage und Spiegel, die Gedanken kreisen um Essen, Gewicht und Figur. Unten drei Felder: Magersucht mit leerem Teller, hungern; Bulimie mit Essanfällen, danach wird das Essen wieder losgeworden; Binge-Eating mit übervollem Teller, Essanfälle">
      {/* Kreislauf der Gedanken */}
      <g transform="translate(180 140) scale(0.7)">
        <Teller />
      </g>
      <g transform="translate(360 140)">
        <path d="M-46 30 L-36 -20 L36 -20 L46 30 Z" {...KONTUR} fill={F.petrol} />
        <path d="M-18 -6 A18 18 0 0 1 18 -6" fill="none" stroke={F.linie} strokeWidth="3" />
        <path d="M0 -6 L8 -16" stroke={F.kupferHell} strokeWidth="3" strokeLinecap="round" />
      </g>
      <g transform="translate(540 140)">
        <ellipse cx="0" cy="-8" rx="28" ry="38" fill={F.petrolHell} stroke={F.linie} strokeWidth="4" />
        <path d="M-12 -28 Q-18 -10 -10 6" fill="none" stroke={F.creme} strokeWidth="3" strokeLinecap="round" opacity="0.7" />
        <path d="M0 30 L0 44 M-20 46 L20 46" stroke={F.linie} strokeWidth="4" strokeLinecap="round" />
      </g>
      <Folge ab={0.4}>
        <Pfeil d="M220 90 Q270 50 320 92" farbe={F.kupferHell} breite={4} />
        <Pfeil d="M400 92 Q450 50 500 88" farbe={F.kupferHell} breite={4} />
        <Pfeil d="M540 200 Q360 250 186 192" farbe={F.kupferHell} breite={4} />
      </Folge>
      <Unterzeile x={360} y={272} anker="middle">
        Gedanken kreisen um Essen, Gewicht und Figur
      </Unterzeile>

      {/* Magersucht: leerer Teller */}
      <Feld i={0} ab={1.2} name="Magersucht" zeilen={['hungern']}>
        <Teller />
      </Feld>

      {/* Bulimie: Essen, dann loswerden */}
      <Feld i={1} ab={1.9} name="Bulimie" zeilen={['Essanfälle,', 'dann loswerden']}>
        <Teller>
          <circle cx="-22" cy="-2" r="14" fill={F.kupferHell} stroke={F.linie} strokeWidth="3" />
          <circle cx="8" cy="-6" r="16" fill={F.petrolHell} stroke={F.linie} strokeWidth="3" />
          <circle cx="30" cy="0" r="11" fill={F.kupferHell} stroke={F.linie} strokeWidth="3" />
        </Teller>
        <Pfeil d="M0 -30 Q10 -70 50 -76" farbe={F.kupfer} breite={5} />
      </Feld>

      {/* Binge-Eating: übervoller Teller */}
      <Feld i={2} ab={2.6} name="Binge-Eating" zeilen={['Essanfälle']}>
        <Teller>
          {[
            [-40, 0, 16],
            [-12, -4, 18],
            [18, -2, 17],
            [44, 2, 13],
            [-26, -28, 16],
            [4, -32, 18],
            [32, -26, 14],
            [-10, -56, 15],
            [18, -54, 13],
          ].map(([x, y, r]) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r={r} fill={(x + y) % 3 === 0 ? F.petrolHell : F.kupferHell} stroke={F.linie} strokeWidth="3" />
          ))}
        </Teller>
      </Feld>
    </Zeichnung>
  );
}
