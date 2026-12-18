import { Etikett, F, Fluss, Folge, Unterzeile, Zeichnung, Zeiger } from './bausteine';

const SAMENLEITER_RECHTS = 'M380 300 C400 280 430 244 470 260 C560 300 560 400 526 474';
const SAMENLEITER_LINKS = 'M340 300 C320 280 290 244 250 260 C160 300 160 400 194 474';

/** Ansicht von vorn: Keime steigen über Harnröhre und Samenleiter auf, der rechte Nebenhoden schwillt an. */
export default function NebenhodenProstatitis() {
  return (
    <Zeichnung titel="Schema von vorn: Blase, darunter die Prostata um die Harnröhre, die Samenleiter führen zu den Nebenhoden, die hinten an den Hoden liegen. Keime steigen über die Harnröhre und den Samenleiter auf, der rechte Nebenhoden ist entzündet und geschwollen">
      {/* Samenleiter */}
      <path d={SAMENLEITER_LINKS} fill="none" stroke={F.linie} strokeWidth="10" strokeLinecap="round" />
      <path d={SAMENLEITER_LINKS} fill="none" stroke={F.petrolHell} strokeWidth="4" strokeLinecap="round" />
      <path d={SAMENLEITER_RECHTS} fill="none" stroke={F.linie} strokeWidth="10" strokeLinecap="round" />
      <path d={SAMENLEITER_RECHTS} fill="none" stroke={F.kupferHell} strokeWidth="4" strokeLinecap="round" />

      {/* Blase, Harnröhre, Prostata */}
      <path d="M260 150 C260 80 460 80 460 150 C460 220 410 252 360 252 C310 252 260 220 260 150 Z" fill={F.petrol} stroke={F.linie} strokeWidth="4" />
      <path d="M360 250 L360 650" stroke={F.linie} strokeWidth="16" strokeLinecap="round" />
      <path d="M360 250 L360 650" stroke={F.petrolDunkel} strokeWidth="7" strokeLinecap="round" />
      <ellipse cx="360" cy="300" rx="64" ry="44" fill={F.petrolHell} stroke={F.linie} strokeWidth="4" />
      <path d="M360 262 L360 338" stroke={F.petrolDunkel} strokeWidth="7" strokeLinecap="round" />

      {/* Hoden mit Nebenhoden (der Nebenhoden liegt hinten und schaut außen hervor) */}
      <path
        d="M210 466 C140 450 112 520 122 574 C130 620 164 640 190 628 C170 600 160 520 210 494 Z"
        fill={F.petrolHell}
        stroke={F.linie}
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <g className="nebenhoden-prostatitis-entz-form">
        <path
          d="M510 462 C592 444 618 520 606 576 C598 622 564 644 534 630 C560 600 566 520 510 494 Z"
          fill={F.kupfer}
          stroke={F.linie}
          strokeWidth="4"
          strokeLinejoin="round"
        />
      </g>
      <ellipse cx="226" cy="540" rx="56" ry="72" fill={F.petrol} stroke={F.linie} strokeWidth="4" />
      <ellipse cx="494" cy="540" rx="56" ry="72" fill={F.petrol} stroke={F.linie} strokeWidth="4" />

      {/* Keime */}
      <Fluss d={`M360 640 L360 300 ${SAMENLEITER_RECHTS.replace('M380 300', 'L380 300')}`} farbe={F.kupfer} breite={10} dauer={1.6} ab={0.4} />
      <Folge ab={1.6}>
        <g fill={F.kupfer} stroke={F.linie} strokeWidth="1.5">
          <circle cx="360" cy="560" r="7" />
          <circle cx="360" cy="440" r="7" />
          <circle cx="540" cy="372" r="7" />
        </g>
      </Folge>

      <Etikett x={478} y={150}>
        Blase
      </Etikett>
      <Etikett x={70} y={310}>
        Prostata
      </Etikett>
      <Zeiger von={[196, 302]} nach={[300, 300]} />
      <Unterzeile x={576} y={330}>
        Samenleiter
      </Unterzeile>
      <Zeiger von={[600, 340]} nach={[552, 380]} />
      <Unterzeile x={226} y={660} anker="middle">
        Hoden
      </Unterzeile>
      <Etikett x={690} y={690} anker="end" farbe={F.kupferHell}>
        Nebenhoden entzündet
      </Etikett>
      <Zeiger von={[620, 664]} nach={[590, 614]} />
    </Zeichnung>
  );
}
