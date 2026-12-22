import { Etikett, F, Fluss, Folge, Unterzeile, Zeichnung, Zeiger } from './bausteine';

// Langes Sitzen: Ein Mensch sitzt mit angewinkeltem Bein, die Vene ist am Knie geknickt, das Blut
// fließt langsam, in der Wade bildet sich ein Gerinnsel. In Bewegung wandern Punkte langsam die
// Vene entlang, das Gerinnsel erscheint zuletzt.

const VENE = 'M486 612 L452 600 L443 430 Q441 401 410 400 L244 398';

function Glieder({ farbe, zusatz }: { farbe: string; zusatz: number }) {
  return (
    <g stroke={farbe} strokeLinecap="round" fill="none">
      <line x1="236" y1="214" x2="222" y2="400" strokeWidth={76 + zusatz} />
      <line x1="222" y1="400" x2="440" y2="400" strokeWidth={64 + zusatz} />
      <line x1="440" y1="400" x2="440" y2="598" strokeWidth={56 + zusatz} />
      <line x1="440" y1="606" x2="502" y2="612" strokeWidth={36 + zusatz} />
    </g>
  );
}

export default function Reisethrombose() {
  return (
    <Zeichnung titel="Ein Mensch sitzt lange mit angewinkeltem Bein. Die Beinvene ist am Knie geknickt, das Blut fließt langsamer, und in der Wade kann sich ein Gerinnsel bilden.">
      {/* Sitz und Boden */}
      <path d="M60 640 L660 640" stroke={F.leise} strokeWidth="3" strokeLinecap="round" />
      <g stroke={F.petrolDunkel} strokeLinecap="round" fill="none">
        <line x1="160" y1="130" x2="146" y2="452" strokeWidth="30" />
        <line x1="146" y1="456" x2="400" y2="456" strokeWidth="30" />
        <line x1="270" y1="470" x2="270" y2="630" strokeWidth="18" />
      </g>

      {/* Mensch von der Seite */}
      <Glieder farbe={F.linie} zusatz={8} />
      <circle cx="232" cy="140" r="48" fill={F.linie} />
      <Glieder farbe={F.petrol} zusatz={0} />
      <circle cx="232" cy="140" r="44" fill={F.petrol} />
      <path d="M244 250 L340 356" stroke={F.linie} strokeWidth="38" strokeLinecap="round" />
      <path d="M244 250 L340 356" stroke={F.petrolHell} strokeWidth="30" strokeLinecap="round" />

      {/* Vene */}
      <path d={VENE} fill="none" stroke={F.tief} strokeWidth="16" strokeLinecap="round" strokeLinejoin="round" />
      <path d={VENE} fill="none" stroke={F.leise} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
      <Fluss d={VENE} farbe={F.creme} breite={7} dauer={3.6} />
      <Folge ab={3} von={0} dauer={1.6}>
        <ellipse cx="445" cy="508" rx="13" ry="26" fill={F.kupfer} stroke={F.linie} strokeWidth="3" />
      </Folge>

      <Etikett x={410} y={110}>
        Langes Sitzen
      </Etikett>
      <Unterzeile x={410} y={142}>
        über 4 bis 6 Stunden
      </Unterzeile>
      <Unterzeile x={410} y={170}>
        am Stück
      </Unterzeile>

      <Etikett x={500} y={330}>
        Knie geknickt
      </Etikett>
      <Zeiger von={[520, 342]} nach={[452, 398]} />

      <Folge ab={3.4}>
        <Etikett x={530} y={490} farbe={F.kupferHell}>
          Gerinnsel
        </Etikett>
        <Unterzeile x={530} y={520}>
          in der Beinvene
        </Unterzeile>
        <Zeiger von={[522, 484]} nach={[462, 506]} />
      </Folge>

      <Etikett x={360} y={692} anker="middle">
        Das Blut fließt langsamer
      </Etikett>
    </Zeichnung>
  );
}
