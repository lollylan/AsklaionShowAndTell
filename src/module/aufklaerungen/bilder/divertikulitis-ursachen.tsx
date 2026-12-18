import { Etikett, F, Folge, KONTUR, Pfeil, Unterzeile, Zeichnung, Zeiger } from './bausteine';

/** Darmabschnitt im Längsschnitt: harter Stuhl, Druck nach außen, an einer schwachen Stelle stülpt sich die Wand aus. */
export default function DivertikulitisUrsachen() {
  return (
    <Zeichnung titel="Ein Stück Dickdarm im Längsschnitt. Innen liegt fester Stuhl, Pfeile zeigen den Druck auf die Wand. Dort, wo ein Blutgefäß durch die Wand tritt, ist sie schwach; hier stülpt sie sich zu einem Säckchen nach außen, einem Divertikel">
      {/* Darmwand oben (mit Säckchen) und unten */}
      <rect x="40" y="250" width="640" height="40" fill={F.petrol} />
      <rect x="40" y="470" width="640" height="40" fill={F.petrol} />
      <path d="M40 250 L680 250 M40 290 L330 290 M390 290 L680 290 M40 470 L680 470 M40 510 L680 510" {...KONTUR} strokeWidth="4" />

      {/* Blutgefäß tritt durch die Wand: schwache Stelle */}
      <path d="M440 120 C440 180 400 200 380 250" fill="none" stroke={F.kupferHell} strokeWidth="8" strokeLinecap="round" />

      {/* das Säckchen wächst durch die Lücke nach außen */}
      <g className="divertikulitis-ursachen-sack">
        <path d="M330 290 L330 250 C318 160 402 160 390 250 L390 290" {...KONTUR} fill={F.tief} strokeWidth="4" />
      </g>

      {/* fester Stuhl innen */}
      {[
        [150, 380],
        [250, 392],
        [470, 372],
        [580, 388],
      ].map(([x, y]) => (
        <g key={x} fill={F.kupfer} stroke={F.linie} strokeWidth="2.5">
          <circle cx={x - 14} cy={y - 10} r="20" />
          <circle cx={x + 16} cy={y - 6} r="18" />
          <circle cx={x} cy={y + 16} r="19" />
        </g>
      ))}

      {/* Druck auf die Wand */}
      <Folge ab={0.4}>
        <Pfeil d="M360 380 L360 312" farbe={F.linie} breite={5} />
        <Pfeil d="M200 340 L200 306" farbe={F.leise} breite={4} />
        <Pfeil d="M520 340 L520 306" farbe={F.leise} breite={4} />
        <Pfeil d="M200 420 L200 454" farbe={F.leise} breite={4} />
        <Pfeil d="M520 420 L520 454" farbe={F.leise} breite={4} />
      </Folge>

      <Etikett x={40} y={590}>
        Druck im Darm
      </Etikett>
      <Unterzeile x={40} y={624}>
        bei festem Stuhl
      </Unterzeile>
      <Unterzeile x={470} y={110}>
        schwache Stelle
      </Unterzeile>
      <Zeiger von={[468, 118]} nach={[434, 168]} />
      <Folge ab={2.2}>
        <Etikett x={250} y={110} anker="end" farbe={F.kupferHell}>
          Divertikel
        </Etikett>
        <Zeiger von={[240, 124]} nach={[340, 196]} />
      </Folge>
    </Zeichnung>
  );
}
