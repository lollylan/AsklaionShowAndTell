import { Etikett, F, Folge, Unterzeile, Wachsen, Zeichnung } from './bausteine';

const SCHRITTE = [
  { titel: 'Arbeitgeber Bescheid sagen', unter: 'sofort, auch beim Wegeunfall' },
  { titel: 'Erste Behandlung', unter: 'Hausarzt, Notaufnahme oder D-Arzt' },
  { titel: 'Durchgangsarzt (D-Arzt)', unter: 'wenn es länger dauert' },
  { titel: 'Unfallversicherung zahlt', unter: 'Behandlung, Reha, Verletztengeld' },
];

/** Vier Schritte nach einem Arbeitsunfall, durch eine Linie verbunden. */
export default function ArbeitsunfallAblauf() {
  return (
    <Zeichnung titel="Ablauf nach einem Arbeitsunfall in vier Schritten: dem Arbeitgeber Bescheid sagen, erste Behandlung, bei längerer Dauer zum Durchgangsarzt, die Unfallversicherung zahlt Behandlung, Reha und Verletztengeld">
      <Wachsen d="M104 110 L104 590" farbe={F.leise} breite={6} dauer={3.6} />
      {SCHRITTE.map((s, i) => {
        const y = 110 + i * 160;
        const darzt = i === 2;
        return (
          <Folge key={s.titel} ab={i * 1.1}>
            <circle cx={104} cy={y} r="38" fill={darzt ? F.kupfer : F.petrol} stroke={F.linie} strokeWidth="4" />
            <Etikett x={104} y={y + 9} anker="middle">
              {i + 1}
            </Etikett>
            <Etikett x={170} y={y - 4} farbe={darzt ? F.kupferHell : F.linie}>
              {s.titel}
            </Etikett>
            <Unterzeile x={170} y={y + 30}>
              {s.unter}
            </Unterzeile>
          </Folge>
        );
      })}
    </Zeichnung>
  );
}
