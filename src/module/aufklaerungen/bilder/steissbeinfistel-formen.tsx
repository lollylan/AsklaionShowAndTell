import type { ReactNode } from 'react';
import { Etikett, F, Fluss, KONTUR, Unterzeile, Zeichnung } from './bausteine';

// Drei Formen untereinander im Hautschnitt: ohne Beschwerden (nur Öffnungen), akuter Abszess
// (pralle, rote Schwellung), chronisch (aus den Öffnungen nässt es immer wieder).
// In Bewegung schwillt der Abszess an (Klasse steissbeinfistel-formen-abszess-form), unten tropft es.

const LINKS = 40;
const RECHTS = 380;
const TX = 412;
const REIHEN = [110, 320, 530];
const MX = 210;

function Streifen({ y, id, children }: { y: number; id: string; children?: ReactNode }) {
  return (
    <g>
      <defs>
        <clipPath id={id}>
          <rect x={LINKS} y={y} width={RECHTS - LINKS} height="120" rx="14" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${id})`}>
        <rect x={LINKS} y={y} width={RECHTS - LINKS} height="26" fill={F.petrolHell} />
        <rect x={LINKS} y={y + 26} width={RECHTS - LINKS} height="94" fill={F.petrolDunkel} />
        {children}
      </g>
      <rect x={LINKS} y={y} width={RECHTS - LINKS} height="120" rx="14" {...KONTUR} />
    </g>
  );
}

/** Zwei Öffnungen mit kurzem Gang und kleinem Hohlraum. */
function Gang({ y }: { y: number }) {
  return (
    <g>
      <path d={`M${MX - 40} ${y} L${MX - 40} ${y + 40} L${MX - 10} ${y + 62}`} fill="none" stroke={F.tief} strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
      <path d={`M${MX + 40} ${y} L${MX + 40} ${y + 40} L${MX + 10} ${y + 62}`} fill="none" stroke={F.tief} strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
      <ellipse cx={MX} cy={y + 70} rx="40" ry="22" fill={F.tief} stroke={F.linie} strokeWidth="3" />
    </g>
  );
}

export default function SteissbeinfistelFormen() {
  const [y1, y2, y3] = REIHEN;
  return (
    <Zeichnung titel="Drei Formen der Steißbeinfistel im Hautschnitt. Oben: ohne Beschwerden, man sieht nur kleine Öffnungen, keine Behandlung nötig. In der Mitte: akuter Abszess, eine pralle, rote, sehr schmerzhafte Schwellung. Unten: chronisch, aus den Öffnungen nässt es immer wieder.">
      {/* 1: ohne Beschwerden */}
      <Streifen y={y1} id="steissbeinfistel-formen-ruhig">
        <Gang y={y1} />
      </Streifen>

      {/* 2: Abszess */}
      <path
        d={`M${MX - 120} ${y2 + 2} C${MX - 70} ${y2 + 2} ${MX - 70} ${y2 - 44} ${MX} ${y2 - 44} C${MX + 70} ${y2 - 44} ${MX + 70} ${y2 + 2} ${MX + 120} ${y2 + 2} Z`}
        fill={F.kupferHell}
        stroke={F.linie}
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <Streifen y={y2} id="steissbeinfistel-formen-abszess">
        <g className="steissbeinfistel-formen-abszess-form">
          <ellipse cx={MX} cy={y2 + 50} rx="104" ry="62" fill={F.kupfer} />
          <ellipse cx={MX} cy={y2 + 54} rx="62" ry="36" fill={F.creme} />
        </g>
      </Streifen>
      <path d={`M${MX - 96} ${y2 - 2} C${MX - 60} ${y2 - 4} ${MX - 62} ${y2 - 40} ${MX} ${y2 - 40} C${MX + 62} ${y2 - 40} ${MX + 60} ${y2 - 4} ${MX + 96} ${y2 - 2} Z`} fill={F.kupfer} />

      {/* 3: chronisch, es nässt */}
      <Streifen y={y3} id="steissbeinfistel-formen-chronisch">
        <ellipse cx={MX} cy={y3 + 66} rx="72" ry="40" fill={F.kupfer} fillOpacity="0.5" />
        <Gang y={y3} />
      </Streifen>
      {[MX - 40, MX + 40].map((x) => (
        <g key={x}>
          <path d={`M${x} ${y3 - 6} C${x - 9} ${y3 - 22} ${x - 4} ${y3 - 30} ${x} ${y3 - 38} C${x + 4} ${y3 - 30} ${x + 9} ${y3 - 22} ${x} ${y3 - 6} Z`} fill={F.kupferHell} stroke={F.linie} strokeWidth="2" />
          <Fluss d={`M${x} ${y3 + 30} L${x} ${y3 - 40}`} farbe={F.kupferHell} breite={6} dauer={2.2} />
        </g>
      ))}

      <Etikett x={TX} y={y1 + 40}>
        Ohne Beschwerden
      </Etikett>
      <Unterzeile x={TX} y={y1 + 72}>
        nur kleine Öffnungen
      </Unterzeile>
      <Unterzeile x={TX} y={y1 + 100}>
        keine Behandlung nötig
      </Unterzeile>

      <Etikett x={TX} y={y2 + 40} farbe={F.kupferHell}>
        Akut: Abszess
      </Etikett>
      <Unterzeile x={TX} y={y2 + 72}>
        rot, heiß, prall
      </Unterzeile>
      <Unterzeile x={TX} y={y2 + 100}>
        sehr schmerzhaft
      </Unterzeile>

      <Etikett x={TX} y={y3 + 40} farbe={F.kupferHell}>
        Chronisch
      </Etikett>
      <Unterzeile x={TX} y={y3 + 72}>
        nässt immer wieder
      </Unterzeile>
      <Unterzeile x={TX} y={y3 + 100}>
        Flecken in der Wäsche
      </Unterzeile>
    </Zeichnung>
  );
}
