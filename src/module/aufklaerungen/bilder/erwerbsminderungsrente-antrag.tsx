import { Etikett, F, Folge, Pfeil, Unterzeile, Zeichnung } from './bausteine';

const STUFEN = [
  { titel: 'Antrag', unter: 'bei der Rentenversicherung' },
  { titel: 'Reha vor Rente', unter: 'Hilft eine Reha?' },
  { titel: 'Befunde, Gutachten', unter: 'Was geht noch?' },
  { titel: 'Bescheid', unter: 'oft erst nach Monaten' },
];

/** Vier Stationen untereinander: Antrag, Reha-Prüfung, Gutachten, Bescheid. */
export default function ErwerbsminderungsrenteAntrag() {
  return (
    <Zeichnung titel="Der Weg zur Erwerbsminderungsrente in vier Schritten: Antrag bei der Rentenversicherung, Prüfung ob eine Reha hilft, Befunde und Gutachten, zuletzt der Bescheid">
      {STUFEN.map((s, i) => {
        const y = 50 + i * 165;
        const letzte = i === STUFEN.length - 1;
        return (
          <Folge key={s.titel} ab={i * 1.1}>
            <rect
              x={60}
              y={y}
              width={600}
              height={108}
              rx="16"
              fill={letzte ? F.kupfer : F.petrolDunkel}
              stroke={F.linie}
              strokeWidth="4"
            />
            <circle cx={116} cy={y + 54} r="30" fill={F.tief} stroke={F.linie} strokeWidth="4" />
            <Etikett x={116} y={y + 63} anker="middle">
              {i + 1}
            </Etikett>
            <Etikett x={170} y={y + 48}>
              {s.titel}
            </Etikett>
            <Unterzeile x={170} y={y + 82} farbe={letzte ? F.linie : F.leise}>
              {s.unter}
            </Unterzeile>
            {!letzte && <Pfeil d={`M360 ${y + 116} L360 ${y + 154}`} farbe={F.leise} />}
          </Folge>
        );
      })}
    </Zeichnung>
  );
}
