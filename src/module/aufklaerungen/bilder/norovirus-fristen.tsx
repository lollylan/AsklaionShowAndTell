import { Etikett, F, KONTUR, Unterzeile, Wachsen, Zeichnung } from './bausteine';

// Die Frist für alles: zwei Tage nach dem letzten Erbrechen oder Durchfall. Darunter, wofür sie
// gilt (Zuhause, Kita, Küche, Klinik und Heim), und der Hinweis auf zwei Wochen Sorgfalt.

const SPALTEN = [105, 275, 445, 615];
const Y = 420;

export default function NorovirusFristen() {
  const [a, b, c, d] = SPALTEN;
  return (
    <Zeichnung titel="Fristen bei Norovirus: Zwei Tage nach dem letzten Erbrechen oder Durchfall dürfen Sie wieder unter Leute. Das gilt für das Zuhausebleiben, die Kita bei Kindern unter sechs Jahren, die Arbeit mit Lebensmitteln und Besuche in Klinik und Pflegeheim. Danach noch zwei Wochen besonders auf saubere Hände und Toilette achten.">
      {/* Uhr: zwei Tage */}
      <circle cx="150" cy="170" r="92" fill={F.petrolDunkel} stroke={F.linie} strokeWidth="4" />
      <Wachsen d="M150 96 A74 74 0 1 1 149.9 96" farbe={F.kupfer} breite={22} dauer={2.4} ab={0.4} kappe="butt" />
      <circle cx="150" cy="170" r="92" {...KONTUR} />
      <path d="M150 170 L150 118 M150 170 L186 190" {...KONTUR} strokeWidth="6" />
      <circle cx="150" cy="170" r="8" fill={F.linie} />

      <Etikett x={280} y={140} farbe={F.kupferHell}>
        2 Tage warten
      </Etikett>
      <Unterzeile x={280} y={176}>
        nach dem letzten Erbrechen
      </Unterzeile>
      <Unterzeile x={280} y={204}>
        oder Durchfall
      </Unterzeile>

      <Unterzeile x={360} y={318} anker="middle">
        Erst dann wieder:
      </Unterzeile>

      {/* Haus */}
      <path d={`M${a - 48} ${Y} L${a} ${Y - 46} L${a + 48} ${Y} L${a + 48} ${Y + 50} L${a - 48} ${Y + 50} Z`} {...KONTUR} fill={F.petrol} />
      <rect x={a - 12} y={Y + 14} width="24" height="36" rx="3" fill={F.tief} stroke={F.linie} strokeWidth="3" />

      {/* Kita: Bauklötze */}
      <rect x={b - 46} y={Y + 6} width="44" height="44" rx="6" {...KONTUR} fill={F.petrolHell} />
      <rect x={b + 2} y={Y + 6} width="44" height="44" rx="6" {...KONTUR} fill={F.petrol} />
      <rect x={b - 22} y={Y - 40} width="44" height="44" rx="6" {...KONTUR} fill={F.kupferHell} />

      {/* Küche: Kochmütze */}
      <path d={`M${c - 34} ${Y + 10} C${c - 70} ${Y - 4} ${c - 50} ${Y - 52} ${c - 18} ${Y - 36} C${c - 8} ${Y - 62} ${c + 28} ${Y - 58} ${c + 26} ${Y - 34} C${c + 60} ${Y - 46} ${c + 66} ${Y} ${c + 34} ${Y + 10} Z`} {...KONTUR} fill={F.creme} />
      <rect x={c - 34} y={Y + 10} width="68" height="40" rx="6" {...KONTUR} fill={F.creme} />

      {/* Klinik: Haus mit Kreuz */}
      <rect x={d - 50} y={Y - 44} width="100" height="94" rx="8" {...KONTUR} fill={F.petrol} />
      <path d={`M${d} ${Y - 26} L${d} ${Y + 14} M${d - 20} ${Y - 6} L${d + 20} ${Y - 6}`} stroke={F.creme} strokeWidth="12" strokeLinecap="round" />

      <Etikett x={a} y={Y + 96} anker="middle">
        Zuhause
      </Etikett>
      <Unterzeile x={a} y={Y + 124} anker="middle">
        verlassen
      </Unterzeile>
      <Etikett x={b} y={Y + 96} anker="middle">
        Kita
      </Etikett>
      <Unterzeile x={b} y={Y + 124} anker="middle">
        unter 6 Jahren
      </Unterzeile>
      <Etikett x={c} y={Y + 96} anker="middle">
        Küche
      </Etikett>
      <Unterzeile x={c} y={Y + 124} anker="middle">
        Lebensmittel
      </Unterzeile>
      <Etikett x={d} y={Y + 96} anker="middle">
        Besuch
      </Etikett>
      <Unterzeile x={d} y={Y + 124} anker="middle">
        Klinik, Heim
      </Unterzeile>

      <rect x="60" y="590" width="600" height="90" rx="22" fill={F.petrolDunkel} stroke={F.leise} strokeWidth="2" />
      <Etikett x={360} y={628} anker="middle">
        Danach noch 2 Wochen
      </Etikett>
      <Unterzeile x={360} y={660} anker="middle">
        Hände und Toilette besonders sauber halten
      </Unterzeile>
    </Zeichnung>
  );
}
