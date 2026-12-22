import { Etikett, F, Folge, Unterzeile, Wachsen, Zeichnung, Zeiger } from './bausteine';

// Schluckecho, Blick von der Seite: Der dünne Schlauch liegt in der Speiseröhre, sein Schallkopf
// sitzt direkt hinter dem Herzen. In Bewegung schiebt sich der Schlauch vom Mund nach unten,
// dann erscheint der Schallfächer zum Herzen hin.

const SCHLAUCH = 'M150 196 C250 196 420 150 440 250 L440 420';

export default function HerzultraschallSchluckecho() {
  return (
    <Zeichnung titel="Schluckecho von der Seite gesehen: Ein dünner Schlauch liegt in der Speiseröhre. An seinem Ende sitzt ein kleiner Schallkopf direkt hinter dem Herzen und schallt von dort nach vorn.">
      <g transform="translate(-80 0)">
      {/* Kopf und Hals von der Seite, Blick nach links */}
      <path
        d="M210 250 C150 246 132 214 140 196 L118 176 L140 156 C136 90 200 40 290 44 C400 48 440 120 430 190 C426 230 470 250 520 262 L520 700 L180 700 L180 320 C180 290 196 262 210 250 Z"
        fill={F.petrolDunkel}
        stroke={F.linie}
        strokeWidth="4"
        strokeLinejoin="round"
      />
      {/* Wirbelsäule */}
      {[280, 340, 400, 460, 520, 580, 640].map((y) => (
        <rect key={y} x="474" y={y} width="34" height="46" rx="8" fill={F.creme} opacity="0.85" />
      ))}
      {/* Speiseröhre */}
      <path d="M150 196 C250 196 420 150 440 250 L440 690" fill="none" stroke={F.petrolHell} strokeWidth="30" strokeLinecap="round" />
      {/* Herz */}
      <path
        d="M400 330 C400 300 340 290 300 310 C240 340 220 420 250 480 C280 530 360 540 400 500 Z"
        fill={F.petrol}
        stroke={F.linie}
        strokeWidth="5"
        strokeLinejoin="round"
      />
      {/* Schallfächer und Schlauch */}
      <Folge ab={2.6} von={0}>
        <path d="M436 420 L250 330 L250 520 Z" fill={F.kupferHell} fillOpacity="0.4" />
      </Folge>
      <Wachsen d={SCHLAUCH} farbe={F.tief} breite={10} dauer={2.4} ab={0.4} />
      <Folge ab={2.4} von={0}>
        <rect x="430" y="396" width="20" height="50" rx="8" fill={F.kupfer} stroke={F.linie} strokeWidth="3" />
      </Folge>

      </g>

      <Etikett x={240} y={424} anker="middle">
        Herz
      </Etikett>

      <Etikett x={700} y={120} anker="end">
        Schlauch
      </Etikett>
      <Unterzeile x={700} y={150} anker="end">
        durch den Mund
      </Unterzeile>
      <Zeiger von={[575, 110]} nach={[320, 176]} />

      <Etikett x={700} y={400} anker="end" farbe={F.kupferHell}>
        Schallkopf
      </Etikett>
      <Unterzeile x={700} y={430} anker="end">
        hinter dem Herzen
      </Unterzeile>
      <Zeiger von={[500, 400]} nach={[372, 420]} />

      <Etikett x={700} y={590} anker="end">
        Speiseröhre
      </Etikett>
      <Zeiger von={[530, 582]} nach={[362, 600]} />

    </Zeichnung>
  );
}
