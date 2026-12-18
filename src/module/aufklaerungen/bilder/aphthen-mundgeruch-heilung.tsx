import { Etikett, F, Folge, Unterzeile, Wachsen, Zeichnung } from './bausteine';

/** Eine Stelle Mundschleimhaut mit Aphthe (r = Größe; 0 = abgeheilt), Mitte bei (x, 330). */
function Stelle({ x, r }: { x: number; r: number }) {
  return (
    <g>
      <rect x={x - 90} y={240} width="180" height="180" rx="40" fill={F.petrolHell} stroke={F.linie} strokeWidth="4" />
      {r > 0 ? (
        <>
          <circle cx={x} cy={330} r={r} fill={F.kupfer} />
          <circle cx={x} cy={330} r={r * 0.66} fill={F.creme} />
        </>
      ) : (
        <path d={`M${x - 24} 330 Q${x} 322 ${x + 24} 330`} fill="none" stroke={F.leise} strokeWidth="3" strokeLinecap="round" />
      )}
    </g>
  );
}

/** Zeitverlauf: Die Aphthe wird kleiner und ist nach ein bis zwei Wochen abgeheilt. */
export default function AphthenMundgeruchHeilung() {
  return (
    <Zeichnung titel="Drei Ausschnitte der Mundschleimhaut im Zeitverlauf: zu Beginn eine Aphthe mit weißlichem Belag und rotem Rand, nach einer Woche ist sie kleiner, nach zwei Wochen ist sie ohne Narbe abgeheilt">
      <Stelle x={130} r={52} />
      <Folge ab={1.2}>
        <Stelle x={360} r={28} />
      </Folge>
      <Folge ab={2.4}>
        <Stelle x={590} r={0} />
      </Folge>

      <Etikett x={40} y={86}>
        Heilt von selbst
      </Etikett>
      <Unterzeile x={40} y={120}>
        Gel und Spülung lindern bis dahin
      </Unterzeile>

      <line x1="70" y1="500" x2="650" y2="500" stroke={F.leise} strokeWidth="4" strokeLinecap="round" />
      <Wachsen d="M70 500 L640 500" farbe={F.linie} breite={6} dauer={3.2} ab={0.4} />
      <path d="M636 486 L660 500 L636 514 Z" fill={F.linie} />
      <circle cx="130" cy="500" r="9" fill={F.kupfer} />
      <circle cx="360" cy="500" r="9" fill={F.linie} />
      <circle cx="590" cy="500" r="9" fill={F.petrolHell} stroke={F.linie} strokeWidth="3" />

      <Etikett x={130} y={570} anker="middle" farbe={F.kupferHell}>
        Beginn
      </Etikett>
      <Etikett x={360} y={570} anker="middle">
        eine Woche
      </Etikett>
      <Etikett x={590} y={570} anker="middle">
        zwei Wochen
      </Etikett>
      <Unterzeile x={590} y={604} anker="middle">
        ohne Narbe
      </Unterzeile>
    </Zeichnung>
  );
}
