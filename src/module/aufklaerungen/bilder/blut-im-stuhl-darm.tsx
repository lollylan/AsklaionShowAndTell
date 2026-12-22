import { Etikett, F, Folge, Unterzeile, Zeichnung, Zeiger } from './bausteine';

// Blutungsquellen im Dickdarm: Entzündung, Polyp, Divertikel, Tumor.

const DARM =
  'M150 590 L150 250 Q150 190 210 190 L510 190 Q570 190 570 250 L570 440 Q570 520 490 520 L440 520 Q380 520 380 580 L380 672';

export default function BlutImStuhlDarm() {
  return (
    <Zeichnung titel="Der Dickdarm als Rahmen mit vier möglichen Blutungsquellen: eine entzündete Strecke, ein Polyp, Divertikel als kleine Ausstülpungen und ein Tumor.">
      <path d={DARM} fill="none" stroke={F.linie} strokeWidth="72" strokeLinecap="round" strokeLinejoin="round" />
      {/* Divertikel: Säckchen außen an der Wand, eines blutet */}
      <circle cx="610" cy="300" r="17" fill={F.kupfer} stroke={F.linie} strokeWidth="4" />
      <circle cx="610" cy="356" r="17" fill={F.petrol} stroke={F.linie} strokeWidth="4" />
      <circle cx="610" cy="412" r="17" fill={F.petrol} stroke={F.linie} strokeWidth="4" />
      <path d={DARM} fill="none" stroke={F.petrol} strokeWidth="64" strokeLinecap="round" strokeLinejoin="round" />

      <Etikett x={360} y={110} anker="middle">
        Dickdarm
      </Etikett>

      {/* Entzündung */}
      <Folge ab={0.4}>
        <path d="M150 300 L150 500" fill="none" stroke={F.kupfer} strokeWidth="64" />
        <Etikett x={222} y={448}>
          Entzündung
        </Etikett>
        <Unterzeile x={222} y={480}>
          blutiger Durchfall
        </Unterzeile>
        <Zeiger von={[214, 440]} nach={[160, 440]} />
      </Folge>

      {/* Polyp */}
      <Folge ab={1.6}>
        <path d="M352 222 L354 204 L366 204 L368 222 Z" fill={F.kupfer} />
        <circle cx="360" cy="192" r="15" fill={F.kupfer} stroke={F.kupferHell} strokeWidth="3" />
        <Etikett x={222} y={296}>
          Polyp
        </Etikett>
        <Zeiger von={[300, 280]} nach={[352, 204]} />
      </Folge>

      {/* Divertikel */}
      <Folge ab={2.8}>
        <Etikett x={522} y={348} anker="end">
          Divertikel
        </Etikett>
        <Unterzeile x={522} y={380} anker="end">
          kräftig, ohne Schmerz
        </Unterzeile>
        <Zeiger von={[530, 334]} nach={[608, 302]} />
      </Folge>

      {/* Tumor */}
      <Folge ab={4}>
        <path
          d="M440 496 C458 484 486 488 498 502 C512 518 500 544 478 548 C456 552 432 540 432 520 C432 510 434 500 440 496 Z"
          fill={F.kupfer}
          stroke={F.kupferHell}
          strokeWidth="3"
        />
        <Etikett x={460} y={628}>
          Tumor
        </Etikett>
        <Unterzeile x={460} y={660}>
          oft unbemerkt
        </Unterzeile>
        <Zeiger von={[476, 600]} nach={[468, 524]} />
      </Folge>
    </Zeichnung>
  );
}
