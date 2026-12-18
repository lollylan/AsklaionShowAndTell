import { Etikett, F, Folge, Pfeil, Unterzeile, Zeichnung, Zeiger } from './bausteine';
import { Tropfen } from './haut-infekte-teile';
import { Gebaermutter } from './kinder-mann-frau-teile';

/** Regelschmerzen: Prostaglandine lassen die Gebärmutter sich zusammenziehen, die Schleimhaut wird abgestoßen. */
export default function RegelschmerzenEndometriose() {
  return (
    <Zeichnung titel="Gebärmutter von vorn mit Eileitern und Eierstöcken. Botenstoffe, die Prostaglandine, lassen die Muskelwand sich zusammenziehen. Die Schleimhaut innen wird abgestoßen und fließt als Regelblutung ab. Das Zusammenziehen spürt man als Krampf">
      <g className="regelschmerzen-endometriose-krampf-form">
        <Gebaermutter />
      </g>
      <g fill={F.kupfer} stroke={F.linie} strokeWidth="1.5">
        <circle cx="280" cy="252" r="7" />
        <circle cx="440" cy="252" r="7" />
        <circle cx="312" cy="340" r="6" />
        <circle cx="408" cy="340" r="6" />
      </g>
      <Folge ab={0.8}>
        <Pfeil d="M190 356 L262 330" farbe={F.kupfer} breite={6} />
        <Pfeil d="M530 356 L458 330" farbe={F.kupfer} breite={6} />
        <Pfeil d="M360 108 L360 160" farbe={F.kupfer} breite={6} />
      </Folge>
      <Folge ab={1.8}>
        <Tropfen x={360} y={522} r={11} farbe={F.kupfer} />
        <Tropfen x={360} y={574} r={9} farbe={F.kupfer} />
        <Unterzeile x={392} y={556}>
          Blutung
        </Unterzeile>
      </Folge>

      <Etikett x={500} y={110}>
        Gebärmutter
      </Etikett>
      <Zeiger von={[540, 120]} nach={[448, 196]} />
      <Unterzeile x={500} y={430}>
        Schleimhaut
      </Unterzeile>
      <Zeiger von={[510, 412]} nach={[400, 260]} />
      <Unterzeile x={60} y={430}>
        Prostaglandine
      </Unterzeile>
      <Zeiger von={[150, 410]} nach={[306, 344]} />
      <Etikett x={360} y={650} anker="middle" farbe={F.kupferHell}>
        zieht sich zusammen
      </Etikett>
    </Zeichnung>
  );
}
