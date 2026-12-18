import type { ReactNode } from 'react';
import { Etikett, F, Folge, Unterzeile, Zeichnung } from './bausteine';
import { Verboten } from './kacheln-teile';
import { Herz, Kalender, Kapsel } from './kinder-mann-frau-teile';

const ZEILEN = [180, 320, 460, 600];

/** Ein Zeichen in einem Kreis links, um die Zeilenmitte. */
function Rund({ y, children }: { y: number; children: ReactNode }) {
  return (
    <g transform={`translate(120 ${y})`}>
      <circle cx="0" cy="0" r="58" fill={F.petrolDunkel} stroke={F.kupferHell} strokeWidth="3" />
      <g transform="scale(0.62)">{children}</g>
    </g>
  );
}

/** Wann Regelschmerzen nicht mehr normal sind: vier Zeichen nacheinander. */
export default function RegelschmerzenEndometrioseZeichen() {
  return (
    <Zeichnung titel="Regelschmerzen sind nicht mehr normal, wenn Schmerzmittel nicht helfen, wenn man in Schule oder Arbeit fehlt, bei Schmerzen beim Sex, beim Stuhlgang oder Wasserlassen und wenn der Kinderwunsch nicht klappt">
      <Etikett x={60} y={84} farbe={F.kupferHell}>
        Nicht mehr normal, wenn …
      </Etikett>
      <Folge ab={0.3}>
        <Rund y={ZEILEN[0]}>
          <Kapsel />
          <Verboten r={80} />
        </Rund>
        <Etikett x={204} y={ZEILEN[0] + 9}>
          Schmerzmittel helfen nicht
        </Etikett>
      </Folge>
      <Folge ab={1}>
        <Rund y={ZEILEN[1]}>
          <Kalender />
        </Rund>
        <Etikett x={204} y={ZEILEN[1] + 9}>
          Fehltage in Schule, Arbeit
        </Etikett>
      </Folge>
      <Folge ab={1.7}>
        <Rund y={ZEILEN[2]}>
          <g stroke={F.kupfer} strokeWidth="10" strokeLinecap="round">
            {[0, 45, 90, 135, 180, 225, 270, 315].map((w) => (
              <line key={w} x1="0" y1="-30" x2="0" y2="-64" transform={`rotate(${w})`} />
            ))}
          </g>
          <circle cx="0" cy="0" r="18" fill={F.kupfer} />
        </Rund>
        <Etikett x={204} y={ZEILEN[2] - 4}>
          Schmerz beim Sex
        </Etikett>
        <Unterzeile x={204} y={ZEILEN[2] + 30}>
          oder bei Stuhlgang, Wasserlassen
        </Unterzeile>
      </Folge>
      <Folge ab={2.4}>
        <Rund y={ZEILEN[3]}>
          <Herz />
        </Rund>
        <Etikett x={204} y={ZEILEN[3] + 9}>
          Kinderwunsch klappt nicht
        </Etikett>
      </Folge>
    </Zeichnung>
  );
}
