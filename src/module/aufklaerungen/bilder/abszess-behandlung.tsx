import { Etikett, F, Folge, Pfeil, Unterzeile, Zeichnung } from './bausteine';
import { Hautschnitt } from './haut-infekte-teile';

const SPALTEN = [130, 360, 590];

/** Höhle im Hautschnitt bei Spaltenmitte x; `offen` zeigt den Schnitt, `leer` die gespülte Höhle. */
function Hoehle({ x, offen = false, leer = false }: { x: number; offen?: boolean; leer?: boolean }) {
  return (
    <g>
      <Hautschnitt x={x - 105} y={150} b={210} h={230} />
      {!offen && <path d={`M${x - 70} 150 Q${x} 104 ${x + 70} 150 Z`} fill={F.kupfer} stroke={F.linie} strokeWidth="4" strokeLinejoin="round" />}
      <ellipse cx={x} cy="250" rx="70" ry="56" fill={leer ? F.kupferHell : F.kupfer} stroke={F.linie} strokeWidth="3" opacity={leer ? 0.55 : 1} />
      {!leer && <ellipse cx={x} cy="250" rx="52" ry="40" fill={F.kupferHell} />}
      {offen && <path d={`M${x} 146 L${x} 196`} stroke={F.tief} strokeWidth="8" strokeLinecap="round" />}
    </g>
  );
}

/** Ablauf der Abszesseröffnung: betäuben, eröffnen, spülen; darunter: Antibiotika nur manchmal. */
export default function AbszessBehandlung() {
  return (
    <Zeichnung titel="Drei Schritte nebeneinander: Erst wird die Haut über dem Abszess betäubt, dann mit einem kleinen Schnitt eröffnet, der Eiter läuft ab. Zuletzt wird die Höhle gespült. Darunter: Antibiotika braucht es nur manchmal, zum Beispiel bei Fieber oder im Gesicht">
      {/* 1 betäuben */}
      <Hoehle x={SPALTEN[0]} />
      <g transform="rotate(35 130 120)">
        <rect x="118" y="20" width="24" height="76" rx="4" fill={F.creme} stroke={F.linie} strokeWidth="3" />
        <rect x="124" y="0" width="12" height="20" fill={F.petrolHell} stroke={F.linie} strokeWidth="3" />
        <line x1="130" y1="96" x2="130" y2="138" stroke={F.linie} strokeWidth="3" strokeLinecap="round" />
      </g>
      <Etikett x={SPALTEN[0]} y={440} anker="middle">
        betäuben
      </Etikett>

      {/* 2 eröffnen */}
      <Folge ab={1.0}>
        <Hoehle x={SPALTEN[1]} offen />
        <g transform="rotate(-30 360 100)">
          <rect x="352" y="20" width="16" height="70" rx="4" fill={F.petrolHell} stroke={F.linie} strokeWidth="3" />
          <path d="M352 90 L368 90 L364 128 Q360 136 356 128 Z" fill={F.creme} stroke={F.linie} strokeWidth="3" strokeLinejoin="round" />
        </g>
        <path d="M360 146 Q330 120 312 136" fill="none" stroke={F.kupferHell} strokeWidth="10" strokeLinecap="round" />
        <Etikett x={SPALTEN[1]} y={440} anker="middle">
          eröffnen
        </Etikett>
      </Folge>

      {/* 3 spülen */}
      <Folge ab={2.0}>
        <Hoehle x={SPALTEN[2]} offen leer />
        <Pfeil d="M640 70 Q600 90 594 180" farbe={F.petrolHell} breite={6} />
        <Etikett x={SPALTEN[2]} y={440} anker="middle">
          spülen
        </Etikett>
      </Folge>

      <Unterzeile x={360} y={482} anker="middle">
        in örtlicher Betäubung
      </Unterzeile>

      <Folge ab={3.0}>
        <rect x="40" y="530" width="640" height="150" rx="22" fill={F.petrolDunkel} stroke={F.kupfer} strokeWidth="4" />
        <Etikett x={360} y={590} anker="middle" farbe={F.kupferHell}>
          Antibiotika nur manchmal
        </Etikett>
        <Unterzeile x={360} y={630} anker="middle">
          z. B. bei Fieber, im Gesicht, bei Diabetes
        </Unterzeile>
      </Folge>
    </Zeichnung>
  );
}
