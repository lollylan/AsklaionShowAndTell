import { Etikett, F, Folge, KONTUR, Unterzeile, Zeichnung, Zeiger } from './bausteine';

/**
 * Zwei Unterschenkel von der Seite: links locker, rechts im Krampf – der Wadenmuskel ist hart
 * und verkürzt, der Fuß streckt sich nach unten.
 */
export default function Wadenkraempfe() {
  return (
    <Zeichnung titel="Zwei Unterschenkel von der Seite. Links locker mit entspanntem Wadenmuskel. Rechts im Krampf: Der Wadenmuskel ist hart, verkürzt und in Kupfer hervorgehoben, der Fuß streckt sich nach unten">
      <Etikett x={190} y={76} anker="middle">
        locker
      </Etikett>
      <Etikett x={510} y={76} anker="middle" farbe={F.kupferHell}>
        im Krampf
      </Etikett>

      {/* links: locker */}
      <path
        d="M170 110 C150 180 120 250 135 330 C145 400 175 470 180 530 C170 560 175 585 200 588 L320 590 C340 590 342 566 320 560 L240 540 C232 500 232 400 236 300 C238 220 236 160 232 110 Z"
        {...KONTUR}
        fill={F.petrol}
      />
      <ellipse cx="168" cy="310" rx="28" ry="110" fill={F.petrolHell} />

      {/* rechts: im Krampf */}
      <Folge ab={0.6}>
        <path
          d="M490 110 C462 180 424 250 438 320 C446 380 486 440 498 520 C492 560 520 600 556 640 C572 656 600 650 594 628 L556 530 C552 480 552 400 556 300 C558 220 556 160 552 110 Z"
          {...KONTUR}
          fill={F.petrol}
        />
        <g className="wadenkraempfe-krampf-form">
          <ellipse cx="478" cy="290" rx="36" ry="84" fill={F.kupfer} stroke={F.kupferHell} strokeWidth="3" />
        </g>
        {/* Schmerz */}
        <path d="M398 250 L420 262 M392 296 L416 296 M398 342 L420 330" stroke={F.kupferHell} strokeWidth="5" strokeLinecap="round" />
      </Folge>

      <Zeiger von={[290, 232]} nach={[180, 300]} />
      <Unterzeile x={342} y={222} anker="middle">
        Wadenmuskel
      </Unterzeile>

      <Folge ab={1.4}>
        <Zeiger von={[330, 426]} nach={[470, 340]} />
        <Unterzeile x={330} y={456} anker="middle" farbe={F.kupferHell}>
          hart, verkürzt
        </Unterzeile>
        <Zeiger von={[640, 660]} nach={[580, 626]} />
        <Unterzeile x={690} y={694} anker="end">
          Fuß streckt sich
        </Unterzeile>
      </Folge>
    </Zeichnung>
  );
}
