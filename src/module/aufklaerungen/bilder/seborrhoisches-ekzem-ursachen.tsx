import { Etikett, F, Folge, Unterzeile, Zeichnung, Zeiger } from './bausteine';
import { Hefe } from './haut-flecken-teile';
import { Hautschnitt } from './haut-infekte-teile';

const HEFE: [number, number, number][] = [
  [300, 156, 0.5],
  [440, 158, 0.5],
  [372, 154, 1.1],
  [500, 156, 1.1],
  [630, 158, 1.1],
  [330, 140, 1.7],
  [460, 138, 1.7],
  [540, 160, 1.7],
];

/** Schnitt durch die Haut: Hefepilz auf dem Hautfett, die Haut darunter entzündet sich; unten die Auslöser. */
export default function SeborrhoischesEkzemUrsachen() {
  return (
    <Zeichnung titel="Schnitt durch die Haut mit einem Haar und einer Talgdrüse, die Hautfett bildet. Auf der Oberfläche leben Hefepilze, sie vermehren sich, und die Haut darunter entzündet sich und wird rot. Unten drei Auslöser für Schübe: Stress, Winter und Müdigkeit">
      <Hautschnitt x={60} y={170} b={600} h={250} />

      {/* Rötung unter den Pilzen */}
      <Folge ab={2.4}>
        <ellipse cx="480" cy="215" rx="170" ry="52" fill={F.kupfer} opacity="0.8" />
      </Folge>

      {/* Haar mit Talgdrüse */}
      <path d="M220 400 L220 196 Q222 140 240 96" fill="none" stroke={F.linie} strokeWidth="5" strokeLinecap="round" />
      <ellipse cx="190" cy="262" rx="24" ry="32" fill={F.creme} stroke={F.linie} strokeWidth="3" />
      <ellipse cx="178" cy="300" rx="18" ry="22" fill={F.creme} stroke={F.linie} strokeWidth="3" />
      <path d="M204 246 Q214 232 218 214" fill="none" stroke={F.creme} strokeWidth="5" strokeLinecap="round" />

      {/* Fettfilm auf der Oberfläche */}
      <path d="M228 166 Q300 160 380 166 Q460 172 540 166 Q600 162 656 166" fill="none" stroke={F.creme} strokeWidth="5" strokeLinecap="round" opacity="0.7" />

      {/* Hefepilze */}
      {HEFE.map(([x, y, ab]) => (
        <Folge key={`${x}-${y}`} ab={ab}>
          <Hefe x={x} y={y} />
        </Folge>
      ))}

      <Etikett x={60} y={78}>
        Hautfett
      </Etikett>
      <Zeiger von={[110, 92]} nach={[186, 256]} />

      <Etikett x={330} y={70}>
        Hefepilz
      </Etikett>
      <Zeiger von={[380, 84]} nach={[372, 146]} />

      <Folge ab={2.4}>
        <Etikett x={560} y={70} farbe={F.kupferHell}>
          Rötung
        </Etikett>
        <Zeiger von={[600, 84]} nach={[596, 220]} />
      </Folge>

      {/* Auslöser */}
      <line x1="60" y1="470" x2="660" y2="470" stroke={F.leise} strokeWidth="2" opacity="0.5" />

      <Folge ab={3.1}>
        <path d="M172 520 L140 588 L170 588 L148 650 L204 566 L174 566 L196 520 Z" fill={F.kupferHell} stroke={F.linie} strokeWidth="3" strokeLinejoin="round" />
        <Unterzeile x={170} y={690} anker="middle" farbe={F.linie}>
          Stress
        </Unterzeile>
      </Folge>

      <Folge ab={3.5}>
        <g transform="translate(360 585)" stroke={F.linie} strokeWidth="5" strokeLinecap="round">
          {[0, 60, 120].map((w) => (
            <g key={w} transform={`rotate(${w})`}>
              <line x1="0" y1="-56" x2="0" y2="56" />
              <path d="M-14 -44 L0 -30 L14 -44 M-14 44 L0 30 L14 44" fill="none" />
            </g>
          ))}
        </g>
        <Unterzeile x={360} y={690} anker="middle" farbe={F.linie}>
          Winter
        </Unterzeile>
      </Folge>

      <Folge ab={3.9}>
        <path d="M570 530 A58 58 0 1 0 610 630 A46 46 0 1 1 570 530 Z" fill={F.leise} stroke={F.linie} strokeWidth="3" strokeLinejoin="round" />
        <Unterzeile x={580} y={690} anker="middle" farbe={F.linie}>
          Müdigkeit
        </Unterzeile>
      </Folge>
    </Zeichnung>
  );
}
