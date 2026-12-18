import { Etikett, F, Folge, Pfeil, Unterzeile, Wachsen, Zeichnung } from './bausteine';
import { Kapsel, Virus } from './stoffwechsel-blut-teile';

/** Oben Hepatitis C: Tabletten über Wochen, danach ist das Virus weg. Unten B: Tabletten halten es klein. */
export default function HepatitisBehandlung() {
  return (
    <Zeichnung titel="Oben Hepatitis C: acht bis zwölf Wochen Tabletten, danach ist das Virus verschwunden, meist geheilt. Unten Hepatitis B: Tabletten halten das Virus dauerhaft klein, dazu regelmäßige Kontrollen">
      {/* Hepatitis C */}
      <Etikett x={50} y={80}>
        Hepatitis C
      </Etikett>
      <g transform="translate(110 190)">
        <Kapsel />
      </g>
      <rect x="190" y="174" width="300" height="32" rx="16" fill={F.petrolDunkel} stroke={F.leise} strokeWidth="2" />
      <Wachsen d="M206 190 L474 190" farbe={F.petrolHell} breite={20} ab={0.6} dauer={3} />
      <Unterzeile x={340} y={250} anker="middle">
        8 bis 12 Wochen Tabletten
      </Unterzeile>
      <Pfeil d="M506 190 L546 190" farbe={F.leise} breite={4} />
      <g transform="translate(610 190)">
        <g className="hepatitis-behandlung-weg" opacity="0">
          <Virus r={20} />
        </g>
        <circle r="42" fill="none" stroke={F.leise} strokeWidth="3" strokeDasharray="6 8" />
      </g>
      <Folge ab={3.8}>
        <Etikett x={610} y={280} anker="middle">
          geheilt
        </Etikett>
      </Folge>

      <line x1="40" y1="345" x2="680" y2="345" stroke={F.leise} strokeWidth="2" strokeDasharray="6 10" />

      {/* Hepatitis B */}
      <Etikett x={50} y={420}>
        Hepatitis B
      </Etikett>
      <g transform="translate(110 530)">
        <Kapsel />
      </g>
      <Pfeil d="M190 530 L250 530" farbe={F.leise} breite={4} />
      <g transform="translate(330 530)">
        <circle r="62" fill={F.petrolDunkel} stroke={F.linie} strokeWidth="4" />
        <g className="hepatitis-behandlung-klein-form">
          <Virus r={12} farbe={F.kupferHell} />
        </g>
      </g>
      <Etikett x={430} y={520}>
        in Schach gehalten
      </Etikett>
      <Unterzeile x={430} y={556}>
        regelmäßig Kontrollen
      </Unterzeile>
    </Zeichnung>
  );
}
