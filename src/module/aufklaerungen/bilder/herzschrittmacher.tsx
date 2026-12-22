import { Etikett, F, Fluss, KONTUR, Unterzeile, Zeichnung, Zeiger } from './bausteine';

const SONDE = 'M452 232 C428 196 392 200 384 238 C374 290 352 350 362 404 L372 440';

/** Oberkörper von vorn: Schrittmacher unter dem Schlüsselbein, die Sonde führt durch eine Vene ins Herz. */
export default function Herzschrittmacher() {
  return (
    <Zeichnung titel="Oberkörper von vorn: Der Herzschrittmacher sitzt unter der Haut unterhalb des Schlüsselbeins. Eine dünne Sonde führt durch eine Vene bis ins Herz und gibt dort einen Impuls ab, wenn das Herz zu langsam schlägt">
      {/* Oberkörper */}
      <path
        d="M304 40 L304 112 Q304 144 252 156 L176 176 Q112 192 104 262 L96 600 L624 600 L616 262 Q608 192 544 176 L468 156 Q416 144 416 112 L416 40"
        {...KONTUR}
        fill={F.petrolDunkel}
      />
      {/* Schlüsselbeine */}
      <path d="M344 186 Q260 176 178 204 M376 186 Q460 176 542 204" fill="none" stroke={F.leise} strokeWidth="6" strokeLinecap="round" />

      {/* Herz */}
      <g className="herzschrittmacher-herz-form">
        <path
          d="M380 340 C362 302 296 306 290 366 C286 424 346 462 398 506 C448 462 492 412 480 358 C470 308 402 302 380 340 Z"
          {...KONTUR}
          fill={F.petrol}
        />
      </g>

      {/* Sonde */}
      <path d={SONDE} fill="none" stroke={F.creme} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      <Fluss d={SONDE} farbe={F.kupferHell} breite={9} dauer={1.6} />
      <circle cx="372" cy="440" r="9" fill={F.kupferHell} stroke={F.linie} strokeWidth="3" />

      {/* Gerät */}
      <rect x="446" y="216" width="88" height="62" rx="26" fill={F.creme} stroke={F.linie} strokeWidth="4" />
      <rect x="446" y="216" width="34" height="24" rx="10" fill={F.leise} stroke={F.linie} strokeWidth="3" />
      <path d="M476 256 L490 256 L496 244 L504 268 L510 256 L522 256" fill="none" stroke={F.kupfer} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />

      <Zeiger von={[590, 122]} nach={[512, 226]} />
      <Etikett x={700} y={84} anker="end" farbe={F.kupferHell}>
        Schrittmacher
      </Etikett>
      <Unterzeile x={700} y={114} anker="end">
        unter der Haut
      </Unterzeile>

      <Zeiger von={[214, 262]} nach={[381, 250]} />
      <Etikett x={124} y={270}>
        Sonde
      </Etikett>
      <Unterzeile x={124} y={300}>
        durch eine Vene
      </Unterzeile>

      <Zeiger von={[228, 462]} nach={[362, 442]} />
      <Etikett x={124} y={470}>
        Impuls
      </Etikett>
      <Unterzeile x={124} y={500}>
        im Herzen
      </Unterzeile>

      <Etikett x={360} y={648} anker="middle">
        Springt nur ein, wenn das Herz
      </Etikett>
      <Etikett x={360} y={682} anker="middle">
        zu langsam schlägt
      </Etikett>
    </Zeichnung>
  );
}
