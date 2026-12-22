import { Etikett, F, Folge, Pfeil, Unterzeile, Zeichnung } from './bausteine';

// Zurück zur Belastung in Stufen, von unten nach oben: schonen, bewegen ohne Schmerz, locker
// laufen oder Rad fahren, zuletzt Sprint und Wettkampf. Rechts der Rückweg in Kupfer: Bei Schmerz
// eine Stufe zurück. In Bewegung bauen sich die Stufen von unten auf.

const STUFEN = [
  { titel: 'Schonen', unter: '1 bis 2 Tage, kühlen' },
  { titel: 'Bewegen', unter: 'vorsichtig, ohne Schmerz' },
  { titel: 'Locker laufen, Rad fahren', unter: 'langsam steigern' },
  { titel: 'Sprint und Wettkampf', unter: 'erst ganz ohne Schmerz' },
];

export default function MuskelfaserrissAufbau() {
  return (
    <Zeichnung titel="Der Weg zurück zum Sport in vier Stufen: zuerst ein bis zwei Tage schonen, dann vorsichtig ohne Schmerz bewegen, dann locker laufen oder Rad fahren, zuletzt Sprint und Wettkampf. Bei Schmerz geht es eine Stufe zurück.">
      <Etikett x={50} y={64}>
        Stufe für Stufe zurück
      </Etikett>
      {STUFEN.map((s, i) => {
        const y = 540 - i * 124;
        const x = 50 + i * 36;
        return (
          <Folge key={s.titel} ab={0.4 + i * 1.1} von={0.12}>
            <rect x={x} y={y} width="430" height="106" rx="14" fill={i === 3 ? F.petrolDunkel : i % 2 ? F.petrol : F.petrolHell} stroke={F.linie} strokeWidth="4" />
            <Etikett x={x + 24} y={y + 46}>
              {s.titel}
            </Etikett>
            <Unterzeile x={x + 24} y={y + 80} farbe={F.linie}>
              {s.unter}
            </Unterzeile>
          </Folge>
        );
      })}
      <Folge ab={5} von={0}>
        <Pfeil d="M650 250 L650 520" farbe={F.kupfer} breite={7} />
        <Etikett x={690} y={588} anker="end" farbe={F.kupferHell}>
          Schmerz?
        </Etikett>
        <Unterzeile x={690} y={620} anker="end" farbe={F.kupferHell}>
          eine Stufe
        </Unterzeile>
        <Unterzeile x={690} y={648} anker="end" farbe={F.kupferHell}>
          zurück
        </Unterzeile>
      </Folge>
    </Zeichnung>
  );
}
