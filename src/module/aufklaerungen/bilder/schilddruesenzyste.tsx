import { Etikett, F, Folge, KONTUR, Unterzeile, Zeichnung, Zeiger } from './bausteine';

/** Schilddrüse als Schmetterling (wie in schilddruesenknoten.tsx), Mitte bei (230, 340). */
const SCHILDDRUESE =
  'M230 340 C222 336 214 322 204 306 C190 290 172 300 172 330 C172 365 186 392 204 392 ' +
  'C218 392 222 372 230 368 C238 372 242 392 256 392 C274 392 288 365 288 330 ' +
  'C288 300 270 290 256 306 C246 322 238 336 230 340 Z';

/** Schilddrüse groß von vorn vor der Luftröhre, im rechten Lappen (im Bild) eine Zyste. */
export default function Schilddruesenzyste() {
  return (
    <Zeichnung titel="Die Schilddrüse groß von vorn, wie ein Schmetterling vor der Luftröhre. In einem Lappen liegt eine runde, flüssigkeitsgefüllte Zyste mit glattem Rand">
      {/* Luftröhre mit Knorpelspangen */}
      <rect x="320" y="80" width="80" height="600" rx="10" fill={F.petrolDunkel} stroke={F.leise} strokeWidth="3" />
      {[120, 170, 220, 520, 570, 620].map((y) => (
        <path key={y} d={`M324 ${y} L396 ${y}`} stroke={F.leise} strokeWidth="6" strokeLinecap="round" />
      ))}

      <g transform="translate(360 360) scale(2.7) translate(-230 -340)">
        <path d={SCHILDDRUESE} {...KONTUR} strokeWidth={1.6} fill={F.petrolHell} />
      </g>

      <Folge ab={0.8}>
        <g className="schilddruesenzyste-zyste-form">
          <circle cx="440" cy="390" r="50" fill={F.leise} stroke={F.linie} strokeWidth="4" />
          <ellipse cx="426" cy="372" rx="13" ry="8" fill={F.creme} opacity="0.55" />
        </g>
        <Zeiger von={[600, 560]} nach={[470, 430]} />
        <Etikett x={680} y={596} anker="end">
          Zyste
        </Etikett>
        <Unterzeile x={680} y={630} anker="end">
          mit Flüssigkeit gefüllt
        </Unterzeile>
      </Folge>

      <Etikett x={40} y={130}>
        Schilddrüse
      </Etikett>
      <Zeiger von={[120, 146]} nach={[250, 300]} />
      <Unterzeile x={680} y={130} anker="end">
        Luftröhre
      </Unterzeile>
      <Zeiger von={[560, 140]} nach={[400, 190]} />
    </Zeichnung>
  );
}
