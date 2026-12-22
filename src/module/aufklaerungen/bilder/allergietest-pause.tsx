import { Etikett, F, Folge, KONTUR, Unterzeile, Zeichnung } from './bausteine';

// Vor dem Allergietest: Allergietabletten pausieren, Kortisoncreme auf der Teststelle
// weglassen, Asthma- und Nasenspray weiter nehmen.

const REIHEN = [130, 350, 570];
const ZEICHEN = 630;

function Pause({ y }: { y: number }) {
  return (
    <g>
      <circle cx={ZEICHEN} cy={y} r="40" fill={F.kupfer} stroke={F.linie} strokeWidth="4" />
      <path d={`M${ZEICHEN - 12} ${y - 17} L${ZEICHEN - 12} ${y + 17} M${ZEICHEN + 12} ${y - 17} L${ZEICHEN + 12} ${y + 17}`} stroke={F.linie} strokeWidth="9" strokeLinecap="round" />
    </g>
  );
}

function Haken({ y }: { y: number }) {
  return (
    <g>
      <circle cx={ZEICHEN} cy={y} r="40" fill={F.petrolHell} stroke={F.linie} strokeWidth="4" />
      <path d={`M${ZEICHEN - 18} ${y + 2} L${ZEICHEN - 5} ${y + 16} L${ZEICHEN + 19} ${y - 14}`} {...KONTUR} strokeWidth="8" />
    </g>
  );
}

export default function AllergietestPause() {
  const [a, b, c] = REIHEN;
  return (
    <Zeichnung titel="Vorbereitung auf den Allergietest: Allergietabletten meist drei bis sieben Tage pausieren, Kortisoncreme auf der Teststelle etwa eine Woche weglassen, Asthmaspray und Nasenspray weiter nehmen.">
      {/* Tablette */}
      <ellipse cx="110" cy={a} rx="62" ry="40" {...KONTUR} fill={F.creme} />
      <path d={`M110 ${a - 40} L110 ${a + 40}`} stroke={F.petrol} strokeWidth="4" strokeLinecap="round" />
      <Etikett x={200} y={a - 6}>
        Allergietabletten
      </Etikett>
      <Unterzeile x={200} y={a + 26}>
        meist 3 bis 7 Tage Pause
      </Unterzeile>
      <Folge ab={0.8}>
        <Pause y={a} />
      </Folge>

      <path d="M60 240 L660 240" stroke={F.leise} strokeWidth="2" strokeLinecap="round" />

      {/* Cremetube */}
      <path d={`M60 ${b - 34} L140 ${b - 22} L140 ${b + 22} L60 ${b + 34} Z`} {...KONTUR} fill={F.petrolHell} />
      <rect x="140" y={b - 14} width="26" height="28" rx="4" {...KONTUR} fill={F.creme} />
      <path d={`M60 ${b - 40} L60 ${b + 40}`} {...KONTUR} strokeWidth="7" />
      <Etikett x={200} y={b - 6}>
        Kortisoncreme
      </Etikett>
      <Unterzeile x={200} y={b + 26}>
        Teststelle: 1 Woche Pause
      </Unterzeile>
      <Folge ab={2}>
        <Pause y={b} />
      </Folge>

      <path d="M60 460 L660 460" stroke={F.leise} strokeWidth="2" strokeLinecap="round" />

      {/* Spray */}
      <path d={`M84 ${c - 6} L84 ${c + 50} L160 ${c + 50} L160 ${c + 16} L124 ${c + 16} L124 ${c - 6} Z`} {...KONTUR} fill={F.petrol} />
      <rect x="88" y={c - 56} width="32" height="56" rx="6" {...KONTUR} fill={F.petrolHell} />
      <Etikett x={200} y={c - 6}>
        Asthma- und Nasenspray
      </Etikett>
      <Unterzeile x={200} y={c + 26}>
        weiter nehmen
      </Unterzeile>
      <Folge ab={3.2}>
        <Haken y={c} />
      </Folge>
    </Zeichnung>
  );
}
