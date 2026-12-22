import { Etikett, F, Folge, Unterzeile, Wachsen, Zeichnung } from './bausteine';

// Der Kreislauf der Überpflegung: viel Creme – die Haut quillt auf – sie spannt und brennt –
// noch mehr Creme. In Bewegung laufen die vier Stationen im Uhrzeigersinn, zuletzt erscheint
// darunter der Ausweg.

function Station({ x, y, ab, titel, wichtig = false }: { x: number; y: number; ab: number; titel: string; wichtig?: boolean }) {
  return (
    <Folge ab={ab}>
      <rect x={x - 150} y={y - 36} width="300" height="72" rx="22" fill={F.petrolDunkel} stroke={wichtig ? F.kupfer : F.leise} strokeWidth={wichtig ? 4 : 2} />
      <Etikett x={x} y={y + 9} anker="middle" farbe={wichtig ? F.kupferHell : F.linie}>
        {titel}
      </Etikett>
    </Folge>
  );
}

const BOEGEN = [
  'M516 96 Q560 100 556 212',
  'M556 308 Q560 416 524 420',
  'M204 420 Q160 416 164 312',
  'M164 216 Q160 100 196 96',
];

export default function PerioraleDermatitisKreislauf() {
  return (
    <Zeichnung titel="Kreislauf: Viel Creme lässt die Haut aufquellen, sie spannt und brennt, deshalb wird noch mehr gecremt. Der Ausweg: alles weglassen. Kortisoncreme hilft nur kurz, danach wird es schlimmer">
      {BOEGEN.map((d, i) => (
        <Wachsen key={d} d={d} farbe={F.leise} breite={5} dauer={0.8} ab={1 + i * 1.1} />
      ))}
      <g fill={F.leise}>
        <path d="M544 204 L556 226 L568 204 Z" />
        <path d="M532 408 L510 420 L532 432 Z" />
        <path d="M152 320 L164 298 L176 320 Z" />
        <path d="M188 84 L210 96 L188 108 Z" />
      </g>

      <Station x={360} y={96} ab={0.4} titel="Viel Creme" />
      <Station x={545} y={260} ab={1.5} titel="Haut quillt auf" />
      <Station x={360} y={420} ab={2.6} titel="Spannt und brennt" wichtig />
      <Station x={175} y={260} ab={3.7} titel="Noch mehr Creme" />

      <Folge ab={5.2}>
        <Etikett x={360} y={532} anker="middle">
          Ausweg: alles weglassen
        </Etikett>
      </Folge>

      <path d="M60 572 L660 572" stroke={F.leise} strokeWidth="2" strokeDasharray="8 8" strokeLinecap="round" />
      <Etikett x={360} y={626} anker="middle" farbe={F.kupferHell}>
        Kortisoncreme im Gesicht
      </Etikett>
      <Unterzeile x={360} y={660} anker="middle">
        hilft kurz, danach wird es schlimmer
      </Unterzeile>
    </Zeichnung>
  );
}
