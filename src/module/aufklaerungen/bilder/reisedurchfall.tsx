import { Etikett, F, Fluss, Folge, KONTUR, Pfeil, Unterzeile, Zeichnung } from './bausteine';

// Wie die Erreger in den Darm kommen: über Wasser und Eiswürfel, über rohes Essen und über die
// Hände. In Bewegung wandern Punkte entlang der drei Pfeile zum Darm, danach erscheint der
// Hinweis, dass es meist harmlos verläuft.

const WEGE = ['M210 150 C300 150 340 250 420 300', 'M210 350 L410 350', 'M210 550 C300 550 340 450 420 400'];
const KEIME: [number, number][] = [
  [500, 300],
  [560, 330],
  [520, 372],
  [585, 392],
  [545, 420],
];

function Glas() {
  return (
    <g>
      <path d="M64 96 L156 96 L144 206 L76 206 Z" {...KONTUR} fill={F.tief} />
      <path d="M68 130 L152 130 L144 206 L76 206 Z" fill={F.petrolHell} />
      <rect x="84" y="112" width="30" height="30" rx="5" transform="rotate(-14 99 127)" fill={F.creme} stroke={F.linie} strokeWidth="3" />
      <rect x="112" y="122" width="28" height="28" rx="5" transform="rotate(18 126 136)" fill={F.creme} stroke={F.linie} strokeWidth="3" />
      <path d="M64 96 L156 96 L144 206 L76 206 Z" {...KONTUR} />
    </g>
  );
}

function Teller() {
  return (
    <g>
      <path d="M62 340 Q74 300 96 322 Q104 290 126 316 Q146 296 158 340 Z" {...KONTUR} fill={F.petrolHell} />
      <path d="M96 322 L104 340 M126 316 L122 340" stroke={F.linie} strokeWidth="3" strokeLinecap="round" />
      <path d="M36 340 L184 340 Q170 388 110 388 Q50 388 36 340 Z" {...KONTUR} fill={F.petrol} />
    </g>
  );
}

function Hand() {
  return (
    <g>
      <path
        d="M72 600 L72 540 Q72 528 82 528 Q92 528 92 540 L92 506 Q92 494 102 494 Q112 494 112 506 L112 498 Q112 486 122 486 Q132 486 132 498 L132 510 Q132 498 142 498 Q152 498 152 510 L152 560 L164 540 Q172 530 180 536 Q186 542 180 552 L156 600 Z"
        {...KONTUR}
        fill={F.petrol}
      />
      {[
        [96, 560],
        [124, 540],
        [140, 578],
        [108, 588],
      ].map(([x, y]) => (
        <circle key={x} cx={x} cy={y} r="6" fill={F.kupfer} />
      ))}
    </g>
  );
}

export default function Reisedurchfall() {
  return (
    <Zeichnung titel="Drei Wege, auf denen die Erreger von Reisedurchfall in den Darm gelangen: über Wasser und Eiswürfel, über rohes Essen und über die Hände. Meist verläuft die Erkrankung harmlos und ist nach wenigen Tagen vorbei.">
      <Glas />
      <Teller />
      <Hand />
      <Etikett x={40} y={248}>
        Wasser, Eiswürfel
      </Etikett>
      <Etikett x={40} y={432}>
        Rohes Essen
      </Etikett>
      <Etikett x={40} y={642}>
        Hände
      </Etikett>

      {WEGE.map((d) => (
        <g key={d}>
          <Pfeil d={d} farbe={F.leise} breite={4} />
          <Fluss d={d} farbe={F.kupfer} breite={9} dauer={1.8} />
        </g>
      ))}

      {/* Bauch mit Darm */}
      <ellipse cx="545" cy="350" rx="130" ry="142" {...KONTUR} fill={F.petrol} />
      <path d="M465 430 L465 300 Q465 262 503 262 L587 262 Q625 262 625 300 L625 430" fill="none" stroke={F.linie} strokeWidth="34" strokeLinecap="round" />
      <path d="M465 430 L465 300 Q465 262 503 262 L587 262 Q625 262 625 300 L625 430" fill="none" stroke={F.kupferHell} strokeWidth="26" strokeLinecap="round" />
      <path d="M505 316 q20 -18 40 0 t40 0 M505 356 q20 18 40 0 t40 0 M505 396 q20 -18 40 0 t40 0" fill="none" stroke={F.linie} strokeWidth="16" strokeLinecap="round" />
      <path d="M505 316 q20 -18 40 0 t40 0 M505 356 q20 18 40 0 t40 0 M505 396 q20 -18 40 0 t40 0" fill="none" stroke={F.petrolHell} strokeWidth="9" strokeLinecap="round" />
      {KEIME.map(([x, y], i) => (
        <Folge key={x} ab={1.6 + i * 0.5} von={0}>
          <circle cx={x} cy={y} r="8" fill={F.kupfer} stroke={F.linie} strokeWidth="2" />
        </Folge>
      ))}

      <Etikett x={545} y={170} anker="middle">
        Erreger im Darm
      </Etikett>
      <Unterzeile x={545} y={540} anker="middle">
        Durchfall, Krämpfe, Übelkeit
      </Unterzeile>
      <Folge ab={4.4}>
        <Etikett x={545} y={612} anker="middle" farbe={F.kupferHell}>
          Meist harmlos
        </Etikett>
        <Unterzeile x={545} y={644} anker="middle">
          nach wenigen Tagen vorbei
        </Unterzeile>
      </Folge>
    </Zeichnung>
  );
}
