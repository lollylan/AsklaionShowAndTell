import { Etikett, F, Folge, Unterzeile, Zeichnung, Zeiger } from './bausteine';
import { Blitz } from './nerven-teile';

/** Ein Blutgefäß drückt nahe am Hirnstamm auf den Trigeminus. */
export default function TrigeminusneuralgieUrsache() {
  return (
    <Zeichnung titel="Der Trigeminus, der Gefühlsnerv des Gesichts, tritt aus dem Hirnstamm aus und teilt sich in drei Äste. Kurz nach dem Austritt liegt ein Blutgefäß als Schlinge auf dem Nerv und drückt auf ihn. An der Druckstelle leidet die Hülle des Nervs, Schmerzsignale laufen ins Gesicht">
      {/* Hirnstamm */}
      <path d="M70 110 Q200 90 236 180 Q262 320 232 470 Q210 600 150 650 L70 650 Z" fill={F.petrolDunkel} stroke={F.linie} strokeWidth="4" strokeLinejoin="round" />
      <Etikett x={40} y={70}>
        Hirnstamm
      </Etikett>

      {/* Trigeminus mit drei Ästen */}
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M236 340 L590 340 M590 340 L694 270 M590 340 L694 340 M590 340 L694 410" stroke={F.linie} strokeWidth="50" />
        <path d="M236 340 L590 340 M590 340 L694 270 M590 340 L694 340 M590 340 L694 410" stroke={F.petrolHell} strokeWidth="42" />
      </g>
      <Etikett x={400} y={292}>
        Trigeminus
      </Etikett>

      {/* Blutgefäß als Schlinge über dem Nerv */}
      <g fill="none" strokeLinecap="round">
        <path d="M300 60 C310 230 262 300 322 322 C392 346 350 500 286 650" stroke={F.linie} strokeWidth="34" />
        <path d="M300 60 C310 230 262 300 322 322 C392 346 350 500 286 650" stroke={F.kupfer} strokeWidth="26" />
      </g>
      <Etikett x={470} y={110} farbe={F.kupferHell}>
        Blutgefäß
      </Etikett>
      <Zeiger von={[460, 104]} nach={[312, 170]} />

      {/* Druckstelle */}
      <g fill="none" stroke={F.creme} strokeWidth="4" strokeLinecap="round">
        <path d="M300 376 L292 394 M330 380 L330 400 M360 376 L368 394" />
      </g>

      <Folge ab={1.2}>
        <g transform="translate(450 340)">
          <Blitz />
        </g>
      </Folge>
      <Folge ab={1.8}>
        <g transform="translate(540 340)">
          <Blitz />
        </g>
      </Folge>
      <Folge ab={2.4}>
        <g transform="translate(640 340)">
          <Blitz />
        </g>
      </Folge>

      <Etikett x={480} y={530} farbe={F.kupferHell}>
        Druckstelle
      </Etikett>
      <Unterzeile x={480} y={562}>
        die Hülle leidet,
      </Unterzeile>
      <Unterzeile x={480} y={590}>
        Schmerzsignale
      </Unterzeile>
      <Zeiger von={[470, 520]} nach={[346, 358]} />
    </Zeichnung>
  );
}
