import { Etikett, F, Folge, KONTUR, Unterzeile, Zeichnung } from './bausteine';

// Vorbeugung nach persönlichem Risiko, drei Zeilen: geringes Risiko – bewegen und trinken;
// erhöhtes Risiko – dazu Kompressionsstrümpfe; hohes Risiko – dazu im Einzelfall eine
// Heparinspritze. In Bewegung erscheinen die Zeilen von oben nach unten.

const REIHEN = [40, 262, 484];
const FARBEN = [F.petrolHell, F.kupferHell, F.kupfer];

function Stufe({ y, stufe }: { y: number; stufe: number }) {
  return (
    <g>
      {[0, 1, 2].map((i) => (
        <rect key={i} x="50" y={y + 18 + (2 - i) * 46} width="44" height="38" rx="8" fill={i <= stufe ? FARBEN[stufe] : 'none'} stroke={F.linie} strokeWidth="3" />
      ))}
    </g>
  );
}

function Leiste({ y }: { y: number }) {
  return <rect x="124" y={y + 96} width="546" height="60" rx="30" fill={F.tief} />;
}

function Fuss({ x, y }: { x: number; y: number }) {
  return <path d={`M${x - 14} ${y - 20} L${x - 14} ${y + 16} L${x + 22} ${y + 16} Q${x + 24} ${y + 4} ${x + 2} ${y} L${x + 2} ${y - 20} Z`} {...KONTUR} strokeWidth="3" fill={F.petrolHell} />;
}

function Glas({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <path d={`M${x - 13} ${y - 18} L${x + 13} ${y - 18} L${x + 9} ${y + 18} L${x - 9} ${y + 18} Z`} fill={F.petrolHell} />
      <path d={`M${x - 13} ${y - 18} L${x + 13} ${y - 18} L${x + 9} ${y + 18} L${x - 9} ${y + 18} Z`} {...KONTUR} strokeWidth="3" />
    </g>
  );
}

function Strumpf({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <path d={`M${x - 12} ${y - 22} L${x + 8} ${y - 22} L${x + 8} ${y + 2} Q${x + 26} ${y + 6} ${x + 24} ${y + 20} L${x - 12} ${y + 20} Z`} {...KONTUR} strokeWidth="3" fill={F.kupferHell} />
      <path d={`M${x - 12} ${y - 12} L${x + 8} ${y - 12} M${x - 12} ${y - 2} L${x + 8} ${y - 2}`} stroke={F.kupfer} strokeWidth="3" />
    </g>
  );
}

function Spritze({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`rotate(-35 ${x} ${y})`}>
      <rect x={x - 16} y={y - 8} width="34" height="16" rx="3" {...KONTUR} strokeWidth="3" fill={F.creme} />
      <path d={`M${x + 18} ${y} L${x + 34} ${y} M${x - 16} ${y} L${x - 28} ${y} M${x - 28} ${y - 9} L${x - 28} ${y + 9}`} {...KONTUR} strokeWidth="3" />
    </g>
  );
}

export default function ReisethromboseStufen() {
  const [a, b, c] = REIHEN;
  return (
    <Zeichnung titel="Vorbeugung der Reisethrombose nach persönlichem Risiko. Geringes Risiko, gesunde Reisende: bewegen und trinken. Erhöhtes Risiko, etwa durch Alter, Pille, Krampfadern oder Gips: dazu Kompressionsstrümpfe. Hohes Risiko, etwa nach früherer Thrombose oder bei Krebs: dazu im Einzelfall eine Spritze.">
      <Folge ab={0.3}>
        <Stufe y={a} stufe={0} />
        <Etikett x={124} y={a + 40}>
          Geringes Risiko
        </Etikett>
        <Unterzeile x={124} y={a + 72}>
          gesund, ohne Risikofaktoren
        </Unterzeile>
        <Leiste y={a} />
        <Fuss x={162} y={a + 126} />
        <Glas x={212} y={a + 126} />
        <Unterzeile x={250} y={a + 134} farbe={F.linie}>
          bewegen und trinken
        </Unterzeile>
      </Folge>

      <path d={`M50 ${b - 22} L670 ${b - 22}`} stroke={F.leise} strokeWidth="2" strokeDasharray="8 8" strokeLinecap="round" />
      <Folge ab={1.8}>
        <Stufe y={b} stufe={1} />
        <Etikett x={124} y={b + 40}>
          Erhöhtes Risiko
        </Etikett>
        <Unterzeile x={124} y={b + 72}>
          Alter, Pille, Krampfadern, Gips …
        </Unterzeile>
        <Leiste y={b} />
        <Strumpf x={164} y={b + 126} />
        <Unterzeile x={206} y={b + 134} farbe={F.linie}>
          dazu Kompressionsstrümpfe
        </Unterzeile>
      </Folge>

      <path d={`M50 ${c - 22} L670 ${c - 22}`} stroke={F.leise} strokeWidth="2" strokeDasharray="8 8" strokeLinecap="round" />
      <Folge ab={3.3}>
        <Stufe y={c} stufe={2} />
        <Etikett x={124} y={c + 40} farbe={F.kupferHell}>
          Hohes Risiko
        </Etikett>
        <Unterzeile x={124} y={c + 72}>
          frühere Thrombose, Krebs …
        </Unterzeile>
        <Leiste y={c} />
        <Spritze x={166} y={c + 126} />
        <Unterzeile x={212} y={c + 134} farbe={F.linie}>
          dazu im Einzelfall eine Spritze
        </Unterzeile>
      </Folge>
    </Zeichnung>
  );
}
