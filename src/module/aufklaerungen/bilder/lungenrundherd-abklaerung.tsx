import { Etikett, F, Folge, KONTUR, Unterzeile, Wachsen, Zeichnung, Zeiger } from './bausteine';

// Abklärung: Schnittbild durch den Brustkorb (wie im CT, Blick von den Füßen her) mit dem
// Rundherd in einer Lunge und einer feinen Nadel, die von außen eine Gewebeprobe holt.
// Darunter die drei Schritte.

const SCHRITTE: { y: number; name: string; text: string }[] = [
  { y: 540, name: 'PET-CT', text: 'zeigt, ob der Herd aktiv ist' },
  { y: 606, name: 'Gewebeprobe', text: 'Nadel oder Lungenspiegelung' },
  { y: 672, name: 'Operation', text: 'manchmal gleich, durch kleine Schnitte' },
];

export default function LungenrundherdAbklaerung() {
  return (
    <Zeichnung titel="Schnittbild durch den Brustkorb wie im CT: beide Lungen, dazwischen Herz und hinten die Wirbelsäule. In einer Lunge sitzt ein Rundherd; eine feine Nadel führt von außen durch die Brustwand in den Herd und entnimmt eine Gewebeprobe. Darunter die Schritte PET-CT, Gewebeprobe und Operation">
      {/* Körperquerschnitt */}
      <ellipse cx="330" cy="290" rx="250" ry="180" fill={F.petrol} stroke={F.linie} strokeWidth="4" />
      {/* Lungen: dunkel, weil voller Luft */}
      <path d="M300 160 C220 130 120 190 118 290 C116 380 200 430 286 420 C296 340 280 250 300 160 Z" fill={F.tief} stroke={F.linie} strokeWidth="3" />
      <path d="M372 160 C452 130 542 190 544 290 C546 380 470 430 392 420 C420 350 420 240 372 160 Z" fill={F.tief} stroke={F.linie} strokeWidth="3" />
      {/* Herz */}
      <path d="M306 190 C350 170 400 220 402 290 C404 350 360 372 316 360 C292 320 290 240 306 190 Z" fill={F.petrolDunkel} stroke={F.linie} strokeWidth="3" />
      {/* Wirbelsäule */}
      <circle cx="334" cy="420" r="26" fill={F.creme} stroke={F.linie} strokeWidth="3" />
      <path d="M334 446 L334 464" {...KONTUR} stroke={F.creme} strokeWidth="10" />

      {/* Rundherd */}
      <circle cx="486" cy="248" r="15" fill={F.kupfer} stroke={F.linie} strokeWidth="3" />

      {/* Nadel von außen in den Herd */}
      <Wachsen d="M690 204 L494 246" farbe={F.creme} breite={4} dauer={1.8} ab={1} />
      <path d="M690 190 L702 218" {...KONTUR} stroke={F.creme} strokeWidth="7" />

      <Zeiger von={[468, 74]} nach={[484, 230]} />
      <Etikett x={480} y={62} anker="middle" farbe={F.kupferHell}>
        Rundherd
      </Etikett>
      <Etikett x={700} y={150} anker="end">
        Feine Nadel
      </Etikett>
      <Unterzeile x={40} y={62}>
        Schnittbild im CT
      </Unterzeile>

      {SCHRITTE.map(({ y, name, text }, i) => (
        <Folge key={name} ab={2.6 + i}>
          <circle cx="62" cy={y - 5} r="20" fill={F.kupfer} />
          <text x="62" y={y + 4} textAnchor="middle" fontSize="24" fontWeight="700" fill={F.linie}>
            {i + 1}
          </text>
          <Etikett x={98} y={y - 8}>
            {name}
          </Etikett>
          <Unterzeile x={98} y={y + 20}>
            {text}
          </Unterzeile>
        </Folge>
      ))}
    </Zeichnung>
  );
}
