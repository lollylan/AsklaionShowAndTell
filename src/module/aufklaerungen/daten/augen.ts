import type { Krankheit } from './typen';

// Augenkrankheiten des Alters und des Alltags, alle mit den vier festen Seiten und je eigener
// Zeichnung (gemeinsame Formen in ../bilder/augen-teile.tsx). Behandelt wird beim Augenarzt; die
// Texte erklären, worauf es ankommt, wann es eilt und was Patientinnen und Patienten selbst tun.
//   - Grauer Star (Katarakt): getrübte Linse, Operation mit Kunstlinse, Verhalten danach.
//     Orientiert an den Patienteninformationen von DOG/BVA und gesund.bund.de.
//   - Grüner Star (Glaukom): Sehnervschaden meist durch zu hohen Augendruck, lange unbemerkt,
//     Früherkennung (Selbstzahlerleistung ab 40, bei Risiko Kassenleistung), Tropfen lebenslang,
//     akuter Glaukomanfall als Notfall. Orientiert an den Leitlinien/Stellungnahmen von DOG/BVA
//     zum Glaukom und an gesund.bund.de.
//   - Altersbedingte Makuladegeneration (AMD), trocken und feucht: Amsler-Gitter zu Hause,
//     Spritzen ins Auge (IVOM) bei der feuchten Form, Rauchstopp, Sehhilfen. Orientiert an den
//     Stellungnahmen von DOG/RG/BVA zur AMD und an gesund.bund.de.
//   - Trockenes Auge (Sicca-Syndrom): Tränenfilm, Ursachen, Tränenersatz ohne Konservierungsstoffe,
//     Lidrandpflege. Orientiert an der S3-Leitlinie Trockenes Auge (DOG/BVA, AWMF 045-019) bzw.
//     den Leitlinien von DOG/BVA und an gesund.bund.de.

export const AUGEN: Krankheit[] = [
  {
    id: 'grauer-star',
    name: 'Grauer Star',
    zusatz: 'Katarakt',
    gebiet: 'kopf',
    suche:
      'grauer star katarakt cataract linsentrübung linsentruebung linse trüb trueb altersstar augen auge sehen verschwommen nebel milchglas schleier blendung blenden nachtfahren autofahren nachts farben blass kontrast operation op kataraktoperation star-operation staroperation kunstlinse intraokularlinse iol linsenaustausch phakoemulsifikation ultraschall ambulant nachstar laser yag augenarzt augenärztin augenaerztin brille lesebrille multifokallinse diabetes kortison',
    was: [
      'Beim grauen Star trübt sich die Linse im Auge, die sonst klar ist wie Glas. Das Licht kommt nicht mehr scharf auf der Netzhaut an.',
      'Man sieht verschwommen, wie durch einen Schleier oder Milchglas. Farben wirken blasser, und helles Licht oder Scheinwerfer blenden stärker.',
      'Der graue Star kommt meist langsam über Jahre, oft an beiden Augen, aber nicht gleich stark.',
      'Er ist sehr häufig und gehört zum Älterwerden. Gut zu wissen: Er lässt sich mit einer Operation sehr gut behandeln.',
    ],
    ursachen: [
      'Die häufigste Ursache ist das Alter. Mit den Jahren verändert sich das Eiweiß in der Linse und sie wird trüb.',
      'Früher kommt er oft bei Diabetes, nach längerer Behandlung mit Kortison, bei Rauchen und viel Sonnenlicht ohne Schutz.',
      'Auch eine Verletzung oder Entzündung am Auge kann ihn auslösen. Selten ist er angeboren.',
      'Unbehandelt wird das Sehen immer schlechter. Lesen, Treppensteigen und vor allem Autofahren werden unsicher.',
    ],
    behandlung: [
      'Tropfen oder Tabletten helfen nicht. Die einzige Behandlung ist eine Operation: Die trübe Linse wird entfernt und durch eine klare Kunstlinse ersetzt.',
      'Operiert wird, wenn Sie das schlechte Sehen im Alltag stört, zum Beispiel beim Lesen oder Autofahren. Den Zeitpunkt besprechen Sie mit Ihrem Augenarzt.',
      'Die Operation ist meist ambulant und dauert etwa eine Viertelstunde. Das Auge wird mit Tropfen betäubt. Das zweite Auge kommt einige Tage oder Wochen später dran.',
      'Monate oder Jahre später kann die Hülle hinter der Kunstlinse trüb werden, der Nachstar. Ein kurzer Laser macht sie wieder klar.',
    ],
    selbst: [
      'Lassen Sie Ihre Augen untersuchen, wenn das Sehen schlechter wird oder Sie nachts stark geblendet werden.',
      'Nach der Operation: Tropfen genau nach Plan, das Auge nicht reiben, nachts die Schutzkappe tragen. Autofahren erst, wenn der Augenarzt es erlaubt.',
      'Die Kunstlinse ist meist auf die Ferne eingestellt. Oft brauchen Sie danach eine neue Brille, vor allem zum Lesen.',
      'Blutverdünner bitte nicht von selbst absetzen. Das klären wir vorher gemeinsam mit der Augenarztpraxis.',
    ],
    bilder: {
      ursachen: 'grauer-star-sicht',
      behandlung: 'grauer-star-op',
      selbst: 'grauer-star-danach',
    },
    warnung:
      'Nach der Operation sofort zum Augenarzt bei zunehmenden Schmerzen, stärkerer Rötung oder wenn das Sehen plötzlich wieder schlechter wird.',
  },
  {
    id: 'gruener-star',
    name: 'Grüner Star',
    zusatz: 'Glaukom',
    gebiet: 'kopf',
    suche:
      'grüner star gruener star glaukom glaucom offenwinkelglaukom engwinkelglaukom winkelblock glaukomanfall akuter glaukomanfall normaldruckglaukom augendruck augeninnendruck tonometrie tensio sehnerv papille gesichtsfeld gesichtsfeldausfall tunnelblick perimetrie augen auge kammerwasser vorsorge früherkennung frueherkennung igel selbstzahler augenarzt augentropfen latanoprost bimatoprost travoprost tafluprost timolol betablocker brimonidin dorzolamid brinzolamid laser slt trabekuloplastik operation trabekulektomie stent kopfschmerz übelkeit uebelkeit halos regenbogen lichthöfe lichthoefe hartes auge rotes auge',
    was: [
      'Beim grünen Star wird der Sehnerv geschädigt, die Leitung vom Auge zum Gehirn. Meist ist der Druck im Auge dafür zu hoch.',
      'Das Tückische: Man merkt lange nichts. Es tut nicht weh, und das Gesichtsfeld schwindet langsam von außen nach innen.',
      'Erst spät fällt es auf, etwa beim Autofahren oder wenn man öfter anstößt. Was verloren ist, kommt nicht zurück.',
      'Früh erkannt und behandelt, lässt sich das Sehen aber meist ein Leben lang gut erhalten.',
    ],
    ursachen: [
      'Im Auge wird ständig Kammerwasser gebildet und fließt wieder ab. Fließt es schlecht ab, steigt der Druck und drückt auf den Sehnerv.',
      'Das Risiko steigt mit dem Alter, wenn Eltern oder Geschwister einen grünen Star haben, bei starker Kurzsichtigkeit und bei langer Behandlung mit Kortison.',
      'Auch bei normalem Augendruck kann der Sehnerv leiden, etwa wenn er schlecht durchblutet ist.',
      'Selten verschließt sich der Abfluss plötzlich ganz. Dann steigt der Druck innerhalb von Stunden stark an: ein akuter Glaukomanfall und ein Notfall.',
    ],
    behandlung: [
      'Ziel ist ein Augendruck, bei dem der Sehnerv keinen weiteren Schaden nimmt. Meist reichen Augentropfen, jeden Tag und auf Dauer.',
      'Es gibt verschiedene Wirkstoffe, zum Beispiel Latanoprost oder Timolol. Oft sind es auch zwei Mittel zusammen.',
      'Reichen Tropfen nicht, hilft ein Laser am Abfluss oder eine Operation, die einen neuen Abfluss schafft.',
      'Der Augenarzt kontrolliert regelmäßig Augendruck, Sehnerv und Gesichtsfeld.',
    ],
    selbst: [
      'Tropfen Sie jeden Tag, auch ohne Beschwerden. Lassen Sie die Tropfen nicht weg, nur weil Sie nichts merken.',
      'Sagen Sie uns, welche Augentropfen Sie nehmen. Manche wirken auf Herz und Lunge, und manche Tabletten passen nicht zu jeder Form des grünen Stars.',
      'Die Früherkennung beim Augenarzt misst den Druck und schaut auf den Sehnerv. Ab 40 ist sie meist eine Selbstzahlerleistung, bei Risiko zahlt die Kasse.',
      'Haben Sie einen grünen Star, sollten sich auch Ihre Eltern, Geschwister und Kinder untersuchen lassen.',
    ],
    bilder: {
      ursachen: 'gruener-star-gesichtsfeld',
      behandlung: 'gruener-star-behandlung',
      selbst: 'gruener-star-selbst',
    },
    warnung:
      'Notfall: ein rotes, steinhartes, schmerzendes Auge mit Kopfschmerz, Übelkeit, verschwommenem Sehen und farbigen Ringen um Lichter. Sofort zum Augenarzt oder in die nächste Augenklinik, auch nachts und am Wochenende.',
  },
  {
    id: 'makuladegeneration',
    name: 'Makuladegeneration',
    zusatz: 'Altersbedingte Makuladegeneration, AMD',
    gebiet: 'kopf',
    suche:
      'makuladegeneration makula degeneration amd altersbedingte makuladegeneration trockene amd feuchte amd geografische atrophie drusen netzhaut netzhautmitte gelber fleck augen auge sehen mitte verschwommen verzerrt verbogene linien metamorphopsien skotom fleck lesen gesichter erkennen amsler gitter amsler-gitter ivom spritze ins auge intravitreale injektion anti-vegf vegf aflibercept ranibizumab bevacizumab faricimab augenarzt rauchen rauchstopp lutein zeaxanthin nahrungsergänzung nahrungsergaenzung lupe vergrößerung vergroesserung sehhilfe low vision sehbehinderung',
    was: [
      'Die Makula ist die Mitte der Netzhaut. Mit ihr sehen wir scharf: beim Lesen, beim Erkennen von Gesichtern, beim Einfädeln.',
      'Bei der Makuladegeneration geht diese Stelle im Alter langsam zugrunde. Die Mitte des Bildes wird verschwommen, grau oder verzerrt, gerade Linien wirken verbogen.',
      'Der Rand des Gesichtsfelds bleibt erhalten. Ganz blind wird man deshalb nicht, man kann sich weiter im Raum zurechtfinden.',
      'Es gibt eine trockene und eine feuchte Form. Die feuchte ist seltener, schreitet aber viel schneller fort.',
    ],
    ursachen: [
      'Bei der trockenen Form sammeln sich unter der Netzhaut Ablagerungen, und die Sinneszellen darüber gehen nach und nach zugrunde. Das dauert meist Jahre.',
      'Bei der feuchten Form wachsen neue, undichte Äderchen unter die Netzhaut. Flüssigkeit und Blut treten aus, das Sehen kann sich in Wochen verschlechtern.',
      'Das größte Risiko ist das Alter, meist beginnt sie nach dem fünfzigsten Lebensjahr. Auch die Familie spielt eine Rolle.',
      'Rauchen erhöht das Risiko deutlich. Das ist der wichtigste Punkt, den Sie selbst ändern können.',
    ],
    behandlung: [
      'Die trockene Form lässt sich bisher nicht heilen. In manchen Stufen empfiehlt der Augenarzt bestimmte Vitamine und Spurenelemente, die das Fortschreiten bremsen können.',
      'Bei der feuchten Form spritzt der Augenarzt ein Medikament direkt ins Auge, das die undichten Äderchen hemmt. Das Auge ist dabei betäubt, es dauert nur kurz.',
      'Die Spritzen müssen regelmäßig wiederholt werden, anfangs etwa monatlich, später oft in größeren Abständen und meist über Jahre.',
      'Lupen, Lesegeräte, gutes Licht und starke Kontraste helfen, im Alltag selbstständig zu bleiben. Dazu beraten Augenarzt und Optiker.',
    ],
    selbst: [
      'Prüfen Sie jedes Auge einzeln regelmäßig mit dem Amsler-Gitter. Verbogene Linien oder ein Fleck in der Mitte sind ein Warnzeichen.',
      'Hören Sie mit dem Rauchen auf. Dabei unterstützen wir Sie gern.',
      'Essen Sie viel grünes Gemüse, Obst und ab und zu Fisch. Nahrungsergänzung nur nach Rücksprache mit dem Augenarzt.',
      'Halten Sie die Termine für die Spritzen ein, auch wenn es gerade gut geht.',
    ],
    bilder: {
      ursachen: 'makuladegeneration-formen',
      behandlung: 'makuladegeneration-spritze',
      selbst: 'makuladegeneration-amsler',
    },
    warnung:
      'Sehen Sie plötzlich verzerrt, einen dunklen Fleck oder deutlich schlechter, gehen Sie innerhalb weniger Tage zum Augenarzt. Bei der feuchten Form zählt jede Woche.',
  },
  {
    id: 'trockenes-auge',
    name: 'Trockenes Auge',
    zusatz: 'Sicca-Syndrom',
    gebiet: 'kopf',
    suche:
      'trockenes auge trockene augen sicca sicca-syndrom keratokonjunktivitis sicca office-eye bildschirmarbeit benetzungsstörung benetzungsstoerung tränenfilm traenenfilm tränen traenen tränende augen traenende augen brennen jucken fremdkörpergefühl fremdkoerpergefuehl sandkorn müde augen muede augen rote augen lidrand lidranddrüsen meibom-drüsen meibomdrüsen blepharitis lidrandentzündung lidrandpflege lidhygiene warme kompresse tränenersatz traenenersatz künstliche tränen kuenstliche traenen hyaluronsäure hyaluronsaeure augentropfen ohne konservierungsmittel konservierungsstoffe gel augensalbe ciclosporin heizungsluft klimaanlage kontaktlinsen wechseljahre sjögren sjoegren rosazea medikamente augenarzt',
    was: [
      'Beim trockenen Auge ist der Tränenfilm gestört, der die Oberfläche des Auges schützt. Entweder gibt es zu wenig Tränen, oder sie verdunsten zu schnell.',
      'Typisch sind Brennen, Jucken, ein Gefühl wie Sand im Auge, rasch müde und gerötete Augen, oft am Abend schlimmer.',
      'Seltsam, aber häufig: Die Augen tränen stark. Das gereizte Auge bildet dann wässrige Tränen, die nicht richtig haften.',
      'Das trockene Auge ist sehr häufig und meist harmlos, kann aber sehr lästig sein.',
    ],
    ursachen: [
      'Bei Bildschirmarbeit blinzeln wir viel seltener. Heizungsluft, Klimaanlagen, Zugluft und Rauch trocknen die Augen zusätzlich aus.',
      'Am Lidrand sitzen kleine Drüsen, die eine Fettschicht auf den Tränenfilm legen. Sind sie verstopft, verdunstet das Wasser zu schnell. Das ist eine der häufigsten Ursachen.',
      'Mit dem Alter und in den Wechseljahren werden die Tränen weniger. Auch Kontaktlinsen und eine Augenoperation mit Laser spielen eine Rolle.',
      'Manche Medikamente machen trockene Augen, zum Beispiel Mittel gegen Allergie, manche Antidepressiva, Entwässerungs- und Blutdruckmittel. Selten steckt eine Rheumakrankheit dahinter.',
    ],
    behandlung: [
      'Grundlage sind Tränenersatzmittel, zum Beispiel mit Hyaluronsäure. Nehmen Sie Tropfen ohne Konservierungsstoffe, so oft Sie sie brauchen.',
      'Ein Gel oder eine Augensalbe zur Nacht schützt länger, macht aber kurz unscharf.',
      'Sind die Lidranddrüsen verstopft, hilft tägliche Lidrandpflege: einige Minuten Wärme, dann sanft zum Lidrand hin massieren.',
      'Reicht das nicht, verordnet der Augenarzt entzündungshemmende Tropfen. Wir prüfen auch, ob eines Ihrer Medikamente die Ursache sein kann.',
    ],
    selbst: [
      'Machen Sie am Bildschirm regelmäßig Pausen, schauen Sie in die Ferne und blinzeln Sie bewusst.',
      'Lüften Sie oft, befeuchten Sie die Raumluft und lassen Sie Gebläse im Auto nicht ins Gesicht blasen.',
      'Pflegen Sie die Lidränder jeden Tag mit Wärme, zum Beispiel mit einem warmen Waschlappen.',
      'Meiden Sie Rauch und tragen Sie Kontaktlinsen nicht zu lange.',
    ],
    bilder: {
      ursachen: 'trockenes-auge-ursachen',
      behandlung: 'trockenes-auge-lidrand',
      selbst: 'trockenes-auge-selbst',
    },
    warnung:
      'Bitte zum Augenarzt bei Schmerzen im Auge, schlechterem Sehen, starker Lichtscheu oder einem stark geröteten Auge.',
  },
];
