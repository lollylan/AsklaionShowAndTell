import { Etikett, F, Folge, Unterzeile, Wachsen, Zeichnung, Zeiger } from './bausteine';

// Zeitverlauf des Belastungs-EKGs: erst Ruhe, dann Stufe für Stufe mehr Widerstand, zuletzt
// Erholung. Darüber steigt der Puls mit und fällt in der Erholung wieder. In Bewegung bauen
// sich die Stufen nacheinander auf, die Pulslinie zeichnet sich dazu.

const BODEN = 560;
const STUFEN = [0, 1, 2, 3, 4].map((i) => ({ x: 160 + i * 78, h: 60 + i * 56 }));
const PULS = 'M70 470 L160 462 C260 440 330 330 420 250 S520 170 550 168 C590 190 620 290 670 340';

export default function BelastungsEkgStufen() {
  return (
    <Zeichnung titel="Ablauf des Belastungs-EKGs über die Zeit: zuerst Ruhe, dann steigt der Widerstand alle paar Minuten um eine Stufe, am Ende folgt die Erholung. Der Puls steigt mit und fällt danach wieder.">
      <Etikett x={40} y={62}>
        Stufe für Stufe schwerer
      </Etikett>
      <Unterzeile x={40} y={94}>
        alle paar Minuten eine Stufe mehr
      </Unterzeile>

      {/* Stufen des Widerstands */}
      {STUFEN.map((s, i) => (
        <Folge key={s.x} ab={0.6 + i * 0.8}>
          <rect x={s.x} y={BODEN - s.h} width="78" height={s.h} fill={i === 4 ? F.petrolHell : F.petrol} stroke={F.linie} strokeWidth="3" />
        </Folge>
      ))}
      <Folge ab={4.8}>
        <rect x={550} y={BODEN - 36} width="120" height="36" fill={F.petrolDunkel} stroke={F.leise} strokeWidth="3" />
      </Folge>
      <path d={`M60 ${BODEN} L690 ${BODEN}`} stroke={F.linie} strokeWidth="4" strokeLinecap="round" markerEnd="url(#pfeilspitze)" />

      {/* Puls */}
      <Wachsen d={PULS} farbe={F.kupferHell} breite={6} dauer={5.2} ab={0.4} />

      <Etikett x={300} y={200} anker="end" farbe={F.kupferHell}>
        Puls
      </Etikett>
      <Unterzeile x={300} y={230} anker="end">
        steigt mit
      </Unterzeile>
      <Zeiger von={[312, 214]} nach={[400, 268]} />

      <rect x="42" y="140" width="26" height="26" fill={F.petrol} stroke={F.linie} strokeWidth="3" />
      <Etikett x={82} y={162}>
        Widerstand
      </Etikett>

      <Unterzeile x={105} y={600} anker="middle">
        Ruhe
      </Unterzeile>
      <Unterzeile x={355} y={600} anker="middle">
        Anstrengung
      </Unterzeile>
      <Unterzeile x={610} y={600} anker="middle">
        Erholungsphase
      </Unterzeile>

      <Etikett x={360} y={676} anker="middle">
        Sie treten, bis Sie richtig angestrengt sind
      </Etikett>
    </Zeichnung>
  );
}
