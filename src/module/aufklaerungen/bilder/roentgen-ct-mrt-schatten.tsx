import { Etikett, F, Fluss, Folge, Unterzeile, Zeichnung, Zeiger } from './bausteine';

// So entsteht ein Röntgenbild: Strahlen aus der Röhre gehen durch den Arm. Der Knochen hält
// viele zurück, das weiche Gewebe lässt sie durch. Auf dem Bild darunter erscheint der Knochen
// hell. In Bewegung laufen die Strahlen von oben nach unten, zuletzt erscheint das Bild.

export default function RoentgenCtMrtSchatten() {
  return (
    <Zeichnung titel="So entsteht ein Röntgenbild: Strahlen aus der Röntgenröhre gehen von oben durch einen Arm. Der Knochen hält die Strahlen zurück, das weiche Gewebe lässt sie durch. Auf dem Bild erscheint der Knochen deshalb hell.">
      {/* Röhre */}
      <rect x="290" y="40" width="140" height="70" rx="14" fill={F.creme} stroke={F.linie} strokeWidth="4" />
      <path d="M335 110 L385 110 L395 132 L325 132 Z" fill={F.leise} />

      {/* Strahlenkegel */}
      <path d="M340 132 L170 440 L550 440 L380 132 Z" fill={F.kupferHell} fillOpacity="0.16" />
      {/* Strahlen durch das weiche Gewebe gehen durch, am Knochen enden sie */}
      <path d="M346 136 L196 436 M374 136 L524 436" stroke={F.kupferHell} strokeWidth="3" strokeDasharray="10 10" />
      <path d="M356 136 L330 300 M364 136 L392 300" stroke={F.kupferHell} strokeWidth="3" strokeDasharray="10 10" />
      <Fluss d="M346 136 L196 436" farbe={F.kupferHell} dauer={1} />
      <Fluss d="M374 136 L524 436" farbe={F.kupferHell} dauer={1} />
      <Fluss d="M356 136 L330 300" farbe={F.kupferHell} dauer={1} />
      <Fluss d="M364 136 L392 300" farbe={F.kupferHell} dauer={1} />

      {/* Arm im Querschnitt: Gewebe und Knochen */}
      <rect x="120" y="270" width="480" height="110" rx="55" fill={F.petrolHell} fillOpacity="0.85" stroke={F.linie} strokeWidth="4" />
      <rect x="270" y="300" width="180" height="50" rx="25" fill={F.creme} stroke={F.linie} strokeWidth="3" />

      {/* Detektor */}
      <rect x="110" y="440" width="500" height="22" rx="6" fill={F.linie} />

      {/* Bild */}
      <Folge ab={2.2}>
        <rect x="110" y="520" width="500" height="110" rx="10" fill={F.tief} stroke={F.linie} strokeWidth="4" />
        <rect x="150" y="540" width="420" height="70" rx="35" fill={F.leise} fillOpacity="0.3" />
        <rect x="270" y="554" width="180" height="42" rx="21" fill={F.creme} />
      </Folge>

      <Etikett x={450} y={70}>
        Röntgenröhre
      </Etikett>

      <Etikett x={30} y={210}>
        Gewebe
      </Etikett>
      <Unterzeile x={30} y={240}>
        lässt Strahlen durch
      </Unterzeile>
      <Zeiger von={[110, 250]} nach={[180, 310]} />

      <Etikett x={700} y={210} anker="end">
        Knochen
      </Etikett>
      <Unterzeile x={700} y={240} anker="end">
        hält sie zurück
      </Unterzeile>
      <Zeiger von={[600, 250]} nach={[430, 318]} />

      <Unterzeile x={630} y={458}>
        Platte
      </Unterzeile>

      <Etikett x={360} y={680} anker="middle" farbe={F.kupferHell}>
        Im Bild erscheint der Knochen hell
      </Etikett>
    </Zeichnung>
  );
}
