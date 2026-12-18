import { Etikett, F, Folge, KONTUR, Pfeil, Unterzeile, Zeichnung } from './bausteine';

/** Unterschenkel mit Fuß von vorn, oben offen, Nullpunkt etwa in der Mitte. */
const UNTERSCHENKEL =
  'M-34 -110 C-40 -60 -38 -10 -24 40 C-26 52 -34 60 -40 72 C-42 82 -34 86 -20 86 L24 86 C38 86 44 80 40 70 C36 60 28 52 24 40 C38 -10 40 -60 34 -110';

function Kasten({ x, nummer }: { x: number; nummer: string }) {
  return (
    <g>
      <rect x={x} y="140" width="290" height="390" rx="22" fill={F.petrolDunkel} stroke={F.leise} strokeWidth="2" />
      <circle cx={x + 40} cy="180" r="24" fill={F.petrolHell} stroke={F.linie} strokeWidth="3" />
      <text x={x + 40} y="189" textAnchor="middle" fontSize="26" fontWeight="700" fill={F.linie}>
        {nummer}
      </text>
    </g>
  );
}

/** Zwei Phasen: erst entstauen mit Lymphdrainage und Bandagen, dann erhalten mit Strümpfen nach Maß. */
export default function LipoedemLymphoedemBehandlung() {
  return (
    <Zeichnung
      spiegelbar
      titel="Behandlung in zwei Schritten: Erstens entstauen mit Lymphdrainage und Bandagen, vor allem beim Lymphödem. Zweitens das Ergebnis erhalten mit flachgestrickten Kompressionsstrümpfen nach Maß, jeden Tag getragen. Beim Lipödem mit starken Beschwerden kann in bestimmten Fällen Fett abgesaugt werden"
    >
      <Etikett x={360} y={80} anker="middle">
        In zwei Schritten
      </Etikett>

      <Folge ab={0.6}>
        <Kasten x={40} nummer="1" />
        {/* Bein mit Bandage */}
        <g transform="translate(185 290)">
          <path d={UNTERSCHENKEL} {...KONTUR} fill={F.kupfer} />
          <path d="M-36 -96 L36 -76 M-38 -64 L38 -44 M-37 -32 L36 -12 M-32 0 L30 20 M-26 30 L24 48" stroke={F.creme} strokeWidth="14" strokeLinecap="round" />
        </g>
        <Etikett x={185} y={446} anker="middle">
          Entstauen
        </Etikett>
        <Unterzeile x={185} y={478} anker="middle">
          Lymphdrainage
        </Unterzeile>
        <Unterzeile x={185} y={506} anker="middle">
          und Bandagen
        </Unterzeile>
      </Folge>

      <Folge ab={1.6}>
        <Pfeil d="M336 300 L384 300" breite={6} />
      </Folge>

      <Folge ab={2.2}>
        <Kasten x={390} nummer="2" />
        {/* Bein im Kompressionsstrumpf */}
        <g transform="translate(535 290)">
          <path d={UNTERSCHENKEL} {...KONTUR} fill={F.petrolHell} />
          <path d="M-36 -80 L36 -80 M-38 -50 L38 -50 M-36 -20 L36 -20 M-30 10 L30 10" stroke={F.petrol} strokeWidth="4" />
        </g>
        <Etikett x={535} y={446} anker="middle">
          Erhalten
        </Etikett>
        <Unterzeile x={535} y={478} anker="middle">
          Strumpf nach Maß
        </Unterzeile>
        <Unterzeile x={535} y={506} anker="middle">
          jeden Tag tragen
        </Unterzeile>
      </Folge>

      <Folge ab={3.2}>
        <Unterzeile x={360} y={604} anker="middle" farbe={F.linie}>
          Lipödem mit starken Beschwerden:
        </Unterzeile>
        <Unterzeile x={360} y={636} anker="middle">
          Fett absaugen nur in bestimmten Fällen
        </Unterzeile>
      </Folge>
    </Zeichnung>
  );
}
