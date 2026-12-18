import { Etikett, F, Folge, KONTUR, Pfeil, Unterzeile, Zeichnung } from './bausteine';

/** Glied als dicker Strich mit hellem Rand (Seitenansicht der Figur). */
function Glied({ d, breite = 40 }: { d: string; breite?: number }) {
  return (
    <g>
      <path d={d} {...KONTUR} strokeWidth={breite + 8} />
      <path d={d} {...KONTUR} stroke={F.petrolHell} strokeWidth={breite} />
    </g>
  );
}

/** Toilettenhaltung: Füße auf der Fußbank, Knie über der Hüfte, Oberkörper leicht vorgebeugt. */
export default function VerstopfungSelbst() {
  return (
    <Zeichnung titel="Seitenansicht: Ein Mensch sitzt auf der Toilette, die Füße stehen auf einer Fußbank, die Knie sind höher als die Hüfte, der Oberkörper ist leicht nach vorn gebeugt. So wird der Darmausgang gerade">
      {/* Boden */}
      <path d="M60 620 L660 620" {...KONTUR} stroke={F.leise} />

      {/* Toilette */}
      <path d="M150 300 L190 300 L190 440 L150 440 Z" {...KONTUR} fill={F.petrolDunkel} />
      <path d="M180 440 L340 440 Q350 500 300 530 L290 620 L210 620 L200 530 Q180 500 180 440 Z" {...KONTUR} fill={F.petrolDunkel} />
      <path d="M176 432 L352 432" {...KONTUR} strokeWidth="10" />

      {/* Fußbank */}
      <Folge ab={0.6}>
        <path d="M410 520 L560 520 L560 540 L410 540 Z" {...KONTUR} fill={F.kupfer} />
        <path d="M424 540 L416 620 M546 540 L554 620" {...KONTUR} strokeWidth="8" stroke={F.kupfer} />
      </Folge>

      {/* Figur: Unterschenkel, Oberschenkel, Rumpf, Arm, Kopf */}
      <Glied d="M436 382 L470 500" breite={36} />
      <path d="M452 512 L520 512" {...KONTUR} strokeWidth="22" stroke={F.petrolHell} />
      <Glied d="M262 408 L436 372" breite={52} />
      <Glied d="M258 404 L330 236" breite={70} />
      <Glied d="M336 250 L392 336 L452 348" breite={26} />
      <circle cx="370" cy="178" r="44" fill={F.petrolHell} stroke={F.linie} strokeWidth="4" />

      {/* Hüfte und Knie: gestrichelte Hilfslinie */}
      <Folge ab={1.4}>
        <path d="M262 408 L600 408" fill="none" stroke={F.leise} strokeWidth="3" strokeDasharray="10 10" />
        <path d="M436 372 L600 372" fill="none" stroke={F.kupferHell} strokeWidth="3" strokeDasharray="10 10" />
        <Etikett x={612} y={360} anker="start" farbe={F.kupferHell}>
          Knie
        </Etikett>
        <Unterzeile x={612} y={418} anker="start">
          Hüfte
        </Unterzeile>
      </Folge>

      <Folge ab={2.2}>
        <Etikett x={485} y={680} anker="middle">
          Fußbank
        </Etikett>
        <Pfeil d="M286 112 Q356 70 428 104" farbe={F.leise} breite={4} />
        <Etikett x={450} y={112} anker="start">
          leicht vorbeugen
        </Etikett>
      </Folge>
    </Zeichnung>
  );
}
