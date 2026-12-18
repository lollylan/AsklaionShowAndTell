import { F, KONTUR, Zeichnung } from './bausteine';
import { Kachel, Verboten } from './kacheln-teile';

/** Was Betroffene selbst tun: Rauchstopp, Blutdruck, Kontrollen; hervorgehoben das Warnzeichen. */
export default function BauchaortenaneurysmaSelbst() {
  return (
    <Zeichnung titel="Vier Kacheln: mit dem Rauchen aufhören, das ist das Wichtigste; den Blutdruck gut einstellen; zu jeder Ultraschall-Kontrolle gehen; hervorgehoben: plötzliche stärkste Schmerzen in Bauch oder Rücken, dann sofort 112">
      {/* Rauchstopp: durchgestrichene Zigarette */}
      <Kachel spalte={0} zeile={0} ab={0.6} etikett="Rauchstopp" unterzeile="das Wichtigste">
        <rect x="-62" y="-10" width="104" height="22" rx="4" fill={F.creme} stroke={F.linie} strokeWidth="3" />
        <rect x="42" y="-10" width="22" height="22" rx="3" fill={F.kupferHell} stroke={F.linie} strokeWidth="3" />
        <path d="M54 -22 Q62 -36 52 -48 Q44 -60 54 -72" fill="none" stroke={F.leise} strokeWidth="3" strokeLinecap="round" />
        <Verboten r={70} />
      </Kachel>

      {/* Blutdruck: Messgerät mit Zeiger */}
      <Kachel spalte={1} zeile={0} ab={1.3} etikett="Blutdruck" unterzeile="gut einstellen">
        <circle cx="0" cy="0" r="62" {...KONTUR} fill={F.petrol} />
        <path d="M-44 0 A44 44 0 0 1 44 0" fill="none" stroke={F.leise} strokeWidth="4" strokeDasharray="4 10" />
        <path d="M0 0 L-26 -32" stroke={F.linie} strokeWidth="5" strokeLinecap="round" />
        <circle cx="0" cy="0" r="8" fill={F.linie} />
        <path d="M-30 30 L30 30" stroke={F.petrolHell} strokeWidth="10" strokeLinecap="round" />
      </Kachel>

      {/* Kontrollen: Schallkopf auf dem Bauch */}
      <Kachel spalte={0} zeile={1} ab={2.0} etikett="Kontrollen" unterzeile="Ultraschall-Termine">
        <path d="M-80 60 C-60 10 60 10 80 60" {...KONTUR} fill={F.petrol} />
        <g transform="translate(0 -20)">
          <rect x="-16" y="-54" width="32" height="60" rx="8" fill={F.leise} stroke={F.linie} strokeWidth="3" />
          <rect x="-24" y="4" width="48" height="20" rx="6" fill={F.petrolHell} stroke={F.linie} strokeWidth="3" />
        </g>
      </Kachel>

      {/* Warnzeichen: plötzlicher Schmerz im Bauch und Rücken */}
      <Kachel spalte={1} zeile={1} ab={2.7} warnung etikett="Plötzlich Schmerz" unterzeile="Bauch oder Rücken: 112">
        <path d="M-54 -70 Q0 -82 54 -70 L50 64 L-50 64 Z" {...KONTUR} fill={F.petrol} />
        <path d="M6 -46 L-16 0 L6 0 L-12 48 L26 -8 L4 -8 L20 -46 Z" fill={F.kupfer} stroke={F.kupferHell} strokeWidth="3" strokeLinejoin="round" />
      </Kachel>
    </Zeichnung>
  );
}
