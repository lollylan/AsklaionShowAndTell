import { Etikett, F, Unterzeile, Wachsen, Zeichnung } from './bausteine';

// Strahlenmenge im Vergleich als Balken (typische Werte in Millisievert): Röntgen des
// Brustkorbs, natürliche Strahlung eines Jahres, CT von Kopf, Brustkorb und Bauch.
// In Bewegung wachsen die Balken nacheinander von links.

const JE_MSV = 56; // Pixel je Millisievert
const ZEILEN: { name: string; wert: number; text: string; natur?: boolean; ct?: boolean }[] = [
  { name: 'Röntgen Brustkorb', wert: 0.04, text: '0,04' },
  { name: 'Natur, ein Jahr', wert: 2.1, text: 'etwa 2', natur: true },
  { name: 'CT Kopf', wert: 2, text: '2', ct: true },
  { name: 'CT Brustkorb', wert: 5, text: '5', ct: true },
  { name: 'CT Bauch', wert: 10, text: '10', ct: true },
];

export default function RoentgenCtMrtStrahlung() {
  return (
    <Zeichnung
      spiegelbar
      titel="Strahlenmenge im Vergleich in Millisievert: Röntgen des Brustkorbs 0,04. Natürliche Strahlung in einem Jahr etwa 2. CT des Kopfes 2, CT des Brustkorbs 5, CT des Bauches 10. MRT und Ultraschall arbeiten ohne Röntgenstrahlen."
    >
      <Unterzeile x={40} y={52}>
        Typische Werte in Millisievert
      </Unterzeile>
      {ZEILEN.map((z, i) => {
        const y = 118 + i * 102;
        const ende = 40 + Math.max(6, Math.round(z.wert * JE_MSV));
        const farbe = z.ct ? F.kupfer : z.natur ? F.leise : F.petrolHell;
        return (
          <g key={z.name}>
            <Etikett x={40} y={y}>
              {z.name}
            </Etikett>
            <Wachsen d={`M40 ${y + 32} L${ende} ${y + 32}`} farbe={farbe} breite={30} dauer={1} ab={0.4 + i * 0.9} kappe="butt" />
            <Unterzeile x={ende + 14} y={y + 40} farbe={F.linie}>
              {z.text}
            </Unterzeile>
          </g>
        );
      })}
      <Etikett x={360} y={676} anker="middle" farbe={F.kupferHell}>
        MRT und Ultraschall: keine Röntgenstrahlen
      </Etikett>
    </Zeichnung>
  );
}
