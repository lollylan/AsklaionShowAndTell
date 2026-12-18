import type { ReactNode } from 'react';
import { Etikett, F, Folge, Pfeil, Unterzeile, Zeichnung } from './bausteine';

/** Kleines Ultraschall-Feld als Symbol, Mitte (x, y). */
function Feld({ x, y, children }: { x: number; y: number; children: ReactNode }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x="-62" y="-50" width="124" height="100" rx="16" fill="#7d9397" stroke={F.linie} strokeWidth="3" />
      {children}
    </g>
  );
}

const SCHWARZ = '#0c1517';

/** Drei Befunde von harmlos bis genauer ansehen, darunter die länger werdenden Abstände. */
export default function ZystenKontrolle() {
  return (
    <Zeichnung titel="Drei Zeilen: eine kleine, glatte Zyste braucht selten oder keine Kontrolle; große oder viele Zysten werden in Abständen kontrolliert; Zysten mit Kammern oder dicker Wand werden genauer angesehen, zum Beispiel mit MRT. Unten eine Zeitleiste: Bleibt die Zyste gleich, werden die Abstände länger">
      <Feld x={100} y={110}>
        <circle cx="0" cy="0" r="18" fill={SCHWARZ} />
      </Feld>
      <Etikett x={190} y={102}>
        klein und glatt
      </Etikett>
      <Unterzeile x={190} y={136}>
        selten oder keine Kontrolle
      </Unterzeile>

      <Folge ab={0.8}>
        <Feld x={100} y={250}>
          <circle cx="-14" cy="4" r="30" fill={SCHWARZ} />
          <circle cx="34" cy="-22" r="14" fill={SCHWARZ} />
          <circle cx="30" cy="26" r="11" fill={SCHWARZ} />
        </Feld>
        <Etikett x={190} y={242}>
          groß oder viele
        </Etikett>
        <Unterzeile x={190} y={276}>
          Kontrolle in Abständen
        </Unterzeile>
      </Folge>

      <Folge ab={1.6}>
        <Feld x={100} y={390}>
          <circle cx="0" cy="0" r="34" fill={SCHWARZ} stroke="#d9e4e6" strokeWidth="7" />
          <path d="M-30 -10 L30 12 M-6 -32 L4 32" stroke="#d9e4e6" strokeWidth="4" />
        </Feld>
        <Etikett x={190} y={382} farbe={F.kupferHell}>
          Kammern, dicke Wand
        </Etikett>
        <Unterzeile x={190} y={416}>
          genauer ansehen, z. B. MRT
        </Unterzeile>
      </Folge>

      <Folge ab={2.5}>
        <Pfeil d="M60 560 L660 560" farbe={F.leise} breite={4} />
        {[80, 180, 330, 560].map((x) => (
          <circle key={x} cx={x} cy={560} r="14" fill={F.petrolHell} stroke={F.linie} strokeWidth="3" />
        ))}
        <Etikett x={360} y={630} anker="middle">
          bleibt sie gleich:
        </Etikett>
        <Unterzeile x={360} y={664} anker="middle">
          die Abstände werden länger
        </Unterzeile>
      </Folge>
    </Zeichnung>
  );
}
