import { Etikett, F, Unterzeile, Zeichnung } from './bausteine';

/** Ruhig atmen im Anfall: Der Ball wird beim Einatmen groß und beim langsamen Ausatmen, doppelt so lang, wieder klein. */
export default function PanikattackenAtmen() {
  return (
    <Zeichnung titel="Ruhig atmen in der Panikattacke: ein Ball, der sich beim Einatmen durch die Nase füllt und beim langsamen Ausatmen durch den Mund wieder kleiner wird; darunter ein Balken, auf dem das Ausatmen doppelt so lang ist wie das Einatmen; ganz unten: bleiben statt flüchten">
      {/* Atemball */}
      <circle cx="360" cy="230" r="150" fill="none" stroke={F.leise} strokeWidth="2" strokeDasharray="10 10" />
      <g className="panikattacken-atmen-ball-form">
        <circle cx="360" cy="230" r="140" fill={F.petrol} stroke={F.linie} strokeWidth="4" />
        <circle cx="360" cy="230" r="90" fill={F.petrolHell} opacity="0.5" />
      </g>

      {/* Takt: ein kurz, aus doppelt so lang */}
      <rect x="90" y="430" width="180" height="44" rx="22" fill={F.petrolHell} stroke={F.linie} strokeWidth="3" />
      <rect x="270" y="430" width="360" height="44" rx="22" fill={F.petrol} stroke={F.linie} strokeWidth="3" />
      <circle className="panikattacken-atmen-takt" cx="90" cy="452" r="14" fill={F.creme} opacity="0" />

      <Etikett x={180} y={518} anker="middle">
        Einatmen
      </Etikett>
      <Unterzeile x={180} y={550} anker="middle">
        durch die Nase
      </Unterzeile>
      <Etikett x={450} y={518} anker="middle">
        Ausatmen
      </Etikett>
      <Unterzeile x={450} y={550} anker="middle">
        langsam, doppelt so lang
      </Unterzeile>

      <Etikett x={360} y={650} anker="middle" farbe={F.kupferHell}>
        Bleiben statt flüchten
      </Etikett>
    </Zeichnung>
  );
}
