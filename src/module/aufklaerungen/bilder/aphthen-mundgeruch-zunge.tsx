import { Etikett, F, Pfeil, Unterzeile, Zeichnung, Zeiger } from './bausteine';

const ZUNGE = 'M170 210 C160 100 440 100 430 210 C424 330 400 470 360 530 C330 572 270 572 240 530 C200 470 176 330 170 210 Z';

/** Zunge von oben, hinten oben im Bild. Der Zungenreiniger zieht den Belag von hinten nach vorn. */
export default function AphthenMundgeruchZunge() {
  return (
    <Zeichnung titel="Zunge von oben, hinten ist oben im Bild. Auf dem hinteren Teil liegt Belag. Ein Zungenreiniger wird hinten aufgesetzt und nach vorn gezogen">
      <defs>
        <clipPath id="aphthen-mundgeruch-zunge-flaeche">
          <path d={ZUNGE} />
        </clipPath>
      </defs>
      <path d={ZUNGE} fill={F.petrolHell} stroke={F.linie} strokeWidth="4" strokeLinejoin="round" />
      <g clipPath="url(#aphthen-mundgeruch-zunge-flaeche)">
        <g className="aphthen-mundgeruch-zunge-belag">
          <ellipse cx="300" cy="190" rx="130" ry="90" fill={F.kupfer} opacity="0.75" />
          <g fill={F.kupferHell}>
            <circle cx="250" cy="170" r="6" />
            <circle cx="290" cy="200" r="5" />
            <circle cx="336" cy="168" r="6" />
            <circle cx="360" cy="210" r="5" />
            <circle cx="230" cy="214" r="5" />
          </g>
        </g>
      </g>
      <path d="M300 230 L300 500" stroke={F.petrol} strokeWidth="4" strokeLinecap="round" />

      {/* Zungenreiniger: Bügel mit zwei Griffarmen */}
      <g className="aphthen-mundgeruch-zunge-reiniger">
        <path d="M222 230 Q300 268 378 230" fill="none" stroke={F.linie} strokeWidth="14" strokeLinecap="round" />
        <path d="M222 230 Q300 268 378 230" fill="none" stroke={F.creme} strokeWidth="8" strokeLinecap="round" />
        <path d="M222 230 L286 680 M378 230 L314 680" stroke={F.creme} strokeWidth="8" strokeLinecap="round" />
      </g>

      <Pfeil d="M120 230 L120 470" farbe={F.linie} />
      <Unterzeile x={120} y={200} anker="middle">
        hinten
      </Unterzeile>
      <Unterzeile x={120} y={512} anker="middle">
        vorn
      </Unterzeile>

      <Etikett x={460} y={110} farbe={F.kupferHell}>
        Belag
      </Etikett>
      <Zeiger von={[480, 124]} nach={[360, 180]} />

      <Etikett x={460} y={560}>
        Zungenreiniger
      </Etikett>
      <Unterzeile x={460} y={592}>
        täglich, von
      </Unterzeile>
      <Unterzeile x={460} y={620}>
        hinten nach vorn
      </Unterzeile>
      <Zeiger von={[448, 604]} nach={[323, 620]} />
    </Zeichnung>
  );
}
