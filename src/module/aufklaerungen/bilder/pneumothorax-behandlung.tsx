import { Etikett, F, Fluss, KONTUR, Unterzeile, Zeichnung, Zeiger } from './bausteine';
import { Brustkorb, KleineLunge, LUNGE_R } from './pneumothorax';

/** Drainage: ein dünner Schlauch leitet die Luft aus dem Spalt, die Lunge dehnt sich wieder aus. */
export default function PneumothoraxBehandlung() {
  return (
    <Zeichnung titel="Brustkorb von vorn mit einem dünnen Schlauch, der zwischen den Rippen in den Spalt neben der zusammengefallenen Lunge führt und außen in einem Sammelgefäß endet: Die Luft entweicht durch den Schlauch, die Lunge dehnt sich aus und legt sich wieder an die Brustwand">
      <g transform="translate(16 -24) scale(0.9)">
        <Brustkorb
          rechts={
            <>
              <path d={LUNGE_R} fill={F.tief} stroke={F.linie} strokeWidth="3" strokeLinejoin="round" />
              <KleineLunge anteil={0.86} von={0.52} farbe={F.petrolHell} />
            </>
          }
        />
      </g>

      {/* Schlauch aus dem Spalt nach außen ins Sammelgefäß */}
      <path d="M490 330 L582 330 C616 330 628 348 628 380 L628 566" {...KONTUR} strokeWidth="12" />
      <path d="M490 330 L582 330 C616 330 628 348 628 380 L628 566" {...KONTUR} stroke={F.petrolDunkel} strokeWidth="6" />
      <Fluss d="M492 330 L582 330 C616 330 628 348 628 380 L628 560" farbe={F.kupferHell} breite={6} dauer={1.2} />

      {/* Sammelgefäß mit Wasserschloss */}
      <rect x="586" y="520" width="92" height="120" rx="10" fill={F.tief} stroke={F.linie} strokeWidth="4" />
      <path d="M590 590 L674 590 L674 630 Q674 636 668 636 L596 636 Q590 636 590 630 Z" fill={F.petrolHell} />
      <circle cx="616" cy="610" r="6" {...KONTUR} strokeWidth="3" />
      <circle cx="642" cy="600" r="4" {...KONTUR} strokeWidth="3" />

      <Etikett x={700} y={292} anker="end">
        Drainage
      </Etikett>

      <Zeiger von={[190, 560]} nach={[444, 420]} />
      <Etikett x={40} y={592}>
        Lunge legt sich wieder an
      </Etikett>
      <Unterzeile x={40} y={624}>
        die Luft entweicht durch den Schlauch
      </Unterzeile>

      <Unterzeile x={40} y={690}>
        Kleiner Kollaps: oft reicht Beobachten
      </Unterzeile>
    </Zeichnung>
  );
}
