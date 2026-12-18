import { Etikett, F, Folge, KONTUR, Unterzeile, Zeichnung } from './bausteine';

const BODEN = 640;
const STUFEN = [
  { x: 35, oben: 470, etikett: 'prüfen', unter: 'Ursachen suchen' },
  { x: 255, oben: 350, etikett: 'Eisen', unter: 'Ferritin unter 75' },
  { x: 475, oben: 230, etikett: 'Medikamente', unter: 'niedrig dosiert' },
];

/** Behandlung in drei Stufen: Ursachen prüfen, Eisen auffüllen, dann Medikamente in niedriger Dosis. */
export default function RestlessLegsBehandlung() {
  return (
    <Zeichnung
      spiegelbar
      titel="Drei Stufen wie eine Treppe: zuerst Blut und Medikamente prüfen, dann bei Ferritin unter 75 den Eisenspeicher auffüllen, zuletzt Medikamente in niedriger Dosis"
    >
      {STUFEN.map((s, i) => (
        <Folge key={s.x} ab={0.5 + i * 0.9}>
          <rect x={s.x} y={s.oben} width="210" height={BODEN - s.oben} rx="16" fill={i === 1 ? F.petrol : F.petrolDunkel} stroke={i === 1 ? F.kupfer : F.leise} strokeWidth={i === 1 ? 4 : 2} />
          <Etikett x={s.x + 105} y={s.oben + 52} anker="middle" farbe={i === 1 ? F.kupferHell : F.linie}>
            {s.etikett}
          </Etikett>
          <Unterzeile x={s.x + 105} y={s.oben + 88} anker="middle">
            {s.unter}
          </Unterzeile>
        </Folge>
      ))}

      {/* Lupe über Stufe 1 */}
      <Folge ab={0.5}>
        <g transform="translate(140 400)">
          <circle cx="-8" cy="-8" r="30" {...KONTUR} fill={F.petrolHell} />
          <path d="M14 14 L40 40" stroke={F.linie} strokeWidth="9" strokeLinecap="round" />
        </g>
      </Folge>
      {/* Tropfen über Stufe 2 */}
      <Folge ab={1.4}>
        <path d="M360 236 C360 236 330 274 330 292 A30 30 0 0 0 390 292 C390 274 360 236 360 236 Z" {...KONTUR} fill={F.kupfer} />
      </Folge>
      {/* Tablette über Stufe 3 */}
      <Folge ab={2.3}>
        <g transform="translate(580 164) rotate(-30)">
          <path d="M-50 -20 L0 -20 L0 20 L-50 20 A20 20 0 0 1 -50 -20 Z" {...KONTUR} fill={F.petrolHell} />
          <path d="M0 -20 L50 -20 A20 20 0 0 1 50 20 L0 20 Z" {...KONTUR} fill={F.creme} />
        </g>
      </Folge>
    </Zeichnung>
  );
}
