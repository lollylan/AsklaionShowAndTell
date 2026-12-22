// Querverweise zwischen den Modulen („Passt dazu“ in der Steuerung).
//
// Jede Zeile ist eine Gruppe von Einträgen, die zusammengehören; wer einen davon zeigt,
// bekommt die anderen angeboten. Ein Eintrag heißt „modul:id“, so wie in den Daten des
// Moduls. Schlüssel, die es (noch) nicht gibt, werden übergangen und in der Konsole gemeldet.

import { findeFundstelle, stammVon, type Fundstelle } from './verzeichnis';
import { istModulAn } from './zuschaltung';

const A = 'aufklaerungen:';
const M = 'medikamente:';
const K = 'anatomie:';
const W = 'werte:';
const I = 'impfungen:';
const V = 'vorsorge:';
const P = 'ablaeufe:';
const O = 'orthopaedie:';
const T = 'testungen:';

const GRUPPEN: string[][] = [
  // Testungen
  [T + 'phq9', A + 'depression'],
  [T + 'uhrentest', A + 'demenz'],
  [T + 'farbsehen', T + 'sehschaerfe', T + 'amsler'],

  // Herz und Gefäße
  [A + 'bluthochdruck', W + 'blutdruck', M + 'ramipril', M + 'candesartan', M + 'amlodipin', M + 'hct', A + 'langzeitmessung'],
  [A + 'khk', K + 'herz', M + 'ass', M + 'atorvastatin', M + 'bisoprolol', A + 'ekg', W + 'ldl', P + 'dmp'],
  [A + 'vorhofflimmern', K + 'herz', M + 'apixaban', M + 'rivaroxaban', M + 'edoxaban', M + 'bisoprolol', A + 'ekg', A + 'langzeitmessung'],
  [A + 'herzschwaeche', K + 'herz', M + 'empagliflozin', M + 'torasemid', M + 'ramipril', M + 'bisoprolol', A + 'geschwollene-beine', A + 'luftnot'],
  [A + 'schlaganfall', K + 'gehirn', A + 'vorhofflimmern', A + 'bluthochdruck', M + 'ass', M + 'clopidogrel', P + 'notfall'],
  [A + 'karotisstenose', A + 'schlaganfall', A + 'cholesterin', A + 'ultraschall', M + 'ass', M + 'clopidogrel', M + 'atorvastatin', W + 'ldl', A + 'rauchstopp'],
  [A + 'cholesterin', W + 'ldl', M + 'atorvastatin', M + 'simvastatin', A + 'blutwerte'],
  [A + 'thrombose', A + 'krampfadern', A + 'geschwollene-beine', M + 'apixaban', M + 'rivaroxaban'],
  [A + 'pavk', M + 'ass', M + 'clopidogrel', M + 'atorvastatin', A + 'rauchstopp'],

  // Stoffwechsel
  [A + 'diabetes-typ-2', W + 'hba1c', W + 'nuechternzucker', M + 'metformin', M + 'empagliflozin', M + 'sitagliptin', M + 'semaglutid', M + 'insulin-glargin', P + 'dmp', A + 'blutzucker-messen', A + 'insulin-spritzen'],
  [A + 'adipositas', W + 'bmi', M + 'semaglutid', M + 'wegovy-tablette', A + 'fettleber', A + 'schlafapnoe'],
  [A + 'schilddruesenunterfunktion', A + 'hashimoto', A + 'schilddruesenknoten', W + 'tsh', M + 'l-thyroxin', A + 'ultraschall'],
  [A + 'gicht', M + 'allopurinol', K + 'fuss'],
  [A + 'eisenmangel', M + 'eisen', A + 'blutwerte', A + 'muedigkeit'],
  [A + 'osteoporose', M + 'alendronsaeure', M + 'vitamin-d', K + 'lws'],
  [A + 'nierenschwaeche', W + 'egfr', M + 'empagliflozin', A + 'blutwerte', K + 'bauchorgane'],
  [A + 'fettleber', A + 'blutwerte', A + 'ultraschall', K + 'bauchorgane'],

  // Lunge und Infekte
  [A + 'asthma', M + 'salbutamol', M + 'budesonid-formoterol', A + 'lungenfunktion', A + 'heuschnupfen', P + 'dmp'],
  [A + 'copd', M + 'tiotropium', M + 'salbutamol', A + 'lungenfunktion', A + 'rauchstopp', K + 'brustorgane', P + 'dmp'],
  [A + 'chronischer-husten', A + 'asthma', A + 'reflux', A + 'copd', M + 'ramipril'],
  [A + 'luftnot', A + 'herzschwaeche', A + 'copd', A + 'asthma', A + 'eisenmangel', A + 'lungenfunktion'],
  [A + 'erkaeltung', A + 'bronchitis', A + 'nasennebenhoehlen', A + 'halsschmerzen', M + 'ibuprofen', M + 'paracetamol'],
  [A + 'grippe-covid', I + 'grippe', I + 'covid-19', M + 'paracetamol'],
  [A + 'mittelohrentzuendung', K + 'ohr', M + 'ibuprofen', M + 'amoxicillin', A + 'heuschnupfen'],
  [A + 'halsschmerzen', M + 'ibuprofen', M + 'amoxicillin'],
  [A + 'zeckenstich', I + 'fsme', M + 'amoxicillin'],
  [A + 'harnwegsinfekt', M + 'fosfomycin', K + 'weiblich'],
  [A + 'guertelrose', I + 'guertelrose', M + 'pregabalin', K + 'dermatome'],
  [A + 'schlafapnoe', A + 'muedigkeit', A + 'adipositas'],

  // Bauch
  [A + 'reflux', M + 'pantoprazol', M + 'omeprazol', M + 'magaldrat', K + 'bauchorgane', A + 'gleithernie'],
  [A + 'gastritis', M + 'pantoprazol', M + 'omeprazol', M + 'magaldrat', M + 'ibuprofen', M + 'diclofenac', A + 'reflux', K + 'bauchorgane'],
  [A + 'gleithernie', A + 'reflux', M + 'pantoprazol', K + 'bauchorgane'],
  [A + 'hernie', K + 'bauchorgane', P + 'notfall'],
  [A + 'reizdarm', A + 'unvertraeglichkeiten', M + 'macrogol'],
  [A + 'gallensteine', A + 'ultraschall', K + 'bauchorgane'],
  [A + 'nierensteine', A + 'ultraschall', M + 'metamizol', M + 'tamsulosin'],

  // Zysten
  [A + 'zysten', A + 'leberzyste', A + 'nierenzyste', A + 'pankreaszyste', A + 'eierstockzyste', A + 'baker-zyste', A + 'ganglion', A + 'gruetzbeutel', A + 'brustzyste', A + 'schilddruesenzyste', A + 'hodenzyste', A + 'ultraschall'],
  [A + 'leberzyste', A + 'fettleber', A + 'blutwerte', K + 'bauchorgane'],
  [A + 'nierenzyste', A + 'nierenschwaeche', A + 'bluthochdruck', K + 'bauchorgane'],
  [A + 'pankreaszyste', K + 'bauchorgane', A + 'diabetes-typ-2'],
  [A + 'eierstockzyste', K + 'weiblich', K + 'becken', P + 'notfall'],
  [A + 'baker-zyste', A + 'arthrose', O + 'gonarthrose', A + 'thrombose', K + 'knie'],
  [A + 'ganglion', K + 'hand', O + 'karpaltunnel'],
  [A + 'schilddruesenzyste', A + 'schilddruesenknoten', W + 'tsh', A + 'ultraschall'],
  [A + 'hodenzyste', K + 'maennlich', P + 'notfall'],
  [A + 'prostatavergroesserung', M + 'tamsulosin', A + 'psa', K + 'maennlich', V + 'prostata'],
  [A + 'darmkrebsvorsorge', V + 'darmkrebs', K + 'bauchorgane'],
  [A + 'darmspiegelung', A + 'darmkrebsvorsorge', V + 'darmkrebs', A + 'haemorrhoiden', K + 'bauchorgane'],
  [A + 'magenspiegelung', A + 'gastritis', A + 'reflux', A + 'gleithernie', A + 'eisenmangel', K + 'bauchorgane'],
  [A + 'bronchoskopie', A + 'chronischer-husten', A + 'lungenentzuendung', A + 'lungenfunktion', A + 'rauchstopp'],

  // Bewegung
  [A + 'arthrose', K + 'knie', K + 'huefte', M + 'ibuprofen', M + 'diclofenac'],
  [A + 'rueckenschmerzen', K + 'lws', K + 'hws', K + 'dermatome', M + 'ibuprofen', M + 'metamizol', P + 'reha-antrag', O + 'bandscheibenvorfall', O + 'isg-syndrom'],

  // Orthopädie
  [O + 'plantarfasziitis', O + 'achillessehne', K + 'fuss', M + 'ibuprofen'],
  [O + 'hallux-valgus', K + 'fuss'],
  [O + 'gonarthrose', A + 'arthrose', K + 'knie', M + 'ibuprofen', M + 'diclofenac', W + 'bmi'],
  [O + 'coxarthrose', A + 'arthrose', K + 'huefte', M + 'ibuprofen', M + 'diclofenac'],
  [O + 'rhizarthrose', A + 'arthrose', K + 'hand', M + 'diclofenac'],
  [O + 'karpaltunnel', K + 'hand', K + 'hautnerven', A + 'polyneuropathie'],
  [O + 'rotatorenmanschette', O + 'frozen-shoulder', K + 'schulter', M + 'ibuprofen'],
  [O + 'tennisellenbogen', K + 'ellenbogen', M + 'diclofenac'],
  [O + 'bandscheibenvorfall', O + 'spinalkanalstenose', K + 'lws', K + 'dermatome', M + 'ibuprofen', M + 'metamizol'],
  [O + 'wirbelgleiten', O + 'spinalkanalstenose', O + 'bandscheibenvorfall', A + 'rueckenschmerzen', K + 'lws', M + 'ibuprofen'],
  [O + 'isg-syndrom', K + 'becken', A + 'rueckenschmerzen'],
  [O + 'hws-syndrom', K + 'hws', A + 'kopfschmerz', M + 'ibuprofen'],

  // Kopf, Nerven, Seele
  [A + 'depression', M + 'sertralin', M + 'citalopram', M + 'mirtazapin', A + 'muedigkeit', P + 'wiedereingliederung'],
  [A + 'angststoerung', M + 'sertralin', M + 'citalopram', A + 'luftnot'],
  [A + 'schlafstoerung', M + 'zopiclon', M + 'mirtazapin', A + 'muedigkeit', A + 'schlafapnoe'],
  [A + 'polyneuropathie', M + 'pregabalin', A + 'diabetes-typ-2', K + 'hautnerven'],
  [A + 'migraene', A + 'kopfschmerz', M + 'ibuprofen', M + 'propranolol', M + 'metoprolol'],
  [M + 'propranolol', M + 'metoprolol', M + 'bisoprolol', A + 'migraene', A + 'schilddruesenueberfunktion', A + 'angststoerung'],
  [A + 'autismus', A + 'adhs', A + 'angststoerung', A + 'schlafstoerung', A + 'pflegegrad', K + 'gehirn'],
  [A + 'adhs', A + 'depression', A + 'angststoerung', A + 'schlafstoerung', A + 'muedigkeit', A + 'alkohol'],
  [A + 'demenz', A + 'vergesslichkeit', K + 'gehirn', A + 'vorsorgevollmacht', A + 'pflegegrad'],
  [A + 'schwindel', K + 'ohr', A + 'bluthochdruck'],
  [A + 'vertebragener-schwindel', A + 'schwindel', A + 'lagerungsschwindel', K + 'hws', O + 'hws-syndrom'],
  [A + 'subduralhaematom', K + 'gehirn', A + 'vergesslichkeit', A + 'demenz', M + 'apixaban', M + 'ass', P + 'notfall'],
  [A + 'milzruptur', K + 'bauchorgane', A + 'ultraschall', P + 'notfall'],

  // Haut und After
  [A + 'fusspilz', A + 'diabetes-typ-2', K + 'fuss'],
  [A + 'melanom', V + 'hautkrebs'],
  [A + 'after-vergleich', A + 'haemorrhoiden', A + 'analvenenthrombose', A + 'analekzem', A + 'darmkrebsvorsorge'],
  [A + 'haemorrhoiden', A + 'analvenenthrombose', A + 'after-vergleich', M + 'macrogol', A + 'darmkrebsvorsorge'],
  [A + 'analvenenthrombose', A + 'haemorrhoiden', A + 'after-vergleich', M + 'ibuprofen'],
  [A + 'analekzem', A + 'haemorrhoiden', A + 'after-vergleich'],

  // Arbeit
  [A + 'wiedereingliederung', P + 'wiedereingliederung', P + 'reha-antrag', A + 'depression'],

  // Kur, Reha und Hilfsmittel
  [A + 'kur-oder-reha', A + 'kurantrag', P + 'reha-antrag', A + 'wiedereingliederung'],
  [A + 'kurantrag', A + 'kur-oder-reha', P + 'reha-antrag'],
  [A + 'tens', A + 'rueckenschmerzen', A + 'arthrose', O + 'gonarthrose', O + 'hws-syndrom', O + 'tennisellenbogen', P + 'hilfsmittel'],
  [A + 'iontophorese', P + 'hilfsmittel'],
  [A + 'kompression', A + 'krampfadern', A + 'thrombose', A + 'geschwollene-beine', P + 'hilfsmittel'],
  [A + 'inhalieren', A + 'asthma', A + 'copd', M + 'salbutamol', M + 'budesonid-formoterol', A + 'lungenfunktion'],
  [A + 'gehhilfen', A + 'arthrose', O + 'gonarthrose', O + 'coxarthrose', O + 'spinalkanalstenose', P + 'hilfsmittel'],
  [A + 'blutdruck-messen', A + 'bluthochdruck', W + 'blutdruck', A + 'langzeitmessung'],
  [P + 'hilfsmittel', A + 'kompression', A + 'gehhilfen', A + 'tens', A + 'iontophorese', A + 'bandagen', A + 'einlagen', A + 'inkontinenz'],
  [A + 'bandagen', O + 'karpaltunnel', O + 'gonarthrose', A + 'arthrose', P + 'hilfsmittel'],
  [A + 'einlagen', O + 'plantarfasziitis', O + 'hallux-valgus', A + 'diabetes-typ-2', A + 'polyneuropathie', K + 'fuss', P + 'hilfsmittel'],
  [A + 'inkontinenz', A + 'harnwegsinfekt', A + 'prostatavergroesserung', P + 'hilfsmittel'],
  [A + 'blutzucker-messen', A + 'insulin-spritzen', A + 'diabetes-typ-2', W + 'hba1c', W + 'nuechternzucker'],
  [A + 'insulin-spritzen', A + 'blutzucker-messen', A + 'diabetes-typ-2', M + 'insulin-glargin', P + 'dmp'],

  // Laborwerte im Einzelnen
  [A + 'leberwerte', A + 'blutwerte', A + 'fettleber', A + 'gallensteine', A + 'ultraschall', K + 'bauchorgane'],
  [A + 'nierenwerte', A + 'blutwerte', A + 'nierenschwaeche', W + 'egfr', M + 'ibuprofen', M + 'empagliflozin'],
  [A + 'blutfette', A + 'blutwerte', A + 'cholesterin', W + 'ldl', M + 'atorvastatin', M + 'simvastatin', A + 'khk'],

  // Vorsorgedokumente und Palliativ
  [A + 'patientenverfuegung', A + 'vorsorgevollmacht', A + 'palliativversorgung'],
  [A + 'palliativversorgung', A + 'symptomlinderung', A + 'pflegegrad', M + 'tilidin', M + 'metamizol'],

  // Neu am 17.11.2026: Herz und Kreislauf
  [A + 'ohnmacht', A + 'schwindel', A + 'bluthochdruck', A + 'ekg', A + 'langzeitmessung', A + 'kompression', K + 'herz'],
  [A + 'brustschmerz', A + 'khk', K + 'herz', K + 'brustorgane', M + 'ass', A + 'ekg', A + 'thrombose', A + 'reflux', A + 'angststoerung', A + 'luftnot', P + 'notfall'],
  [A + 'gerinnungshemmer', M + 'apixaban', M + 'rivaroxaban', M + 'edoxaban', M + 'phenprocoumon', M + 'ibuprofen', M + 'diclofenac', M + 'paracetamol', M + 'metamizol', M + 'pantoprazol', A + 'vorhofflimmern', A + 'thrombose', A + 'subduralhaematom'],

  // Neu: Stoffwechsel
  [A + 'praediabetes', A + 'diabetes-typ-2', W + 'hba1c', W + 'nuechternzucker', A + 'adipositas', W + 'bmi'],
  [A + 'diabetischer-fuss', A + 'diabetes-typ-2', A + 'polyneuropathie', A + 'pavk', A + 'einlagen', K + 'fuss', P + 'dmp', P + 'hilfsmittel'],
  [A + 'schilddruesenueberfunktion', A + 'schilddruesenknoten', A + 'schilddruesenunterfunktion', W + 'tsh', M + 'bisoprolol', A + 'vorhofflimmern', A + 'ultraschall'],
  [A + 'vitamin-d-mangel', M + 'vitamin-d', A + 'osteoporose', A + 'nierenschwaeche'],
  [A + 'vitamin-b12-mangel', M + 'metformin', M + 'pantoprazol', M + 'omeprazol', A + 'gastritis', A + 'polyneuropathie', A + 'vergesslichkeit', A + 'muedigkeit', A + 'blutwerte'],

  // Neu: Infekte
  [A + 'antibiotika', M + 'amoxicillin', M + 'cefuroxim', M + 'fosfomycin', A + 'halsschmerzen', A + 'bronchitis', A + 'harnwegsinfekt'],
  [A + 'lungenentzuendung', K + 'brustorgane', M + 'amoxicillin', I + 'pneumokokken', I + 'grippe', I + 'covid-19', I + 'rsv', A + 'bronchitis', A + 'antibiotika'],
  [A + 'bindehautentzuendung', A + 'heuschnupfen', A + 'erkaeltung'],
  [A + 'scharlach', A + 'halsschmerzen', M + 'amoxicillin', M + 'ibuprofen', M + 'paracetamol', A + 'antibiotika'],

  // Neu: Rheuma
  [A + 'rheumatoide-arthritis', K + 'hand', M + 'prednisolon', M + 'ibuprofen', M + 'pantoprazol', A + 'rauchstopp', A + 'arthrose', A + 'osteoporose'],
  [A + 'polymyalgia-rheumatica', M + 'prednisolon', M + 'vitamin-d', M + 'alendronsaeure', A + 'osteoporose', K + 'huefte', A + 'kopfschmerz'],
  [A + 'fibromyalgie', A + 'schlafstoerung', A + 'muedigkeit', A + 'depression', A + 'rueckenschmerzen', A + 'tens'],

  // Neu: Seele und Älter werden
  [A + 'burnout', A + 'depression', A + 'muedigkeit', A + 'schlafstoerung', M + 'sertralin', P + 'wiedereingliederung'],
  [A + 'alkohol', A + 'fettleber', A + 'leberwerte', A + 'depression', A + 'schlafstoerung', A + 'rauchstopp'],
  [A + 'trauer', A + 'depression', A + 'schlafstoerung', M + 'mirtazapin', A + 'palliativversorgung'],
  [A + 'stuerze', O + 'uebung-einbeinstand', O + 'uebung-aufstehen-stuhl', A + 'osteoporose', A + 'gehhilfen', A + 'schwindel', A + 'viele-medikamente', M + 'vitamin-d', M + 'zopiclon'],
  [A + 'viele-medikamente', A + 'stuerze', A + 'nierenschwaeche', M + 'ibuprofen', M + 'zopiclon', A + 'demenz'],
  [A + 'schwerhoerigkeit', K + 'ohr', A + 'demenz', A + 'mittelohrentzuendung', A + 'schwindel'],

  // Neu: Haut
  [A + 'neurodermitis', A + 'heuschnupfen', A + 'asthma', A + 'kontaktekzem', M + 'prednisolon'],
  [A + 'schuppenflechte', A + 'rheumatoide-arthritis', A + 'bluthochdruck', A + 'adipositas', A + 'depression', A + 'rauchstopp'],
  [A + 'akne', A + 'rosazea'],
  [A + 'rosazea', A + 'akne'],
  [A + 'nesselsucht', A + 'heuschnupfen', M + 'prednisolon', M + 'ramipril', P + 'notfall'],
  [A + 'kontaktekzem', A + 'neurodermitis', M + 'prednisolon', K + 'hand'],
  [A + 'weisser-hautkrebs', A + 'melanom', V + 'hautkrebs'],
  [A + 'gerstenkorn', A + 'lidknoten', A + 'hagelkorn', A + 'bindehautentzuendung', A + 'rosazea'],
  [A + 'hagelkorn', A + 'lidknoten', A + 'gerstenkorn', A + 'rosazea'],
  [A + 'altersflecken', A + 'melanom', A + 'weisser-hautkrebs', V + 'hautkrebs'],
  [A + 'vitaminwerte', A + 'vitamin-d-mangel', A + 'vitamin-b12-mangel', A + 'blutwerte', M + 'vitamin-d', A + 'osteoporose', M + 'metformin', A + 'polyneuropathie'],
  [A + 'warzen', A + 'fusspilz', A + 'diabetes-typ-2', K + 'fuss'],
  [A + 'balanitis', A + 'fusspilz', A + 'diabetes-typ-2', A + 'kontaktekzem', A + 'sti-test', A + 'genitalherpes', M + 'empagliflozin', K + 'maennlich'],
  [A + 'kraetze', A + 'kontaktekzem', A + 'neurodermitis', A + 'nesselsucht', K + 'hand'],
  [A + 'lippenherpes', A + 'guertelrose'],
  [A + 'wunden', I + 'tetanus', P + 'notfall', M + 'ibuprofen', M + 'paracetamol'],

  // Geschlechtskrankheiten
  [A + 'sti-test', A + 'chlamydien', A + 'tripper', A + 'syphilis', A + 'hiv', A + 'genitalherpes', A + 'feigwarzen', V + 'chlamydien'],
  [A + 'chlamydien', A + 'sti-test', A + 'tripper', V + 'chlamydien', A + 'antibiotika', K + 'weiblich', K + 'maennlich'],
  [A + 'tripper', A + 'sti-test', A + 'chlamydien', A + 'antibiotika', K + 'maennlich'],
  [A + 'syphilis', A + 'sti-test', A + 'hiv', A + 'antibiotika'],
  [A + 'hiv', A + 'sti-test', A + 'syphilis', I + 'hepatitis-b', V + 'hepatitis', P + 'notfall'],
  [A + 'genitalherpes', A + 'sti-test', A + 'lippenherpes'],
  [A + 'feigwarzen', A + 'sti-test', A + 'warzen', I + 'hpv', V + 'gebaermutterhals'],

  // Neu: Blase, Arbeit, Gesundheitswesen
  [A + 'erektionsstoerung', K + 'maennlich', A + 'khk', A + 'bluthochdruck', A + 'diabetes-typ-2', A + 'rauchstopp'],
  [A + 'harninkontinenz', A + 'inkontinenz', K + 'becken', K + 'weiblich', K + 'maennlich', A + 'prostatavergroesserung', A + 'harnwegsinfekt'],
  [A + 'krankschreibung', A + 'wiedereingliederung', P + 'wiedereingliederung'],
  [A + 'notruf-oder-bereitschaftsdienst', P + 'notfall', A + 'brustschmerz', A + 'schlaganfall', A + 'khk'],
  [A + 'ueberweisung', P + 'hausarztmodell'],
  [A + 'igel', A + 'psa', V + 'prostata'],

  // Neu am 18.12.2026: 27 Themen der Hausarztpraxis
  [A + 'verstopfung', A + 'reizdarm', A + 'haemorrhoiden', A + 'darmspiegelung', A + 'darmkrebsvorsorge', A + 'schilddruesenunterfunktion', M + 'macrogol', K + 'bauchorgane'],
  [A + 'divertikulitis', A + 'verstopfung', A + 'darmspiegelung', A + 'ultraschall', M + 'metamizol', M + 'paracetamol', K + 'bauchorgane'],
  [A + 'madenwuermer', A + 'analekzem', A + 'after-vergleich', A + 'kraetze'],
  [A + 'erysipel', A + 'fusspilz', A + 'wunden', A + 'geschwollene-beine', A + 'krampfadern', A + 'diabetes-typ-2', A + 'antibiotika', A + 'abszess', K + 'fuss'],
  [A + 'abszess', A + 'diabetes-typ-2', A + 'neurodermitis', A + 'antibiotika', A + 'wunden', K + 'gesicht'],
  [A + 'eingewachsener-zehennagel', A + 'diabetischer-fuss', A + 'fusspilz', A + 'diabetes-typ-2', K + 'fuss'],
  [A + 'kopflaeuse', A + 'kraetze', A + 'impetigo', K + 'kopf'],
  [A + 'impetigo', A + 'neurodermitis', A + 'scharlach', A + 'lippenherpes', A + 'antibiotika', K + 'gesicht'],
  [A + 'pfeiffersches-druesenfieber', A + 'halsschmerzen', A + 'milzruptur', A + 'muedigkeit', A + 'scharlach', M + 'ibuprofen', M + 'paracetamol', M + 'amoxicillin'],
  [A + 'scheidenpilz', A + 'balanitis', A + 'harnwegsinfekt', A + 'antibiotika', A + 'diabetes-typ-2', A + 'sti-test', K + 'weiblich'],
  [A + 'ohrenschmalz', A + 'schwerhoerigkeit', A + 'mittelohrentzuendung', A + 'tinnitus-hoersturz', K + 'ohr'],
  [A + 'tinnitus-hoersturz', K + 'ohr', A + 'schwerhoerigkeit', A + 'schwindel', A + 'schlaganfall', M + 'prednisolon'],
  [A + 'nasenbluten', A + 'gerinnungshemmer', A + 'bluthochdruck', W + 'blutdruck', M + 'ass', M + 'apixaban', M + 'rivaroxaban', M + 'phenprocoumon'],
  [A + 'restless-legs', A + 'eisenmangel', M + 'eisen', M + 'pregabalin', A + 'schlafstoerung', A + 'nierenschwaeche', A + 'polyneuropathie'],
  [A + 'wadenkraempfe', A + 'thrombose', A + 'polyneuropathie', A + 'nierenschwaeche', M + 'torasemid', M + 'hct', M + 'atorvastatin', M + 'simvastatin'],
  [A + 'fazialisparese', A + 'schlaganfall', A + 'zeckenstich', A + 'guertelrose', M + 'prednisolon', K + 'gesicht', K + 'nerven'],
  [A + 'parkinson', A + 'stuerze', A + 'viele-medikamente', A + 'schlafstoerung', A + 'depression', A + 'verstopfung', K + 'gehirn'],
  [A + 'epilepsie', A + 'ohnmacht', A + 'schlaganfall', K + 'gehirn', P + 'notfall'],
  [A + 'raynaud', A + 'rheumatoide-arthritis', A + 'rauchstopp', M + 'amlodipin', K + 'hand'],
  [A + 'schnellender-finger', K + 'hand', O + 'karpaltunnel', A + 'diabetes-typ-2', A + 'rheumatoide-arthritis', A + 'dupuytren', M + 'prednisolon'],
  [A + 'dupuytren', K + 'hand', A + 'schnellender-finger', A + 'ganglion', O + 'rhizarthrose', A + 'rauchstopp', A + 'alkohol', A + 'diabetes-typ-2'],
  [A + 'schleimbeutelentzuendung', K + 'ellenbogen', K + 'knie', K + 'huefte', M + 'ibuprofen', M + 'diclofenac', A + 'gicht', A + 'rheumatoide-arthritis', O + 'tennisellenbogen', O + 'coxarthrose', A + 'arthrose', A + 'baker-zyste'],
  [A + 'extrasystolen', K + 'herz', A + 'ekg', A + 'langzeitmessung', A + 'vorhofflimmern', A + 'schilddruesenueberfunktion', W + 'tsh', M + 'bisoprolol', M + 'metoprolol', A + 'blutwerte', A + 'angststoerung', A + 'ohnmacht', A + 'brustschmerz'],
  [A + 'long-covid', A + 'muedigkeit', A + 'grippe-covid', I + 'covid-19', A + 'wiedereingliederung', A + 'krankschreibung', A + 'kur-oder-reha', A + 'pflegegrad', A + 'depression', A + 'schlafstoerung'],
  [A + 'essstoerungen', A + 'depression', A + 'angststoerung', A + 'adipositas', W + 'bmi'],
  [A + 'ptbs', A + 'depression', A + 'angststoerung', A + 'schlafstoerung', A + 'alkohol', A + 'burnout', M + 'sertralin'],
  [A + 'insektenstich-allergie', A + 'nesselsucht', A + 'heuschnupfen', M + 'prednisolon', P + 'notfall'],

  // Neu am 18.12.2026, zweiter Teil: 26 weitere Themen der Hausarztpraxis
  [A + 'seborrhoisches-ekzem', A + 'schuppenflechte', A + 'rosazea', A + 'neurodermitis', A + 'kleiepilz', A + 'parkinson'],
  [A + 'kleiepilz', A + 'vitiligo', A + 'seborrhoisches-ekzem', A + 'fusspilz'],
  [A + 'vitiligo', A + 'hashimoto', A + 'schilddruesenunterfunktion', A + 'kleiepilz', W + 'tsh'],
  [A + 'nagelpilz', A + 'fusspilz', A + 'schuppenflechte', A + 'diabetischer-fuss', A + 'leberwerte', A + 'eingewachsener-zehennagel', K + 'fuss'],
  [A + 'hyperhidrose', A + 'iontophorese', A + 'schilddruesenueberfunktion', A + 'wechseljahre', P + 'hilfsmittel', K + 'hand'],
  [A + 'aphthen-mundgeruch', A + 'vitamin-b12-mangel', A + 'eisenmangel', M + 'eisen', A + 'unvertraeglichkeiten', A + 'ced', A + 'lippenherpes', A + 'reflux', A + 'rauchstopp'],
  [A + 'grauer-star', A + 'gruener-star', A + 'makuladegeneration', T + 'sehschaerfe', A + 'diabetes-typ-2', A + 'stuerze', M + 'prednisolon'],
  [A + 'gruener-star', A + 'grauer-star', T + 'sehschaerfe', A + 'igel', M + 'prednisolon', A + 'kopfschmerz'],
  [A + 'makuladegeneration', T + 'amsler', A + 'rauchstopp', A + 'grauer-star', A + 'gruener-star', T + 'sehschaerfe'],
  [A + 'trockenes-auge', A + 'bindehautentzuendung', A + 'rosazea', A + 'wechseljahre', A + 'hagelkorn', A + 'gerstenkorn', A + 'viele-medikamente'],
  [A + 'diabetes-typ-1', A + 'insulin-spritzen', A + 'blutzucker-messen', A + 'diabetes-typ-2', W + 'hba1c', M + 'insulin-glargin', P + 'dmp', A + 'hashimoto', A + 'zoeliakie-laktose'],
  [A + 'hepatitis', V + 'hepatitis', I + 'hepatitis-b', P + 'check-up', A + 'leberwerte', A + 'fettleber', A + 'alkohol', A + 'sti-test', A + 'hiv', K + 'bauchorgane'],
  [A + 'blutarmut', A + 'eisenmangel', A + 'vitamin-b12-mangel', M + 'eisen', A + 'blutwerte', A + 'nierenwerte', A + 'muedigkeit', A + 'magenspiegelung', A + 'darmspiegelung'],
  [A + 'panikattacken', A + 'angststoerung', M + 'sertralin', M + 'citalopram', A + 'ekg', A + 'schilddruesenueberfunktion', A + 'extrasystolen', A + 'brustschmerz', A + 'medikamentenabhaengigkeit'],
  [A + 'medikamentenabhaengigkeit', A + 'schlafstoerung', A + 'alkohol', A + 'stuerze', A + 'viele-medikamente', A + 'demenz', M + 'zopiclon', M + 'tilidin', M + 'pregabalin', A + 'kopfschmerz'],
  [A + 'kopfschmerz', A + 'migraene', A + 'medikamentenabhaengigkeit', M + 'ibuprofen', M + 'paracetamol'],
  [A + 'umknicken', K + 'fuss', A + 'bandagen', M + 'ibuprofen', M + 'diclofenac', A + 'thrombose', O + 'uebung-einbeinstand', O + 'uebung-fersen-heben-stufe', O + 'uebung-wade-dehnen-wand', O + 'uebung-zehen-greifen', O + 'achillessehne'],
  [A + 'ced', A + 'reizdarm', A + 'darmspiegelung', A + 'darmkrebsvorsorge', A + 'eisenmangel', A + 'rauchstopp', M + 'prednisolon', K + 'bauchorgane'],
  [A + 'zoeliakie-laktose', A + 'unvertraeglichkeiten', A + 'reizdarm', A + 'eisenmangel', A + 'magenspiegelung', A + 'osteoporose', A + 'hashimoto', A + 'diabetes-typ-1', K + 'bauchorgane'],
  [A + 'magengeschwuer', A + 'gastritis', A + 'magenspiegelung', A + 'reflux', M + 'pantoprazol', M + 'omeprazol', M + 'amoxicillin', M + 'ibuprofen', M + 'diclofenac', M + 'ass', K + 'bauchorgane'],
  [A + 'aortenstenose', K + 'herz', A + 'herzschwaeche', A + 'luftnot', A + 'brustschmerz', A + 'ohnmacht', A + 'ekg'],
  [A + 'bauchaortenaneurysma', V + 'bauchaorta', A + 'ultraschall', A + 'rauchstopp', A + 'bluthochdruck', M + 'ramipril', M + 'atorvastatin', P + 'notfall'],
  [A + 'lungenembolie', A + 'thrombose', A + 'gerinnungshemmer', A + 'luftnot', A + 'brustschmerz', A + 'kompression', M + 'apixaban', M + 'rivaroxaban', M + 'edoxaban', P + 'notfall'],
  [A + 'lipoedem-lymphoedem', A + 'geschwollene-beine', A + 'kompression', A + 'erysipel', A + 'adipositas', P + 'hilfsmittel'],
  [A + 'kinderkrankheiten', A + 'scharlach', A + 'impetigo', A + 'guertelrose', I + 'masern', I + 'windpocken', M + 'paracetamol', M + 'ibuprofen'],
  [A + 'nebenhoden-prostatitis', A + 'hodenzyste', A + 'harnwegsinfekt', A + 'prostatavergroesserung', A + 'chlamydien', A + 'tripper', A + 'sti-test', A + 'psa', M + 'tamsulosin', M + 'ibuprofen', K + 'maennlich', K + 'becken', P + 'notfall'],
  [A + 'regelschmerzen-endometriose', A + 'eierstockzyste', A + 'tens', A + 'chlamydien', M + 'ibuprofen', K + 'weiblich', K + 'becken'],

  // Neue Themen (22.12.2026)
  [A + 'fieber-erwachsene', A + 'grippe-covid', A + 'erkaeltung', A + 'harnwegsinfekt', A + 'lungenentzuendung', A + 'sepsis', M + 'paracetamol', M + 'ibuprofen'],
  [A + 'geschwollene-lymphknoten', A + 'pfeiffersches-druesenfieber', A + 'halsschmerzen', A + 'ultraschall', A + 'blutwerte', A + 'nachtschweiss', A + 'ungewollter-gewichtsverlust'],
  [A + 'nachtschweiss', A + 'wechseljahre', A + 'schilddruesenueberfunktion', A + 'schlafapnoe', A + 'reflux', A + 'tuberkulose', A + 'fieber-erwachsene'],
  [A + 'ungewollter-gewichtsverlust', A + 'schilddruesenueberfunktion', A + 'diabetes-typ-2', A + 'depression', A + 'demenz', A + 'blutwerte', A + 'ultraschall', W + 'bmi'],
  [A + 'blut-im-stuhl', A + 'haemorrhoiden', A + 'analfissur', A + 'divertikulitis', A + 'darmpolypen', A + 'magengeschwuer', A + 'ced', A + 'darmspiegelung', A + 'gerinnungshemmer', A + 'blutarmut'],
  [A + 'blut-im-urin', A + 'harnwegsinfekt', A + 'nierensteine', A + 'prostatavergroesserung', A + 'urintest', A + 'nierenwerte', A + 'ultraschall', A + 'gerinnungshemmer', W + 'egfr'],
  [A + 'darmpolypen', A + 'darmspiegelung', A + 'darmkrebsvorsorge', V + 'darmkrebs', A + 'blut-im-stuhl', A + 'rauchstopp', K + 'bauchorgane'],
  [A + 'analfissur', A + 'after-vergleich', A + 'haemorrhoiden', A + 'analvenenthrombose', A + 'verstopfung', M + 'macrogol', A + 'darmkrebsvorsorge'],
  [A + 'stuhlinkontinenz', A + 'harninkontinenz', A + 'inkontinenz', A + 'verstopfung', A + 'reizdarm', A + 'darmspiegelung', P + 'hilfsmittel', K + 'becken'],
  [A + 'leberzirrhose', A + 'fettleber', A + 'hepatitis', A + 'alkohol', A + 'leberwerte', A + 'ultraschall', A + 'magenspiegelung', A + 'haemochromatose', M + 'propranolol', M + 'torasemid', K + 'bauchorgane'],
  [A + 'haemochromatose', A + 'leberzirrhose', A + 'leberwerte', A + 'blutwerte', A + 'diabetes-typ-2', A + 'herzschwaeche', A + 'muedigkeit'],
  [A + 'mangelernaehrung-im-alter', A + 'stuerze', A + 'verstopfung', A + 'harnwegsinfekt', A + 'pflegegrad', A + 'viele-medikamente', A + 'delir'],
  [A + 'delir', A + 'demenz', A + 'vergesslichkeit', A + 'viele-medikamente', A + 'harnwegsinfekt', A + 'mangelernaehrung-im-alter', A + 'schwerhoerigkeit', P + 'notfall'],
  [A + 'hitzeschutz', A + 'mangelernaehrung-im-alter', A + 'herzschwaeche', A + 'nierenschwaeche', A + 'viele-medikamente', A + 'ohnmacht', A + 'delir', A + 'notruf-oder-bereitschaftsdienst'],
  [A + 'blinddarmentzuendung', A + 'divertikulitis', A + 'ultraschall', K + 'bauchorgane', P + 'notfall'],
  [A + 'leistenhernie', A + 'hernie', K + 'bauchorgane', P + 'notfall'],
  [A + 'pankreatitis', A + 'gallensteine', A + 'pankreaszyste', A + 'alkohol', A + 'alkoholabhaengigkeit', A + 'rauchstopp', A + 'diabetes-typ-2', K + 'bauchorgane'],
  [A + 'nierenbeckenentzuendung', A + 'harnwegsinfekt', A + 'nierensteine', A + 'urintest', A + 'antibiotika', A + 'ultraschall'],
  [A + 'verhuetung', A + 'thrombose', A + 'regelschmerzen-endometriose', A + 'pms'],
  [A + 'pms', A + 'regelschmerzen-endometriose', A + 'depression', T + 'phq9', M + 'ibuprofen', M + 'sertralin'],
  [A + 'pco-syndrom', A + 'eierstockzyste', A + 'adipositas', A + 'praediabetes', A + 'akne', A + 'haarausfall', M + 'metformin', W + 'hba1c', W + 'bmi'],
  [A + 'brustkrebs', A + 'brustzyste', A + 'lipoedem-lymphoedem', A + 'osteoporose', A + 'wechseljahre'],
  [A + 'meniskusschaden', O + 'gonarthrose', A + 'arthrose', A + 'baker-zyste', K + 'knie', A + 'roentgen-ct-mrt', A + 'bandagen', M + 'ibuprofen', M + 'diclofenac'],
  [A + 'sehnenscheidenentzuendung', K + 'hand', O + 'rhizarthrose', O + 'karpaltunnel', A + 'schnellender-finger', A + 'ganglion', M + 'ibuprofen', M + 'diclofenac'],
  [A + 'golferellenbogen', O + 'tennisellenbogen', K + 'ellenbogen', A + 'schleimbeutelentzuendung', M + 'diclofenac', M + 'ibuprofen'],
  [A + 'morton-neurom', A + 'einlagen', O + 'hallux-valgus', O + 'plantarfasziitis', K + 'fuss', A + 'polyneuropathie', A + 'diabetischer-fuss'],
  [A + 'juckreiz-trockene-haut', A + 'neurodermitis', A + 'kraetze', A + 'nesselsucht', A + 'schuppenflechte'],
  [A + 'offenes-bein', A + 'krampfadern', A + 'pavk', A + 'geschwollene-beine', A + 'thrombose', A + 'wunden', A + 'erysipel'],
  [A + 'dekubitus', A + 'wunden', A + 'inkontinenz', A + 'pflegegrad', A + 'diabetischer-fuss'],
  [A + 'roeschenflechte', A + 'hautpilz', A + 'schuppenflechte', A + 'neurodermitis'],
  [A + 'intertrigo', A + 'hautpilz', A + 'diabetes-typ-2', A + 'adipositas', A + 'inkontinenz'],
  [A + 'periorale-dermatitis', A + 'rosazea', A + 'akne', A + 'neurodermitis'],
  [A + 'acne-inversa', A + 'akne', A + 'abszess', A + 'rauchstopp', A + 'adipositas', A + 'steissbeinfistel'],
  [A + 'muttermale', A + 'melanom', A + 'weisser-hautkrebs'],
  [A + 'lipom', A + 'gruetzbeutel', A + 'abszess'],
  [A + 'huehnerauge', A + 'warzen', A + 'diabetischer-fuss'],
  [A + 'steissbeinfistel', A + 'abszess', A + 'acne-inversa'],
  [A + 'sonnenbrand', A + 'melanom', A + 'weisser-hautkrebs', A + 'nesselsucht', M + 'ibuprofen'],
  [A + 'insektenstiche', A + 'insektenstich-allergie', A + 'zeckenstich', A + 'kraetze', A + 'erysipel', A + 'nesselsucht'],
  [A + 'tierbiss', A + 'wunden', A + 'erysipel', A + 'abszess', A + 'antibiotika', I + 'tetanus', M + 'amoxicillin'],
  [A + 'herzinfarkt', A + 'khk', A + 'brustschmerz', K + 'herz', M + 'ass', M + 'atorvastatin', M + 'bisoprolol', W + 'ldl', A + 'rauchstopp', P + 'dmp', P + 'notfall'],
  [A + 'herzschrittmacher', K + 'herz', A + 'ekg', A + 'langzeitmessung', A + 'ohnmacht', A + 'vorhofflimmern'],
  [A + 'herzmuskelentzuendung', K + 'herz', A + 'ekg', A + 'herzschwaeche', A + 'erkaeltung', A + 'luftnot'],
  [A + 'keuchhusten', I + 'keuchhusten', I + 'tetanus', I + 'diphtherie', A + 'chronischer-husten', A + 'bronchitis', A + 'antibiotika'],
  [A + 'pseudokrupp', A + 'erkaeltung', A + 'kinderkrankheiten', M + 'prednisolon', P + 'notfall'],
  [A + 'heiserkeit', A + 'erkaeltung', A + 'reflux', A + 'rauchstopp', A + 'inhalieren', A + 'asthma'],
  [A + 'gehoergangsentzuendung', A + 'mittelohrentzuendung', A + 'ohrenschmalz', K + 'ohr', M + 'ibuprofen', M + 'paracetamol'],
  [A + 'norovirus', A + 'magen-darm-infekt', A + 'clostridien-durchfall', A + 'reisedurchfall', A + 'krankschreibung'],
  [A + 'clostridien-durchfall', A + 'antibiotika', A + 'norovirus', M + 'pantoprazol', A + 'blut-im-stuhl'],
  [A + 'mrsa', A + 'antibiotika', A + 'wunden', A + 'abszess', A + 'sepsis', A + 'offenes-bein'],
  [A + 'mundsoor', A + 'inhalieren', A + 'asthma', A + 'copd', A + 'antibiotika', A + 'diabetes-typ-2', A + 'aphthen-mundgeruch', M + 'budesonid-formoterol'],
  [A + 'tuberkulose', A + 'chronischer-husten', A + 'nachtschweiss', A + 'lungenentzuendung', A + 'hiv', A + 'antibiotika', K + 'brustorgane'],
  [A + 'sepsis', A + 'lungenentzuendung', A + 'harnwegsinfekt', A + 'nierenbeckenentzuendung', A + 'erysipel', A + 'abszess', A + 'wunden', A + 'delir', A + 'antibiotika', I + 'pneumokokken', I + 'grippe'],
  [A + 'pneumothorax', A + 'brustschmerz', A + 'luftnot', A + 'lungenembolie', A + 'copd', A + 'rauchstopp', K + 'brustorgane', P + 'notfall'],
  [A + 'lungenrundherd', A + 'rauchstopp', A + 'bronchoskopie', A + 'roentgen-ct-mrt', A + 'chronischer-husten', A + 'copd', K + 'brustorgane'],
  [A + 'sarkoidose', A + 'chronischer-husten', A + 'luftnot', A + 'lungenfunktion', A + 'bronchoskopie', A + 'muedigkeit', M + 'prednisolon', K + 'brustorgane'],
  [A + 'vorhautverengung', A + 'balanitis', A + 'diabetes-typ-2', K + 'maennlich'],
  [A + 'hodenschmerz', A + 'nebenhoden-prostatitis', A + 'hodenzyste', A + 'nierensteine', A + 'ultraschall', K + 'maennlich', P + 'notfall'],
  [A + 'testosteronmangel', A + 'erektionsstoerung', A + 'adipositas', A + 'diabetes-typ-2', A + 'muedigkeit', A + 'osteoporose', A + 'psa', K + 'maennlich'],
  [A + 'gehirnerschuetterung', A + 'subduralhaematom', A + 'kopfschmerz', A + 'schwindel', A + 'stuerze', A + 'gerinnungshemmer', K + 'gehirn', M + 'paracetamol'],
  [A + 'zittern', A + 'parkinson', A + 'schilddruesenueberfunktion', W + 'tsh', M + 'propranolol', A + 'alkoholabhaengigkeit', A + 'viele-medikamente', K + 'gehirn'],
  [A + 'multiple-sklerose', A + 'schlaganfall', A + 'polyneuropathie', A + 'harninkontinenz', A + 'rauchstopp', A + 'roentgen-ct-mrt', K + 'gehirn'],
  [A + 'trigeminusneuralgie', A + 'kieferschmerz-knirschen', A + 'kopfschmerz', A + 'multiple-sklerose', A + 'roentgen-ct-mrt', K + 'gesicht'],
  [A + 'reisedurchfall', A + 'magen-darm-infekt', A + 'reiseapotheke', A + 'antibiotika', M + 'metformin'],
  [A + 'reiseapotheke', A + 'reisedurchfall', A + 'reisethrombose', A + 'medikationsplan', A + 'viele-medikamente', A + 'sonnenbrand', A + 'insektenstiche', A + 'insulin-spritzen'],
  [A + 'reisethrombose', A + 'thrombose', A + 'kompression', A + 'krampfadern', A + 'gerinnungshemmer', A + 'lungenembolie', A + 'reiseapotheke'],
  [A + 'morbus-bechterew', O + 'isg-syndrom', A + 'rueckenschmerzen', K + 'lws', M + 'ibuprofen', M + 'pantoprazol', A + 'rauchstopp', A + 'osteoporose', A + 'ced', A + 'schuppenflechte'],
  [A + 'skoliose', A + 'rueckenschmerzen', K + 'bws', K + 'lws', O + 'spinalkanalstenose'],
  [A + 'rippenprellung', A + 'lungenentzuendung', A + 'pneumothorax', A + 'milzruptur', A + 'osteoporose', A + 'stuerze', K + 'brustkorb', M + 'ibuprofen', M + 'paracetamol'],
  [A + 'muskelfaserriss', A + 'umknicken', A + 'wadenkraempfe', A + 'thrombose', A + 'bandagen', M + 'ibuprofen', M + 'paracetamol'],
  [A + 'schnarchen', A + 'schlafapnoe', A + 'schlaflabor', A + 'adipositas'],
  [A + 'schlaflabor', A + 'schlafapnoe', A + 'muedigkeit', A + 'bluthochdruck'],
  [A + 'kieferschmerz-knirschen', A + 'kopfschmerz', A + 'tinnitus-hoersturz', A + 'schlafstoerung', A + 'reflux'],
  [A + 'koerperbeschwerden-ohne-befund', A + 'reizdarm', A + 'fibromyalgie', A + 'schwindel', A + 'muedigkeit', A + 'panikattacken', A + 'angststoerung', A + 'depression', A + 'schlafstoerung'],
  [A + 'alkoholabhaengigkeit', A + 'alkohol', A + 'fettleber', A + 'leberwerte', A + 'medikamentenabhaengigkeit', A + 'depression', A + 'suizidgedanken'],
  [A + 'suizidgedanken', A + 'depression', T + 'phq9', A + 'burnout', A + 'trauer', A + 'ptbs', A + 'schlafstoerung', A + 'alkoholabhaengigkeit', P + 'notfall'],
  [A + 'zwangsstoerung', A + 'angststoerung', A + 'depression', A + 'panikattacken', M + 'sertralin', M + 'citalopram', A + 'ueberweisung'],
  [A + 'bipolare-stoerung', A + 'depression', A + 'suizidgedanken', A + 'schlafstoerung', A + 'alkohol', A + 'blutwerte', A + 'nierenschwaeche', A + 'schilddruesenunterfunktion'],
  [A + 'psychose', A + 'bipolare-stoerung', A + 'suizidgedanken', A + 'delir', A + 'schlafstoerung', A + 'alkoholabhaengigkeit', A + 'adipositas', A + 'ekg', A + 'blutwerte', K + 'gehirn'],
  [A + 'krankengeld', A + 'krankschreibung', A + 'wiedereingliederung', A + 'erwerbsminderungsrente', P + 'wiedereingliederung', P + 'reha-antrag'],
  [A + 'erwerbsminderungsrente', A + 'krankengeld', A + 'schwerbehindertenausweis', A + 'kur-oder-reha', P + 'reha-antrag'],
  [A + 'schwerbehindertenausweis', A + 'pflegegrad', A + 'erwerbsminderungsrente', A + 'wiedereingliederung'],
  [A + 'arbeitsunfall', A + 'krankschreibung', A + 'schwerhoerigkeit'],
  [A + 'belastungs-ekg', A + 'ekg', A + 'khk', A + 'brustschmerz', A + 'langzeitmessung', K + 'herz'],
  [A + 'herzultraschall', A + 'ultraschall', A + 'herzschwaeche', A + 'vorhofflimmern', A + 'ekg', K + 'herz'],
  [A + 'roentgen-ct-mrt', A + 'ultraschall', A + 'nierenwerte', M + 'metformin', W + 'egfr', W + 'tsh'],
  [A + 'knochendichtemessung', A + 'osteoporose', A + 'stuerze', M + 'alendronsaeure', M + 'vitamin-d', M + 'prednisolon'],
  [A + 'urintest', A + 'harnwegsinfekt', A + 'nierenwerte', A + 'nierensteine', M + 'empagliflozin', M + 'fosfomycin'],
  [A + 'allergietest', A + 'heuschnupfen', A + 'kontaktekzem', A + 'nesselsucht', A + 'asthma'],
  [A + 'heilmittelverordnung', P + 'hilfsmittel', A + 'kur-oder-reha', A + 'lipoedem-lymphoedem'],
  [A + 'medikationsplan', A + 'viele-medikamente', A + 'e-rezept-und-epa', P + 'rezeptbestellung'],
  [A + 'e-rezept-und-epa', P + 'e-rezept', P + 'epa', P + 'rezeptbestellung', A + 'medikationsplan'],
  [A + 'dmp', P + 'dmp', A + 'diabetes-typ-2', A + 'diabetes-typ-1', A + 'khk', A + 'asthma', A + 'copd', A + 'osteoporose', A + 'rheumatoide-arthritis', A + 'brustkrebs'],
  [A + 'organspende', A + 'patientenverfuegung', A + 'vorsorgevollmacht'],

  // Abläufe
  [P + 'check-up', A + 'blutwerte', V + 'check-up', W + 'blutdruck', W + 'ldl'],
  [P + 'e-rezept', P + 'rezeptbestellung', P + 'epa'],
];

const verwandte = new Map<string, string[]>();
const unbekannt = new Set<string>();

for (const gruppe of GRUPPEN) {
  const gueltig = gruppe.filter((s) => {
    if (findeFundstelle(s)) return true;
    unbekannt.add(s);
    return false;
  });
  for (const s of gueltig) {
    const liste = verwandte.get(s) ?? [];
    for (const anderer of gueltig) {
      if (anderer !== s && !liste.includes(anderer)) liste.push(anderer);
    }
    verwandte.set(s, liste);
  }
}

if (import.meta.env.DEV && unbekannt.size > 0) {
  console.warn('Querverweise ohne Ziel (kern/verweise.ts):', [...unbekannt].join(', '));
}

/** Was zu einem Eintrag passt – höchstens `hoechstens` Stück, in der Reihenfolge der Gruppen. */
export function verwandteVon(schluessel: string | null, hoechstens = 8): Fundstelle[] {
  if (!schluessel) return [];
  return (verwandte.get(stammVon(schluessel)) ?? [])
    .map(findeFundstelle)
    .filter((f): f is Fundstelle => Boolean(f) && istModulAn(f!.modul.id))
    .slice(0, hoechstens);
}
