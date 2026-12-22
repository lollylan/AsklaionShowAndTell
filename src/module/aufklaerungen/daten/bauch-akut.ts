import type { Krankheit } from './typen';

// Akute Baucherkrankungen, die rasch erkannt werden müssen: Blinddarmentzündung, Leistenbruch
// (eigener Eintrag neben dem allgemeinen Bauchwandbruch in magen-bauchwand.ts),
// Bauchspeicheldrüsenentzündung (akut und chronisch) und Nierenbeckenentzündung.
// Schwerpunkt ist jeweils: Woran merke ich es, wann eilt es, was passiert im Krankenhaus und was
// kann ich danach selbst tun. Bewusst ohne Fotos: Es geht um innere Organe, die Zeichnungen zeigen
// mehr als ein Ultraschall- oder CT-Bild.
// Orientiert an: S1-Leitlinie Therapie der akuten Appendizitis bei Erwachsenen (AWMF 088-011),
// internationale Leitlinie zur Leistenhernie (HerniaSurge), S3-Leitlinie Pankreatitis (DGVS,
// AWMF 021-003), S3-Leitlinie Harnwegsinfektionen (AWMF 043-044, 2024) und gesund.bund.de.

export const BAUCH_AKUT: Krankheit[] = [
  {
    id: 'blinddarmentzuendung',
    name: 'Blinddarmentzündung',
    zusatz: 'Appendizitis',
    gebiet: 'bauch',
    suche:
      'blinddarmentzündung blinddarmentzuendung blinddarm appendizitis appendicitis appendix wurmfortsatz bauchschmerzen rechts unten rechter unterbauch nabel schmerz wandert loslassschmerz erschütterungsschmerz fieber übelkeit erbrechen appetitlosigkeit blinddarmdurchbruch durchbruch perforation bauchfellentzündung peritonitis abszess kotstein appendektomie blinddarmoperation blinddarm op schlüsselloch laparoskopie antibiotika statt operation kinder jugendliche akuter bauch',
    was: [
      'Entzündet ist nicht der ganze Blinddarm, sondern sein kleines Anhängsel: der Wurmfortsatz. Er ist etwa fingerlang und sitzt im rechten Unterbauch am Anfang des Dickdarms.',
      'Die Schmerzen beginnen oft rund um den Nabel oder im Oberbauch. Innerhalb von Stunden wandern sie in den rechten Unterbauch und werden dort stärker.',
      'Dazu kommen Appetitlosigkeit, Übelkeit, manchmal Erbrechen und leichtes Fieber. Gehen, Husten und Hüpfen tun im Bauch weh.',
      'Bei Kindern, Schwangeren und älteren Menschen sind die Zeichen oft weniger deutlich. Deshalb schauen wir bei ihnen besonders genau hin.',
    ],
    ursachen: [
      'Warum sich der Wurmfortsatz entzündet, weiß man nicht genau. Oft ist sein enger Eingang verlegt, zum Beispiel durch verhärteten Stuhl oder einen Knick.',
      'Dann stauen sich Schleim und Bakterien, und die Wand schwillt an. Im Lauf des Lebens trifft es etwa 7 bis 9 von 100 Menschen, am häufigsten Kinder und Jugendliche.',
      'Bei 2 bis 3 von 10 Betroffenen verläuft die Entzündung kompliziert: Es bildet sich Eiter, oder die Wand bricht durch.',
      'Nach einem Durchbruch gelangen Eiter und Bakterien in den Bauchraum, das Bauchfell entzündet sich. Das ist lebensgefährlich und der Grund, warum wir nicht lange abwarten.',
    ],
    behandlung: [
      'Bei Verdacht schicken wir Sie noch am selben Tag ins Krankenhaus. Dort wird der Bauch untersucht, Blut abgenommen und ein Ultraschall gemacht, manchmal auch ein CT oder MRT.',
      'Meist wird der Wurmfortsatz innerhalb eines Tages entfernt. Das geschieht in der Regel mit der Schlüssellochtechnik über drei kleine Schnitte.',
      'Ist die Entzündung weit fortgeschritten, kann ein größerer Bauchschnitt nötig sein. Dann bleiben Sie länger im Krankenhaus und bekommen Antibiotika.',
      'Eine unkomplizierte Entzündung kann bei Erwachsenen auch nur mit Antibiotika behandelt werden. Sie kommt dann aber häufiger wieder, und ein Teil der Betroffenen wird später doch operiert.',
    ],
    selbst: [
      'Bei Verdacht: Essen und trinken Sie nichts mehr, bis Sie untersucht sind. So kann nötigenfalls gleich operiert werden.',
      'Nehmen Sie keine Abführmittel und legen Sie keine Wärmflasche auf. Starke Schmerzmittel können die Zeichen verschleiern, bitte erst nach Rücksprache.',
      'Nach der Operation dürfen Sie meist bald wieder aufstehen und essen. Ab wann Sie Sport treiben und schwer heben dürfen, sagt Ihnen das Operationsteam.',
      'Ohne Wurmfortsatz leben Sie ganz normal. Sie müssen weder beim Essen noch sonst auf etwas achten.',
    ],
    bilder: {
      ursachen: 'blinddarmentzuendung-verlauf',
      behandlung: 'blinddarmentzuendung-operation',
    },
    warnung:
      'Bauchschmerzen, die über Stunden stärker werden und nach rechts unten ziehen, bitte noch am selben Tag ärztlich zeigen. Bei brettharter Bauchdecke, hohem Fieber, Kreislaufschwäche oder wenn starke Schmerzen plötzlich nachlassen und es Ihnen danach schlechter geht: 112.',
  },
  {
    id: 'leistenhernie',
    name: 'Leistenbruch',
    zusatz: 'Leistenhernie',
    gebiet: 'bauch',
    suche:
      'leistenbruch leistenhernie inguinalhernie hernia inguinalis hernie bruch leiste beule vorwölbung vorwoelbung schwellung leistengegend hodensack hodenbruch skrotalhernie schenkelbruch schenkelhernie femoralhernie bruchpforte bruchsack leistenkanal ziehen heben husten pressen einklemmung eingeklemmt inkarzeration abwarten beobachten watchful waiting operation netz kunststoffnetz lichtenstein shouldice tapp tep schlüsselloch minimalinvasiv ambulant bruchband leistenschmerz',
    seiten: [
      {
        id: 'was',
        titel: 'Was ist ein Leistenbruch?',
        kurz: 'Leistenbruch',
        saetze: [
          'Mit einem gebrochenen Knochen hat das nichts zu tun. Beim Leistenbruch hat die Bauchwand in der Leiste eine Lücke, durch die sich Gewebe aus dem Bauch nach außen schiebt.',
          'Sie sehen oder tasten eine weiche Beule in der Leiste. Beim Husten, Pressen und langen Stehen tritt sie hervor, im Liegen verschwindet sie oft wieder.',
          'Manche spüren gar nichts. Andere haben ein Ziehen, Drücken oder Brennen, vor allem beim Heben und gegen Abend.',
          'Bei Männern kann die Beule bis in den Hodensack reichen. Meist ertasten wir den Bruch im Stehen beim Husten; ein Ultraschall hilft, wenn es unklar ist.',
        ],
      },
      {
        id: 'ursachen',
        titel: 'Wie entsteht er?',
        kurz: 'Ursachen',
        bild: 'leistenbruch',
        saetze: [
          'In der Leiste ist die Bauchwand von Natur aus dünner. Bei Männern zieht dort der Samenstrang durch einen Kanal zum Hoden, bei Frauen ein Halteband der Gebärmutter.',
          'Gibt die Wand an dieser Stelle nach, stülpt sich das Bauchfell wie ein kleiner Sack hindurch. Darin liegt Bauchfett oder ein Stück Darm.',
          'Der Leistenbruch ist der häufigste Bruch der Bauchwand. Etwa jeder vierte Mann bekommt ihn im Lauf des Lebens, aber nur etwa 2 von 100 Frauen.',
          'Die Schwäche ist angeboren oder kommt mit den Jahren. Husten, Pressen und schweres Heben können einen Bruch größer machen; ob sie ihn auslösen, ist nicht geklärt.',
        ],
      },
      {
        id: 'abwarten',
        titel: 'Abwarten oder operieren?',
        kurz: 'Abwarten?',
        bild: 'leistenhernie-entscheidung',
        saetze: [
          'Ein Leistenbruch heilt bei Erwachsenen nicht von selbst. Dauerhaft verschließen lässt sich die Lücke nur mit einer Operation.',
          'Männer mit einem Bruch, der kaum oder gar nicht stört, können abwarten und beobachten. Dass er einklemmt, ist bei ihnen selten.',
          'Die meisten lassen den Bruch später doch operieren, weil er größer wird oder mehr Beschwerden macht. Ein Nachteil entsteht durch das Warten in der Regel nicht.',
          'Frauen raten wir bald zur Operation. Bei ihnen steckt öfter ein Schenkelbruch dahinter, und der klemmt leichter ein. Ein Bruchband hilft nicht und kann Druckstellen machen.',
        ],
      },
      {
        id: 'operation',
        titel: 'Die Operation',
        kurz: 'Operation',
        bild: 'leistenhernie-operation',
        saetze: [
          'Bei der Operation wird der Inhalt des Bruchs zurück in den Bauch geschoben und die Lücke verschlossen. Meist verstärkt ein feines Kunststoffnetz die Bauchwand.',
          'Das Netz wächst in das Gewebe ein. Es senkt das Risiko, dass der Bruch wiederkommt.',
          'Operiert wird offen über einen Schnitt in der Leiste oder mit der Schlüssellochtechnik über drei kleine Schnitte. Nach der Schlüssellochtechnik sind die Schmerzen meist geringer.',
          'Oft geht das ambulant oder mit einer Nacht im Krankenhaus. Mögliche Folgen sind ein Bluterguss, eine Schwellung und selten länger anhaltende Schmerzen in der Leiste.',
        ],
      },
      {
        id: 'danach',
        titel: 'Danach und selbst tun',
        kurz: 'Danach',
        bild: 'hernie-einklemmung',
        saetze: [
          'Nach der Operation dürfen Sie sich bald wieder bewegen. Erlaubt ist, was nicht wehtut; ab wann Sie schwer heben und Sport treiben dürfen, sagt Ihnen das Operationsteam.',
          'Wenn Sie abwarten: Zeigen Sie uns den Bruch, sobald er wächst, häufiger schmerzt oder Sie im Alltag einschränkt.',
          'Halten Sie den Stuhl weich und lassen Sie langen Husten behandeln, damit Sie nicht stark pressen müssen. Heben Sie aus den Beinen und atmen Sie dabei aus.',
        ],
      },
    ],
    warnung:
      'Wird die Beule plötzlich hart und sehr schmerzhaft und lässt sie sich nicht mehr zurückschieben, ist der Bruch eingeklemmt. Kommen Übelkeit, Erbrechen oder Bauchschmerzen dazu, erst recht: sofort in die Notaufnahme oder 112.',
  },
  {
    id: 'pankreatitis',
    name: 'Bauchspeicheldrüsenentzündung',
    zusatz: 'Pankreatitis, akut und chronisch',
    gebiet: 'bauch',
    suche:
      'pankreatitis bauchspeicheldrüsenentzündung bauchspeicheldruesenentzuendung bauchspeicheldrüse bauchspeicheldruese pankreas akute pankreatitis chronische pankreatitis oberbauchschmerz gürtelförmig guertelfoermig rücken ausstrahlung lipase amylase gallensteine gallenstein biliär alkohol rauchen triglyzeride blutfette kalzium ercp gallenblase entfernen cholezystektomie infusion nekrose pseudozyste verkalkung fettstuhl steatorrhoe durchfall gewichtsverlust verdauungsenzyme pankreasenzyme pankreatin enzyme kapseln elastase diabetes typ 3c pankreopriv bauchspeicheldrüsenkrebs',
    seiten: [
      {
        id: 'was',
        titel: 'Was ist das?',
        kurz: 'Die Krankheit',
        saetze: [
          'Die Bauchspeicheldrüse liegt quer im Oberbauch hinter dem Magen. Sie bildet Verdauungssaft, der Fett, Eiweiß und Stärke aus dem Essen zerlegt.',
          'Der Saft fließt durch einen Gang in den Zwölffingerdarm. Erst dort werden seine Enzyme scharf geschaltet.',
          'Außerdem bildet die Drüse Insulin, das den Blutzucker regelt.',
          'Bei einer Entzündung werden die Enzyme schon in der Drüse aktiv und greifen das eigene Gewebe an. Das kann plötzlich geschehen (akut) oder über Jahre immer wieder (chronisch).',
        ],
      },
      {
        id: 'akut',
        titel: 'Die akute Entzündung',
        kurz: 'Akut',
        bild: 'pankreatitis-schmerz',
        saetze: [
          'Typisch sind plötzliche, heftige Schmerzen im Oberbauch. Oft ziehen sie wie ein Gürtel nach beiden Seiten und in den Rücken.',
          'Dazu kommen Übelkeit und Erbrechen, häufig ein geblähter Bauch, Fieber und ein schwacher Kreislauf.',
          'Eine akute Entzündung gehört immer ins Krankenhaus. Dort zeigen ein Blutwert, die Lipase, und der Ultraschall, was los ist.',
          'Bei etwa 8 von 10 Betroffenen ist sie nach rund einer Woche überstanden. Bei den übrigen verläuft sie schwer, mit Folgen an anderen Organen und langer Genesung.',
        ],
      },
      {
        id: 'ursachen',
        titel: 'Ursachen',
        kurz: 'Ursachen',
        bild: 'pankreatitis-ursachen',
        saetze: [
          'Am häufigsten sind Gallensteine der Auslöser. Gallengang und Bauchspeicheldrüsengang münden gemeinsam in den Darm; klemmt dort ein Stein, staut sich der Verdauungssaft zurück.',
          'An zweiter Stelle steht Alkohol, vor allem regelmäßig und in größeren Mengen. Rauchen erhöht das Risiko zusätzlich.',
          'Seltener stecken sehr hohe Blutfette, zu viel Kalzium im Blut, bestimmte Medikamente oder Virusinfekte dahinter.',
          'Bei bis zu einem von zehn Betroffenen findet sich keine Ursache.',
        ],
      },
      {
        id: 'behandlung',
        titel: 'So wird behandelt',
        kurz: 'Behandlung',
        bild: 'pankreatitis-behandlung',
        saetze: [
          'Im Krankenhaus bekommen Sie reichlich Flüssigkeit über die Vene und wirksame Schmerzmittel. Herz, Lunge und Nieren werden überwacht.',
          'Lange hungern müssen Sie nicht mehr. Bei leichtem Verlauf dürfen Sie wieder essen, sobald Schmerzen und Übelkeit nachlassen, oft nach wenigen Tagen.',
          'Steckt ein Gallenstein im Gang, wird er bei einer Spiegelung über den Mund entfernt. Später wird die Gallenblase herausgenommen, bei leichtem Verlauf meist noch im selben Aufenthalt, damit es keinen Rückfall gibt.',
          'War Alkohol der Auslöser, ist der vollständige Verzicht die wichtigste Behandlung. Wir helfen Ihnen dabei.',
        ],
      },
      {
        id: 'chronisch',
        titel: 'Die chronische Entzündung',
        kurz: 'Chronisch',
        bild: 'pankreatitis-chronisch',
        saetze: [
          'Nach vielen Schüben vernarbt und verkalkt die Drüse. Die häufigste Ursache ist langjähriger Alkoholkonsum, Rauchen beschleunigt den Verlauf.',
          'Typisch sind wiederkehrende Schmerzen im Oberbauch, oft nach dem Essen.',
          'Fehlen die Enzyme, wird Fett nicht mehr verdaut: Der Stuhl wird hell, fettig und übelriechend, und Sie nehmen ab. Fehlt das Insulin, entsteht Diabetes.',
          'Wir ersetzen die Enzyme mit Kapseln zu den Mahlzeiten, behandeln Schmerzen und Blutzucker und kontrollieren Gewicht und Vitamine. Das Risiko für Bauchspeicheldrüsenkrebs ist erhöht, deshalb sehen wir Sie regelmäßig.',
        ],
      },
      {
        id: 'selbst',
        titel: 'Das können Sie selbst tun',
        kurz: 'Selbst tun',
        bild: 'pankreatitis-selbst',
        saetze: [
          'Trinken Sie keinen Alkohol mehr, auch nicht in kleinen Mengen. Hören Sie mit dem Rauchen auf.',
          'Essen Sie lieber mehrere kleine Mahlzeiten als wenige große.',
          'Nehmen Sie die Enzymkapseln zum Essen ein, zu jeder Mahlzeit und jedem Imbiss mit Fett. Lange vor oder nach dem Essen wirken sie kaum.',
        ],
      },
    ],
    warnung:
      'Plötzliche, heftige Schmerzen im Oberbauch, die in den Rücken ziehen, mit Erbrechen oder Fieber: sofort ins Krankenhaus oder 112. Bitte auch melden bei gelber Haut, fettigem Stuhl, ungewolltem Gewichtsverlust oder starkem Durst.',
  },
  {
    id: 'nierenbeckenentzuendung',
    name: 'Nierenbeckenentzündung',
    zusatz: 'Pyelonephritis',
    gebiet: 'bauch',
    suche:
      'nierenbeckenentzündung nierenbeckenentzuendung pyelonephritis nierenentzündung nierenentzuendung niere nierenbecken obere harnwegsinfektion harnwegsinfekt aufsteigend flankenschmerz flanke rückenschmerz seitlich nierenlager klopfschmerz fieber schüttelfrost schuettelfrost übelkeit erbrechen blasenentzündung zystitis brennen wasserlassen bakterien escherichia coli e coli urinkultur urin kultur antibiogramm antibiotikum antibiotika ciprofloxacin levofloxacin cefpodoxim ceftriaxon harnstau nierenstein urosepsis blutvergiftung sepsis schwangerschaft diabetes katheter',
    was: [
      'Bei einer Nierenbeckenentzündung sind Bakterien aus der Blase bis in die Niere aufgestiegen. Entzündet sind das Nierenbecken, in dem sich der Urin sammelt, und das Nierengewebe daneben.',
      'Typisch sind Fieber über 38 Grad, oft mit Schüttelfrost, und Schmerzen in der Flanke, meist auf einer Seite. Das Klopfen auf die Nierengegend tut weh.',
      'Sie fühlen sich richtig krank, manchen ist übel. Oft ging ein Brennen beim Wasserlassen mit häufigem Harndrang voraus, aber nicht immer.',
      'Die Entzündung ist ernster als eine Blasenentzündung. Rechtzeitig behandelt, heilt sie in der Regel ohne Folgen aus.',
    ],
    ursachen: [
      'Die Bakterien stammen meist aus dem eigenen Darm. Sie gelangen über die Harnröhre in die Blase und von dort durch den Harnleiter hinauf zur Niere.',
      'Frauen trifft es häufiger, weil ihre Harnröhre kurz ist.',
      'Das Risiko steigt, wenn der Urin nicht frei abfließt, etwa bei Nierensteinen oder vergrößerter Prostata. Auch Schwangerschaft, Diabetes und ein Blasenkatheter begünstigen die Entzündung.',
      'Unbehandelt können die Bakterien ins Blut übertreten und eine Blutvergiftung auslösen. Auch ein Eiterherd oder ein bleibender Schaden an der Niere ist möglich.',
    ],
    behandlung: [
      'Wir untersuchen Ihren Urin und legen eine Kultur an. Sie zeigt nach wenigen Tagen, welches Bakterium es ist und welches Antibiotikum sicher wirkt.',
      'Mit dem Ultraschall prüfen wir, ob sich Urin in der Niere staut. Je nach Befund nehmen wir auch Blut ab.',
      'Sie bekommen sofort ein Antibiotikum, meist als Tabletten für 5 bis 10 Tage, bei Männern oft länger. Nach zwei bis drei Tagen sollte es Ihnen deutlich besser gehen.',
      'Bei starkem Erbrechen, schwachem Kreislauf, einem Harnstau oder in der Schwangerschaft wird im Krankenhaus behandelt, zunächst mit Antibiotika über die Vene.',
    ],
    selbst: [
      'Nehmen Sie das Antibiotikum so lange ein wie verordnet, auch wenn es Ihnen schon nach zwei Tagen besser geht.',
      'Schonen Sie sich, solange Sie Fieber haben. Trinken Sie reichlich, wenn Herz und Nieren das erlauben.',
      'Messen Sie Fieber und fragen Sie uns, welches Mittel gegen Schmerzen und Fieber für Sie passt.',
      'Später beugen Sie vor wie bei der Blasenentzündung: genug trinken, die Blase regelmäßig leeren und Blasenbeschwerden früh zeigen.',
    ],
    bilder: {
      ursachen: 'nierenbeckenentzuendung-ursachen',
      behandlung: 'nierenbeckenentzuendung-behandlung',
    },
    warnung:
      'Bitte sofort melden, wenn das Fieber nach zwei bis drei Tagen nicht sinkt, Sie die Tabletten erbrechen oder die Schmerzen zunehmen. Bei Verwirrtheit, Herzrasen, Atemnot, sehr niedrigem Blutdruck oder kaum noch Urin: 112. In der Schwangerschaft immer am selben Tag kommen.',
  },
];
