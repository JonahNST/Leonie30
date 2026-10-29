'use strict';
// ====================================================================================
//  ALLE TEXTE DES SPIELS
//  Jede Zeile ist [Sprecher, Text]. Sprecher: 'leon', 'jonah', 'meiser', 'info'
//  oder die ID einer Nebenfigur (z. B. 'mauer', 'zaun1', 'kapitaen' ...).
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
  { n: 1, name: 'Grundschule Radenberg', sub: 'Die Grundschulzeit', ready: true },
  { n: 2, name: '???', sub: 'Bald verfügbar', ready: false },
  { n: 3, name: '???', sub: 'Bald verfügbar', ready: false },
  { n: 4, name: '???', sub: 'Bald verfügbar', ready: false },
  { n: 5, name: '???', sub: 'Bald verfügbar', ready: false },
];

// Namen der Nebenfiguren (frei umbenennbar, z. B. in echte Namen von damals).
const NAMES = {
  leon: 'Leon', jonah: 'Jonah', meiser: 'Frau Meiser',
  tafel: 'Tafeldienst', mauer: 'Der Mauer-Doktor', zaun1: 'Zaunreiter Nr. 1', zaun2: 'Zaunreiter Nr. 2',
  kapitaen: 'Fußball-Kapitän', faengerin: 'Fängerin', fluechtling: 'Junge auf der Flucht',
  chor: 'Treppen-Chor', pingpong: 'Tischtennis-Ass', kletter: 'Kletter-König',
};

const TEXT = {
  // ---------------------------------------------------------------- Level 1: Klassenzimmer
  intro: [
    ['info', 'Grundschule Radenberg – irgendwann Anfang der 2000er.'],
    ['meiser', 'Leon? Huhu, Leon! Du träumst ja schon wieder.'],
    ['meiser', 'Es hat längst zur großen Pause geklingelt! Die anderen sind schon alle draußen.'],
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

  board: [['info', 'An der Tafel steht in Schönschrift: „Hausaufgaben: Mathebuch S. 42, Nr. 3 und 4“. Darunter hat jemand heimlich ein Fußballtor gemalt.']],
  timetable: [['leon', 'Der Stundenplan. Heute nach der Pause: SPORT! Mein absolutes Lieblingsfach.']],
  window: [['leon', 'Draußen auf dem Schulhof ist schon richtig was los!']],
  windowR: [['leon', 'Von hier sieht man die großen Bäume. Dahinten ist das Wäldchen vom Schulhof.']],
  sink: [['leon', 'Das Waschbecken. Hier wurden nach Kunst immer die Pinsel ausgewaschen. Und manchmal auch die Hände.']],
  coats: [['leon', 'Die Garderobe mit unseren Ranzen und Turnbeuteln. Meiner ist der mit den Reflektoren ... wie alle anderen auch.']],
  books: [['info', 'In der Leseecke stehen „Das Sams“, „Die Olchis“, „Der kleine Vampir“ und natürlich „Die drei ???“.']],
  cabinet: [['leon', 'Der Klassenschrank: Wasserfarben, Kleber, Scheren und Bastelpapier für mindestens zehn Jahre.']],
  beanbag: [['leon', 'Der Sitzsack in der Leseecke. Der begehrteste Platz der ganzen Klasse!']],
  bin: [['leon', 'Der Papierkorb. Ganz oben liegt ein zerknülltes Diktat. Lieber nicht genauer hinschauen.']],
  plant: [['leon', 'Die Klassenpflanze. Wer hat diese Woche eigentlich Blumendienst?']],
  tafeldienst: [['tafel', 'Ich hab heute Tafeldienst. Frau Meiser hat mal wieder die ganze Tafel vollgeschrieben!']],
  doorBlocked: [['leon', 'Jonah liegt genau vor der Tür. Da komme ich nicht vorbei!']],

  // ---------------------------------------------------------------- Level 1: Schulhof
  yardArrive: [
    ['leon', 'Ah, frische Luft! Und überall ist schon was los.'],
    ['info', 'Auf dem Schulhof warten sechs Erinnerungen auf dich. Halte Ausschau nach den gelben Ausrufezeichen!'],
  ],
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
  chorAfter: [['leon', 'Halli Hallo! Das Lied krieg ich nie wieder aus dem Kopf.']],
  chorAgain: [['chor', 'Noch mal von vorne?', ['Ja, noch mal!', 'Später vielleicht']]],
  fussball: [
    ['kapitaen', 'Leon, endlich! Du spielst bei uns mit! Wir brauchen dringend einen Stürmer.'],
    ['kapitaen', 'Lauf einfach gegen den Ball, dann dribbelst du. Mit ENTER schießt du richtig fest. Hau ihn rein!'],
  ],
  fussballAgain: [['kapitaen', 'Weiter so, Leon! Noch ein Tor!']],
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
  missingInside: [['info', 'Im Klassenzimmer gibt es auch noch Erinnerungen zu entdecken!']],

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

// Das Radenberg-Lied: [Silbe, Ton (MIDI), Länge in Achteln].
// Silben mit "-" am Ende werden zusammengeschrieben, Silben mit "~" bekommen einen sichtbaren Bindestrich.
const SONG = {
  title: 'Das Radenberg-Lied',
  bpm: 104, pickup: 1,
  lines: [
    [['Wir', 67, 1], ['Ra-', 72, 1], ['den-', 72, 1], ['ber-', 76, 1], ['ger', 76, 1], ['Kin-', 79, 2], ['der,', 76, 1], ['wir', 72, 1], ['sind', 74, 1], ['ver-', 74, 1], ['gnügt', 76, 1], ['und', 77, 1], ['froh,', 79, 3]],
    [['wir', 79, 1], ['wün-', 81, 1], ['schen', 81, 1], ['nur', 79, 1], ['das', 77, 1], ['ei-', 76, 2], ['ne,', 74, 1], ['es', 72, 1], ['blie-', 74, 1], ['be', 74, 1], ['im-', 76, 1], ['mer', 74, 1], ['so!', 72, 4]],
    [['Hal-', 76, 1], ['li', 79, 1], ['Hal-', 84, 1], ['lo,', 84, 3], ['Hal-', 81, 1], ['lo,', 81, 3], ['Hal-', 79, 1], ['lo!', 79, 4]],
    [['Wir', 67, 1], ['Ra-', 72, 1], ['den-', 72, 1], ['ber-', 76, 1], ['ger', 76, 1], ['Kin-', 79, 2], ['der,', 76, 1], ['wir', 72, 1], ['sind', 74, 2], ['fro~', 76, 1], ['ho~', 74, 1], ['hoh!', 72, 4]],
  ],
  chords: ['C', 'C', 'G', 'C', 'F', 'C', 'G', 'C', 'C', 'F', 'G', 'G', 'C', 'C', 'G', 'C'],
};
SONG.notes = SONG.lines.flat();

// Das Zeugnis am Ende von Level 1. Die Noten passen sich an das an, was Leon im Spiel gemacht hat.
const ZEUGNIS = {
  school: 'Städtische Gemeinschaftsgrundschule Radenberg',
  remark: 'Leon ist ein fröhlicher, sportlicher und hilfsbereiter Schüler, der in jeder Pause vollen Einsatz zeigt. Seine Lieblingsfächer: Sport und Pause.',
  next: 'Versetzt in: Level 2',
  sign: 'Meiser',
};
