import type { ReactNode } from 'react';
import { Etikett, F, Folge, Pfeil, Unterzeile, Zeichnung } from './bausteine';

// Behandlung in drei Bausteinen: die Stelle vom Druck entlasten, die Wunde reinigen und feucht
// verbinden, gut essen und trinken. In Bewegung erscheinen die Bausteine nacheinander.

const MITTEN = [150, 330, 510];

function Baustein({ nr, titel, zusatz, children }: { nr: number; titel: string; zusatz: string; children: ReactNode }) {
  const y = MITTEN[nr];
  return (
    <Folge ab={0.6 + nr * 1.3}>
      <circle cx="140" cy={y} r="74" fill={F.petrolDunkel} stroke={nr === 0 ? F.kupfer : F.leise} strokeWidth={nr === 0 ? 4 : 2} />
      <g transform={`translate(140 ${y})`}>{children}</g>
      <Etikett x={250} y={y - 6} farbe={nr === 0 ? F.kupferHell : F.linie}>
        {titel}
      </Etikett>
      <Unterzeile x={250} y={y + 28}>
        {zusatz}
      </Unterzeile>
    </Folge>
  );
}

export default function DekubitusBehandlung() {
  return (
    <Zeichnung titel="Behandlung des Druckgeschwürs in drei Bausteinen: Erstens die Stelle ganz vom Druck entlasten. Zweitens die Wunde reinigen und feucht verbinden. Drittens gut essen und trinken, mit genug Eiweiß, Kalorien und Flüssigkeit. Ohne Entlastung heilt es nicht.">
      <Baustein nr={0} titel="Druck weg" zusatz="die Stelle ganz entlasten">
        <rect x="-50" y="22" width="100" height="22" rx="8" fill={F.petrolHell} stroke={F.linie} strokeWidth="3" />
        <path d="M-40 14 Q0 -6 40 14" fill="none" stroke={F.creme} strokeWidth="8" strokeLinecap="round" />
        <Pfeil d="M0 -8 L0 -48" farbe={F.kupferHell} breite={7} />
      </Baustein>
      <Baustein nr={1} titel="Wunde versorgen" zusatz="reinigen, feucht verbinden">
        <g transform="rotate(-20)">
          <rect x="-50" y="-20" width="100" height="40" rx="12" fill={F.creme} stroke={F.linie} strokeWidth="4" />
          <rect x="-18" y="-20" width="36" height="40" fill={F.petrolHell} stroke={F.linie} strokeWidth="3" />
          {[-36, -28, 28, 36].map((x) => (
            <circle key={x} cx={x} cy={x % 16 === 0 ? -6 : 6} r="3" fill={F.leise} />
          ))}
        </g>
      </Baustein>
      <Baustein nr={2} titel="Gut essen und trinken" zusatz="Eiweiß, Kalorien, Flüssigkeit">
        <circle cx="-14" cy="6" r="36" fill={F.creme} stroke={F.linie} strokeWidth="4" />
        <circle cx="-14" cy="6" r="20" fill="none" stroke={F.leise} strokeWidth="3" />
        <path d="M30 -34 L54 -34 L50 34 L34 34 Z" fill={F.petrolHell} stroke={F.linie} strokeWidth="4" strokeLinejoin="round" />
      </Baustein>

      <path d="M60 612 L660 612" stroke={F.leise} strokeWidth="2" strokeDasharray="8 8" strokeLinecap="round" />
      <Etikett x={360} y={664} anker="middle" farbe={F.kupferHell}>
        Ohne Entlastung heilt es nicht
      </Etikett>
    </Zeichnung>
  );
}
