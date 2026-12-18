import { Etikett, F, Unterzeile, Zeichnung } from './bausteine';
import { Herz, Kreislauf, RING } from './seele-sprunggelenk-teile';

/** Teufelskreis der Angst auf einem Ring; zuletzt erscheint in der Mitte der Ausweg: Das ist Angst, keine Gefahr. */
export default function PanikattackenTeufelskreis() {
  return (
    <Zeichnung titel="Teufelskreis der Angst mit vier Stationen im Uhrzeigersinn: das Herz klopft, der Gedanke an Gefahr, die Angst steigt, Stresshormone lassen das Herz noch schneller schlagen; in der Mitte der Ausweg: Das ist Angst, keine Gefahr">
      <Kreislauf
        stationen={[
          { etikett: 'Herz klopft', zeichen: <Herz /> },
          {
            etikett: 'Gedanke: Gefahr!',
            zeichen: (
              <g>
                <ellipse cx="6" cy="-8" rx="32" ry="24" fill={F.creme} />
                <circle cx="-22" cy="22" r="7" fill={F.creme} />
                <circle cx="-32" cy="34" r="4" fill={F.creme} />
                <line x1="6" y1="-22" x2="6" y2="-4" stroke={F.kupfer} strokeWidth="6" strokeLinecap="round" />
                <circle cx="6" cy="7" r="4" fill={F.kupfer} />
              </g>
            ),
          },
          {
            etikett: 'Angst steigt',
            wichtig: true,
            zeichen: (
              <g>
                <rect x="-30" y="8" width="14" height="18" rx="3" fill={F.leise} />
                <rect x="-8" y="-8" width="14" height="34" rx="3" fill={F.kupferHell} />
                <rect x="14" y="-26" width="14" height="52" rx="3" fill={F.kupfer} />
              </g>
            ),
          },
          {
            etikett: 'Stresshormone',
            zeichen: (
              <path
                d="M10 -34 L-14 4 L2 4 L-8 34 L18 -8 L2 -8 Z"
                fill={F.kupferHell}
                stroke={F.linie}
                strokeWidth="3"
                strokeLinejoin="round"
              />
            ),
          },
        ]}
        mitte={
          <g>
            <rect x={RING.x - 150} y={RING.y - 52} width="300" height="104" rx="52" fill={F.petrol} stroke={F.linie} strokeWidth="4" />
            <Etikett x={RING.x} y={RING.y - 4} anker="middle">
              Das ist Angst
            </Etikett>
            <Unterzeile x={RING.x} y={RING.y + 30} anker="middle" farbe={F.linie}>
              keine Gefahr
            </Unterzeile>
          </g>
        }
      />
    </Zeichnung>
  );
}
