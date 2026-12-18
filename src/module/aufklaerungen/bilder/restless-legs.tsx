import { Etikett, F, Folge, KONTUR, Unterzeile, Wachsen, Zeichnung } from './bausteine';

/**
 * Oben liegt jemand im Bett, die Beine kribbeln und wollen sich bewegen; unten die Kurve der
 * Beschwerden über den Tag – morgens wenig, abends und nachts viel.
 */
export default function RestlessLegs() {
  return (
    <Zeichnung titel="Oben liegt ein Mensch nachts im Bett, die Beine schauen unter der Decke hervor und kribbeln, er hat den Drang, sie zu bewegen. Unten eine Kurve der Beschwerden über den Tag: morgens wenig, abends und nachts viel">
      <Etikett x={340} y={80} anker="middle" farbe={F.kupferHell}>
        Drang, die Beine zu bewegen
      </Etikett>

      {/* Mond */}
      <path d="M630 104 A36 36 0 1 0 668 160 A28 28 0 1 1 630 104 Z" {...KONTUR} strokeWidth="3" fill={F.creme} />

      {/* Bett */}
      <rect x="70" y="300" width="580" height="40" rx="10" fill={F.petrolDunkel} stroke={F.leise} strokeWidth="3" />
      <path d="M80 340 L80 380 M640 340 L640 380 M70 300 L70 220" {...KONTUR} stroke={F.leise} />
      <ellipse cx="140" cy="284" rx="54" ry="18" fill={F.creme} stroke={F.linie} strokeWidth="3" />
      <circle cx="150" cy="252" r="32" {...KONTUR} fill={F.creme} />

      {/* Beine, unruhig */}
      <g className="restless-legs-beine">
        <path d="M420 262 L588 270 L596 236" fill="none" stroke={F.petrolHell} strokeWidth="22" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M420 284 L590 290 L604 258" fill="none" stroke={F.petrolHell} strokeWidth="22" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      {/* Decke */}
      <path d="M186 300 C186 250 200 226 250 226 L424 230 C440 232 444 296 430 300 Z" {...KONTUR} fill={F.petrol} />

      {/* Kribbeln */}
      <Folge ab={0.8}>
        <g className="restless-legs-kribbeln">
          <path d="M466 224 l10 -12 l10 12 l10 -12 l10 12 l10 -12 l10 12" fill="none" stroke={F.kupfer} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M490 200 l10 -12 l10 12 l10 -12 l10 12 l10 -12 l10 12" fill="none" stroke={F.kupferHell} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        </g>
        <Unterzeile x={510} y={166} anker="middle" farbe={F.kupferHell}>
          Kribbeln, Ziehen
        </Unterzeile>
      </Folge>

      {/* Beschwerden über den Tag */}
      <path d="M120 440 L120 620 L640 620" {...KONTUR} stroke={F.leise} strokeWidth="3" />
      <Unterzeile x={120} y={424}>
        Beschwerden
      </Unterzeile>
      <Wachsen d="M132 596 C260 596 330 588 400 548 C470 506 540 466 630 458" farbe={F.kupfer} breite={7} ab={1.4} dauer={3} />
      <Unterzeile x={130} y={660}>
        morgens
      </Unterzeile>
      <Unterzeile x={640} y={660} anker="end">
        abends, nachts
      </Unterzeile>
    </Zeichnung>
  );
}
