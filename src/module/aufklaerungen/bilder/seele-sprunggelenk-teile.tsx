import type { ReactNode } from 'react';
import { Etikett, F, Folge, KONTUR, Pfeil } from './bausteine';

// Gemeinsame Formen für die Zeichnungen aus daten/seele-sprunggelenk.ts (Panikattacken,
// Medikamentenabhängigkeit, Umknicken). Kein default-Export: Diese Datei ist keine eigene Zeichnung.

/** Mitte des Kreislaufs: Hier hat die Mitte (etwa der Ausweg) Platz, bis ±125 breit und ±50 hoch. */
export const RING = { x: 360, y: 350 };
const STATION_R = 62;

/** Lage der vier Stationen (oben links, oben rechts, unten rechts, unten links) samt Beschriftung. */
export const STATIONEN: { x: number; y: number; tx: number; ty: number }[] = [
  { x: 200, y: 210, tx: 200, ty: 122 },
  { x: 520, y: 210, tx: 520, ty: 122 },
  { x: 520, y: 490, tx: 520, ty: 600 },
  { x: 200, y: 490, tx: 200, ty: 600 },
];

/** Pfeile im Uhrzeigersinn von Station i zur nächsten. */
const PFEILE = ['M276 210 L444 210', 'M520 286 L520 414', 'M444 490 L276 490', 'M200 414 L200 286'];

export interface Station {
  etikett: string;
  /** Zeichen um (0, 0), etwa ±40. */
  zeichen: ReactNode;
  /** Kupferrand und -schrift. */
  wichtig?: boolean;
}

/**
 * Kreislauf aus vier Stationen im Uhrzeigersinn, beginnend oben links. Die Stationen erscheinen
 * nacheinander, danach (ab `mitteAb`) die Mitte – etwa der Ausweg aus dem Kreis.
 */
export function Kreislauf({
  stationen,
  mitte,
  mitteAb = 5.2,
}: {
  stationen: [Station, Station, Station, Station];
  mitte?: ReactNode;
  mitteAb?: number;
}) {
  return (
    <g>
      {stationen.map((s, i) => {
        const ort = STATIONEN[i];
        return (
          <Folge key={s.etikett} ab={0.5 + i * 1.1}>
            <circle
              cx={ort.x}
              cy={ort.y}
              r={STATION_R}
              {...KONTUR}
              stroke={s.wichtig ? F.kupfer : F.linie}
              strokeWidth={s.wichtig ? 6 : 4}
              fill={F.petrolDunkel}
            />
            <g transform={`translate(${ort.x} ${ort.y})`}>{s.zeichen}</g>
            <Etikett x={ort.tx} y={ort.ty} anker="middle" farbe={s.wichtig ? F.kupferHell : F.linie}>
              {s.etikett}
            </Etikett>
            <Pfeil d={PFEILE[i]} farbe={F.leise} />
          </Folge>
        );
      })}
      {mitte && <Folge ab={mitteAb}>{mitte}</Folge>}
    </g>
  );
}

/** Herz um (0, 0), etwa 70 breit. */
export function Herz({ farbe = F.kupferHell }: { farbe?: string }) {
  return (
    <path
      d="M0 30 C-38 6 -40 -28 -20 -34 C-8 -38 0 -28 0 -20 C0 -28 8 -38 20 -34 C40 -28 38 6 0 30 Z"
      fill={farbe}
      stroke={F.linie}
      strokeWidth="3"
      strokeLinejoin="round"
    />
  );
}

/** Tablette (Kapsel) schräg um (0, 0), etwa 80 lang. */
export function Tablette({ farbe = F.kupferHell }: { farbe?: string }) {
  return (
    <g transform="rotate(-35)">
      <rect x="-40" y="-17" width="80" height="34" rx="17" fill={F.creme} stroke={F.linie} strokeWidth="3" />
      <path d="M0 -17 L23 -17 A17 17 0 0 1 23 17 L0 17 Z" fill={farbe} />
      <rect x="-40" y="-17" width="80" height="34" rx="17" fill="none" stroke={F.linie} strokeWidth="3" />
    </g>
  );
}

/** Mondsichel um (0, 0), etwa 60 groß. */
export function Mond() {
  return <path d="M10 -32 A32 32 0 1 0 22 22 A26 26 0 1 1 10 -32 Z" fill={F.creme} stroke={F.linie} strokeWidth="3" strokeLinejoin="round" />;
}

/**
 * Fuß von der Seite (Außenseite, Zehen nach rechts) mit Unterschenkel. Knöchelspitze bei
 * (0, 0); der Fuß reicht etwa von x = −90 (Ferse) bis x = +190 (Zehen), die Sohle liegt bei y = 70,
 * der Unterschenkel geht bis y = −230.
 */
export function FussSeite({ farbe = F.petrol }: { farbe?: string }) {
  return (
    <g>
      <path
        d="M-52 -230 L-58 -40 Q-62 10 -88 40 Q-100 70 -70 72 L170 72 Q196 70 190 46 Q184 30 150 22 L60 -6 Q30 -18 28 -60 L34 -230"
        {...KONTUR}
        fill={farbe}
      />
      {/* Außenknöchel */}
      <ellipse cx="0" cy="-8" rx="20" ry="24" fill={F.petrolHell} stroke={F.linie} strokeWidth="3" />
    </g>
  );
}
