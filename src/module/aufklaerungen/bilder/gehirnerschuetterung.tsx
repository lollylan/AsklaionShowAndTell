import { Etikett, F, Pfeil, Unterzeile, Zeichnung, Zeiger } from './bausteine';
import { Gehirn } from './nerven-teile';

/** Kopf von der Seite: Ein Stoß schüttelt das Gehirn im Schädel kurz durch. */
export default function Gehirnerschuetterung() {
  return (
    <Zeichnung titel="Kopf von der Seite im Schnitt: Ein Stoß trifft den Schädel, das Gehirn im Inneren wird kurz hin und her geschüttelt. Verletzt ist nichts, aber das Gehirn arbeitet für einige Zeit nicht wie gewohnt">
      {/* Hals und Nase */}
      <rect x="300" y="490" width="140" height="110" fill={F.petrolDunkel} stroke={F.linie} strokeWidth="4" />
      <path d="M156 300 Q104 364 126 384 Q150 394 170 372" fill={F.creme} stroke={F.linie} strokeWidth="4" strokeLinejoin="round" />
      {/* Schädelknochen und Schädelhöhle */}
      <ellipse cx="360" cy="320" rx="224" ry="208" fill={F.creme} stroke={F.linie} strokeWidth="4" />
      <ellipse cx="360" cy="320" rx="202" ry="186" fill={F.tief} stroke={F.leise} strokeWidth="2" />

      <g transform="translate(358 304) scale(0.98)">
        <g className="gehirnerschuetterung-hirn-form">
          <Gehirn />
        </g>
      </g>

      {/* Bewegungsbögen in der Schädelhöhle */}
      <g fill="none" stroke={F.kupferHell} strokeWidth="4" strokeLinecap="round">
        <path d="M176 262 Q166 300 176 340" />
        <path d="M546 250 Q556 290 546 330" />
      </g>

      {/* Der Stoß */}
      <Pfeil d="M690 196 L598 236" farbe={F.kupferHell} breite={8} />
      <g stroke={F.kupferHell} strokeWidth="4" strokeLinecap="round">
        <path d="M570 196 L556 174 M596 180 L590 154 M620 268 L648 276" />
      </g>
      <Etikett x={690} y={170} anker="end" farbe={F.kupferHell}>
        Stoß
      </Etikett>

      <Etikett x={30} y={70}>
        Schädel
      </Etikett>
      <Zeiger von={[110, 82]} nach={[196, 176]} />

      <Etikett x={690} y={560} anker="end">
        Gehirn
      </Etikett>
      <Zeiger von={[640, 534]} nach={[480, 360]} />

      <Etikett x={360} y={656} anker="middle" farbe={F.kupferHell}>
        kurz durchgeschüttelt
      </Etikett>
      <Unterzeile x={360} y={690} anker="middle">
        das Gehirn ist kurz aus dem Takt
      </Unterzeile>
    </Zeichnung>
  );
}
