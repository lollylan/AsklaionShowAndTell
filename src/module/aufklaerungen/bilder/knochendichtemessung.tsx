import { Etikett, F, Unterzeile, Zeichnung, Zeiger } from './bausteine';

// Knochendichtemessung, Blick von oben auf die liegende Person: Der Messarm fährt über den
// Körper, gemessen wird an der Lendenwirbelsäule und an der Hüfte (Kupfer umrandet).
// In Bewegung gleitet der Messarm langsam über Lende und Hüfte und wieder zurück.

const KOERPER =
  'M170 30 C180 190 205 250 205 320 C190 370 165 390 165 440 L175 610 L285 610 L300 500 L315 610 L425 610 L435 440 C435 390 410 370 395 320 C395 250 420 190 430 30 Z';
const WIRBEL = [40, 80, 120, 160, 200, 240, 280, 320];

export default function Knochendichtemessung() {
  return (
    <Zeichnung titel="Knochendichtemessung: Eine Person liegt auf dem Rücken, ein Messarm fährt langsam über den Körper. Gemessen wird an der Lendenwirbelsäule und an der Hüfte.">
      <path d={KOERPER} fill={F.petrolDunkel} stroke={F.linie} strokeWidth="4" strokeLinejoin="round" />

      {/* Wirbelsäule, Becken, Oberschenkelknochen */}
      {WIRBEL.map((y) => (
        <rect key={y} x="278" y={y} width="44" height="32" rx="8" fill={F.creme} opacity={y >= 200 ? 1 : 0.55} />
      ))}
      <path d="M300 360 L268 372 L288 440 L312 440 L332 372 Z" fill={F.creme} opacity="0.7" />
      <path d="M262 372 C210 360 180 390 196 440 C220 450 250 440 276 430 Z" fill={F.creme} opacity="0.7" />
      <path d="M338 372 C390 360 420 390 404 440 C380 450 350 440 324 430 Z" fill={F.creme} opacity="0.7" />
      <path d="M216 470 L232 490 L226 600" fill="none" stroke={F.creme} strokeWidth="24" strokeLinecap="round" strokeLinejoin="round" opacity="0.7" />
      <path d="M384 470 L368 490 L374 600" fill="none" stroke={F.creme} strokeWidth="24" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="214" cy="466" r="20" fill={F.creme} opacity="0.7" />
      <circle cx="386" cy="466" r="20" fill={F.creme} />

      {/* Messfelder */}
      <rect x="258" y="192" width="84" height="168" rx="8" fill={F.kupfer} fillOpacity="0.22" stroke={F.kupfer} strokeWidth="5" />
      <rect x="342" y="436" width="84" height="92" rx="8" fill={F.kupfer} fillOpacity="0.22" stroke={F.kupfer} strokeWidth="5" />

      {/* Schiene und Messarm */}
      <rect x="92" y="30" width="26" height="580" rx="10" fill={F.petrol} stroke={F.leise} strokeWidth="2" />
      <g className="knochendichtemessung-arm">
        <rect x="86" y="100" width="394" height="40" rx="14" fill={F.creme} fillOpacity="0.92" stroke={F.linie} strokeWidth="4" />
        <rect x="270" y="108" width="60" height="24" rx="6" fill={F.petrol} />
      </g>

      <Etikett x={700} y={96} anker="end">
        Messarm
      </Etikett>
      <Unterzeile x={700} y={126} anker="end">
        fährt langsam
      </Unterzeile>
      <Zeiger von={[556, 110]} nach={[474, 120]} />

      <Etikett x={700} y={250} anker="end" farbe={F.kupferHell}>
        Lendenwirbel
      </Etikett>
      <Unterzeile x={700} y={280} anker="end">
        erste Messstelle
      </Unterzeile>
      <Zeiger von={[510, 260]} nach={[344, 276]} />

      <Etikett x={700} y={470} anker="end" farbe={F.kupferHell}>
        Hüfte
      </Etikett>
      <Unterzeile x={700} y={500} anker="end">
        zweite Messstelle
      </Unterzeile>
      <Zeiger von={[520, 480]} nach={[428, 482]} />

      <Etikett x={360} y={672} anker="middle">
        Sehr schwache Röntgenstrahlen
      </Etikett>
      <Unterzeile x={360} y={702} anker="middle">
        keine Spritze, keine Röhre
      </Unterzeile>
    </Zeichnung>
  );
}
