import { Etikett, F, Folge, Unterzeile, Zeichnung, Zeiger } from './bausteine';
import { Koerper } from './polymyalgia-rheumatica';

// Körper von vorn mit den Hautfalten, in denen die Haut am häufigsten wund wird. In Bewegung
// leuchten die Stellen nacheinander von oben nach unten auf.

const STRICH = { fill: 'none', stroke: F.kupfer, strokeWidth: 11, strokeLinecap: 'round' } as const;

export default function Intertrigo() {
  return (
    <Zeichnung titel="Körper von vorn: Markiert sind die Hautfalten, die oft wund werden – Achseln, unter der Brust, Bauchfalte, Leisten und die Innenseiten der Oberschenkel">
      <g transform="translate(-30 -20)">
        <Koerper
          praefix="intertrigo"
          oben={
            <g>
              <Folge ab={0.5}>
                <path d="M166 222 Q160 246 168 268" {...STRICH} />
                <path d="M334 222 Q340 246 332 268" {...STRICH} />
              </Folge>
              <Folge ab={1.3}>
                <path d="M186 296 Q214 316 242 298" {...STRICH} />
                <path d="M258 298 Q286 316 314 296" {...STRICH} />
              </Folge>
              <Folge ab={2.1}>
                <path d="M190 386 Q250 414 310 386" {...STRICH} />
              </Folge>
              <Folge ab={2.9}>
                <path d="M196 432 L236 462" {...STRICH} />
                <path d="M304 432 L264 462" {...STRICH} />
              </Folge>
              <Folge ab={3.7}>
                <path d="M240 480 L236 560" {...STRICH} />
                <path d="M260 480 L264 560" {...STRICH} />
              </Folge>
            </g>
          }
        />
      </g>

      <Etikett x={420} y={214}>
        Achseln
      </Etikett>
      <Zeiger von={[410, 206]} nach={[308, 222]} />
      <Etikett x={420} y={294}>
        Unter der Brust
      </Etikett>
      <Zeiger von={[410, 286]} nach={[284, 286]} />
      <Etikett x={420} y={374}>
        Bauchfalte
      </Etikett>
      <Zeiger von={[410, 366]} nach={[282, 372]} />
      <Etikett x={420} y={454}>
        Leisten
      </Etikett>
      <Zeiger von={[410, 446]} nach={[268, 422]} />
      <Etikett x={420} y={534}>
        Oberschenkel innen
      </Etikett>
      <Zeiger von={[410, 526]} nach={[236, 500]} />

      <Etikett x={420} y={634} farbe={F.kupferHell}>
        Haut liegt auf Haut
      </Etikett>
      <Unterzeile x={420} y={666}>
        auch zwischen den Pobacken
      </Unterzeile>
    </Zeichnung>
  );
}
