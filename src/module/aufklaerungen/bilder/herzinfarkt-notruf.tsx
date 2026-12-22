import type { ReactNode } from 'react';
import { Etikett, F, Folge, KONTUR, Pfeil, Unterzeile, Zeichnung } from './bausteine';

/** Eine Kachel mit Bild oben und zwei Zeilen Text unten. */
function Kachel({
  x,
  y,
  ab,
  titel,
  zeile,
  wichtig = false,
  children,
}: {
  x: number;
  y: number;
  ab: number;
  titel: string;
  zeile: string;
  wichtig?: boolean;
  children: ReactNode;
}) {
  return (
    <Folge ab={ab}>
      <rect x={x} y={y} width="320" height="322" rx="22" fill={F.petrolDunkel} stroke={wichtig ? F.kupfer : F.leise} strokeWidth={wichtig ? 4 : 2} />
      <g transform={`translate(${x} ${y})`}>{children}</g>
      <Etikett x={x + 160} y={y + 258} anker="middle" farbe={wichtig ? F.kupferHell : F.linie}>
        {titel}
      </Etikett>
      <Unterzeile x={x + 160} y={y + 292} anker="middle">
        {zeile}
      </Unterzeile>
    </Folge>
  );
}

/** Was bei Verdacht auf Herzinfarkt zu tun ist, in vier Schritten. */
export default function HerzinfarktNotruf() {
  return (
    <Zeichnung titel="Vier Schritte bei Verdacht auf Herzinfarkt: sofort 112 rufen, nicht selbst fahren, mit erhöhtem Oberkörper hinsetzen und enge Kleidung lockern. Atmet jemand nicht mehr normal: fest und schnell auf die Mitte der Brust drücken">
      {/* 1: Telefon */}
      <Kachel x={30} y={24} ab={0.4} titel="Sofort 112" zeile="nicht abwarten">
        <rect x="108" y="30" width="104" height="184" rx="16" {...KONTUR} fill={F.petrol} />
        <rect x="120" y="52" width="80" height="120" rx="6" fill={F.tief} />
        <circle cx="160" cy="192" r="8" fill={F.linie} />
        <text x="160" y="126" textAnchor="middle" fontSize="38" fontWeight="700" fill={F.kupferHell}>
          112
        </text>
        <path d="M230 70 Q250 90 230 110 M246 54 Q282 90 246 126" fill="none" stroke={F.kupferHell} strokeWidth="5" strokeLinecap="round" />
      </Kachel>

      {/* 2: Rettungswagen */}
      <Kachel x={370} y={24} ab={1.4} titel="Nicht selbst fahren" zeile="Hilfe kommt zu Ihnen">
        <path d="M50 80 L200 80 L200 180 L50 180 Z" {...KONTUR} fill={F.creme} />
        <path d="M200 110 L246 110 L276 146 L276 180 L200 180 Z" {...KONTUR} fill={F.creme} />
        <path d="M212 122 L240 122 L258 146 L212 146 Z" fill={F.petrolHell} stroke={F.linie} strokeWidth="3" strokeLinejoin="round" />
        <path d="M125 106 L125 154 M101 130 L149 130" fill="none" stroke={F.kupfer} strokeWidth="14" />
        <rect x="112" y="62" width="26" height="18" rx="5" fill={F.kupferHell} stroke={F.linie} strokeWidth="3" />
        <circle cx="96" cy="184" r="22" fill={F.tief} stroke={F.linie} strokeWidth="4" />
        <circle cx="232" cy="184" r="22" fill={F.tief} stroke={F.linie} strokeWidth="4" />
        <path d="M30 212 L296 212" stroke={F.leise} strokeWidth="3" strokeLinecap="round" />
      </Kachel>

      {/* 3: Oberkörper hoch */}
      <Kachel x={30} y={372} ab={2.4} titel="Oberkörper hoch" zeile="Kleidung lockern">
        {/* Rückenstütze */}
        <path d="M52 200 L52 96 Q52 84 64 88 L130 200 Z" {...KONTUR} fill={F.petrolHell} />
        {/* Beine, Rumpf, Kopf */}
        <path d="M150 180 L262 180" fill="none" stroke={F.linie} strokeWidth="42" strokeLinecap="round" />
        <path d="M150 180 L262 180" fill="none" stroke={F.petrol} strokeWidth="34" strokeLinecap="round" />
        <path d="M150 178 L104 104" fill="none" stroke={F.linie} strokeWidth="54" strokeLinecap="round" />
        <path d="M150 178 L104 104" fill="none" stroke={F.petrol} strokeWidth="46" strokeLinecap="round" />
        <circle cx="86" cy="58" r="28" {...KONTUR} fill={F.petrol} />
        <path d="M30 206 L296 206" stroke={F.leise} strokeWidth="3" strokeLinecap="round" />
      </Kachel>

      {/* 4: Herzdruckmassage */}
      <Kachel x={370} y={372} ab={3.4} titel="Keine Atmung?" zeile="fest und schnell drücken" wichtig>
        {/* liegende Person */}
        <path d="M110 176 L268 176" fill="none" stroke={F.linie} strokeWidth="50" strokeLinecap="round" />
        <path d="M110 176 L268 176" fill="none" stroke={F.petrol} strokeWidth="42" strokeLinecap="round" />
        <circle cx="60" cy="172" r="27" {...KONTUR} fill={F.petrol} />
        <path d="M24 206 L296 206" stroke={F.leise} strokeWidth="3" strokeLinecap="round" />
        {/* Arme und Hände des Helfers, drücken auf die Brustmitte */}
        <g className="herzinfarkt-notruf-druck">
          <path d="M132 36 L148 138 M176 36 L160 138" fill="none" stroke={F.linie} strokeWidth="20" strokeLinecap="round" />
          <path d="M132 36 L148 138 M176 36 L160 138" fill="none" stroke={F.creme} strokeWidth="13" strokeLinecap="round" />
          <rect x="130" y="134" width="48" height="20" rx="9" fill={F.creme} stroke={F.linie} strokeWidth="4" />
        </g>
        <Pfeil d="M226 56 L226 124" farbe={F.kupferHell} breite={6} />
      </Kachel>
    </Zeichnung>
  );
}
