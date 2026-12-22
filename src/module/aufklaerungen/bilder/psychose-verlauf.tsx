import { Etikett, F, Folge, Pfeil, Unterzeile, Wachsen, Zeichnung } from './bausteine';

// Verlauf einer Psychose über die Zeit: lange, leise Vorboten, dann die akute Phase, danach die
// Erholung, die Zeit braucht. Ein Pfeil zeigt, dass man sich schon bei den Vorboten melden soll.
// In Bewegung zeichnet sich die Kurve, die Abschnitte erscheinen nacheinander.

const KURVE =
  'M80 520 C160 516 230 495 280 450 C330 405 345 200 380 200 C415 200 430 410 480 455 C540 498 600 500 660 496';

export default function PsychoseVerlauf() {
  return (
    <Zeichnung titel="Verlauf über die Zeit: Über Wochen bis Monate nehmen Vorboten langsam zu, dann folgt die akute Phase mit starken Beschwerden, danach klingt es ab und die Erholung braucht Zeit. Schon bei den Vorboten sollte man sich melden.">
      <Etikett x={360} y={70} anker="middle">
        Je früher behandelt, desto besser
      </Etikett>

      <rect x="80" y="170" width="200" height="370" fill={F.leise} fillOpacity="0.1" />
      <line x1="280" y1="170" x2="280" y2="540" stroke={F.leise} strokeWidth="2" strokeDasharray="4 8" />
      <line x1="480" y1="170" x2="480" y2="540" stroke={F.leise} strokeWidth="2" strokeDasharray="4 8" />
      <line x1="80" y1="540" x2="660" y2="540" stroke={F.leise} strokeWidth="3" strokeLinecap="round" />
      <path d="M296 440 C336 400 348 200 380 200 C412 200 426 400 466 440 Z" fill={F.kupfer} opacity="0.3" />

      <Wachsen d={KURVE} farbe={F.linie} breite={7} dauer={4.5} ab={0.4} />

      <Folge ab={0.4}>
        <Etikett x={180} y={586} anker="middle">
          Vorboten
        </Etikett>
        <Unterzeile x={180} y={618} anker="middle">
          Wochen bis Monate
        </Unterzeile>
      </Folge>
      <Folge ab={2}>
        <Etikett x={380} y={586} anker="middle" farbe={F.kupferHell}>
          akute Phase
        </Etikett>
      </Folge>
      <Folge ab={3.6}>
        <Etikett x={570} y={586} anker="middle">
          Genesung
        </Etikett>
        <Unterzeile x={570} y={618} anker="middle">
          braucht Zeit
        </Unterzeile>
      </Folge>

      <Folge ab={5.2} von={0} dauer={1.2}>
        <Unterzeile x={180} y={150} anker="middle" farbe={F.kupferHell}>
          hier schon melden
        </Unterzeile>
        <Pfeil d="M180 190 L180 478" farbe={F.kupfer} breite={7} />
      </Folge>
    </Zeichnung>
  );
}
