import { Etikett, F, Fluss, Unterzeile, Zeichnung } from './bausteine';

// Reizfilter: Oben sortiert das Gehirn, von vielen Eindrücken kommt nur das Wichtige an.
// Unten, in der Psychose, ist der Filter durchlässig: Alles dringt durch und wirkt bedeutsam.
// In Bewegung wandern Punkte von den Eindrücken durch den Filter zum Kopf.

const KOPF =
  'M0 -70 C45 -70 75 -40 75 0 C75 30 60 50 50 62 L50 95 L-20 95 L-20 70 C-45 72 -55 60 -52 40 L-66 34 L-52 10 C-56 -40 -30 -70 0 -70 Z';

const REIZE: [number, number][] = [
  [80, -50],
  [130, -20],
  [90, 10],
  [150, 40],
  [100, 60],
  [170, -55],
  [200, 0],
  [210, 55],
];

function Reihe({ y, offen }: { y: number; offen: boolean }) {
  const wege = offen ? [-50, -25, 0, 25, 50] : [0];
  return (
    <g transform={`translate(0 ${y})`}>
      {REIZE.map(([x, dy]) => (
        <circle key={`${x}${dy}`} cx={x} cy={dy} r="9" fill={offen ? F.kupferHell : F.leise} />
      ))}
      {/* Filter */}
      {offen ? (
        [-70, -38, -12, 13, 38, 62].map((dy) => (
          <rect key={dy} x="282" y={dy} width="16" height="12" rx="4" fill={F.leise} />
        ))
      ) : (
        <>
          <rect x="282" y="-72" width="16" height="60" rx="6" fill={F.linie} />
          <rect x="282" y="12" width="16" height="60" rx="6" fill={F.linie} />
        </>
      )}
      {wege.map((dy) => (
        <g key={dy}>
          <path
            d={`M240 ${dy} L460 ${dy * 0.5}`}
            stroke={offen ? F.kupfer : F.leise}
            strokeWidth="3"
            strokeLinecap="round"
            markerEnd="url(#pfeilspitze)"
          />
          <Fluss d={`M240 ${dy} L460 ${dy * 0.5}`} farbe={offen ? F.kupferHell : F.linie} dauer={offen ? 0.9 : 1.6} />
        </g>
      ))}
      {/* Kopf, Blick nach links */}
      <g transform="translate(560 -10)">
        <path d={KOPF} fill={F.petrolDunkel} stroke={F.linie} strokeWidth="4" strokeLinejoin="round" />
        {offen ? (
          [
            [-12, -34],
            [24, -40],
            [44, -10],
            [8, -8],
            [-22, 0],
            [30, 22],
            [2, 28],
          ].map(([x, dy]) => <circle key={`${x}${dy}`} cx={x} cy={dy} r="8" fill={F.kupfer} />)
        ) : (
          <circle cx="12" cy="-14" r="9" fill={F.petrolHell} />
        )}
      </g>
    </g>
  );
}

export default function Psychose() {
  return (
    <Zeichnung titel="Zwei Köpfe im Vergleich. Oben filtert das Gehirn: Von vielen Eindrücken kommt nur das Wichtige an. Unten in der Psychose ist der Filter durchlässig, alle Eindrücke dringen durch und wirken wichtig oder bedrohlich.">
      <Etikett x={60} y={70}>
        Das Gehirn filtert
      </Etikett>
      <Unterzeile x={60} y={102}>
        nur Wichtiges kommt an
      </Unterzeile>
      <Reihe y={220} offen={false} />
      <Unterzeile x={290} y={326} anker="middle">
        Filter
      </Unterzeile>

      <line x1="60" y1="362" x2="660" y2="362" stroke={F.leise} strokeWidth="2" strokeDasharray="4 10" opacity="0.6" />

      <Etikett x={60} y={414} farbe={F.kupferHell}>
        In der Psychose
      </Etikett>
      <Unterzeile x={60} y={446}>
        alles wirkt wichtig oder bedrohlich
      </Unterzeile>
      <Reihe y={570} offen />
    </Zeichnung>
  );
}
