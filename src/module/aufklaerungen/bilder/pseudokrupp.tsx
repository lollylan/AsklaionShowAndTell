import { Etikett, F, Fluss, Folge, Pfeil, Unterzeile, Zeichnung, Zeiger } from './bausteine';

// Schnitt durch Kehlkopf und Luftröhre, links gesund, rechts Pseudokrupp: Unterhalb der
// Stimmbänder ist die Schleimhaut geschwollen, der Luftweg wird eng. In Bewegung strömt die
// Luft links frei, rechts erscheint die Schwellung und es kommt nur noch wenig Luft durch.

const OBEN = 150;
const UNTEN = 510;

function Luftweg({ cx, eng }: { cx: number; eng: boolean }) {
  return (
    <g>
      <rect x={cx - 78} y={OBEN} width="156" height={UNTEN - OBEN} rx="22" fill={F.petrolHell} stroke={F.linie} strokeWidth="4" />
      <rect x={cx - 46} y={OBEN + 2} width="92" height={UNTEN - OBEN - 4} fill={F.tief} />
      {/* Knorpelspangen */}
      {[400, 440, 480].map((y) => (
        <path key={y} d={`M${cx - 74} ${y} L${cx - 50} ${y} M${cx + 50} ${y} L${cx + 74} ${y}`} stroke={F.leise} strokeWidth="5" strokeLinecap="round" />
      ))}
      {eng && (
        <Folge ab={1.6} von={0} dauer={1.6}>
          <path d={`M${cx - 46} 262 C${cx - 2} 286 ${cx - 2} 356 ${cx - 46} 388 Z`} fill={F.kupfer} />
          <path d={`M${cx + 46} 262 C${cx + 2} 286 ${cx + 2} 356 ${cx + 46} 388 Z`} fill={F.kupfer} />
        </Folge>
      )}
      {/* Stimmbänder */}
      <path d={`M${cx - 46} 206 L${cx - 14} 232 L${cx - 46} 256 Z`} fill={F.creme} />
      <path d={`M${cx + 46} 206 L${cx + 14} 232 L${cx + 46} 256 Z`} fill={F.creme} />
    </g>
  );
}

export default function Pseudokrupp() {
  return (
    <Zeichnung titel="Schnitt durch Kehlkopf und Luftröhre eines Kindes. Links gesund: Die Luft strömt frei. Rechts Pseudokrupp: Die Schleimhaut unterhalb der Stimmbänder ist geschwollen, der Luftweg ist eng. Folge sind bellender Husten, Heiserkeit und ein Pfeifen beim Einatmen.">
      <Unterzeile x={360} y={52} anker="middle">
        Schnitt durch Kehlkopf und Luftröhre
      </Unterzeile>
      <Etikett x={190} y={112} anker="middle">
        gesund
      </Etikett>
      <Etikett x={530} y={112} anker="middle" farbe={F.kupferHell}>
        Pseudokrupp
      </Etikett>

      <Luftweg cx={190} eng={false} />
      <Luftweg cx={530} eng />

      <Pfeil d={`M190 ${OBEN - 14} L190 ${UNTEN - 30}`} farbe={F.leise} breite={4} />
      <Fluss d={`M190 ${OBEN - 14} L190 ${UNTEN - 10}`} farbe={F.linie} breite={10} dauer={1.1} />
      <Fluss d={`M530 ${OBEN - 14} L530 ${UNTEN - 10}`} farbe={F.linie} breite={5} dauer={2.6} />

      <Unterzeile x={360} y={224} anker="middle">
        Stimm-
      </Unterzeile>
      <Unterzeile x={360} y={250} anker="middle">
        bänder
      </Unterzeile>
      <Zeiger von={[318, 232]} nach={[224, 232]} />
      <Zeiger von={[402, 232]} nach={[496, 232]} />

      <Unterzeile x={190} y={552} anker="middle">
        Luft strömt frei
      </Unterzeile>
      <Etikett x={530} y={556} anker="middle" farbe={F.kupferHell}>
        Schleimhaut
      </Etikett>
      <Etikett x={530} y={588} anker="middle" farbe={F.kupferHell}>
        geschwollen
      </Etikett>
      <Zeiger von={[596, 532]} nach={[562, 350]} />

      <Etikett x={360} y={654} anker="middle">
        Bellender Husten, heisere Stimme
      </Etikett>
      <Unterzeile x={360} y={686} anker="middle">
        Pfeifen beim Einatmen
      </Unterzeile>
    </Zeichnung>
  );
}
