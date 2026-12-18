import { Etikett, F, Folge, Unterzeile, Zeichnung, Zeiger } from './bausteine';
import { FussSeite } from './seele-sprunggelenk-teile';

/** Orthese am Knöchel, mit der man gehen darf, meist etwa sechs Wochen getragen. */
export default function UmknickenBehandlung() {
  return (
    <Zeichnung titel="Fuß von außen mit einer Orthese, die den Knöchel seitlich stützt; Gehen ist erlaubt. Darunter sechs Felder für sechs Wochen, die sich nacheinander füllen: etwa sechs Wochen tragen">
      <g transform="translate(220 300)">
        <FussSeite />
        {/* Orthese: seitliche Schale mit Gurten */}
        <path d="M-70 -190 L28 -190 L32 30 Q30 56 -10 60 L-60 60 Q-80 40 -74 0 Z" fill={F.creme} opacity="0.9" stroke={F.linie} strokeWidth="4" strokeLinejoin="round" />
        <rect x="-82" y="-160" width="124" height="20" rx="8" fill={F.kupferHell} stroke={F.linie} strokeWidth="3" />
        <rect x="-82" y="-90" width="124" height="20" rx="8" fill={F.kupferHell} stroke={F.linie} strokeWidth="3" />
      </g>

      <Zeiger von={[440, 180]} nach={[250, 190]} />
      <Etikett x={450} y={176}>
        Orthese
      </Etikett>
      <Unterzeile x={450} y={208}>
        stützt seitlich
      </Unterzeile>
      <Etikett x={450} y={300}>
        Gehen erlaubt
      </Etikett>
      <Unterzeile x={450} y={332}>
        so weit es geht
      </Unterzeile>

      {[0, 1, 2, 3, 4, 5].map((i) => {
        const x = 90 + i * 92;
        return (
          <g key={i}>
            <rect x={x} y="480" width="80" height="70" rx="12" fill={F.petrolDunkel} stroke={F.leise} strokeWidth="2" />
            <Folge ab={0.8 + i * 0.6}>
              <rect x={x} y="480" width="80" height="70" rx="12" fill={F.petrol} stroke={F.linie} strokeWidth="3" />
            </Folge>
            <text x={x + 40} y="526" textAnchor="middle" fontSize="28" fontWeight="700" fill={F.linie}>
              {i + 1}
            </text>
          </g>
        );
      })}
      <Etikett x={360} y={614} anker="middle">
        etwa 6 Wochen
      </Etikett>
    </Zeichnung>
  );
}
