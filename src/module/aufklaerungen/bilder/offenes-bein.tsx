import { Etikett, F, Folge, KONTUR, Unterzeile, Zeichnung, Zeiger } from './bausteine';
import { BEIN_RAND } from './kompression';

// Unterschenkel von der Seite mit offenem Bein: Krampfader, geschwollener Knöchel mit brauner,
// harter Haut und darin die Wunde. In Bewegung erscheinen die Vorboten nacheinander, zuletzt die Wunde.

export default function OffenesBein() {
  return (
    <Zeichnung titel="Unterschenkel von der Seite: eine geschlängelte Krampfader, am Knöchel braune, harte Haut und darin eine offene Wunde, die über Wochen nicht zuheilt.">
      <defs>
        <clipPath id="offenes-bein-rand">
          <path d={`${BEIN_RAND} Z`} />
        </clipPath>
      </defs>
      <path d={`${BEIN_RAND} Z`} fill={F.petrol} />

      <Folge ab={0.6}>
        <path d="M236 130 q-22 34 -2 66 t2 64 q-22 30 -6 60 t12 70" fill="none" stroke={F.petrolHell} strokeWidth="10" strokeLinecap="round" />
      </Folge>
      <Folge ab={1.8} von={0}>
        <g clipPath="url(#offenes-bein-rand)">
          <ellipse cx="250" cy="462" rx="58" ry="78" fill={F.kupfer} fillOpacity="0.55" />
        </g>
      </Folge>
      <path d={BEIN_RAND} {...KONTUR} />
      <Folge ab={3} von={0}>
        <ellipse cx="252" cy="470" rx="28" ry="22" fill={F.tief} stroke={F.kupferHell} strokeWidth="5" />
      </Folge>

      <Etikett x={390} y={170}>
        Krampfadern
      </Etikett>
      <Unterzeile x={390} y={202}>
        das Blut staut sich
      </Unterzeile>
      <Zeiger von={[380, 162]} nach={[240, 230]} />

      <Etikett x={390} y={330}>
        Braune, harte Haut
      </Etikett>
      <Unterzeile x={390} y={362}>
        Knöchel geschwollen
      </Unterzeile>
      <Zeiger von={[380, 322]} nach={[286, 418]} />

      <Etikett x={390} y={470} farbe={F.kupferHell}>
        Offene Wunde
      </Etikett>
      <Unterzeile x={390} y={502}>
        heilt über Wochen nicht
      </Unterzeile>
      <Zeiger von={[380, 464]} nach={[284, 470]} />

      <Etikett x={40} y={62}>
        Offenes Bein
      </Etikett>
    </Zeichnung>
  );
}
