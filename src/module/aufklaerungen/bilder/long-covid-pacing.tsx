import { Etikett, F, Folge, KONTUR, Unterzeile, Wachsen, Zeichnung } from './bausteine';

const GRENZE_Y = 440;

/**
 * Pacing: Oben die Kraft als Akku. Unten der Tagesverlauf: Zu viel auf einmal geht über die
 * Belastungsgrenze und endet im Crash; Pacing bleibt mit Pausen darunter.
 */
export default function LongCovidPacing() {
  return (
    <Zeichnung titel="Oben ein Akku, nur teilweise geladen: Ihre Kraft. Unten eine gestrichelte Linie, die Belastungsgrenze. Eine Kupferlinie geht weit darüber und stürzt dann ab: zu viel, dann Crash. Eine Petrollinie bleibt mit Pausen gleichmäßig darunter: Pacing">
      {/* Akku */}
      <rect x="200" y="70" width="270" height="110" rx="16" {...KONTUR} strokeWidth="5" fill={F.petrolDunkel} />
      <rect x="470" y="104" width="20" height="42" rx="5" fill={F.linie} />
      {[0, 1, 2].map((i) => (
        <Folge key={i} ab={0.4 + i * 0.4}>
          <rect x={214 + i * 62} y="84" width="52" height="82" rx="7" fill={F.petrolHell} />
        </Folge>
      ))}
      <Etikett x={520} y={124}>
        Ihr Akku
      </Etikett>
      <Unterzeile x={520} y={156}>
        Kraft einteilen
      </Unterzeile>

      {/* Belastungsgrenze */}
      <line x1="60" y1={GRENZE_Y} x2="680" y2={GRENZE_Y} stroke={F.kupferHell} strokeWidth="3" strokeDasharray="12 10" />
      <Unterzeile x={680} y={GRENZE_Y - 16} anker="end">
        Belastungsgrenze
      </Unterzeile>

      {/* zu viel: weit über die Grenze, dann Absturz */}
      <Wachsen
        d="M60 520 Q120 520 160 400 Q190 300 230 300 Q270 300 300 420 Q330 600 380 620 L420 622"
        farbe={F.kupfer}
        breite={6}
        ab={1.6}
        dauer={2}
      />
      <Folge ab={3.4}>
        <Etikett x={400} y={680} anker="middle" farbe={F.kupferHell}>
          zu viel: Crash
        </Etikett>
      </Folge>

      {/* Pacing: gleichmäßig unter der Grenze, mit Pausen */}
      <Wachsen
        d="M60 520 Q100 470 140 470 Q180 470 200 510 Q220 530 240 510 Q260 470 300 470 Q340 470 360 510 Q380 530 400 510 Q420 470 460 470 Q500 470 520 510 Q540 530 560 510 Q580 470 620 470 L680 470"
        farbe={F.petrolHell}
        breite={6}
        ab={3.8}
        dauer={3}
      />
      <Folge ab={5.4}>
        <Etikett x={680} y={578} anker="end" farbe={F.linie}>
          Pacing
        </Etikett>
        <Unterzeile x={680} y={610} anker="end">
          darunter bleiben, Pausen
        </Unterzeile>
      </Folge>
    </Zeichnung>
  );
}
