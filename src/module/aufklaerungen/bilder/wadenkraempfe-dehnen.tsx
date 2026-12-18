import { Etikett, F, Folge, KONTUR, Pfeil, Unterzeile, Zeichnung, Zeiger } from './bausteine';

/**
 * Im Krampf dehnen: Jemand sitzt im Bett, das Bein gestreckt, und zieht Zehen und Fuß zu sich
 * heran; die Wade wird dabei lang. Darunter die Alternative: aufstehen und auftreten.
 */
export default function WadenkraempfeDehnen() {
  return (
    <Zeichnung titel="Eine Person sitzt im Bett mit gestrecktem Bein und zieht mit der Hand die Zehen zu sich heran; ein Pfeil zeigt die Bewegung des Fußes zum Körper, unter dem Bein wird die Wade gedehnt">
      <Etikett x={420} y={110} anker="middle">
        Zehen zu sich ziehen
      </Etikett>

      {/* Bett */}
      <rect x="80" y="500" width="580" height="40" rx="10" fill={F.petrolDunkel} stroke={F.leise} strokeWidth="3" />
      <path d="M90 540 L90 580 M650 540 L650 580" {...KONTUR} stroke={F.leise} />

      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        {/* Bein gestreckt */}
        <path d="M190 470 L540 470" stroke={F.petrolHell} strokeWidth="34" />
        {/* Rumpf nach vorn geneigt */}
        <path d="M190 470 L262 316" stroke={F.petrolHell} strokeWidth="44" />
      </g>
      {/* Wade, gedehnt */}
      <path d="M380 488 L500 488" stroke={F.kupfer} strokeWidth="12" strokeLinecap="round" />

      {/* Fuß, zum Körper gezogen */}
      <g className="wadenkraempfe-dehnen-fuss">
        <path d="M548 482 L536 390" stroke={F.petrolHell} strokeWidth="30" strokeLinecap="round" />
      </g>

      {/* Arm zu den Zehen */}
      <path d="M268 330 L400 360 L520 392" fill="none" stroke={F.petrol} strokeWidth="22" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="526" cy="394" r="14" fill={F.creme} stroke={F.linie} strokeWidth="3" />
      <circle cx="284" cy="270" r="42" {...KONTUR} fill={F.creme} />

      <Folge ab={1.8}>
        <Pfeil d="M620 440 Q630 360 570 334" farbe={F.kupferHell} />
        <Zeiger von={[440, 574]} nach={[440, 494]} />
        <Unterzeile x={440} y={604} anker="middle" farbe={F.kupferHell}>
          Wade wird gedehnt
        </Unterzeile>
      </Folge>
      <Folge ab={2.6}>
        <Unterzeile x={360} y={672} anker="middle">
          oder aufstehen und auftreten
        </Unterzeile>
      </Folge>
    </Zeichnung>
  );
}
