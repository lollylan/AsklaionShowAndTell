import { F, KONTUR, Zeichnung } from './bausteine';
import { Kachel, Verboten } from './kacheln-teile';
import { Tropfen } from './augen-teile';

/** Was bei trockenen Augen selbst hilft: Pausen, feuchte Luft, keine Zugluft, Lidrandpflege. */
export default function TrockenesAugeSelbst() {
  return (
    <Zeichnung titel="Vier Kacheln: Bildschirmpausen und bewusst blinzeln; Raumluft befeuchten und lüften; Zugluft und Gebläse nicht ins Gesicht; Lidränder täglich mit Wärme pflegen">
      <Kachel spalte={0} zeile={0} ab={0.6} etikett="Pausen" unterzeile="bewusst blinzeln">
        <path d="M-80 -6 Q0 50 80 -6" {...KONTUR} strokeWidth="6" />
        <g stroke={F.linie} strokeWidth="4" strokeLinecap="round">
          <path d="M-56 22 L-66 44 M-20 34 L-24 58 M20 34 L24 58 M56 22 L66 44" />
        </g>
        <path d="M-40 -60 Q0 -80 40 -60" fill="none" stroke={F.leise} strokeWidth="4" strokeLinecap="round" />
      </Kachel>

      <Kachel spalte={1} zeile={0} ab={1.3} etikett="feuchte Luft" unterzeile="lüften, befeuchten">
        <rect x="-44" y="-20" width="88" height="90" rx="20" {...KONTUR} fill={F.petrol} />
        <Tropfen x={0} y={40} h={36} />
        <g fill="none" stroke={F.leise} strokeWidth="4" strokeLinecap="round">
          {[-22, 0, 22].map((x) => (
            <path key={x} d={`M${x} -32 q-8 -10 0 -20 q8 -10 0 -20`} />
          ))}
        </g>
      </Kachel>

      <Kachel spalte={0} zeile={1} ab={2.0} etikett="keine Zugluft" unterzeile="Gebläse nicht ins Gesicht">
        <g fill="none" stroke={F.linie} strokeWidth="5" strokeLinecap="round">
          <path d="M-60 -30 L30 -30 Q54 -30 54 -50 Q54 -66 38 -66" />
          <path d="M-60 0 L48 0" />
          <path d="M-60 30 L20 30 Q44 30 44 50 Q44 64 30 64" />
        </g>
        <Verboten r={72} />
      </Kachel>

      <Kachel spalte={1} zeile={1} ab={2.7} etikett="Lidrand pflegen" unterzeile="täglich mit Wärme">
        <rect x="-74" y="-60" width="148" height="44" rx="14" {...KONTUR} fill={F.petrolHell} />
        <g fill="none" stroke={F.kupferHell} strokeWidth="4" strokeLinecap="round">
          {[-40, 0, 40].map((x) => (
            <path key={x} d={`M${x} -66 q-6 -8 0 -16`} />
          ))}
        </g>
        <path d="M-78 30 Q0 -6 78 30" {...KONTUR} strokeWidth="6" />
        <g stroke={F.linie} strokeWidth="4" strokeLinecap="round">
          <path d="M-50 22 L-58 44 M-16 14 L-18 38 M16 14 L18 38 M50 22 L58 44" />
        </g>
      </Kachel>
    </Zeichnung>
  );
}
