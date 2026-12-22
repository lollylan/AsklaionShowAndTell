import { Etikett, F, Folge, Unterzeile, Zeichnung, Zeiger } from './bausteine';
import { Koerper } from './polymyalgia-rheumatica';

// Körper von vorn mit den Stellen, an denen die Knoten der Akne inversa sitzen: Achseln, unter
// der Brust, Leisten. In Bewegung erscheinen die Knoten nacheinander von oben nach unten.

function Knoten({ punkte }: { punkte: [number, number, number][] }) {
  return (
    <g>
      {punkte.map(([x, y, r]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r={r} fill={F.kupfer} stroke={F.kupferHell} strokeWidth="3" />
      ))}
    </g>
  );
}

export default function AcneInversa() {
  return (
    <Zeichnung titel="Körper von vorn: Schmerzhafte Knoten sitzen in den Achseln, unter der Brust und in den Leisten; auch Genital- und Afterbereich und das Gesäß können betroffen sein">
      <g transform="translate(-30 -20)">
        <Koerper
          praefix="acne-inversa"
          oben={
            <g>
              <Folge ab={0.5} von={0}>
                <Knoten
                  punkte={[
                    [166, 230, 9],
                    [172, 254, 7],
                    [334, 230, 9],
                    [328, 254, 7],
                  ]}
                />
              </Folge>
              <Folge ab={1.5} von={0}>
                <Knoten
                  punkte={[
                    [204, 304, 8],
                    [226, 310, 6],
                    [296, 304, 8],
                    [274, 310, 6],
                  ]}
                />
              </Folge>
              <Folge ab={2.5} von={0}>
                <Knoten
                  punkte={[
                    [206, 436, 8],
                    [226, 452, 7],
                    [294, 436, 8],
                    [274, 452, 7],
                  ]}
                />
              </Folge>
            </g>
          }
        />
      </g>

      <Etikett x={420} y={214}>
        Achseln
      </Etikett>
      <Zeiger von={[410, 206]} nach={[314, 210]} />
      <Etikett x={420} y={294}>
        Unter der Brust
      </Etikett>
      <Zeiger von={[410, 286]} nach={[278, 284]} />
      <Etikett x={420} y={424}>
        Leisten
      </Etikett>
      <Unterzeile x={420} y={456}>
        Genital- und Afterbereich,
      </Unterzeile>
      <Unterzeile x={420} y={484}>
        Gesäß
      </Unterzeile>
      <Zeiger von={[410, 416]} nach={[276, 416]} />

      <Etikett x={420} y={604} farbe={F.kupferHell}>
        Tiefe Knoten,
      </Etikett>
      <Etikett x={420} y={638} farbe={F.kupferHell}>
        die wiederkommen
      </Etikett>
      <Unterzeile x={420} y={672}>
        oft an derselben Stelle
      </Unterzeile>
    </Zeichnung>
  );
}
