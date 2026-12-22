import { Etikett, F, Folge, KONTUR, Unterzeile, Wachsen, Zeichnung } from './bausteine';

// Zeitstrahl: bis Ende 2029 Entscheidungslösung (nur mit Zustimmung), ab 1. Januar 2030
// Widerspruchsregelung. Darunter die Altersgrenzen für Jugendliche.

const Y = 150;
const WENDE = 360;

export default function OrganspendeRecht() {
  return (
    <Zeichnung spiegelbar titel="Rechtslage zur Organspende: Bis Ende 2029 ist eine Entnahme nur mit Zustimmung möglich, sonst entscheiden die Angehörigen. Ab dem 1. Januar 2030 gilt die Widerspruchsregelung: Wer nicht spenden will, widerspricht. Für unter 18-Jährige gilt sie nicht; ab 14 Jahren kann man widersprechen, ab 16 Jahren zustimmen.">
      {/* Zeitstrahl */}
      <line x1="60" y1={Y} x2="660" y2={Y} stroke={F.petrolDunkel} strokeWidth="20" strokeLinecap="round" />
      <line x1="60" y1={Y} x2={WENDE} y2={Y} stroke={F.petrolHell} strokeWidth="20" strokeLinecap="round" />
      <Wachsen d={`M${WENDE} ${Y} L654 ${Y}`} farbe={F.kupfer} breite={20} dauer={1.8} ab={1.6} />
      <path d={`M640 ${Y - 22} L672 ${Y} L640 ${Y + 22} Z`} fill={F.kupfer} />
      <line x1={WENDE} y1={Y - 44} x2={WENDE} y2={Y + 300} stroke={F.linie} strokeWidth="4" strokeLinecap="round" strokeDasharray="2 12" />
      <Etikett x={WENDE} y={Y - 62} anker="middle">
        1. Januar 2030
      </Etikett>

      {/* heute */}
      <g transform="translate(200 270)">
        <circle cx="0" cy="0" r="44" fill={F.petrolHell} stroke={F.linie} strokeWidth="4" />
        <path d="M-20 2 L-6 16 L22 -14" {...KONTUR} strokeWidth="8" className="zeichnung__aufrecht" />
      </g>
      <Etikett x={200} y={360} anker="middle">
        Bis Ende 2029
      </Etikett>
      <Unterzeile x={200} y={394} anker="middle" farbe={F.linie}>
        nur mit Zustimmung
      </Unterzeile>
      <Unterzeile x={200} y={424} anker="middle">
        sonst: Angehörige
      </Unterzeile>

      {/* ab 2030 */}
      <Folge ab={2.2}>
        <g transform="translate(520 270)">
          <circle cx="0" cy="0" r="44" fill={F.kupfer} stroke={F.linie} strokeWidth="4" />
          <path d="M-16 -16 L16 16 M16 -16 L-16 16" {...KONTUR} strokeWidth="8" />
        </g>
        <Etikett x={520} y={360} anker="middle" farbe={F.kupferHell}>
          Ab 2030
        </Etikett>
        <Unterzeile x={520} y={394} anker="middle" farbe={F.linie}>
          wer nicht will,
        </Unterzeile>
        <Unterzeile x={520} y={424} anker="middle" farbe={F.linie}>
          widerspricht
        </Unterzeile>
      </Folge>

      {/* Jugendliche */}
      <Folge ab={3.6}>
        <line x1="60" y1="490" x2="660" y2="490" stroke={F.leise} strokeWidth="2" strokeDasharray="4 10" strokeLinecap="round" />
        <Etikett x={360} y={540} anker="middle">
          Unter 18 gilt das Neue nicht
        </Etikett>
        <rect x="90" y="574" width="250" height="96" rx="14" fill={F.petrolDunkel} stroke={F.leise} strokeWidth="3" />
        <Etikett x={215} y={616} anker="middle">
          ab 14 Jahren
        </Etikett>
        <Unterzeile x={215} y={648} anker="middle">
          selbst widersprechen
        </Unterzeile>
        <rect x="380" y="574" width="250" height="96" rx="14" fill={F.petrolDunkel} stroke={F.leise} strokeWidth="3" />
        <Etikett x={505} y={616} anker="middle">
          ab 16 Jahren
        </Etikett>
        <Unterzeile x={505} y={648} anker="middle">
          selbst zustimmen
        </Unterzeile>
      </Folge>
    </Zeichnung>
  );
}
