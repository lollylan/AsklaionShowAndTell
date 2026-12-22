import { Etikett, F, Folge, KONTUR, Unterzeile, Zeichnung } from './bausteine';

// Drei Gruppen: Programme, die es überall gibt; je nach Region; beschlossen, aber noch ohne Angebot.

function Haken({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r="30" fill={F.petrolHell} stroke={F.linie} strokeWidth="4" />
      <path d={`M${x - 13} ${y + 1} L${x - 3} ${y + 11} L${x + 14} ${y - 9}`} {...KONTUR} strokeWidth="6" />
    </g>
  );
}

export default function DmpKrankheiten() {
  return (
    <Zeichnung titel="Für welche Krankheiten gibt es Behandlungsprogramme? Seit Langem für Diabetes Typ 1 und Typ 2, koronare Herzkrankheit, Asthma, COPD und Brustkrebs. Je nach Region für Osteoporose und rheumatoide Arthritis. Beschlossen, aber noch ohne Angebot: Herzschwäche, Rückenschmerz, Depression und starkes Übergewicht.">
      <Haken x={90} y={96} />
      <Etikett x={144} y={88}>
        Programme gibt es für
      </Etikett>
      <Unterzeile x={144} y={130} farbe={F.linie}>
        Diabetes Typ 1 und Typ 2
      </Unterzeile>
      <Unterzeile x={144} y={162} farbe={F.linie}>
        Koronare Herzkrankheit
      </Unterzeile>
      <Unterzeile x={144} y={194} farbe={F.linie}>
        Asthma und COPD
      </Unterzeile>
      <Unterzeile x={144} y={226} farbe={F.linie}>
        Brustkrebs
      </Unterzeile>

      <Folge ab={1.4}>
        <line x1="60" y1="270" x2="660" y2="270" stroke={F.leise} strokeWidth="2" strokeDasharray="4 10" strokeLinecap="round" />
        <circle cx="90" cy="336" r="30" fill={F.petrol} stroke={F.linie} strokeWidth="4" />
        <path d="M90 318 C78 318 72 328 72 336 C72 350 90 358 90 358 C90 358 108 350 108 336 C108 328 102 318 90 318 Z" fill={F.kupferHell} />
        <circle cx="90" cy="334" r="6" fill={F.petrol} />
        <Etikett x={144} y={328}>
          Je nach Region
        </Etikett>
        <Unterzeile x={144} y={370} farbe={F.linie}>
          Osteoporose
        </Unterzeile>
        <Unterzeile x={144} y={402} farbe={F.linie}>
          Rheumatoide Arthritis
        </Unterzeile>
      </Folge>

      <Folge ab={2.8}>
        <line x1="60" y1="446" x2="660" y2="446" stroke={F.leise} strokeWidth="2" strokeDasharray="4 10" strokeLinecap="round" />
        <circle cx="90" cy="512" r="30" fill={F.tief} stroke={F.leise} strokeWidth="4" />
        <path d="M90 494 L90 514 L104 522" fill="none" stroke={F.leise} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        <Etikett x={144} y={504} farbe={F.leise}>
          Beschlossen, noch kein Angebot
        </Etikett>
        <Unterzeile x={144} y={546}>
          Herzschwäche
        </Unterzeile>
        <Unterzeile x={144} y={578}>
          Chronischer Rückenschmerz
        </Unterzeile>
        <Unterzeile x={144} y={610}>
          Depression
        </Unterzeile>
        <Unterzeile x={144} y={642}>
          Starkes Übergewicht
        </Unterzeile>
      </Folge>
    </Zeichnung>
  );
}
