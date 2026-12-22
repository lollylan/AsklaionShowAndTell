import { Etikett, F, Folge, KONTUR, Pfeil, Unterzeile, Zeichnung } from './bausteine';
import { Bueste } from './keuchhusten-teile';

// Säuglinge schützen: Das Kind liegt in einem Schutzkreis, die hustende Person bleibt draußen.
// Unten die Pause für Kita und Schule. In Bewegung erscheint erst der Schutzkreis, dann der Kalender.

export default function KeuchhustenSaeugling() {
  return (
    <Zeichnung titel="Ein Säugling in einem Schutzkreis, eine hustende Person bleibt auf Abstand: Für junge Säuglinge ist Keuchhusten gefährlich, sie bekommen statt Husten oft Atemaussetzer. Darunter: Kita und Schule pausieren, mit Antibiotikum fünf Tage, ohne drei Wochen ab Beginn des Hustens.">
      <Etikett x={360} y={62} anker="middle">
        Säuglinge schützen
      </Etikett>

      {/* Hustende Person bleibt draußen */}
      <Bueste x={96} y={210} g={0.62} />
      <ellipse cx="114" cy="222" rx="6" ry="4" fill={F.kupfer} />
      <Pfeil d="M150 222 L214 222" farbe={F.kupferHell} breite={4} />

      {/* Schutzkreis */}
      <Folge ab={0.6}>
        <circle cx="400" cy="250" r="150" fill={F.petrol} opacity="0.6" />
        <circle cx="400" cy="250" r="150" fill="none" stroke={F.kupferHell} strokeWidth="5" strokeDasharray="14 12" strokeLinecap="round" />
      </Folge>

      {/* Säugling, eingewickelt */}
      <path d="M318 262 C318 220 470 214 486 262 C494 300 330 312 318 262 Z" {...KONTUR} fill={F.petrolHell} />
      <path d="M352 232 C390 262 440 262 474 240" {...KONTUR} strokeWidth="3" stroke={F.leise} />
      <circle cx="320" cy="250" r="38" {...KONTUR} fill={F.creme} />
      <path d="M304 246 q6 5 12 0 M324 246 q6 5 12 0" {...KONTUR} strokeWidth="3" stroke={F.petrolDunkel} />

      <Unterzeile x={400} y={438} anker="middle">
        oft kaum Husten, aber Atemaussetzer
      </Unterzeile>

      <path d="M60 476 L660 476" stroke={F.leise} strokeWidth="2" strokeDasharray="8 8" strokeLinecap="round" />

      {/* Kalenderblatt */}
      <Folge ab={1.8}>
        <rect x="76" y="520" width="70" height="68" rx="8" fill={F.creme} stroke={F.linie} strokeWidth="3" />
        <rect x="76" y="520" width="70" height="20" rx="6" fill={F.kupfer} />
        <path d="M92 512 L92 528 M130 512 L130 528" stroke={F.linie} strokeWidth="4" strokeLinecap="round" />
        <Etikett x={174} y={540} farbe={F.kupferHell}>
          Kita und Schule: Pause
        </Etikett>
        <Unterzeile x={174} y={572}>
          mit Antibiotikum 5 Tage
        </Unterzeile>
        <Unterzeile x={174} y={600}>
          ohne: 3 Wochen ab Hustenbeginn
        </Unterzeile>
      </Folge>
      <Unterzeile x={76} y={668}>
        Meldung ans Gesundheitsamt: macht die Praxis
      </Unterzeile>
    </Zeichnung>
  );
}
