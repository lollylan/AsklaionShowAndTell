import { F, KONTUR, Zeichnung } from './bausteine';
import { Gehirn } from './nerven-teile';
import { Reihe } from './nerven-weitere-teile';

/** Die drei wichtigen Untersuchungen bei Verdacht auf MS. */
export default function MultipleSkleroseDiagnose() {
  return (
    <Zeichnung titel="Drei Untersuchungen bei Verdacht auf Multiple Sklerose: die Kernspintomografie zeigt Entzündungsherde als helle Flecken im Gehirn; Nervenwasser wird mit einer feinen Nadel am unteren Rücken entnommen; eine Messung prüft, wie schnell der Sehnerv leitet">
      <Reihe y={130} ab={0.4} etikett="Kernspin (MRT)" unterzeile="Herde als helle Flecken">
        <g transform="translate(-4 -14) scale(0.6)">
          <Gehirn>
            {[
              [-90, -30, 15],
              [-20, -70, 12],
              [50, -20, 16],
              [-40, 20, 11],
              [110, -50, 12],
            ].map(([x, y, r]) => (
              <circle key={x} cx={x} cy={y} r={r} fill={F.creme} />
            ))}
          </Gehirn>
        </g>
      </Reihe>

      <line x1="40" y1="246" x2="680" y2="246" stroke={F.leise} strokeWidth="2" strokeLinecap="round" />

      <Reihe y={360} ab={1.2} etikett="Nervenwasser" unterzeile="feine Nadel am Rücken">
        {/* Wirbel von der Seite, Nadel zwischen zwei Wirbeln, Tropfen ins Röhrchen */}
        {[-62, -18, 26].map((y) => (
          <rect key={y} x="-80" y={y} width="62" height="36" rx="10" {...KONTUR} fill={F.creme} />
        ))}
        <path d="M-12 17 L70 17" {...KONTUR} stroke={F.leise} strokeWidth="3" />
        <rect x="70" y="9" width="22" height="16" rx="3" {...KONTUR} strokeWidth="3" fill={F.petrolHell} />
        <path d="M81 34 Q74 46 81 50 Q88 46 81 34 Z" fill={F.kupferHell} />
        <path d="M68 58 L68 78 Q68 88 81 88 Q94 88 94 78 L94 58" {...KONTUR} strokeWidth="3" />
      </Reihe>

      <line x1="40" y1="474" x2="680" y2="474" stroke={F.leise} strokeWidth="2" strokeLinecap="round" />

      <Reihe y={590} ab={2} etikett="Sehnerv-Messung" unterzeile="wie schnell leitet er?">
        <path d="M-90 0 Q-50 -40 -10 0 Q-50 40 -90 0 Z" {...KONTUR} fill={F.creme} />
        <circle cx="-50" cy="0" r="17" fill={F.petrol} stroke={F.linie} strokeWidth="3" />
        <circle cx="-50" cy="0" r="7" fill={F.tief} />
        <path d="M0 0 L22 0 L34 -30 L50 30 L62 0 L96 0" {...KONTUR} stroke={F.kupferHell} />
      </Reihe>
    </Zeichnung>
  );
}
