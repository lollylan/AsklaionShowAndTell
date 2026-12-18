import { Etikett, F, Folge, Unterzeile, Zeichnung } from './bausteine';

/** Die drei seltenen Notfälle nebeneinander, darunter: starke Schmerzen, sofort abklären. */
export default function ZystenNotfall() {
  return (
    <Zeichnung titel="Drei seltene Notfälle: links eine entzündete Zyste, rot mit Hitzestrahlen; in der Mitte eine Zyste, die einblutet und platzt; rechts eine Zyste an einem Stiel, der sich verdreht hat. Darunter: starke Schmerzen – sofort abklären">
      {/* entzündet */}
      <g className="zysten-notfall-schmerz" stroke={F.kupferHell} strokeWidth="5" strokeLinecap="round">
        <path d="M60 170 L40 150" />
        <path d="M124 140 L124 112" />
        <path d="M188 170 L208 150" />
      </g>
      <circle cx="124" cy="250" r="72" fill={F.kupferHell} stroke={F.kupfer} strokeWidth="10" />
      <Etikett x={124} y={380} anker="middle" farbe={F.kupferHell}>
        entzündet
      </Etikett>
      <Unterzeile x={124} y={414} anker="middle">
        Fieber, Schmerz
      </Unterzeile>

      {/* blutet ein, platzt */}
      <Folge ab={0.8}>
        <path
          d="M360 178 C410 178 432 214 432 250 C432 290 404 322 360 322 C316 322 288 290 288 250 C288 214 310 178 360 178 Z"
          fill={F.leise}
          stroke={F.linie}
          strokeWidth="4"
        />
        <path d="M336 280 C352 300 372 300 392 284 C384 312 340 316 336 280 Z" fill={F.kupfer} />
        <path d="M420 210 L440 196 L432 220 L456 214" fill="none" stroke={F.kupferHell} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="466" cy="246" r="9" fill={F.kupfer} />
        <circle cx="478" cy="276" r="6" fill={F.kupfer} />
        <Etikett x={360} y={380} anker="middle" farbe={F.kupferHell}>
          blutet, platzt
        </Etikett>
        <Unterzeile x={360} y={414} anker="middle">
          plötzlicher Schmerz
        </Unterzeile>
      </Folge>

      {/* Stieldrehung */}
      <Folge ab={1.6}>
        <path
          d="M596 110 C580 130 612 140 596 160 C580 180 612 190 596 210"
          fill="none"
          stroke={F.linie}
          strokeWidth="12"
          strokeLinecap="round"
        />
        <path
          d="M596 110 C612 130 580 140 596 160 C612 180 580 190 596 210"
          fill="none"
          stroke={F.kupferHell}
          strokeWidth="6"
          strokeLinecap="round"
        />
        <circle cx="596" cy="270" r="62" fill={F.kupfer} stroke={F.linie} strokeWidth="4" />
        <Etikett x={596} y={380} anker="middle" farbe={F.kupferHell}>
          Stiel gedreht
        </Etikett>
        <Unterzeile x={596} y={414} anker="middle">
          heftiger Schmerz
        </Unterzeile>
      </Folge>

      <Folge ab={2.6}>
        <rect x="110" y="500" width="500" height="150" rx="28" fill={F.petrolDunkel} stroke={F.kupferHell} strokeWidth="4" />
        <Etikett x={360} y={562} anker="middle" farbe={F.kupferHell}>
          starke Schmerzen?
        </Etikett>
        <Etikett x={360} y={612} anker="middle">
          sofort abklären lassen
        </Etikett>
      </Folge>
    </Zeichnung>
  );
}
