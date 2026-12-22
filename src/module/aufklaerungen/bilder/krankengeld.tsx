import { Etikett, F, Folge, Unterzeile, Wachsen, Zeichnung, Zeiger } from './bausteine';

const DANACH = ['Zurück in die Arbeit', 'Arbeitslosengeld', 'Erwerbsminderungsrente'];

/** Zeitbalken über 78 Wochen: kurzes Stück Lohn, langes Stück Krankengeld, darunter die Wege danach. */
export default function Krankengeld() {
  return (
    <Zeichnung titel="Zeitbalken einer langen Krankheit: Die ersten sechs Wochen zahlt der Arbeitgeber den Lohn, danach die Krankenkasse Krankengeld bis höchstens zur 78. Woche. Danach geht es zurück in die Arbeit, zum Arbeitslosengeld oder in die Erwerbsminderungsrente">
      <Etikett x={60} y={76}>
        Arbeitgeber: Lohn
      </Etikett>
      <Unterzeile x={60} y={108}>
        die ersten 6 Wochen
      </Unterzeile>
      <Zeiger von={[83, 124]} nach={[83, 200]} />

      {/* 78 Wochen maßstäblich: 6 Wochen Lohn, der Rest Krankengeld */}
      <rect x={106} y={180} width={554} height={84} fill={F.petrolHell} />
      <rect x={60} y={180} width={46} height={84} fill={F.petrolDunkel} />
      <rect x={60} y={180} width={600} height={84} rx="10" fill="none" stroke={F.linie} strokeWidth="4" />
      <line x1={106} y1={180} x2={106} y2={264} stroke={F.linie} strokeWidth="4" />
      <Etikett x={383} y={231} anker="middle">
        Krankenkasse: Krankengeld
      </Etikett>

      <Wachsen d="M60 290 L660 290" farbe={F.kupferHell} breite={8} dauer={3} />
      <circle cx={660} cy={290} r="11" fill={F.kupfer} stroke={F.linie} strokeWidth="3" />
      <Unterzeile x={60} y={330}>
        Beginn
      </Unterzeile>
      <Unterzeile x={660} y={330} anker="end" farbe={F.kupferHell}>
        Ende: Woche 78
      </Unterzeile>

      <Etikett x={60} y={408}>
        Und danach?
      </Etikett>
      {DANACH.map((text, i) => (
        <Folge key={text} ab={3 + i * 0.9}>
          <rect
            x={60}
            y={436 + i * 82}
            width={600}
            height={64}
            rx="14"
            fill={F.petrolDunkel}
            stroke={F.linie}
            strokeWidth="4"
          />
          <circle cx={98} cy={468 + i * 82} r="10" fill={F.kupfer} />
          <Etikett x={130} y={477 + i * 82}>
            {text}
          </Etikett>
        </Folge>
      ))}
    </Zeichnung>
  );
}
