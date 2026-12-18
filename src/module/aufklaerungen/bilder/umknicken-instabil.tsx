import { Etikett, F, Unterzeile, Zeichnung } from './bausteine';
import { Kreislauf, RING } from './seele-sprunggelenk-teile';

/** Kreislauf der Instabilität: Umknicken, Bänder locker, Gespür gestört, Fuß wackelig – Training durchbricht ihn. */
export default function UmknickenInstabil() {
  return (
    <Zeichnung titel="Kreislauf mit vier Stationen: Umknicken, die Bänder bleiben locker, das Gespür des Fußes ist gestört, der Fuß ist wackelig und knickt wieder um. In der Mitte der Ausweg: Training durchbricht den Kreis">
      <Kreislauf
        stationen={[
          {
            etikett: 'Umknicken',
            wichtig: true,
            zeichen: (
              <path d="M10 -34 L-14 4 L2 4 L-8 34 L18 -8 L2 -8 Z" fill={F.kupferHell} stroke={F.linie} strokeWidth="3" strokeLinejoin="round" />
            ),
          },
          {
            etikett: 'Bänder locker',
            zeichen: (
              <g>
                <circle cx="-34" cy="0" r="8" fill={F.linie} />
                <circle cx="34" cy="0" r="8" fill={F.linie} />
                <path d="M-34 0 Q-17 30 0 0 Q17 -30 34 0" fill="none" stroke={F.creme} strokeWidth="8" strokeLinecap="round" />
              </g>
            ),
          },
          {
            etikett: 'Gespür gestört',
            zeichen: (
              <g>
                <path d="M-36 20 L36 -6" stroke={F.petrolHell} strokeWidth="10" strokeLinecap="round" />
                <path d="M-10 34 L0 14 L10 34 Z" fill={F.linie} />
              </g>
            ),
          },
          {
            etikett: 'Fuß wackelig',
            zeichen: (
              <g fill="none" stroke={F.linie} strokeWidth="5" strokeLinecap="round">
                <path d="M-30 -20 Q-38 0 -30 20" />
                <path d="M30 -20 Q38 0 30 20" />
                <path d="M-14 -28 Q-22 0 -14 28" opacity="0.6" />
                <path d="M14 -28 Q22 0 14 28" opacity="0.6" />
              </g>
            ),
          },
        ]}
        mitte={
          <g>
            <rect x={RING.x - 150} y={RING.y - 52} width="300" height="104" rx="52" fill={F.petrol} stroke={F.linie} strokeWidth="4" />
            <Etikett x={RING.x} y={RING.y - 4} anker="middle">
              Training
            </Etikett>
            <Unterzeile x={RING.x} y={RING.y + 30} anker="middle" farbe={F.linie}>
              durchbricht den Kreis
            </Unterzeile>
          </g>
        }
      />
    </Zeichnung>
  );
}
