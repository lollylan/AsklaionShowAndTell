import { Etikett, F, Folge, Unterzeile, Zeichnung } from './bausteine';

const SPALTEN = 6;
const ZELLE_B = 84;
const ZELLE_H = 64;
const LINKS = 360 - (SPALTEN * ZELLE_B + (SPALTEN - 1) * 8) / 2;
const OBEN = 120;
/** Tage mit Schmerzmittel (Index im Monat), höchstens zehn. */
const MIT = [1, 4, 8, 10, 13, 17, 20, 22, 26, 29];

function Kapsel() {
  return (
    <g transform="rotate(-35)">
      <rect x="-22" y="-10" width="44" height="20" rx="10" fill={F.creme} stroke={F.linie} strokeWidth="2" />
      <path d="M0 -10 L12 -10 A10 10 0 0 1 12 10 L0 10 Z" fill={F.kupferHell} />
    </g>
  );
}

/** Ein Monat als Kalender: an höchstens zehn Tagen Kopfschmerzmittel, an den übrigen keine. */
export default function MedikamentenabhaengigkeitKalender() {
  return (
    <Zeichnung titel="Ein Monat als Kalender mit dreißig Tagen: An zehn Tagen ist eine Tablette eingetragen, an den übrigen Tagen keine. Kopfschmerzmittel an höchstens zehn Tagen im Monat; wer sie öfter nimmt, bekommt mehr Kopfschmerzen">
      <Etikett x={360} y={78} anker="middle">
        Höchstens 10 Tage im Monat
      </Etikett>
      {Array.from({ length: 30 }, (_, i) => {
        const x = LINKS + (i % SPALTEN) * (ZELLE_B + 8);
        const y = OBEN + Math.floor(i / SPALTEN) * (ZELLE_H + 8);
        return <rect key={i} x={x} y={y} width={ZELLE_B} height={ZELLE_H} rx="10" fill={F.petrolDunkel} stroke={F.leise} strokeWidth="2" />;
      })}
      {MIT.map((tag, n) => {
        const x = LINKS + (tag % SPALTEN) * (ZELLE_B + 8) + ZELLE_B / 2;
        const y = OBEN + Math.floor(tag / SPALTEN) * (ZELLE_H + 8) + ZELLE_H / 2;
        return (
          <Folge key={tag} ab={0.5 + n * 0.35}>
            <rect x={x - ZELLE_B / 2} y={y - ZELLE_H / 2} width={ZELLE_B} height={ZELLE_H} rx="10" fill={F.petrol} stroke={F.linie} strokeWidth="3" />
            <g transform={`translate(${x} ${y})`}>
              <Kapsel />
            </g>
          </Folge>
        );
      })}

      <g transform="translate(150 528)">
        <Kapsel />
      </g>
      <Unterzeile x={186} y={536}>
        mit Schmerzmittel
      </Unterzeile>
      <rect x="400" y="512" width="34" height="30" rx="6" fill={F.petrolDunkel} stroke={F.leise} strokeWidth="2" />
      <Unterzeile x={446} y={536}>
        ohne
      </Unterzeile>

      <Folge ab={4.4}>
        <Etikett x={360} y={640} anker="middle" farbe={F.kupferHell}>
          Öfter: mehr Kopfschmerzen
        </Etikett>
      </Folge>
    </Zeichnung>
  );
}
