import type { CSSProperties } from 'react';
import { Etikett, F, Unterzeile, Zeichnung, Zeiger } from './bausteine';
import { Koerper } from './polymyalgia-rheumatica';

// Wo die Keime sitzen: MRSA in Nase, Rachen, Achsel und Leiste (Kupfer), die widerstandsfähigen
// Darmkeime im Darm (hell). Der Körper ist verkleinert: Bildpunkt = 40 + 0,88 · x, 24 + 0,88 · y.

function Ort({ x, y, ab, darm = false }: { x: number; y: number; ab: number; darm?: boolean }) {
  return (
    <circle
      className="mrsa-ort-form"
      style={{ '--zb-ab': `${ab}s` } as CSSProperties}
      cx={x}
      cy={y}
      r={darm ? 30 : 15}
      fill={darm ? F.petrolHell : F.kupfer}
      stroke={F.linie}
      strokeWidth="3"
    />
  );
}

export default function Mrsa() {
  return (
    <Zeichnung titel="Wo widerstandsfähige Keime sitzen: MRSA vor allem im Nasenvorhof, außerdem im Rachen, in der Achsel, in der Leiste und in Wunden. Andere Keime wie MRGN und VRE leben im Darm.">
      <g transform="translate(40 24) scale(0.88)">
        <Koerper praefix="mrsa" />
      </g>
      <Ort x={260} y={323} ab={2.6} darm />
      <Ort x={260} y={136} ab={0.4} />
      <Ort x={260} y={186} ab={0.9} />
      <Ort x={322} y={236} ab={1.4} />
      <Ort x={198} y={236} ab={1.4} />
      <Ort x={282} y={404} ab={1.9} />
      <Ort x={238} y={404} ab={1.9} />

      <Etikett x={440} y={110} farbe={F.kupferHell}>
        Nase
      </Etikett>
      <Unterzeile x={440} y={138}>
        häufigster Ort
      </Unterzeile>
      <Zeiger von={[430, 104]} nach={[272, 134]} />
      <Etikett x={440} y={196} farbe={F.kupferHell}>
        Rachen
      </Etikett>
      <Zeiger von={[430, 188]} nach={[274, 186]} />
      <Etikett x={440} y={254} farbe={F.kupferHell}>
        Achsel
      </Etikett>
      <Zeiger von={[430, 246]} nach={[336, 238]} />
      <Etikett x={440} y={340}>
        Darm
      </Etikett>
      <Unterzeile x={440} y={368}>
        MRGN, VRE
      </Unterzeile>
      <Zeiger von={[430, 332]} nach={[290, 324]} />
      <Etikett x={440} y={430} farbe={F.kupferHell}>
        Leiste
      </Etikett>
      <Zeiger von={[430, 422]} nach={[296, 406]} />

      <circle cx="452" cy="546" r="12" fill={F.kupfer} stroke={F.linie} strokeWidth="3" />
      <Unterzeile x={476} y={554}>
        MRSA: Haut, Nase
      </Unterzeile>
      <circle cx="452" cy="596" r="12" fill={F.petrolHell} stroke={F.linie} strokeWidth="3" />
      <Unterzeile x={476} y={604}>
        Darmkeime
      </Unterzeile>
    </Zeichnung>
  );
}
