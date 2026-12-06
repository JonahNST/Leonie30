'use strict';
// ====================================================================================
//  ALLE TEXTE DES SPIELS
//  Jede Zeile ist [Sprecher, Text]. Sprecher: 'leon', 'jonah', 'meiser', 'info'
//  oder die ID einer Nebenfigur (z. B. 'mauer', 'zaun1', 'christian' ...).
//  Eine Zeile mit drittem Eintrag ['Antwort A', 'Antwort B'] zeigt eine Auswahl an.
// ====================================================================================

const GIFT = {
  dedication: 'An meinen alten und ältesten Freund:',   // steht ganz oben auf der Startseite
  title: 'LEVEL 30',
  subtitle: 'Ein 8-Bit-Abenteuer für Leon',
  from: 'Alles Gute, Leon.',                             // steht ganz unten auf der Startseite
};

// Level-Übersicht. Neue Level einfach hier ergänzen.
const LEVELS = [
  { n: 1, name: 'Grundschule Radenberg', sub: 'Die Grundschulzeit · 2007', ready: true },
  { n: 2, name: 'Gymnasium Wülfrath', sub: 'Die große Pause · 2011', ready: true },
  { n: 3, name: 'Universität Duisburg-Essen', sub: 'Bachelor, Master, PhD · 2014–2022', ready: true },
];

// Level 3 ist noch eine Baustelle: Nach dem Hörsaal (Riss im Türrahmen) erscheint der Hinweis TEXT3.baustelle,
// danach geht es zurück zur Level-Auswahl. Zum Freischalten auf false setzen.
// Zum Testen geht das ganze Level auch so: an die Adresse ?komplett anhängen (z. B. index.html?komplett).
const BAUSTELLE3 = true;

// Namen der Figuren. Sie stehen im Dialog und über den Köpfen, wenn Leon in der Nähe ist.
const NAMES = {
  leon: 'Leon', jonah: 'Jonah', meiser: 'Frau Meiser',
  tafel: 'Jenny Österreich', mauer: 'Robert', zaun1: 'Max', zaun2: 'Marc',
  christian: 'Christian', sebastian: 'Sebastian', kevin: 'Kevin', robin: 'Robin',
  faengerin: 'Elisa', vanessa: 'Vanessa', kim: 'Kim', annkathrin: 'Ann-Kathrin', maxine: 'Maxine', renee: 'Renee',
  fluechtling: 'Junge auf der Flucht', chor: 'Treppen-Chor', pingpong: 'Tischtennis-Ass', kletter: 'Kletter-König',
  // Level 2
  matthias: 'Matthias',
  rosenbleck: 'Herr Rosenbleck', commandeur: 'Frau Commandeur', sonnenschein: 'Herr Sonnenschein',
  dierrich: 'Frau Dierrich', lieberrich: 'Frau Lieberrich',
  lieber: 'Frau Lieber', toholt: 'Herr Toholt', zimmer: 'Frau Zimmer', szameitat: 'Herr Szameitat', mueschenich: 'Frau Müschenich',
  hermann: 'Hermann',
  lisa: 'Lisa', luisa: 'Luisa', wowo: 'Wowo', alina: 'Alina',
  lukas: 'Lukas', nico: 'Nico', tufan: 'Tufan', philipp: 'Philipp',
  kavita: 'Kavita', kavita1: 'Kavitas Freundin', kavita2: 'Kavitas Freundin', lara: 'Lara', schueler: 'Schüler',
  // Level 3
  kadir: 'Kadir', tom: 'Tom', sokolowski: 'Prof. Sokolowski-Tinten', elon: 'Elon Musk', betreuer: 'Laborbetreuer',
  tutor: 'O-Wochen-Tutorin', ersti: 'Ersti', orga: 'Beerpong-Orga', chefin: 'Die Chefin', kollegin: 'Ihre Kollegin',
  aufsicht: 'Klausuraufsicht', kruis: 'Prof. Kruis', wiggers: 'Prof. Wiggers', jonahOff: 'Jonah', leonOff: 'Leon',
};

const TEXT = {
  // ---------------------------------------------------------------- Level 1: Klassenzimmer
  intro: [
    ['info', 'Grundschule Radenberg, 2007.'],
    ['meiser', 'Leon? Huhu, Leon! Du träumst ja schon wieder.'],
    ['meiser', 'Es hat längst zur großen Pause geklingelt! Die anderen sind schon fast alle draußen.'],
    ['leon', 'Oh! Große Pause! Nichts wie raus auf den Schulhof!'],
    ['info', 'Steuerung: Mit den Pfeiltasten läufst du, mit SHIFT rennst du. Mit ENTER sprichst du mit Leuten oder untersuchst Dinge.'],
    ['info', 'Sammle alle Erinnerungen! Gelbe Ausrufezeichen zeigen dir, wo es etwas zu entdecken gibt. Mit TAB siehst du deine Liste.'],
  ],

  // Jonah liegt vor der Tür (nach Jonahs Vorgabe formuliert, gerne anpassen)
  jonah: [
    ['leon', 'Jonah?! Was machst du denn da auf dem Boden?'],
    ['jonah', 'Ich sollte vorhin in der Stunde rausgehen. Angeblich hab ich mich nicht benommen.'],
    ['jonah', 'Ich wollte aber nicht. Da hat Frau Meiser mich einfach an den Füßen zur Tür gezogen.'],
    ['jonah', 'Und seitdem lieg ich hier. Aus Prinzip.'],
    ['leon', 'Jonah, es ist große Pause! Draußen spielen schon alle.'],
    ['leon', 'Komm, steh auf! Hier drin auf dem Boden verpasst du doch alles.'],
    ['jonah', '... Na gut. Aber nur, weil Pause ist. Wir sehen uns draußen!'],
  ],
  jonahGone: [['leon', 'Und weg ist er. Typisch Jonah! Jetzt aber ab auf den Schulhof.']],

  meiserFirst: [
    ['meiser', 'Na, Leon? Ab mit dir in die Pause, frische Luft tut gut!'],
    ['meiser', 'Und wenn du nach der Pause wieder Hilfe bei den Aufgaben brauchst, kommst du einfach zu mir, ja?'],
    ['leon', 'Danke, Frau Meiser. Sie helfen mir echt immer!'],
    ['meiser', 'Dafür bin ich doch da. Ach, und bald ist ja Klassenfahrt! Ich weiß, ich weiß ... ihr wollt alle gaaanz lange aufbleiben.'],
    ['leon', 'Am besten die ganze Nacht!'],
    ['meiser', 'Wir werden sehen. Aber jetzt: raus mit dir!'],
  ],
  meiserJonah: [['meiser', 'Und nimm bitte Jonah mit raus. Der liegt immer noch vor der Tür und schmollt. Da stolpert noch jemand!']],
  meiserAgain: [['meiser', 'Na los, Leon, ab in die Pause! Danach haben wir Sport.'], ['leon', 'Sport! Mein Lieblingsfach!']],

  glassdoor: [
    ['leon', 'Eine kaputte Glastür ... die lehnt einfach so hier an der Wand.'],
    ['leon', 'Überall liegen noch kleine Scherben herum.'],
    ['leon', 'Wie ist die bloß hierher gekommen?'],
  ],
  glassdoorAgain: [['leon', 'Die kaputte Glastür. Irgendwer muss doch wissen, was da passiert ist ...']],

  desk: [['leon', 'Mein Platz! Und da liegt ja mein Blatt für das Abschiedsbuch der Klasse.']],
  deskAfter: [['leon', 'Das hab ich wirklich so geschrieben. Und irgendwie stimmt es bis heute!']],

  porsche: [['leon', 'Da liegt ein Bild auf dem Tisch. Ein Porsche! Unten rechts steht „Mehmet“.']],
  porscheAfter: [['leon', 'Mehmet und seine Autos. Das Ding sieht richtig schnell aus!']],
  aufsatz: [['info', 'Auf dem Tisch liegt ein Aufsatz. Oben steht ganz winzig: Özge.']],
  aufsatzAfter: [
    ['info', 'Die Schrift ist so mikroskopisch klein, dass man kaum ein einziges Wort entziffern kann.'],
    ['leon', 'Wie kann man nur so klein schreiben?! Özge passt da bestimmt drei Seiten auf eine.'],
  ],

  board: [['info', 'An der Tafel steht in Schönschrift: „Hausaufgaben: Mathebuch S. 42, Nr. 3 und 4“. Darunter hat jemand heimlich ein Fußballtor gemalt.']],
  timetable: [['leon', 'Der Stundenplan. Heute nach der Pause: SPORT! Mein absolutes Lieblingsfach.']],
  window: [['leon', 'Draußen auf dem Schulhof ist schon richtig was los!']],
  windowR: [['leon', 'Von hier sieht man die großen Bäume. Dahinten ist das Wäldchen vom Schulhof.']],
  sink: [['leon', 'Das Waschbecken. Hier wurden nach Kunst immer die Pinsel ausgewaschen. Und manchmal auch die Hände.']],
  coats: [['leon', 'Die Garderobe mit unseren Ranzen und Turnbeuteln. Meiner ist der mit den Reflektoren ... wie alle anderen auch.']],
  books: [
    ['info', 'Im Bücherregal stehen „Das Sams“, „Die Olchis“ und „Die drei ???“. Oben hängt ein Schild: ANTOLIN.'],
    ['leon', 'Antolin! Für jedes gelesene Buch gab es Punkte am Computer. Und daneben liegt das Spiel „Puschy“!'],
  ],
  cabinet: [['leon', 'Der Klassenschrank: Wasserfarben, Kleber, Scheren und Bastelpapier für mindestens zehn Jahre.']],
  beanbag: [['leon', 'Der Sitzsack in der Leseecke. Der begehrteste Platz der ganzen Klasse!']],
  bin: [['leon', 'Der Papierkorb. Ganz oben liegt ein zerknülltes Diktat. Lieber nicht genauer hinschauen.']],
  plant: [['leon', 'Die Klassenpflanze. Wer hat diese Woche eigentlich Blumendienst?']],
  milch: [
    ['info', 'Im Kasten stecken die Trinkpäckchen für die Pause: Vanille, Erdbeer und Schoko.'],
    ['info', 'Und ganz hinten in der Ecke: eine einzige normale Milch.'],
    ['leon', 'Welches Kind sucht sich denn bitte freiwillig die normale Milch aus?'],
  ],
  jenny: [
    ['tafel', 'Ich nutze die Pause zum Lernen! Ich rechne alle Aufgaben noch mal an der Tafel durch.'],
    ['leon', 'In der großen Pause? Echt jetzt?'],
    ['tafel', 'Na klar. Wer lernt, hat mehr vom Leben!'],
  ],
  doorBlocked: [['leon', 'Jonah liegt genau vor der Tür. Da komme ich nicht vorbei!']],

  // ---------------------------------------------------------------- Level 1: Schulhof
  yardArrive: [
    ['leon', 'Ah, frische Luft! Und überall ist schon was los.'],
    ['leon', 'Moment ... und wo ist eigentlich Jonah hin?'],
    ['info', 'Auf dem Schulhof warten sieben Erinnerungen auf dich. Halte Ausschau nach den gelben Ausrufezeichen!'],
  ],
  // Jonah wartet im Gebüsch, bis Leon alles andere auf dem Schulhof erlebt hat (Text von Jonah).
  jonahYard: [
    ['jonah', 'Leon! Du hast eben total super Fußball gespielt!'],
    ['jonah', 'Nächstes Mal will ich unbedingt mit dir zusammen spielen.'],
    ['jonah', 'Mit dir macht Spielen total Spaß! Wollen wir Freunde sein?'],
    ['jonah', 'Erstmal auf Probe. Schauen wir mal, wo das Ganze hingeht.'],
    ['leon', 'Auf Probe? Na gut ... abgemacht!'],
  ],
  jonahYardAgain: [['jonah', 'Freunde auf Probe! Nicht vergessen.']],
  whereJonah: [['leon', 'Fast alles erlebt ... aber wo steckt eigentlich Jonah? Der hat sich bestimmt irgendwo auf dem Schulhof versteckt!']],
  mauer: [
    ['mauer', 'Pssst, Leon! Komm mal her, ich verrat dir ein Geheimnis.'],
    ['mauer', 'Wenn du dir das Knie aufgeschlagen hast: einfach draufpinkeln! Dann heilt die Wunde viel schneller.'],
    ['leon', 'Waaas? Echt jetzt?'],
    ['mauer', 'Ganz sicher! Das hat mir mein Cousin erzählt. Und der ist schon in der fünften Klasse.'],
    ['leon', 'Ich glaube, ich nehme dann doch lieber ein Pflaster.'],
  ],
  mauerAgain: [['mauer', 'Merk dir das: draufpinkeln! Ärztlich geprüft. Also ... fast.']],
  zaun: [
    ['zaun1', 'Pssst! Nicht stören, wir machen gerade einen Wettkampf.'],
    ['zaun2', 'Wer länger auf dem Zaun sitzen bleibt, ohne dass der Schritt wehtut, hat gewonnen!'],
    ['zaun1', 'Ich sitz schon seit Anfang der Pause hier. Mir tut gar nix weh.'],
    ['zaun2', 'Mir auch nicht! ... Autsch. Ich meine: überhaupt nicht!'],
    ['zaun1', 'Willst du auch mitmachen, Leon?', ['Klar, ich bin dabei!', 'Lieber nicht ...']],
  ],
  zaunYes: [['leon', 'AUA! Okay, okay ... ihr habt gewonnen!'], ['zaun2', 'Hah! Drei Sekunden. Neuer Negativrekord!']],
  zaunNo: [['leon', 'Ich glaube, ich schaue euch lieber nur zu.'], ['zaun1', 'Feigling!'], ['zaun2', 'Ich find das klug ... autsch.']],
  zaunAgain: [['zaun1', 'Immer noch kein Schmerz!'], ['zaun2', 'Bei mir ... auch ... nicht ...']],
  stein: [
    ['leon', 'Der Steinkreis. Hier ist ja alles mit Flatterband abgesperrt.'],
    ['info', 'Auf dem Schild steht: „Betreten verboten! Wegen eines Vorfalls bis auf Weiteres gesperrt.“'],
    ['leon', 'Puh ... das riecht ja immer noch ganz schön streng hier!'],
    ['leon', 'Was auch immer da passiert ist – ich will es lieber gar nicht so genau wissen.'],
  ],
  steinAgain: [['leon', 'Nein. Da geh ich nicht rein. Der Geruch ist eindeutig.']],
  chor: [['chor', 'Leon! Sing mit! Eins, zwei, drei ...']],
  chorAfter: [['leon', 'Halli, Hallo! Das Lied krieg ich nie wieder aus dem Kopf.']],
  chorAgain: [['chor', 'Noch mal von vorne?', ['Ja, noch mal!', 'Später vielleicht']]],
  // Christian ruft Leon zum Mitspielen, sobald er den Fußballplatz betritt.
  fussball: [
    ['christian', 'Leon, endlich! Du spielst bei mir mit! Sebastian hält bei uns, Robin im anderen Tor, Kevin ist gegen uns.'],
    ['christian', 'Lauf einfach gegen den Ball, dann dribbelst du. Mit ENTER schießt du richtig fest. Hau ihn rein!'],
  ],
  goalFirst: [
    ['leon', 'TOOOOR! In der Pause Fußball spielen ist einfach das Beste!'],
    ['leon', 'Im Verein spiele ich ja Handball. Aber in der Pause gibt es nur eins: Fußball!'],
  ],
  fangen: [
    ['faengerin', 'Wir spielen „Mädchen fangen Jungs“! Und du bist ein Junge, Leon ...'],
    ['faengerin', 'Willst du mitspielen?', ['Fang mich doch!', 'Nee, lieber nicht']],
  ],
  fangenStart: [['faengerin', 'Ich zähl bis drei ... DREI! Lauf, Leon!']],
  fangenCaught: [['faengerin', 'Hab dich! Du bist gefangen! Hihi.'], ['leon', 'Na warte, nächstes Mal bin ich schneller!']],
  fangenEscaped: [['faengerin', 'Puh ... du bist echt schnell!'], ['leon', 'Tja, Sport ist eben mein Lieblingsfach!']],
  fangenNo: [['faengerin', 'Feigling! Hihi.']],
  fangenAgain: [['faengerin', 'Noch eine Runde?', ['Fang mich doch!', 'Nee, lieber nicht']]],
  maedchen: ['Ich krieg dich auch noch, Leon!', 'Hihi, lauf lieber weg!', 'Gleich hab ich einen!', 'Die Jungs sind sooo langsam!', 'Nicht stören, ich bin auf der Jagd!'],
  fliehen: [['fluechtling', 'Hilfe! Die Mädchen sind hinter mir her!']],
  tischtennis: [['pingpong', 'Wir spielen gerade bis elf. Danach machen wir Rundlauf, da kannst du mitmachen!']],
  kletterkind: [['kletter', 'Ich bin der König vom Klettergerüst! Von hier oben sieht man alles!']],
  klettern: [['leon', 'Das Klettergerüst mit den Ringen. Wer es bis ganz rüber schafft, ist der Held der Pause.']],
  basket: [['leon', 'Die Basketballkörbe. Viel zu hoch für uns – aber probiert haben wir es trotzdem.']],
  slideBottom: [['leon', 'Die Rutsche! Oben an der großen Treppe geht es los.']],
  unterfuehrung: [['leon', 'Die Unterführung. Da geht es zum Haupteingang – aber die Pause ist doch noch gar nicht vorbei!']],
  hopse: [['leon', 'Himmel und Hölle! Mal sehen, ob ich das noch kann ...']],
  hopseDone: [['leon', 'Himmel! Geschafft!']],
  dots: [['leon', 'Ein riesiges Mensch-ärgere-dich-nicht auf dem Boden. Die Spielfiguren sind wir selbst!']],
  tonne: [['leon', 'Eine Mülltonne. Riecht trotzdem besser als der Steinkreis.']],
  bank: [['leon', 'Eine Bank. Zum Hinsetzen ist die Pause viel zu kurz!']],
  baum: [['leon', 'Ein riesiger alter Baum. Der stand bestimmt schon hier, als Frau Meiser zur Schule ging.']],
  innenhof: [['leon', 'Der Innenhof. Vom Schulhof aus kommt man da gar nicht hin.']],

  // ---------------------------------------------------------------- Level 1: Ende
  pauseOver: [['info', 'GONG! Die große Pause ist vorbei.'], ['leon', 'Schon vorbei? Na gut ... zurück ins Klassenzimmer!']],
  backInClass: [['info', 'Sprich mit Frau Meiser, wenn du so weit bist.']],
  final: [
    ['meiser', 'Da bist du ja, Leon! Na, war es eine schöne Pause?'],
    ['leon', 'Die beste!'],
    ['meiser', 'Das freut mich. Ich habe übrigens schon etwas für dich vorbereitet ...'],
  ],
};

// Leons Blatt aus dem Abschiedsbuch der Grundschule.
const LETTER = {
  title: 'Meine Grundschulzeit',
  sub: 'Abschiedsbuch der Klasse 4',
  rows: [
    ['Mein Name:', 'Leon'],
    ['Mein Lieblingshobby:', 'Handball'],
    ['In der Pause spiele ich am liebsten:', 'Fußball'],
    ['Mein Lieblingsfach:', 'Sport'],
    ['Daran möchte ich mich gerne erinnern:', 'An Frau Meiser, weil sie mir immer viel geholfen hat. Und an die Klassenfahrt, weil man da so lange aufbleiben durfte!'],
  ],
};

// Özges Aufsatz (wird mikroskopisch klein angezeigt).
const AUFSATZ = {
  author: 'Özge',
  title: 'Mein schönstes Ferienerlebnis',
  text: 'In den Sommerferien sind wir mit der ganzen Familie ans Meer gefahren. Die Fahrt hat sehr lange gedauert, aber wir haben im Auto Lieder gesungen und Kekse gegessen. Am ersten Tag sind wir sofort an den Strand gegangen und ich habe eine riesige Sandburg mit vier Türmen und einem Wassergraben gebaut. Mein Bruder wollte sie kaputt machen, aber ich habe aufgepasst. Am Abend gab es Eis mit Schokoladensoße und bunten Streuseln. Am nächsten Tag haben wir Muscheln gesammelt, ganz viele weiße und eine rosa Muschel, die habe ich jetzt in meinem Zimmer. Wir sind auch mit einem Boot gefahren und ich habe einen Delfin gesehen, glaube ich jedenfalls. Es war ein bisschen wackelig und mir war fast schlecht. Am letzten Tag hat es geregnet und wir haben Karten gespielt und ich habe dreimal gewonnen. Das waren die schönsten Ferien von allen und ich freue mich schon auf nächstes Jahr. ',
};

// Das Radenberg-Lied im 4/4-Takt: [Silbe, Ton (MIDI), Länge in Achteln]. Eine leere Silbe ist eine Pause.
// Silben mit "-" am Ende werden zusammengeschrieben, Silben mit "~" bekommen einen sichtbaren Bindestrich.
// Rhythmus nach Jonah: jede Strophenzeile "kurz, kurz, lang" (je ein betonter Schlag),
// die "Halli, Hallo"-Rufe lang, die letzte Zeile sieben kurze Schläge. Die Tonhöhen sind ausgedacht.
const SONG = {
  title: 'Das Radenberg-Lied',
  bpm: 96, pickup: 1, barLen: 8,
  lines: [
    [['Wir', 67, 1], ['Ra-', 72, 1], ['den-', 72, 1], ['ber-', 74, 1], ['ger', 76, 1], ['Kin-', 77, 2], ['der,', 76, 1],
     ['wir', 74, 1], ['sind', 74, 1], ['ver-', 74, 1], ['gnügt', 76, 1], ['und', 74, 1], ['froh,', 71, 3]],
    [['wir', 67, 1], ['wün-', 72, 1], ['schen', 72, 1], ['nur', 76, 1], ['das', 77, 1], ['ei-', 81, 2], ['ne,', 77, 1],
     ['es', 76, 1], ['blie-', 76, 1], ['be', 76, 1], ['im-', 74, 1], ['mer', 74, 1], ['so!', 72, 3]],
    [['Hal-', 67, 1], ['li,', 72, 3], ['Hal-', 72, 1], ['lo,', 76, 3],
     ['Hal-', 74, 1], ['li,', 77, 3], ['Hal-', 76, 1], ['lo,', 74, 3]],
    [['Wir', 67, 1], ['Ra-', 72, 1], ['den-', 72, 1], ['ber-', 74, 1], ['ger', 76, 1], ['Kin-', 77, 1], ['der', 76, 0.5],
     ['wir', 74, 0.5], ['sind', 76, 2], ['fro~', 74, 2], ['ho~', 71, 2], ['hoh!', 72, 2], ['', 0, 2]],
  ],
  chords: ['C', 'G', 'F', 'C', 'C', 'G', 'C', 'C'],
};
SONG.notes = SONG.lines.flat();

// Das Zeugnis am Ende von Level 1. Die Noten passen sich an das an, was Leon im Spiel gemacht hat.
const ZEUGNIS = {
  school: 'Städtische Gemeinschaftsgrundschule Radenberg',
  year: 'Schuljahr 2006/2007',
  remark: 'Leon ist ein fröhlicher, sportlicher und hilfsbereiter Schüler, der in jeder Pause vollen Einsatz zeigt. Seine Lieblingsfächer: Sport und Pause.',
  next: 'Versetzt in: Level 2',
  sign: 'Meiser',
};

// ====================================================================================
//  LEVEL 2 – GYMNASIUM WÜLFRATH, 2011
//  Wie oben: [Sprecher, Text]. In Texten mit {…} setzt das Spiel Namen oder Zeiten ein.
// ====================================================================================
const TEXT2 = {
  // ---------------------------------------------------------------- Klassenzimmer
  intro: [
    ['info', 'Gymnasium Wülfrath, 2011. Große Pause.'],
    ['matthias', 'So, Leon. Große Pause. Und wir zwei sind heute als Streitschlichter eingeteilt.'],
    ['leon', 'Und was macht ein Streitschlichter, wenn sich keiner streitet?'],
    ['matthias', 'Hier drin sitzen und warten, bis einer kommt. Kommt aber nie einer.'],
    ['jonah', 'Doch! Ich!'],
    ['matthias', 'Jonah?! In der großen Pause darf doch kein Schüler im Gebäude sein!'],
    ['jonah', 'Pssst. Ich bin gar nicht hier.'],
    ['leon', 'Und jetzt? Was machen wir?'],
    ['matthias', 'Ich hab ’ne Münze dabei. Eine Runde Münz Münz?'],
    ['info', 'Pfeiltasten: laufen · SHIFT: rennen · ENTER: sprechen & benutzen · TAB: Erinnerungen.'],
    ['info', 'Setz dich zu Matthias und Jonah an den Tisch und sprich sie an.'],
  ],
  waitMuenz: [['matthias', 'Komm, setz dich! Die Münze liegt schon bereit.']],
  muenzStart: [
    ['matthias', 'Also: Einer dreht die Münze an. Der Nächste muss sie weiterdrehen, bevor sie umkippt.'],
    ['jonah', 'Und bei wem sie liegen bleibt, dem schnippen die anderen beiden die Münze gegen die Knöchel!'],
    ['info', 'Bist du dran, drück ENTER, solange die Münze im grünen Bereich trudelt. Zu früh bremst du sie, zu spät kippt sie um.'],
  ],
  // wer verliert (Leon, Matthias oder Jonah) und was er dazu sagt
  muenzLost: {
    leon: [['leon', 'Neeein! Meine Knöchel!']],
    matthias: [['matthias', 'Autsch! Nicht so fest!']],
    jonah: [['jonah', 'Aua! Das gibt Rache!']],
  },
  muenzEnd: [
    ['jonah', 'Aua. Ich spür meine Knöchel nicht mehr.'],
    ['matthias', 'Ich hab irgendwie keine Lust mehr.'],
    ['leon', 'Äh ... wieso ist der Tisch eigentlich so komisch rot?'],
    ['jonah', 'Das ist ... Farbe. Ganz bestimmt.'],
    ['matthias', 'Ich hab ’ne bessere Idee: Tischrennen!'],
    ['leon', 'Tischrennen?'],
    ['matthias', 'Jeder stellt sich auf einen eigenen Tisch und ruckelt ihn bis zur anderen Seite. Wer zuerst drüben ist, gewinnt!'],
    ['jonah', 'Leon fährt vor. Wir stoppen die Zeit!'],
  ],
  raceInfo: [['info', 'Drück abwechselnd ◀ und ▶, damit der Tisch nach vorne ruckelt. Zweimal dieselbe Taste bringt nichts!']],
  raceTime: 'Ziel! Leons Zeit: {t} Sekunden.',
  raceLeonDone: [
    ['jonah', 'Nicht schlecht! Die Zeit knacken wir trotzdem.'],
    ['matthias', 'Jetzt wir zwei, Jonah. Drei, zwei, eins ... los!'],
  ],
  // Tafel, Lehrerpult mit der vergessenen Strichliste, Uhr
  tafel: [['leon', 'Die Mathe-Aufgabe von letzter Stunde ... und daneben hat sich mal wieder jemand künstlerisch verewigt.']],
  strichliste: [['Oscar', 12], ['Jonah', 9], ['Philipp', 7], ['Matthias', 5], ['Leon', 4], ['Renee', -1], ['Jenny', -1]],
  liste: [
    ['leon', 'Die Strichliste fürs Hausaufgaben-Vergessen! Hat der Lehrer hier liegen lassen.'],
    ['leon', 'Oscar ganz oben, war ja klar. Und Renee und Jenny haben minus eins. Solche Streber.'],
  ],
  uhr: [['leon', 'Fünf nach halb zehn. Die große Pause hat gerade erst angefangen.']],
  // die Lehrerin, die ins Klassenzimmer kommt, sagt nur das hier:
  teacherSays: [['commandeur', '.....']],
  afterTeacher: [
    ['matthias', '...'],
    ['jonah', 'Okay. Die kommt gleich mit Verstärkung wieder.'],
    ['matthias', 'Nichts wie raus hier! Komm, Leon!'],
  ],
  lookAround: [
    ['leon', 'Ich komm gleich nach!'],
    ['info', 'Jonah und Matthias sind schon draußen. Du kannst dich noch umsehen – raus geht es durch die Tür oben links.'],
  ],
  // ---------------------------------------------------------------- Flucht durch das Schulgebäude
  split: [
    ['jonah', 'Wir sollten uns aufteilen. Dann kriegen die uns nicht alle auf einmal.'],
    ['matthias', 'Wir treffen uns draußen auf dem Schulhof!'],
    ['jonah', 'Viel Glück, Leon!'],
  ],
  fleeInfo: [
    ['leon', 'Da kommen sie schon. Mit Taschenlampen?!'],
    ['info', 'Flieh ins Erdgeschoss und raus auf den Schulhof! Bleib aus den Lichtkegeln der Lehrer.'],
    ['info', 'Zwei Wege führen nach unten: das enge Treppenhaus (oben links) oder die große Treppe (unten rechts).'],
    ['info', 'In den Verstecken (gestrichelt markiert) sieht dich keiner, solange du stillstehst.'],
  ],
  caught: {
    rosenbleck: 'STEHEN BLEIBEN, Freundchen!',
    commandeur: 'Hab ich dich! In der Pause hat hier drin keiner was verloren!',
    sonnenschein: 'Na, na, na ... wohin denn so eilig, junger Mann?',
    dierrich: 'Huch! Halt, stehen bleiben!',
    lieberrich: 'Leon? Raus mit dir, aber zack, zack!',
    lieber: 'Na warte, Bürschchen! Hiergeblieben!',
    toholt: 'Sooo. Und wo wollen wir hin?',
    zimmer: 'Erwischt! Ab nach draußen mit dir!',
    szameitat: 'Moment mal, Leon. Was machst du denn hier drin?',
    mueschenich: 'Leon! Du weißt genau, dass ihr in der Pause nicht im Gebäude sein dürft!',
  },
  caughtAgain: [['info', 'Erwischt! Noch mal von vorne ...']],
  easier: [['info', 'Die Batterien der Taschenlampen werden schwächer ... die Lichtkegel sind jetzt kürzer.']],
  enterTreppe: [['leon', 'Mist! Im Treppenhaus laufen Herr Sonnenschein und Frau Zimmer herum.']],
  enterEtage1: [['leon', 'Die erste Etage. Da hinten leuchtet Frau Lieberrich herum.']],
  enterAula: [['leon', 'Die Aula! Gleich hab ich’s geschafft ... wenn mich Frau Dierrich, Frau Lieber und Frau Müschenich nicht sehen.']],
  locked: [['leon', 'Abgeschlossen.']],
  loch: [['leon', 'Da ist ja immer noch das faustgroße Loch in der Wand.']],
  muelleimer: [['leon', 'Ein ziemlich großer Mülleimer ... Hier würde vermutlich eine Alina reinpassen.']],
  glaskasten: [['leon', 'Der Glaskasten mit der Bibliothek. In der Pause ist da natürlich keiner.']],
  klasseZu: [['leon', 'Da gehe ich jetzt bestimmt nicht wieder rein!']],
  piano: [['leon', 'Der Flügel in der Aula. Ganz kurz drauf rumklimpern? ... Lieber nicht.']],
  // ---------------------------------------------------------------- Schulhof
  outside: [['leon', 'Frische Luft! Geschafft!']],
  // ENTWURF – Jonah und Matthias erzählen von ihrer Flucht (gerne umschreiben)
  meetUp: [
    ['jonah', 'Leon! Da bist du ja!'],
    ['matthias', 'Und? Haben sie dich erwischt?'],
  ],
  leonRoute: {
    treppe: [['leon', 'Fast! Ich bin durchs enge Treppenhaus, direkt an Herrn Sonnenschein vorbei.']],
    gross: [['leon', 'Fast! Ich bin über die große Treppe, Frau Lieberrich hätte mich beinahe gehabt.']],
  },
  meetUp2: [
    ['jonah', 'Ich hab mich auf dem Klo versteckt, bis Herr Rosenbleck dreimal vorbeigelaufen ist.'],
    ['matthias', 'Und ich bin Frau Dierrich direkt in die Arme gelaufen. Hab gesagt, ich such meinen Turnbeutel. Hat sie geglaubt!'],
    ['jonah', 'Kommt, wir gehen zu den anderen. Die stehen bestimmt schon an unserem Kreis.'],
  ],
  kreisHint: [['jonah', 'Na los, Leon! Die anderen warten am Kreis.']],
  kreis: [
    ['lisa', 'Da seid ihr ja endlich!'],
    ['luisa', 'Wir haben gerade überlegt: Wir müssen unbedingt mal wieder alle zelten gehen!'],
    ['wowo', 'Ja! Und dann müssen wir Matze anhauen, dass er für uns Alkohol kaufen geht.'],
    ['alina', 'Der macht das bestimmt wieder.'],
    ['jonah', 'Fürs nächste Mal sollten wir vielleicht auch einen Dolmetscher zum Zelten mitbringen. Nur für den Fall ...'],
    ['lisa', 'Haha. Egal, kommt in den Kreis!'],
    ['info', 'Alle gehen im Takt leicht in die Knie und wieder hoch. Drück ENTER genau auf den Takt!'],
  ],
  kreisGood: [['lisa', 'Perfekt im Takt, Leon!'], ['wowo', 'So muss das!']],
  kreisOk: [['luisa', 'Na ja, fast im Takt.'], ['leon', 'Das war Absicht. Freestyle.']],
  kreisBad: [['alina', 'Leon, du bist ja voll aus dem Takt!'], ['leon', 'Ich wippe halt in meinem eigenen Rhythmus.']],
  kreisAfter: [
    ['matthias', 'Kommt, wir gehen zur Tischtennisplatte. Die anderen Jungs spielen bestimmt schon.'],
    ['jonah', 'Wir gehen schon mal vor. Komm einfach nach, Leon!'],
  ],
  kreisAgain: [['lisa', 'Noch mal wippen?', ['Klar!', 'Später']]],
  maedels: ['Zelten! Ich bring die Chips mit.', 'Hast du schon die neue Folge gesehen?', 'Wir gehen nach der Schule noch in die Stadt.', 'Psst, nicht so laut!'],
  // ---------------------------------------------------------------- Streichholz-Runde (vor dem Rundlauf)
  streichholzStart: [
    ['nico', 'Psst, Jungs! Guckt mal, was ich aus dem Chemieraum mitgenommen hab.'],
    ['info', 'Nico zieht ein paar Streichholzschachteln aus der Jackentasche.'],
    ['tufan', 'Sehr gut! Bevor wir Rundlauf spielen: Kreis bilden!'],
  ],
  streichholzRules: [
    ['info', 'Wer „Ich schmeiß eine Runde!“ ruft, zündet ein Streichholz an. Dann rennen alle in die Mitte und schnüffeln an den ersten Dämpfen.'],
    ['info', 'Drück ENTER, sobald jemand ruft – aber nicht zu früh!'],
  ],
  streichholzRuf: 'ICH SCHMEISS EINE RUNDE!',
  streichholzErster: 'Erster in der Mitte!',
  streichholzPlatz: 'Als {n}. in der Mitte.',
  streichholzSpaet: 'Zu spät – nur noch Rauch ...',
  streichholzEarly: 'Zu früh! Da brennt ja noch gar nichts.',
  streichholzEnd: [
    ['philipp', 'Herrlich. Nichts geht über den ersten Schwefel.'],
    ['matthias', 'Die Schachteln aus Chemie sind aber auch die besten.'],
    ['lukas', 'So, genug geschnüffelt. Jetzt Rundlauf!'],
  ],
  rundlaufStart: [
    ['lukas', 'Leon! Rundlauf! Du bist dabei.'],
    ['nico', 'Gespielt wird mit dem Tennisball. Ohne Schläger, nur mit der Hand.'],
    ['tufan', 'Jeder hat nur ein Leben. Wer danebenhaut, fliegt raus!'],
    ['philipp', 'Und die letzten zwei spielen das Finale: eins gegen eins, bis drei Punkte.'],
    ['info', 'Kommt der Ball zu dir, drück ENTER, sobald sich der Ring um den Ball schließt.'],
  ],
  rundlaufWait: [['lukas', 'Na komm schon, Leon! Wir warten auf dich.']],
  rundlaufFrueh: [['lukas', 'Wir spielen gleich Rundlauf. Sobald Jonah und Matthias da sind, geht’s los!']],
  rundlaufNach: [['nico', 'Und jetzt? Der Ball liegt auf dem Dach ...'], ['lukas', 'Hol ihn halt runter, Leon!']],
  outLines: ['Mist!', 'Nein! Der war doch drin!', 'Och menno ...', 'Das zählt nicht!', 'Abgerutscht!', 'Unfair!'],
  leonOut: [['leon', 'Nein! Raus!'], ['info', 'Leon ist raus. Mal sehen, wer gewinnt ...']],
  finalInfo: 'Finale: {a} gegen {b}! Wer zuerst drei Punkte hat, gewinnt.',
  leonWins: [['leon', 'JAAA! Gewonnen!'], ['leon', 'Weg damit!']],
  winnerThrows: 'Gewonnen! Und weg mit dem Ding!',
  shortThrow: [['leon', 'So geht das..!']],
  wurfShock: [
    ['nico', '...'],
    ['lukas', 'Alter. Der Ball liegt auf dem Turnhallendach.'],
    ['tufan', 'Wie hast du DAS denn gemacht?!'],
    ['philipp', 'Naja. So weit wie Leon kann halt keiner werfen.'],
    ['matthias', 'Und wer holt ihn jetzt runter?'],
    ['jonah', 'Na, wer ihn raufgeworfen hat!'],
    ['matthias', 'Wenn ich du wäre ....'],
  ],
  ballHint: [['leon', 'Na gut ... dann klettere ich eben an der Turnhalle hoch.']],
  turnhalle: [['leon', 'Die Turnhalle. An den Betonstreben an der Wand kann man theoretisch hochklettern ...']],
  climbAsk: [['leon', 'Soll ich da hochklettern?', ['Hoch da!', 'Lieber nicht']]],
  climbInfo: [['info', 'Drück abwechselnd ◀ und ▶, um dich an den Streben hochzuziehen!']],
  roofUp: [['leon', 'Geschafft! Hier oben liegt ja allerhand rum ...']],
  roofJunk: [['leon', 'Zwei Fußbälle, ein Frisbee und ein einzelner Turnschuh. Wer verliert denn einen Turnschuh?']],
  schokowaffel: [['leon', 'Eine leere Schokowaffel-Verpackung. Da hat sich wohl jemand hier oben ein Picknick gegönnt.']],
  zauberwuerfel: [['leon', 'Ein Zauberwürfel! Natürlich nicht gelöst. Eine Seite ist fast fertig ... fast.']],
  zettel: [['info', 'Auf dem Zettel steht nur ein einziges Wort: „Schädelbasisbruch“.'], ['leon', '... Okay. Ich will gar nicht wissen, wer den hier oben verloren hat.']],
  tueten: [
    ['leon', 'Ein paar kleine Tütchen mit ... Gras?!'],
    ['leon', '*schnupper* ... Das riecht nach Haarspray. Da hat wohl jemand ordentlich draufgezahlt.'],
  ],
  roofBall: [['leon', 'Da ist ja unser Tennisball! Und runter damit!']],
  aua: [['lara', 'Aua!']],
  afterAua: [['leon', 'Ups ... ich glaub, ich hab jemanden getroffen.'], ['leon', 'Schnell wieder runter hier!']],
  roofEdge: [['leon', 'Hier geht’s wieder runter.', ['Runterklettern', 'Noch bleiben']]],
  lara: [['lara', 'Wer wirft denn hier Bälle vom Dach?!'], ['leon', 'Keine Ahnung! Ich war’s nicht!']],
  // Herr Rosenbleck hat Leon auf dem Dach gesehen
  strafe: [
    ['rosenbleck', 'LEON! Was hattest du auf dem Turnhallendach verloren?!'],
    ['leon', 'Äh ... einen Tennisball?'],
    ['rosenbleck', 'Klettern ist verboten! Nach der sechsten Stunde gehst du zu Herrn Zimmer, unserem Hausmeister, und arbeitest das ab.'],
    ['leon', 'Na super. Dann darf ich bestimmt wieder Fenster putzen ...'],
    ['leon', 'Aber zum Glück diesmal nicht im eiskalten Winter.'],
    ['leon', 'Und Herr Zimmer hat wenigstens so einen guten Musik- und Postergeschmack ...'],
  ],
  kavita: [
    ['leon', 'Hey! Du bist doch neu in unserer Klasse, oder? Ist heute dein erster Tag bei uns?'],
    ['leon', 'Wie heißt du eigentlich?'],
  ],
  kavitaAfter: [['leon', 'UFF ...!'], ['info', 'Kavita sagt kein Wort. Sie dreht sich um und geht mit ihren Mädels davon.']],
  recover: 'Leon muss sich erst mal erholen ... ENTER: durchatmen!',
  recovered: [['leon', '.... Ich glaube, sie mag mich.']],
  kavitaGone: [['leon', 'Lieber nicht noch mal ansprechen. Meine Knie zittern immer noch.']],
  kavitaFriends: ['Was willst DU denn?', 'Kavita redet nicht mit jedem.'],
  hermann: [
    ['hermann', 'Hey Leon! Hast du Hunger? Ich hab ein Schnitzelbrötchen und eine Mexikostange.'],
    ['hermann', 'Hier, nimm die Hälfte. Von beidem!'],
    ['leon', 'Danke, Hermann! Du teilst echt immer alles mit mir.'],
    ['hermann', 'Klar. Zusammen schmeckt’s doch viel besser.'],
  ],
  hermannAgain: [['hermann', 'Mehr hab ich heute leider nicht. Aber morgen bring ich wieder was mit!']],
  schueler: [
    'Hast du die Mathe-Hausaufgaben? Kann ich abschreiben?',
    'Hast du meine Freundschaftsanfrage bei SchülerVZ schon angenommen?',
    'Hast du schon Black Ops gezockt? Krass!',
    'Gleich ist Bio. Keinen Bock.',
    'Mein neues Handy hat ’ne Kamera mit fünf Megapixeln!',
    'Nächste Stunde ist Vertretung. Vielleicht kriegen wir frei!',
    'Wer hat meinen Edding geklaut?!',
    'Am Kiosk gibt’s heute Pizzabrötchen!',
  ],
  basket: [['leon', 'Das große Basketballfeld. Einmal einen Dreier aus der Ecke ... irgendwann.']],
  kaefig: [['leon', 'Der Käfig mit den Mülltonnen. Riecht genau so, wie er aussieht.']],
  wiese: [['leon', 'Die Wiese neben der Turnhalle. Im Sommer liegen hier alle in der Sonne.']],
  niedrig: [['leon', 'Das niedrige gelbe Gebäude. Nur eine Etage – da kommt man fast aufs Dach.']],
  veranda: [['leon', 'Der erhöhte Weg am Gebäude entlang, auf der Höhe der obersten Treppenstufe. Von hier oben sieht man den ganzen Schulhof.']],
  zaun: [['leon', 'Der Zaun. Durch die Lücke in der Mitte kommt man zur Turnhalle und zur Tischtennisplatte.']],
  eingangPause: [['leon', 'Rein? Jetzt? Nee, die Pause ist noch nicht vorbei!']],
  // ---------------------------------------------------------------- Ende
  gong: [['info', 'GONG! Die große Pause ist vorbei.'], ['info', 'Im Nu ist der Schulhof wie leergefegt.'], ['leon', 'Schon vorbei? Na gut ... dann mal wieder rein.']],
  // Jonah erwischt Leon am Eingang (Text von Jonah).
  jonahEnd: [
    ['jonah', 'Hey Leon, wir kennen uns ja jetzt schon ein paar Jahre.'],
    ['jonah', 'Du bist mir sehr ans Herz gewachsen, und mit dir kann man allen möglichen Quatsch machen.'],
    ['jonah', 'Danke, dass du immer ein loyaler Freund bist!'],
    ['jonah', 'Ich hoffe, wir bleiben noch bis ins hohe Alter befreundet!'],
    ['leon', 'Meinst du so bis 30 vielleicht?'],
    ['jonah', 'Als ob wir sooo alt werden ...'],
  ],
};

// Das Zeugnis am Ende von Level 2.
const ZEUGNIS2 = {
  school: 'Städtisches Gymnasium Wülfrath',
  cls: 8,
  year: 'Schuljahr 2010/2011',
  remark: 'Leon ist ein zuverlässiger Streitschlichter, solange sich keiner streitet. Er beherrscht Münz Münz, Tischrennen und unauffälliges Verlassen des Schulgebäudes. Im Weitwurf ist er der ganzen Schule voraus.',
  next: 'Versetzt in: Level 3',
  sign: 'Die Schulleitung',
  signRole: 'Unterschrift',
  stamp: ['GYM', 'WÜLFRATH'],
};

// ====================================================================================
//  LEVEL 3 – UNIVERSITÄT DUISBURG-ESSEN, 2014–2022
//  Bachelor (Hörsaal MD 163, Chemiepraktikum, Keksdosen, Baguette, GET-Klausur),
//  Master (leerer Hörsaal, zuhause, Absolventenfeier), PhD (Reaktorhalle) und das Unbekannte.
//  Die Zeilen von Jonah unten in `finale` schreibt Jonah selbst.
//  Alle anderen Zeilen von Level 3 (auch ZEUGNIS3.remark) sind Entwürfe – ändere sie nach Belieben.
// ====================================================================================
const TEXT3 = {
  // ---------------------------------------------------------------- Hörsaal MD 163
  vlIntro: [
    ['info', 'Universität Duisburg-Essen, Campus Duisburg. Hörsaal MD 163, Wintersemester 2014.'],
    ['sokolowski', 'Guten Morgen! Technische Mechanik. Heute: der Hebel.'],
    ['sokolowski', 'Die Tafel ist schon ein bisschen voll. Macht nichts, ich schreibe einfach kleiner.'],
    ['kadir', 'Kleiner geht nicht mehr.'],
  ],
  hebelFrage: [
    ['sokolowski', 'Eine Frage an die erste Reihe. Ja, Sie!'],
    ['leon', 'Ich?'],
    ['sokolowski', 'Ein schwerer Stein liegt am kurzen Ende eines Hebels. Wo drücken Sie, damit Sie ihn am leichtesten anheben?'],
  ],
  // die Quizfrage selbst (Wer wird Hebelionär?)
  hebelQuiz: {
    q: 'Ein schwerer Stein liegt am kurzen Ende eines Hebels. Wo drückt man, um ihn am leichtesten anzuheben?',
    a: ['Auf die kurze Seite', 'Auf die lange Seite', 'Direkt auf den Drehpunkt', 'Gar nicht – dafür hat man Doktoranden'],
    right: 1,
    audience: [17, 52, 6, 25],
  },
  hebelWrong: [['sokolowski', 'Hmm. Nicht ganz. Denken Sie ans Hebelgesetz: Kraft mal Kraftarm gleich Last mal Lastarm.']],
  hebelPhone: [
    ['info', 'Leon ruft seinen Telefonjoker an: Jonah. Er sitzt direkt neben ihm.'],
    ['jonah', 'Zzz ... lange Seite ... zzz ...'],
    ['leon', 'Danke, Jonah.'],
  ],
  hebelRight: [
    ['sokolowski', 'Richtig! Die lange Seite. Langer Kraftarm, wenig Kraft. Archimedes wäre stolz.'],
    ['sokolowski', 'Gebt mir einen festen Punkt, und ich hebe die Welt aus den Angeln!'],
    ['tom', 'Und wo ist der feste Punkt?'],
    ['sokolowski', 'Das ... ist Thema der nächsten Vorlesung.'],
  ],
  einschlafen: [
    ['info', 'Die Vorlesung geht weiter. Und weiter. Und weiter.'],
    ['kadir', 'Psst. Leon. Guck mal, Jonah.'],
    ['tom', 'Der schläft schon wieder.'],
    ['kadir', 'Moment ... Foto. Fürs Album.'],
  ],
  albumAfter: [
    ['kadir', 'Album „Schlafender Jonah", Bild Nummer 47.'],
    ['tom', 'Das Album wird bald dicker als das Mechanik-Skript.'],
  ],
  ffStart: [['info', 'Während Jonah schläft, spult die Vorlesung vor ...']],
  aufwachen: [
    ['jonah', 'Hm? Was ...? Ist schon vorbei?'],
    ['jonah', 'Boah. In dieser Vorlesung passiert echt nie irgendwas Spannendes.'],
    ['leon', '...'],
    ['kadir', '...'],
    ['tom', '...'],
  ],
  vlEnde: [['sokolowski', 'Gut, das war es für heute. Nächste Woche: Reibung. Und wer repariert eigentlich die Decke?']],
  // Dinge im Hörsaal nach der Vorlesung
  tafel: [
    ['leon', 'Die Tafel ist so voll, dass man den grünen Untergrund kaum noch sieht.'],
    ['leon', 'Irgendwo da drin steht die Klausur. Wahrscheinlich.'],
  ],
  nagelbrett: [['leon', 'Das Nagelbrett. Viele Nägel, wenig Druck pro Nagel. Physik. Trotzdem: nein danke.']],
  loch: [['leon', 'Ein Loch in der Decke. Elon Musk war da. Und Jonah hat es verschlafen.']],
  abrissbirne: [['leon', 'Die Abrissbirne. Sie ist ihm genau bis vor die Nase zurückgeschwungen. Energieerhaltung.']],
  profAfter: [['sokolowski', 'Fragen? Nein? Sehr gut. Dann bis nächste Woche.']],
  jonahAfter: [['jonah', 'Kommt ihr? Gleich ist Praktikum.']],
  kadirAfter: [['kadir', 'Ich hab alles gefilmt. Glaubt uns ja sonst keiner.']],
  tomAfter: [['tom', 'Erzählen wir es ihm?'], ['leon', 'Nö.']],
  riss: [
    ['leon', 'Huch. Da ist ein Riss im Türrahmen.'],
    ['jonah', 'Da hat wohl jemand gegen getreten ...'],
  ],
  // das Schild nach dem Hörsaal, solange BAUSTELLE3 (ganz oben) an ist
  baustelle: {
    title: 'UNDER CONSTRUCTION',
    lines: ['Ab hier wird an Level 3 noch gebaut ...', 'Komm später nochmal wieder!'],
  },

  // ---------------------------------------------------------------- Chemiepraktikum
  laborIntro: [
    ['betreuer', 'Willkommen im Chemiepraktikum! Dieses Semester habt ihr 38 Versuche.'],
    ['leon', 'Achtunddreißig?!'],
    ['betreuer', 'Keine Sorge. Pro Versuch nur 20 Seiten Protokoll.'],
    ['kadir', 'Nur.'],
    ['tom', 'Das sind 760 Seiten.'],
    ['betreuer', 'Heute macht ihr die ersten drei: Titration, Flammenfärbung und Destillation. Kittel an, Brille auf!'],
  ],
  laborDone1: [['betreuer', 'Versuch abgehakt. Nur noch 20 Seiten Protokoll.']],
  benchAgain: [['leon', 'Den Versuch hab ich schon. Fehlen nur noch die 20 Seiten Protokoll.']],
  laborWait: [['betreuer', 'Erst die drei Versuche, dann ist Feierabend.']],
  laborDone: [
    ['betreuer', 'Sehr schön, alle drei geschafft! Die Protokolle bitte bis morgen früh.'],
    ['jonah', 'Sechzig Seiten bis morgen früh.'],
    ['betreuer', 'Dann sind es nur noch 35 Versuche!'],
  ],
  laborJonah: [['jonah', 'Ich schreibe das Protokoll. Du machst die Versuche. Deal?']],
  laborKadir: [['kadir', 'Hast du meine Schutzbrille gesehen? Ach, die hab ich auf.']],
  laborTom: [['tom', 'Wenn es zischt, war es Chemie. Wenn es knallt, war es Physik.']],
  abzug: [['leon', 'Der Abzug. Hier drunter riecht es nach allem gleichzeitig.']],

  // ---------------------------------------------------------------- Campus mit den Keksdosen
  campusIntro: [
    ['tom', 'Puh. Mein Kopf riecht nach Ethanol.'],
    ['jonah', 'Ich hab Hunger.'],
    ['kadir', 'Mensa?'],
    ['leon', 'Mensa!'],
  ],
  keksdose: [['leon', 'Die Keksdosen. Runde Gebäude mit runden Fluren. Man kommt immer wieder da an, wo man losgegangen ist.']],
  fliegerIntro: [
    ['tutor', 'Liebe Erstis, willkommen zur O-Woche! Und jetzt: der große Papierflieger-Wettbewerb!'],
    ['tutor', 'Wessen Flieger zuerst über die Ziellinie kommt, gewinnt. Auf drei: eins ... zwei ... drei!'],
  ],
  fliegerChew: [['tutor', 'Äh ... was macht der denn da?']],
  fliegerEnd: [
    ['tutor', 'Er hat ... sein Papier zerkaut und über die Linie gespuckt.'],
    ['tutor', 'Na ja. Über die Linie ist über die Linie. Gewonnen!'],
    ['kadir', 'Einen gibt es wohl jedes Jahr ...'],
  ],
  beerpongIntro: [
    ['orga', 'Beerpong! Wer traut sich?'],
    ['jonah', 'Leon! Wir zwei gegen Kadir und Tom!'],
    ['kadir', 'Ihr habt keine Chance.'],
  ],
  beerpongRules: [['info', 'Erst die Richtung, dann die Kraft. Ihr werft abwechselnd: Leon, Jonah, dann Kadir und Tom.']],
  beerpongWin: [['jonah', 'JAAA! Leon, wir sind unschlagbar!'], ['kadir', 'Revanche. Irgendwann.']],
  beerpongLose: [['tom', 'Tja. Das nennt man Teamwork.'], ['jonah', 'Wir haben euch gewinnen lassen. Für die Moral.']],
  beerpongAgain: [['orga', 'Das nächste Turnier ist morgen!']],
  pongHint: [['jonah', 'Guck mal, da hinten rechts wird Beerpong gespielt!']],
  mensaHint: [['jonah', 'So. Und jetzt ab in die Mensa, ich verhungere.']],
  mensaFirst: [['jonah', 'Moment, erst noch eine Runde Beerpong. Das schreit nach Revanche.']],
  mensaZu: [
    ['info', 'An der Tür der Mensa hängt ein Zettel: „Heute geschlossen."'],
    ['tom', 'Die Mensa hat zu?!'],
    ['kadir', 'Und jetzt? Baguette oder Culinarium?', ['Baguette!', 'Culinarium!']],
  ],
  culinarium: [['jonah', 'Culinarium? Da geht die Schlange bis zur Bibliothek. Baguette!']],
  wieHin: [
    ['tom', 'Und wie kommen wir da jetzt hin?'],
    ['kadir', 'Straßenbahn?'],
    ['jonah', 'Laufen?'],
    ['leon', 'Ach, egal ...'],
  ],
  erstis: [['ersti', 'Wo ist denn hier der Hörsaal LX 1205?'], ['leon', 'Viel Glück.']],

  // ---------------------------------------------------------------- Baguette-Laden
  baguetteIntro: [
    ['chefin', 'Hallo, Jungs! Was darf es sein?'],
    ['jonah', 'Hähnchen, Käse, Salat. Und Remoulade.'],
    ['kadir', 'Thunfisch, Ei, Zwiebeln. Mit Remoulade.'],
    ['tom', 'Salami, Käse, Gurke. Remoulade.'],
    ['leon', 'Hähnchen, Mais, Tomate. Und ganz viel Remoulade!'],
    ['chefin', '...'],
    ['kollegin', '...'],
    ['chefin', 'Weißt du was? Ich hab eigentlich gar keine Lust.'],
    ['kollegin', 'Ich auch nicht. Wir gehen eine rauchen.'],
    ['chefin', 'Kann einer von euch kurz übernehmen?'],
    ['leon', 'Äh ... klar?'],
  ],
  baguetteRules: [['info', 'Vier Baguettes nach Bestellung. Und auf jedes gehört viel zu viel Remoulade.']],
  baguetteDone: [
    ['chefin', 'Na, hat alles geklappt? ... Wie viel Remoulade ist das denn?!'],
    ['leon', 'Viel zu viel. Also genau richtig.'],
  ],
  essen: [
    ['jonah', 'Also nochmal zurück zu der 3. Nippel-Thematik ...'],
    ['kadir', 'Ich muss mal wieder die Keramik spincoaten gehen.'],
    ['tom', 'Beeil dich, aber wir müssen gleich zur GET-Klausur!'],
    ['leon', 'Die ist HEUTE?!'],
  ],
  tresen: [['leon', 'Die Zutaten hinter Glas. Die Remoulade steht ganz vorne. Aus gutem Grund.']],

  // ---------------------------------------------------------------- GET-1-Klausur
  klausurIntro: [
    ['aufsicht', 'Taschen nach vorne, Handys aus. Klausur „Grundlagen der Elektrotechnik 1".'],
    ['aufsicht', 'Sie haben 120 Minuten. Viel Erfolg.'],
  ],
  klausurFragen: [
    { q: 'Ohmsches Gesetz: Wie hängen Spannung U, Widerstand R und Stromstärke I zusammen?', a: ['U = R · I', 'U = R / I', 'U = I / R', 'U = R + I'], right: 0 },
    { q: 'In welcher Einheit wird die elektrische Stromstärke gemessen?', a: ['Volt', 'Ampere', 'Ohm', 'Watt'], right: 1 },
    { q: 'Was speichert ein Kondensator?', a: ['Elektrische Ladung, also Energie im elektrischen Feld', 'Magnetische Energie, wie eine Spule', 'Wärme', 'Chemische Energie, wie ein Akku'], right: 0 },
    {
      big: true,
      q: 'Ein Kugelkondensator (Innenradius r₁, Außenradius r₄) trägt die Ladung Q. Für r₁ < r < r₂ ist er mit ε₁ gefüllt, für r₂ < r < r₃ mit ε₂ (geschichtet, in Reihe). Für r₃ < r < r₄ ist die obere Halbkugelschale mit ε₃ und die untere mit ε₄ gefüllt (parallel).\nWie lautet der Gaußsche Satz in Kugelkoordinaten, und welches Feld E(r) folgt daraus für r₃ < r < r₄?',
      a: [
        '∮ D·dA = ∫(φ: 0…2π) ∫(θ: 0…π) D_r r² sinθ dθ dφ = Q  ⇒  E(r) = Q / (4π ε₀ ε₃ ε₄ r²)',
        '∮ D·dA = ∫(φ: 0…2π) ∫(θ: 0…π) D_r r² sinθ dθ dφ = Q  ⇒  E(r) = Q / (2π ε₀ (ε₃ + ε₄) r²)',
        '∮ D·dA = ∫(θ: 0…π) ∫(φ: 0…2π) D_r r sinφ dφ dθ = Q  ⇒  E(r) = Q / (4π ε₀ (ε₃ + ε₄) r²)',
        '∇·D = ρ  ⇒  E(r) = Q (1/r₁ − 1/r₄) / (ε₀ (ε₁ + ε₂ + ε₃ + ε₄))',
      ],
      right: 1,
    },
  ],
  klausurEnde: [['aufsicht', 'Die Zeit ist um! Stifte weg!']],
  klausurTreffen: [
    ['tom', 'Und? Wie lief es?'],
    ['jonah', 'Joa ... die ersten drei gingen.'],
    ['kadir', 'Die vierte Aufgabe. Kugelkoordinaten?! Vier Dielektrika?!'],
    ['tom', 'Ich hab einfach überall 4π hingeschrieben.'],
  ],
  klausurPass: [
    ['leon', 'Ich glaube, ich hab alles richtig.'],
    ['jonah', 'Streber.'],
    ['kadir', 'Also insgesamt lief es ... nicht so gut.'],
  ],
  klausurFail: [
    ['leon', 'Lief nicht so gut.'],
    ['jonah', 'Lief bei uns allen nicht so gut.'],
    ['tom', 'Nächstes Semester. Dann aber richtig.'],
  ],
  klausurGehen: [['jonah', 'Komm, raus hier. Ich brauch frische Luft.']],
  aufsichtAfter: [['aufsicht', 'Die Ergebnisse hängen in sechs bis acht Wochen aus.']],

  // ---------------------------------------------------------------- Master
  masterHall: [
    ['leon', 'Was ist hier los?'],
    ['jonah', 'Keine Ahnung. Wo sind denn alle?'],
  ],
  zuhause: [
    ['leon', 'Ach ja, da war ja was ...'],
    ['leon', 'Dieses ach so reale Virus geht um!'],
  ],
  laptop: [['info', 'Online-Vorlesung. Jonah hat die Kamera aus und das Mikro an. Man hört ihn schnarchen.']],
  klopapier: [['leon', '48 Rollen Klopapier. Man weiß ja nie.']],
  sauerteig: [['leon', 'Mein Sauerteig. Er ist inzwischen älter als mein Masterstudium.']],
  fenster: [['leon', 'Draußen ist niemand. Nur ein Mann mit Maske, der seinen Hund zum dritten Mal Gassi führt.']],
  kalender: [['leon', '2020 ... 2021 ... 2022. Irgendwie war das alles ein einziger, langer Tag.']],
  zuhauseTuer: [['leon', 'Raus hier. Irgendwann ist auch das vorbei.']],
  abschluss: [
    ['kavita', 'Herzlichen Glückwunsch, ihr beiden!'],
    ['lisa', 'Ihr seht ja richtig seriös aus in den Talaren.'],
    ['jonah', 'Täuscht.'],
    ['kavita', 'Die Blumen sind für euch.'],
    ['lisa', 'Und jetzt ein Foto! Gebt euch mal die Hand. Lächeln!'],
  ],
  abschlussFoto: [['info', 'Master of Science. Alle beide.']],

  // ---------------------------------------------------------------- PhD
  phdIntro: [
    ['leon', 'Ich mag Flammen.'],
    ['jonah', 'Ich mag Lichtbögen.'],
  ],
  phdHint: [['info', 'Prof. Wiggers steht an der Flammensprühpyrolyse (links), Prof. Kruis am Lichtbogenreaktor (rechts).']],
  wiggers: [
    ['wiggers', 'Leon! Sie mögen Flammen? Dann promovieren Sie bei mir, an der Flammensprühpyrolyse.'],
    ['wiggers', 'Aber erst zeigen Sie mir, was in meinem Reaktor passiert. Von unten nach oben, bitte.'],
  ],
  wiggersDone: [['wiggers', 'Hervorragend! Willkommen in der Arbeitsgruppe.']],
  wiggersAgain: [['wiggers', 'Die Flamme brennt, die Partikel landen im Filter. Herrlich.']],
  kruis: [
    ['kruis', 'Jonah! Sie mögen Lichtbögen? Dann promovieren Sie bei mir, am Lichtbogenreaktor.'],
    ['jonah', 'Sehr gern! Leon, hilfst du mir kurz? Was passiert da wo?'],
  ],
  kruisDone: [['kruis', 'Sehr gut! Der Bogen brennt stabil. Willkommen in der Arbeitsgruppe.']],
  kruisAgain: [['kruis', 'Wolfram oben, Graphittiegel unten. Und dazwischen: ein paar tausend Kelvin.']],
  riesenreaktor: [['leon', 'Ein riesiger dritter Reaktor. Niemand weiß so genau, wofür der ist.']],
  singularitaet: [
    ['info', 'Der dritte Reaktor erwacht. Er brummt. Er leuchtet. Er ist ... sehr groß.'],
    ['wiggers', 'Oh. Den hatten wir eigentlich ausgeschaltet.'],
    ['kruis', 'Das sieht nach einer Singularität aus.'],
    ['wiggers', 'Raum und Zeit brechen gerade auf. Faszinierend.'],
  ],
  insUnbekannte: [['info', 'Leon und Jonah wissen nicht, was als Nächstes kommt. Aber sie gehen gemeinsam. Als Freunde.']],

  // ---------------------------------------------------------------- Das Unbekannte
  // PLATZHALTER: Den Abschlussdialog aus dem Off schreibt Jonah selbst.
  // Sprecher 'jonahOff' und 'leonOff' erscheinen ohne Gesicht, nur als Stimme aus dem Off.
  finale: [
    ['jonahOff', '[Platzhalter: Hier kommt Jonahs Abschlussdialog hin.]'],
  ],
};

// Die Urkunde am Ende von Level 3.
const ZEUGNIS3 = {
  school: 'Universität Duisburg-Essen · Fakultät für Ingenieurwissenschaften',
  title: 'URKUNDE',
  line: 'Bachelor · Master · Promotion · 2014–2022 · Fach: Freundschaft',
  remark: 'Leon hat den Hebel verstanden, 38 Versuche überlebt, im Beerpong getroffen, Baguettes mit viel zu viel Remoulade belegt, eine Pandemie im Homeoffice ausgesessen und gelernt, Flammen zu bändigen. Er ist bereit für das Unbekannte.',
  next: 'Weiter in: Level 31',
  sign: 'Jonah',
  signRole: 'Bester Freund, seit Level 1',
  stamp: ['UDE', 'DUISBURG-ESSEN'],
};
