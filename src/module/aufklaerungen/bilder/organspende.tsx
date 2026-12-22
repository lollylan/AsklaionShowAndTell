import { Etikett, Unterzeile, F, Folge, KONTUR, Zeichnung, Zeiger } from './bausteine';

// Oberkörper von vorn mit den sechs Organen, die gespendet werden können.
// Links im Bild ist die rechte Körperseite (Blick von vorn).

export default function Organspende() {
  return (
    <Zeichnung titel="Organe, die gespendet werden können: Herz, Lunge, Leber, Nieren, Bauchspeicheldrüse und Darm, eingezeichnet in einen Oberkörper von vorn.">
      <g transform="translate(-24 0)">
        {/* Umriss */}
        <path
          d="M318 80 L318 120 C270 132 236 150 228 200 L214 430 C208 520 222 600 240 680 L480 680 C498 600 512 520 506 430 L492 200 C484 150 450 132 402 120 L402 80"
          {...KONTUR}
          stroke={F.leise}
          fill={F.petrolDunkel}
        />

        {/* Lunge */}
        <Folge ab={0.4}>
          <path
            d="M346 176 C300 170 268 230 266 330 C290 346 330 338 346 322 Z"
            {...KONTUR}
            fill={F.petrolHell}
          />
          <path
            d="M374 176 C420 170 452 230 454 330 C430 346 404 340 394 318 C380 300 376 250 374 176 Z"
            {...KONTUR}
            fill={F.petrolHell}
          />
          <path
            d="M360 110 L360 190 M360 190 L340 214 M360 190 L380 214"
            {...KONTUR}
          />
        </Folge>

        {/* Herz */}
        <Folge ab={1.1}>
          <path
            d="M372 256 C352 236 326 256 340 286 C350 306 372 322 386 330 C402 316 420 296 418 272 C414 244 386 240 372 256 Z"
            {...KONTUR}
            fill={F.kupfer}
          />
        </Folge>

        {/* Leber */}
        <Folge ab={1.8}>
          <path
            d="M248 372 C290 348 368 356 400 376 C388 404 330 426 262 430 C246 420 242 390 248 372 Z"
            {...KONTUR}
            fill={F.kupferHell}
          />
        </Folge>

        {/* Bauchspeicheldrüse */}
        <Folge ab={2.5}>
          <path
            d="M334 446 C366 432 420 436 458 426 C464 440 428 458 388 460 C362 464 340 462 334 446 Z"
            {...KONTUR}
            fill={F.creme}
          />
        </Folge>

        {/* Nieren */}
        <Folge ab={3.2}>
          <path
            d="M262 470 C240 474 240 528 264 532 C282 532 278 506 270 500 C278 492 282 470 262 470 Z"
            {...KONTUR}
            fill={F.kupfer}
          />
          <path
            d="M458 470 C480 474 480 528 456 532 C438 532 442 506 450 500 C442 492 438 470 458 470 Z"
            {...KONTUR}
            fill={F.kupfer}
          />
        </Folge>

        {/* Darm */}
        <Folge ab={3.9}>
          <path
            d="M300 560 C300 530 420 530 420 560 C420 584 310 574 310 598 C310 622 410 612 410 636 C410 652 330 652 316 644"
            {...KONTUR}
            stroke={F.petrolHell}
            strokeWidth="16"
          />
        </Folge>
      </g>

      {/* Beschriftung */}
      <Zeiger von={[150, 226]} nach={[266, 250]} />
      <Etikett x={144} y={218} anker="end">
        Lunge
      </Etikett>
      <Zeiger von={[570, 268]} nach={[376, 284]} />
      <Etikett x={578} y={270}>
        Herz
      </Etikett>
      <Zeiger von={[150, 396]} nach={[266, 394]} />
      <Etikett x={144} y={404} anker="end">
        Leber
      </Etikett>
      <Zeiger von={[560, 440]} nach={[408, 440]} />
      <Unterzeile x={714} y={420} anker="end">
        Bauchspeicheldrüse
      </Unterzeile>
      <Zeiger von={[150, 510]} nach={[232, 504]} />
      <Etikett x={144} y={518} anker="end">
        Nieren
      </Etikett>
      <Zeiger von={[570, 600]} nach={[392, 596]} />
      <Etikett x={578} y={608}>
        Darm
      </Etikett>
    </Zeichnung>
  );
}
