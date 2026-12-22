import { Etikett, F, Folge, Pfeil, Unterzeile, Zeichnung } from './bausteine';

// Vom gesunden Darm über das kleine und große Adenom zum Krebs – ein Weg über viele Jahre.
// Die Schlinge am großen Adenom zeigt: Abtragen unterbricht ihn.

const WAND_OBEN = 420;

export default function DarmpolypenEntstehung() {
  return (
    <Zeichnung titel="Vier Stufen nebeneinander auf der Darmwand: gesunde Schleimhaut, ein kleines Adenom, ein großes Adenom und Krebs, der in die Wand einwächst. Ein Pfeil darunter steht für viele Jahre. Am großen Adenom liegt eine Schlinge: Abtragen unterbricht den Weg.">
      <rect x="30" y={WAND_OBEN} width="660" height="96" rx="10" fill={F.petrol} />
      <path d={`M30 ${WAND_OBEN} L690 ${WAND_OBEN}`} stroke={F.linie} strokeWidth="4" strokeLinecap="round" />

      {/* Klammer „Adenom“ über Stufe 2 und 3 */}
      <path d="M222 196 L222 180 L504 180 L504 196" fill="none" stroke={F.leise} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <Etikett x={363} y={156} anker="middle">
        Adenom
      </Etikett>

      <Folge ab={0.3}>
        <Etikett x={112} y={246} anker="middle">
          gesund
        </Etikett>
      </Folge>

      <Folge ab={1.2}>
        <path d={`M258 ${WAND_OBEN} C258 388 302 388 302 ${WAND_OBEN} Z`} fill={F.kupferHell} stroke={F.linie} strokeWidth="3" strokeLinejoin="round" />
        <Etikett x={280} y={246} anker="middle">
          klein
        </Etikett>
      </Folge>

      <Folge ab={2.4}>
        <path d={`M436 ${WAND_OBEN} L439 372 L451 372 L454 ${WAND_OBEN} Z`} fill={F.kupfer} />
        <circle cx="445" cy="340" r="38" fill={F.kupfer} stroke={F.kupferHell} strokeWidth="4" />
        <Etikett x={445} y={246} anker="middle">
          groß
        </Etikett>
      </Folge>

      <Folge ab={3.6}>
        <path
          d={`M556 ${WAND_OBEN} C540 380 560 330 596 336 C612 314 650 326 652 356 C680 372 672 410 664 ${WAND_OBEN} L650 ${WAND_OBEN + 44} L632 ${WAND_OBEN + 14} L614 ${WAND_OBEN + 62} L596 ${WAND_OBEN + 16} L578 ${WAND_OBEN + 40} Z`}
          fill={F.kupfer}
          stroke={F.kupferHell}
          strokeWidth="4"
          strokeLinejoin="round"
        />
        <Etikett x={610} y={246} anker="middle" farbe={F.kupferHell}>
          Krebs
        </Etikett>
        <Unterzeile x={610} y={278} anker="middle">
          wächst ein
        </Unterzeile>
      </Folge>

      <Unterzeile x={360} y={482} anker="middle" farbe={F.linie}>
        Darmwand
      </Unterzeile>

      <Folge ab={4.6}>
        <Pfeil d="M70 566 L650 566" />
        <Etikett x={360} y={610} anker="middle">
          viele Jahre
        </Etikett>
      </Folge>

      {/* Schlinge um den Stiel */}
      <Folge ab={5.6} von={0}>
        <ellipse cx="445" cy="396" rx="24" ry="9" fill="none" stroke={F.creme} strokeWidth="5" />
        <path d="M469 396 C500 396 512 372 512 300" fill="none" stroke={F.creme} strokeWidth="5" strokeLinecap="round" />
        <Etikett x={360} y={680} anker="middle" farbe={F.kupferHell}>
          Abtragen unterbricht den Weg
        </Etikett>
      </Folge>
    </Zeichnung>
  );
}
