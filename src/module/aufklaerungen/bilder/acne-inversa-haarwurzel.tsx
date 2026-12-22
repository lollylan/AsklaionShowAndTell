import type { ReactNode } from 'react';
import { Etikett, F, Folge, Pfeil, Unterzeile, Zeichnung } from './bausteine';

// Drei Hautschnitte nebeneinander: gesunde Haarwurzel, verstopfter und gestauter Haarkanal,
// geplatzter Kanal mit Entzündung in der Tiefe. In Bewegung folgen die drei Schritte aufeinander.

const SPALTEN = [130, 360, 590];
const OBEN = 190;

function Block({ x, children }: { x: number; children: ReactNode }) {
  return (
    <g transform={`translate(${x} ${OBEN})`}>
      <rect x="-92" y="0" width="184" height="270" fill={F.petrolDunkel} />
      <rect x="-92" y="0" width="184" height="120" fill={F.petrol} />
      <rect x="-92" y="0" width="184" height="26" fill={F.petrolHell} />
      {children}
      <rect x="-92" y="0" width="184" height="270" rx="4" fill="none" stroke={F.linie} strokeWidth="4" />
    </g>
  );
}

function Haar({ bis = 196 }: { bis?: number }) {
  return <path d={`M0 ${bis} Q-4 60 -22 -70`} fill="none" stroke={F.leise} strokeWidth="5" strokeLinecap="round" />;
}

export default function AcneInversaHaarwurzel() {
  return (
    <Zeichnung titel="Drei Schnitte durch die Haut: links eine gesunde Haarwurzel mit freiem Haarkanal, in der Mitte ist der Kanal verstopft und staut sich, rechts ist er in die Tiefe geplatzt und von einer starken Entzündung umgeben">
      <Folge ab={0.3}>
        <Block x={SPALTEN[0]}>
          <path d="M-11 0 L-11 180 Q-11 204 0 204 Q11 204 11 180 L11 0 Z" fill={F.tief} stroke={F.linie} strokeWidth="3" />
          <Haar />
        </Block>
        <Etikett x={SPALTEN[0]} y={510} anker="middle">
          Gesund
        </Etikett>
        <Unterzeile x={SPALTEN[0]} y={542} anker="middle">
          Haarkanal frei
        </Unterzeile>
      </Folge>

      <Folge ab={1.6}>
        <Pfeil d="M236 325 L252 325" farbe={F.leise} breite={4} />
        <Block x={SPALTEN[1]}>
          <path d="M-11 0 L-11 60 Q-40 110 -34 160 Q-28 208 0 208 Q28 208 34 160 Q40 110 11 60 L11 0 Z" fill={F.kupferHell} stroke={F.linie} strokeWidth="3" />
          <Haar bis={190} />
          <rect x="-15" y="-8" width="30" height="34" rx="8" fill={F.creme} stroke={F.linie} strokeWidth="3" />
        </Block>
        <Etikett x={SPALTEN[1]} y={510} anker="middle">
          Verstopft
        </Etikett>
        <Unterzeile x={SPALTEN[1]} y={542} anker="middle">
          der Kanal staut sich
        </Unterzeile>
      </Folge>

      <Folge ab={3}>
        <Pfeil d="M466 325 L482 325" farbe={F.leise} breite={4} />
        <Block x={SPALTEN[2]}>
          <path
            d="M-11 0 L-11 56 Q-30 70 -52 84 Q-84 110 -70 150 Q-86 196 -48 220 Q-20 252 16 234 Q58 246 70 200 Q88 160 64 128 Q62 92 30 76 Q14 66 11 56 L11 0 Z"
            fill={F.kupfer}
            stroke={F.linie}
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <ellipse cx="0" cy="160" rx="30" ry="40" fill={F.kupferHell} />
          <rect x="-15" y="-8" width="30" height="34" rx="8" fill={F.creme} stroke={F.linie} strokeWidth="3" />
        </Block>
        <Etikett x={SPALTEN[2]} y={510} anker="middle" farbe={F.kupferHell}>
          Geplatzt
        </Etikett>
        <Unterzeile x={SPALTEN[2]} y={542} anker="middle">
          Eiter in der Tiefe
        </Unterzeile>
      </Folge>

      <Etikett x={360} y={90} anker="middle">
        Was an der Haarwurzel passiert
      </Etikett>

      <Etikett x={360} y={630} anker="middle" farbe={F.kupferHell}>
        Die Abwehr reagiert zu stark
      </Etikett>
      <Unterzeile x={360} y={664} anker="middle">
        Bakterien sind nicht die eigentliche Ursache
      </Unterzeile>
    </Zeichnung>
  );
}
