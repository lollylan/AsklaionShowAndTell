import { Etikett, F, Folge, Unterzeile, Wachsen, Zeichnung, Zeiger } from './bausteine';

// Schnitt durch die Haut über dem Steißbein: kleine Öffnungen an der Oberfläche, darunter ein Gang
// und ein Hohlraum, in dem Haare stecken; tief darunter der Knochen, der nicht beteiligt ist.
// In Bewegung bohrt sich ein loses Haar durch die Öffnung in die Tiefe, dann erscheint die Entzündung.

const OBEN = 250; // Hautoberfläche
const HAARE = [
  'M300 392 C330 372 372 404 410 384',
  'M316 418 C350 438 384 400 424 414',
  'M336 372 C352 396 392 372 404 402',
];

export default function Steissbeinfistel() {
  return (
    <Zeichnung titel="Schnitt durch die Haut über dem Steißbein: An der Oberfläche liegen kleine Öffnungen. Von dort führt ein Gang in einen Hohlraum unter der Haut, in dem Haare stecken und der sich entzündet. Der Steißbeinknochen liegt tiefer und ist nicht beteiligt.">
      {/* Schichten */}
      <rect x="40" y={OBEN + 110} width="640" height="230" rx="10" fill={F.petrolDunkel} />
      <rect x="40" y={OBEN + 30} width="640" height="84" fill={F.petrol} />
      <rect x="40" y={OBEN} width="640" height="32" fill={F.petrolHell} />
      <path d={`M40 ${OBEN} L680 ${OBEN}`} stroke={F.linie} strokeWidth="4" strokeLinecap="round" />

      {/* Steißbein */}
      <g fill={F.creme} stroke={F.linie} strokeWidth="4" strokeLinejoin="round">
        <path d="M150 540 L270 528 L276 574 L156 584 Z" />
        <path d="M292 528 L392 536 L388 578 L296 572 Z" />
        <path d="M410 540 L490 556 L480 590 L404 580 Z" />
        <path d="M506 562 L560 582 L548 606 L498 592 Z" />
      </g>

      {/* Entzündung um Gang und Hohlraum */}
      <Folge ab={2.6} von={0}>
        <ellipse cx="362" cy="396" rx="104" ry="64" fill={F.kupfer} fillOpacity="0.55" />
      </Folge>

      {/* Öffnungen, Gang, Hohlraum */}
      <path d={`M300 ${OBEN - 2} L300 ${OBEN + 60} C300 ${OBEN + 100} 320 ${OBEN + 110} 336 ${OBEN + 120}`} fill="none" stroke={F.tief} strokeWidth="14" strokeLinecap="round" />
      <path d={`M420 ${OBEN - 2} L420 ${OBEN + 50} C420 ${OBEN + 96} 404 ${OBEN + 106} 392 ${OBEN + 116}`} fill="none" stroke={F.tief} strokeWidth="12" strokeLinecap="round" />
      <ellipse cx="362" cy="396" rx="82" ry="44" fill={F.tief} stroke={F.linie} strokeWidth="4" />
      <g fill="none" stroke={F.creme} strokeWidth="3" strokeLinecap="round">
        {HAARE.map((d) => (
          <path key={d} d={d} />
        ))}
      </g>

      {/* ein loses Haar wandert hinein */}
      <Wachsen d={`M236 ${OBEN - 26} C262 ${OBEN - 30} 296 ${OBEN - 20} 300 ${OBEN + 30} C302 ${OBEN + 80} 314 ${OBEN + 104} 340 ${OBEN + 126}`} farbe={F.creme} breite={3} dauer={2.2} ab={0.4} />

      <Etikett x={60} y={110}>
        Kleine Öffnungen
      </Etikett>
      <Unterzeile x={60} y={140}>
        in der Gesäßfalte
      </Unterzeile>
      <Zeiger von={[300, 150]} nach={[300, OBEN - 2]} />
      <Zeiger von={[300, 150]} nach={[420, OBEN - 2]} />

      <Etikett x={660} y={110} anker="end" farbe={F.kupferHell}>
        Hohlraum mit Haaren
      </Etikett>
      <Unterzeile x={660} y={140} anker="end">
        entzündet sich, kann eitern
      </Unterzeile>
      <Zeiger von={[560, 152]} nach={[430, 388]} />

      <Unterzeile x={56} y={OBEN - 14}>
        Haut
      </Unterzeile>

      <Etikett x={660} y={520} anker="end">
        Steißbein
      </Etikett>

      <Etikett x={360} y={650} anker="middle">
        Der Knochen ist nicht beteiligt
      </Etikett>
      <Unterzeile x={360} y={682} anker="middle">
        auch der Darm hat damit nichts zu tun
      </Unterzeile>
    </Zeichnung>
  );
}
