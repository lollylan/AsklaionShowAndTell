import { Etikett, F, Fluss, Folge, Pfeil, Unterzeile, Zeichnung } from './bausteine';
import { StrumpfBein } from './kompression';

// Kompression beim venösen offenen Bein: links das gewickelte Bein, der Druck von außen presst
// die Venen zusammen, das Blut fließt nach oben ab. Rechts die drei Stufen: Binden, dann
// Wickelsystem oder Strumpf über dem Wundverband, nach der Heilung Strümpfe auf Dauer.
// In Bewegung strömt das Blut nach oben, die Stufen erscheinen nacheinander.

const STUFEN: [string, string][] = [
  ['Binden', 'bis das Bein abschwillt'],
  ['Wickel, Strumpf', 'über dem Wundverband'],
  ['Strümpfe', 'auf Dauer, wenn verheilt'],
];

export default function OffenesBeinKompression() {
  return (
    <Zeichnung titel="Links ein Unterschenkel mit Kompressionsverband über der Wunde: Der Druck von außen presst die Venen zusammen, das gestaute Blut fließt nach oben ab, das Bein schwillt ab. Rechts drei Stufen: zuerst Binden, bis das Bein abgeschwollen ist, dann Wickelsystem oder Strumpf über dem Wundverband, nach der Heilung Kompressionsstrümpfe auf Dauer.">
      <Etikett x={40} y={62}>
        Druck von außen
      </Etikett>
      <Unterzeile x={40} y={94}>
        Blut fließt ab, Bein schwillt ab
      </Unterzeile>

      <g transform="translate(-60 72) scale(0.84)">
        <StrumpfBein id="offenes-bein-kompression" ab={170} rand />
        {/* Wundverband unter der Kompression */}
        <rect x="216" y="436" width="72" height="62" rx="10" fill="none" stroke={F.creme} strokeWidth="4" strokeDasharray="8 7" />
        <Pfeil d="M262 600 C252 490 232 390 240 240" farbe={F.linie} breite={7} />
        <Fluss d="M262 600 C252 490 232 390 240 240" farbe={F.creme} breite={9} dauer={1.2} />
        <Pfeil d="M84 300 L146 300" farbe={F.linie} breite={5} />
        <Pfeil d="M394 300 L328 300" farbe={F.linie} breite={5} />
        <Pfeil d="M96 480 L190 480" farbe={F.kupferHell} breite={7} />
        <Pfeil d="M412 470 L324 470" farbe={F.kupferHell} breite={7} />
      </g>

      {STUFEN.map(([titel, zusatz], i) => {
        const y = 230 + i * 130;
        return (
          <Folge key={titel} ab={1 + i * 1.2}>
            <circle cx="424" cy={y} r="24" fill={i === 2 ? F.petrolHell : F.kupfer} stroke={F.linie} strokeWidth="3" />
            <text x="424" y={y + 9} textAnchor="middle" fontSize="26" fontWeight="700" fill={F.linie}>
              {i + 1}
            </text>
            <Etikett x={462} y={y - 2}>
              {titel}
            </Etikett>
            <Unterzeile x={462} y={y + 28}>
              {zusatz}
            </Unterzeile>
          </Folge>
        );
      })}

      <Etikett x={700} y={682} anker="end" farbe={F.kupferHell}>
        Am besten wirkt es beim Gehen
      </Etikett>
    </Zeichnung>
  );
}
