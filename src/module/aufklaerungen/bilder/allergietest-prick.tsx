import { Etikett, F, KONTUR, Unterzeile, Wachsen, Zeichnung, Zeiger } from './bausteine';

// Pricktest am Unterarm: fünf Teststellen. Histamin muss eine Quaddel machen, Kochsalz darf
// es nicht; dazwischen die Allergene. Abgelesen wird nach 15 bis 20 Minuten.

const Y = 260;
// x, Größe der Quaddel (0 = keine Reaktion)
const STELLEN: [number, number][] = [
  [130, 20],
  [245, 30],
  [360, 0],
  [475, 16],
  [590, 0],
];

export default function AllergietestPrick() {
  return (
    <Zeichnung titel="Pricktest am Unterarm: An fünf Stellen wurde ein Tropfen aufgetragen und die Haut angestochen. Die Kontrolle mit Histamin zeigt eine Quaddel, die Kontrolle mit Kochsalz keine. Bei zwei Allergenen ist eine Quaddel mit rotem Hof entstanden. Abgelesen wird nach 15 bis 20 Minuten.">
      {/* Unterarm, Hand rechts angedeutet */}
      <path
        d="M24 170 C200 160 480 182 640 196 C690 200 706 232 706 262 C706 292 690 322 640 326 C480 340 200 360 24 350 Z"
        {...KONTUR}
        fill={F.creme}
      />

      {STELLEN.map(([x, r], i) => (
        <g key={x}>
          {r > 0 ? (
            <g className="allergietest-prick-quaddel" style={{ animationDelay: `${0.8 + i * 0.5}s` }}>
              <circle cx={x} cy={Y} r={r * 1.9} fill={F.kupferHell} opacity="0.7" />
              <circle cx={x} cy={Y} r={r} fill={F.creme} stroke={F.kupfer} strokeWidth="4" />
            </g>
          ) : (
            <circle cx={x} cy={Y} r="5" fill={F.petrol} />
          )}
        </g>
      ))}

      <Etikett x={130} y={70} anker="middle">
        Histamin
      </Etikett>
      <Unterzeile x={130} y={100} anker="middle">
        muss reagieren
      </Unterzeile>
      <Zeiger von={[130, 114]} nach={[130, 214]} />

      <Etikett x={590} y={70} anker="middle">
        Kochsalz
      </Etikett>
      <Unterzeile x={590} y={100} anker="middle">
        darf nicht reagieren
      </Unterzeile>
      <Zeiger von={[590, 114]} nach={[590, 244]} />

      <Zeiger von={[290, 404]} nach={[262, 318]} />
      <Etikett x={300} y={440} anker="middle" farbe={F.kupferHell}>
        Quaddel mit rotem Hof
      </Etikett>
      <Unterzeile x={300} y={470} anker="middle">
        hier reagieren Sie
      </Unterzeile>

      {/* Uhr */}
      <circle cx="150" cy="600" r="58" {...KONTUR} fill={F.petrolDunkel} />
      <Wachsen d="M150 571 A29 29 0 0 1 175 614.5" farbe={F.kupfer} breite={58} dauer={2.4} ab={0.8} kappe="butt" />
      <circle cx="150" cy="600" r="58" {...KONTUR} />
      <path d="M150 600 L150 556" {...KONTUR} />
      <Etikett x={240} y={594}>
        15 bis 20 Minuten
      </Etikett>
      <Unterzeile x={240} y={626}>
        dann wird abgelesen
      </Unterzeile>
    </Zeichnung>
  );
}
