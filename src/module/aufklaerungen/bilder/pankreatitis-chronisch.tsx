import { Etikett, F, Folge, KONTUR, Unterzeile, Zeichnung } from './bausteine';

// Oben die gesunde Drüse, darunter die chronisch entzündete: geschrumpft, vernarbt, mit
// Kalkherden. Unten die drei Folgen; sie erscheinen nacheinander.

const GESUND =
  'M-190 -6 C-156 -44 -96 -34 -56 -14 C30 -22 120 -52 196 -68 C232 -70 240 -34 210 -24 C130 6 40 34 -40 52 C-76 88 -152 88 -178 56 C-200 34 -204 10 -190 -6 Z';
const GANG_GESUND = 'M200 -46 C120 -24 30 4 -50 18 C-100 26 -140 26 -180 26';
const KRANK =
  'M-170 -2 C-146 -30 -112 -10 -76 -12 C-44 -30 -10 -8 28 -24 C60 -40 96 -30 130 -48 C168 -62 190 -40 166 -26 C132 -6 100 -12 64 6 C30 24 4 12 -34 32 C-60 62 -126 64 -152 42 C-174 24 -182 10 -170 -2 Z';
const GANG_KRANK = 'M160 -40 C130 -24 110 -30 84 -14 C60 0 40 -10 14 6 C-10 20 -40 8 -66 22 C-100 36 -130 22 -160 24';
const KALK: [number, number, number][] = [
  [-120, 30, 7],
  [-84, 6, 5],
  [-40, 12, 6],
  [0, -8, 5],
  [46, -10, 6],
  [100, -28, 5],
  [136, -36, 4],
  [-134, 6, 4],
];

function Folgepunkt({ x, titel, zeile }: { x: number; titel: string; zeile: string }) {
  return (
    <g>
      <circle cx={x} cy={560} r="12" fill={F.kupfer} />
      <Etikett x={x} y={612} anker="middle" farbe={F.kupferHell}>
        {titel}
      </Etikett>
      <Unterzeile x={x} y={644} anker="middle">
        {zeile}
      </Unterzeile>
    </g>
  );
}

export default function PankreatitisChronisch() {
  return (
    <Zeichnung titel="Oben eine gesunde Bauchspeicheldrüse, darunter eine chronisch entzündete: geschrumpft, vernarbt und verkalkt. Die Folgen sind Schmerzen, Fettstuhl, weil Enzyme fehlen, und Diabetes, weil Insulin fehlt.">
      <g transform="translate(400 130)">
        <path d={GESUND} {...KONTUR} fill={F.petrolHell} />
        <path d={GANG_GESUND} {...KONTUR} stroke={F.creme} strokeWidth="5" />
      </g>
      <Etikett x={30} y={130}>
        gesund
      </Etikett>

      <g transform="translate(400 350)">
        <path d={KRANK} {...KONTUR} fill={F.kupfer} />
        <path d={GANG_KRANK} {...KONTUR} stroke={F.tief} strokeWidth="9" />
        <g fill={F.creme}>
          {KALK.map(([x, y, r]) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r={r} />
          ))}
        </g>
      </g>
      <Etikett x={30} y={336} farbe={F.kupferHell}>
        chronisch
      </Etikett>
      <Unterzeile x={30} y={368}>
        vernarbt,
      </Unterzeile>
      <Unterzeile x={30} y={394}>
        verkalkt
      </Unterzeile>

      <path d="M60 490 L660 490" stroke={F.leise} strokeWidth="2" strokeDasharray="4 10" strokeLinecap="round" />

      <Folgepunkt x={130} titel="Schmerzen" zeile="oft nach dem Essen" />
      <Folge ab={1.4}>
        <Folgepunkt x={360} titel="Fettstuhl" zeile="Enzyme fehlen" />
      </Folge>
      <Folge ab={2.6}>
        <Folgepunkt x={590} titel="Diabetes" zeile="Insulin fehlt" />
      </Folge>
    </Zeichnung>
  );
}
