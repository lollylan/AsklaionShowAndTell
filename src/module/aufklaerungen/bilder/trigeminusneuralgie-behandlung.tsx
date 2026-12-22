import { F, Zeichnung } from './bausteine';
import { Kapsel } from './nerven-teile';
import { Reihe, Roehrchen } from './nerven-weitere-teile';

/** Behandlung in drei Schritten: Tabletten, Blutkontrollen, Operation als Ausweg. */
export default function TrigeminusneuralgieBehandlung() {
  return (
    <Zeichnung titel="Behandlung der Trigeminusneuralgie in drei Schritten: Carbamazepin täglich und langsam gesteigert; Blutkontrollen von Blutbild, Leberwerten und Natrium; wenn Tabletten nicht reichen, eine Operation, bei der ein Polster zwischen Blutgefäß und Nerv gelegt wird">
      <Reihe y={130} ab={0.4} etikett="Carbamazepin" unterzeile="täglich, langsam steigern">
        <g transform="translate(-30 -22)">
          <Kapsel />
        </g>
        <g transform="translate(30 30)">
          <Kapsel drehung={20} />
        </g>
      </Reihe>

      <line x1="40" y1="246" x2="680" y2="246" stroke={F.leise} strokeWidth="2" strokeLinecap="round" />

      <Reihe y={360} ab={1.2} etikett="Blutkontrollen" unterzeile="Blutbild, Leber, Natrium">
        <g transform="rotate(18)">
          <Roehrchen />
        </g>
      </Reihe>

      <line x1="40" y1="474" x2="680" y2="474" stroke={F.leise} strokeWidth="2" strokeLinecap="round" />

      <Reihe y={590} ab={2} farbe={F.kupferHell} etikett="Operation" unterzeile="wenn Tabletten nicht reichen">
        {/* Nerv, darüber das Gefäß, dazwischen ein Polster */}
        <path d="M-100 34 L100 34" stroke={F.linie} strokeWidth="38" strokeLinecap="round" />
        <path d="M-100 34 L100 34" stroke={F.petrolHell} strokeWidth="30" strokeLinecap="round" />
        <path d="M-70 -70 Q0 0 70 -70" fill="none" stroke={F.linie} strokeWidth="24" strokeLinecap="round" />
        <path d="M-70 -70 Q0 0 70 -70" fill="none" stroke={F.kupfer} strokeWidth="17" strokeLinecap="round" />
        <rect x="-34" y="-12" width="68" height="20" rx="10" fill={F.creme} stroke={F.linie} strokeWidth="3" />
      </Reihe>
    </Zeichnung>
  );
}
