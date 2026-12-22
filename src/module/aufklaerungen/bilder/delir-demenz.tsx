import { Etikett, F, KONTUR, Unterzeile, Wachsen, Zeichnung } from './bausteine';

// Vergleich im Zeitverlauf: Das Delir beginnt plötzlich, schwankt und bildet sich meist zurück;
// die Demenz kommt schleichend über Jahre und schreitet fort. Beide Kurven zeichnen sich in Bewegung.

function Achsen({ y }: { y: number }) {
  return <path d={`M90 ${y} L90 ${y + 190} L640 ${y + 190}`} {...KONTUR} />;
}

export default function DelirDemenz() {
  return (
    <Zeichnung titel="Vergleich: Ein Delir beginnt plötzlich innerhalb von Stunden bis Tagen, schwankt stark und bildet sich meist in Tagen bis Wochen zurück. Eine Demenz entwickelt sich schleichend über Jahre und schreitet fort.">
      {/* Delir */}
      <Etikett x={90} y={66} farbe={F.kupferHell}>
        Delir
      </Etikett>
      <Unterzeile x={180} y={66}>
        plötzlich, schwankend, meist rückläufig
      </Unterzeile>
      <Achsen y={90} />
      <Wachsen
        d="M100 120 L250 120 C262 120 262 232 280 236 S300 180 318 210 S340 250 358 214 S380 170 400 196 S440 150 480 138 S580 126 630 124"
        farbe={F.kupfer}
        breite={7}
        dauer={4}
      />
      <path d="M250 96 L250 276" stroke={F.leise} strokeWidth="2" strokeDasharray="6 8" />
      <Unterzeile x={258} y={270}>
        Auslöser
      </Unterzeile>
      <Unterzeile x={640} y={312} anker="end">
        Tage bis Wochen
      </Unterzeile>

      {/* Demenz */}
      <Etikett x={90} y={396}>
        Demenz
      </Etikett>
      <Unterzeile x={210} y={396}>
        schleichend, schreitet fort
      </Unterzeile>
      <Achsen y={420} />
      <Wachsen d="M100 450 C260 456 420 500 630 590" farbe={F.linie} breite={7} dauer={4} ab={4} />
      <Unterzeile x={640} y={642} anker="end">
        Monate bis Jahre
      </Unterzeile>

      <Unterzeile x={76} y={134} anker="end">
        klar
      </Unterzeile>
      <Unterzeile x={76} y={464} anker="end">
        klar
      </Unterzeile>

      <Etikett x={360} y={696} anker="middle" farbe={F.kupferHell}>
        Beides kann zusammenkommen
      </Etikett>
    </Zeichnung>
  );
}
