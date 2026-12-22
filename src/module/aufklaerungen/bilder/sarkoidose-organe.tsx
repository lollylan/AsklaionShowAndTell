import { Etikett, F, Folge, Unterzeile, Zeichnung, Zeiger } from './bausteine';
import { Koerper } from './polymyalgia-rheumatica';

// Wo sich die Sarkoidose zeigen kann: Augen, Lunge mit Lymphknoten, Herz, Haut an den
// Unterschenkeln, Sprunggelenke. Der Körper steht links, die Beschriftungen rechts.

export default function SarkoidoseOrgane() {
  return (
    <Zeichnung titel="Körper von vorn mit den Stellen, an denen sich eine Sarkoidose zeigen kann: Augen, Lunge mit Lymphknoten, Herz, rotblaue Knoten an den Unterschenkeln und geschwollene Sprunggelenke">
      <g transform="translate(-40 20) scale(0.9)">
        <Koerper
          praefix="sarkoidose-organe"
          rumpf={
            <>
              <ellipse cx="216" cy="282" rx="26" ry="52" fill={F.petrolHell} />
              <ellipse cx="284" cy="282" rx="26" ry="52" fill={F.petrolHell} />
              <circle cx="238" cy="276" r="8" fill={F.kupfer} />
              <circle cx="262" cy="276" r="8" fill={F.kupfer} />
              <path d="M250 296 C240 282 222 292 232 310 C238 320 246 326 252 332 C262 324 274 316 276 304 C278 290 260 284 250 296 Z" fill={F.kupferHell} stroke={F.linie} strokeWidth="2" />
            </>
          }
          oben={
            <>
              <circle cx="234" cy="112" r="7" fill={F.kupfer} stroke={F.linie} strokeWidth="2" />
              <circle cx="266" cy="112" r="7" fill={F.kupfer} stroke={F.linie} strokeWidth="2" />
              {/* Knoten an den Schienbeinen */}
              <g fill={F.kupfer} stroke={F.linie} strokeWidth="2">
                <circle cx="210" cy="560" r="9" />
                <circle cx="202" cy="592" r="7" />
                <circle cx="290" cy="560" r="9" />
                <circle cx="298" cy="592" r="7" />
              </g>
              {/* Sprunggelenke */}
              <g fill="none" stroke={F.kupferHell} strokeWidth="6">
                <ellipse cx="200" cy="648" rx="34" ry="14" />
                <ellipse cx="300" cy="648" rx="34" ry="14" />
              </g>
            </>
          }
        />
      </g>

      <Folge ab={0.4}>
        <Zeiger von={[340, 100]} nach={[206, 121]} />
        <Etikett x={352} y={98}>
          Augen
        </Etikett>
        <Unterzeile x={352} y={128}>
          rot, lichtempfindlich
        </Unterzeile>
      </Folge>

      <Folge ab={1.2}>
        <Zeiger von={[340, 216]} nach={[226, 262]} />
        <Etikett x={352} y={214} farbe={F.kupferHell}>
          Lunge und Lymphknoten
        </Etikett>
        <Unterzeile x={352} y={244}>
          Husten, Luftnot
        </Unterzeile>
      </Folge>

      <Folge ab={2}>
        <Zeiger von={[340, 330]} nach={[196, 296]} />
        <Etikett x={352} y={328}>
          Herz
        </Etikett>
        <Unterzeile x={352} y={358}>
          Herzstolpern
        </Unterzeile>
      </Folge>

      <Folge ab={2.8}>
        <Etikett x={352} y={436}>
          Ganzer Körper
        </Etikett>
        <Unterzeile x={352} y={466}>
          Müdigkeit, manchmal Fieber
        </Unterzeile>
      </Folge>

      <Folge ab={3.6}>
        <Zeiger von={[340, 536]} nach={[232, 526]} />
        <Etikett x={352} y={534}>
          Haut
        </Etikett>
        <Unterzeile x={352} y={564}>
          rotblaue Knoten am Schienbein
        </Unterzeile>
      </Folge>

      <Folge ab={4.4}>
        <Zeiger von={[340, 634]} nach={[262, 604]} />
        <Etikett x={352} y={632}>
          Sprunggelenke
        </Etikett>
        <Unterzeile x={352} y={662}>
          geschwollen, schmerzhaft
        </Unterzeile>
      </Folge>
    </Zeichnung>
  );
}
