import type { ReactNode } from 'react';
import { Etikett, F, Folge, Unterzeile, Zeichnung, Zeiger } from './bausteine';
import { Glied } from './hand-herz-teile';

// Hand von der Rückseite, der Daumen zeigt nach links. An der Daumenseite des Handgelenks
// laufen zwei Sehnen durch das enge Sehnenfach (Kupfer).

/** Unterarm, Hand und Daumen; `children` liegen über dem Daumen und unter der Handfläche. */
export function HandVonHinten({ children }: { children?: ReactNode }) {
  return (
    <g>
      <Glied d="M400 720 L400 480" breite={140} />
      <Glied d="M330 440 L238 356 L196 280" breite={46} />
      {children}
      <Glied d="M338 280 L322 130" breite={36} />
      <Glied d="M382 274 L380 96" breite={36} />
      <Glied d="M426 276 L434 112" breite={36} />
      <Glied d="M468 286 L486 160" breite={32} />
      <rect x="312" y="262" width="180" height="230" rx="46" fill={F.petrolHell} stroke={F.linie} strokeWidth="4" />
    </g>
  );
}

/** Die zwei Daumensehnen vom Daumen über das Handgelenk in den Unterarm. */
export const DAUMENSEHNEN = ['M204 300 L300 428 Q326 470 330 520 L336 700', 'M222 296 L314 420 Q342 466 346 520 L352 700'];

export default function Sehnenscheidenentzuendung() {
  return (
    <Zeichnung titel="Hand von der Rückseite, der Daumen zeigt nach links. Zwei Daumensehnen laufen an der Daumenseite des Handgelenks durch ein enges Sehnenfach. Dort ist das Gewebe verdickt und es schmerzt, der Schmerz zieht in Daumen und Unterarm">
      <HandVonHinten />
      {DAUMENSEHNEN.map((d) => (
        <path key={d} d={d} fill="none" stroke={F.creme} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      ))}
      {/* Schmerzstelle und Sehnenfach */}
      <circle className="sehnenscheidenentzuendung-schmerz" cx="330" cy="486" r="56" fill={F.kupfer} opacity="0.4" />
      <rect x="296" y="462" width="72" height="46" rx="12" fill={F.kupfer} stroke={F.linie} strokeWidth="4" transform="rotate(12 332 485)" />

      <Folge ab={0.8}>
        <Etikett x={40} y={470} farbe={F.kupferHell}>
          Sehnenfach
        </Etikett>
        <Unterzeile x={40} y={502}>
          eng und verdickt
        </Unterzeile>
        <Zeiger von={[214, 474]} nach={[300, 484]} />
      </Folge>
      <Folge ab={1.6}>
        <Etikett x={40} y={620}>
          zwei
        </Etikett>
        <Etikett x={40} y={652}>
          Daumensehnen
        </Etikett>
        <Zeiger von={[240, 636]} nach={[334, 610]} />
      </Folge>
      <Folge ab={2.4}>
        <Unterzeile x={40} y={190}>
          Schmerz zieht
        </Unterzeile>
        <Unterzeile x={40} y={220}>
          in den Daumen
        </Unterzeile>
        <Zeiger von={[120, 234]} nach={[206, 306]} />
        <Etikett x={520} y={560}>
          Daumenseite
        </Etikett>
        <Unterzeile x={520} y={592}>
          am Handgelenk
        </Unterzeile>
      </Folge>
    </Zeichnung>
  );
}
