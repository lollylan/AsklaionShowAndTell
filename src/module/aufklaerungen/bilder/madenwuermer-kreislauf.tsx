import { Etikett, F, Folge, Pfeil, Unterzeile, Zeichnung } from './bausteine';

const B = 280;
const H = 100;

/** Station des Kreislaufs, mittig um (x, y). */
function Station({ x, y, titel, zeile, warnung = false, b = B }: { x: number; y: number; titel: string; zeile: string; warnung?: boolean; b?: number }) {
  return (
    <g>
      <rect x={x - b / 2} y={y - H / 2} width={b} height={H} rx="22" fill={F.petrolDunkel} stroke={warnung ? F.kupfer : F.leise} strokeWidth={warnung ? 4 : 2} />
      <Etikett x={x} y={y - 6} anker="middle" farbe={warnung ? F.kupferHell : F.linie}>
        {titel}
      </Etikett>
      <Unterzeile x={x} y={y + 28} anker="middle">
        {zeile}
      </Unterzeile>
    </g>
  );
}

/** Ansteckungskreislauf: Würmer legen Eier am After, Kratzen, Finger in den Mund, wieder in den Darm. */
export default function MadenwuermerKreislauf() {
  return (
    <Zeichnung titel="Ein Kreislauf aus vier Stationen: Würmer im Darm legen nachts Eier; Eier am After, es juckt; beim Kratzen kommen Eier unter die Fingernägel; über die Hände in den Mund, und alles beginnt von vorn">
      <Station x={360} y={120} titel="Würmer im Darm" zeile="legen nachts Eier" />
      <Folge ab={0.9}>
        <Pfeil d="M510 130 Q600 140 584 290" farbe={F.leise} breite={5} />
        <Station x={578} y={360} b={244} titel="Eier am After" zeile="es juckt" warnung />
      </Folge>
      <Folge ab={1.8}>
        <Pfeil d="M590 420 Q604 560 512 600" farbe={F.leise} breite={5} />
        <Station x={360} y={610} titel="Kratzen" zeile="Eier unter den Nägeln" />
      </Folge>
      <Folge ab={2.7}>
        <Pfeil d="M208 612 Q120 604 134 430" farbe={F.leise} breite={5} />
        <Station x={142} y={360} b={244} titel="in den Mund" zeile="über die Hände" />
      </Folge>
      <Folge ab={3.6}>
        <Pfeil d="M134 300 Q120 140 208 120" farbe={F.leise} breite={5} />
        <Unterzeile x={360} y={352} anker="middle">
          immer wieder
        </Unterzeile>
        <Unterzeile x={360} y={382} anker="middle">
          von vorn
        </Unterzeile>
      </Folge>
    </Zeichnung>
  );
}
