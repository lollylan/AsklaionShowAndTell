import { Etikett, F, Folge, Unterzeile, Zeichnung } from './bausteine';
import { Szene } from './augen-teile';

const R = 100;
const XS = [130, 360, 590];
const Y = 320;

/** Das Gesichtsfeld schwindet beim grünen Star von außen nach innen. */
export default function GruenerStarGesichtsfeld() {
  return (
    <Zeichnung titel="Drei runde Ausblicke nebeneinander: gesund ganz klar; beim frühen grünen Star wird der Rand dunkel, was kaum auffällt; spät bleibt nur noch ein kleiner Tunnel in der Mitte">
      <defs>
        <radialGradient id="gruener-star-gesichtsfeld-frueh">
          <stop offset="0.55" stopColor={F.tief} stopOpacity="0" />
          <stop offset="0.85" stopColor={F.tief} stopOpacity="0.75" />
          <stop offset="1" stopColor={F.tief} stopOpacity="0.95" />
        </radialGradient>
        <radialGradient id="gruener-star-gesichtsfeld-spaet">
          <stop offset="0.2" stopColor={F.tief} stopOpacity="0" />
          <stop offset="0.48" stopColor={F.tief} stopOpacity="0.97" />
          <stop offset="1" stopColor={F.tief} stopOpacity="1" />
        </radialGradient>
      </defs>

      <Folge ab={0.3}>
        <g transform={`translate(${XS[0]} ${Y})`}>
          <Szene id="gruener-star-gesichtsfeld-a" r={R} />
        </g>
        <Etikett x={XS[0]} y={180} anker="middle">
          Gesund
        </Etikett>
      </Folge>

      <Folge ab={1.6}>
        <g transform={`translate(${XS[1]} ${Y})`}>
          <Szene id="gruener-star-gesichtsfeld-b" r={R}>
            <circle cx="0" cy="0" r={R} fill="url(#gruener-star-gesichtsfeld-frueh)" />
          </Szene>
        </g>
        <Etikett x={XS[1]} y={180} anker="middle">
          Früh
        </Etikett>
        <Unterzeile x={XS[1]} y={460} anker="middle">
          fällt kaum auf
        </Unterzeile>
      </Folge>

      <Folge ab={2.9}>
        <g transform={`translate(${XS[2]} ${Y})`}>
          <Szene id="gruener-star-gesichtsfeld-c" r={R}>
            <circle cx="0" cy="0" r={R} fill="url(#gruener-star-gesichtsfeld-spaet)" />
          </Szene>
        </g>
        <Etikett x={XS[2]} y={180} anker="middle" farbe={F.kupferHell}>
          Spät
        </Etikett>
        <Unterzeile x={XS[2]} y={460} anker="middle">
          nur noch ein Tunnel
        </Unterzeile>
      </Folge>

      <Unterzeile x={360} y={600} anker="middle" farbe={F.linie}>
        Was verloren ist, kommt nicht zurück
      </Unterzeile>
    </Zeichnung>
  );
}
