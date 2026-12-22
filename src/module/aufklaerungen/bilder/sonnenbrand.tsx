import { Etikett, F, Fluss, Folge, Pfeil, Unterzeile, Zeichnung } from './bausteine';

// Schnitt durch die Haut unter der Sonne: UV-B bleibt in der Oberhaut und macht den Sonnenbrand,
// UV-A dringt tiefer in die Lederhaut. In Bewegung wandern Punkte die beiden Strahlen entlang,
// danach rötet sich die Oberhaut.

const OBEN = 400; // Hautoberfläche
const UVB = 'M335 150 L226 392';
const UVA = 'M385 150 L498 522';

export default function Sonnenbrand() {
  return (
    <Zeichnung titel="Schnitt durch die Haut unter der Sonne: UV-B-Strahlen bleiben in der Oberhaut und verursachen dort den Sonnenbrand, UV-A-Strahlen dringen tiefer in die Lederhaut. Beide schädigen die Haut auf Dauer.">
      {/* Sonne */}
      <g stroke={F.kupferHell} strokeWidth="5" strokeLinecap="round">
        <path d="M360 22 L360 36 M298 44 L307 56 M422 44 L413 56 M268 96 L283 98 M452 96 L437 98" />
      </g>
      <circle cx="360" cy="100" r="52" fill={F.kupferHell} />

      {/* Hautschichten */}
      <rect x="40" y={OBEN + 210} width="640" height="45" rx="10" fill={F.petrolDunkel} />
      <rect x="40" y={OBEN + 60} width="640" height="160" fill={F.petrol} />
      <rect x="40" y={OBEN} width="640" height="60" fill={F.petrolHell} />
      <Folge ab={2.2} von={0}>
        <rect x="130" y={OBEN} width="200" height="60" fill={F.kupfer} />
      </Folge>
      <path d={`M40 ${OBEN} L680 ${OBEN}`} stroke={F.linie} strokeWidth="4" strokeLinecap="round" />
      <Folge ab={2.6} von={0}>
        <circle cx="505" cy="540" r="20" fill={F.kupferHell} opacity="0.8" />
      </Folge>

      {/* Strahlen */}
      <Pfeil d={UVB} farbe={F.kupferHell} />
      <Pfeil d={UVA} farbe={F.kupferHell} />
      <Fluss d={UVB} farbe={F.creme} dauer={1.1} />
      <Fluss d={UVA} farbe={F.creme} dauer={1.1} />

      {/* Beschriftung */}
      <Etikett x={60} y={200}>
        UV-B
      </Etikett>
      <Unterzeile x={60} y={230}>
        macht Sonnenbrand
      </Unterzeile>
      <Etikett x={660} y={200} anker="end">
        UV-A
      </Etikett>
      <Unterzeile x={660} y={230} anker="end">
        dringt tiefer
      </Unterzeile>

      <Etikett x={660} y={440} anker="end">
        Oberhaut
      </Etikett>
      <Etikett x={660} y={595} anker="end">
        Lederhaut
      </Etikett>

      <Etikett x={360} y={696} anker="middle" farbe={F.kupferHell}>
        Beide schädigen die Haut auf Dauer
      </Etikett>
    </Zeichnung>
  );
}
