import { Etikett, F, Folge, Unterzeile, Zeichnung, Zeiger } from './bausteine';
import { KoerperVorn, Wespe } from './seele-weitere-teile';

const QUADDELN: [number, number][] = [
  [258, 300], [262, 350], [250, 395], [462, 300], [458, 352], [470, 396], [318, 216], [404, 214], [300, 300], [424, 300],
];

/** Zeichen einer Anaphylaxie am Körper: Haut, Atemwege, Kreislauf und Bauch. */
export default function InsektenstichAllergieAnaphylaxie() {
  return (
    <Zeichnung titel="Ein Körper von vorn nach einem Wespenstich an der Hand, mit Hinweisen: links die Atemwege mit Atemnot und Heiserkeit und die Haut mit Quaddeln und Juckreiz; rechts der Kreislauf mit Schwindel und Herzrasen und der Bauch mit Übelkeit und Krämpfen">
      <KoerperVorn />
      {/* Hals eng */}
      <rect x="340" y="148" width="40" height="30" rx="10" fill="none" stroke={F.kupfer} strokeWidth="5" />
      {/* Herz */}
      <path d="M380 262 C356 246 346 230 352 216 C358 204 374 204 380 216 C386 204 402 204 408 216 C414 230 404 246 380 262 Z" fill={F.kupfer} stroke={F.linie} strokeWidth="3" />
      {/* Bauch */}
      <path d="M332 360 Q346 344 360 360 Q374 376 388 360" fill="none" stroke={F.kupferHell} strokeWidth="5" strokeLinecap="round" />
      {/* Schwindel über dem Kopf */}
      <path d="M330 40 Q360 22 390 40 M342 28 Q360 18 378 28" fill="none" stroke={F.kupferHell} strokeWidth="4" strokeLinecap="round" />
      <g transform="translate(520 456)">
        <Wespe />
      </g>

      <Folge ab={0.4}>
        {QUADDELN.map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="8" fill={F.kupferHell} stroke={F.kupfer} strokeWidth="3" />
        ))}
      </Folge>

      <Folge ab={0.9}>
        <Zeiger von={[250, 160]} nach={[340, 164]} />
        <Etikett x={40} y={156}>
          Atemwege
        </Etikett>
        <Unterzeile x={40} y={186}>
          Atemnot, Heiserkeit
        </Unterzeile>
      </Folge>
      <Folge ab={1.5}>
        <Zeiger von={[196, 414]} nach={[248, 396]} />
        <Etikett x={40} y={424}>
          Haut
        </Etikett>
        <Unterzeile x={40} y={454}>
          Quaddeln, Juckreiz
        </Unterzeile>
      </Folge>
      <Folge ab={2.1}>
        <Zeiger von={[500, 196]} nach={[404, 232]} />
        <Etikett x={680} y={142} anker="end" farbe={F.kupferHell}>
          Kreislauf
        </Etikett>
        <Unterzeile x={680} y={172} anker="end">
          Schwindel, Herzrasen
        </Unterzeile>
      </Folge>
      <Folge ab={2.7}>
        <Zeiger von={[506, 352]} nach={[390, 362]} />
        <Etikett x={680} y={352} anker="end">
          Bauch
        </Etikett>
        <Unterzeile x={680} y={382} anker="end">
          Übelkeit, Krämpfe
        </Unterzeile>
      </Folge>
    </Zeichnung>
  );
}
