import { Etikett, F, Folge, Pfeil, Unterzeile, Zeichnung } from './bausteine';
import { Lunge } from './tuberkulose';

// Vergleich: links die latente Infektion (Bakterien eingeschlossen, gesund, nicht ansteckend),
// rechts die Erkrankung. Darunter 100 Punkte: 5 bis 10 von 100 Angesteckten werden krank.
// In Bewegung färben sich die betroffenen Punkte nacheinander.

const PUNKTE: [number, number][] = [];
for (let reihe = 0; reihe < 4; reihe++) {
  for (let spalte = 0; spalte < 25; spalte++) {
    PUNKTE.push([72 + spalte * 24, 506 + reihe * 24]);
  }
}

export default function TuberkuloseLatent() {
  return (
    <Zeichnung titel="Links eine Lunge mit eingeschlossenen, ruhenden Bakterien: angesteckt, aber gesund und nicht ansteckend. Rechts eine Lunge mit Entzündungsherd: erkrankt. Nur 5 bis 10 von 100 Angesteckten werden krank.">
      <g transform="translate(10 62) scale(0.5)">
        <Lunge
          praefix="tuberkulose-latent-a"
          innen={
            <g>
              <circle cx="486" cy="300" r="30" fill={F.petrolDunkel} stroke={F.linie} strokeWidth="8" />
              <circle cx="486" cy="300" r="9" fill={F.kupferHell} />
            </g>
          }
        />
      </g>
      <g transform="translate(350 62) scale(0.5)">
        <Lunge
          praefix="tuberkulose-latent-b"
          innen={
            <g>
              <ellipse cx="486" cy="300" rx="84" ry="76" fill={F.kupfer} />
              <ellipse cx="486" cy="300" rx="50" ry="44" fill={F.kupferHell} opacity="0.6" />
            </g>
          }
        />
      </g>

      <Etikett x={190} y={70} anker="middle">
        Angesteckt
      </Etikett>
      <Etikett x={530} y={70} anker="middle" farbe={F.kupferHell}>
        Erkrankt
      </Etikett>
      <Pfeil d="M318 240 L398 240" farbe={F.leise} breite={4} />
      <Unterzeile x={360} y={220} anker="middle">
        eher selten
      </Unterzeile>

      <Unterzeile x={190} y={404} anker="middle">
        Bakterien ruhen
      </Unterzeile>
      <Unterzeile x={190} y={434} anker="middle" farbe={F.linie}>
        nicht ansteckend
      </Unterzeile>
      <Unterzeile x={530} y={404} anker="middle">
        Bakterien vermehren sich
      </Unterzeile>
      <Unterzeile x={530} y={434} anker="middle" farbe={F.linie}>
        oft ansteckend
      </Unterzeile>

      {PUNKTE.map(([x, y], i) =>
        i < 10 ? (
          <g key={i}>
            <circle cx={x} cy={y} r="8" fill={F.petrolHell} />
            <Folge ab={0.8 + i * 0.3} von={0}>
              <circle cx={x} cy={y} r="8" fill={i < 5 ? F.kupfer : F.kupferHell} />
            </Folge>
          </g>
        ) : (
          <circle key={i} cx={x} cy={y} r="8" fill={F.petrolHell} />
        ),
      )}

      <Etikett x={360} y={640} anker="middle" farbe={F.kupferHell}>
        5 bis 10 von 100 werden krank
      </Etikett>
      <Unterzeile x={360} y={672} anker="middle">
        am ehesten in den ersten zwei Jahren
      </Unterzeile>
    </Zeichnung>
  );
}
