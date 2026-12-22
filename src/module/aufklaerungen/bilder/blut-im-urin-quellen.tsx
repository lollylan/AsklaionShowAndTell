import { Etikett, F, Fluss, Unterzeile, Zeichnung, Zeiger } from './bausteine';

// Die Harnwege von den Nieren bis zur Harnröhre mit den Stellen, an denen es bluten kann.

const NIERE =
  'M246 118 C184 106 150 168 160 222 C170 284 232 304 254 272 C266 254 242 238 242 208 C242 178 266 162 256 136 C254 128 250 121 246 118 Z';
const LEITER_L = 'M246 210 C300 262 292 384 334 462';
const LEITER_R = 'M474 210 C420 262 428 384 386 462';

function Leiter({ d }: { d: string }) {
  return (
    <>
      <path d={d} fill="none" stroke={F.linie} strokeWidth="16" strokeLinecap="round" />
      <path d={d} fill="none" stroke={F.petrolHell} strokeWidth="9" strokeLinecap="round" />
    </>
  );
}

export default function BlutImUrinQuellen() {
  return (
    <Zeichnung titel="Die Harnwege: zwei Nieren, von jeder ein Harnleiter zur Blase, darunter beim Mann die Prostata und die Harnröhre. Markiert sind mögliche Blutungsquellen: Niere, ein Stein im Harnleiter, die Blase und die Prostata.">
      <Leiter d={LEITER_L} />
      <Leiter d={LEITER_R} />
      <Fluss d={LEITER_L} dauer={1.8} breite={6} />
      <Fluss d={LEITER_R} dauer={1.8} breite={6} ab={0.6} />

      <path d={NIERE} fill={F.petrol} stroke={F.linie} strokeWidth="4" strokeLinejoin="round" />
      <g transform="translate(720 0) scale(-1 1)">
        <path d={NIERE} fill={F.petrol} stroke={F.linie} strokeWidth="4" strokeLinejoin="round" />
      </g>
      <circle cx="200" cy="196" r="13" fill={F.kupfer} />

      {/* Harnröhre, Blase, Prostata */}
      <path d="M360 560 L360 690" stroke={F.linie} strokeWidth="18" strokeLinecap="round" />
      <path d="M360 560 L360 690" stroke={F.petrolHell} strokeWidth="10" strokeLinecap="round" />
      <ellipse cx="360" cy="506" rx="82" ry="72" fill={F.petrolHell} stroke={F.linie} strokeWidth="4" />
      <path d="M430 478 C412 478 404 496 414 510 C422 522 440 520 441 506" fill={F.kupfer} />
      <ellipse cx="360" cy="604" rx="38" ry="24" fill={F.kupferHell} stroke={F.linie} strokeWidth="4" />
      <path d="M360 584 L360 624" stroke={F.petrolHell} strokeWidth="8" strokeLinecap="round" />

      {/* Stein im Harnleiter */}
      <path d="M418 330 L430 324 L440 334 L436 348 L422 348 Z" fill={F.kupfer} stroke={F.creme} strokeWidth="2" strokeLinejoin="round" />

      <Etikett x={36} y={356}>
        Niere
      </Etikett>
      <Unterzeile x={36} y={388}>
        Entzündung, Tumor
      </Unterzeile>
      <Zeiger von={[84, 330]} nach={[196, 204]} />

      <Etikett x={684} y={356} anker="end">
        Harnleiter
      </Etikett>
      <Unterzeile x={684} y={388} anker="end" farbe={F.kupferHell}>
        Stein
      </Unterzeile>
      <Zeiger von={[536, 346]} nach={[440, 338]} />

      <Etikett x={36} y={500}>
        Blase
      </Etikett>
      <Unterzeile x={36} y={532}>
        Infekt, Tumor
      </Unterzeile>
      <Zeiger von={[116, 492]} nach={[300, 500]} />

      <Etikett x={684} y={600} anker="end">
        Prostata
      </Etikett>
      <Unterzeile x={684} y={632} anker="end">
        beim Mann
      </Unterzeile>
      <Zeiger von={[568, 592]} nach={[392, 604]} />
    </Zeichnung>
  );
}
