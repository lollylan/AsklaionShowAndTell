import { Etikett, F, Fluss, Unterzeile, Zeichnung, Zeiger } from './bausteine';

const HARNROEHRE = 'M350 300 L350 392 C350 440 310 470 250 470 L100 470';

/** Seitenansicht des Beckens: entzündete Prostata unter der Blase, Schmerz am Damm. */
export default function NebenhodenProstatitisProstata() {
  return (
    <Zeichnung titel="Seitenansicht des männlichen Beckens, vorne ist links: Unter der Blase liegt die Prostata, durch sie läuft die Harnröhre. Die Prostata ist entzündet und geschwollen, dahinter liegt der Enddarm. Unten zwischen Hodensack und After ist der Damm, dort schmerzt es">
      {/* Enddarm */}
      <path d="M520 90 C520 200 530 330 506 420 C494 470 480 520 470 566" fill="none" stroke={F.linie} strokeWidth="60" strokeLinecap="round" />
      <path d="M520 90 C520 200 530 330 506 420 C494 470 480 520 470 566" fill="none" stroke={F.petrolDunkel} strokeWidth="50" strokeLinecap="round" />

      {/* Blase */}
      <path d="M260 200 C260 120 430 110 440 200 C446 260 410 300 350 304 C290 300 258 260 260 200 Z" fill={F.petrol} stroke={F.linie} strokeWidth="4" />

      {/* Glied und Harnröhre */}
      <path d="M250 440 L112 440 Q86 440 86 470 Q86 500 112 500 L250 500" fill={F.petrol} stroke={F.linie} strokeWidth="4" strokeLinejoin="round" />
      <path d={HARNROEHRE} fill="none" stroke={F.linie} strokeWidth="16" strokeLinecap="round" />
      <path d={HARNROEHRE} fill="none" stroke={F.petrolDunkel} strokeWidth="7" strokeLinecap="round" />
      <Fluss d={HARNROEHRE} farbe={F.leise} breite={6} dauer={2.4} ab={1.6} />

      {/* Prostata, entzündet */}
      <g className="nebenhoden-prostatitis-prostata-form">
        <ellipse cx="352" cy="350" rx="62" ry="48" fill={F.kupfer} stroke={F.linie} strokeWidth="4" />
        <path d="M350 306 L350 394" stroke={F.petrolDunkel} strokeWidth="7" strokeLinecap="round" />
      </g>

      {/* Damm mit Schmerz */}
      <path d="M262 540 Q360 600 448 590" fill="none" stroke={F.linie} strokeWidth="4" strokeLinecap="round" />
      <g className="nebenhoden-prostatitis-prostata-schmerz" stroke={F.kupferHell} strokeWidth="6" strokeLinecap="round">
        <path d="M330 600 L318 626" />
        <path d="M366 606 L366 634" />
        <path d="M402 602 L414 628" />
      </g>

      <Etikett x={60} y={120}>
        Blase
      </Etikett>
      <Zeiger von={[136, 128]} nach={[280, 180]} />
      <Etikett x={60} y={316} farbe={F.kupferHell}>
        Prostata
      </Etikett>
      <Unterzeile x={60} y={348} farbe={F.kupferHell}>
        entzündet
      </Unterzeile>
      <Zeiger von={[180, 316]} nach={[292, 346]} />
      <Unterzeile x={586} y={470}>
        Enddarm
      </Unterzeile>
      <Zeiger von={[580, 462]} nach={[508, 440]} />
      <Unterzeile x={90} y={550}>
        Harnröhre
      </Unterzeile>
      <Zeiger von={[150, 528]} nach={[170, 476]} />
      <Etikett x={366} y={680} anker="middle" farbe={F.kupferHell}>
        Schmerz am Damm
      </Etikett>
    </Zeichnung>
  );
}
