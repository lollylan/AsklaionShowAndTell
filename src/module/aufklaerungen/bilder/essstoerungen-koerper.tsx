import { Etikett, F, Folge, Unterzeile, Zeichnung, Zeiger } from './bausteine';
import { KoerperVorn } from './seele-weitere-teile';

/**
 * Folgen von Essstörungen für den Körper: Zähne und Speiseröhre, Herz, Kalium im Blut,
 * Periode und Knochen. Das niedrige Kalium (Herzrhythmus) ist hervorgehoben.
 */
export default function EssstoerungenKoerper() {
  return (
    <Zeichnung titel="Ein Körper von vorn mit Hinweisen: links Zähne und Speiseröhre durch Erbrechen geschädigt und das Herz mit langsamem Puls; rechts, hervorgehoben, das Kalium im Blut sinkt und bringt das Herz aus dem Takt; die Periode bleibt aus; die Knochen werden brüchig">
      <KoerperVorn />
      {/* Herz */}
      <path d="M380 262 C356 246 346 230 352 216 C358 204 374 204 380 216 C386 204 402 204 408 216 C414 230 404 246 380 262 Z" fill={F.kupfer} stroke={F.linie} strokeWidth="3" />
      {/* Knochen im Oberschenkel */}
      <path d="M396 480 L400 600" stroke={F.creme} strokeWidth="10" strokeLinecap="round" strokeDasharray="22 8" />

      <Folge ab={0.6}>
        <Zeiger von={[232, 132]} nach={[360, 128]} />
        <Etikett x={40} y={124}>
          Zähne
        </Etikett>
        <Unterzeile x={40} y={154}>
          Speiseröhre
        </Unterzeile>
      </Folge>
      <Folge ab={1.2}>
        <Zeiger von={[232, 260]} nach={[362, 236]} />
        <Etikett x={40} y={252}>
          Herz
        </Etikett>
        <Unterzeile x={40} y={282}>
          langsamer Puls
        </Unterzeile>
      </Folge>
      <Folge ab={1.8}>
        <Zeiger von={[500, 300]} nach={[404, 246]} />
        <Etikett x={680} y={316} anker="end" farbe={F.kupferHell}>
          Kalium sinkt
        </Etikett>
        <Unterzeile x={680} y={346} anker="end">
          Herz aus dem Takt
        </Unterzeile>
      </Folge>
      <Folge ab={2.4}>
        <Zeiger von={[540, 420]} nach={[400, 410]} />
        <Etikett x={680} y={430} anker="end">
          Periode
        </Etikett>
        <Unterzeile x={680} y={460} anker="end">
          bleibt aus
        </Unterzeile>
      </Folge>
      <Folge ab={3.0}>
        <Zeiger von={[540, 560]} nach={[402, 560]} />
        <Etikett x={680} y={560} anker="end">
          Knochen
        </Etikett>
        <Unterzeile x={680} y={590} anker="end">
          werden brüchig
        </Unterzeile>
      </Folge>
    </Zeichnung>
  );
}
