import { Etikett, F, Folge, KONTUR, Unterzeile, Zeichnung, Zeiger } from './bausteine';

// Bettwanzen erkennen: ein Bett von der Seite mit den typischen Verstecken (Bettgestell,
// Matratzennaht, hinter Bildern, Fußleiste) und den schwarzen Kotpunkten; unten die Wanze
// vergrößert. In Bewegung tauchen die Wanzen in ihren Verstecken nacheinander auf.

function Wanze({ x, y, g = 1 }: { x: number; y: number; g?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${g})`}>
      <ellipse cx="0" cy="0" rx="11" ry="8" fill={F.kupfer} stroke={F.kupferHell} strokeWidth="2" />
      <circle cx="-11" cy="0" r="4" fill={F.kupfer} />
    </g>
  );
}

export default function InsektensticheBettwanzen() {
  return (
    <Zeichnung titel="Bettwanzen verstecken sich nahe am Bett: im Bettgestell, in Matratzennähten, hinter Bildern und Fußleisten. Verräterisch sind schwarze Kotpunkte. Die Wanze ist flach, rotbraun und fünf bis sechs Millimeter groß.">
      <Etikett x={360} y={70} anker="middle">
        Verstecke nahe am Bett
      </Etikett>

      {/* Boden, Fußleiste, Bild */}
      <rect x="40" y="496" width="640" height="18" fill={F.petrolDunkel} stroke={F.leise} strokeWidth="2" />
      <rect x="330" y="140" width="100" height="76" rx="4" {...KONTUR} fill={F.petrol} />
      <path d="M344 200 L372 168 L392 188 L404 176 L418 200 Z" fill={F.petrolHell} />

      {/* Bett */}
      <rect x="70" y="250" width="30" height="244" rx="8" {...KONTUR} fill={F.petrol} />
      <rect x="100" y="410" width="440" height="34" {...KONTUR} fill={F.petrol} />
      <rect x="520" y="444" width="20" height="50" {...KONTUR} fill={F.petrol} />
      <rect x="100" y="350" width="440" height="60" rx="14" {...KONTUR} fill={F.petrolHell} />
      <path d="M112 396 L528 396" stroke={F.leise} strokeWidth="2" strokeDasharray="8 7" />
      <ellipse cx="170" cy="338" rx="56" ry="20" {...KONTUR} fill={F.creme} />

      {/* Kotpunkte */}
      <g fill={F.tief}>
        <circle cx="396" cy="376" r="4" />
        <circle cx="412" cy="382" r="4" />
        <circle cx="426" cy="372" r="4" />
        <circle cx="440" cy="384" r="4" />
        <circle cx="452" cy="376" r="3" />
      </g>

      <Folge ab={0.6} von={0}>
        <Wanze x={300} y={398} />
      </Folge>
      <Folge ab={1.4} von={0}>
        <Wanze x={86} y={300} />
      </Folge>
      <Folge ab={2.2} von={0}>
        <Wanze x={432} y={196} />
      </Folge>
      <Folge ab={3} von={0}>
        <Wanze x={610} y={488} />
      </Folge>

      <Unterzeile x={40} y={210}>
        Bettgestell
      </Unterzeile>
      <Zeiger von={[86, 220]} nach={[86, 286]} />
      <Unterzeile x={300} y={278} anker="middle">
        Matratzennaht
      </Unterzeile>
      <Zeiger von={[300, 288]} nach={[300, 386]} />
      <Unterzeile x={470} y={160}>
        hinter Bildern
      </Unterzeile>
      <Zeiger von={[466, 164]} nach={[444, 188]} />
      <Unterzeile x={690} y={300} anker="end">
        schwarze Kotpunkte
      </Unterzeile>
      <Zeiger von={[560, 310]} nach={[446, 370]} />
      <Unterzeile x={690} y={440} anker="end">
        Fußleiste
      </Unterzeile>
      <Zeiger von={[640, 448]} nach={[616, 476]} />

      {/* Vergrößert */}
      <circle cx="130" cy="620" r="66" fill={F.tief} stroke={F.linie} strokeWidth="4" />
      <g stroke={F.kupferHell} strokeWidth="4" strokeLinecap="round">
        <path d="M112 592 l-14 -18 M134 588 l0 -22 M156 592 l14 -18 M112 648 l-14 18 M134 652 l0 22 M156 648 l14 18" />
      </g>
      <ellipse cx="136" cy="620" rx="36" ry="28" fill={F.kupfer} stroke={F.kupferHell} strokeWidth="3" />
      <path d="M128 594 l0 52 M146 596 l0 48" stroke={F.kupferHell} strokeWidth="2" />
      <circle cx="96" cy="620" r="11" fill={F.kupfer} stroke={F.kupferHell} strokeWidth="3" />
      <Etikett x={226} y={610}>
        Bettwanze
      </Etikett>
      <Unterzeile x={226} y={642}>
        flach, rotbraun, 5 bis 6 mm
      </Unterzeile>
    </Zeichnung>
  );
}
