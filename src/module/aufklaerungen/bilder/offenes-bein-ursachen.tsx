import { Etikett, F, Fluss, KONTUR, Unterzeile, Zeichnung } from './bausteine';

// Zwei Unterschenkel im Vergleich: links die Venenschwäche (Blut staut sich, Bein geschwollen,
// braune Haut, nässende Wunde am Knöchel), rechts verengte Arterien (zu wenig Blut kommt an,
// Fuß kühl und blass, kleine schmerzhafte Wunde außen und an den Zehen).
// In Bewegung sackt links das Blut in der Vene nach unten, rechts stockt es an der Engstelle.

/** Unterschenkel mit Fuß nach rechts; x = Mitte, dick = Schwellung am Knöchel. */
function bein(x: number, dick: number) {
  return `M${x - 46} 150 C${x - 58} 290 ${x - 34 - dick} 400 ${x - 28 - dick} 490 L${x - 30 - dick} 546 Q${x - 26} 580 ${x + 78} 580 Q${x + 92} 562 ${x + 52} 546 L${x + 26 + dick} 490 C${x + 30 + dick} 400 ${x + 52} 290 ${x + 42} 150`;
}

const L = 190;
const R = 530;
const VENE = `M${L - 4} 166 q-18 30 0 60 t0 60 q-18 26 -4 56 t4 60 q-12 26 0 50`;
const ARTERIE = `M${R - 2} 160 C${R - 8} 260 ${R - 6} 300 ${R - 4} 340`;

export default function OffenesBeinUrsachen() {
  return (
    <Zeichnung titel="Zwei Unterschenkel im Vergleich. Links Venenschwäche, die häufigste Ursache: Das Blut staut sich, das Bein ist geschwollen, die Haut braun, die Wunde am Knöchel nässt. Rechts verengte Arterien: Es kommt zu wenig Blut an, der Fuß ist kühl und blass, die Wunde klein und sehr schmerzhaft.">
      <Etikett x={L} y={62} anker="middle">
        Venen
      </Etikett>
      <Unterzeile x={L} y={94} anker="middle">
        häufig: Blut staut sich
      </Unterzeile>
      <Etikett x={R} y={62} anker="middle">
        Arterien
      </Etikett>
      <Unterzeile x={R} y={94} anker="middle">
        seltener: zu wenig Blut
      </Unterzeile>
      <path d="M360 130 L360 600" stroke={F.leise} strokeWidth="2" strokeDasharray="8 8" strokeLinecap="round" />

      {/* venös */}
      <path d={bein(L, 16)} {...KONTUR} fill={F.petrol} />
      <path d={VENE} fill="none" stroke={F.petrolHell} strokeWidth="10" strokeLinecap="round" />
      <Fluss d={VENE} farbe={F.linie} breite={6} dauer={2.6} />
      <ellipse cx={L - 6} cy="486" rx="36" ry="50" fill={F.kupfer} fillOpacity="0.55" />
      <ellipse cx={L - 8} cy="492" rx="22" ry="17" fill={F.tief} stroke={F.kupferHell} strokeWidth="4" />
      {[-22, -6, 10].map((d) => (
        <path key={d} d={`M${L + d} ${520 + Math.abs(d) / 3} q5 8 0 12 q-5 -4 0 -12 Z`} fill={F.linie} />
      ))}

      {/* arteriell */}
      <path d={bein(R, 0)} {...KONTUR} fill={F.petrolDunkel} />
      <path d={ARTERIE} fill="none" stroke={F.kupfer} strokeWidth="10" strokeLinecap="round" />
      <Fluss d={ARTERIE} farbe={F.linie} breite={6} dauer={2.2} />
      <path d={`M${R - 4} 340 L${R - 2} 470`} fill="none" stroke={F.kupfer} strokeWidth="4" strokeLinecap="round" strokeDasharray="4 12" />
      <path d={`M${R - 18} 332 L${R + 10} 332 M${R - 18} 348 L${R + 10} 348`} stroke={F.linie} strokeWidth="5" strokeLinecap="round" />
      <ellipse cx={R + 16} cy="500" rx="11" ry="10" fill={F.tief} stroke={F.kupferHell} strokeWidth="4" />
      <ellipse cx={R + 56} cy="560" rx="9" ry="8" fill={F.tief} stroke={F.kupferHell} strokeWidth="4" />

      <Unterzeile x={L} y={632} anker="middle" farbe={F.linie}>
        geschwollen, braune Haut
      </Unterzeile>
      <Unterzeile x={L} y={664} anker="middle" farbe={F.linie}>
        Wunde am Knöchel, nässt
      </Unterzeile>
      <Unterzeile x={R} y={632} anker="middle" farbe={F.linie}>
        kühl, blass
      </Unterzeile>
      <Unterzeile x={R} y={664} anker="middle" farbe={F.kupferHell}>
        klein, starker Schmerz
      </Unterzeile>
      <Unterzeile x={R + 60} y={338} farbe={F.leise}>
        Engstelle
      </Unterzeile>
    </Zeichnung>
  );
}
