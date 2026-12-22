import { Etikett, F, Folge, Unterzeile, Zeichnung, Zeiger } from './bausteine';

// Blick von oben in den Kehlkopf, wie bei der Spiegelung: links gesunde, schmale Stimmlippen,
// rechts entzündete, geschwollene. In Bewegung erscheint rechts die Schwellung.

const CY = 300;

function Kehlkopf({ cx, krank }: { cx: number; krank: boolean }) {
  const lippen = `M${cx} ${CY - 96} L${cx - 62} ${CY + 84} M${cx} ${CY - 96} L${cx + 62} ${CY + 84}`;
  return (
    <g>
      <ellipse cx={cx} cy={CY} rx="132" ry="152" fill={F.petrol} stroke={F.linie} strokeWidth="4" />
      {/* Kehldeckel oben */}
      <path d={`M${cx - 70} ${CY - 112} Q${cx} ${CY - 160} ${cx + 70} ${CY - 112}`} fill="none" stroke={F.leise} strokeWidth="5" strokeLinecap="round" />
      {/* Stimmritze */}
      <path d={`M${cx} ${CY - 96} L${cx + 62} ${CY + 84} Q${cx} ${CY + 116} ${cx - 62} ${CY + 84} Z`} fill={F.tief} />
      <path d={lippen} stroke={F.creme} strokeWidth="16" strokeLinecap="round" fill="none" />
      {krank && (
        <Folge ab={1.2} von={0} dauer={1.6}>
          <path d={lippen} stroke={F.kupfer} strokeWidth="40" strokeLinecap="round" fill="none" />
          <path d={lippen} stroke={F.kupferHell} strokeWidth="22" strokeLinecap="round" fill="none" />
        </Folge>
      )}
    </g>
  );
}

export default function Heiserkeit() {
  return (
    <Zeichnung titel="Blick von oben in den Kehlkopf. Links gesund: Zwei schmale, helle Stimmlippen begrenzen die Stimmritze und schwingen frei. Rechts entzündet: Die Stimmlippen sind gerötet und geschwollen, sie schwingen nicht mehr frei, die Stimme klingt rau, belegt oder bleibt weg.">
      <Unterzeile x={360} y={52} anker="middle">
        Blick von oben in den Kehlkopf
      </Unterzeile>
      <Etikett x={190} y={112} anker="middle">
        gesund
      </Etikett>
      <Etikett x={530} y={112} anker="middle" farbe={F.kupferHell}>
        entzündet
      </Etikett>
      <Kehlkopf cx={190} krank={false} />
      <Kehlkopf cx={530} krank />

      <Etikett x={190} y={520} anker="middle">
        Stimmlippen
      </Etikett>
      <Unterzeile x={190} y={552} anker="middle">
        schmal, schwingen frei
      </Unterzeile>
      <Zeiger von={[150, 494]} nach={[152, 340]} />

      <Etikett x={530} y={520} anker="middle" farbe={F.kupferHell}>
        geschwollen
      </Etikett>
      <Unterzeile x={530} y={552} anker="middle">
        schwingen nicht mehr frei
      </Unterzeile>
      <Zeiger von={[490, 494]} nach={[492, 340]} />

      <Etikett x={360} y={654} anker="middle">
        Stimme rau, belegt oder weg
      </Etikett>
      <Unterzeile x={360} y={686} anker="middle">
        dazu Kratzen im Hals und Räusperzwang
      </Unterzeile>
    </Zeichnung>
  );
}
