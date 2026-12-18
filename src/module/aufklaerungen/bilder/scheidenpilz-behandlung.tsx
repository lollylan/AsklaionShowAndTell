import { Etikett, F, Folge, Unterzeile, Zeichnung } from './bausteine';

/** Behandlung: links gegen den Pilz (rezeptfrei), rechts gegen die Vaginose (Rezept); unten wann zur Frauenärztin. */
export default function ScheidenpilzBehandlung() {
  return (
    <Zeichnung titel="Links Scheidenpilz: Vaginaltablette und Creme mit Clotrimazol, rezeptfrei. Rechts bakterielle Vaginose: Metronidazol auf Rezept. Unten hervorgehoben: zur Frauenärztin bei Schwangerschaft, beim ersten Mal und wenn es immer wiederkommt">
      {/* Pilz */}
      <Folge ab={0.4}>
        <rect x="40" y="50" width="310" height="370" rx="22" fill={F.petrolDunkel} stroke={F.leise} strokeWidth="2" />
        <Etikett x={195} y={104} anker="middle">
          Scheidenpilz
        </Etikett>
        {/* Vaginaltablette */}
        <ellipse cx="130" cy="210" rx="44" ry="26" fill={F.creme} stroke={F.linie} strokeWidth="4" />
        {/* Cremetube */}
        <g transform="translate(250 220) rotate(-20)">
          <path d="M-60 -24 L36 -24 Q46 -24 46 -14 L46 14 Q46 24 36 24 L-60 24 L-70 16 L-70 -16 Z" fill={F.petrolHell} stroke={F.linie} strokeWidth="4" strokeLinejoin="round" />
          <rect x="46" y="-14" width="22" height="28" rx="4" fill={F.petrol} stroke={F.linie} strokeWidth="3" />
        </g>
        <Unterzeile x={195} y={330} anker="middle">
          Clotrimazol
        </Unterzeile>
        <Etikett x={195} y={376} anker="middle">
          rezeptfrei
        </Etikett>
      </Folge>

      {/* Vaginose */}
      <Folge ab={1.4}>
        <rect x="370" y="50" width="310" height="370" rx="22" fill={F.petrolDunkel} stroke={F.leise} strokeWidth="2" />
        <Etikett x={525} y={104} anker="middle">
          Vaginose
        </Etikett>
        {/* Tabletten */}
        {[
          [480, 200],
          [560, 186],
          [530, 250],
        ].map(([x, y]) => (
          <g key={`${x}-${y}`}>
            <ellipse cx={x} cy={y} rx="34" ry="20" fill={F.creme} stroke={F.linie} strokeWidth="4" />
            <path d={`M${x - 20} ${y} L${x + 20} ${y}`} stroke={F.leise} strokeWidth="3" strokeLinecap="round" />
          </g>
        ))}
        <Unterzeile x={525} y={330} anker="middle">
          Metronidazol
        </Unterzeile>
        <Etikett x={525} y={376} anker="middle">
          auf Rezept
        </Etikett>
      </Folge>

      {/* Frauenärztin */}
      <Folge ab={2.6}>
        <rect x="40" y="470" width="640" height="200" rx="22" fill={F.petrolDunkel} stroke={F.kupfer} strokeWidth="4" />
        <Etikett x={360} y={540} anker="middle" farbe={F.kupferHell}>
          zur Frauenärztin
        </Etikett>
        <Unterzeile x={360} y={590} anker="middle">
          in der Schwangerschaft, beim ersten Mal
        </Unterzeile>
        <Unterzeile x={360} y={624} anker="middle">
          und wenn es immer wiederkommt
        </Unterzeile>
      </Folge>
    </Zeichnung>
  );
}
