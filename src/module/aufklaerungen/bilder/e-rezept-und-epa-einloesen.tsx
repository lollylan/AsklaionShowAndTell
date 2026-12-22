import { Etikett, F, Folge, KONTUR, Unterzeile, Zeichnung } from './bausteine';

// Drei Wege, das E-Rezept einzulösen: Gesundheitskarte, App, Ausdruck. Unten die Frist.

const SPALTEN = [130, 360, 590];
const MITTE = 250;

export default function ERezeptUndEpaEinloesen() {
  const [a, b, c] = SPALTEN;
  return (
    <Zeichnung titel="Drei Wege, das E-Rezept einzulösen: die Gesundheitskarte in der Apotheke einstecken, ohne PIN; das Rezept per App an eine Apotheke schicken; oder ein Ausdruck mit Code. Die Krankenkasse zahlt in der Regel nur innerhalb von 28 Tagen.">
      <Etikett x={360} y={70} anker="middle">
        Drei Wege zur Apotheke
      </Etikett>

      {/* Karte im Lesegerät */}
      <g transform={`translate(${a} ${MITTE})`}>
        <rect x="-62" y="-70" width="124" height="80" rx="10" {...KONTUR} fill={F.petrolHell} />
        <rect x="-46" y="-48" width="30" height="24" rx="4" fill={F.kupferHell} stroke={F.linie} strokeWidth="3" />
        <path d="M0 -40 L42 -40 M0 -24 L30 -24" stroke={F.linie} strokeWidth="5" strokeLinecap="round" />
        <path d="M-80 10 L80 10 L70 80 L-70 80 Z" {...KONTUR} fill={F.petrolDunkel} />
        <rect x="-40" y="30" width="80" height="30" rx="5" fill={F.tief} />
      </g>

      {/* Handy */}
      <Folge ab={1}>
        <g transform={`translate(${b} ${MITTE})`}>
          <rect x="-48" y="-86" width="96" height="172" rx="16" {...KONTUR} fill={F.petrolDunkel} />
          <rect x="-36" y="-66" width="72" height="120" rx="6" fill={F.tief} />
          <rect x="-26" y="-52" width="52" height="16" rx="5" fill={F.kupfer} />
          <rect x="-26" y="-26" width="52" height="16" rx="5" fill={F.petrolHell} />
          <rect x="-26" y="0" width="52" height="16" rx="5" fill={F.petrolHell} />
          <circle cx="0" cy="70" r="6" fill={F.leise} />
        </g>
      </Folge>

      {/* Ausdruck */}
      <Folge ab={2}>
        <g transform={`translate(${c} ${MITTE})`}>
          <rect x="-62" y="-86" width="124" height="172" rx="8" fill={F.creme} stroke={F.linie} strokeWidth="4" />
          <rect x="-44" y="-68" width="60" height="12" rx="5" fill={F.petrol} />
          <g fill={F.tief}>
            <rect x="-40" y="-36" width="80" height="80" rx="4" fill="none" stroke={F.tief} strokeWidth="5" />
            <rect x="-28" y="-24" width="20" height="20" />
            <rect x="8" y="-24" width="20" height="20" />
            <rect x="-28" y="12" width="20" height="20" />
            <rect x="2" y="4" width="12" height="12" />
            <rect x="18" y="22" width="10" height="10" />
          </g>
          <line x1="-44" y1="62" x2="30" y2="62" stroke={F.leise} strokeWidth="6" strokeLinecap="round" />
        </g>
      </Folge>

      <Etikett x={a} y={392} anker="middle">
        Kassenkarte
      </Etikett>
      <Unterzeile x={a} y={424} anker="middle">
        einstecken,
      </Unterzeile>
      <Unterzeile x={a} y={450} anker="middle">
        ohne PIN
      </Unterzeile>

      <Folge ab={1}>
        <Etikett x={b} y={392} anker="middle">
          App
        </Etikett>
        <Unterzeile x={b} y={424} anker="middle">
          an Apotheke
        </Unterzeile>
        <Unterzeile x={b} y={450} anker="middle">
          schicken
        </Unterzeile>
      </Folge>

      <Folge ab={2}>
        <Etikett x={c} y={392} anker="middle">
          Ausdruck
        </Etikett>
        <Unterzeile x={c} y={424} anker="middle">
          mit Code
        </Unterzeile>
        <Unterzeile x={c} y={450} anker="middle">
          zum Scannen
        </Unterzeile>
      </Folge>

      {/* Frist */}
      <Folge ab={3}>
        <line x1="60" y1="510" x2="660" y2="510" stroke={F.leise} strokeWidth="2" strokeDasharray="4 10" strokeLinecap="round" />
        <g transform="translate(150 610)">
          <rect x="-50" y="-44" width="100" height="92" rx="10" {...KONTUR} fill={F.petrol} />
          <path d="M-50 -18 L50 -18 M-24 -56 L-24 -34 M24 -56 L24 -34" {...KONTUR} />
          <text x="0" y="32" textAnchor="middle" fontSize="40" fontWeight="700" fill={F.kupferHell}>
            28
          </text>
        </g>
        <Etikett x={236} y={600}>
          Bald einlösen
        </Etikett>
        <Unterzeile x={236} y={632}>
          Die Kasse zahlt meist nur 28 Tage
        </Unterzeile>
      </Folge>
    </Zeichnung>
  );
}
