import { Etikett, F, Folge, Unterzeile, Zeichnung } from './bausteine';

// Wer hat gestochen? Vier Felder mit Insekt und typischem Stichbild auf einem Stück Haut:
// Mücke (einzelne Quaddeln), Bremse (große, schmerzhafte Schwellung), Floh (Gruppe kleiner
// Punkte), Bettwanze (Stiche in einer Reihe). In Bewegung erscheinen die Stiche nacheinander.

const FELDER: [number, number][] = [
  [190, 220],
  [530, 220],
  [190, 540],
  [530, 540],
];

function Haut({ x, y }: { x: number; y: number }) {
  return <rect x={x - 130} y={y - 60} width="260" height="120" rx="22" fill={F.creme} stroke={F.linie} strokeWidth="4" />;
}

function Quaddel({ x, y, r }: { x: number; y: number; r: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill={F.kupferHell} />
      <circle cx={x} cy={y} r={Math.max(3, r / 4)} fill={F.kupfer} />
    </g>
  );
}

function Muecke({ x, y }: { x: number; y: number }) {
  return (
    <g stroke={F.linie} strokeWidth="3" strokeLinecap="round" fill="none">
      <path d={`M${x - 8} ${y + 4} l-14 22 M${x} ${y + 6} l-2 24 M${x + 8} ${y + 4} l12 22`} />
      <path d={`M${x - 20} ${y - 2} l-16 10`} />
      <ellipse cx={x + 8} cy={y - 12} rx="20" ry="7" fill={F.petrolHell} transform={`rotate(-25 ${x + 8} ${y - 12})`} />
      <ellipse cx={x + 4} cy={y} rx="20" ry="6" fill={F.linie} />
      <circle cx={x - 18} cy={y - 2} r="6" fill={F.linie} />
    </g>
  );
}

function Bremse({ x, y }: { x: number; y: number }) {
  return (
    <g stroke={F.linie} strokeWidth="3" strokeLinecap="round">
      <ellipse cx={x + 16} cy={y - 14} rx="24" ry="9" fill={F.petrolHell} transform={`rotate(-20 ${x + 16} ${y - 14})`} />
      <ellipse cx={x + 16} cy={y + 14} rx="24" ry="9" fill={F.petrolHell} transform={`rotate(20 ${x + 16} ${y + 14})`} />
      <ellipse cx={x + 4} cy={y} rx="24" ry="13" fill={F.linie} />
      <circle cx={x - 22} cy={y} r="11" fill={F.kupferHell} />
    </g>
  );
}

function Floh({ x, y }: { x: number; y: number }) {
  return (
    <g stroke={F.linie} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none">
      <path d={`M${x + 8} ${y + 10} l14 -12 l12 26 M${x - 4} ${y + 12} l-6 16 M${x - 14} ${y + 10} l-10 14`} />
      <ellipse cx={x} cy={y} rx="22" ry="15" fill={F.linie} />
      <circle cx={x - 22} cy={y - 2} r="7" fill={F.linie} />
    </g>
  );
}

function Wanze({ x, y }: { x: number; y: number }) {
  return (
    <g stroke={F.linie} strokeWidth="3" strokeLinecap="round" fill="none">
      <path d={`M${x - 10} ${y - 14} l-10 -12 M${x + 2} ${y - 16} l0 -14 M${x + 14} ${y - 14} l10 -12 M${x - 10} ${y + 14} l-10 12 M${x + 2} ${y + 16} l0 14 M${x + 14} ${y + 14} l10 12`} />
      <ellipse cx={x + 4} cy={y} rx="24" ry="17" fill={F.kupfer} />
      <path d={`M${x} ${y - 15} l0 30 M${x + 12} ${y - 13} l0 26`} strokeWidth="2" />
      <circle cx={x - 22} cy={y} r="7" fill={F.kupfer} />
    </g>
  );
}

export default function Insektenstiche() {
  const [a, b, c, d] = FELDER;
  return (
    <Zeichnung titel="Wer hat gestochen? Mücke: einzelne juckende Quaddeln. Bremse: schmerzhafter Stich mit starker Schwellung. Floh: Gruppen kleiner roter Punkte am Knöchel. Bettwanze: mehrere Stiche in einer Reihe.">
      {FELDER.map(([x, y]) => (
        <Haut key={`${x}-${y}`} x={x} y={y} />
      ))}

      <Muecke x={a[0] - 80} y={a[1] - 110} />
      <Etikett x={a[0] - 30} y={a[1] - 98}>
        Mücke
      </Etikett>
      <Folge ab={0.5} von={0}>
        <Quaddel x={a[0] - 50} y={a[1] - 12} r={17} />
        <Quaddel x={a[0] + 56} y={a[1] + 16} r={15} />
      </Folge>
      <Unterzeile x={a[0]} y={a[1] + 96} anker="middle">
        einzelne Quaddeln
      </Unterzeile>

      <Bremse x={b[0] - 80} y={b[1] - 110} />
      <Etikett x={b[0] - 30} y={b[1] - 98}>
        Bremse
      </Etikett>
      <Folge ab={1.5} von={0}>
        <Quaddel x={b[0]} y={b[1]} r={44} />
      </Folge>
      <Unterzeile x={b[0]} y={b[1] + 96} anker="middle">
        schmerzt, schwillt stark
      </Unterzeile>

      <Floh x={c[0] - 80} y={c[1] - 112} />
      <Etikett x={c[0] - 30} y={c[1] - 98}>
        Floh
      </Etikett>
      <Folge ab={2.5} von={0}>
        <g fill={F.kupfer}>
          <circle cx={c[0] - 24} cy={c[1] - 14} r="7" />
          <circle cx={c[0] + 4} cy={c[1] - 22} r="7" />
          <circle cx={c[0] + 26} cy={c[1] - 2} r="7" />
          <circle cx={c[0] - 6} cy={c[1] + 8} r="7" />
          <circle cx={c[0] + 14} cy={c[1] + 26} r="7" />
          <circle cx={c[0] - 30} cy={c[1] + 24} r="7" />
        </g>
      </Folge>
      <Unterzeile x={c[0]} y={c[1] + 96} anker="middle">
        Gruppen am Knöchel
      </Unterzeile>

      <Wanze x={d[0] - 80} y={d[1] - 110} />
      <Etikett x={d[0] - 30} y={d[1] - 98}>
        Bettwanze
      </Etikett>
      <Folge ab={3.5} von={0}>
        <Quaddel x={d[0] - 84} y={d[1] + 14} r={13} />
        <Quaddel x={d[0] - 28} y={d[1] + 2} r={13} />
        <Quaddel x={d[0] + 28} y={d[1] - 6} r={13} />
        <Quaddel x={d[0] + 84} y={d[1] - 16} r={13} />
      </Folge>
      <Unterzeile x={d[0]} y={d[1] + 96} anker="middle">
        Stiche in einer Reihe
      </Unterzeile>
    </Zeichnung>
  );
}
