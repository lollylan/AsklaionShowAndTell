import { Etikett, F, Folge, KONTUR, Unterzeile, Zeichnung, Zeiger } from './bausteine';

// Die Darmwand im Schnitt mit den drei Wuchsformen: gestielt, breit aufsitzend, flach.

const OBERKANTE = 'M0 474 C120 458 240 458 360 470 C480 482 600 482 720 464';

export default function Darmpolypen() {
  return (
    <Zeichnung titel="Schnitt durch die Darmwand mit drei Polypen: einer an einem Stiel wie ein Pilz, einer breit aufsitzend wie eine Kuppel und einer ganz flach.">
      <Etikett x={360} y={86} anker="middle">
        Polypen wachsen aus der Schleimhaut
      </Etikett>

      <Folge ab={0.4}>
        <path d="M140 470 L143 404 L157 404 L160 470 Z" fill={F.kupfer} />
        <circle cx="150" cy="372" r="40" fill={F.kupfer} stroke={F.kupferHell} strokeWidth="4" />
        <Etikett x={150} y={236} anker="middle" farbe={F.kupferHell}>
          gestielt
        </Etikett>
        <Unterzeile x={150} y={268} anker="middle">
          wie ein Pilz
        </Unterzeile>
      </Folge>
      <Folge ab={1.6}>
        <path d="M296 472 C296 380 424 380 424 474 Z" fill={F.kupfer} stroke={F.kupferHell} strokeWidth="4" strokeLinejoin="round" />
        <Etikett x={360} y={236} anker="middle" farbe={F.kupferHell}>
          breit
        </Etikett>
        <Unterzeile x={360} y={268} anker="middle">
          sitzt breit auf
        </Unterzeile>
        <Zeiger von={[360, 284]} nach={[360, 394]} />
      </Folge>
      <Folge ab={2.8}>
        <path d="M496 482 C506 446 636 444 646 478 Z" fill={F.kupfer} stroke={F.kupferHell} strokeWidth="4" strokeLinejoin="round" />
        <Etikett x={572} y={236} anker="middle" farbe={F.kupferHell}>
          flach
        </Etikett>
        <Unterzeile x={572} y={268} anker="middle">
          kaum erhaben
        </Unterzeile>
        <Zeiger von={[572, 284]} nach={[572, 446]} />
      </Folge>

      <path d={`${OBERKANTE} L720 720 L0 720 Z`} fill={F.petrol} />
      <path d={OBERKANTE} {...KONTUR} />
      <path d="M0 548 C140 532 280 538 420 550 C540 560 640 550 720 540" fill="none" stroke={F.petrolHell} strokeWidth="4" strokeLinecap="round" />

      <Etikett x={360} y={626} anker="middle">
        Darmschleimhaut
      </Etikett>
      <Unterzeile x={360} y={660} anker="middle">
        meist ohne Beschwerden
      </Unterzeile>
    </Zeichnung>
  );
}
