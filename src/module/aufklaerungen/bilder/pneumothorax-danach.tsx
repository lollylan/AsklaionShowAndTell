import { Etikett, F, Folge, KONTUR, Unterzeile, Zeichnung } from './bausteine';

// Nach dem Lungenkollaps: nicht rauchen, fliegen erst nach Freigabe, kein Tauchen mit Gerät.

function Verbot({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r="84" fill="none" stroke={F.kupfer} strokeWidth="10" />
      <path d={`M${x - 59} ${y - 59} L${x + 59} ${y + 59}`} stroke={F.kupfer} strokeWidth="10" strokeLinecap="round" />
    </g>
  );
}

export default function PneumothoraxDanach() {
  return (
    <Zeichnung titel="Drei Regeln nach einem Lungenkollaps: eine durchgestrichene Zigarette für nicht rauchen, ein Flugzeug mit Häkchen für Fliegen erst nach ärztlicher Freigabe und eine durchgestrichene Tauchflasche für kein Tauchen mit Druckluftgerät">
      {/* Zigarette */}
      <Folge ab={0.4}>
        <rect x="84" y="112" width="100" height="24" rx="4" fill={F.creme} stroke={F.linie} strokeWidth="3" />
        <rect x="164" y="112" width="32" height="24" rx="4" fill={F.kupferHell} stroke={F.linie} strokeWidth="3" />
        <path d="M80 100 C70 86 92 80 82 64 M98 98 C90 86 108 78 100 66" {...KONTUR} stroke={F.leise} strokeWidth="3" />
        <Verbot x={140} y={124} />
        <Etikett x={260} y={118}>
          Nicht rauchen
        </Etikett>
        <Unterzeile x={260} y={150}>
          senkt das Risiko für einen Rückfall
        </Unterzeile>
      </Folge>

      {/* Flugzeug */}
      <Folge ab={1.4}>
        <circle cx="140" cy="360" r="84" fill="none" stroke={F.leise} strokeWidth="6" />
        <path
          d="M88 372 L176 344 C192 339 204 346 200 354 C198 360 190 364 180 367 L156 374 L132 414 L118 418 L128 382 L104 388 L92 402 L82 404 Z M150 350 L118 318 L132 314 L172 344"
          fill={F.creme}
          stroke={F.linie}
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <g className="zeichnung__aufrecht">
          <circle cx="204" cy="304" r="24" fill={F.petrolHell} stroke={F.linie} strokeWidth="3" />
          <path d="M193 305 L201 314 L216 295" {...KONTUR} strokeWidth="5" />
        </g>
        <Etikett x={260} y={354}>
          Fliegen erst nach Freigabe
        </Etikett>
        <Unterzeile x={260} y={386}>
          die Lunge muss ganz anliegen
        </Unterzeile>
      </Folge>

      {/* Tauchflasche unter Wasser */}
      <Folge ab={2.4}>
        <path d="M84 556 q14 -12 28 0 t28 0 t28 0 t28 0" {...KONTUR} stroke={F.leise} strokeWidth="3" />
        <rect x="118" y="572" width="44" height="78" rx="18" fill={F.creme} stroke={F.linie} strokeWidth="3" />
        <path d="M130 572 L130 562 L150 562 L150 572" {...KONTUR} strokeWidth="3" />
        <circle cx="178" cy="592" r="6" {...KONTUR} stroke={F.leise} strokeWidth="3" />
        <circle cx="190" cy="574" r="4" {...KONTUR} stroke={F.leise} strokeWidth="3" />
        <Verbot x={140} y={596} />
        <Etikett x={260} y={590}>
          Kein Tauchen mit Gerät
        </Etikett>
        <Unterzeile x={260} y={622}>
          in der Regel auf Dauer
        </Unterzeile>
      </Folge>
    </Zeichnung>
  );
}
