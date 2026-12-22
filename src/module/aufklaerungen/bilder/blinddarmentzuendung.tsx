import { Etikett, F, Folge, KONTUR, Unterzeile, Wachsen, Zeichnung, Zeiger } from './bausteine';

// Bauch von vorn: Der Dickdarm rahmt den Bauch ein, an seinem Anfang rechts unten (im Bild
// links) hängt der Wurmfortsatz. In Bewegung wandert der Schmerz vom Nabel dorthin.

const DICKDARM =
  'M318 492 L318 290 C318 262 332 252 358 252 L522 252 C548 252 562 262 562 290 L562 440 C562 490 520 490 480 520 L462 545';
const DUENNDARM = 'M412 452 C384 440 360 462 336 456';
const WURM = 'M314 508 C298 528 324 546 310 570';
const WEG = 'M418 418 C392 440 366 474 344 514';

export default function Blinddarmentzuendung() {
  return (
    <Zeichnung titel="Bauch von vorn mit dem Dickdarm. An seinem Anfang im rechten Unterbauch hängt der Wurmfortsatz, er ist entzündet. Der Schmerz beginnt am Nabel und wandert in den rechten Unterbauch.">
      <path d="M260 120 Q240 360 275 580 Q440 625 605 580 Q640 360 620 120 Z" {...KONTUR} fill={F.petrolDunkel} />

      <path d={DICKDARM} {...KONTUR} strokeWidth="42" />
      <path d={DICKDARM} {...KONTUR} stroke={F.petrol} strokeWidth="34" />
      <path d={DUENNDARM} {...KONTUR} strokeWidth="26" />
      <path d={DUENNDARM} {...KONTUR} stroke={F.petrolHell} strokeWidth="18" />

      {/* Wurmfortsatz */}
      <path d={WURM} {...KONTUR} strokeWidth="20" />
      <path d={WURM} {...KONTUR} stroke={F.kupfer} strokeWidth="12" />

      {/* Nabel, dort beginnt der Schmerz */}
      <path d="M430 398 Q440 410 450 398" {...KONTUR} stroke={F.leise} strokeWidth="3" />
      <circle cx="440" cy="400" r="30" fill="none" stroke={F.kupferHell} strokeWidth="4" strokeDasharray="6 9" />

      <Wachsen d={WEG} farbe={F.kupferHell} breite={5} dauer={1.6} ab={0.8} />
      <path d="M332 500 L343 516 L356 503" {...KONTUR} stroke={F.kupferHell} strokeWidth="5" />
      <Folge ab={2.4} von={0}>
        <circle cx="312" cy="540" r="46" fill="none" stroke={F.kupfer} strokeWidth="6" />
      </Folge>

      <Unterzeile x={440} y={90} anker="middle">
        Bauch von vorn
      </Unterzeile>
      <Unterzeile x={478} y={408}>
        Nabel
      </Unterzeile>

      <Etikett x={20} y={300}>
        Dickdarm
      </Etikett>
      <Zeiger von={[150, 292]} nach={[316, 330]} />

      <Etikett x={20} y={520}>
        Wurmfortsatz
      </Etikett>
      <Unterzeile x={20} y={550} farbe={F.kupferHell}>
        entzündet
      </Unterzeile>
      <Zeiger von={[204, 512]} nach={[306, 538]} />

      <Etikett x={360} y={662} anker="middle" farbe={F.kupferHell}>
        Der Schmerz wandert
      </Etikett>
      <Unterzeile x={360} y={694} anker="middle">
        vom Nabel in den rechten Unterbauch
      </Unterzeile>
    </Zeichnung>
  );
}
