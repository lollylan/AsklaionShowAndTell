import { Etikett, F, Folge, KONTUR, Unterzeile, Zeichnung, Zeiger } from './bausteine';

/** Hoden von der Seite mit Nebenhoden und Samenstrang; am Kopf des Nebenhodens eine Zyste. */
export default function Hodenzyste() {
  return (
    <Zeichnung titel="Hoden von der Seite: Oben und hinten liegt ihm der Nebenhoden auf, von oben kommt der Samenstrang. Am Kopf des Nebenhodens sitzt eine runde, flüssigkeitsgefüllte Zyste, getrennt vom Hoden">
      {/* Samenstrang */}
      <path d="M430 60 C430 120 440 170 450 220" fill="none" stroke={F.linie} strokeWidth="30" strokeLinecap="round" />
      <path d="M430 60 C430 120 440 170 450 220" fill="none" stroke={F.petrolDunkel} strokeWidth="22" strokeLinecap="round" />

      {/* Hoden */}
      <ellipse cx="330" cy="420" rx="150" ry="190" transform="rotate(-18 330 420)" {...KONTUR} fill={F.petrol} />

      {/* Nebenhoden: Kopf oben, Körper und Schwanz an der Rückseite */}
      <path
        d="M380 250 C450 210 520 240 520 300 C520 380 500 470 460 560 C440 600 410 610 404 590 C420 520 448 440 450 360 C452 316 420 296 380 290 Z"
        {...KONTUR}
        fill={F.petrolHell}
      />

      <Folge ab={0.8}>
        <g className="hodenzyste-zyste-form">
          <circle cx="510" cy="232" r="54" fill={F.leise} stroke={F.linie} strokeWidth="4" />
          <ellipse cx="494" cy="214" rx="13" ry="8" fill={F.creme} opacity="0.55" />
        </g>
        <Zeiger von={[620, 330]} nach={[548, 268]} />
        <Etikett x={680} y={366} anker="end">
          Zyste
        </Etikett>
        <Unterzeile x={680} y={400} anker="end">
          am Nebenhoden
        </Unterzeile>
      </Folge>

      <Zeiger von={[150, 640]} nach={[260, 520]} />
      <Etikett x={40} y={676}>
        Hoden
      </Etikett>
      <Zeiger von={[600, 520]} nach={[492, 440]} />
      <Etikett x={680} y={556} anker="end">
        Nebenhoden
      </Etikett>
      <Unterzeile x={410} y={50} anker="end">
        Samenstrang
      </Unterzeile>
    </Zeichnung>
  );
}
