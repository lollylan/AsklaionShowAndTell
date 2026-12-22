import { Etikett, F, Folge, KONTUR, Unterzeile, Zeichnung } from './bausteine';

// Der Plan als Blatt in der Mitte; Praxis, Apotheke und Krankenhaus sehen alle dasselbe.

const ZEILEN = [210, 262, 314, 366];

function Haus({ x, kreuz = false, a = false }: { x: number; kreuz?: boolean; a?: boolean }) {
  return (
    <g transform={`translate(${x} 580)`}>
      <path d="M-52 40 L-52 -20 L0 -58 L52 -20 L52 40 Z" {...KONTUR} fill={F.petrol} />
      {kreuz && <path d="M0 -18 L0 22 M-20 2 L20 2" stroke={F.linie} strokeWidth="9" strokeLinecap="round" />}
      {a && <path d="M-18 24 L0 -20 L18 24 M-10 8 L10 8" {...KONTUR} strokeWidth="7" />}
      {!kreuz && !a && (
        <g>
          <rect x="-30" y="-14" width="22" height="22" rx="3" fill={F.petrolHell} />
          <rect x="8" y="-14" width="22" height="22" rx="3" fill={F.petrolHell} />
          <rect x="-10" y="14" width="20" height="26" rx="3" fill={F.tief} />
        </g>
      )}
    </g>
  );
}

export default function Medikationsplan() {
  return (
    <Zeichnung titel="Der Medikationsplan als Liste aller Medikamente mit Dosis, Zeitpunkt und Grund. Praxis, Apotheke und Krankenhaus sehen damit alle dasselbe.">
      <Etikett x={360} y={62} anker="middle">
        Alle Medikamente auf einem Blatt
      </Etikett>

      {/* Blatt */}
      <rect x="130" y="100" width="460" height="310" rx="12" fill={F.creme} stroke={F.linie} strokeWidth="4" />
      <rect x="154" y="124" width="200" height="16" rx="6" fill={F.petrol} />
      <rect x="154" y="150" width="130" height="10" rx="5" fill={F.leise} />
      {/* Code */}
      <g fill={F.tief}>
        <rect x="500" y="118" width="66" height="66" rx="4" fill="none" stroke={F.tief} strokeWidth="4" />
        <rect x="510" y="128" width="16" height="16" />
        <rect x="540" y="128" width="16" height="16" />
        <rect x="510" y="158" width="16" height="16" />
        <rect x="532" y="150" width="10" height="10" />
        <rect x="546" y="164" width="10" height="10" />
      </g>
      {ZEILEN.map((y, i) => (
        <g key={y}>
          <rect x="154" y={y - 18} width="412" height="40" rx="5" fill="none" stroke={F.petrol} strokeWidth="2" />
          <line x1="166" y1={y + 2} x2={250 + (i % 2) * 30} y2={y + 2} stroke={F.petrolDunkel} strokeWidth="6" strokeLinecap="round" />
          {[330, 380, 430, 480].map((x, k) => (
            <circle key={x} cx={x} cy={y + 2} r="9" fill={(i + k) % 3 === 0 ? F.kupfer : 'none'} stroke={F.petrol} strokeWidth="2" />
          ))}
          <line x1="514" y1={y + 2} x2="552" y2={y + 2} stroke={F.leise} strokeWidth="6" strokeLinecap="round" />
        </g>
      ))}

      {/* Wer mitliest */}
      <Folge ab={0.8}>
        <line x1="160" y1="518" x2="230" y2="414" stroke={F.leise} strokeWidth="3" strokeLinecap="round" strokeDasharray="2 10" />
        <Haus x={130} kreuz />
        <Unterzeile x={130} y={660} anker="middle" farbe={F.linie}>
          Praxis
        </Unterzeile>
      </Folge>
      <Folge ab={1.6}>
        <line x1="360" y1="518" x2="360" y2="414" stroke={F.leise} strokeWidth="3" strokeLinecap="round" strokeDasharray="2 10" />
        <Haus x={360} a />
        <Unterzeile x={360} y={660} anker="middle" farbe={F.linie}>
          Apotheke
        </Unterzeile>
      </Folge>
      <Folge ab={2.4}>
        <line x1="560" y1="518" x2="490" y2="414" stroke={F.leise} strokeWidth="3" strokeLinecap="round" strokeDasharray="2 10" />
        <Haus x={590} />
        <Unterzeile x={590} y={660} anker="middle" farbe={F.linie}>
          Krankenhaus
        </Unterzeile>
      </Folge>
    </Zeichnung>
  );
}
