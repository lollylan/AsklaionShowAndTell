import { F, KONTUR, Zeichnung } from './bausteine';
import { Kachel } from './kacheln-teile';

/** Häufige Auslöser eines Ohrgeräuschs; Lärm als häufigster ist hervorgehoben. */
export default function TinnitusHoersturzUrsachen() {
  return (
    <Zeichnung titel="Vier Kacheln: hervorgehoben Lärm als häufiger Auslöser; ein nachlassendes Gehör im Alter; Stress und wenig Schlaf; seltener Ohrenschmalz oder Verspannungen im Nacken">
      {/* Lärm: Lautsprecher mit Schallwellen */}
      <Kachel spalte={0} zeile={0} ab={0.6} warnung etikett="Lärm" unterzeile="Konzert, Maschinen">
        <path d="M-70 -24 L-44 -24 L-6 -58 L-6 58 L-44 24 L-70 24 Z" {...KONTUR} fill={F.petrol} />
        <path d="M14 -26 Q30 0 14 26" fill="none" stroke={F.kupfer} strokeWidth="6" strokeLinecap="round" />
        <path d="M34 -46 Q60 0 34 46" fill="none" stroke={F.kupfer} strokeWidth="6" strokeLinecap="round" />
        <path d="M54 -66 Q90 0 54 66" fill="none" stroke={F.kupferHell} strokeWidth="5" strokeLinecap="round" />
      </Kachel>

      {/* nachlassendes Gehör: Ohr, Wellen werden schwächer */}
      <Kachel spalte={1} zeile={0} ab={1.3} etikett="Gehör lässt nach" unterzeile="oft im Alter">
        <path
          d="M10 -60 C-30 -74 -64 -40 -60 0 C-58 24 -44 36 -40 56 C-36 72 -16 76 -6 62 C2 50 -10 40 0 26 C14 8 40 -6 40 -26 C40 -46 28 -56 10 -60 Z"
          {...KONTUR}
          fill={F.creme}
        />
        <path d="M-6 -36 C-30 -36 -36 -6 -20 10" fill="none" stroke={F.leise} strokeWidth="4" strokeLinecap="round" />
        <path d="M60 -30 Q72 0 60 30" fill="none" stroke={F.leise} strokeWidth="5" strokeLinecap="round" />
        <path d="M80 -44 Q98 0 80 44" fill="none" stroke={F.leise} strokeWidth="4" strokeLinecap="round" opacity="0.5" />
      </Kachel>

      {/* Stress und wenig Schlaf: Mond mit Blitz */}
      <Kachel spalte={0} zeile={1} ab={2.0} etikett="Stress" unterzeile="und wenig Schlaf">
        <path d="M-20 -64 A56 56 0 1 0 30 30 A44 44 0 1 1 -20 -64 Z" {...KONTUR} fill={F.petrolHell} />
        <path d="M44 -60 L20 -6 L46 -6 L24 50" fill="none" stroke={F.kupfer} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
      </Kachel>

      {/* seltener: Gehörgang mit Pfropf */}
      <Kachel spalte={1} zeile={1} ab={2.7} etikett="seltener" unterzeile="Ohrenschmalz, Nacken">
        <rect x="-80" y="-26" width="160" height="52" rx="10" fill={F.petrolDunkel} />
        <path d="M-80 -26 L80 -26 M-80 26 L80 26" {...KONTUR} />
        <ellipse cx="10" cy="0" rx="30" ry="20" fill={F.kupfer} stroke={F.linie} strokeWidth="3" />
        <ellipse cx="80" cy="0" rx="6" ry="30" fill={F.petrolHell} stroke={F.linie} strokeWidth="3" />
      </Kachel>
    </Zeichnung>
  );
}
