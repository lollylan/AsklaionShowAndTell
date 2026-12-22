import { F, Folge, KONTUR, Zeichnung } from './bausteine';
import { Kachel } from './pankreatitis-behandlung';

// Vier Dinge, die Betroffene selbst in der Hand haben, als Kacheln; sie erscheinen nacheinander.

function Verbot() {
  return (
    <g>
      <circle cx="0" cy="0" r="78" fill="none" stroke={F.kupfer} strokeWidth="8" />
      <line x1="-55" y1="-55" x2="55" y2="55" stroke={F.kupfer} strokeWidth="8" strokeLinecap="round" />
    </g>
  );
}

function Kapsel({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(-30)`}>
      <rect x="-26" y="-11" width="52" height="22" rx="11" fill={F.creme} />
      <path d="M0 -11 L15 -11 A11 11 0 0 1 15 11 L0 11 Z" fill={F.kupfer} />
      <rect x="-26" y="-11" width="52" height="22" rx="11" {...KONTUR} strokeWidth="3" />
    </g>
  );
}

export default function PankreatitisSelbst() {
  return (
    <Zeichnung
      spiegelbar
      titel="Das können Sie bei einer Bauchspeicheldrüsenentzündung selbst tun: keinen Alkohol trinken, nicht rauchen, mehrere kleine Mahlzeiten essen und die Enzymkapseln zum Essen einnehmen."
    >
      <Kachel x={40} y={40} titel="Kein Alkohol" zeile="auch keine kleinen Mengen" betont>
        <path d="M-30 -50 L30 -50 C30 -10 16 8 0 8 C-16 8 -30 -10 -30 -50 Z" {...KONTUR} fill={F.petrolHell} />
        <path d="M0 8 L0 44 M-24 46 L24 46" {...KONTUR} />
        <Verbot />
      </Kachel>

      <Folge ab={1}>
        <Kachel x={370} y={40} titel="Nicht rauchen" betont>
          <rect x="-56" y="-10" width="90" height="20" rx="3" fill={F.creme} stroke={F.linie} strokeWidth="3" />
          <rect x="34" y="-10" width="22" height="20" rx="3" fill={F.kupferHell} stroke={F.linie} strokeWidth="3" />
          <path d="M-60 -22 C-70 -34 -52 -40 -62 -54" {...KONTUR} stroke={F.leise} strokeWidth="3" />
          <Verbot />
        </Kachel>
      </Folge>

      <Folge ab={2}>
        <Kachel x={40} y={370} titel="Kleine Mahlzeiten" zeile="lieber öfter als viel">
          {[-76, 0, 76].map((x) => (
            <g key={x}>
              <circle cx={x} cy="0" r="30" {...KONTUR} fill={F.petrol} />
              <circle cx={x} cy="0" r="16" fill={F.petrolHell} />
            </g>
          ))}
        </Kachel>
      </Folge>

      <Folge ab={3}>
        <Kachel x={370} y={370} titel="Enzyme zum Essen" zeile="zu jeder Mahlzeit">
          <circle cx="-24" cy="6" r="52" {...KONTUR} fill={F.petrol} />
          <circle cx="-24" cy="6" r="32" {...KONTUR} strokeWidth="3" stroke={F.leise} />
          <Kapsel x={64} y={-40} />
          <Kapsel x={88} y={4} />
        </Kachel>
      </Folge>
    </Zeichnung>
  );
}
