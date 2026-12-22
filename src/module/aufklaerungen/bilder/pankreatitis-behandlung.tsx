import type { ReactNode } from 'react';
import { Etikett, F, Folge, KONTUR, Unterzeile, Zeichnung } from './bausteine';

// Vier Bausteine der Behandlung im Krankenhaus als Kacheln; sie erscheinen nacheinander.

/** Kachel mit Bild oben und zwei Zeilen Text; auch in pankreatitis-selbst.tsx. */
export function Kachel({
  x,
  y,
  titel,
  zeile,
  betont = false,
  children,
}: {
  x: number;
  y: number;
  titel: string;
  zeile?: string;
  betont?: boolean;
  children: ReactNode;
}) {
  return (
    <g>
      <rect x={x} y={y} width="310" height="300" rx="22" fill={F.petrolDunkel} stroke={betont ? F.kupfer : F.leise} strokeWidth="3" />
      <g transform={`translate(${x + 155} ${y + 105})`}>{children}</g>
      <Etikett x={x + 155} y={y + 232} anker="middle" farbe={betont ? F.kupferHell : F.linie}>
        {titel}
      </Etikett>
      {zeile && (
        <Unterzeile x={x + 155} y={y + 266} anker="middle">
          {zeile}
        </Unterzeile>
      )}
    </g>
  );
}

export default function PankreatitisBehandlung() {
  return (
    <Zeichnung
      spiegelbar
      titel="Behandlung der akuten Bauchspeicheldrüsenentzündung im Krankenhaus: Flüssigkeit über die Vene, wirksame Schmerzmittel, bald wieder essen, und bei Gallensteinen den Stein und später die Gallenblase entfernen."
    >
      <Kachel x={40} y={40} titel="Flüssigkeit" zeile="über die Vene">
        {/* Infusionsbeutel mit Tropf */}
        <path d="M-34 -80 L34 -80 L34 -10 C34 6 20 12 0 12 C-20 12 -34 6 -34 -10 Z" {...KONTUR} fill={F.petrolHell} />
        <path d="M0 -80 L0 -94" {...KONTUR} />
        <path d="M0 12 L0 34" {...KONTUR} strokeWidth="3" />
        <rect x="-9" y="34" width="18" height="26" rx="5" {...KONTUR} strokeWidth="3" />
        <path d="M0 60 C0 80 26 76 30 96" {...KONTUR} strokeWidth="3" />
        <circle cx="0" cy="48" r="4" fill={F.creme} />
      </Kachel>

      <Folge ab={1}>
        <Kachel x={370} y={40} titel="Schmerzmittel" zeile="früh und wirksam">
          <g transform="rotate(-30)">
            <rect x="-58" y="-24" width="116" height="48" rx="24" fill={F.creme} stroke={F.linie} strokeWidth="4" />
            <path d="M0 -24 L34 -24 A24 24 0 0 1 34 24 L0 24 Z" fill={F.petrolHell} />
            <rect x="-58" y="-24" width="116" height="48" rx="24" {...KONTUR} />
          </g>
        </Kachel>
      </Folge>

      <Folge ab={2}>
        <Kachel x={40} y={370} titel="Bald wieder essen" zeile="sobald es Ihnen besser geht">
          <circle cx="0" cy="0" r="56" {...KONTUR} fill={F.petrol} />
          <circle cx="0" cy="0" r="34" {...KONTUR} strokeWidth="3" stroke={F.leise} />
          <path d="M-86 -50 L-86 50 M-98 -50 L-98 -16 Q-86 -4 -74 -16 L-74 -50" {...KONTUR} />
          <path d="M86 50 L86 -10 M86 -10 C70 -20 70 -50 86 -54 C102 -50 102 -20 86 -10" {...KONTUR} />
        </Kachel>
      </Folge>

      <Folge ab={3}>
        <Kachel x={370} y={370} titel="Stein entfernen" zeile="später die Gallenblase" betont>
          <path d="M-70 10 C-50 -40 30 -78 66 -42 C92 -8 30 44 -24 42 C-52 40 -66 30 -70 10 Z" {...KONTUR} fill={F.petrolHell} strokeDasharray="10 10" />
          <g fill={F.kupfer} stroke={F.kupferHell} strokeWidth="2">
            <circle cx="14" cy="-14" r="14" />
            <circle cx="44" cy="-30" r="9" />
            <circle cx="-22" cy="12" r="11" />
          </g>
        </Kachel>
      </Folge>
    </Zeichnung>
  );
}
