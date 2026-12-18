import { Etikett, F, Fluss, Folge, KONTUR, Pfeil, Unterzeile, Zeichnung } from './bausteine';
import { Oelflasche, Oeltropfen } from './ohrenschmalz-teile';

const ZEILEN = [130, 360, 590];

function Nummer({ y, n }: { y: number; n: string }) {
  return (
    <g>
      <circle cx="70" cy={y} r="30" fill={F.petrolDunkel} stroke={F.linie} strokeWidth="4" />
      <Etikett x={70} y={y + 9} anker="middle">
        {n}
      </Etikett>
    </g>
  );
}

/** Stufenplan beim Ohrenschmalzpfropf: aufweichen mit Olivenöl, spülen mit Spray, sonst absaugen beim HNO-Arzt. */
export default function OhrenschmalzBehandlung() {
  return (
    <Zeichnung titel="Drei Schritte untereinander. Erstens: einige Tage Olivenöl ins Ohr tropfen, das weicht das Ohrenschmalz auf. Zweitens: mit einem Spülspray ausspülen, zum Beispiel Audispray adult. Drittens, wenn das nicht hilft: Die HNO-Ärztin oder der HNO-Arzt saugt das Ohrenschmalz ab">
      <Pfeil d={`M70 ${ZEILEN[0] + 44} L70 ${ZEILEN[1] - 44}`} farbe={F.leise} breite={4} />
      <Pfeil d={`M70 ${ZEILEN[1] + 44} L70 ${ZEILEN[2] - 44}`} farbe={F.leise} breite={4} />

      {/* 1: Olivenöl */}
      <Folge ab={0.4}>
        <Nummer y={ZEILEN[0]} n="1" />
        <g transform={`translate(200 ${ZEILEN[0] + 4})`}>
          <Oelflasche />
        </g>
        <Etikett x={300} y={ZEILEN[0] - 6}>
          Olivenöl
        </Etikett>
        <Unterzeile x={300} y={ZEILEN[0] + 28}>
          einige Tage, zum Aufweichen
        </Unterzeile>
      </Folge>
      <Folge ab={1.2}>
        <Oeltropfen x={200} y={ZEILEN[0] - 92} />
      </Folge>

      {/* 2: Spülspray */}
      <Folge ab={1.8}>
        <Nummer y={ZEILEN[1]} n="2" />
        <g transform={`translate(176 ${ZEILEN[1]})`}>
          <rect x="-30" y="-30" width="60" height="100" rx="14" fill={F.petrolHell} stroke={F.linie} strokeWidth="4" />
          <path d="M-14 -30 L-14 -48 L14 -48 L14 -30" {...KONTUR} />
          <path d="M-6 -48 L-6 -60 L34 -66 L34 -54 L6 -48" {...KONTUR} fill={F.petrol} />
          <path d="M-20 0 Q0 -8 20 0 M-20 20 Q0 12 20 20" fill="none" stroke={F.linie} strokeWidth="3" opacity="0.6" />
        </g>
        <path d={`M218 ${ZEILEN[1] - 62} L262 ${ZEILEN[1] - 74} M218 ${ZEILEN[1] - 60} L264 ${ZEILEN[1] - 60} M218 ${ZEILEN[1] - 58} L262 ${ZEILEN[1] - 46}`} stroke={F.leise} strokeWidth="3" strokeLinecap="round" />
        <Fluss d={`M214 ${ZEILEN[1] - 60} L268 ${ZEILEN[1] - 60}`} farbe={F.linie} breite={5} dauer={0.6} ab={2.4} />
        <Etikett x={300} y={ZEILEN[1] - 6}>
          Spülspray
        </Etikett>
        <Unterzeile x={300} y={ZEILEN[1] + 28}>
          z. B. Audispray adult
        </Unterzeile>
      </Folge>

      {/* 3: HNO-Arzt saugt ab */}
      <Folge ab={3.2}>
        <Nummer y={ZEILEN[2]} n="3" />
        <g transform={`translate(214 ${ZEILEN[2]})`}>
          <path d="M-56 40 L-20 40 Q0 40 10 20 L60 -50" {...KONTUR} strokeWidth="6" />
          <rect x="-80" y="26" width="50" height="28" rx="10" fill={F.petrol} stroke={F.linie} strokeWidth="3" />
          <ellipse cx="66" cy="-58" rx="10" ry="7" fill={F.kupfer} />
        </g>
        <Etikett x={300} y={ZEILEN[2] - 6} farbe={F.kupferHell}>
          HNO-Arzt
        </Etikett>
        <Unterzeile x={300} y={ZEILEN[2] + 28}>
          saugt es ab, wenn nichts hilft
        </Unterzeile>
      </Folge>
    </Zeichnung>
  );
}
