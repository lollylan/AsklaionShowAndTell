import { Etikett, F, Folge, Unterzeile, Zeichnung, Zeiger } from './bausteine';
import { Nagel, Zeh } from './haut-infekte-teile';

/** Vergleich gesunder und eingewachsener Großzehennagel von oben. */
export default function EingewachsenerZehennagel() {
  return (
    <Zeichnung titel="Zwei große Zehen von oben. Links gesund: der Nagel liegt frei neben der Haut. Rechts eingewachsen: der seitliche Nagelrand drückt in den Nagelwall, die Haut daneben ist rot und geschwollen, an einer Stelle sammelt sich Eiter">
      <Etikett x={200} y={70} anker="middle">
        gesund
      </Etikett>
      <Zeh x={200} />
      <Nagel x={200} />
      <path d="M110 200 Q104 300 112 420 M290 200 Q296 300 288 420" fill="none" stroke={F.leise} strokeWidth="3" strokeLinecap="round" />

      <Etikett x={520} y={70} anker="middle" farbe={F.kupferHell}>
        eingewachsen
      </Etikett>
      <Zeh x={520} />
      <Nagel x={520} />
      <path d="M430 200 Q424 300 432 420" fill="none" stroke={F.leise} strokeWidth="3" strokeLinecap="round" />
      {/* Nagelecke im Wall */}
      <path d="M600 190 L612 176" stroke={F.linie} strokeWidth="4" strokeLinecap="round" />
      <g className="eingewachsener-zehennagel-wall-form">
        <path
          d="M590 176 C620 170 650 200 652 260 C654 330 646 400 612 430 C596 380 588 300 590 176 Z"
          fill={F.kupfer}
          stroke={F.linie}
          strokeWidth="4"
          strokeLinejoin="round"
        />
      </g>
      <Folge ab={1.6}>
        <ellipse cx="612" cy="236" rx="12" ry="20" fill={F.kupferHell} stroke={F.linie} strokeWidth="2.5" />
        <Etikett x={700} y={150} anker="end" farbe={F.kupferHell}>
          Eiter
        </Etikett>
        <Zeiger von={[668, 160]} nach={[618, 226]} />
      </Folge>

      <Unterzeile x={200} y={672} anker="middle">
        Nagel liegt frei
      </Unterzeile>
      <Zeiger von={[200, 648]} nach={[200, 330]} />
      <Folge ab={0.8}>
        <Unterzeile x={700} y={672} anker="end" farbe={F.kupferHell}>
          Nagelwall rot, geschwollen
        </Unterzeile>
        <Zeiger von={[640, 648]} nach={[630, 360]} />
      </Folge>
    </Zeichnung>
  );
}
