import { Etikett, F, Folge, KONTUR, Unterzeile, Zeichnung } from './bausteine';

/** Drei Säulen der Behandlung: Kortison im Schub, Dauerbehandlung, Hilfe gegen einzelne Beschwerden. */
export default function MultipleSkleroseBehandlung() {
  return (
    <Zeichnung titel="Drei Säulen der Behandlung bei Multipler Sklerose: im Schub Kortison als Infusion über drei bis fünf Tage; dauerhaft Medikamente, die das Abwehrsystem bremsen und Schübe verhindern; gegen einzelne Beschwerden Physiotherapie, Ergotherapie, Reha und Medikamente. Die Dauerbehandlung braucht Blutkontrollen">
      <Folge ab={0.4}>
        {/* Infusion */}
        <path d="M130 96 L130 122" {...KONTUR} />
        <rect x="92" y="122" width="76" height="110" rx="16" {...KONTUR} fill={F.creme} />
        <rect x="96" y="172" width="68" height="56" rx="12" fill={F.petrolHell} />
        <path d="M130 232 L130 316" {...KONTUR} stroke={F.leise} strokeWidth="3" />
        <rect x="120" y="248" width="20" height="30" rx="5" {...KONTUR} strokeWidth="3" fill={F.petrolDunkel} />
        <path d="M130 318 Q122 334 130 340 Q138 334 130 318 Z" fill={F.kupferHell} />
        <Etikett x={130} y={410} anker="middle">
          Im Schub
        </Etikett>
        <Unterzeile x={130} y={446} anker="middle">
          Kortison
        </Unterzeile>
        <Unterzeile x={130} y={476} anker="middle">
          3 bis 5 Tage
        </Unterzeile>
      </Folge>

      <line x1="245" y1="100" x2="245" y2="490" stroke={F.leise} strokeWidth="2" strokeLinecap="round" />

      <Folge ab={1.2}>
        {/* Schutzschild */}
        <path d="M360 100 L440 130 L440 222 Q440 296 360 340 Q280 296 280 222 L280 130 Z" {...KONTUR} fill={F.kupfer} />
        <path d="M324 220 L350 248 L400 186" {...KONTUR} strokeWidth="9" className="zeichnung__aufrecht" />
        <Etikett x={360} y={410} anker="middle" farbe={F.kupferHell}>
          Dauerhaft
        </Etikett>
        <Unterzeile x={360} y={446} anker="middle">
          bremst die Abwehr,
        </Unterzeile>
        <Unterzeile x={360} y={476} anker="middle">
          weniger Schübe
        </Unterzeile>
      </Folge>

      <line x1="475" y1="100" x2="475" y2="490" stroke={F.leise} strokeWidth="2" strokeLinecap="round" />

      <Folge ab={2}>
        {/* Hantel */}
        <path d="M530 220 L650 220" {...KONTUR} strokeWidth="10" />
        {[522, 546, 622, 646].map((x, i) => (
          <rect key={x} x={x} y={i % 3 === 0 ? 176 : 160} width="22" height={i % 3 === 0 ? 88 : 120} rx="8" {...KONTUR} fill={F.petrolHell} />
        ))}
        <Etikett x={590} y={410} anker="middle">
          Beschwerden
        </Etikett>
        <Unterzeile x={590} y={446} anker="middle">
          Physio, Reha,
        </Unterzeile>
        <Unterzeile x={590} y={476} anker="middle">
          Medikamente
        </Unterzeile>
      </Folge>

      <line x1="40" y1="540" x2="680" y2="540" stroke={F.leise} strokeWidth="2" strokeLinecap="round" />
      <Folge ab={2.8}>
        <Etikett x={360} y={600} anker="middle">
          Regelmäßige Kontrollen
        </Etikett>
        <Unterzeile x={360} y={636} anker="middle">
          Blutwerte, Infekte früh melden
        </Unterzeile>
      </Folge>
    </Zeichnung>
  );
}
