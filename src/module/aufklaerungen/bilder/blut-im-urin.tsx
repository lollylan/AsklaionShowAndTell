import { Etikett, F, Folge, Unterzeile, Zeichnung } from './bausteine';

// Zwei Formen: Blut, das man sieht (roter Urin), und Blut, das nur der Teststreifen anzeigt.

const ROT = '#c9472f';
const GELB = '#e9cf6a';

function Becher({ x, farbe }: { x: number; farbe: string }) {
  return (
    <g>
      <path d={`M${x - 74} 262 L${x - 62} 372 Q${x - 60} 386 ${x - 46} 386 L${x + 46} 386 Q${x + 60} 386 ${x + 62} 372 L${x + 74} 262 Z`} fill={farbe} />
      <path
        d={`M${x - 86} 160 L${x - 62} 372 Q${x - 60} 386 ${x - 46} 386 L${x + 46} 386 Q${x + 60} 386 ${x + 62} 372 L${x + 86} 160`}
        fill="none"
        stroke={F.linie}
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d={`M${x - 74} 262 L${x + 74} 262`} stroke={F.linie} strokeWidth="3" opacity="0.7" />
    </g>
  );
}

export default function BlutImUrin() {
  return (
    <Zeichnung titel="Zwei Urinbecher: Links ist der Urin sichtbar rot. Rechts sieht der Urin normal gelb aus, nur ein Feld des Teststreifens daneben hat sich verfärbt.">
      <Becher x={180} farbe={ROT} />
      <Etikett x={180} y={446} anker="middle" farbe={F.kupferHell}>
        Sichtbar
      </Etikett>
      <Unterzeile x={180} y={478} anker="middle">
        rosa, rot oder braun
      </Unterzeile>

      <Becher x={460} farbe={GELB} />
      {/* Teststreifen */}
      <rect x="584" y="150" width="38" height="236" rx="6" fill={F.creme} stroke={F.linie} strokeWidth="3" />
      {[166, 202, 274, 310].map((y) => (
        <rect key={y} x="591" y={y} width="24" height="26" rx="3" fill={F.leise} />
      ))}
      <Folge ab={1.2} von={0}>
        <rect x="591" y="238" width="24" height="26" rx="3" fill={F.kupfer} stroke={F.tief} strokeWidth="2" />
      </Folge>
      <Unterzeile x={690} y={120} anker="end">
        Teststreifen
      </Unterzeile>
      <Unterzeile x={632} y={259} farbe={F.linie}>
        Blut
      </Unterzeile>
      <Etikett x={500} y={446} anker="middle">
        Nur im Test
      </Etikett>
      <Unterzeile x={500} y={478} anker="middle">
        Urin sieht normal aus
      </Unterzeile>

      <path d="M60 540 L660 540" stroke={F.leise} strokeWidth="2" strokeLinecap="round" />
      <Etikett x={180} y={596} anker="middle" farbe={F.kupferHell}>
        immer abklären
      </Etikett>
      <Etikett x={500} y={596} anker="middle">
        erst wiederholen
      </Etikett>
      <Unterzeile x={500} y={628} anker="middle">
        häufig, meist harmlos
      </Unterzeile>
    </Zeichnung>
  );
}
