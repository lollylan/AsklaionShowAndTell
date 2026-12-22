import { F, Folge, KONTUR, Zeichnung } from './bausteine';
import { Kachel } from './pankreatitis-behandlung';

// Vier Schritte der Behandlung als Kacheln: Urinprobe mit Kultur, Ultraschall, Antibiotikum,
// Kontrolle. Sie erscheinen nacheinander.

export default function NierenbeckenentzuendungBehandlung() {
  return (
    <Zeichnung
      spiegelbar
      titel="Behandlung der Nierenbeckenentzündung in vier Schritten: Urinprobe mit Kultur im Labor, Ultraschall der Nieren, sofort ein Antibiotikum für meist fünf bis zehn Tage, und nach zwei bis drei Tagen sollte es besser sein."
    >
      <Kachel x={40} y={40} titel="Urinprobe" zeile="mit Kultur im Labor">
        <path d="M-40 -70 L40 -70 L30 40 C28 52 -28 52 -30 40 Z" {...KONTUR} fill={F.petrolDunkel} />
        <path d="M-36 -24 L36 -24 L30 40 C28 52 -28 52 -30 40 Z" fill={F.kupferHell} opacity="0.85" />
        <path d="M-40 -70 L40 -70 L30 40 C28 52 -28 52 -30 40 Z" {...KONTUR} />
        <path d="M-48 -70 L48 -70" {...KONTUR} strokeWidth="8" />
      </Kachel>

      <Folge ab={1}>
        <Kachel x={370} y={40} titel="Ultraschall" zeile="Staut sich der Urin?">
          <path d="M-22 -84 L22 -84 L22 -40 C22 -24 34 -22 34 -6 L-34 -6 C-34 -22 -22 -24 -22 -40 Z" {...KONTUR} fill={F.petrolHell} />
          <path d="M-30 14 Q0 30 30 14 M-46 34 Q0 60 46 34 M-62 54 Q0 90 62 54" {...KONTUR} stroke={F.leise} strokeWidth="3" />
        </Kachel>
      </Folge>

      <Folge ab={2}>
        <Kachel x={40} y={370} titel="Antibiotikum" zeile="meist 5 bis 10 Tage" betont>
          <g transform="rotate(-30)">
            <rect x="-58" y="-24" width="116" height="48" rx="24" fill={F.creme} />
            <path d="M0 -24 L34 -24 A24 24 0 0 1 34 24 L0 24 Z" fill={F.kupfer} />
            <rect x="-58" y="-24" width="116" height="48" rx="24" {...KONTUR} />
          </g>
        </Kachel>
      </Folge>

      <Folge ab={3}>
        <Kachel x={370} y={370} titel="Kontrolle" zeile="besser nach 2 bis 3 Tagen?">
          {/* Fieberthermometer, das Fieber sinkt */}
          <rect x="-44" y="-80" width="24" height="120" rx="12" {...KONTUR} fill={F.petrolDunkel} />
          <circle cx="-32" cy="52" r="24" fill={F.kupfer} stroke={F.linie} strokeWidth="4" />
          <rect x="-38" y="-10" width="12" height="52" fill={F.kupfer} />
          <path d="M30 -60 L30 30 M8 8 L30 32 L52 8" {...KONTUR} strokeWidth="6" />
        </Kachel>
      </Folge>
    </Zeichnung>
  );
}
