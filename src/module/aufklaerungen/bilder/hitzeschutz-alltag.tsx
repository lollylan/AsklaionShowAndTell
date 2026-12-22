import { Etikett, F, Folge, KONTUR, Unterzeile, Wachsen, Zeichnung } from './bausteine';

// Vier Regeln für heiße Tage: nachts lüften und tags abdunkeln, trinken, Mittagshitze meiden
// (der Mittagsbogen der Uhr zeichnet sich), kühlen. Die Kacheln erscheinen nacheinander.

const FELDER: { x: number; y: number; oben: string; unten: string }[] = [
  { x: 190, y: 60, oben: 'Nachts lüften', unten: 'tags abdunkeln' },
  { x: 530, y: 60, oben: 'Trinken', unten: 'auch ohne Durst' },
  { x: 190, y: 380, oben: 'Mittags drinnen', unten: 'morgens, abends raus' },
  { x: 530, y: 380, oben: 'Kühlen', unten: 'Armbad, feuchte Tücher' },
];

function Fenster({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <rect x={x - 70} y={y - 60} width="140" height="130" rx="8" {...KONTUR} fill={F.tief} />
      <path d={`M${x} ${y - 60} L${x} ${y + 70}`} {...KONTUR} />
      {/* links offen mit Mond, rechts Rollladen zu */}
      <path d={`M${x - 44} ${y - 30} a18 18 0 1 0 14 30 a15 15 0 0 1 -14 -30 Z`} fill={F.leise} />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <path key={i} d={`M${x + 6} ${y - 48 + i * 21} L${x + 64} ${y - 48 + i * 21}`} stroke={F.kupferHell} strokeWidth="9" strokeLinecap="round" />
      ))}
    </g>
  );
}

function Glas({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <path d={`M${x - 36} ${y - 22} L${x + 36} ${y - 22} L${x + 28} ${y + 66} L${x - 28} ${y + 66} Z`} fill={F.petrolHell} />
      <path d={`M${x - 40} ${y - 60} L${x + 40} ${y - 60} L${x + 28} ${y + 70} L${x - 28} ${y + 70} Z`} {...KONTUR} />
    </g>
  );
}

function Uhr({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r="66" {...KONTUR} fill={F.creme} />
      {/* die Stunden um den Mittag als Kreisausschnitt */}
      <Wachsen d={`M${x - 16.5} ${y - 28.6} A33 33 0 0 1 ${x + 28.6} ${y + 16.5}`} farbe={F.kupfer} breite={66} dauer={2.5} ab={2.4} kappe="butt" />
      <circle cx={x} cy={y} r="66" {...KONTUR} />
      <path d={`M${x} ${y - 58} l0 10 M${x + 58} ${y} l-10 0 M${x} ${y + 58} l0 -10 M${x - 58} ${y} l10 0`} stroke={F.tief} strokeWidth="4" strokeLinecap="round" />
    </g>
  );
}

function Becken({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <path d={`M${x - 80} ${y + 6} L${x + 80} ${y + 6} C${x + 76} ${y + 60} ${x + 50} ${y + 70} ${x} ${y + 70} C${x - 50} ${y + 70} ${x - 76} ${y + 60} ${x - 80} ${y + 6} Z`} {...KONTUR} fill={F.petrolHell} />
      <path d={`M${x - 60} ${y + 26} q14 -10 28 0 t28 0 t28 0 t28 0`} {...KONTUR} stroke={F.linie} strokeWidth="3" />
      {/* Unterarm im Wasser */}
      <path d={`M${x + 70} ${y - 60} L${x + 6} ${y + 30}`} stroke={F.creme} strokeWidth="26" strokeLinecap="round" />
      <path d={`M${x - 40} ${y - 50} q-8 14 0 22 q8 -8 0 -22 Z M${x - 10} ${y - 64} q-8 14 0 22 q8 -8 0 -22 Z`} fill={F.linie} />
    </g>
  );
}

export default function HitzeschutzAlltag() {
  const bilder = [Fenster, Glas, Uhr, Becken];
  return (
    <Zeichnung titel="So kommen Sie durch heiße Tage: nachts lüften und tagsüber abdunkeln, regelmäßig trinken auch ohne Durst, die Mittagshitze meiden und sich mit Armbädern und feuchten Tüchern kühlen.">
      {FELDER.map((f, i) => {
        const Bild = bilder[i];
        return (
          <Folge key={f.oben} ab={i * 1.2}>
            <Bild x={f.x} y={f.y + 110} />
            <Etikett x={f.x} y={f.y + 232} anker="middle">
              {f.oben}
            </Etikett>
            <Unterzeile x={f.x} y={f.y + 262} anker="middle">
              {f.unten}
            </Unterzeile>
          </Folge>
        );
      })}
      <path d="M360 60 L360 660 M40 352 L680 352" stroke={F.leise} strokeWidth="2" strokeDasharray="4 10" opacity="0.5" />
    </Zeichnung>
  );
}
