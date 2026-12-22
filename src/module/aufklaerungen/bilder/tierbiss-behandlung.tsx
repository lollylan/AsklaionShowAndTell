import type { ReactNode } from 'react';
import { Etikett, F, Folge, Unterzeile, Wachsen, Zeichnung } from './bausteine';

// Behandlung einer Bisswunde in vier Schritten untereinander: reinigen und spülen, oft offen
// lassen, vorbeugendes Antibiotikum bei hohem Risiko, ruhigstellen und Kontrolle nach ein bis
// zwei Tagen. In Bewegung wächst die Linie nach unten, die Schritte erscheinen nacheinander.

const X = 110;
const STUFEN = [130, 280, 430, 580];

function Knoten({ y, children }: { y: number; children: ReactNode }) {
  return (
    <g>
      <circle cx={X} cy={y} r="44" fill={F.petrol} stroke={F.linie} strokeWidth="4" />
      {children}
    </g>
  );
}

export default function TierbissBehandlung() {
  const [a, b, c, d] = STUFEN;
  return (
    <Zeichnung titel="Behandlung einer Bisswunde: gründlich reinigen und spülen, die Wunde oft offen lassen, bei hohem Risiko vorbeugend ein Antibiotikum, ruhigstellen und hochlagern, Kontrolle nach ein bis zwei Tagen.">
      <Wachsen d={`M${X} ${a} L${X} ${d}`} farbe={F.leise} breite={4} dauer={4} />

      <Knoten y={a}>
        <path d={`M${X} ${a - 26} C${X - 26} ${a + 2} ${X - 18} ${a + 24} ${X} ${a + 24} C${X + 18} ${a + 24} ${X + 26} ${a + 2} ${X} ${a - 26} Z`} fill={F.petrolHell} stroke={F.linie} strokeWidth="3" />
      </Knoten>
      <Etikett x={190} y={a - 4}>
        Reinigen und spülen
      </Etikett>
      <Unterzeile x={190} y={a + 26}>
        zerstörtes Gewebe entfernen
      </Unterzeile>

      <Folge ab={1.2}>
        <Knoten y={b}>
          <ellipse cx={X} cy={b} rx="26" ry="11" fill={F.kupfer} stroke={F.creme} strokeWidth="3" />
        </Knoten>
        <Etikett x={190} y={b - 4}>
          Oft offen lassen
        </Etikett>
        <Unterzeile x={190} y={b + 26}>
          damit Wundsekret abfließt
        </Unterzeile>
      </Folge>

      <Folge ab={2.4}>
        <Knoten y={c}>
          <g transform={`rotate(-35 ${X} ${c})`}>
            <rect x={X - 28} y={c - 12} width="56" height="24" rx="12" fill={F.creme} stroke={F.linie} strokeWidth="3" />
            <path d={`M${X} ${c - 12} L${X + 16} ${c - 12} A12 12 0 0 1 ${X + 16} ${c + 12} L${X} ${c + 12} Z`} fill={F.kupferHell} />
          </g>
        </Knoten>
        <Etikett x={190} y={c - 4}>
          Antibiotikum
        </Etikett>
        <Unterzeile x={190} y={c + 26}>
          vorbeugend bei hohem Risiko
        </Unterzeile>
      </Folge>

      <Folge ab={3.6}>
        <Knoten y={d}>
          <rect x={X - 12} y={d - 28} width="24" height="56" rx="12" fill={F.creme} stroke={F.linie} strokeWidth="3" />
          <path d={`M${X - 12} ${d - 6} L${X + 12} ${d - 14} M${X - 12} ${d + 8} L${X + 12} ${d} M${X - 12} ${d + 22} L${X + 12} ${d + 14}`} stroke={F.petrolHell} strokeWidth="4" />
        </Knoten>
        <Etikett x={190} y={d - 4}>
          Ruhigstellen, hochlagern
        </Etikett>
        <Unterzeile x={190} y={d + 26}>
          Kontrolle nach 1 bis 2 Tagen
        </Unterzeile>
      </Folge>
    </Zeichnung>
  );
}
