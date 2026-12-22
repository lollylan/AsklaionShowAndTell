import { F, Zeichnung } from './bausteine';
import { Kachel, Verboten } from './kacheln-teile';
import { Hemd } from './haut-ausschlag-teile';

/** Akne inversa, selbst tun: Rauchstopp, Gewicht, lockere Kleidung ohne Nassrasur, Knoten nicht ausdrücken. */
export default function AcneInversaSelbst() {
  return (
    <Zeichnung titel="Vier Kacheln: mit dem Rauchen aufhören; bei Übergewicht abnehmen; lockere Kleidung tragen und nicht nass rasieren; hervorgehoben: Knoten nicht ausdrücken oder aufstechen">
      <Kachel spalte={0} zeile={0} ab={0.5} etikett="Rauchstopp" unterzeile="wichtigster Verstärker">
        <rect x="-56" y="-10" width="84" height="22" fill={F.creme} stroke={F.linie} strokeWidth="3" />
        <rect x="28" y="-10" width="28" height="22" fill={F.kupferHell} stroke={F.linie} strokeWidth="3" />
        <path d="M-64 -22 q-10 -12 0 -24 q10 -12 0 -24" fill="none" stroke={F.leise} strokeWidth="4" strokeLinecap="round" />
        <Verboten r={74} />
      </Kachel>

      <Kachel spalte={1} zeile={0} ab={1.2} etikett="Abnehmen" unterzeile="weniger Reibung">
        <rect x="-62" y="-40" width="124" height="100" rx="18" fill={F.petrolHell} stroke={F.linie} strokeWidth="4" />
        <path d="M-36 -2 A36 36 0 0 1 36 -2 Z" fill={F.creme} stroke={F.linie} strokeWidth="3" strokeLinejoin="round" />
        <path d="M0 -4 L-16 -26" stroke={F.kupfer} strokeWidth="5" strokeLinecap="round" />
      </Kachel>

      <Kachel spalte={0} zeile={1} ab={1.9} etikett="Locker kleiden" unterzeile="nicht nass rasieren">
        <Hemd />
      </Kachel>

      <Kachel spalte={1} zeile={1} ab={2.6} warnung etikett="Nicht drücken" unterzeile="nicht aufstechen">
        <path d="M-70 40 Q-30 36 -24 10 Q0 -34 24 10 Q30 36 70 40" fill={F.petrolHell} stroke={F.linie} strokeWidth="4" strokeLinejoin="round" />
        <circle cx="0" cy="6" r="13" fill={F.kupfer} />
        <path d="M-66 -30 L-34 -8 M66 -30 L34 -8" stroke={F.kupferHell} strokeWidth="6" strokeLinecap="round" />
        <Verboten r={74} />
      </Kachel>
    </Zeichnung>
  );
}
