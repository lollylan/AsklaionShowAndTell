import { Etikett, F, KONTUR, Unterzeile, Zeichnung } from './bausteine';
import { Oelflasche, Oeltropfen, Wattestaebchen } from './ohrenschmalz-teile';
import { Strich } from './keuchhusten-teile';

// Oben: Ohrentropfen im Liegen geben, das kranke Ohr nach oben, danach einige Minuten liegen
// bleiben. Unten: das Ohr trocken halten – nicht schwimmen, kein Duschwasser, keine Wattestäbchen.
// In Bewegung fällt der Tropfen ins Ohr (Klasse in bewegung-infekte-atemwege.css).

const S = [130, 360, 590];
const R = 566;

export default function GehoergangsentzuendungTropfen() {
  const [a, b, c] = S;
  return (
    <Zeichnung titel="Oben: Ein Mensch liegt auf der Seite, das kranke Ohr zeigt nach oben, aus einem Fläschchen fallen Tropfen ins Ohr; danach einige Minuten liegen bleiben. Unten: Das Ohr trocken halten, also nicht schwimmen, beim Duschen kein Wasser hineinlaufen lassen und keine Wattestäbchen benutzen.">
      {/* Kissen, Schulter, Kopf im Liegen */}
      <rect x="150" y="312" width="330" height="46" rx="22" {...KONTUR} fill={F.petrolDunkel} />
      <path d="M470 360 C480 250 560 220 690 226 L690 360 Z" {...KONTUR} fill={F.petrol} />
      <ellipse cx="340" cy="250" rx="140" ry="86" {...KONTUR} fill={F.creme} />
      {/* Nase, geschlossenes Auge, Mund */}
      <path d="M204 232 C184 236 180 256 202 262" {...KONTUR} fill={F.creme} />
      <path d="M236 226 q12 10 26 0" {...KONTUR} stroke={F.petrolDunkel} strokeWidth="3" />
      <path d="M226 292 q10 6 22 2" {...KONTUR} stroke={F.petrolDunkel} strokeWidth="3" />
      {/* Ohr, zeigt nach oben */}
      <ellipse cx="380" cy="222" rx="34" ry="24" {...KONTUR} fill={F.kupferHell} />
      <ellipse cx="380" cy="224" rx="12" ry="9" fill={F.tief} />

      {/* Fläschchen, Öffnung nach unten */}
      <g transform="translate(380 76) rotate(180)">
        <Oelflasche />
      </g>
      <g className="gehoergangsentzuendung-tropfen-fall">
        <Oeltropfen x={380} y={176} />
      </g>

      <Etikett x={40} y={70}>
        Krankes Ohr
      </Etikett>
      <Unterzeile x={40} y={102}>
        zeigt nach oben
      </Unterzeile>
      <Etikett x={690} y={70} anker="end">
        Liegen bleiben
      </Etikett>
      <Unterzeile x={690} y={102} anker="end">
        einige Minuten
      </Unterzeile>

      <path d="M60 404 L660 404" stroke={F.leise} strokeWidth="2" strokeDasharray="8 8" strokeLinecap="round" />
      <Etikett x={360} y={454} anker="middle" farbe={F.kupferHell}>
        Ohr trocken halten
      </Etikett>

      {/* Nicht schwimmen */}
      {[-18, 8, 34].map((dy) => (
        <path key={dy} d={`M${a - 70} ${R + dy} q12 -12 24 0 t24 0 t24 0 t24 0 t24 0 t24 0`} {...KONTUR} stroke={F.leise} />
      ))}
      <Strich x={a} y={R + 8} r={56} />
      <Unterzeile x={a} y={672} anker="middle">
        nicht schwimmen
      </Unterzeile>

      {/* Dusche */}
      <path d={`M${b - 50} ${R - 50} L${b + 6} ${R - 50} Q${b + 30} ${R - 50} ${b + 30} ${R - 30}`} {...KONTUR} strokeWidth="6" />
      <path d={`M${b + 4} ${R - 26} L${b + 56} ${R - 26} L${b + 46} ${R - 12} L${b + 14} ${R - 12} Z`} {...KONTUR} fill={F.petrolHell} />
      {[16, 30, 44].map((dx, i) => (
        <path key={dx} d={`M${b + dx} ${R + 4} l${(i - 1) * 6} 44`} {...KONTUR} stroke={F.leise} strokeDasharray="10 10" />
      ))}
      <Strich x={b} y={R + 8} r={56} />
      <Unterzeile x={b} y={672} anker="middle">
        kein Duschwasser
      </Unterzeile>

      {/* Wattestäbchen */}
      <g transform={`translate(${c + 74} ${R + 8}) scale(0.62)`}>
        <Wattestaebchen x={0} y={0} />
      </g>
      <Strich x={c} y={R + 8} r={56} />
      <Unterzeile x={c} y={672} anker="middle">
        keine Wattestäbchen
      </Unterzeile>
    </Zeichnung>
  );
}
