import { Etikett, F, Folge, KONTUR, Unterzeile, Wachsen, Zeichnung } from './bausteine';

/** Zeitstrahl der Sportpause mit Kontrolle und langsamem Wiedereinstieg, darunter was erlaubt ist und was nicht. */
export default function HerzmuskelentzuendungSportpause() {
  return (
    <Zeichnung titel="Zeitstrahl: Nach der Herzmuskelentzündung folgt eine Sportpause von oft drei bis sechs Monaten, dann eine Kontrolle bei der Kardiologie, danach wird die Belastung langsam in Stufen gesteigert. Unten: Alltag und ruhige Spaziergänge sind erlaubt, Sport und schwere Arbeit machen Pause">
      {/* Sportpause */}
      <Etikett x={40} y={62} farbe={F.kupferHell}>
        Sportpause
      </Etikett>
      <Unterzeile x={40} y={94}>
        oft 3 bis 6 Monate
      </Unterzeile>
      <path d="M40 150 L400 150" stroke={F.petrolDunkel} strokeWidth="34" strokeLinecap="butt" />
      <Wachsen d="M40 150 L400 150" farbe={F.kupfer} breite={34} dauer={2.6} ab={0.4} kappe="butt" />
      {[1, 2, 3, 4, 5].map((i) => (
        <line key={i} x1={40 + i * 60} y1="133" x2={40 + i * 60} y2="167" stroke={F.tief} strokeWidth="3" />
      ))}
      <rect x="40" y="133" width="360" height="34" fill="none" stroke={F.linie} strokeWidth="3" />

      {/* Kontrolle */}
      <Folge ab={3.0}>
        <circle cx="462" cy="150" r="34" {...KONTUR} fill={F.petrolHell} />
        <path d="M447 151 L457 163 L479 138" fill="none" stroke={F.linie} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
        <Etikett x={462} y={226} anker="middle">
          Kontrolle
        </Etikett>
      </Folge>

      {/* Stufen */}
      <Folge ab={3.8}>
        <path d="M524 184 L524 160 L576 160 L576 132 L628 132 L628 104 L680 104 L680 184 Z" {...KONTUR} fill={F.petrol} />
        <Unterzeile x={690} y={258} anker="end">
          langsam steigern
        </Unterzeile>
      </Folge>

      <line x1="40" y1="284" x2="680" y2="284" stroke={F.leise} strokeWidth="2" strokeLinecap="round" />

      {/* Erlaubt: Spaziergang */}
      <Folge ab={4.6}>
        <rect x="30" y="306" width="320" height="380" rx="22" fill={F.petrolDunkel} stroke={F.leise} strokeWidth="2" />
        <circle cx="190" cy="378" r="24" {...KONTUR} fill={F.petrol} />
        <path d="M190 408 L190 496 L164 566 M190 496 L214 566 M190 430 L160 474 M190 430 L218 472" {...KONTUR} strokeWidth={10} />
        <path d="M110 570 L270 570" stroke={F.leise} strokeWidth="3" strokeLinecap="round" />
        <Etikett x={190} y={622} anker="middle">
          Erlaubt
        </Etikett>
        <Unterzeile x={190} y={656} anker="middle">
          Alltag, Spaziergang
        </Unterzeile>
      </Folge>

      {/* Pause: Hantel */}
      <Folge ab={5.4}>
        <rect x="370" y="306" width="320" height="380" rx="22" fill={F.petrolDunkel} stroke={F.kupfer} strokeWidth="4" />
        <line x1="464" y1="460" x2="596" y2="460" stroke={F.linie} strokeWidth="10" strokeLinecap="round" />
        <rect x="446" y="412" width="26" height="96" rx="8" {...KONTUR} fill={F.petrol} />
        <rect x="588" y="412" width="26" height="96" rx="8" {...KONTUR} fill={F.petrol} />
        <rect x="424" y="430" width="22" height="60" rx="7" {...KONTUR} fill={F.petrol} />
        <rect x="614" y="430" width="22" height="60" rx="7" {...KONTUR} fill={F.petrol} />
        <circle cx="530" cy="460" r="104" fill="none" stroke={F.kupfer} strokeWidth="8" />
        <line x1="458" y1="386" x2="602" y2="534" stroke={F.kupfer} strokeWidth="8" strokeLinecap="round" />
        <Etikett x={530} y={622} anker="middle" farbe={F.kupferHell}>
          Nicht erlaubt
        </Etikett>
        <Unterzeile x={530} y={656} anker="middle">
          Sport, schwere Arbeit
        </Unterzeile>
      </Folge>
    </Zeichnung>
  );
}
