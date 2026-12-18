import { Etikett, F, Unterzeile, Zeichnung, Zeiger } from './bausteine';

/**
 * Rechtes Sprunggelenk von hinten (außen = rechts im Bild): Schienbein, Wadenbein, Sprungbein
 * und Fersenbein, dazu das Außenband vom Wadenbein zum Fersenbein. Links gesund, rechts
 * umgeknickt: Der Fuß kippt nach innen, das Außenband reißt.
 */
function Gelenk({ cx, umgeknickt = false }: { cx: number; umgeknickt?: boolean }) {
  const fuss = (
    <g>
      {/* Sprungbein */}
      <path d={`M${cx - 74} 478 Q${cx - 30} 452 ${cx + 22} 478 L${cx + 18} 522 L${cx - 70} 522 Z`} fill={F.petrolHell} stroke={F.linie} strokeWidth="4" strokeLinejoin="round" />
      {/* Fersenbein */}
      <path d={`M${cx - 86} 530 L${cx + 44} 530 Q${cx + 58} 572 ${cx + 30} 610 L${cx - 76} 610 Q${cx - 100} 572 ${cx - 86} 530 Z`} fill={F.petrolHell} stroke={F.linie} strokeWidth="4" strokeLinejoin="round" />
      {/* unterer Teil des Außenbands */}
      <path d={`M${cx + 41} 520 L${cx + 46} 566`} stroke={umgeknickt ? F.kupfer : F.creme} strokeWidth="14" strokeLinecap="round" />
    </g>
  );
  return (
    <g>
      {/* Schienbein mit Innenknöchel */}
      <path d={`M${cx - 66} 140 L${cx - 10} 140 L${cx - 4} 420 Q${cx + 6} 460 ${cx - 20} 470 L${cx - 70} 470 Q${cx - 94} 500 ${cx - 100} 470 Q${cx - 90} 430 ${cx - 72} 420 Z`} fill={F.petrol} stroke={F.linie} strokeWidth="4" strokeLinejoin="round" />
      {/* Wadenbein mit Außenknöchel */}
      <path d={`M${cx + 18} 150 L${cx + 38} 150 L${cx + 42} 430 Q${cx + 56} 480 ${cx + 38} 508 Q${cx + 16} 490 ${cx + 18} 430 Z`} fill={F.petrol} stroke={F.linie} strokeWidth="4" strokeLinejoin="round" />
      {/* oberer Teil des Außenbands */}
      <path d={`M${cx + 38} 500 L${cx + 40} 516`} stroke={umgeknickt ? F.kupfer : F.creme} strokeWidth="14" strokeLinecap="round" />
      {umgeknickt ? (
        <>
          <ellipse className="umknicken-schwellung-form" cx={cx + 40} cy="520" rx="70" ry="56" fill={F.kupfer} opacity="0.3" />
          <g className="umknicken-kippen" transform={`rotate(20 ${cx - 26} 500)`}>
            {fuss}
          </g>
        </>
      ) : (
        fuss
      )}
    </g>
  );
}

/** Umknicken im Vergleich: gesundes Sprunggelenk und umgeknicktes mit gerissenem Außenband. */
export default function Umknicken() {
  return (
    <Zeichnung titel="Rechtes Sprunggelenk von hinten, links gesund, rechts umgeknickt. Gesund verbindet das Außenband das Wadenbein mit dem Fersenbein. Beim Umknicken kippt der Fuß nach innen, das Außenband wird überdehnt und reißt, der Knöchel schwillt an">
      <Etikett x={190} y={80} anker="middle">
        gesund
      </Etikett>
      <Etikett x={520} y={80} anker="middle" farbe={F.kupferHell}>
        umgeknickt
      </Etikett>

      <Gelenk cx={190} />
      <Gelenk cx={520} umgeknickt />

      <Zeiger von={[300, 300]} nach={[230, 330]} />
      <Unterzeile x={306} y={292}>
        Wadenbein
      </Unterzeile>
      <Zeiger von={[214, 650]} nach={[236, 552]} />
      <Etikett x={190} y={680} anker="middle">
        Außenband
      </Etikett>
      <Zeiger von={[650, 420]} nach={[566, 530]} />
      <Etikett x={690} y={410} anker="end" farbe={F.kupferHell}>
        gerissen
      </Etikett>

      <Unterzeile x={520} y={700} anker="middle">
        Der Fuß kippt nach innen
      </Unterzeile>
    </Zeichnung>
  );
}
