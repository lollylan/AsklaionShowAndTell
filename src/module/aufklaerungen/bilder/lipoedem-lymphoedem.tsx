import { Etikett, F, KONTUR, Unterzeile, Zeichnung } from './bausteine';

// Ganzes Bein von vorn mit Fuß, Nullpunkt oben in der Mitte (Hüfte), etwa 432 hoch.
const BEIN =
  'M-48 0 C-52 80 -46 150 -36 210 C-40 260 -38 320 -24 380 C-26 395 -34 405 -40 418 C-42 428 -34 432 -20 432 L24 432 C38 432 44 426 40 416 C36 404 28 394 24 380 C38 320 40 260 36 210 C46 150 52 80 48 0';
/** Lipödem: von der Hüfte bis zum Knöchel kräftig, am Knöchel ein Fettkragen, der Fuß bleibt schlank. */
const BEIN_LIPOEDEM =
  'M-78 0 C-92 70 -84 150 -60 210 C-72 262 -70 322 -50 364 C-46 376 -36 382 -24 384 C-26 395 -34 405 -40 418 C-42 428 -34 432 -20 432 L24 432 C38 432 44 426 40 416 C36 404 28 394 24 384 C36 382 46 376 50 364 C70 322 72 262 60 210 C84 150 92 70 78 0';
const FUSS =
  'M-24 384 C-26 395 -34 405 -40 418 C-42 428 -34 432 -20 432 L24 432 C38 432 44 426 40 416 C36 404 28 394 24 384 Z';
/** Lymphödem: Unterschenkel, Knöchel, Fußrücken und Zehen geschwollen. */
const BEIN_LYMPH =
  'M-48 0 C-52 80 -46 150 -40 210 C-60 260 -62 330 -58 380 C-62 395 -66 408 -66 420 C-66 434 -56 440 -38 440 L38 440 C56 440 66 434 66 420 C66 408 62 395 58 380 C62 330 60 260 40 210 C46 150 52 80 48 0';

function Bein({ x, art }: { x: number; art: 'gesund' | 'lipoedem' | 'lymph' }) {
  return (
    <g transform={`translate(${x} 140) scale(0.9)`}>
      {art === 'gesund' && <path d={BEIN} {...KONTUR} fill={F.petrol} />}
      {art === 'lipoedem' && (
        <>
          {/* In Bewegung wird das Bein kräftiger, der Fuß bleibt schlank. */}
          <g className="lipoedem-lymphoedem-dick-form">
            <path d={BEIN_LIPOEDEM} {...KONTUR} fill={F.kupfer} />
          </g>
          <path d={FUSS} {...KONTUR} fill={F.petrol} />
          <path d={BEIN} fill="none" stroke={F.leise} strokeWidth="2" strokeDasharray="6 8" />
        </>
      )}
      {art === 'lymph' && (
        <>
          <g className="lipoedem-lymphoedem-dick-form">
            <path d={BEIN_LYMPH} {...KONTUR} fill={F.kupfer} />
            <path d="M-40 440 L-40 428 M-14 440 L-14 426 M12 440 L12 426 M36 440 L36 428" stroke={F.linie} strokeWidth="3" strokeLinecap="round" />
          </g>
          <path d={BEIN} fill="none" stroke={F.leise} strokeWidth="2" strokeDasharray="6 8" />
        </>
      )}
    </g>
  );
}

/** Lipödem und Lymphödem im Vergleich: Verteilung der Schwellung an den Beinen. */
export default function LipoedemLymphoedem() {
  return (
    <Zeichnung titel="Zwei Beinpaare von vorn: Links beim Lipödem sind beide Beine gleichmäßig von der Hüfte bis zum Knöchel kräftiger, die Füße bleiben schlank. Rechts beim Lymphödem ist nur ein Bein geschwollen, Fußrücken und Zehen mit">
      <Etikett x={180} y={66} anker="middle">
        Lipödem
      </Etikett>
      <Unterzeile x={180} y={98} anker="middle">
        beide Beine gleich
      </Unterzeile>
      <Etikett x={540} y={66} anker="middle">
        Lymphödem
      </Etikett>
      <Unterzeile x={540} y={98} anker="middle">
        oft nur ein Bein
      </Unterzeile>

      <Bein x={100} art="lipoedem" />
      <Bein x={260} art="lipoedem" />

      <line x1="360" y1="150" x2="360" y2="560" stroke={F.leise} strokeWidth="2" strokeLinecap="round" />

      <Bein x={468} art="gesund" />
      <Bein x={610} art="lymph" />

      <Unterzeile x={180} y={610} anker="middle" farbe={F.linie}>
        Füße bleiben schlank
      </Unterzeile>
      <Unterzeile x={180} y={642} anker="middle">
        schmerzt bei Druck
      </Unterzeile>
      <Unterzeile x={540} y={610} anker="middle" farbe={F.linie}>
        Fuß und Zehen dick
      </Unterzeile>
      <Unterzeile x={540} y={642} anker="middle">
        fühlt sich schwer an
      </Unterzeile>
    </Zeichnung>
  );
}
