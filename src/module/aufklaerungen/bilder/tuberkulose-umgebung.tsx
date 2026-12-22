import { Etikett, F, Folge, Unterzeile, Wachsen, Zeichnung, Zeiger } from './bausteine';

// Umgebungsuntersuchung: in der Mitte die erkrankte Person, im inneren Kreis der Haushalt, im
// äußeren Kreis weitere enge Kontakte. In Bewegung zeichnen sich die Kreise von innen nach außen,
// die Kontaktpersonen erscheinen danach.

const MX = 360;
const MY = 320;
const INNEN = 118;
const AUSSEN = 215;

function Person({ x, y, farbe, gross = false }: { x: number; y: number; farbe: string; gross?: boolean }) {
  const s = gross ? 1.35 : 1;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-24 34 C-24 10 -12 2 0 2 C12 2 24 10 24 34 Z" fill={farbe} stroke={F.linie} strokeWidth="3" strokeLinejoin="round" />
      <circle cx="0" cy="-14" r="15" fill={farbe} stroke={F.linie} strokeWidth="3" />
    </g>
  );
}

function aufKreis(radius: number, grad: number): [number, number] {
  const w = (grad * Math.PI) / 180;
  return [Math.round(MX + radius * Math.cos(w)), Math.round(MY + radius * Math.sin(w))];
}

const kreis = (r: number) => `M${MX} ${MY - r} A${r} ${r} 0 1 1 ${MX - 0.1} ${MY - r}`;

export default function TuberkuloseUmgebung() {
  return (
    <Zeichnung titel="In der Mitte die erkrankte Person. Im inneren Kreis stehen die Menschen aus dem Haushalt, im äußeren Kreis weitere enge Kontakte aus Arbeit oder Schule. Das Gesundheitsamt lässt die engen Kontaktpersonen untersuchen.">
      <Wachsen d={kreis(INNEN)} farbe={F.kupferHell} breite={4} dauer={1.6} ab={0.3} />
      <Wachsen d={kreis(AUSSEN)} farbe={F.leise} breite={3} dauer={2.2} ab={1.9} />

      <Person x={MX} y={MY} farbe={F.kupfer} gross />

      {[45, 135, 225, 315].map((g, i) => {
        const [x, y] = aufKreis(INNEN, g);
        return (
          <Folge key={g} ab={1 + i * 0.25} von={0.15}>
            <Person x={x} y={y} farbe={F.kupferHell} />
          </Folge>
        );
      })}
      {[0, 60, 120, 180, 240, 300].map((g, i) => {
        const [x, y] = aufKreis(AUSSEN, g);
        return (
          <Folge key={g} ab={2.8 + i * 0.25} von={0.15}>
            <Person x={x} y={y} farbe={F.petrolHell} />
          </Folge>
        );
      })}

      <Etikett x={30} y={60} farbe={F.kupferHell}>
        Haushalt
      </Etikett>
      <Zeiger von={[110, 74]} nach={[258, 212]} />
      <Etikett x={690} y={60} anker="end">
        Arbeit, Schule
      </Etikett>
      <Zeiger von={[590, 74]} nach={[490, 112]} />

      <Etikett x={360} y={626} anker="middle" farbe={F.kupferHell}>
        Enge Kontakte werden untersucht
      </Etikett>
      <Unterzeile x={360} y={658} anker="middle">
        das Gesundheitsamt meldet sich
      </Unterzeile>
    </Zeichnung>
  );
}
