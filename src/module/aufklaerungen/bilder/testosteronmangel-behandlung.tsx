import { Etikett, F, Folge, Pfeil, Unterzeile, Wachsen, Zeichnung } from './bausteine';
import { Spritze } from './kinder-mann-frau-teile';
import { Tube } from './mann-teile';

const KONTROLLEN: { x: number; text: string }[] = [
  { x: 130, text: 'Monat 3' },
  { x: 270, text: 'Monat 6' },
  { x: 410, text: 'Monat 12' },
  { x: 590, text: 'jährlich' },
];

/** Zuerst die Ursache, dann Gel oder Depotspritze, dazu feste Kontrollen. */
export default function TestosteronmangelBehandlung() {
  return (
    <Zeichnung titel="Behandlung in Stufen. Zuerst die Ursache: abnehmen, bewegen, Medikamente prüfen. Reicht das nicht, Testosteron als Gel täglich auf die Haut oder als Depotspritze etwa alle drei Monate. Dazu Kontrollen von Blutbild, PSA-Wert und Prostata nach drei, sechs und zwölf Monaten, danach jährlich">
      <rect x="60" y="36" width="600" height="120" rx="24" fill={F.petrolDunkel} stroke={F.leise} strokeWidth="2" />
      <Etikett x={360} y={86} anker="middle">
        Zuerst die Ursache
      </Etikett>
      <Unterzeile x={360} y={124} anker="middle">
        abnehmen, bewegen, Medikamente prüfen
      </Unterzeile>

      <Folge ab={1}>
        <Pfeil d="M360 166 L360 212" farbe={F.leise} />
        <Unterzeile x={384} y={198}>
          reicht das nicht
        </Unterzeile>
      </Folge>

      <Folge ab={1.8}>
        <rect x="60" y="226" width="290" height="200" rx="24" fill={F.petrolDunkel} stroke={F.kupferHell} strokeWidth="3" />
        <g transform="translate(205 284) scale(0.8)">
          <Tube farbe={F.kupferHell} />
        </g>
        <Etikett x={205} y={372} anker="middle">
          Gel
        </Etikett>
        <Unterzeile x={205} y={404} anker="middle">
          täglich auf die Haut
        </Unterzeile>
      </Folge>
      <Folge ab={2.6}>
        <rect x="370" y="226" width="290" height="200" rx="24" fill={F.petrolDunkel} stroke={F.kupferHell} strokeWidth="3" />
        <g transform="translate(515 290)">
          <Spritze />
        </g>
        <Etikett x={515} y={372} anker="middle">
          Depotspritze
        </Etikett>
        <Unterzeile x={515} y={404} anker="middle">
          etwa alle 3 Monate
        </Unterzeile>
      </Folge>

      <Folge ab={3.6}>
        <Etikett x={60} y={492}>
          Kontrollen
        </Etikett>
        <Unterzeile x={660} y={492} anker="end">
          Blutbild, PSA, Prostata
        </Unterzeile>
      </Folge>
      <Wachsen d="M70 556 L650 556" farbe={F.leise} breite={4} dauer={2.4} ab={4} />
      {KONTROLLEN.map((k, i) => (
        <Folge key={k.x} ab={4.2 + i * 0.6}>
          <circle cx={k.x} cy="556" r="13" fill={F.petrolHell} stroke={F.linie} strokeWidth="4" />
          <Unterzeile x={k.x} y={606} anker="middle" farbe={F.linie}>
            {k.text}
          </Unterzeile>
        </Folge>
      ))}
      <Folge ab={6.4}>
        <Unterzeile x={360} y={670} anker="middle" farbe={F.kupferHell}>
          nicht bei Kinderwunsch
        </Unterzeile>
      </Folge>
    </Zeichnung>
  );
}
