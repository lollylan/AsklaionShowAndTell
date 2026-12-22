import { Etikett, F, Folge, KONTUR, Unterzeile, Wachsen, Zeichnung } from './bausteine';

// Zugriff auf die Akte: Praxis oder Klinik 90 Tage, Apotheke 3 Tage (zwei Balken im Vergleich).
// Unten: In der App lässt sich das ändern, sperren, verbergen.

const LINKS = 200;
const VOLL = 440; // Länge des 90-Tage-Balkens

export default function ERezeptUndEpaZugriff() {
  return (
    <Zeichnung spiegelbar titel="Wer darf in die Patientenakte sehen? Nach dem Einstecken der Gesundheitskarte hat eine Praxis oder Klinik 90 Tage Zugriff, eine Apotheke 3 Tage. In der App der Krankenkasse lassen sich die Zeiten ändern, Praxen sperren und Dokumente verbergen.">
      <Etikett x={360} y={62} anker="middle">
        Nach dem Einstecken der Karte
      </Etikett>

      {/* Praxis */}
      <g transform="translate(110 190)">
        <path d="M-50 44 L-50 -16 L0 -52 L50 -16 L50 44 Z" {...KONTUR} fill={F.petrol} />
        <path d="M0 -16 L0 22 M-19 3 L19 3" stroke={F.linie} strokeWidth="9" strokeLinecap="round" />
      </g>
      <line x1={LINKS} y1="200" x2={LINKS + VOLL} y2="200" stroke={F.petrolDunkel} strokeWidth="34" strokeLinecap="round" />
      <Wachsen d={`M${LINKS} 200 L${LINKS + VOLL} 200`} farbe={F.petrolHell} breite={34} dauer={2.6} ab={0.4} />
      <Etikett x={LINKS} y={158}>
        Praxis, Klinik
      </Etikett>
      <Etikett x={LINKS + VOLL} y={158} anker="end">
        90 Tage
      </Etikett>

      {/* Apotheke */}
      <Folge ab={3}>
        <g transform="translate(110 350)">
          <path d="M-50 44 L-50 -16 L0 -52 L50 -16 L50 44 Z" {...KONTUR} fill={F.petrol} />
          <path d="M-17 26 L0 -18 L17 26 M-9 8 L9 8" {...KONTUR} strokeWidth="7" />
        </g>
        <line x1={LINKS} y1="360" x2={LINKS + VOLL} y2="360" stroke={F.petrolDunkel} strokeWidth="34" strokeLinecap="round" />
        <line x1={LINKS} y1="360" x2={LINKS + 15} y2="360" stroke={F.kupfer} strokeWidth="34" strokeLinecap="round" />
        <Etikett x={LINKS} y={318}>
          Apotheke
        </Etikett>
        <Etikett x={LINKS + VOLL} y={318} anker="end" farbe={F.kupferHell}>
          3 Tage
        </Etikett>
      </Folge>

      {/* App */}
      <Folge ab={4}>
        <line x1="60" y1="440" x2="660" y2="440" stroke={F.leise} strokeWidth="2" strokeDasharray="4 10" strokeLinecap="round" />
        <g transform="translate(110 580)" className="zeichnung__aufrecht">
          <rect x="-44" y="-84" width="88" height="168" rx="15" {...KONTUR} fill={F.petrolDunkel} />
          <rect x="-32" y="-64" width="64" height="118" rx="6" fill={F.tief} />
          <rect x="-22" y="-48" width="44" height="22" rx="11" fill={F.petrolHell} />
          <circle cx="11" cy="-37" r="8" fill={F.creme} />
          <rect x="-22" y="-12" width="44" height="22" rx="11" fill={F.leise} />
          <circle cx="-11" cy="-1" r="8" fill={F.creme} />
          <rect x="-22" y="24" width="44" height="22" rx="11" fill={F.kupfer} />
          <circle cx="11" cy="35" r="8" fill={F.creme} />
        </g>
        <Etikett x={200} y={520}>
          Sie bestimmen in der App
        </Etikett>
        <Unterzeile x={200} y={560}>
          Zeit kürzen oder verlängern
        </Unterzeile>
        <Unterzeile x={200} y={594}>
          einzelne Praxen sperren
        </Unterzeile>
        <Unterzeile x={200} y={628}>
          Dokumente verbergen, löschen
        </Unterzeile>
      </Folge>
    </Zeichnung>
  );
}
