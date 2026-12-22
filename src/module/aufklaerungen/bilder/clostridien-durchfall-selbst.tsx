import { Etikett, F, Fluss, KONTUR, Unterzeile, Zeichnung } from './bausteine';
import { Hand, Handtuch } from './haut-infekte-teile';
import { Haken, Kreuz, Toilette, Waschmaschine, Wasserhahn } from './infekte-darm-keime-teile';

// Oben der Vergleich: Wasser und Seife spülen die Sporen ab, Desinfektionsgel allein lässt sie
// auf der Hand. Unten: Wäsche heiß, eigenes Handtuch, eigene Toilette.

function Spore({ x, y }: { x: number; y: number }) {
  return <ellipse cx={x} cy={y} rx="8" ry="6" fill={F.kupfer} stroke={F.kupferHell} strokeWidth="2" />;
}

export default function ClostridienDurchfallSelbst() {
  return (
    <Zeichnung titel="Die Sporen der Clostridien werden mit Wasser und Seife von den Händen abgespült. Desinfektionsmittel aus Alkohol allein tötet sie nicht, sie bleiben auf der Hand. Außerdem: Wäsche bei mindestens 60 Grad waschen, eigenes Handtuch und möglichst eigene Toilette benutzen.">
      {/* Links: Wasser und Seife */}
      <g transform="translate(196 92)">
        <Wasserhahn />
      </g>
      <path d="M196 96 L196 150" stroke={F.petrolHell} strokeWidth="14" strokeLinecap="round" />
      <Fluss d="M196 96 L196 160" farbe={F.linie} breite={5} dauer={0.7} />
      <g transform="translate(188 204)">
        <Hand />
      </g>
      <g className="clostridien-durchfall-selbst-sporen">
        <Spore x={130} y={300} />
        <Spore x={176} y={316} />
        <Spore x={226} y={304} />
      </g>
      <path d="M100 332 L280 332" stroke={F.leise} strokeWidth="3" strokeLinecap="round" />
      <Haken x={290} y={150} />
      <Etikett x={190} y={376} anker="middle">
        Wasser und Seife
      </Etikett>
      <Unterzeile x={190} y={406} anker="middle">
        spült die Sporen ab
      </Unterzeile>

      {/* Rechts: Desinfektionsgel */}
      <g transform="translate(470 210)">
        <rect x="-30" y="-50" width="60" height="110" rx="12" {...KONTUR} fill={F.petrol} />
        <rect x="-10" y="-74" width="20" height="24" fill={F.leise} stroke={F.linie} strokeWidth="3" />
        <path d="M-26 -80 L18 -80 L18 -70" {...KONTUR} strokeWidth="6" />
        <rect x="-18" y="-20" width="36" height="44" rx="5" fill={F.creme} opacity="0.85" />
      </g>
      <g transform="translate(590 204)">
        <Hand />
      </g>
      <Spore x={572} y={214} />
      <Spore x={606} y={236} />
      <Spore x={584} y={252} />
      <Kreuz x={670} y={150} />
      <Etikett x={540} y={376} anker="middle" farbe={F.kupferHell}>
        Nur Desinfektion
      </Etikett>
      <Unterzeile x={540} y={406} anker="middle">
        Sporen bleiben
      </Unterzeile>

      <path d="M60 446 L660 446" stroke={F.leise} strokeWidth="2" strokeDasharray="5 8" />

      <g transform="translate(130 530) scale(0.62)">
        <Waschmaschine />
      </g>
      <g transform="translate(360 536) scale(0.7)">
        <Handtuch />
      </g>
      <g transform="translate(590 528) scale(0.66)">
        <Toilette />
      </g>
      <Etikett x={130} y={632} anker="middle">
        Wäsche heiß
      </Etikett>
      <Unterzeile x={130} y={662} anker="middle">
        mindestens 60 Grad
      </Unterzeile>
      <Etikett x={360} y={632} anker="middle">
        Handtuch
      </Etikett>
      <Unterzeile x={360} y={662} anker="middle">
        nur das eigene
      </Unterzeile>
      <Etikett x={590} y={632} anker="middle">
        Toilette
      </Etikett>
      <Unterzeile x={590} y={662} anker="middle">
        möglichst eigene
      </Unterzeile>
    </Zeichnung>
  );
}
