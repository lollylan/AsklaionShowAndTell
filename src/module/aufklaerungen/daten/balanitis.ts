import type { Krankheit } from './typen';

// Eichelentzündung (Balanitis, mit Vorhaut Balanoposthitis). Vier feste Seiten mit je eigener
// Zeichnung. Der Schwerpunkt liegt auf der richtigen Pflege, weil zu viel Waschen und Seife
// ebenso schaden wie zu wenig. Bewusst ohne Fotos (Intimbereich), wie beim After.
// Orientiert an der S1-Leitlinie Balanitis/Balanoposthitis (DDG/AWMF).

export const BALANITIS: Krankheit[] = [
  {
    id: 'balanitis',
    name: 'Eichelentzündung',
    zusatz: 'Balanitis',
    gebiet: 'haut',
    suche:
      'balanitis balanoposthitis eichelentzündung eichelentzuendung eichel vorhaut vorhautentzündung penis glied rötung jucken brennen belag smegma candida pilz hefepilz soor bakterien clotrimazol nystatin kortison diabetes sglt2 dapagliflozin empagliflozin phimose vorhautverengung paraphimose beschneidung zirkumzision lichen sclerosus kinder jungen intimpflege männer',
    was: [
      'Bei einer Balanitis ist die Eichel entzündet, die Spitze des Penis. Ist die Vorhaut mitbetroffen, heißt sie Balanoposthitis.',
      'Typisch sind Rötung, Schwellung, Juckreiz und Brennen, manchmal ein weißlicher Belag, Ausfluss oder unangenehmer Geruch unter der Vorhaut.',
      'Viele Männer haben sie einmal im Leben, vor allem ohne Beschneidung. Auch kleine Jungen sind öfter betroffen.',
      'Meist ist sie harmlos und heilt mit der richtigen Pflege und Behandlung in ein bis zwei Wochen ab.',
    ],
    ursachen: [
      'Am häufigsten steckt ein Hefepilz (Candida) dahinter, seltener Bakterien. Unter der Vorhaut ist es warm und feucht, dort wachsen sie gut.',
      'Oft ist auch nur die Haut gereizt: durch Seife, Duschgel, Gleitmittel, Kondome oder zu häufiges Waschen – aber ebenso durch zu wenig Pflege.',
      'Das Risiko steigt bei Diabetes, Übergewicht, einer engen Vorhaut und nach Antibiotika. Auch Zuckermittel wie Dapagliflozin oder Empagliflozin fördern Pilze, weil Zucker in den Urin gelangt.',
      'Selten sind Geschlechtskrankheiten oder Hautkrankheiten wie Schuppenflechte oder Lichen sclerosus der Grund. Heilt eine Entzündung nicht ab, schauen wir deshalb genauer hin.',
    ],
    behandlung: [
      'Meist reicht eine Creme. Gegen Pilze hilft zum Beispiel Clotrimazol, ein bis zwei Wochen lang und bis einige Tage nach dem Abheilen.',
      'Bei starker Rötung kommt kurz eine milde Kortisoncreme dazu, bei Bakterien eine Creme mit Antibiotikum, selten Tabletten.',
      'Hat Ihre Partnerin oder Ihr Partner auch Beschwerden, sollte sie oder er sich mitbehandeln lassen.',
      'Kommt die Entzündung immer wieder, prüfen wir den Blutzucker und machen einen Abstrich. Bei zu enger Vorhaut kann eine Beschneidung dauerhaft helfen.',
    ],
    selbst: [
      'Ziehen Sie die Vorhaut einmal täglich vorsichtig zurück und waschen Sie die Eichel nur mit lauwarmem Wasser, ohne Seife.',
      'Danach sanft trocken tupfen und die Vorhaut wieder ganz nach vorn schieben.',
      'Lassen Sie Duschgel, Intimsprays und Feuchttücher weg. Bis zum Abheilen kein Sex oder nur mit Kondom.',
      'Bei kleinen Jungen hilft ein Sitzbad in lauwarmem Wasser. Die Vorhaut nie mit Gewalt zurückziehen.',
    ],
    bilder: {
      ursachen: 'balanitis-ursachen',
      behandlung: 'balanitis-behandlung',
      selbst: 'balanitis-selbst',
    },
    warnung:
      'Sofort kommen, wenn die zurückgezogene Vorhaut festsitzt und die Eichel anschwillt. Bitte auch melden bei Fieber, Problemen beim Wasserlassen, einer Wunde, die nicht heilt, oder wenn es nach zwei Wochen nicht besser ist.',
  },
];
