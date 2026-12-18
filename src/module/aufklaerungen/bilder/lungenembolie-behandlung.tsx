import { Etikett, F, Folge, Pfeil, Unterzeile, Wachsen, Zeichnung } from './bausteine';

/** Zeitstrahl der Blutverdünnung: sofort beginnen, mindestens drei Monate, dann neu entscheiden. */
export default function LungenembolieBehandlung() {
  return (
    <Zeichnung
      spiegelbar
      titel="Zeitstrahl der Blutverdünnung: Sie beginnt sofort, als Spritze oder Tablette, und dauert mindestens drei Monate. Dann wird neu entschieden: War der Auslöser vorbei, etwa eine Operation, endet sie oft; bleibt ein Risiko, geht sie oft dauerhaft weiter. Bleibt die Luftnot nach Monaten, werden Lunge und Herz nachuntersucht"
    >
      <Etikett x={360} y={70} anker="middle">
        Blutverdünnung
      </Etikett>
      <Unterzeile x={360} y={102} anker="middle">
        mindestens drei Monate
      </Unterzeile>

      {/* die ersten drei Monate */}
      <Wachsen d="M60 330 L330 330" farbe={F.petrolHell} breite={28} dauer={2} ab={0.4} kappe="butt" />
      <path d="M150 318 L150 342 M240 318 L240 342" stroke={F.petrolDunkel} strokeWidth="3" />
      <circle cx="60" cy="330" r="20" fill={F.petrol} stroke={F.linie} strokeWidth="4" />
      <Etikett x={40} y={250}>
        Sofort
      </Etikett>
      <Unterzeile x={40} y={284}>
        Spritze oder Tablette
      </Unterzeile>

      {/* nach drei Monaten: neu entscheiden */}
      <Folge ab={2.4}>
        <circle cx="330" cy="330" r="22" fill={F.petrolDunkel} stroke={F.linie} strokeWidth="4" />
        <Etikett x={330} y={400} anker="middle">
          3 Monate
        </Etikett>
        <Unterzeile x={330} y={432} anker="middle">
          neu entscheiden
        </Unterzeile>
      </Folge>

      {/* oben: Auslöser vorbei, Blutverdünnung endet oft */}
      <Wachsen d="M352 330 L400 330 C440 330 440 200 500 200 L600 200" farbe={F.leise} breite={8} dauer={1.2} ab={3} />
      <Folge ab={3.8}>
        <path d="M600 180 L600 220" stroke={F.linie} strokeWidth="6" strokeLinecap="round" />
        <Etikett x={440} y={160}>
          Auslöser vorbei
        </Etikett>
        <Unterzeile x={480} y={244}>
          oft beenden
        </Unterzeile>
      </Folge>

      {/* unten: Risiko bleibt, Blutverdünnung geht oft weiter */}
      <Wachsen d="M352 330 L400 330 C440 330 440 470 500 470 L660 470" farbe={F.petrolHell} breite={14} dauer={1.2} ab={3} />
      <Folge ab={3.8}>
        <Pfeil d="M650 470 L686 470" farbe={F.petrolHell} breite={8} />
        <Etikett x={510} y={446}>
          Risiko bleibt
        </Etikett>
        <Unterzeile x={450} y={510}>
          oft dauerhaft weiter
        </Unterzeile>
      </Folge>

      <Folge ab={4.8}>
        <Unterzeile x={360} y={620} anker="middle">
          Bleibt die Luftnot nach Monaten:
        </Unterzeile>
        <Unterzeile x={360} y={652} anker="middle">
          Lunge und Herz nachuntersuchen.
        </Unterzeile>
      </Folge>
    </Zeichnung>
  );
}
