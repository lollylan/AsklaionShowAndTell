import { Etikett, F, Folge, KONTUR, Unterzeile, Zeichnung, Zeiger } from './bausteine';

/** Gebärmutter von vorn mit Eileitern und Eierstöcken; am rechten Eierstock (im Bild) eine Zyste. */
export default function Eierstockzyste() {
  return (
    <Zeichnung titel="Gebärmutter von vorn mit beiden Eileitern und Eierstöcken. Am Eierstock rechts im Bild sitzt eine große, flüssigkeitsgefüllte Zyste, die sich meist von selbst zurückbildet">
      {/* Eileiter */}
      <path d="M306 268 C250 230 190 220 140 250" fill="none" stroke={F.linie} strokeWidth="14" strokeLinecap="round" />
      <path d="M414 268 C470 230 530 220 580 250" fill="none" stroke={F.linie} strokeWidth="14" strokeLinecap="round" />
      <path d="M306 268 C250 230 190 220 140 250" fill="none" stroke={F.petrolHell} strokeWidth="8" strokeLinecap="round" />
      <path d="M414 268 C470 230 530 220 580 250" fill="none" stroke={F.petrolHell} strokeWidth="8" strokeLinecap="round" />
      {/* Bänder zu den Eierstöcken */}
      <path d="M312 300 L230 330 M408 300 L490 330" stroke={F.leise} strokeWidth="5" strokeLinecap="round" />

      {/* Gebärmutter */}
      <path
        d="M300 262 C300 226 420 226 420 262 C420 330 402 382 384 422 L376 482 L344 482 L336 422 C318 382 300 330 300 262 Z"
        {...KONTUR}
        fill={F.petrol}
      />

      {/* Eierstöcke */}
      <ellipse cx="190" cy="336" rx="48" ry="30" {...KONTUR} fill={F.petrolHell} />
      <ellipse cx="520" cy="336" rx="48" ry="30" {...KONTUR} fill={F.petrolHell} />

      <Folge ab={0.8}>
        <g className="eierstockzyste-zyste-form">
          <circle cx="566" cy="374" r="58" fill={F.leise} stroke={F.linie} strokeWidth="4" />
          <ellipse cx="548" cy="352" rx="14" ry="9" fill={F.creme} opacity="0.55" />
        </g>
        <Zeiger von={[600, 520]} nach={[584, 424]} />
        <Etikett x={680} y={556} anker="end">
          Zyste
        </Etikett>
        <Unterzeile x={680} y={590} anker="end">
          bildet sich meist
        </Unterzeile>
        <Unterzeile x={680} y={620} anker="end">
          von selbst zurück
        </Unterzeile>
      </Folge>

      <Etikett x={360} y={140} anker="middle">
        Gebärmutter
      </Etikett>
      <Zeiger von={[360, 150]} nach={[360, 250]} />
      <Zeiger von={[110, 480]} nach={[180, 360]} />
      <Etikett x={40} y={516}>
        Eierstock
      </Etikett>
      <Unterzeile x={40} y={220}>
        Eileiter
      </Unterzeile>
    </Zeichnung>
  );
}
