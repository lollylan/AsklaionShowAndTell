import { Etikett, F, Folge, KONTUR, Unterzeile, Zeichnung } from './bausteine';

// Medikamente bei Hitze in drei Zeilen: Plan vor dem Sommer prüfen lassen, bei Herzschwäche
// täglich wiegen, kühl lagern. Die Zeilen erscheinen nacheinander.

const ZEILEN = [170, 370, 570];

export default function HitzeschutzMedikamente() {
  const [a, b, c] = ZEILEN;
  return (
    <Zeichnung titel="Medikamente bei Hitze: den Medikamentenplan vor dem Sommer ärztlich prüfen lassen, nichts allein absetzen, bei Herzschwäche täglich wiegen und Medikamente kühl lagern, meist nicht über 25 Grad und nie im Auto.">
      <Etikett x={360} y={66} anker="middle">
        Medikamente bei Hitze
      </Etikett>

      <Folge ab={0.3}>
        <circle cx="120" cy={a} r="70" {...KONTUR} fill={F.petrolDunkel} />
        <g transform={`rotate(-35 104 ${a - 6})`}>
          <rect x="66" y={a - 22} width="76" height="32" rx="16" fill={F.creme} stroke={F.linie} strokeWidth="3" />
          <path d={`M104 ${a - 22} L126 ${a - 22} A16 16 0 0 1 126 ${a + 10} L104 ${a + 10} Z`} fill={F.kupfer} />
        </g>
        <circle cx="146" cy={a + 26} r="18" fill={F.creme} stroke={F.linie} strokeWidth="3" />
        <path d={`M133 ${a + 26} L159 ${a + 26}`} stroke={F.leise} strokeWidth="3" />
        <Etikett x={220} y={a - 8}>
          Plan vor dem Sommer prüfen
        </Etikett>
        <Unterzeile x={220} y={a + 24}>
          Wassertabletten, Blutdruckmittel …
        </Unterzeile>
        <Unterzeile x={220} y={a + 52} farbe={F.kupferHell}>
          nichts allein absetzen
        </Unterzeile>
      </Folge>

      <Folge ab={1.6}>
        <circle cx="120" cy={b} r="70" {...KONTUR} fill={F.petrolDunkel} />
        <rect x="76" y={b - 34} width="88" height="72" rx="14" {...KONTUR} fill={F.petrol} />
        <path d={`M96 ${b - 4} A24 24 0 0 1 144 ${b - 4} Z`} fill={F.creme} stroke={F.linie} strokeWidth="3" />
        <path d={`M120 ${b - 6} L132 ${b - 22}`} stroke={F.kupfer} strokeWidth="4" strokeLinecap="round" />
        <Etikett x={220} y={b - 8}>
          Täglich wiegen
        </Etikett>
        <Unterzeile x={220} y={b + 24}>
          bei Herzschwäche
        </Unterzeile>
      </Folge>

      <Folge ab={2.9}>
        <circle cx="120" cy={c} r="70" {...KONTUR} fill={F.petrolDunkel} />
        <rect x="110" y={c - 46} width="20" height="62" rx="10" {...KONTUR} fill={F.creme} />
        <circle cx="120" cy={c + 30} r="18" fill={F.petrolHell} stroke={F.linie} strokeWidth="4" />
        <rect x="115" y={c - 8} width="10" height="30" fill={F.petrolHell} />
        <path d={`M140 ${c - 30} l14 0 M140 ${c - 12} l14 0`} stroke={F.leise} strokeWidth="3" strokeLinecap="round" />
        <Etikett x={220} y={c - 8}>
          Kühl lagern
        </Etikett>
        <Unterzeile x={220} y={c + 24}>
          meist nicht über 25 Grad
        </Unterzeile>
        <Unterzeile x={220} y={c + 52}>
          nie im Auto oder in der Sonne
        </Unterzeile>
      </Folge>
    </Zeichnung>
  );
}
