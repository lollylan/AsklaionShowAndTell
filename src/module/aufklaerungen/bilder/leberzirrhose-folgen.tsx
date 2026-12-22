import { Etikett, F, Fluss, Folge, Unterzeile, Wachsen, Zeichnung, Zeiger } from './bausteine';
import { LeberImRumpf, MagenImRumpf, Rumpf, rumpfPfad } from './after-leber-teile';

/** Oberkörper mit den Folgen der Leberzirrhose: Blutstau, Krampfadern, Bauchwasser, Gehirn, Leberkrebs. */
export default function LeberzirrhoseFolgen() {
  return (
    <Zeichnung titel="Oberkörper von vorn: Vor der vernarbten Leber staut sich das Blut aus dem Darm und sucht sich einen Umweg. In der Speiseröhre entstehen Krampfadern, im Bauch sammelt sich Wasser, Giftstoffe stören das Gehirn, und in der Leber kann Krebs entstehen">
      <defs>
        <clipPath id="leberzirrhose-folgen-rumpf">
          <path d={`${rumpfPfad(true)} Z`} />
        </clipPath>
      </defs>

      <Rumpf dick>
        {/* Bauchwasser */}
        <Folge ab={3.2}>
          <path
            d="M200 520 Q240 506 280 520 T360 520 T440 520 T520 520 L520 720 L200 720 Z"
            fill={F.petrolHell}
            opacity="0.6"
            clipPath="url(#leberzirrhose-folgen-rumpf)"
          />
        </Folge>

        <MagenImRumpf />

        {/* Pfortader: Blut aus dem Darm zur Leber */}
        <path d="M398 540 C402 486 380 452 350 414" fill="none" stroke={F.petrolHell} strokeWidth="10" strokeLinecap="round" />
        <Fluss d="M398 540 C402 486 380 452 350 414" farbe={F.creme} breite={6} dauer={2.6} />

        <LeberImRumpf farbe={F.kupfer} knotig />
        {/* Krebsherd in der Leber */}
        <Folge ab={5.4}>
          <circle cx="306" cy="378" r="10" fill={F.tief} stroke={F.kupferHell} strokeWidth="3" />
        </Folge>

        {/* Umweg nach oben zur Speiseröhre */}
        <Folge ab={1.0} von={0}>
          <Wachsen d="M400 500 C452 462 446 344 388 316" farbe={F.kupferHell} breite={5} dauer={1.6} ab={1.0} />
        </Folge>

        {/* Krampfadern in der Speiseröhre */}
        <Folge ab={2.2}>
          {[
            [364, 262],
            [374, 280],
            [368, 298],
            [380, 316],
          ].map(([x, y]) => (
            <circle key={y} cx={x} cy={y} r="8" fill={F.kupfer} stroke={F.kupferHell} strokeWidth="3" />
          ))}
        </Folge>

        {/* Gehirn */}
        <Folge ab={4.3}>
          <path
            d="M330 84 C326 62 350 52 362 62 C376 50 398 62 392 84 C398 100 380 112 362 106 C346 114 326 102 330 84 Z"
            fill={F.kupferHell}
            stroke={F.kupfer}
            strokeWidth="3"
            strokeLinejoin="round"
          />
        </Folge>
      </Rumpf>

      <Etikett x={20} y={76}>
        Gehirn
      </Etikett>
      <Unterzeile x={20} y={106}>
        müde, verwirrt
      </Unterzeile>
      <Zeiger von={[124, 68]} nach={[338, 82]} />

      <Etikett x={700} y={236} anker="end" farbe={F.kupferHell}>
        Krampfadern
      </Etikett>
      <Unterzeile x={700} y={266} anker="end">
        in der Speiseröhre
      </Unterzeile>
      <Zeiger von={[500, 262]} nach={[384, 290]} />

      <Etikett x={20} y={326}>
        Leberkrebs
      </Etikett>
      <Unterzeile x={20} y={356}>
        Risiko steigt
      </Unterzeile>
      <Zeiger von={[172, 346]} nach={[296, 376]} />

      <Etikett x={700} y={416} anker="end">
        Blutstau
      </Etikett>
      <Unterzeile x={700} y={446} anker="end">
        vor der Leber
      </Unterzeile>
      <Zeiger von={[560, 436]} nach={[394, 478]} />

      <Etikett x={700} y={596} anker="end">
        Bauchwasser
      </Etikett>
      <Unterzeile x={700} y={626} anker="end">
        Bauch wird dick
      </Unterzeile>
      <Zeiger von={[532, 606]} nach={[452, 600]} />
    </Zeichnung>
  );
}
