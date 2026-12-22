import { Etikett, F, Folge, Unterzeile, Zeichnung } from './bausteine';

// Tastbefund im Vergleich: links ein kleiner, weicher, verschieblicher Knoten unter der Haut,
// rechts ein großer, harter, festsitzender. In Bewegung gleitet der linke Knoten hin und her,
// der rechte rührt sich nicht.

const LINKS = ['unter 1 cm', 'weich', 'verschieblich', 'tut beim Drücken weh'];
const RECHTS = ['über 2 cm', 'hart', 'sitzt fest', 'schmerzlos, wächst'];

function Liste({ x, zeilen, farbe }: { x: number; zeilen: string[]; farbe: string }) {
  return (
    <>
      {zeilen.map((z, i) => (
        <g key={z}>
          <circle cx={x} cy={412 + i * 52} r="6" fill={farbe} />
          <Unterzeile x={x + 20} y={420 + i * 52} farbe={F.linie}>
            {z}
          </Unterzeile>
        </g>
      ))}
    </>
  );
}

export default function GeschwolleneLymphknotenTasten() {
  return (
    <Zeichnung titel="Zwei Lymphknoten unter der Haut im Vergleich. Links eher harmlos: unter einem Zentimeter, weich, verschieblich, beim Drücken schmerzhaft. Rechts abklären: über zwei Zentimeter, hart, sitzt fest, schmerzlos und wächst. Knoten über dem Schlüsselbein immer zeigen.">
      <path d="M360 60 L360 600" stroke={F.leise} strokeWidth="2" strokeDasharray="6 10" />

      {/* links: eher harmlos */}
      <Etikett x={185} y={84} anker="middle">
        eher harmlos
      </Etikett>
      <path d="M50 190 Q185 150 320 190" fill="none" stroke={F.linie} strokeWidth="4" strokeLinecap="round" />
      <path d="M50 190 Q185 150 320 190 L320 330 L50 330 Z" fill={F.petrolDunkel} opacity="0.6" />
      <g className="geschwollene-lymphknoten-tasten-lose">
        <ellipse cx="185" cy="250" rx="34" ry="24" fill={F.petrolHell} stroke={F.linie} strokeWidth="4" />
      </g>
      <path d="M112 250 L136 250 M234 250 L258 250" stroke={F.leise} strokeWidth="4" strokeLinecap="round" markerEnd="url(#pfeilspitze)" markerStart="url(#pfeilspitze)" />
      <Liste x={70} zeilen={LINKS} farbe={F.petrolHell} />

      {/* rechts: abklären */}
      <Folge ab={1.2}>
        <Etikett x={535} y={84} anker="middle" farbe={F.kupferHell}>
          abklären
        </Etikett>
        <path d="M400 190 Q535 130 670 190" fill="none" stroke={F.linie} strokeWidth="4" strokeLinecap="round" />
        <path d="M400 190 Q535 130 670 190 L670 330 L400 330 Z" fill={F.petrolDunkel} opacity="0.6" />
        <path d="M470 250 C466 210 500 186 540 190 C584 194 606 222 602 256 C598 292 566 308 530 304 C496 300 474 284 470 250 Z" fill={F.kupfer} stroke={F.linie} strokeWidth="4" />
        <path d="M478 286 L452 318 M530 304 L526 330 M592 284 L620 318" stroke={F.kupferHell} strokeWidth="4" strokeLinecap="round" />
        <Liste x={420} zeilen={RECHTS} farbe={F.kupfer} />
      </Folge>

      <Folge ab={2.4}>
        <Etikett x={360} y={654} anker="middle" farbe={F.kupferHell}>
          Über dem Schlüsselbein
        </Etikett>
        <Unterzeile x={360} y={686} anker="middle">
          immer zeigen
        </Unterzeile>
      </Folge>
    </Zeichnung>
  );
}
