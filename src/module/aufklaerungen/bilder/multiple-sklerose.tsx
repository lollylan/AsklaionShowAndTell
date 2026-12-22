import { Etikett, F, Fluss, Folge, Unterzeile, Zeichnung, Zeiger } from './bausteine';

const SEGMENTE = [0, 1, 2, 3, 4].map((i) => 168 + i * 98);

/** Nervenzelle mit Faser und Schutzhülle; bei `krank` sind zwei Abschnitte der Hülle zerstört. */
function Faser({ y, krank }: { y: number; krank: boolean }) {
  return (
    <g>
      <path d={`M90 ${y} L668 ${y}`} stroke={F.linie} strokeWidth="8" strokeLinecap="round" />
      <path d={`M668 ${y} L694 ${y - 22} M668 ${y} L694 ${y + 22}`} stroke={F.linie} strokeWidth="6" strokeLinecap="round" />
      <path d={`M60 ${y - 54} L78 ${y - 30} M40 ${y} L52 ${y} M60 ${y + 54} L78 ${y + 30}`} stroke={F.linie} strokeWidth="6" strokeLinecap="round" />
      <circle cx="92" cy={y} r="42" fill={F.petrol} stroke={F.linie} strokeWidth="4" />
      <circle cx="92" cy={y} r="14" fill={F.petrolDunkel} stroke={F.leise} strokeWidth="2" />
      {SEGMENTE.map((x, i) =>
        krank && (i === 1 || i === 3) ? (
          <g key={x} fill={F.kupfer} stroke={F.linie} strokeWidth="3" strokeLinejoin="round">
            <path d={`M${x + 4} ${y - 20} L${x + 26} ${y - 22} L${x + 20} ${y - 6} L${x + 2} ${y - 8} Z`} />
            <path d={`M${x + 50} ${y + 6} L${x + 76} ${y + 8} L${x + 72} ${y + 22} L${x + 46} ${y + 20} Z`} />
            <path d={`M${x + 38} ${y - 24} L${x + 56} ${y - 20} L${x + 50} ${y - 10} Z`} />
          </g>
        ) : (
          <rect key={x} x={x} y={y - 24} width="80" height="48" rx="22" fill={F.petrolHell} stroke={F.linie} strokeWidth="4" />
        ),
      )}
    </g>
  );
}

/** Nervenfaser gesund und bei MS: Die entzündete Schutzhülle bremst das Signal. */
export default function MultipleSklerose() {
  return (
    <Zeichnung titel="Oben eine gesunde Nervenfaser mit lückenloser Schutzhülle, das Signal läuft schnell. Unten eine Nervenfaser bei Multipler Sklerose: Abwehrzellen haben die Hülle an zwei Stellen zerstört, das Signal kommt langsam oder gar nicht an">
      <Etikett x={40} y={76}>
        Gesund
      </Etikett>
      <Faser y={210} krank={false} />
      <Fluss d="M140 210 L660 210" farbe={F.creme} breite={9} dauer={0.7} ab={0.4} />
      <Etikett x={404} y={130} anker="middle">
        Schutzhülle
      </Etikett>
      <Zeiger von={[404, 140]} nach={[404, 184]} />
      <Unterzeile x={92} y={296} anker="middle">
        Nervenzelle
      </Unterzeile>
      <Unterzeile x={440} y={296} anker="middle">
        Signal läuft schnell
      </Unterzeile>

      <line x1="40" y1="346" x2="680" y2="346" stroke={F.leise} strokeWidth="2" strokeLinecap="round" />

      <Folge ab={1}>
        <Etikett x={40} y={410} farbe={F.kupferHell}>
          Bei MS
        </Etikett>
        <Faser y={540} krank />
        {/* Abwehrzellen an den zerstörten Abschnitten */}
        {[
          [290, 488],
          [326, 584],
          [486, 490],
          [530, 586],
        ].map(([x, y]) => (
          <circle key={x} cx={x} cy={y} r="13" fill={F.kupferHell} stroke={F.linie} strokeWidth="3" />
        ))}
      </Folge>
      <Fluss d="M140 540 L660 540" farbe={F.creme} breite={9} dauer={3.2} ab={1.6} />
      <Folge ab={1.8}>
        <Etikett x={306} y={440} anker="middle" farbe={F.kupferHell}>
          Hülle entzündet
        </Etikett>
        <Unterzeile x={600} y={440} anker="middle">
          Abwehrzellen
        </Unterzeile>
        <Zeiger von={[560, 450]} nach={[496, 480]} />
        <Unterzeile x={404} y={650} anker="middle">
          Signal kommt langsam oder gar nicht an
        </Unterzeile>
      </Folge>
    </Zeichnung>
  );
}
