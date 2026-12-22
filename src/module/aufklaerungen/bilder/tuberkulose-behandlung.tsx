import { Etikett, F, Folge, Unterzeile, Zeichnung } from './bausteine';

// Sechs Monate Behandlung als Zeitleiste: zwei Monate vier Medikamente, danach vier Monate zwei.
// In Bewegung erscheinen die Monate nacheinander von links nach rechts.

const FARBEN = [F.kupfer, F.kupferHell, F.linie, F.petrolHell];
const MONATE = [0, 1, 2, 3, 4, 5];
const mitte = (m: number) => 110 + m * 100;

export default function TuberkuloseBehandlung() {
  return (
    <Zeichnung titel="Zeitleiste über sechs Monate: In den ersten zwei Monaten vier Medikamente täglich, in den folgenden vier Monaten zwei. Wichtig ist die Einnahme jeden Tag bis zum Schluss.">
      <Etikett x={360} y={70} anker="middle">
        6 Monate Behandlung
      </Etikett>

      {MONATE.map((m) => {
        const anzahl = m < 2 ? 4 : 2;
        return (
          <Folge key={m} ab={0.4 + m * 0.6} von={0.15}>
            {Array.from({ length: anzahl }, (_, i) => (
              <rect key={i} x={mitte(m) - 34} y={296 - i * 44} width="68" height="28" rx="14" fill={FARBEN[i]} stroke={F.tief} strokeWidth="2" />
            ))}
            <rect x={mitte(m) - 48} y="346" width="96" height="20" rx="6" fill={m < 2 ? F.kupfer : F.petrolHell} />
          </Folge>
        );
      })}
      {MONATE.map((m) => (
        <Unterzeile key={m} x={mitte(m)} y={398} anker="middle">
          {m + 1}
        </Unterzeile>
      ))}

      <path d="M64 424 L64 436 L256 436 L256 424" fill="none" stroke={F.kupferHell} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M264 424 L264 436 L656 436 L656 424" fill="none" stroke={F.leise} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <Etikett x={160} y={478} anker="middle" farbe={F.kupferHell}>
        4 Medikamente
      </Etikett>
      <Unterzeile x={160} y={510} anker="middle">
        2 Monate
      </Unterzeile>
      <Etikett x={460} y={478} anker="middle">
        2 Medikamente
      </Etikett>
      <Unterzeile x={460} y={510} anker="middle">
        4 Monate
      </Unterzeile>

      <path d="M60 560 L660 560" stroke={F.leise} strokeWidth="2" strokeDasharray="8 8" strokeLinecap="round" />
      <Etikett x={360} y={618} anker="middle" farbe={F.kupferHell}>
        Jeden Tag, bis zum Schluss
      </Etikett>
      <Unterzeile x={360} y={650} anker="middle">
        auch wenn es Ihnen längst besser geht
      </Unterzeile>
    </Zeichnung>
  );
}
