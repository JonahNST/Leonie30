'use strict';
// ====================================================================================
//  ALLE TEXTE DES SPIELS
//  Jede Zeile ist [Sprecher, Text]. Sprecher: 'leon', 'jonah', 'meiser', 'info'
//  oder die ID einer Nebenfigur (z. B. 'mauer', 'zaun1', 'christian' ...).
//  Eine Zeile mit drittem Eintrag ['Antwort A', 'Antwort B'] zeigt eine Auswahl an.
// ====================================================================================

const GIFT = {
  title: 'LEVEL 30',
  subtitle: 'Ein 8-Bit-Abenteuer für Leon',
  playtime: 'ca. 60 Minuten',          // PLATZHALTER: Spieldauer für alle Level
  from: 'Alles Gute zum 30., Leon! · von Jonah',
};

// Level-Übersicht. Neue Level einfach hier ergänzen.
const LEVELS = [
  { n: 1, name: 'Grundschule Radenberg', sub: 'Die Grundschulzeit · 2007', ready: true },
  { n: 2, name: '???', sub: 'Bald verfügbar', ready: false },
  { n: 3, name: '???', sub: 'Bald verfügbar', ready: false },
  { n: 4, name: '???', sub: 'Bald verfügbar', ready: false },
  { n: 5, name: '???', sub: 'Bald verfügbar', ready: false },
];

// Namen der Figuren. Sie stehen im Dialog und über den Köpfen, wenn Leon in der Nähe ist.
const NAMES = {
  leon: 'Leon', jonah: 'Jonah', meiser: 'Frau Meiser',
  tafel: 'Jenny Österreich', mauer: 'Robert', zaun1: 'Max', zaun2: 'Marc',
  christian: 'Christian', sebastian: 'Sebastian', kevin: 'Kevin', robin: 'Robin',
  faengerin: 'Elisa', vanessa: 'Vanessa', kim: 'Kim', annkathrin: 'Ann-Kathrin', maxine: 'Maxine', renee: 'Renee',
  fluechtling: 'Junge auf der Flucht', chor: 'Treppen-Chor', pingpong: 'Tischtennis-Ass', kletter: 'Kletter-König',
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

  // ===== PLATZHALTER – dieser Dialog zwischen Jonah und Leon wird noch geschrieben =====
  jonah: [
    ['leon', 'Jonah?! Was machst du denn da auf dem Boden?'],
    ['jonah', '[Platzhalter] Hier erzählt Jonah bald, warum er vor der Tür liegt.'],
    ['leon', '[Platzhalter] Und hier kommt Leons Antwort hin.'],
    ['jonah', '[Platzhalter] Na gut, ich bin dann mal weg. Wir sehen uns!'],
  ],
  jonahGone: [['leon', 'Und weg ist er. Typisch Jonah! Jetzt aber ab auf den Schulhof.']],
  // =====================================================================================

  meiserFirst: [
    ['meiser', 'Na, Leon? Ab mit dir in die Pause, frische Luft tut gut!'],
    ['meiser', 'Und wenn du nach der Pause wieder Hilfe bei den Aufgaben brauchst, kommst du einfach zu mir, ja?'],
    ['leon', 'Danke, Frau Meiser. Sie helfen mir echt immer!'],
    ['meiser', 'Dafür bin ich doch da. Ach, und bald ist ja Klassenfahrt! Ich weiß, ich weiß ... ihr wollt alle gaaanz lange aufbleiben.'],
    ['leon', 'Am besten die ganze Nacht!'],
    ['meiser', 'Wir werden sehen. Aber jetzt: raus mit dir!'],
  ],
  meiserJonah: [['meiser', 'Und sag doch bitte Jonah, dass er nicht immer vor der Tür liegen soll. Da stolpert noch jemand!']],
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
  // ===== PLATZHALTER – zweites Gespräch mit Jonah (er hat sich auf dem Schulhof versteckt) =====
  jonahYard: [
    ['leon', 'Jonah?! Was machst du denn im Gebüsch?'],
    ['jonah', '[Platzhalter] Hier erzählt Jonah bald, warum er sich versteckt.'],
    ['leon', '[Platzhalter] Und hier kommt Leons Antwort hin.'],
    ['jonah', '[Platzhalter] Psst, verrat mich nicht!'],
  ],
  jonahYardAgain: [['jonah', 'Psst! Ich bin gar nicht hier.']],
  // =====================================================================================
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
