import { Etikett, F, Folge, KONTUR, Unterzeile, Zeichnung } from './bausteine';
import { Glied } from './hand-herz-teile';

/** Tischplatte, Oberkante bei y = t. */
function Tisch({ t }: { t: number }) {
  return (
    <g>
      <rect x="40" y={t} width="640" height="22" rx="4" fill={F.leise} opacity="0.4" />
      <line x1="40" y1={t} x2="680" y2={t} stroke={F.linie} strokeWidth="4" strokeLinecap="round" />
    </g>
  );
}

/** Tischtest: oben liegt die Hand flach auf, unten bleibt eine Lücke unter Hand und Fingern. */
export default function DupuytrenTischtest() {
  const t1 = 270;
  const t2 = 600;
  return (
    <Zeichnung titel="Tischtest, Hand von der Seite. Oben liegt die Hand ganz flach auf dem Tisch: alles in Ordnung. Unten liegt sie nicht mehr flach, weil ein Finger krumm ist; unter Hand und Finger bleibt eine Lücke. Dann ist es Zeit für die Handchirurgie">
      <Etikett x={60} y={90}>
        Hand liegt flach
      </Etikett>
      <path d="M560 70 L586 96 L636 40" fill="none" stroke={F.petrolHell} strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
      <Tisch t={t1} />
      <Glied d={`M420 ${t1 - 21} L640 ${t1 - 21}`} breite={34} />
      <Glied d={`M60 ${t1 - 36} L430 ${t1 - 36}`} breite={64} />

      <Folge ab={0.8}>
        <Etikett x={60} y={380} farbe={F.kupferHell}>
          Hand liegt nicht flach
        </Etikett>
        <Unterzeile x={60} y={414}>
          Zeit für die Handchirurgie
        </Unterzeile>
        <Tisch t={t2} />
        <Glied d={`M410 ${t2 - 118} L492 ${t2 - 104} Q520 ${t2 - 98} 532 ${t2 - 70} L556 ${t2 - 20}`} breite={34} farbe={F.kupferHell} />
        <Glied d={`M60 ${t2 - 36} L250 ${t2 - 40} Q330 ${t2 - 118} 420 ${t2 - 118}`} breite={64} />
      </Folge>

      {/* die Lücke unter der Hand */}
      <Folge ab={2.0}>
        <path d={`M440 ${t2 - 12} V${t2 - 70}`} {...KONTUR} stroke={F.kupfer} strokeWidth={5} markerEnd="url(#pfeilspitze)" markerStart="url(#pfeilspitze)" />
      </Folge>
    </Zeichnung>
  );
}
