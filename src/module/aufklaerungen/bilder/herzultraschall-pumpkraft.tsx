import { Etikett, F, Fluss, Folge, Pfeil, Unterzeile, Zeichnung } from './bausteine';

// Pumpkraft (Auswurffraktion): zwei linke Herzkammern als Becher. Die gesunde wirft bei einem
// Schlag gut die Hälfte ihres Blutes aus, die schwache nur einen kleinen Teil. In Bewegung
// erscheint erst der ausgeworfene Anteil, dann strömt das Blut nach oben.

function Kammer({ x, anteil, schwach = false, ab }: { x: number; anteil: number; schwach?: boolean; ab: number }) {
  const oben = 210;
  const hoehe = 300;
  const aus = Math.round(hoehe * anteil);
  const kammer = `M${x - 110} ${oben} L${x - 110} ${oben + hoehe - 90} Q${x - 110} ${oben + hoehe} ${x} ${oben + hoehe} Q${x + 110} ${oben + hoehe} ${x + 110} ${oben + hoehe - 90} L${x + 110} ${oben} Z`;
  const id = `herzultraschall-pumpkraft-${x}`;
  return (
    <g>
      <defs>
        <clipPath id={id}>
          <path d={kammer} />
        </clipPath>
      </defs>
      <path d={kammer} fill={F.petrol} />
      <Folge ab={ab}>
        <g clipPath={`url(#${id})`}>
          <rect x={x - 110} y={oben} width="220" height={aus} fill={F.kupferHell} />
        </g>
      </Folge>
      <path d={kammer} fill="none" stroke={schwach ? F.kupfer : F.linie} strokeWidth={schwach ? 14 : 22} strokeLinejoin="round" />
      <Folge ab={ab + 0.8}>
        <Pfeil d={`M${x} ${oben - 16} L${x} ${oben - 76}`} farbe={F.kupferHell} breite={schwach ? 6 : 14} />
      </Folge>
      <Fluss d={`M${x} ${oben + aus - 10} L${x} ${oben - 70}`} farbe={F.creme} ab={ab + 1.2} />
    </g>
  );
}

export default function HerzultraschallPumpkraft() {
  return (
    <Zeichnung titel="Pumpkraft im Vergleich: Die gesunde Herzkammer wirft bei einem Schlag gut die Hälfte ihres Blutes aus. Die geschwächte Kammer wirft 40 Prozent oder weniger aus.">
      <Etikett x={190} y={58} anker="middle">
        Gesund
      </Etikett>
      <Unterzeile x={190} y={90} anker="middle">
        kräftiger Muskel
      </Unterzeile>
      <Etikett x={530} y={58} anker="middle" farbe={F.kupferHell}>
        Pumpschwäche
      </Etikett>
      <Unterzeile x={530} y={90} anker="middle">
        schlaffer Muskel
      </Unterzeile>

      <Kammer x={190} anteil={0.58} ab={0.5} />
      <Kammer x={530} anteil={0.28} schwach ab={2.6} />

      <Etikett x={190} y={566} anker="middle">
        gut die Hälfte
      </Etikett>
      <Unterzeile x={190} y={596} anker="middle">
        wird ausgeworfen
      </Unterzeile>
      <Etikett x={530} y={566} anker="middle" farbe={F.kupferHell}>
        40 % oder weniger
      </Etikett>
      <Unterzeile x={530} y={596} anker="middle">
        wird ausgeworfen
      </Unterzeile>

      <Unterzeile x={360} y={676} anker="middle">
        Auswurffraktion (EF): Anteil des Blutes je Herzschlag
      </Unterzeile>
    </Zeichnung>
  );
}
