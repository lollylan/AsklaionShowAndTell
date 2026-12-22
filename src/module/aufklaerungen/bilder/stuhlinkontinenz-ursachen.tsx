import { F, Pfeil, Zeichnung } from './bausteine';
import { Kachel } from './kacheln-teile';

/** Wassertropfen um (x, y). */
function Tropfen({ x, y, r }: { x: number; y: number; r: number }) {
  return (
    <path
      d={`M${x} ${y - r * 2.2} C${x} ${y - r * 2.2} ${x - r} ${y - r * 0.7} ${x - r} ${y} A${r} ${r} 0 0 0 ${x + r} ${y} C${x + r} ${y - r * 0.7} ${x} ${y - r * 2.2} ${x} ${y - r * 2.2} Z`}
      fill={F.kupferHell}
      stroke={F.linie}
      strokeWidth="3"
      strokeLinejoin="round"
    />
  );
}

/** Vier häufige Gründe für ungewollten Stuhlabgang. */
export default function StuhlinkontinenzUrsachen() {
  return (
    <Zeichnung titel="Vier Kacheln mit häufigen Ursachen: dünner Stuhl bei Durchfall oder Reizdarm; Verstopfung, bei der dünner Stuhl am harten vorbeiläuft; ein geschwächter Schließmuskel nach Geburt, Operation oder im Alter; gestörte Nerven, etwa bei Diabetes oder nach Schlaganfall">
      <Kachel spalte={0} zeile={0} ab={0.5} etikett="Dünner Stuhl" unterzeile="Durchfall, Reizdarm">
        <Tropfen x={-44} y={20} r={20} />
        <Tropfen x={6} y={-6} r={26} />
        <Tropfen x={52} y={30} r={16} />
      </Kachel>

      {/* harter Stuhl staut sich, dünner läuft vorbei */}
      <Kachel spalte={1} zeile={0} ab={1.2} etikett="Verstopfung" unterzeile="Dünnes läuft vorbei">
        <rect x="-46" y="-80" width="92" height="150" fill={F.petrol} />
        <path d="M-46 -80 L-46 70 M46 -80 L46 70" fill="none" stroke={F.linie} strokeWidth="4" strokeLinecap="round" />
        <ellipse cx="0" cy="-10" rx="32" ry="44" fill={F.kupfer} stroke={F.linie} strokeWidth="3" />
        <Pfeil d="M-39 -70 L-39 60" farbe={F.kupferHell} breite={4} />
        <Pfeil d="M39 -70 L39 60" farbe={F.kupferHell} breite={4} />
      </Kachel>

      {/* Schließmuskel als Ring mit Lücke */}
      <Kachel spalte={0} zeile={1} ab={1.9} etikett="Muskel geschwächt" unterzeile="Geburt, Operation, Alter">
        <circle cx="0" cy="-4" r="52" fill="none" stroke={F.petrolHell} strokeWidth="22" />
        <path d="M-37 -41 A52 52 0 0 1 37 -41" fill="none" stroke={F.kupfer} strokeWidth="22" strokeDasharray="7 9" />
        <circle cx="0" cy="-4" r="63" fill="none" stroke={F.linie} strokeWidth="3" />
        <circle cx="0" cy="-4" r="41" fill="none" stroke={F.linie} strokeWidth="3" />
      </Kachel>

      {/* unterbrochene Nervenbahn */}
      <Kachel spalte={1} zeile={1} ab={2.6} etikett="Nerven gestört" unterzeile="Diabetes, Schlaganfall">
        <path d="M-86 30 C-60 -30 -40 30 -18 -4" fill="none" stroke={F.creme} strokeWidth="6" strokeLinecap="round" />
        <path d="M18 -4 C40 -40 60 20 86 -34" fill="none" stroke={F.creme} strokeWidth="6" strokeLinecap="round" />
        <path d="M-12 -20 L12 12 M12 -20 L-12 12" fill="none" stroke={F.kupfer} strokeWidth="7" strokeLinecap="round" />
      </Kachel>
    </Zeichnung>
  );
}
