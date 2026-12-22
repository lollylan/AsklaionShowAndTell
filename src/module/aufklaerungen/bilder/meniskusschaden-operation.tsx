import { Etikett, F, Folge, Unterzeile, Zeichnung } from './bausteine';
import { MeniskusVonOben } from './meniskusschaden';

/** Drei Menisken von oben: ein eingeklemmtes Stück, ein genähter Riss, ein entferntes Stück. */
export default function MeniskusschadenOperation() {
  const y = 250;
  return (
    <Zeichnung titel="Drei Menisken von oben. Links: ein abgerissenes Stück klemmt im Gelenk ein und blockiert das Knie, dann wird operiert. Mitte: der Riss wird genäht, die Erholung dauert länger. Rechts: nur das kaputte Stück wird entfernt">
      {/* 1: eingeklemmtes Stück */}
      <MeniskusVonOben cx={140} cy={y} r={72} innen />
      <path d="M152 204 Q116 250 152 296" fill="none" stroke={F.linie} strokeWidth="20" strokeLinecap="round" />
      <path d="M152 204 Q116 250 152 296" fill="none" stroke={F.kupfer} strokeWidth="13" strokeLinecap="round" />
      <Etikett x={130} y={410} anker="middle" farbe={F.kupferHell}>
        Stück klemmt
      </Etikett>
      <Unterzeile x={130} y={444} anker="middle">
        Knie blockiert
      </Unterzeile>

      {/* 2: genäht */}
      <Folge ab={1}>
        <MeniskusVonOben cx={370} cy={y} r={72} innen />
        <path d="M388 318 Q420 306 438 280" fill="none" stroke={F.tief} strokeWidth="4" strokeLinecap="round" />
        <path d="M392 304 L402 328 M408 296 L420 320 M422 284 L438 304" fill="none" stroke={F.creme} strokeWidth="5" strokeLinecap="round" />
        <Etikett x={360} y={410} anker="middle">
          genäht
        </Etikett>
        <Unterzeile x={360} y={444} anker="middle">
          wenn möglich
        </Unterzeile>
      </Folge>

      {/* 3: Stück entfernt */}
      <Folge ab={1.8}>
        <MeniskusVonOben cx={600} cy={y} r={72} innen />
        <circle cx="636" cy="290" r="25" fill={F.petrolDunkel} stroke={F.linie} strokeWidth="3" strokeDasharray="6 7" />
        <Etikett x={590} y={410} anker="middle">
          Stück entfernt
        </Etikett>
        <Unterzeile x={590} y={444} anker="middle">
          so wenig wie nötig
        </Unterzeile>
      </Folge>

      <path d="M60 500 L660 500" stroke={F.leise} strokeWidth="2" strokeDasharray="8 8" strokeLinecap="round" />
      <Folge ab={2.6}>
        <Etikett x={60} y={560}>
          Operiert wird, wenn …
        </Etikett>
        <Unterzeile x={60} y={598}>
          das Knie blockiert
        </Unterzeile>
        <Unterzeile x={60} y={630}>
          ein frischer Unfall dahintersteckt
        </Unterzeile>
        <Unterzeile x={60} y={662}>
          Übungen über längere Zeit nicht helfen
        </Unterzeile>
      </Folge>
    </Zeichnung>
  );
}
