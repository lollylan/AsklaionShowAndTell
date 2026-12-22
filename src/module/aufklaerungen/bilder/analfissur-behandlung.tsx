import { Etikett, F, Folge, KONTUR, Pfeil, Unterzeile, Zeichnung } from './bausteine';

/** Zeitachse: acht Wochen von x = 60 bis x = 660. */
const wocheX = (w: number) => 60 + w * 75;
const HAUT = 170;

/** Ein Riss in der Haut als Kerbe, tiefe = wie weit er klafft. */
function Kerbe({ woche, tiefe }: { woche: number; tiefe: number }) {
  const x = wocheX(woche);
  const b = tiefe * 0.42;
  return (
    <path
      d={`M${x - b} ${HAUT} L${x} ${HAUT + tiefe} L${x + b} ${HAUT} Z`}
      fill={F.tief}
      stroke={F.kupfer}
      strokeWidth="4"
      strokeLinejoin="round"
    />
  );
}

/** Verlauf über acht Wochen: Ein frischer Riss heilt oft von selbst; sonst Salbe, Spritze, Operation. */
export default function AnalfissurBehandlung() {
  return (
    <Zeichnung titel="Zeitleiste über acht Wochen: Ein frischer Riss wird mit weichem Stuhl von Woche zu Woche kleiner und heilt oft von selbst. Ist er nach sechs bis acht Wochen nicht verheilt, folgen nacheinander Salbe, Spritze in den Schließmuskel oder eine kleine Operation">
      <Etikett x={40} y={70}>
        Frischer Riss heilt oft von selbst
      </Etikett>

      {/* Haut mit kleiner werdendem Riss */}
      <rect x="40" y={HAUT} width="640" height="84" rx="10" fill={F.petrolDunkel} />
      <line x1="40" y1={HAUT} x2="680" y2={HAUT} {...KONTUR} />
      <Folge ab={0.4}>
        <Kerbe woche={0.7} tiefe={66} />
      </Folge>
      <Folge ab={1.0}>
        <Kerbe woche={3} tiefe={42} />
      </Folge>
      <Folge ab={1.6}>
        <Kerbe woche={5.3} tiefe={20} />
      </Folge>
      <Folge ab={2.2}>
        <path d={`M${wocheX(7.5) - 10} ${HAUT + 8} L${wocheX(7.5) + 10} ${HAUT + 8}`} stroke={F.leise} strokeWidth="3" strokeLinecap="round" />
      </Folge>

      {/* Achse */}
      <line x1={wocheX(0)} y1="296" x2={wocheX(8)} y2="296" stroke={F.leise} strokeWidth="3" strokeLinecap="round" />
      {[0, 2, 4, 6, 8].map((w) => (
        <line key={w} x1={wocheX(w)} y1="286" x2={wocheX(w)} y2="306" stroke={F.leise} strokeWidth="3" strokeLinecap="round" />
      ))}
      <Unterzeile x={wocheX(0)} y={338}>
        Am Anfang
      </Unterzeile>
      <Unterzeile x={wocheX(4)} y={338} anker="middle">
        4 Wochen
      </Unterzeile>
      <Unterzeile x={wocheX(8)} y={338} anker="end">
        8 Wochen
      </Unterzeile>

      {/* die Grundlage über die ganze Zeit */}
      <rect x={wocheX(0)} y="366" width={wocheX(8) - wocheX(0)} height="52" rx="26" fill={F.petrol} stroke={F.linie} strokeWidth="3" />
      <Etikett x={360} y={401} anker="middle">
        weicher Stuhl – jeden Tag
      </Etikett>

      {/* wenn es nicht heilt */}
      <Folge ab={3.2}>
        <rect x="40" y="458" width="640" height="232" rx="22" fill={F.petrolDunkel} stroke={F.kupfer} strokeWidth="4" />
        <Etikett x={360} y={502} anker="middle" farbe={F.kupferHell}>
          Nach 6 bis 8 Wochen nicht verheilt?
        </Etikett>

        {/* Salbe */}
        <g transform="translate(140 578)">
          <path d="M-48 -22 L26 -22 Q34 -22 34 -14 L34 14 Q34 22 26 22 L-48 22 L-58 14 L-58 -14 Z" {...KONTUR} fill={F.petrolHell} />
          <rect x="34" y="-12" width="20" height="24" rx="4" fill={F.petrol} stroke={F.linie} strokeWidth="3" />
        </g>
        <Etikett x={140} y={660} anker="middle">
          Salbe
        </Etikett>

        <Pfeil d="M226 578 L266 578" farbe={F.leise} breite={4} />

        {/* Spritze */}
        <g transform="translate(360 578) rotate(-30)">
          <rect x="-40" y="-13" width="64" height="26" rx="4" fill={F.petrolHell} stroke={F.linie} strokeWidth="3" />
          <line x1="-40" y1="0" x2="-62" y2="0" stroke={F.linie} strokeWidth="4" strokeLinecap="round" />
          <line x1="-62" y1="-12" x2="-62" y2="12" stroke={F.linie} strokeWidth="4" strokeLinecap="round" />
          <line x1="24" y1="0" x2="60" y2="0" stroke={F.linie} strokeWidth="3" strokeLinecap="round" />
        </g>
        <Etikett x={360} y={660} anker="middle">
          Spritze
        </Etikett>

        <Pfeil d="M446 578 L486 578" farbe={F.leise} breite={4} />

        {/* Skalpell */}
        <g transform="translate(580 578) rotate(-30)">
          <rect x="-58" y="-7" width="66" height="14" rx="6" fill={F.petrolHell} stroke={F.linie} strokeWidth="3" />
          <path d="M8 -7 L52 -7 Q62 2 40 10 L8 7 Z" fill={F.creme} stroke={F.linie} strokeWidth="3" strokeLinejoin="round" />
        </g>
        <Etikett x={580} y={660} anker="middle">
          Operation
        </Etikett>
      </Folge>
    </Zeichnung>
  );
}
