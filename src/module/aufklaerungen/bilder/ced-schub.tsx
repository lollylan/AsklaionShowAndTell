import { Etikett, F, Folge, KONTUR, Pfeil, Unterzeile, Wachsen, Zeichnung } from './bausteine';

/** Verlauf: Schübe mit ruhigen Zeiten dazwischen. */
const VERLAUF =
  'M70 590 L100 590 C130 590 140 440 170 440 C200 440 210 590 240 590 L330 590 C360 590 370 470 400 470 C430 470 440 590 470 590 L540 590 C565 590 575 500 600 500 C625 500 635 590 650 590';

/** Mehrere Ursachen kommen zusammen; darunter der Verlauf in Schüben. */
export default function CedSchub() {
  return (
    <Zeichnung titel="Oben drei Kreise: Erbanlagen, die Abwehr und die Darmbakterien; Pfeile führen zusammen zu einer Entzündung. Unten eine Kurve über die Zeit: Schübe mit Entzündung wechseln mit ruhigen Zeiten">
      {/* Erbanlagen: Doppelhelix */}
      <Folge ab={0.4}>
        <circle cx="150" cy="140" r="62" fill={F.petrolDunkel} stroke={F.leise} strokeWidth="2" />
        <path d="M131 108 L169 108 M131 172 L169 172 M138 124 L162 124 M138 156 L162 156" stroke={F.petrolHell} strokeWidth="4" strokeLinecap="round" />
        <path d="M128 92 C128 116 172 116 172 140 C172 164 128 164 128 188 M172 92 C172 116 128 116 128 140 C128 164 172 164 172 188" fill="none" stroke={F.linie} strokeWidth="4" strokeLinecap="round" />
        <Unterzeile x={150} y={240} anker="middle">
          Erbanlagen
        </Unterzeile>
      </Folge>

      {/* Abwehr: Abwehrzelle mit Antikörpern */}
      <Folge ab={0.9}>
        <circle cx="360" cy="140" r="62" fill={F.petrolDunkel} stroke={F.leise} strokeWidth="2" />
        <circle cx="360" cy="140" r="28" fill={F.creme} stroke={F.linie} strokeWidth="3" />
        <circle cx="360" cy="140" r="11" fill={F.petrolDunkel} />
        {[0, 72, 144, 216, 288].map((w) => (
          <path key={w} d="M360 108 L360 94 M360 94 L352 84 M360 94 L368 84" transform={`rotate(${w} 360 140)`} fill="none" stroke={F.linie} strokeWidth="3" strokeLinecap="round" />
        ))}
        <Unterzeile x={360} y={240} anker="middle">
          Abwehr
        </Unterzeile>
      </Folge>

      {/* Darmbakterien */}
      <Folge ab={1.4}>
        <circle cx="570" cy="140" r="62" fill={F.petrolDunkel} stroke={F.leise} strokeWidth="2" />
        {[
          [546, 118, -20],
          [590, 122, 25],
          [552, 160, 30],
          [596, 162, -15],
        ].map(([x, y, w]) => (
          <rect key={`${x}-${y}`} x={x - 16} y={y - 8} width="32" height="16" rx="8" transform={`rotate(${w} ${x} ${y})`} fill={F.petrolHell} stroke={F.linie} strokeWidth="2.5" />
        ))}
        <Unterzeile x={570} y={240} anker="middle">
          Darmbakterien
        </Unterzeile>
      </Folge>

      {/* Zusammen: Entzündung */}
      <Folge ab={2.0}>
        <Pfeil d="M180 262 L318 330" farbe={F.leise} breite={4} />
        <Pfeil d="M360 262 L360 316" farbe={F.leise} breite={4} />
        <Pfeil d="M540 262 L402 330" farbe={F.leise} breite={4} />
        <circle cx="360" cy="352" r="22" fill={F.kupfer} stroke={F.linie} strokeWidth="3" />
      </Folge>

      {/* Verlauf */}
      <path d="M70 590 L660 590" {...KONTUR} stroke={F.leise} strokeWidth="3" />
      <Wachsen d={VERLAUF} farbe={F.kupfer} breite={6} dauer={4} ab={2.6} />
      <Etikett x={170} y={424} anker="middle" farbe={F.kupferHell}>
        Schub
      </Etikett>
      <Unterzeile x={285} y={570} anker="middle">
        Ruhe
      </Unterzeile>
      <Unterzeile x={650} y={630} anker="end">
        Zeit
      </Unterzeile>
    </Zeichnung>
  );
}
