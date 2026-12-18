import { Etikett, F, Folge, KONTUR, Unterzeile, Zeichnung } from './bausteine';
import { Verboten } from './kacheln-teile';

const MILZ =
  'M-90 10 C-100 -50 -30 -80 30 -70 C90 -60 115 -10 100 40 C88 78 40 85 0 70 C-20 62 -25 45 -45 45 C-65 45 -85 45 -90 10 Z';

const WOCHE_X = [80, 230, 380, 530];

/** Die vergrößerte Milz kann reißen: drei bis vier Wochen kein Kontaktsport, kein Kraftsport, nichts Schweres heben. */
export default function PfeifferschesDruesenfieberSport() {
  return (
    <Zeichnung titel="Oben die vergrößerte Milz unter den Rippen: Ein Stoß kann sie reißen lassen. In der Mitte durchgestrichen: Ballsport, Hanteln und schweres Heben. Unten vier Wochen als Balken: mindestens drei, besser vier Wochen Pause">
      {/* vergrößerte Milz unter Rippen */}
      <g transform="translate(190 160)">
        <g className="pfeiffersches-druesenfieber-sport-milz-form">
          <path d={MILZ} fill={F.kupfer} stroke={F.linie} strokeWidth="5" />
        </g>
        <g fill="none" stroke={F.leise} strokeWidth="8" strokeLinecap="round" opacity="0.6">
          <path d="M-130 -80 C-40 -100 60 -90 140 -40" />
          <path d="M-136 -16 C-40 -36 50 -30 120 6" />
        </g>
      </g>
      <Etikett x={360} y={140} farbe={F.kupferHell}>
        Milz vergrößert
      </Etikett>
      <Unterzeile x={360} y={174}>
        ein Stoß kann sie
      </Unterzeile>
      <Unterzeile x={360} y={202}>
        reißen lassen
      </Unterzeile>

      {/* Ball */}
      <Folge ab={0.8}>
        <g transform="translate(140 370)">
          <circle r="44" fill={F.petrolHell} stroke={F.linie} strokeWidth="4" />
          <path d="M-44 0 Q0 -24 44 0 M0 -44 Q-22 0 0 44" fill="none" stroke={F.linie} strokeWidth="3" />
          <Verboten r={60} />
        </g>
      </Folge>
      {/* Hantel */}
      <Folge ab={1.2}>
        <g transform="translate(360 370)">
          <path d="M-40 0 L40 0" {...KONTUR} strokeWidth="8" />
          <rect x="-56" y="-26" width="16" height="52" rx="4" fill={F.petrol} stroke={F.linie} strokeWidth="3" />
          <rect x="40" y="-26" width="16" height="52" rx="4" fill={F.petrol} stroke={F.linie} strokeWidth="3" />
          <Verboten r={60} />
        </g>
      </Folge>
      {/* schwere Kiste */}
      <Folge ab={1.6}>
        <g transform="translate(580 370)">
          <rect x="-38" y="-30" width="76" height="60" rx="4" fill={F.petrol} stroke={F.linie} strokeWidth="4" />
          <path d="M-38 -12 L38 -12" stroke={F.linie} strokeWidth="3" />
          <Verboten r={60} />
        </g>
      </Folge>
      <Unterzeile x={140} y={468} anker="middle">
        Kontaktsport
      </Unterzeile>
      <Unterzeile x={360} y={468} anker="middle">
        Kraftsport
      </Unterzeile>
      <Unterzeile x={580} y={468} anker="middle">
        schwer heben
      </Unterzeile>

      {/* vier Wochen */}
      {WOCHE_X.map((x, i) => (
        <Folge key={x} ab={2.4 + i * 0.5}>
          <rect x={x} y="530" width="130" height="48" rx="8" fill={i < 3 ? F.kupfer : F.kupferHell} stroke={F.linie} strokeWidth="3" />
        </Folge>
      ))}
      <Etikett x={360} y={630} anker="middle">
        mindestens 3, besser 4 Wochen
      </Etikett>
    </Zeichnung>
  );
}
