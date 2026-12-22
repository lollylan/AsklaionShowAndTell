import { Etikett, F, Folge, Unterzeile, Zeichnung } from './bausteine';

// Liste „Das sagen Sie bitte vorher“ vor Röntgen, CT, MRT und Kontrastmittel. In Bewegung
// erscheinen die Zeilen nacheinander.

const PUNKTE: { text: string; wofuer: string }[] = [
  { text: 'Schwangerschaft möglich', wofuer: 'vor jeder Untersuchung' },
  { text: 'Herzschrittmacher, Implantate', wofuer: 'vor der MRT' },
  { text: 'Metallsplitter im Körper', wofuer: 'vor der MRT' },
  { text: 'Platzangst', wofuer: 'vor der MRT' },
  { text: 'Niere oder Schilddrüse krank', wofuer: 'vor Kontrastmittel' },
  { text: 'Metformin', wofuer: 'vor Kontrastmittel' },
  { text: 'Kontrastmittel nicht vertragen', wofuer: 'vor Kontrastmittel' },
];

export default function RoentgenCtMrtVorher() {
  return (
    <Zeichnung titel="Das sagen Sie bitte vorher: mögliche Schwangerschaft, Herzschrittmacher und Implantate, Metallsplitter im Körper, Platzangst, kranke Niere oder Schilddrüse, Metformin und ein früher nicht vertragenes Kontrastmittel.">
      <Etikett x={40} y={62} farbe={F.kupferHell}>
        Das sagen Sie bitte vorher
      </Etikett>
      {PUNKTE.map((p, i) => {
        const y = 138 + i * 82;
        return (
          <Folge key={p.text} ab={0.3 + i * 0.6}>
            <circle cx="64" cy={y - 2} r="22" fill={F.kupfer} stroke={F.linie} strokeWidth="3" />
            <path d={`M64 ${y - 16} L64 ${y + 2}`} stroke={F.creme} strokeWidth="6" strokeLinecap="round" />
            <circle cx="64" cy={y + 11} r="3.5" fill={F.creme} />
            <Etikett x={104} y={y}>
              {p.text}
            </Etikett>
            <Unterzeile x={104} y={y + 28}>
              {p.wofuer}
            </Unterzeile>
          </Folge>
        );
      })}
    </Zeichnung>
  );
}
