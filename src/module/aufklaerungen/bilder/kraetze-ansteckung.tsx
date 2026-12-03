import { Etikett, F, KONTUR, Unterzeile, Zeichnung } from './bausteine';
import { Koerper } from './polymyalgia-rheumatica';

// Ansteckung: enger, längerer Hautkontakt (ja), Wäsche und Polster (selten), Haustiere (nein);
// darunter die Zeitachse – ansteckend schon Wochen vor dem ersten Juckreiz.

const SPALTEN = [130, 360, 590];
const ICON_Y = 200;

function Zeichen({ x, art }: { x: number; art: 'ja' | 'selten' | 'nein' }) {
  const y = ICON_Y + 120;
  if (art === 'ja') {
    return <circle cx={x} cy={y} r="22" fill={F.kupfer} stroke={F.linie} strokeWidth="3" />;
  }
  if (art === 'selten') {
    return <circle cx={x} cy={y} r="22" fill="none" stroke={F.kupferHell} strokeWidth="4" strokeDasharray="6 6" />;
  }
  return (
    <g>
      <circle cx={x} cy={y} r="22" fill="none" stroke={F.leise} strokeWidth="4" />
      <path d={`M${x - 14} ${y - 14} L${x + 14} ${y + 14}`} stroke={F.leise} strokeWidth="4" strokeLinecap="round" />
    </g>
  );
}

export default function KraetzeAnsteckung() {
  const [a, b, c] = SPALTEN;
  return (
    <Zeichnung titel="Wie Krätze übertragen wird: vor allem bei engem, längerem Hautkontakt, selten über Wäsche oder Polster, nicht über Haustiere. Darunter eine Zeitachse: Bis zum ersten Juckreiz vergehen zwei bis fünf Wochen, ansteckend ist man schon vorher.">
      {/* Zwei Menschen dicht beieinander */}
      <g transform={`translate(${a - 120} ${ICON_Y - 140}) scale(0.34)`}>
        <Koerper praefix="kraetze-ansteckung-1" />
      </g>
      <g transform={`translate(${a - 50} ${ICON_Y - 140}) scale(0.34)`}>
        <Koerper praefix="kraetze-ansteckung-2" />
      </g>
      <Zeichen x={a} art="ja" />

      {/* Bettwäsche / Handtuch */}
      <rect x={b - 70} y={ICON_Y - 100} width="140" height="170" rx="10" fill={F.petrolHell} stroke={F.linie} strokeWidth="4" />
      <rect x={b - 70} y={ICON_Y - 100} width="140" height="40" rx="10" fill={F.petrol} stroke={F.linie} strokeWidth="4" />
      {[ICON_Y + 0, ICON_Y + 30].map((y) => (
        <path key={y} d={`M${b - 50} ${y} L${b + 50} ${y}`} stroke={F.leise} strokeWidth="3" strokeLinecap="round" />
      ))}
      <Zeichen x={b} art="selten" />

      {/* Katze */}
      <ellipse cx={c + 10} cy={ICON_Y + 30} rx="62" ry="40" {...KONTUR} fill={F.petrol} />
      <circle cx={c - 46} cy={ICON_Y - 20} r="34" {...KONTUR} fill={F.petrol} />
      <path d={`M${c - 72} ${ICON_Y - 40} L${c - 70} ${ICON_Y - 78} L${c - 50} ${ICON_Y - 52}`} {...KONTUR} fill={F.petrol} />
      <path d={`M${c - 40} ${ICON_Y - 54} L${c - 24} ${ICON_Y - 82} L${c - 16} ${ICON_Y - 40}`} {...KONTUR} fill={F.petrol} />
      <path d={`M${c + 70} ${ICON_Y + 30} C${c + 110} ${ICON_Y + 20} ${c + 100} ${ICON_Y - 40} ${c + 80} ${ICON_Y - 50}`} {...KONTUR} />
      <Zeichen x={c} art="nein" />

      <Etikett x={a} y={ICON_Y + 190} anker="middle" farbe={F.kupferHell}>
        Enger Kontakt
      </Etikett>
      <Unterzeile x={a} y={ICON_Y + 220} anker="middle">
        Haut an Haut, länger
      </Unterzeile>
      <Etikett x={b} y={ICON_Y + 190} anker="middle">
        Wäsche
      </Etikett>
      <Unterzeile x={b} y={ICON_Y + 220} anker="middle">
        selten, auch Polster
      </Unterzeile>
      <Etikett x={c} y={ICON_Y + 190} anker="middle">
        Haustiere
      </Etikett>
      <Unterzeile x={c} y={ICON_Y + 220} anker="middle">
        nein
      </Unterzeile>

      {/* Zeitachse */}
      <path d="M80 560 L640 560" stroke={F.linie} strokeWidth="4" strokeLinecap="round" markerEnd="url(#pfeilspitze)" />
      <circle cx="100" cy="560" r="10" fill={F.kupfer} />
      <circle cx="560" cy="560" r="10" fill={F.linie} />
      <rect x="110" y="580" width="530" height="16" rx="8" fill={F.kupfer} />
      <Unterzeile x={100} y={530} anker="middle">
        Ansteckung
      </Unterzeile>
      <Unterzeile x={560} y={530} anker="middle">
        erster Juckreiz
      </Unterzeile>
      <Etikett x={330} y={530} anker="middle">
        2 bis 5 Wochen
      </Etikett>
      <Etikett x={375} y={636} anker="middle" farbe={F.kupferHell}>
        schon ansteckend
      </Etikett>
    </Zeichnung>
  );
}
