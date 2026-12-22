import { Etikett, F, Folge, Unterzeile, Zeichnung } from './bausteine';
import { Hand } from './nerven-teile';
import { Tasse, Zitterbogen } from './nerven-weitere-teile';

/** Essenzieller Tremor und Parkinson im Vergleich: wann es zittert, wie viele Seiten, was dazukommt. */
export default function ZitternParkinson() {
  return (
    <Zeichnung titel="Vergleich in zwei Spalten. Essenzieller Tremor: zittert beim Halten, auf beiden Seiten, sonst nichts Auffälliges. Parkinson: zittert in Ruhe, zuerst auf einer Seite, dazu langsame Bewegungen und steife Muskeln">
      <Etikett x={190} y={66} anker="middle">
        Essenzieller Tremor
      </Etikett>
      <Etikett x={530} y={66} anker="middle" farbe={F.kupferHell}>
        Parkinson
      </Etikett>
      <line x1="360" y1="96" x2="360" y2="670" stroke={F.leise} strokeWidth="2" strokeLinecap="round" />

      {/* Wann zittert es? */}
      <g transform="translate(200 210)">
        <Tasse hand />
        <Zitterbogen w={132} h={36} farbe={F.linie} />
      </g>
      <g transform="translate(540 190) scale(0.8)">
        <Hand />
      </g>
      <g transform="translate(524 200)">
        <Zitterbogen w={104} h={36} />
      </g>
      <path d="M440 300 L620 300" stroke={F.leise} strokeWidth="4" strokeLinecap="round" />
      <Etikett x={190} y={356} anker="middle">
        beim Halten
      </Etikett>
      <Etikett x={530} y={356} anker="middle" farbe={F.kupferHell}>
        in Ruhe
      </Etikett>

      <line x1="40" y1="392" x2="680" y2="392" stroke={F.leise} strokeWidth="2" strokeLinecap="round" />
      <Folge ab={1}>
        <circle cx="166" cy="432" r="14" fill={F.linie} />
        <circle cx="214" cy="432" r="14" fill={F.linie} />
        <circle cx="506" cy="432" r="14" fill={F.kupfer} stroke={F.linie} strokeWidth="3" />
        <circle cx="554" cy="432" r="13" fill="none" stroke={F.leise} strokeWidth="3" />
        <Etikett x={190} y={490} anker="middle">
          beide Seiten
        </Etikett>
        <Etikett x={530} y={490} anker="middle" farbe={F.kupferHell}>
          erst eine Seite
        </Etikett>
      </Folge>

      <line x1="40" y1="526" x2="680" y2="526" stroke={F.leise} strokeWidth="2" strokeLinecap="round" />
      <Folge ab={2}>
        <Etikett x={190} y={586} anker="middle">
          nur Zittern
        </Etikett>
        <Unterzeile x={190} y={622} anker="middle">
          sonst unauffällig
        </Unterzeile>
        <Etikett x={530} y={586} anker="middle" farbe={F.kupferHell}>
          langsam und steif
        </Etikett>
        <Unterzeile x={530} y={622} anker="middle">
          kleine Schrift,
        </Unterzeile>
        <Unterzeile x={530} y={650} anker="middle">
          kleine Schritte
        </Unterzeile>
      </Folge>
    </Zeichnung>
  );
}
