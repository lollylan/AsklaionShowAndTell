import { Etikett, F, Zeichnung } from './bausteine';
import { Kreislauf, Mond, RING, Tablette } from './seele-sprunggelenk-teile';

/** Teufelskreis der Gewöhnung: schlecht schlafen, Tablette, Wirkung lässt nach, ohne sie wird es schlechter. */
export default function Medikamentenabhaengigkeit() {
  return (
    <Zeichnung titel="Teufelskreis mit vier Stationen: schlecht schlafen, eine Tablette nehmen, die Wirkung lässt nach, ohne Tablette wird es schlechter – und wieder schlecht schlafen">
      <Kreislauf
        stationen={[
          { etikett: 'Schlecht schlafen', zeichen: <Mond /> },
          { etikett: 'Tablette', zeichen: <Tablette /> },
          {
            etikett: 'Wirkung lässt nach',
            zeichen: (
              <g>
                <rect x="-30" y="-26" width="14" height="52" rx="3" fill={F.petrolHell} />
                <rect x="-8" y="-8" width="14" height="34" rx="3" fill={F.petrolHell} opacity="0.7" />
                <rect x="14" y="8" width="14" height="18" rx="3" fill={F.leise} />
              </g>
            ),
          },
          {
            etikett: 'Ohne: schlechter',
            wichtig: true,
            zeichen: (
              <path
                d="M-36 10 L-24 -14 L-12 14 L0 -20 L12 16 L24 -12 L36 8"
                fill="none"
                stroke={F.kupferHell}
                strokeWidth="6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            ),
          },
        ]}
        mitte={
          <Etikett x={RING.x} y={RING.y + 9} anker="middle" farbe={F.kupferHell}>
            Teufelskreis
          </Etikett>
        }
      />
    </Zeichnung>
  );
}
