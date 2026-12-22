import { Etikett, F, Folge, Unterzeile, Zeichnung, Zeiger } from './bausteine';
import { Koerper } from './polymyalgia-rheumatica';

/** Wo sich MS zeigen kann: Sehen, Gefühl, Kraft, Gleichgewicht, Blase, Erschöpfung. */
export default function MultipleSkleroseZeichen() {
  return (
    <Zeichnung titel="Körper von vorn mit den häufigen Zeichen einer Multiplen Sklerose: Sehstörung auf einem Auge, Erschöpfung, Kribbeln und Taubheit an Armen oder Beinen, Blasenprobleme, Schwäche und Steifigkeit der Beine, unsicheres Gleichgewicht">
      <g transform="translate(130 24) scale(0.92)">
        <Koerper
          praefix="multiple-sklerose-zeichen"
          oben={
            <g fill={F.kupfer} stroke={F.linie} strokeWidth="3">
              <circle cx="234" cy="112" r="10" />
              <circle cx="132" cy="430" r="15" />
              <circle cx="250" cy="418" r="15" />
              <circle cx="206" cy="560" r="15" />
              <circle cx="296" cy="610" r="15" />
            </g>
          }
        />
      </g>

      <Folge ab={0.5}>
        <Etikett x={30} y={90}>
          Sehen
        </Etikett>
        <Unterzeile x={30} y={120}>
          verschwommen
        </Unterzeile>
        <Zeiger von={[124, 96]} nach={[335, 126]} />
      </Folge>
      <Folge ab={1}>
        <Etikett x={690} y={90} anker="end">
          Erschöpfung
        </Etikett>
        <Unterzeile x={690} y={120} anker="end">
          Fatigue
        </Unterzeile>
      </Folge>
      <Folge ab={1.5}>
        <Etikett x={30} y={330}>
          Kribbeln
        </Etikett>
        <Unterzeile x={30} y={360}>
          Taubheit
        </Unterzeile>
        <Zeiger von={[96, 372]} nach={[240, 418]} />
      </Folge>
      <Folge ab={2}>
        <Etikett x={690} y={330} anker="end">
          Blase
        </Etikett>
        <Unterzeile x={690} y={360} anker="end">
          häufiger Drang
        </Unterzeile>
        <Zeiger von={[600, 372]} nach={[372, 408]} />
      </Folge>
      <Folge ab={2.5}>
        <Etikett x={30} y={560}>
          Schwäche
        </Etikett>
        <Unterzeile x={30} y={590}>
          steife Beine
        </Unterzeile>
        <Zeiger von={[166, 552]} nach={[308, 540]} />
      </Folge>
      <Folge ab={3}>
        <Etikett x={690} y={560} anker="end">
          Gleichgewicht
        </Etikett>
        <Unterzeile x={690} y={590} anker="end">
          unsicherer Gang
        </Unterzeile>
        <Zeiger von={[520, 584]} nach={[414, 586]} />
      </Folge>
    </Zeichnung>
  );
}
