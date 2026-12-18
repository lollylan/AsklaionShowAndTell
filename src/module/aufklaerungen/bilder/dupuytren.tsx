import { Etikett, F, Folge, KONTUR, Unterzeile, Wachsen, Zeichnung, Zeiger } from './bausteine';
import { Glied } from './hand-herz-teile';

const BASIS = 360;

/** Hohlhand von vorn: Knoten und Stränge ziehen Ring- und Kleinfinger krumm. */
export default function Dupuytren() {
  return (
    <Zeichnung titel="Eine Hand, Blick auf die Hohlhand. In der Handfläche liegen feste Knoten, von denen Stränge in den Ring- und den Kleinfinger ziehen. Die beiden Finger sind dadurch zur Handfläche hin gekrümmt und wirken kürzer; gestrichelt ist angedeutet, wo der gestreckte Finger wäre">
      {/* gestreckter Ringfinger, wie er wäre */}
      <path
        d={`M286 ${BASIS} L286 150 Q286 118 316 118 Q346 118 346 150 L346 ${BASIS}`}
        fill="none"
        stroke={F.leise}
        strokeWidth="3"
        strokeDasharray="10 9"
        strokeLinecap="round"
      />

      {/* Finger: Zeige- und Mittelfinger gestreckt, Ring- und Kleinfinger gekrümmt */}
      <Glied d={`M440 ${BASIS} L440 150`} breite={56} />
      <Glied d={`M378 ${BASIS} L378 120`} breite={56} />
      <Glied d={`M316 ${BASIS} L316 262`} breite={56} />
      <Glied d={`M254 ${BASIS} L254 288`} breite={50} />
      {/* eingeschlagene Fingerkuppen */}
      <ellipse cx="316" cy="262" rx="22" ry="16" fill={F.petrol} stroke={F.linie} strokeWidth="3" />
      <ellipse cx="254" cy="288" rx="19" ry="14" fill={F.petrol} stroke={F.linie} strokeWidth="3" />

      {/* Daumen */}
      <Glied d="M486 560 Q560 500 598 400" breite={60} />

      {/* Handfläche */}
      <path
        d={`M224 ${BASIS - 14} L476 ${BASIS - 14} Q512 ${BASIS - 10} 512 ${BASIS + 40} L508 560 Q500 610 468 630 L468 700 L256 700 L256 630 Q224 600 222 540 Z`}
        {...KONTUR}
        fill={F.petrolHell}
      />
      {/* Handlinien */}
      <path d="M232 450 Q330 420 430 380 M250 520 Q360 500 470 460" fill="none" stroke={F.petrolDunkel} strokeWidth="3" strokeLinecap="round" opacity="0.55" />

      {/* Stränge und Knoten */}
      <Folge ab={0.3}>
        <circle cx="318" cy="488" r="22" fill={F.kupfer} stroke={F.linie} strokeWidth="3" />
        <circle cx="262" cy="452" r="17" fill={F.kupfer} stroke={F.linie} strokeWidth="3" />
      </Folge>
      <Wachsen d="M318 470 L316 300" farbe={F.kupfer} breite={16} ab={1.1} dauer={1.6} />
      <Wachsen d="M262 438 L254 314" farbe={F.kupfer} breite={13} ab={1.4} dauer={1.6} />

      <Folge ab={2.8}>
        <Etikett x={40} y={90} farbe={F.kupferHell}>
          Finger wird krumm
        </Etikett>
        <Zeiger von={[150, 104]} nach={[300, 256]} />
      </Folge>
      <Folge ab={1.6}>
        <Unterzeile x={176} y={360} anker="end">
          Strang
        </Unterzeile>
        <Zeiger von={[182, 354]} nach={[254, 360]} />
      </Folge>
      <Folge ab={0.6}>
        <Unterzeile x={176} y={540} anker="end">
          Knoten
        </Unterzeile>
        <Zeiger von={[182, 534]} nach={[302, 500]} />
      </Folge>
    </Zeichnung>
  );
}
