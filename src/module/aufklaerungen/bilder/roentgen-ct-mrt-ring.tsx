import { Etikett, F, Folge, Unterzeile, Zeichnung, Zeiger } from './bausteine';

// CT von vorn: Im kurzen Ring kreist die Röntgenröhre um den Körper, gegenüber sitzen die
// Messfühler. Rechts die Schichtbilder, die der Rechner daraus zusammensetzt. In Bewegung
// dreht sich die Röhre ruhig im Kreis, die Schichten erscheinen nacheinander.

const MX = 250;
const MY = 350;

export default function RoentgenCtMrtRing() {
  return (
    <Zeichnung titel="CT von vorn gesehen: Der Körper liegt in einem kurzen, offenen Ring. Darin kreist eine Röntgenröhre um den Körper. Der Rechner setzt daraus Schichtbilder zusammen, wie Scheiben eines Brotes.">
      {/* Ring */}
      <circle cx={MX} cy={MY} r="200" fill={F.creme} stroke={F.linie} strokeWidth="4" />
      <circle cx={MX} cy={MY} r="128" fill={F.tief} stroke={F.linie} strokeWidth="4" />

      {/* Röhre, Strahlenfächer und Messfühler drehen sich gemeinsam */}
      <g className="roentgen-ct-mrt-ring-dreh">
        <path d={`M${MX} ${MY - 150} L${MX - 96} ${MY + 118} L${MX + 96} ${MY + 118} Z`} fill={F.kupferHell} fillOpacity="0.3" />
        <rect x={MX - 28} y={MY - 190} width="56" height="46" rx="8" fill={F.kupfer} stroke={F.linie} strokeWidth="3" />
        <path d={`M${MX - 110} ${MY + 122} A164 164 0 0 0 ${MX + 110} ${MY + 122}`} fill="none" stroke={F.petrol} strokeWidth="18" strokeLinecap="round" />
      </g>

      {/* Körper im Querschnitt auf der Liege */}
      <ellipse cx={MX} cy={MY} rx="84" ry="54" fill={F.petrolHell} stroke={F.linie} strokeWidth="4" />
      <circle cx={MX} cy={MY + 30} r="13" fill={F.creme} />
      <path d={`M${MX - 104} ${MY + 62} L${MX + 104} ${MY + 62}`} stroke={F.linie} strokeWidth="10" strokeLinecap="round" />

      {/* Schichtbilder */}
      {[0, 1, 2, 3].map((i) => (
        <Folge key={i} ab={1 + i * 0.7}>
          <ellipse cx="590" cy={290 + i * 56} rx="84" ry="30" fill={F.tief} stroke={F.linie} strokeWidth="3" />
          <ellipse cx="590" cy={290 + i * 56} rx="56" ry="17" fill={F.leise} fillOpacity="0.45" />
        </Folge>
      ))}

      <Etikett x={30} y={60}>
        Röntgenröhre
      </Etikett>
      <Unterzeile x={30} y={90}>
        kreist um den Körper
      </Unterzeile>
      <Zeiger von={[150, 102]} nach={[240, 180]} />

      <Etikett x={590} y={200} anker="middle">
        Schichtbilder
      </Etikett>
      <Unterzeile x={590} y={230} anker="middle">
        wie Brotscheiben
      </Unterzeile>

      <Etikett x={250} y={624} anker="middle">
        Kurzer, offener Ring
      </Etikett>
      <Unterzeile x={250} y={656} anker="middle">
        nach wenigen Minuten fertig
      </Unterzeile>
    </Zeichnung>
  );
}
