import { Etikett, F, Folge, KONTUR, Unterzeile, Wachsen, Zeichnung } from './bausteine';

// Pflastertest (Epikutantest): zwei Pflaster mit Kammern auf dem oberen Rücken, eine Kammer
// hat reagiert. Darunter der Zeitplan: aufkleben, nach zwei Tagen abnehmen und ablesen,
// am dritten oder vierten Tag noch einmal ablesen.

function Streifen({ x, positiv }: { x: number; positiv?: number }) {
  const kammern = [];
  for (let i = 0; i < 10; i++) {
    const cx = x + 26 + (i % 2) * 38;
    const cy = 152 + Math.floor(i / 2) * 39;
    kammern.push(
      i === positiv ? (
        <Folge key={i} ab={3.4} von={0}>
          <circle cx={cx} cy={cy} r="22" fill={F.kupferHell} opacity="0.8" />
          <circle cx={cx} cy={cy} r="12" fill={F.kupfer} stroke={F.tief} strokeWidth="2" />
        </Folge>
      ) : (
        <circle key={i} cx={cx} cy={cy} r="12" fill={F.petrolHell} stroke={F.tief} strokeWidth="2" />
      ),
    );
  }
  return (
    <g>
      <rect x={x} y="126" width="90" height="208" rx="10" fill={F.linie} stroke={F.leise} strokeWidth="3" />
      {kammern}
    </g>
  );
}

const TAGE: { x: number; anker: 'start' | 'middle' | 'end'; tag: string; was: string; ab: number }[] = [
  { x: 110, anker: 'start', tag: 'Tag 0', was: 'aufkleben', ab: 0.4 },
  { x: 360, anker: 'middle', tag: 'Tag 2', was: '1. Ablesen', ab: 1.8 },
  { x: 610, anker: 'end', tag: 'Tag 3 oder 4', was: '2. Ablesen', ab: 3.2 },
];

export default function AllergietestPflaster() {
  return (
    <Zeichnung titel="Pflastertest: Zwei Pflaster mit kleinen Kammern kleben auf dem oberen Rücken, eine Kammer zeigt eine gerötete Reaktion. Zeitplan: an Tag 0 aufkleben, an Tag 2 abnehmen und ablesen, an Tag 3 oder 4 wieder ablesen. Der Rücken soll in dieser Zeit trocken bleiben.">
      {/* Rücken */}
      <path
        d="M330 30 C330 76 230 84 190 120 C158 150 180 310 212 420 L508 420 C540 310 562 150 530 120 C490 84 390 76 390 30"
        {...KONTUR}
        fill={F.creme}
      />
      <Streifen x={258} />
      <Streifen x={372} positiv={3} />

      {/* Zeitplan */}
      <Wachsen d="M110 500 L610 500" farbe={F.leise} breite={4} dauer={3} ab={0.4} />
      {TAGE.map((t) => (
        <Folge key={t.tag} ab={t.ab}>
          <circle cx={t.x} cy={500} r="13" fill={t.ab > 1 ? F.kupfer : F.petrolHell} stroke={F.linie} strokeWidth="4" />
          <Etikett x={t.anker === 'start' ? t.x - 16 : t.anker === 'end' ? t.x + 16 : t.x} y={556} anker={t.anker}>
            {t.tag}
          </Etikett>
          <Unterzeile x={t.anker === 'start' ? t.x - 16 : t.anker === 'end' ? t.x + 16 : t.x} y={586} anker={t.anker}>
            {t.was}
          </Unterzeile>
        </Folge>
      ))}

      <Etikett x={360} y={668} anker="middle">
        Rücken trocken halten
      </Etikett>
    </Zeichnung>
  );
}
