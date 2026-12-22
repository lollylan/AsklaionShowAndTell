import type { ReactNode } from 'react';
import { Etikett, F, Folge, KONTUR, Pfeil, Unterzeile, Zeichnung, Zeiger } from './bausteine';

// Brustkorb von vorn, etwa 480 breit und 540 hoch (x 120 bis 600, y 60 bis 600). Die Lungen
// liegen im Bild links und rechts der Luftröhre; ihre Innenkante (Lungenwurzel) bei x ≈ 340 und 380.
const RUMPF =
  'M318 60 L318 118 C250 124 190 136 150 160 C124 280 122 440 142 600 L578 600 C598 440 596 280 570 160 C530 136 470 124 402 118 L402 60 Z';
export const LUNGE_L =
  'M338 186 C296 160 226 196 200 300 C180 390 182 480 200 524 C250 546 312 524 340 492 C348 400 348 270 338 186 Z';
export const LUNGE_R =
  'M382 186 C424 160 494 196 520 300 C540 390 538 480 520 524 C470 546 408 524 380 492 C372 400 372 270 382 186 Z';

/** Rumpf mit Luftröhre und den beiden Lungen; `links`/`rechts` ersetzen die jeweilige Lunge. */
export function Brustkorb({
  links,
  rechts,
  children,
}: {
  links?: ReactNode;
  rechts?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <g>
      <path d={RUMPF} fill={F.petrol} stroke={F.linie} strokeWidth="4" strokeLinejoin="round" />
      {links ?? <path d={LUNGE_L} fill={F.petrolHell} stroke={F.linie} strokeWidth="3" strokeLinejoin="round" />}
      {rechts ?? <path d={LUNGE_R} fill={F.petrolHell} stroke={F.linie} strokeWidth="3" strokeLinejoin="round" />}
      {/* Luftröhre mit den beiden Hauptbronchien */}
      <path d="M360 70 L360 216 M360 214 L326 262 M360 214 L394 262" {...KONTUR} strokeWidth="18" />
      <path d="M360 70 L360 216 M360 214 L326 262 M360 214 L394 262" {...KONTUR} stroke={F.petrolDunkel} strokeWidth="10" />
      {children}
    </g>
  );
}

/**
 * Die rechte Lunge im Bild, um die Lungenwurzel auf `anteil` verkleinert. In Bewegung schrumpft
 * oder wächst sie von `von` auf diese Größe (Klasse `pneumothorax-lunge`).
 */
export function KleineLunge({
  anteil,
  von,
  farbe = F.kupfer,
}: {
  anteil: number;
  von: number;
  farbe?: string;
}) {
  return (
    <g transform={`translate(380 330) scale(${anteil}) translate(-380 -330)`}>
      <g className="pneumothorax-lunge" style={{ ['--pneumothorax-von' as string]: von / anteil }}>
        <path d={LUNGE_R} fill={farbe} stroke={F.linie} strokeWidth={3 / anteil} strokeLinejoin="round" />
      </g>
    </g>
  );
}

/** Lungenkollaps: Luft im Spalt zwischen Lunge und Brustwand, die Lunge fällt zusammen. */
export default function Pneumothorax() {
  return (
    <Zeichnung titel="Brustkorb von vorn: Die eine Lunge füllt ihre Brusthälfte ganz aus und liegt der Brustwand an. Auf der anderen Seite ist Luft in den Spalt zwischen Lunge und Brustwand gelangt, die Lunge hat sich gelöst und ist zur Mitte hin zusammengefallen">
      <g transform="translate(36 -24) scale(0.9)">
        <Brustkorb
          rechts={
            <>
              {/* Die Brusthöhle: dunkel, weil hier jetzt Luft statt Lunge ist */}
              <path d={LUNGE_R} fill={F.tief} stroke={F.linie} strokeWidth="3" strokeLinejoin="round" />
              <KleineLunge anteil={0.52} von={1} />
            </>
          }
        />
      </g>

      {/* Luft strömt aus der Lunge in den Spalt */}
      <Folge ab={1.2} von={0}>
        <Pfeil d="M446 246 C462 236 474 232 488 236" farbe={F.kupferHell} breite={4} />
        <Pfeil d="M450 330 C468 336 480 346 488 362" farbe={F.kupferHell} breite={4} />
      </Folge>

      <Zeiger von={[596, 92]} nach={[486, 180]} />
      <Etikett x={690} y={72} anker="end" farbe={F.kupferHell}>
        Luft im Spalt
      </Etikett>

      <Zeiger von={[150, 556]} nach={[262, 420]} />
      <Etikett x={40} y={590}>
        Gesunde Lunge
      </Etikett>
      <Unterzeile x={40} y={622}>
        liegt der Brustwand an
      </Unterzeile>

      <Zeiger von={[560, 556]} nach={[420, 300]} />
      <Etikett x={690} y={590} anker="end" farbe={F.kupferHell}>
        Lunge fällt zusammen
      </Etikett>
      <Unterzeile x={690} y={622} anker="end">
        sie löst sich von der Wand
      </Unterzeile>

      <Unterzeile x={360} y={690} anker="middle">
        plötzlicher Stich in der Brust, Luftnot
      </Unterzeile>
    </Zeichnung>
  );
}
