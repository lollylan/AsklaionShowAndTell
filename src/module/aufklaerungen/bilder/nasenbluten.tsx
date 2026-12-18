import { Etikett, F, Folge, KONTUR, Unterzeile, Zeichnung, Zeiger } from './bausteine';

/**
 * Kopf im Profil mit dem Nasenraum von innen (Blick auf die Nasenscheidewand). Vorn unten liegt
 * das dichte Gefäßgeflecht, aus dem es fast immer blutet; hinten nur selten.
 */
export default function Nasenbluten() {
  return (
    <Zeichnung titel="Kopf im Profil, Blick von der Seite in die Nase: Vorn an der Nasenscheidewand liegt ein dichtes Geflecht feiner Äderchen in Kupfer, dort blutet es fast immer; weiter hinten blutet es selten. Aus dem Nasenloch tropft Blut">
      <Etikett x={60} y={80}>
        Die Nase von innen
      </Etikett>

      {/* Kopf im Profil, Blick nach links */}
      <path
        d="M520 120 C440 120 396 160 392 214 L388 250 C386 262 378 270 370 278 L252 420 C238 438 246 464 270 464 L306 466 C310 480 300 494 304 508 C312 514 312 522 302 528 C298 540 306 548 304 560 C298 590 300 612 324 626 C344 636 364 640 372 660 L380 700 L680 700 L680 400 C680 230 620 120 520 120 Z"
        {...KONTUR}
        strokeWidth="5"
        fill={F.petrol}
      />

      {/* Auge und Braue */}
      <path d="M396 232 Q414 222 432 230" fill="none" stroke={F.linie} strokeWidth="4" strokeLinecap="round" />
      <ellipse cx="414" cy="252" rx="8" ry="6" fill={F.tief} />

      {/* Nasenraum */}
      <path
        d="M300 458 C304 410 344 334 386 296 C426 274 506 304 566 366 C586 388 596 424 586 464 L322 476 Z"
        fill={F.petrolDunkel}
        stroke={F.leise}
        strokeWidth="3"
        strokeLinejoin="round"
      />
      {/* harter Gaumen */}
      <path d="M326 490 L588 478" fill="none" stroke={F.leise} strokeWidth="6" strokeLinecap="round" />

      {/* Gefäßgeflecht vorn */}
      <g className="nasenbluten-pochen-form">
        <circle cx="346" cy="424" r="34" fill={F.kupfer} opacity="0.35" />
      </g>
      <path
        d="M314 452 L344 424 L378 440 M344 424 L354 390 L388 380 M354 390 L324 380 M378 440 L404 420 M344 424 L330 404"
        fill="none"
        stroke={F.kupfer}
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Äderchen hinten, dünn */}
      <path d="M528 400 L556 420 L570 400 M556 420 L560 446" fill="none" stroke={F.leise} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />

      {/* Blutstropfen aus dem Nasenloch */}
      <Folge ab={1.2}>
        <path d="M276 476 C276 476 260 498 260 510 A16 16 0 0 0 292 510 C292 498 276 476 276 476 Z" fill={F.kupfer} stroke={F.linie} strokeWidth="2" />
        <path d="M268 548 C268 548 256 564 256 572 A12 12 0 0 0 280 572 C280 564 268 548 268 548 Z" fill={F.kupfer} stroke={F.linie} strokeWidth="2" />
      </Folge>

      <Zeiger von={[200, 300]} nach={[340, 418]} />
      <Etikett x={150} y={250} anker="middle" farbe={F.kupferHell}>
        Gefäßgeflecht
      </Etikett>
      <Unterzeile x={150} y={284} anker="middle">
        hier blutet es meist
      </Unterzeile>

      <Zeiger von={[500, 232]} nach={[470, 316]} />
      <Unterzeile x={520} y={216} anker="middle">
        Nasenscheidewand
      </Unterzeile>

      <Zeiger von={[580, 554]} nach={[556, 426]} />
      <Unterzeile x={590} y={584} anker="middle">
        hinten selten
      </Unterzeile>
    </Zeichnung>
  );
}
