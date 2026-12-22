import { Etikett, F, Folge, Pfeil, Unterzeile, Zeichnung } from './bausteine';

// Blut nur im Teststreifen: wiederholen, dann Blutdruck, Nierenwert und Eiweiß prüfen,
// danach gemeinsam entscheiden zwischen Urologie und Abwarten mit jährlicher Kontrolle.

function Streifen({ x, positiv }: { x: number; positiv: boolean }) {
  return (
    <g>
      <rect x={x - 19} y="112" width="38" height="140" rx="6" fill={F.creme} stroke={F.linie} strokeWidth="3" />
      {[124, 156, 188, 220].map((y, i) => (
        <rect
          key={y}
          x={x - 12}
          y={y}
          width="24"
          height="22"
          rx="3"
          fill={positiv && i === 1 ? F.kupfer : F.leise}
          stroke={positiv && i === 1 ? F.tief : 'none'}
          strokeWidth="2"
        />
      ))}
    </g>
  );
}

function Kasten({ x, text }: { x: number; text: string }) {
  return (
    <g>
      <rect x={x} y="424" width="200" height="56" rx="14" fill={F.petrolDunkel} stroke={F.leise} strokeWidth="3" />
      <Unterzeile x={x + 100} y={460} anker="middle" farbe={F.linie}>
        {text}
      </Unterzeile>
    </g>
  );
}

export default function BlutImUrinKontrolle() {
  return (
    <Zeichnung titel="Ablauf, wenn nur der Teststreifen Blut anzeigt: Der Test wird nach einer Woche wiederholt, bei Bedarf ein drittes Mal. Ist er zweimal auffällig, werden Blutdruck, Nierenwert und Eiweiß im Urin geprüft. Danach gibt es zwei Wege: Überweisung zur Urologie oder Abwarten mit Kontrolle jedes Jahr.">
      <Folge ab={0.3}>
        <Streifen x={130} positiv />
        <Unterzeile x={130} y={288} anker="middle">
          heute
        </Unterzeile>
      </Folge>
      <Folge ab={1.3}>
        <Pfeil d="M180 182 L300 182" farbe={F.leise} />
        <Streifen x={360} positiv />
        <Unterzeile x={360} y={288} anker="middle">
          nach 1 Woche
        </Unterzeile>
      </Folge>
      <Folge ab={2.3}>
        <Pfeil d="M410 182 L530 182" farbe={F.leise} />
        <Streifen x={590} positiv={false} />
        <Unterzeile x={590} y={288} anker="middle">
          evtl. 3. Test
        </Unterzeile>
      </Folge>

      <Folge ab={3.3}>
        <Etikett x={360} y={72} anker="middle">
          Test wiederholen
        </Etikett>
        <Etikett x={360} y={372} anker="middle" farbe={F.kupferHell}>
          Zweimal auffällig? Dann:
        </Etikett>
        <Kasten x={30} text="Blutdruck" />
        <Kasten x={260} text="Nierenwert" />
        <Kasten x={490} text="Eiweiß im Urin" />
      </Folge>

      <Folge ab={4.6}>
        <Pfeil d="M290 492 L226 548" farbe={F.leise} />
        <Pfeil d="M430 492 L494 548" farbe={F.leise} />
        <rect x="10" y="560" width="300" height="124" rx="16" fill={F.petrol} stroke={F.linie} strokeWidth="4" />
        <Etikett x={160} y={612} anker="middle">
          Urologie
        </Etikett>
        <Unterzeile x={160} y={648} anker="middle">
          Ultraschall, Spiegelung
        </Unterzeile>
        <Unterzeile x={360} y={630} anker="middle">
          oder
        </Unterzeile>
        <rect x="410" y="560" width="300" height="124" rx="16" fill={F.petrol} stroke={F.linie} strokeWidth="4" />
        <Etikett x={560} y={612} anker="middle">
          Abwarten
        </Etikett>
        <Unterzeile x={560} y={648} anker="middle">
          Kontrolle jedes Jahr
        </Unterzeile>
      </Folge>
    </Zeichnung>
  );
}
