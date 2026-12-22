import { Etikett, F, Folge, Unterzeile, Zeichnung } from './bausteine';

// Röntgen, CT und MRT nebeneinander: je ein Sinnbild (Aufnahme eines Knochens, kurzer Ring,
// lange Röhre) und darunter Technik, Dauer, Strahlung und wofür das Verfahren gut ist.
// In Bewegung erscheinen die drei Spalten nacheinander.

const SPALTEN = [130, 360, 590];

function Zeilen({ x, zeilen, strahlung, hell = false, gut }: { x: number; zeilen: string[]; strahlung: string; hell?: boolean; gut: string }) {
  return (
    <g>
      {zeilen.map((z, i) => (
        <Unterzeile key={z} x={x} y={380 + i * 36} anker="middle" farbe={F.linie}>
          {z}
        </Unterzeile>
      ))}
      <Unterzeile x={x} y={500} anker="middle" farbe={hell ? F.kupferHell : F.leise}>
        {strahlung}
      </Unterzeile>
      <Unterzeile x={x} y={590} anker="middle">
        gut für
      </Unterzeile>
      <Etikett x={x} y={626} anker="middle">
        {gut}
      </Etikett>
    </g>
  );
}

export default function RoentgenCtMrt() {
  return (
    <Zeichnung titel="Röntgen, CT und MRT im Vergleich. Röntgen: ein Schattenbild in Sekunden mit wenig Strahlung, gut für Knochen und Lunge. CT: Schichtbilder mit Röntgenstrahlen in wenigen Minuten, mehr Strahlung, gut für Bauch und Notfälle. MRT: Schichtbilder mit einem Magnetfeld, etwa 30 Minuten und laut, keine Strahlung, gut für Weichteile.">
      <path d="M245 60 L245 340 M475 60 L475 340" stroke={F.leise} strokeWidth="2" strokeDasharray="4 10" strokeLinecap="round" />

      <Folge ab={0.2}>
        <Etikett x={SPALTEN[0]} y={70} anker="middle">
          Röntgen
        </Etikett>
        {/* Aufnahme mit Knochen */}
        <rect x="55" y="110" width="150" height="210" rx="10" fill={F.tief} stroke={F.linie} strokeWidth="4" />
        <path d="M130 150 L130 280" stroke={F.creme} strokeWidth="22" strokeLinecap="round" />
        <circle cx="118" cy="146" r="15" fill={F.creme} />
        <circle cx="142" cy="146" r="15" fill={F.creme} />
        <circle cx="118" cy="284" r="15" fill={F.creme} />
        <circle cx="142" cy="284" r="15" fill={F.creme} />
        <Zeilen x={SPALTEN[0]} zeilen={['Schattenbild', 'Röntgenstrahlen', 'Sekunden']} strahlung="wenig Strahlung" gut="Knochen, Lunge" />
      </Folge>

      <Folge ab={1.4}>
        <Etikett x={SPALTEN[1]} y={70} anker="middle">
          CT
        </Etikett>
        {/* kurzer Ring mit Liege */}
        <circle cx="360" cy="205" r="82" fill="none" stroke={F.creme} strokeWidth="30" />
        <circle cx="360" cy="205" r="97" fill="none" stroke={F.linie} strokeWidth="3" />
        <ellipse cx="360" cy="212" rx="40" ry="24" fill={F.petrolHell} stroke={F.linie} strokeWidth="3" />
        <path d="M300 242 L420 242" stroke={F.linie} strokeWidth="8" strokeLinecap="round" />
        <Zeilen x={SPALTEN[1]} zeilen={['Schichtbilder', 'Röntgenstrahlen', 'wenige Minuten']} strahlung="mehr Strahlung" hell gut="Bauch, Notfall" />
      </Folge>

      <Folge ab={2.6}>
        <Etikett x={SPALTEN[2]} y={70} anker="middle">
          MRT
        </Etikett>
        {/* lange Röhre von der Seite, aufgeschnitten */}
        <rect x="500" y="120" width="180" height="56" rx="12" fill={F.creme} stroke={F.linie} strokeWidth="3" />
        <rect x="500" y="246" width="180" height="56" rx="12" fill={F.creme} stroke={F.linie} strokeWidth="3" />
        <rect x="500" y="176" width="180" height="70" fill={F.tief} />
        <path d="M486 236 L694 236" stroke={F.linie} strokeWidth="8" strokeLinecap="round" />
        <circle cx="536" cy="214" r="14" fill={F.petrolHell} stroke={F.linie} strokeWidth="3" />
        <rect x="554" y="202" width="110" height="26" rx="13" fill={F.petrolHell} stroke={F.linie} strokeWidth="3" />
        <Zeilen x={SPALTEN[2]} zeilen={['Schichtbilder', 'Magnetfeld', '30 Minuten, laut']} strahlung="keine Strahlung" gut="Weichteile" />
      </Folge>
    </Zeichnung>
  );
}
