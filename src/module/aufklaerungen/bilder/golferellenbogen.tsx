import { Etikett, F, Folge, Unterzeile, Zeichnung, Zeiger } from './bausteine';
import { Glied } from './hand-herz-teile';

// Arm von vorn, die Handfläche zeigt zum Betrachter. Innen am Ellenbogen (zum Körper hin, im
// Bild rechts) setzen die Beugemuskeln des Unterarms an: dort sitzt der Golferellenbogen.

export default function Golferellenbogen() {
  return (
    <Zeichnung titel="Ein Arm von vorn, die Handfläche zeigt nach vorn. Innen am Ellenbogen, zum Körper hin, setzen die Beugemuskeln des Unterarms an einem Knochenvorsprung an. Dort schmerzt der Golferellenbogen. Der Tennisellenbogen sitzt gegenüber an der Außenseite">
      <g transform="translate(30 50) scale(0.9)">
      {/* Oberarm, Unterarm, Hand */}
      <Glied d="M330 30 L340 300" breite={120} />
      <Glied d="M340 300 L352 560" breite={104} />
      <Glied d="M322 640 L316 700 M344 642 L344 712 M366 640 L372 704 M386 632 L396 684" breite={18} />
      <Glied d="M312 590 L276 620" breite={22} />
      <rect x="304" y="556" width="96" height="92" rx="28" fill={F.petrolHell} stroke={F.linie} strokeWidth="4" />
      {/* Beugemuskeln: vom inneren Knochenvorsprung zum Handgelenk */}
      <path d="M398 312 Q424 400 388 548 L360 548 Q350 420 398 312 Z" fill={F.petrolDunkel} stroke={F.linie} strokeWidth="3" strokeLinejoin="round" />
      <path d="M374 548 L372 590" stroke={F.creme} strokeWidth="6" strokeLinecap="round" />
      {/* Tennisellenbogen gegenüber, leise */}
      <circle cx="282" cy="306" r="14" fill="none" stroke={F.leise} strokeWidth="4" strokeDasharray="5 6" />
      {/* Schmerzstelle innen */}
      <circle className="golferellenbogen-schmerz" cx="400" cy="308" r="44" fill={F.kupfer} opacity="0.4" />
      <circle cx="400" cy="308" r="18" fill={F.kupfer} stroke={F.linie} strokeWidth="4" />
      </g>

      <Folge ab={0.8}>
        <Etikett x={470} y={250} farbe={F.kupferHell}>
          hier schmerzt es
        </Etikett>
        <Unterzeile x={470} y={284}>
          innen, zum Körper hin
        </Unterzeile>
        <Zeiger von={[462, 262]} nach={[408, 318]} />
      </Folge>
      <Folge ab={1.6}>
        <Etikett x={470} y={440}>
          Beugemuskeln
        </Etikett>
        <Unterzeile x={470} y={474}>
          für Hand und Finger
        </Unterzeile>
        <Zeiger von={[462, 444]} nach={[383, 446]} />
      </Folge>
      <Folge ab={2.4}>
        <Unterzeile x={230} y={250} anker="end">
          außen:
        </Unterzeile>
        <Unterzeile x={230} y={280} anker="end">
          Tennisellenbogen
        </Unterzeile>
        <Zeiger von={[236, 286]} nach={[270, 320]} />
      </Folge>
    </Zeichnung>
  );
}
