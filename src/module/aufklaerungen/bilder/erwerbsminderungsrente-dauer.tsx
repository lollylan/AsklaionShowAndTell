import { Etikett, F, Folge, Unterzeile, Wachsen, Zeichnung, Zeiger } from './bausteine';

/** Zeitstrahl: Erwerbsminderung tritt ein, sechs Monate ohne Rente, Rente auf Zeit, Verlängerung. */
export default function ErwerbsminderungsrenteDauer() {
  return (
    <Zeichnung titel="Zeitstrahl der befristeten Erwerbsminderungsrente: Nach Eintritt der Erwerbsminderung vergehen sechs Monate ohne Rente, dann folgt die Rente auf Zeit für höchstens drei Jahre. Die Verlängerung muss selbst beantragt werden">
      <Etikett x={60} y={90}>
        Erwerbsminderung beginnt
      </Etikett>
      <Zeiger von={[72, 106]} nach={[72, 330]} />

      {/* sechs Monate Wartezeit */}
      <line x1={72} y1={330} x2={196} y2={330} stroke={F.leise} strokeWidth="6" strokeDasharray="4 14" strokeLinecap="round" />
      <Unterzeile x={84} y={388}>
        6 Monate
      </Unterzeile>
      <Unterzeile x={84} y={416}>
        ohne Rente
      </Unterzeile>

      {/* Rente auf Zeit */}
      <Folge ab={1}>
        <rect x={200} y={296} width={250} height={68} rx="10" fill={F.petrolHell} stroke={F.linie} strokeWidth="4" />
        <Etikett x={210} y={236}>
          Rente auf Zeit
        </Etikett>
        <Unterzeile x={210} y={268}>
          höchstens 3 Jahre
        </Unterzeile>
      </Folge>

      {/* Verlängerung */}
      <Folge ab={2.4}>
        <path
          d="M462 296 L610 296 L660 330 L610 364 L462 364 Z"
          fill={F.petrol}
          stroke={F.linie}
          strokeWidth="4"
          strokeLinejoin="round"
        />
        <circle cx={456} cy={330} r="14" fill={F.kupfer} stroke={F.linie} strokeWidth="4" />
        <Zeiger von={[456, 426]} nach={[456, 352]} />
        <Etikett x={660} y={458} anker="end" farbe={F.kupferHell}>
          Verlängerung
        </Etikett>
        <Unterzeile x={660} y={490} anker="end">
          selbst beantragen
        </Unterzeile>
      </Folge>
      <Wachsen d="M72 510 L660 510" farbe={F.leise} breite={4} dauer={3.4} />

      <Etikett x={60} y={590}>
        Auf Dauer
      </Etikett>
      <Unterzeile x={60} y={624}>
        wenn eine Besserung unwahrscheinlich ist,
      </Unterzeile>
      <Unterzeile x={60} y={652}>
        spätestens nach 9 Jahren auf Zeit
      </Unterzeile>
    </Zeichnung>
  );
}
