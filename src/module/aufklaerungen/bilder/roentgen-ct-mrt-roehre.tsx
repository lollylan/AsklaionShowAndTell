import { Etikett, F, Folge, Unterzeile, Zeichnung, Zeiger } from './bausteine';

// MRT von der Seite, aufgeschnitten: Die Person liegt in der Röhre, um sie herum der Magnet.
// Sie trägt einen Gehörschutz und hält die Klingel in der Hand. In Bewegung erscheinen
// Gehörschutz, Klingel und der Hinweis zum Stillliegen nacheinander.

export default function RoentgenCtMrtRoehre() {
  return (
    <Zeichnung titel="MRT von der Seite, aufgeschnitten: Eine Person liegt auf einer Liege in einer Röhre, die vorn und hinten offen ist. Um die Röhre liegt ein starker Magnet. Die Person trägt einen Gehörschutz und hält eine Klingel in der Hand.">
      {/* Magnet oben und unten, dazwischen die Röhre */}
      <rect x="150" y="190" width="440" height="100" rx="18" fill={F.creme} stroke={F.linie} strokeWidth="4" />
      <rect x="150" y="430" width="440" height="100" rx="18" fill={F.creme} stroke={F.linie} strokeWidth="4" />
      <rect x="150" y="290" width="440" height="140" fill={F.tief} />
      <path d="M190 240 L550 240 M190 480 L550 480" stroke={F.petrol} strokeWidth="18" strokeLinecap="round" strokeDasharray="2 30" />

      {/* Liege */}
      <path d="M40 414 L680 414" stroke={F.linie} strokeWidth="12" strokeLinecap="round" />
      <path d="M90 420 L90 560 M630 420 L630 560" stroke={F.leise} strokeWidth="8" strokeLinecap="round" />

      {/* Person */}
      <path d="M300 378 L470 378" stroke={F.petrolHell} strokeWidth="56" strokeLinecap="round" />
      <path d="M470 384 L660 388" stroke={F.petrolHell} strokeWidth="38" strokeLinecap="round" />
      <path d="M320 368 L430 372" stroke={F.petrol} strokeWidth="18" strokeLinecap="round" />
      <circle cx="240" cy="372" r="34" fill={F.creme} stroke={F.linie} strokeWidth="4" />

      {/* Gehörschutz */}
      <Folge ab={0.8}>
        <path d="M212 352 A34 34 0 0 1 268 352" fill="none" stroke={F.kupfer} strokeWidth="7" strokeLinecap="round" />
        <rect x="228" y="358" width="24" height="32" rx="10" fill={F.kupfer} stroke={F.linie} strokeWidth="3" />
      </Folge>

      {/* Klingel in der Hand */}
      <Folge ab={2}>
        <circle cx="440" cy="360" r="14" fill={F.kupfer} stroke={F.linie} strokeWidth="3" />
        <path d="M452 352 C500 320 560 330 640 300" fill="none" stroke={F.kupferHell} strokeWidth="3" />
      </Folge>

      <Etikett x={370} y={56} anker="middle">
        Starker Magnet
      </Etikett>
      <Unterzeile x={370} y={86} anker="middle">
        keine Röntgenstrahlen
      </Unterzeile>
      <Zeiger von={[370, 100]} nach={[370, 200]} />

      <Etikett x={30} y={120}>
        Gehörschutz
      </Etikett>
      <Unterzeile x={30} y={150}>
        es klopft laut
      </Unterzeile>
      <Zeiger von={[110, 162]} nach={[226, 346]} />

      <Etikett x={700} y={120} anker="end" farbe={F.kupferHell}>
        Klingel
      </Etikett>
      <Unterzeile x={700} y={150} anker="end">
        für den Notfall
      </Unterzeile>
      <Zeiger von={[640, 162]} nach={[640, 296]} />

      <Folge ab={3.2}>
        <Etikett x={360} y={622} anker="middle">
          Still liegen, oft 30 Minuten und länger
        </Etikett>
        <Unterzeile x={360} y={656} anker="middle">
          Die Röhre ist vorn und hinten offen
        </Unterzeile>
      </Folge>
    </Zeichnung>
  );
}
