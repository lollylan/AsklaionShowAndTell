import { Etikett, F, Folge, KONTUR, Unterzeile, Zeichnung } from './bausteine';

// Vorbeugen in drei Zeilen: impfen, Wunden beobachten, Infekte bei schwacher Abwehr früh zeigen.
// In Bewegung erscheinen die Zeilen nacheinander.

const ZEILEN = [150, 360, 570];
const IX = 130;
const TX = 240;

function Kreis({ y }: { y: number }) {
  return <circle cx={IX} cy={y} r="76" fill={F.petrolDunkel} stroke={F.leise} strokeWidth="2" />;
}

export default function SepsisVorbeugen() {
  const [a, b, c] = ZEILEN;
  return (
    <Zeichnung titel="Drei Wege, einer Sepsis vorzubeugen: sich impfen lassen, etwa gegen Pneumokokken und Grippe, Wunden reinigen und beobachten, und Infekte bei chronischer Krankheit oder schwacher Abwehr früh ärztlich zeigen.">
      <Folge ab={0.3}>
        <Kreis y={a} />
        {/* Spritze */}
        <g transform={`rotate(-40 ${IX} ${a})`}>
          <rect x={IX - 34} y={a - 13} width="56" height="26" rx="4" {...KONTUR} fill={F.petrolHell} />
          <rect x={IX - 34} y={a - 11} width="26" height="22" fill={F.kupferHell} />
          <path d={`M${IX + 22} ${a} L${IX + 54} ${a}`} stroke={F.linie} strokeWidth="3" strokeLinecap="round" />
          <path d={`M${IX - 34} ${a} L${IX - 52} ${a} M${IX - 52} ${a - 14} L${IX - 52} ${a + 14}`} stroke={F.linie} strokeWidth="5" strokeLinecap="round" />
        </g>
      </Folge>
      <Folge ab={1.2}>
        <Kreis y={b} />
        {/* Pflaster */}
        <g transform={`rotate(-30 ${IX} ${b})`}>
          <rect x={IX - 54} y={b - 20} width="108" height="40" rx="20" {...KONTUR} fill={F.kupferHell} />
          <rect x={IX - 18} y={b - 20} width="36" height="40" fill={F.creme} stroke={F.linie} strokeWidth="3" />
          <g fill={F.kupfer}>
            <circle cx={IX - 38} cy={b - 6} r="3" />
            <circle cx={IX - 30} cy={b + 8} r="3" />
            <circle cx={IX + 38} cy={b + 6} r="3" />
            <circle cx={IX + 30} cy={b - 8} r="3" />
          </g>
        </g>
      </Folge>
      <Folge ab={2.1}>
        <Kreis y={c} />
        {/* Fieberthermometer */}
        <g transform={`rotate(-40 ${IX} ${c})`}>
          <rect x={IX - 50} y={c - 11} width="92" height="22" rx="11" {...KONTUR} fill={F.petrolHell} />
          <rect x={IX - 30} y={c - 4} width="44" height="8" rx="4" fill={F.kupfer} />
          <path d={`M${IX + 42} ${c} L${IX + 58} ${c}`} stroke={F.linie} strokeWidth="6" strokeLinecap="round" />
        </g>
      </Folge>

      <Etikett x={TX} y={a - 6}>
        Impfen lassen
      </Etikett>
      <Unterzeile x={TX} y={a + 28}>
        Pneumokokken, Grippe
      </Unterzeile>
      <Etikett x={TX} y={b - 6}>
        Wunden beobachten
      </Etikett>
      <Unterzeile x={TX} y={b + 28}>
        Rötung, Eiter, mehr Schmerz: zeigen
      </Unterzeile>
      <Etikett x={TX} y={c - 6}>
        Infekte ernst nehmen
      </Etikett>
      <Unterzeile x={TX} y={c + 28}>
        bei schwacher Abwehr früh zum Arzt
      </Unterzeile>
    </Zeichnung>
  );
}
