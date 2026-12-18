import { Etikett, F, Unterzeile, Zeichnung } from './bausteine';
import { AugeVorn, Tropfflasche, Tropfen } from './augen-teile';

/** Mittelpunkt der Druckanzeige. */
const UHR: [number, number] = [530, 420];

/** Grüner Star: Tropfen jeden Tag senken den Augendruck in den sicheren Bereich. */
export default function GruenerStarBehandlung() {
  const [ux, uy] = UHR;
  return (
    <Zeichnung titel="Links tropft eine Flasche einen Tropfen ins Auge, jeden Tag; rechts eine Anzeige für den Augendruck: der Zeiger wandert aus dem hohen, kupferfarbenen Bereich zurück in den sicheren Bereich; unten der Hinweis auf Laser oder Operation, wenn Tropfen nicht reichen">
      {/* Tropfen ins Auge */}
      <g transform="translate(180 300)">
        <Tropfflasche />
      </g>
      <g className="gruener-star-behandlung-tropfen">
        <Tropfen x={180} y={346} h={28} />
      </g>
      <g transform="translate(180 440) scale(0.9)">
        <AugeVorn id="gruener-star-behandlung-auge" />
      </g>
      <Etikett x={180} y={580} anker="middle">
        Tropfen
      </Etikett>
      <Unterzeile x={180} y={612} anker="middle">
        jeden Tag, dauerhaft
      </Unterzeile>

      {/* Druckanzeige */}
      <path d={`M${ux - 120} ${uy} A120 120 0 0 1 ${ux + 37.1} ${uy - 114.1}`} fill="none" stroke={F.petrolHell} strokeWidth="22" />
      <path d={`M${ux + 37.1} ${uy - 114.1} A120 120 0 0 1 ${ux + 120} ${uy}`} fill="none" stroke={F.kupfer} strokeWidth="22" />
      <g className="gruener-star-behandlung-zeiger">
        <path d={`M${ux} ${uy} L${ux - 64.3} ${uy - 76.6}`} stroke={F.creme} strokeWidth="8" strokeLinecap="round" />
      </g>
      <circle cx={ux} cy={uy} r="12" fill={F.creme} />
      <Etikett x={ux} y={220} anker="middle">
        Augendruck
      </Etikett>
      <Unterzeile x={ux} y={480} anker="middle">
        sinkt in den sicheren Bereich
      </Unterzeile>

      <Unterzeile x={360} y={672} anker="middle" farbe={F.linie}>
        Reicht das nicht: Laser oder Operation
      </Unterzeile>
    </Zeichnung>
  );
}
