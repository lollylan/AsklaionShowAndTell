import { Etikett, F, Folge, Unterzeile, Zeichnung, Zeiger } from './bausteine';
import { Figur } from './hyperhidrose-teile';

/** Was hilft wo: zuerst überall Antitranspirant, an den Achseln Spritzen oder Creme, an Händen und Füßen Iontophorese. */
export default function HyperhidroseBehandlung() {
  return (
    <Zeichnung titel="Figur von vorn mit Hinweisen, was wo hilft: zuerst überall ein Antitranspirant am Abend, an den Achseln danach Spritzen oder eine Creme, an Händen und Füßen die Leitungswasser-Iontophorese; reicht das nicht, Tabletten und selten eine Operation">
      <g transform="translate(190 160) scale(0.8)">
        <Figur stellen={['achseln', 'haende', 'fuesse']} />
      </g>

      <Folge ab={0.4}>
        <Etikett x={40} y={74}>
          Zuerst: Antitranspirant
        </Etikett>
        <Unterzeile x={40} y={108}>
          abends auf die trockene Haut
        </Unterzeile>
      </Folge>

      <Folge ab={1.4}>
        <Etikett x={400} y={250}>
          Achseln
        </Etikett>
        <Unterzeile x={400} y={282}>
          Spritzen oder Creme
        </Unterzeile>
        <Zeiger von={[392, 258]} nach={[246, 340]} />
      </Folge>

      <Folge ab={2.2}>
        <Etikett x={400} y={430}>
          Hände und Füße
        </Etikett>
        <Unterzeile x={400} y={462}>
          Iontophorese
        </Unterzeile>
        <Zeiger von={[392, 440]} nach={[290, 486]} />
        <Zeiger von={[392, 450]} nach={[248, 660]} />
      </Folge>

      <Folge ab={3.0}>
        <Etikett x={400} y={610} farbe={F.kupferHell}>
          Reicht das nicht
        </Etikett>
        <Unterzeile x={400} y={642}>
          Tabletten, selten
        </Unterzeile>
        <Unterzeile x={400} y={670}>
          eine Operation
        </Unterzeile>
      </Folge>
    </Zeichnung>
  );
}
