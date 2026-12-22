import { Etikett, F, Folge, KONTUR, Unterzeile, Wachsen, Zeichnung, Zeiger } from './bausteine';

// Harnwege von vorn: Die Bakterien steigen von der Harnröhre in die Blase und weiter durch
// einen Harnleiter bis zur Niere. In Bewegung zeichnet sich dieser Weg von unten nach oben,
// zuletzt färbt sich die Niere.

const NIERE =
  'M205 110 C150 96 112 150 118 210 C124 270 170 300 210 280 C236 266 230 234 216 214 C206 200 208 184 218 170 C234 148 232 120 205 110 Z';
const HARNLEITER = 'M214 200 C258 214 282 290 292 350 C298 390 302 412 308 432';
const WEG = 'M360 650 L360 560 C384 520 402 470 412 432 C418 412 422 390 428 350 C438 290 462 214 506 200';

function NiereMitLeiter({ krank = false }: { krank?: boolean }) {
  return (
    <g>
      <path d={NIERE} {...KONTUR} fill={krank ? F.kupfer : F.petrol} />
      {!krank && (
        <>
          <path d={HARNLEITER} {...KONTUR} strokeWidth="16" />
          <path d={HARNLEITER} {...KONTUR} stroke={F.petrolHell} strokeWidth="8" />
        </>
      )}
    </g>
  );
}

export default function NierenbeckenentzuendungUrsachen() {
  return (
    <Zeichnung titel="Harnwege von vorn: Bakterien steigen durch die Harnröhre in die Blase und von dort durch einen Harnleiter hinauf bis zur Niere. Das Nierenbecken entzündet sich.">
      <NiereMitLeiter />
      <g transform="translate(720 0) scale(-1 1)">
        <NiereMitLeiter />
        <Folge ab={4} von={0} dauer={1.4}>
          <NiereMitLeiter krank />
        </Folge>
      </g>

      {/* Harnröhre und Blase */}
      <path d="M360 576 L360 650" {...KONTUR} strokeWidth="22" />
      <path d="M360 576 L360 650" {...KONTUR} stroke={F.tief} strokeWidth="14" />
      <path
        d="M360 410 C440 410 468 456 464 504 C460 552 410 576 360 576 C310 576 260 552 256 504 C252 456 280 410 360 410 Z"
        {...KONTUR}
        fill={F.tief}
        strokeWidth="10"
      />

      {/* Weg der Bakterien */}
      <Wachsen d={WEG} farbe={F.kupfer} breite={9} dauer={3.4} ab={0.6} />
      <path d="M492 190 L508 199 L499 215" {...KONTUR} stroke={F.kupfer} strokeWidth="6" />

      <Unterzeile x={150} y={76} anker="middle">
        Niere
      </Unterzeile>
      <Etikett x={700} y={70} anker="end" farbe={F.kupferHell}>
        Niere entzündet
      </Etikett>

      <Etikett x={40} y={370}>
        Harnleiter
      </Etikett>
      <Zeiger von={[190, 362]} nach={[288, 340]} />

      <Unterzeile x={312} y={510} anker="middle">
        Blase
      </Unterzeile>
      <Unterzeile x={334} y={634} anker="end">
        Harnröhre
      </Unterzeile>

      <Etikett x={400} y={628} farbe={F.kupferHell}>
        Bakterien
      </Etikett>
      <Etikett x={400} y={660} farbe={F.kupferHell}>
        steigen auf
      </Etikett>
    </Zeichnung>
  );
}
