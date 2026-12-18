import { Etikett, F, Folge, Unterzeile, Zeichnung, Zeiger } from './bausteine';
import { Glied } from './hand-herz-teile';

/** Bein von der Seite (Blick von außen, vorn ist rechts), vor der Kniescheibe eine pralle Schwellung. */
export default function SchleimbeutelentzuendungKnie() {
  return (
    <Zeichnung titel="Bein von der Seite, vorn ist rechts. Vor der Kniescheibe sitzt eine pralle Schwellung, der entzündete Schleimbeutel. Daneben ein Kniekissen: die Beschwerden kommen oft nach viel Knien">
      {/* Oberschenkel, Unterschenkel, Fuß */}
      <Glied d="M246 100 L300 350 L270 600 L380 622" breite={100} />
      {/* Kniescheibe */}
      <ellipse cx="348" cy="346" rx="18" ry="40" fill={F.creme} stroke={F.linie} strokeWidth="3" />
      <g className="schleimbeutelentzuendung-knie-beule-form">
        <ellipse cx="384" cy="350" rx="34" ry="50" fill={F.kupfer} stroke={F.linie} strokeWidth="4" />
      </g>

      <Etikett x={440} y={300} farbe={F.kupferHell}>
        geschwollen
      </Etikett>
      <Unterzeile x={440} y={334}>
        vor der Kniescheibe
      </Unterzeile>
      <Zeiger von={[434, 318]} nach={[410, 340]} />

      {/* Kniekissen */}
      <Folge ab={2.2}>
        <rect x="470" y="520" width="190" height="56" rx="24" fill={F.petrol} stroke={F.linie} strokeWidth="4" />
        <path d="M500 548 H630" stroke={F.leise} strokeWidth="3" strokeLinecap="round" strokeDasharray="10 10" />
        <Unterzeile x={565} y={624} anker="middle">
          oft nach viel Knien
        </Unterzeile>
      </Folge>
    </Zeichnung>
  );
}
