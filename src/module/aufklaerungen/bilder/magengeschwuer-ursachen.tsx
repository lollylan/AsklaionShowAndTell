import { Etikett, F, Folge, Pfeil, Unterzeile, Zeichnung } from './bausteine';
import { Blister, Helicobacter } from './ced-teile';

/** Wand des Magens: Schutzschicht, Schleimhaut, Muskel; in der Mitte ein Geschwür. */
const KRATER = 'M310 474 Q332 474 340 500 L352 546 Q360 560 368 546 L380 500 Q388 474 410 474 Z';

/** Helicobacter und Schmerzmittel schwächen die Schutzschicht, die Säure greift die Schleimhaut an. */
export default function MagengeschwuerUrsachen() {
  return (
    <Zeichnung titel="Oben links das Bakterium Helicobacter, oben rechts Schmerzmittel wie Ibuprofen, Diclofenac oder ASS. Beide schwächen die Schutzschicht auf der Magenschleimhaut. Dort greift die Magensäure die Schleimhaut an, und es entsteht ein Geschwür">
      <Folge ab={0.4}>
        <g transform="translate(190 150) scale(1.5)">
          <Helicobacter />
        </g>
        <Etikett x={190} y={250} anker="middle">
          Helicobacter
        </Etikett>
        <Pfeil d="M200 280 L250 440" farbe={F.leise} breite={4} />
      </Folge>

      <Folge ab={1.2}>
        <g transform="translate(530 150) scale(0.9)">
          <Blister />
        </g>
        <Etikett x={530} y={250} anker="middle">
          Schmerzmittel
        </Etikett>
        <Unterzeile x={530} y={284} anker="middle">
          Ibuprofen, Diclofenac, ASS
        </Unterzeile>
        <Pfeil d="M520 310 L470 440" farbe={F.leise} breite={4} />
      </Folge>

      {/* Wand */}
      <rect x="60" y="474" width="600" height="60" fill={F.petrolHell} />
      <rect x="60" y="534" width="600" height="70" fill={F.petrol} />
      <path d="M60 604 L660 604" stroke={F.linie} strokeWidth="3" />
      <path d="M60 534 L660 534" stroke={F.linie} strokeWidth="2" opacity="0.6" />
      {/* Schutzschicht, in der Mitte dünn */}
      <path d="M60 466 L240 466 M480 466 L660 466" stroke={F.creme} strokeWidth="12" strokeLinecap="round" />
      <path d="M240 468 L480 468" stroke={F.creme} strokeWidth="3" strokeDasharray="8 10" opacity="0.8" />
      <path d="M60 474 L660 474" stroke={F.linie} strokeWidth="3" />
      <Folge ab={2.6}>
        <path d={KRATER} fill={F.kupfer} stroke={F.linie} strokeWidth="3" strokeLinejoin="round" />
      </Folge>
      <Unterzeile x={60} y={446}>
        Schutzschicht
      </Unterzeile>
      <Unterzeile x={60} y={650}>
        Magenwand
      </Unterzeile>

      {/* Säure */}
      <Folge ab={1.9}>
        <Etikett x={360} y={350} anker="middle" farbe={F.kupferHell}>
          Säure
        </Etikett>
        <g fill={F.kupferHell} className="magengeschwuer-ursachen-saeure">
          {[
            [330, 392],
            [372, 384],
            [352, 424],
            [392, 430],
          ].map(([x, y]) => (
            <path key={`${x}-${y}`} d={`M${x} ${y - 12} C${x} ${y - 12} ${x - 8} ${y} ${x - 8} ${y + 4} A8 8 0 0 0 ${x + 8} ${y + 4} C${x + 8} ${y} ${x} ${y - 12} ${x} ${y - 12} Z`} />
          ))}
        </g>
      </Folge>
    </Zeichnung>
  );
}
