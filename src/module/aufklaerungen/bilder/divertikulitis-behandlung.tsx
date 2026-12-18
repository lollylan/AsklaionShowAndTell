import { Etikett, F, Folge, KONTUR, Pfeil, Unterzeile, Zeichnung } from './bausteine';

/** Haus mit Dach, um (0, 0). */
function Haus() {
  return (
    <g>
      <path d="M-60 -4 L0 -58 L60 -4" {...KONTUR} />
      <path d="M-46 -12 L-46 56 L46 56 L46 -12" {...KONTUR} fill={F.petrol} />
      <rect x="-14" y="18" width="28" height="38" fill={F.petrolHell} stroke={F.linie} strokeWidth="3" />
    </g>
  );
}

/** Krankenhaus mit Kreuz, um (0, 0). */
function Klinik() {
  return (
    <g>
      <rect x="-64" y="-48" width="128" height="104" rx="6" {...KONTUR} fill={F.petrol} />
      <rect x="-24" y="-80" width="48" height="40" rx="4" {...KONTUR} fill={F.kupfer} />
      <path d="M0 -72 L0 -48 M-12 -60 L12 -60" stroke={F.linie} strokeWidth="5" strokeLinecap="round" />
      {[-40, 0, 40].map((x) => (
        <rect key={x} x={x - 12} y="-24" width="24" height="22" fill={F.petrolHell} stroke={F.linie} strokeWidth="2" />
      ))}
      <rect x="-14" y="18" width="28" height="38" fill={F.petrolHell} stroke={F.linie} strokeWidth="3" />
    </g>
  );
}

/** Behandlungswege: leichte Entzündung zu Hause, komplizierte im Krankenhaus; danach Darmspiegelung. */
export default function DivertikulitisBehandlung() {
  return (
    <Zeichnung titel="Die Entzündung verzweigt sich in zwei Wege: links leicht, zu Hause mit leichter Kost, oft ohne Antibiotikum; rechts kompliziert, im Krankenhaus mit Antibiotika in die Vene, selten Operation. Unten: nach dem Abheilen eine Darmspiegelung">
      <rect x="230" y="40" width="260" height="70" rx="20" fill={F.petrolDunkel} stroke={F.linie} strokeWidth="3" />
      <Etikett x={360} y={85} anker="middle">
        Entzündung
      </Etikett>

      <Folge ab={0.6}>
        <Pfeil d="M300 112 L190 168" farbe={F.leise} breite={4} />
        <g transform="translate(180 250)">
          <Haus />
        </g>
        <Etikett x={180} y={360} anker="middle">
          leicht: zu Hause
        </Etikett>
        <Unterzeile x={180} y={396} anker="middle">
          leichte Kost
        </Unterzeile>
        <Unterzeile x={180} y={426} anker="middle">
          oft ohne Antibiotikum
        </Unterzeile>
      </Folge>

      <Folge ab={1.6}>
        <Pfeil d="M420 112 L530 168" farbe={F.kupferHell} breite={4} />
        <g transform="translate(540 260)">
          <Klinik />
        </g>
        <Etikett x={540} y={360} anker="middle" farbe={F.kupferHell}>
          kompliziert
        </Etikett>
        <Unterzeile x={540} y={396} anker="middle">
          Krankenhaus, Infusion
        </Unterzeile>
        <Unterzeile x={540} y={426} anker="middle">
          selten Operation
        </Unterzeile>
      </Folge>

      <Folge ab={2.6}>
        <Pfeil d="M180 450 L180 520" farbe={F.leise} breite={4} />
        <Pfeil d="M540 450 L540 520" farbe={F.leise} breite={4} />
        <rect x="80" y="540" width="560" height="110" rx="22" fill={F.petrolDunkel} stroke={F.leise} strokeWidth="2" />
        <Etikett x={360} y={588} anker="middle">
          nach dem Abheilen
        </Etikett>
        <Unterzeile x={360} y={624} anker="middle">
          Darmspiegelung, wenn keine aktuelle da ist
        </Unterzeile>
      </Folge>
    </Zeichnung>
  );
}
