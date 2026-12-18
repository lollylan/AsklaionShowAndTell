import { F, KONTUR, Zeichnung } from './bausteine';
import { Kachel } from './kacheln-teile';
import { Kapsel } from './nerven-teile';

/** Behandlung der Gesichtslähmung: früh Kortison, Auge schützen, Geduld. */
export default function FazialispareseBehandlung() {
  return (
    <Zeichnung titel="Vier Kacheln: hervorgehoben Kortison früh beginnen, zehn Tage lang; tagsüber Tränenersatz-Tropfen ins Auge; nachts Augensalbe und Uhrglasverband; die Erholung dauert Wochen bis Monate">
      <Kachel spalte={0} zeile={0} ab={0.6} warnung etikett="Kortison" unterzeile="früh, zehn Tage">
        <g transform="translate(-34 -6)">
          <Kapsel />
        </g>
        <g transform="translate(40 24)">
          <Kapsel drehung={20} />
        </g>
      </Kachel>

      <Kachel spalte={1} zeile={0} ab={1.3} etikett="Tränenersatz" unterzeile="tagsüber Tropfen">
        {/* Tropfflasche über einem Auge */}
        <path d="M-14 -84 L14 -84 L10 -66 L24 -58 L24 -22 L-24 -22 L-24 -58 L-10 -66 Z" {...KONTUR} strokeWidth="3" fill={F.petrolHell} />
        <path d="M0 -12 C0 -12 -8 -2 -8 3 A8 8 0 0 0 8 3 C8 -2 0 -12 0 -12 Z" fill={F.creme} stroke={F.linie} strokeWidth="2" />
        <path d="M-56 44 Q0 6 56 44 Q0 70 -56 44 Z" {...KONTUR} strokeWidth="3" fill={F.creme} />
        <circle cx="0" cy="42" r="13" fill={F.tief} />
      </Kachel>

      <Kachel spalte={0} zeile={1} ab={2.0} etikett="Uhrglasverband" unterzeile="nachts mit Salbe">
        {/* geschlossenes Auge unter durchsichtiger Kuppel, Pflasterrand */}
        <path d="M-70 10 A70 62 0 0 1 70 10" fill={F.petrolHell} fillOpacity="0.35" stroke={F.linie} strokeWidth="4" />
        <path d="M-82 10 L82 10 L82 30 L-82 30 Z" {...KONTUR} strokeWidth="3" fill={F.petrol} />
        <path d="M-40 -6 Q0 14 40 -6" fill="none" stroke={F.linie} strokeWidth="4" strokeLinecap="round" />
        <path d="M-50 -40 Q-36 -52 -24 -46" fill="none" stroke={F.creme} strokeWidth="4" strokeLinecap="round" />
        <path d="M-74 -70 L-62 -58 M74 -70 L62 -58" stroke={F.leise} strokeWidth="3" strokeLinecap="round" />
      </Kachel>

      <Kachel spalte={1} zeile={1} ab={2.7} etikett="Erholung" unterzeile="Wochen bis Monate">
        {/* Kalenderblatt mit Aufwärtsbogen */}
        <rect x="-70" y="-70" width="140" height="130" rx="12" {...KONTUR} strokeWidth="3" fill={F.petrol} />
        <path d="M-70 -40 L70 -40" stroke={F.linie} strokeWidth="3" />
        <path d="M-40 -84 L-40 -60 M40 -84 L40 -60" stroke={F.linie} strokeWidth="5" strokeLinecap="round" />
        <path d="M-50 40 Q-10 30 10 6 Q30 -18 52 -22" fill="none" stroke={F.petrolHell} strokeWidth="6" strokeLinecap="round" />
        <circle cx="52" cy="-22" r="8" fill={F.creme} />
      </Kachel>
    </Zeichnung>
  );
}
