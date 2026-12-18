import { Etikett, F, Folge, KONTUR, Pfeil, Unterzeile, Zeichnung } from './bausteine';
import { Kapsel } from './nerven-teile';

/** Parkinson-Medikamente: pünktlich nach Plan, vor dem Essen, nie plötzlich absetzen. */
export default function ParkinsonMedikamente() {
  const stunden = Array.from({ length: 12 }, (_, i) => i * 30);
  return (
    <Zeichnung titel="Links eine Uhr mit vier Tabletten-Zeitpunkten: pünktlich nach Plan. Rechts die Tablette eine halbe Stunde vor dem Essen, weil Eiweiß die Aufnahme bremst. Unten hervorgehoben: nie plötzlich absetzen">
      {/* Uhr mit Einnahmezeiten */}
      <g transform="translate(190 230)">
        <circle cx="0" cy="0" r="130" {...KONTUR} fill={F.petrolDunkel} />
        {stunden.map((w) => (
          <line key={w} x1="0" y1="-112" x2="0" y2="-100" stroke={F.leise} strokeWidth="4" strokeLinecap="round" transform={`rotate(${w})`} />
        ))}
        {[0, 90, 180, 270].map((w, i) => (
          <Folge key={w} ab={0.6 + i * 0.5}>
            <circle cx="0" cy="-80" r="16" fill={F.kupferHell} stroke={F.linie} strokeWidth="3" transform={`rotate(${w + 30})`} />
          </Folge>
        ))}
        <g className="parkinson-medikamente-zeiger">
          <line x1="0" y1="0" x2="0" y2="-74" stroke={F.linie} strokeWidth="6" strokeLinecap="round" />
        </g>
        <line x1="0" y1="0" x2="44" y2="0" stroke={F.linie} strokeWidth="8" strokeLinecap="round" />
        <circle cx="0" cy="0" r="9" fill={F.linie} />
      </g>
      <Etikett x={190} y={414} anker="middle">
        Pünktlich
      </Etikett>
      <Unterzeile x={190} y={446} anker="middle">
        nach Plan
      </Unterzeile>

      {/* Tablette vor dem Essen */}
      <Folge ab={2.6}>
        <g transform="translate(530 120)">
          <Kapsel drehung={0} />
        </g>
        <Pfeil d="M530 160 L530 226" farbe={F.leise} />
        <ellipse cx="530" cy="300" rx="110" ry="42" {...KONTUR} fill={F.petrolHell} />
        <ellipse cx="530" cy="296" rx="70" ry="24" {...KONTUR} strokeWidth="3" fill={F.petrol} />
        <ellipse cx="510" cy="292" rx="22" ry="10" fill={F.kupferHell} />
        <circle cx="550" cy="294" r="9" fill={F.creme} />
      </Folge>
      <Folge ab={2.6}>
        <Etikett x={530} y={414} anker="middle">
          Vor dem Essen
        </Etikett>
        <Unterzeile x={530} y={446} anker="middle">
          eine halbe Stunde
        </Unterzeile>
      </Folge>

      <line x1="40" y1="500" x2="680" y2="500" stroke={F.leise} strokeWidth="2" strokeLinecap="round" />
      <Folge ab={3.6}>
        <Etikett x={360} y={574} anker="middle" farbe={F.kupferHell}>
          Nie plötzlich absetzen
        </Etikett>
        <Unterzeile x={360} y={610} anker="middle">
          Plan immer dabeihaben
        </Unterzeile>
      </Folge>
    </Zeichnung>
  );
}
