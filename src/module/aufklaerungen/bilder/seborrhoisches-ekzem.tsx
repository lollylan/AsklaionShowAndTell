import { Etikett, F, Folge, KONTUR, Unterzeile, Zeichnung, Zeiger } from './bausteine';
import { Ekzemfleck } from './haut-flecken-teile';

/** Gesicht und Brust von vorn: rote, gelblich schuppende Stellen an Haaransatz, Brauen, neben der Nase und auf der Brust. */
export default function SeborrhoischesEkzem() {
  return (
    <Zeichnung titel="Kopf und Brust von vorn. Rote Stellen mit gelblichen, fettigen Schuppen am Haaransatz und auf der Kopfhaut, an den Augenbrauen, in den Falten neben der Nase und in der Mitte der Brust">
      <defs>
        <clipPath id="seborrhoisches-ekzem-gesicht">
          <ellipse cx="260" cy="290" rx="135" ry="170" />
        </clipPath>
      </defs>

      {/* Brust und Hals */}
      <path d="M30 720 Q40 560 190 520 L330 520 Q480 560 490 720 Z" {...KONTUR} fill={F.petrol} />
      <path d="M215 440 L212 528 L308 528 L305 440 Z" fill={F.petrol} />
      <path d="M215 440 L212 528 M305 440 L308 528" {...KONTUR} />

      {/* Ohren und Gesicht */}
      <ellipse cx="124" cy="300" rx="18" ry="38" fill={F.petrol} stroke={F.linie} strokeWidth="4" />
      <ellipse cx="396" cy="300" rx="18" ry="38" fill={F.petrol} stroke={F.linie} strokeWidth="4" />
      <ellipse cx="260" cy="290" rx="135" ry="170" fill={F.petrol} stroke={F.linie} strokeWidth="4" />

      {/* Haar */}
      <path
        d="M122 270 C108 120 180 92 260 92 C340 92 412 120 398 270 C388 200 350 166 260 164 C170 166 132 200 122 270 Z"
        fill={F.petrolDunkel}
        stroke={F.linie}
        strokeWidth="4"
        strokeLinejoin="round"
      />

      {/* Augen, Nase, Mund */}
      {[205, 315].map((x) => (
        <g key={x}>
          <path d={`M${x - 30} 290 Q${x} 270 ${x + 30} 290 Q${x} 306 ${x - 30} 290 Z`} fill={F.creme} stroke={F.linie} strokeWidth="3" strokeLinejoin="round" />
          <circle cx={x} cy={289} r="9" fill={F.petrolDunkel} />
        </g>
      ))}
      <path d="M258 296 C254 330 244 360 242 376 C250 388 274 388 282 376" fill="none" stroke={F.linie} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M222 418 Q260 438 298 418" fill="none" stroke={F.linie} strokeWidth="4" strokeLinecap="round" />

      {/* Stellen */}
      <Folge ab={0.4}>
        <g clipPath="url(#seborrhoisches-ekzem-gesicht)">
          <Ekzemfleck cx={190} cy={180} rx={36} ry={16} />
          <Ekzemfleck cx={262} cy={168} rx={44} ry={14} />
          <Ekzemfleck cx={332} cy={182} rx={36} ry={16} />
        </g>
      </Folge>
      <Folge ab={1.1}>
        <Ekzemfleck cx={205} cy={250} rx={38} ry={12} />
        <Ekzemfleck cx={315} cy={250} rx={38} ry={12} />
      </Folge>
      <path d="M170 252 Q205 236 240 248 M280 248 Q315 236 350 252" fill="none" stroke={F.leise} strokeWidth="5" strokeLinecap="round" />
      <Folge ab={1.8}>
        <Ekzemfleck cx={228} cy={370} rx={14} ry={30} />
        <Ekzemfleck cx={294} cy={370} rx={14} ry={30} />
      </Folge>
      <Folge ab={2.5}>
        <Ekzemfleck cx={260} cy={624} rx={46} ry={40} />
      </Folge>

      {/* Beschriftung rechts */}
      <Etikett x={470} y={100} farbe={F.kupferHell}>
        Kopfhaut
      </Etikett>
      <Unterzeile x={470} y={130}>
        und Haaransatz
      </Unterzeile>
      <Zeiger von={[462, 120]} nach={[350, 180]} />

      <Etikett x={470} y={240} farbe={F.kupferHell}>
        Augenbrauen
      </Etikett>
      <Zeiger von={[462, 248]} nach={[350, 252]} />

      <Etikett x={470} y={370} farbe={F.kupferHell}>
        neben der Nase
      </Etikett>
      <Zeiger von={[462, 378]} nach={[306, 376]} />

      <Etikett x={470} y={600} farbe={F.kupferHell}>
        Brustmitte
      </Etikett>
      <Zeiger von={[462, 608]} nach={[306, 624]} />

      <Etikett x={470} y={470}>
        rot, gelbliche
      </Etikett>
      <Unterzeile x={470} y={500}>
        fettige Schuppen
      </Unterzeile>
    </Zeichnung>
  );
}
