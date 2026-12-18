import { Etikett, F, Folge, Unterzeile, Zeichnung } from './bausteine';
import { Blitz, Gehirn } from './nerven-teile';

// Fläche des Großhirns aus <Gehirn>, für die Ausbreitung beim generalisierten Anfall.
const GROSSHIRN =
  'M-170 30 C-185 -60 -120 -130 -10 -130 C110 -130 180 -70 175 10 C172 60 140 78 100 78 Q40 72 0 82 Q-70 96 -130 80 C-160 72 -168 60 -170 30 Z';

/** Epileptischer Anfall als Gewitter im Gehirn: fokal in einem Teil, generalisiert im ganzen Gehirn. */
export default function Epilepsie() {
  return (
    <Zeichnung titel="Ein Anfall ist wie ein Gewitter im Gehirn. Links ein fokaler Anfall: Nur ein Teil des Gehirns ist betroffen. Rechts ein generalisierter Anfall: Das ganze Gehirn ist beteiligt">
      <Etikett x={360} y={86} anker="middle">
        Gewitter im Gehirn
      </Etikett>

      <g transform="translate(190 296) scale(0.9)">
        <Gehirn>
          <Folge ab={0.6}>
            <circle className="epilepsie-herd-form" cx="-100" cy="-40" r="52" fill={F.kupfer} opacity="0.75" />
            <g className="epilepsie-blitz" transform="translate(-100 -40)">
              <Blitz />
            </g>
          </Folge>
        </Gehirn>
      </g>

      <g transform="translate(530 296) scale(0.9)">
        <Gehirn>
          <Folge ab={1.8}>
            <path className="epilepsie-ganz-form" d={GROSSHIRN} fill={F.kupfer} opacity="0.7" />
            {[
              [-100, -30],
              [10, -70],
              [100, -10],
              [-20, 30],
            ].map(([x, y]) => (
              <g key={x} className="epilepsie-blitz" transform={`translate(${x} ${y})`}>
                <Blitz />
              </g>
            ))}
          </Folge>
        </Gehirn>
      </g>

      <Folge ab={0.6}>
        <Etikett x={190} y={536} anker="middle">
          Fokal
        </Etikett>
        <Unterzeile x={190} y={570} anker="middle">
          ein Teil des Gehirns
        </Unterzeile>
      </Folge>
      <Folge ab={1.8}>
        <Etikett x={530} y={536} anker="middle" farbe={F.kupferHell}>
          Generalisiert
        </Etikett>
        <Unterzeile x={530} y={570} anker="middle">
          das ganze Gehirn
        </Unterzeile>
      </Folge>

      <line x1="40" y1="614" x2="680" y2="614" stroke={F.leise} strokeWidth="2" strokeLinecap="round" />
      <Unterzeile x={360} y={660} anker="middle">
        meist nach Sekunden bis Minuten vorbei
      </Unterzeile>
    </Zeichnung>
  );
}
