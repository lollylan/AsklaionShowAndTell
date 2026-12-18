import { F, KONTUR, Zeichnung } from './bausteine';
import { Kachel } from './kacheln-teile';

/** Vier Anzeichen einer Essstörung; dass Gewicht den Selbstwert bestimmt, ist hervorgehoben. */
export default function EssstoerungenAnzeichen() {
  return (
    <Zeichnung titel="Vier Kacheln: Kontrolle, Kalorien zählen; Heimlichkeit, isst ungern mit anderen; viel Sport, auch wenn der Körper schwach ist; hervorgehoben: die Waage bestimmt den Selbstwert">
      {/* Kontrolle: Zettel mit Zahlen */}
      <Kachel spalte={0} zeile={0} ab={0.6} etikett="Kontrolle" unterzeile="Kalorien zählen">
        <rect x="-50" y="-70" width="100" height="136" rx="8" {...KONTUR} fill={F.petrol} />
        <path d="M-32 -42 L20 -42 M-32 -16 L28 -16 M-32 10 L14 10 M-32 36 L24 36" stroke={F.leise} strokeWidth="4" strokeLinecap="round" />
        <path d="M44 -60 L72 -88 L84 -76 L56 -48 L40 -44 Z" {...KONTUR} strokeWidth="3" fill={F.kupferHell} />
      </Kachel>

      {/* Heimlichkeit: Teller allein, Person abgewandt */}
      <Kachel spalte={1} zeile={0} ab={1.3} etikett="Heimlichkeit" unterzeile="isst ungern mit anderen">
        <ellipse cx="-30" cy="40" rx="52" ry="18" fill={F.creme} stroke={F.linie} strokeWidth="4" />
        <path d="M-92 66 L40 66" stroke={F.leise} strokeWidth="4" strokeLinecap="round" />
        <circle cx="62" cy="-38" r="22" fill={F.petrol} stroke={F.linie} strokeWidth="4" />
        <path d="M32 66 L32 10 Q32 -12 62 -12 Q92 -12 92 10 L92 66" {...KONTUR} fill={F.petrol} />
      </Kachel>

      {/* viel Sport: Laufschuh */}
      <Kachel spalte={0} zeile={1} ab={2.0} etikett="viel Sport" unterzeile="auch wenn schwach">
        <path d="M-80 30 L-80 -10 Q-80 -24 -66 -24 L-30 -24 Q-14 0 20 4 L64 12 Q86 16 86 36 L86 44 L-80 44 Z" {...KONTUR} fill={F.petrol} />
        <path d="M-80 44 L86 44 L86 54 Q86 60 78 60 L-74 60 Q-80 60 -80 54 Z" fill={F.creme} stroke={F.linie} strokeWidth="4" strokeLinejoin="round" />
        <path d="M-40 -14 L-28 -2 M-26 -18 L-14 -6 M-12 -10 L0 2" stroke={F.leise} strokeWidth="3" strokeLinecap="round" />
        <path d="M-110 -44 L-80 -44 M-118 -20 L-94 -20 M-112 4 L-92 4" stroke={F.leise} strokeWidth="4" strokeLinecap="round" />
      </Kachel>

      {/* Selbstwert hängt an der Waage */}
      <Kachel spalte={1} zeile={1} ab={2.7} warnung etikett="Selbstwert" unterzeile="hängt an der Waage">
        <path d="M-74 60 L-60 -40 L60 -40 L74 60 Z" {...KONTUR} fill={F.petrol} />
        <path d="M-30 -14 A30 30 0 0 1 30 -14" fill="none" stroke={F.linie} strokeWidth="4" />
        <path d="M0 -14 L16 -34" stroke={F.kupfer} strokeWidth="5" strokeLinecap="round" />
        <path d="M-40 30 L40 30" stroke={F.leise} strokeWidth="4" strokeLinecap="round" />
      </Kachel>
    </Zeichnung>
  );
}
