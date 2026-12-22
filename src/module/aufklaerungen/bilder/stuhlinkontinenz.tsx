import { Etikett, F, Fluss, Folge, Pfeil, Unterzeile, Zeichnung, Zeiger } from './bausteine';
import { Analschnitt } from './haemorrhoiden';

/** Längsschnitt: Der Enddarm speichert, Nerven melden die Füllung, der Schließmuskel hält dicht – oder nicht. */
export default function Stuhlinkontinenz() {
  return (
    <Zeichnung titel="Längsschnitt durch Enddarm und After: Der Enddarm speichert den Stuhl, Nerven melden die Füllung, der Schließmuskel hält dicht. Ist eines davon gestört, gehen Winde, Schleim oder Stuhl ungewollt ab">
      <Analschnitt>
        {/* Stuhl im Enddarm */}
        <ellipse cx="360" cy="150" rx="50" ry="78" fill={F.kupfer} opacity="0.9" />
        {/* Nerv an der Darmwand */}
        <path d="M452 190 C486 186 500 168 530 150 M486 182 C500 190 512 192 524 188" fill="none" stroke={F.creme} strokeWidth="4" strokeLinecap="round" />
        {/* ungewollter Abgang */}
        <Folge ab={1.6}>
          <Pfeil d="M360 560 L360 650" farbe={F.kupferHell} breite={6} />
        </Folge>
        <Fluss d="M360 250 L360 640" farbe={F.kupferHell} breite={7} dauer={1.6} ab={1.6} />
      </Analschnitt>

      <Etikett x={30} y={56}>
        Enddarm
      </Etikett>
      <Unterzeile x={30} y={86}>
        speichert den Stuhl
      </Unterzeile>
      <Zeiger von={[196, 96]} nach={[340, 140]} />

      <Etikett x={700} y={56} anker="end">
        Nerven
      </Etikett>
      <Unterzeile x={700} y={86} anker="end">
        melden die Füllung
      </Unterzeile>
      <Zeiger von={[600, 98]} nach={[530, 150]} />

      <Etikett x={30} y={640}>
        Schließmuskel
      </Etikett>
      <Unterzeile x={30} y={670}>
        hält dicht
      </Unterzeile>
      <Zeiger von={[120, 612]} nach={[268, 500]} />

      <Etikett x={700} y={640} anker="end" farbe={F.kupferHell}>
        geht ungewollt ab
      </Etikett>
      <Unterzeile x={700} y={670} anker="end">
        Winde, Schleim, Stuhl
      </Unterzeile>
    </Zeichnung>
  );
}
