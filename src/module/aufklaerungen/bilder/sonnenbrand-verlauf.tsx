import { Etikett, F, KONTUR, Pfeil, Unterzeile, Wachsen, Zeichnung } from './bausteine';

// Verlauf eines Sonnenbrands: Er zeigt sich erst Stunden nach der Sonne, ist nach 12 bis 24
// Stunden am stärksten und klingt über Tage ab. Darunter die drei wichtigsten Maßnahmen.
// In Bewegung zeichnet sich die Kurve von links nach rechts.

const KURVE = 'M70 470 L150 470 C200 470 240 210 290 210 C350 210 420 440 650 460';

export default function SonnenbrandVerlauf() {
  return (
    <Zeichnung titel="Verlauf eines Sonnenbrands: Die Rötung beginnt erst Stunden nach der Sonne, ist nach 12 bis 24 Stunden am stärksten und klingt über Tage ab. Was hilft: Schatten, kühlen, trinken.">
      {/* Achse */}
      <Pfeil d="M60 480 L672 480" farbe={F.leise} breite={3} />
      <circle cx="110" cy="420" r="24" fill={F.kupferHell} />
      <path d="M110 480 L110 492 M290 480 L290 492 M570 480 L570 492" stroke={F.leise} strokeWidth="3" strokeLinecap="round" />

      <Wachsen d={KURVE} farbe={F.kupfer} breite={7} dauer={4} />

      <Etikett x={290} y={150} anker="middle">
        Höhepunkt
      </Etikett>
      <Unterzeile x={290} y={180} anker="middle">
        nach 12 bis 24 Stunden
      </Unterzeile>
      <Etikett x={670} y={250} anker="end">
        klingt langsam ab
      </Etikett>
      <Unterzeile x={670} y={280} anker="end">
        Haut schält sich
      </Unterzeile>

      <Unterzeile x={110} y={520} anker="middle">
        Sonne
      </Unterzeile>
      <Unterzeile x={290} y={520} anker="middle">
        1 Tag
      </Unterzeile>
      <Unterzeile x={570} y={520} anker="middle">
        einige Tage
      </Unterzeile>

      {/* Schatten */}
      <path d="M80 612 A50 50 0 0 1 180 612 Z" {...KONTUR} fill={F.petrolHell} />
      <path d="M130 612 L130 650" {...KONTUR} />
      {/* Kühlen: feuchtes Tuch */}
      <rect x="318" y="578" width="84" height="46" rx="10" {...KONTUR} fill={F.petrolHell} />
      <path d="M334 594 q10 -8 20 0 t20 0 t14 0 M334 608 q10 -8 20 0 t20 0 t14 0" stroke={F.linie} strokeWidth="3" fill="none" strokeLinecap="round" />
      <path d="M340 634 l0 12 M360 636 l0 14 M380 634 l0 12" stroke={F.petrolHell} strokeWidth="5" strokeLinecap="round" />
      {/* Trinken */}
      <path d="M572 598 L608 598 L604 648 L576 648 Z" fill={F.petrolHell} />
      <path d="M566 570 L614 570 L606 650 L574 650 Z" {...KONTUR} />

      <Etikett x={130} y={694} anker="middle">
        Schatten
      </Etikett>
      <Etikett x={360} y={694} anker="middle">
        Kühlen
      </Etikett>
      <Etikett x={590} y={694} anker="middle">
        Trinken
      </Etikett>
    </Zeichnung>
  );
}
