import { Etikett, F, Folge, KONTUR, Unterzeile, Zeichnung } from './bausteine';

/** Rechter Fuß von oben, Zehen oben, Nullpunkt am Ansatz der zweiten Zehe. */
function Fuss({ dick }: { dick: boolean }) {
  const farbe = dick ? F.kupfer : F.petrolHell;
  return (
    <g transform={dick ? 'scale(1.16 1.04)' : undefined}>
      {dick ? (
        // Kastenzehen: dick und eckig
        <g {...KONTUR} strokeWidth="3.5" fill={farbe}>
          <rect x="-68" y="-52" width="46" height="64" rx="14" />
          <rect x="-22" y="-56" width="32" height="64" rx="10" />
          <rect x="10" y="-48" width="28" height="56" rx="10" />
          <rect x="38" y="-38" width="26" height="48" rx="10" />
          <rect x="62" y="-22" width="24" height="40" rx="10" />
        </g>
      ) : (
        <g {...KONTUR} strokeWidth="3.5" fill={farbe}>
          <ellipse cx="-44" cy="-20" rx="21" ry="32" />
          <ellipse cx="-6" cy="-30" rx="14" ry="26" />
          <ellipse cx="23" cy="-24" rx="13" ry="23" />
          <ellipse cx="48" cy="-12" rx="12" ry="20" />
          <ellipse cx="69" cy="4" rx="11" ry="17" />
        </g>
      )}
      <path d="M-70 4 C-76 60 -62 120 -46 180 L52 180 C70 120 90 70 84 16 C78 -4 -62 -10 -70 4 Z" fill={farbe} />
      <path d="M-46 180 C-62 120 -76 60 -70 4 C-62 -10 78 -4 84 16 C90 70 70 120 52 180" {...KONTUR} strokeWidth="3.5" />
    </g>
  );
}

/** Fingerkuppe von oben um (0, 0). */
function Finger() {
  return <ellipse cx="0" cy="0" rx="16" ry="30" fill={F.creme} stroke={F.linie} strokeWidth="3" />;
}

/** Stemmer-Zeichen: Hautfalte über der zweiten Zehe, gesund abhebbar, beim Lymphödem nicht. */
export default function LipoedemLymphoedemStemmer() {
  return (
    <Zeichnung titel="Zwei Füße von oben. Daumen und Zeigefinger greifen die Haut über dem Ansatz der zweiten Zehe. Links, beim gesunden Fuß und auch beim Lipödem, lässt sich eine Hautfalte abheben. Rechts beim Lymphödem sind Fuß und Zehen dick, die Haut ist fest und lässt sich nicht abheben">
      <Etikett x={360} y={66} anker="middle">
        Hautfalte über der zweiten Zehe
      </Etikett>
      <Unterzeile x={360} y={98} anker="middle">
        Stemmer-Zeichen
      </Unterzeile>

      {/* links: gesund, die Falte hebt sich */}
      <g transform="translate(190 262) scale(1.3)">
        <Fuss dick={false} />
        <Folge ab={1.6}>
          <rect x="-14" y="2" width="16" height="44" rx="8" fill={F.petrol} stroke={F.linie} strokeWidth="3" />
          <path d="M-6 10 L-6 38" stroke={F.leise} strokeWidth="2" strokeLinecap="round" />
        </Folge>
        <g className="lipoedem-lymphoedem-stemmer-finger-links">
          <g transform="translate(-32 24)">
            <Finger />
          </g>
        </g>
        <g className="lipoedem-lymphoedem-stemmer-finger-rechts">
          <g transform="translate(20 24)">
            <Finger />
          </g>
        </g>
      </g>

      {/* rechts: Lymphödem, die Haut ist zu fest */}
      <g transform="translate(530 262) scale(1.3)">
        <Fuss dick />
        <g className="lipoedem-lymphoedem-stemmer-finger-links">
          <g transform="translate(-30 26)">
            <Finger />
          </g>
        </g>
        <g className="lipoedem-lymphoedem-stemmer-finger-rechts">
          <g transform="translate(22 26)">
            <Finger />
          </g>
        </g>
      </g>

      <Etikett x={190} y={566} anker="middle">
        Falte hebt sich
      </Etikett>
      <Unterzeile x={190} y={598} anker="middle">
        gesund oder Lipödem
      </Unterzeile>
      <Etikett x={530} y={566} anker="middle" farbe={F.kupferHell}>
        Falte hebt sich nicht
      </Etikett>
      <Unterzeile x={530} y={598} anker="middle">
        Hinweis auf Lymphödem
      </Unterzeile>
    </Zeichnung>
  );
}
