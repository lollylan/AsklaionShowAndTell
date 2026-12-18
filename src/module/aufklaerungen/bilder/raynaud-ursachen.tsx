import { Etikett, F, Folge, KONTUR, Unterzeile, Zeichnung } from './bausteine';
import { Hand } from './nerven-teile';

/** Primärer und sekundärer Raynaud im Vergleich, darunter die Abklärung. */
export default function RaynaudUrsachen() {
  return (
    <Zeichnung titel="Vergleich: Links der primäre Raynaud, harmlos, oft bei jungen Frauen, beide Hände gleich. Rechts hervorgehoben der sekundäre Raynaud durch Rheuma, Medikamente oder Vibration, oft nur eine Hand und offene Stellen an den Fingerkuppen. Darunter die Abklärung mit Blutwerten und einem Blick auf die Gefäße am Nagelfalz">
      <Folge ab={0.6}>
        <rect x="40" y="40" width="310" height="420" rx="22" fill={F.petrolDunkel} stroke={F.leise} strokeWidth="2" />
        <g transform="translate(140 224) scale(0.7)">
          <Hand spitzen={F.creme} />
        </g>
        <g transform="translate(250 224) scale(-0.7 0.7)">
          <Hand spitzen={F.creme} />
        </g>
        <Etikett x={195} y={350} anker="middle">
          Primär
        </Etikett>
        <Unterzeile x={195} y={384} anker="middle">
          harmlos, beide Hände
        </Unterzeile>
        <Unterzeile x={195} y={414} anker="middle">
          oft junge Frauen
        </Unterzeile>
      </Folge>

      <Folge ab={1.6}>
        <rect x="370" y="40" width="310" height="420" rx="22" fill={F.petrolDunkel} stroke={F.kupfer} strokeWidth="4" />
        <g transform="translate(540 224) scale(0.7)">
          <Hand spitzen={F.creme} wunde />
        </g>
        <Etikett x={525} y={350} anker="middle" farbe={F.kupferHell}>
          Sekundär
        </Etikett>
        <Unterzeile x={525} y={384} anker="middle">
          Rheuma, Medikamente
        </Unterzeile>
        <Unterzeile x={525} y={414} anker="middle">
          Vibration
        </Unterzeile>
      </Folge>

      {/* Abklärung: Lupe über dem Nagelfalz eines Fingers */}
      <Folge ab={2.6}>
        <rect x="70" y="560" width="120" height="44" rx="22" {...KONTUR} fill={F.petrol} />
        <rect x="150" y="566" width="30" height="32" rx="10" fill={F.petrolHell} stroke={F.linie} strokeWidth="2" />
        <circle cx="152" cy="582" r="46" fill={F.petrolHell} fillOpacity="0.25" stroke={F.linie} strokeWidth="5" />
        <path d="M118 612 L86 646" stroke={F.linie} strokeWidth="10" strokeLinecap="round" />
        <path d="M140 572 q4 -8 8 0 t8 0 M140 588 q4 -8 8 0 t8 0" fill="none" stroke={F.kupferHell} strokeWidth="2.5" strokeLinecap="round" />
        <Etikett x={240} y={576}>
          Abklären
        </Etikett>
        <Unterzeile x={240} y={610}>
          Blutwerte, Gefäße am Nagelfalz
        </Unterzeile>
      </Folge>
    </Zeichnung>
  );
}
