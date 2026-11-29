/* =====================================================================
   TEXTE & EINSTELLUNGEN
   This is the only file you need to edit. Change a text, add a new one,
   upload this file again – the site updates for everyone.
   ===================================================================== */

window.LESEN = {

  settings: {
    siteTitle: "Lesen & Verstehen",
    className: "C3.2",

    // https://script.google.com/macros/s/AKfycbxsEBdEnRWVoy1QzjgeS7ab-hFyGakPawRn3Sgsln0OetxwEMCy6gnqNN9bOtDiNyFA1g/exec 
    // Empty = demo mode: nothing is sent, results only show on the iPad
    // and in the teacher page (#lehrer).
        endpoint: "https://script.google.com/macros/s/AKfycbxsEBdEnRWVoy1QzjgeS7ab-hFyGakPawRn3Sgsln0OetxwEMCy6gnqNN9bOtDiNyFA1g/exec",

    // Must be the same word as KEY in Code.gs (stops random spam).
    key: "c32-lesen",

    // What the child sees after "Abgeben":
    //   "full"  = score + ✓/✗ per question + the right answer
    //   "score" = only the score
    //   "none"  = only "Danke, abgegeben!"
    feedback: "full",

    // Can a child do a text again after sending it (on the same iPad)?
    allowRedo: false,

    // Mix up the order of multiple-choice answers (per child), so
    // neighbours can't just copy "the second one".
    shuffleOptions: true
  },

  /* -------------------------------------------------------------------
     TEXTS – shown in this order (easiest first)
     id        unique, letters/digits/hyphens only. Also the QR link:
               https://…/#igel opens this text directly.
     title     shown on the card and above the text
     level     1–5 (stars + colour on the card)
     hidden    true = not in the list, only reachable via its own QR code
     audio     optional, e.g. "audio/igel.mp3" (file next to index.html)
     image     optional, e.g. "bilder/igel.jpg"
     body      the text. Empty line = new paragraph. **word** = bold.

     QUESTION TYPES
     { type: "choice",    q: "…", options: ["…","…","…"], answer: "exact text of the right option" }
     { type: "truefalse", q: "…", answer: true }        // true = richtig, false = falsch
     { type: "short",     q: "…", accept: ["Laub", "Blätter"] }
         → counts as right if the answer contains one of these words
           (capitals and punctuation are ignored). Answers that don't
           match are flagged "bitte prüfen" in your email.
     { type: "short",     q: "…" }                       // no accept = open question,
         → not scored automatically, you read it in the email
     ------------------------------------------------------------------- */

  texts: [

    /* ============================ ★ STUFE 1 ============================ */

    {
      id: "kleeschen",
      title: "Der Kleeschen kommt",
      level: 1,
      body: `
Morgen ist der 6. Dezember. Mia ist ganz aufgeregt, denn heute Nacht kommt der Kleeschen!

Nach dem Abendessen stellt Mia ihre Schuhe vor die Tür. Ihr kleiner Bruder Tom stellt seine Stiefel daneben. Mia hat ein Bild für den Kleeschen gemalt. Sie legt es neben die Schuhe. Dann putzt sie die Zähne und geht ins Bett. Sie kann lange nicht einschlafen.

Am Morgen springt Mia aus dem Bett und läuft zur Tür. In ihren Schuhen liegen Mandarinen, Nüsse und ein Kleeschen aus Schokolade. In Toms Stiefeln liegt ein kleines rotes Auto. Und das Bild? Das Bild ist weg!

„Der Kleeschen hat mein Bild mitgenommen!“, ruft Mia und lacht.
`,
      questions: [
        { type: "choice", q: "Welches Datum ist morgen?",
          options: ["der 5. Dezember", "der 6. Dezember", "der 24. Dezember"],
          answer: "der 6. Dezember" },
        { type: "truefalse", q: "Mia schläft sofort ein.", answer: false },
        { type: "choice", q: "Was liegt am Morgen in Mias Schuhen?",
          options: ["Mandarinen, Nüsse und Schokolade", "Äpfel, Bonbons und ein Buch", "ein kleines rotes Auto"],
          answer: "Mandarinen, Nüsse und Schokolade" },
        { type: "short", q: "Was findet Tom in seinen Stiefeln? Ein kleines rotes …",
          accept: ["Auto"] },
        { type: "choice", q: "Warum ist das Bild am Morgen weg?",
          options: ["Der Kleeschen hat es mitgenommen.", "Tom hat es versteckt.", "Der Wind hat es weggeweht."],
          answer: "Der Kleeschen hat es mitgenommen." },
        { type: "truefalse", q: "Mia freut sich am Morgen.", answer: true }
      ]
    },

    {
      id: "schneemann",
      title: "Der Schneemann",
      level: 1,
      body: `
In der Nacht hat es geschneit. Alles ist weiß! Jonas und seine Schwester Emma ziehen schnell ihre Jacken und Mützen an. Dann laufen sie in den Garten.

Zuerst rollen sie eine große Kugel für den Bauch. Dann machen sie eine kleine Kugel für den Kopf. Emma holt eine Karotte aus der Küche. Das ist die Nase. Jonas nimmt zwei Steine für die Augen. Zum Schluss bekommt der Schneemann Papas alten roten Schal.

Am nächsten Tag scheint die Sonne. Es ist warm. Jonas und Emma laufen in den Garten. Dort liegen nur noch eine Karotte, zwei Steine und ein roter Schal.
`,
      questions: [
        { type: "choice", q: "Was ist in der Nacht passiert?",
          options: ["Es hat geregnet.", "Es hat geschneit.", "Es hat gestürmt."],
          answer: "Es hat geschneit." },
        { type: "truefalse", q: "Jonas und Emma bauen den Schneemann im Park.", answer: false },
        { type: "choice", q: "Was ist die Nase des Schneemanns?",
          options: ["ein Stein", "eine Karotte", "ein Knopf"],
          answer: "eine Karotte" },
        { type: "short", q: "Wem gehört der rote Schal?",
          accept: ["Papa", "Papas", "Vater", "Vaters"] },
        { type: "truefalse", q: "Der Kopf ist kleiner als der Bauch.", answer: true },
        { type: "choice", q: "Warum ist der Schneemann am nächsten Tag weg?",
          options: ["Die Kinder haben ihn kaputt gemacht.", "Er ist in der Sonne geschmolzen.", "Ein Hund hat ihn umgeworfen."],
          answer: "Er ist in der Sonne geschmolzen." }
      ]
    },

    /* =========================== ★★ STUFE 2 =========================== */

    {
      id: "turnbeutel",
      title: "Der verschwundene Turnbeutel",
      level: 2,
      body: `
Heute ist Donnerstag. Am Donnerstag hat die Klasse von Frau Klein Sport. Zum Glück ist Sport erst nach der Pause. Am Morgen fragt Frau Klein, ob alle Kinder ihren Turnbeutel dabeihaben. Nur Noah sucht und sucht.

„Mein Turnbeutel ist weg!“, ruft er. Er schaut unter seinem Tisch nach. Dann schaut er in der Garderobe nach. Nichts!

Lena will ihm helfen. „Wann hast du ihn zuletzt gesehen?“, fragt sie. Noah denkt nach. „Heute Morgen im Bus. Ich habe ihn neben mich auf den Sitz gelegt.“

Frau Klein ruft bei der Busfirma an. Nach zehn Minuten klingelt ihr Telefon. Der Busfahrer hat einen blauen Turnbeutel mit einem gelben Stern gefunden. „Das ist meiner!“, ruft Noah erleichtert.

In der Pause bringt der Busfahrer den Beutel zur Schule. Noah bedankt sich bei ihm. Von jetzt an hängt er seinen Turnbeutel immer an den Schulranzen.
`,
      questions: [
        { type: "choice", q: "An welchem Tag spielt die Geschichte?",
          options: ["am Montag", "am Donnerstag", "am Freitag"],
          answer: "am Donnerstag" },
        { type: "choice", q: "Wo sucht Noah zuerst?",
          options: ["unter seinem Tisch", "in der Garderobe", "im Bus"],
          answer: "unter seinem Tisch" },
        { type: "truefalse", q: "Noah hat den Turnbeutel im Bus vergessen.", answer: true },
        { type: "short", q: "Welche Farbe hat der Turnbeutel?",
          accept: ["blau", "blauer", "blaue"] },
        { type: "choice", q: "Wie fühlt sich Noah, als der Busfahrer den Beutel findet?",
          options: ["wütend", "erleichtert", "müde"],
          answer: "erleichtert" },
        { type: "truefalse", q: "Noah kann heute beim Sport mitmachen.", answer: true },
        { type: "choice", q: "Was macht Noah von jetzt an?",
          options: ["Er lässt den Turnbeutel zu Hause.", "Er hängt den Turnbeutel an den Schulranzen.", "Er gibt den Turnbeutel Lena."],
          answer: "Er hängt den Turnbeutel an den Schulranzen." }
      ]
    },

    {
      id: "brief",
      title: "Ein Brief vom Bauernhof",
      level: 2,
      body: `
Hosingen, den 14. Oktober

Liebe Oma,

ich bin jetzt schon zwei Tage mit meiner Klasse auf dem Bauernhof. Es ist super hier! Wir schlafen alle zusammen in einem großen Zimmer unter dem Dach.

Jeden Morgen stehen wir um sieben Uhr auf und helfen im Stall. Gestern habe ich zum ersten Mal eine Kuh gemolken. Das war gar nicht so leicht! Die Kuh heißt Berta und ist sehr lieb. Heute haben wir Eier aus dem Hühnerstall geholt. Ich habe elf Eier gefunden.

Am Nachmittag haben wir mit den Eiern einen Kuchen gebacken. Der war lecker! Nur Luis hat ein Ei fallen lassen. Alle haben gelacht, sogar Luis.

Morgen fahren wir wieder nach Hause. Ich freue mich schon auf mein Bett, aber ich werde Berta vermissen.

Am Sonntag komme ich dich besuchen. Dann erzähle ich dir alles!

Viele liebe Grüße
deine Ella
`,
      questions: [
        { type: "choice", q: "Was für ein Text ist das?",
          options: ["ein Brief", "ein Gedicht", "ein Rezept"],
          answer: "ein Brief" },
        { type: "choice", q: "An wen schreibt Ella?",
          options: ["an ihre Lehrerin", "an ihre Oma", "an Luis"],
          answer: "an ihre Oma" },
        { type: "truefalse", q: "Ella ist allein auf dem Bauernhof.", answer: false },
        { type: "short", q: "Wie heißt die Kuh?",
          accept: ["Berta"] },
        { type: "choice", q: "Wie viele Eier hat Ella gefunden?",
          options: ["sieben", "elf", "zwei"],
          answer: "elf" },
        { type: "truefalse", q: "Das Melken war für Ella ganz einfach.", answer: false },
        { type: "choice", q: "Wann besucht Ella ihre Oma?",
          options: ["morgen", "am Sonntag", "in zwei Tagen"],
          answer: "am Sonntag" }
      ]
    },

    /* ========================== ★★★ STUFE 3 ========================== */

    {
      id: "igel",
      title: "Der Igel im Winter",
      level: 3,
      body: `
Igel sind kleine Tiere mit vielen **Stacheln**. Ein erwachsener Igel hat ungefähr 6000 bis 8000 Stacheln auf dem Rücken. Wenn ein Igel Angst hat, rollt er sich zu einer Kugel zusammen. So können ihn Feinde nicht so leicht fressen.

Igel schlafen am Tag. Erst in der Dämmerung gehen sie auf Futtersuche. Sie fressen am liebsten Käfer, Raupen und Regenwürmer.

Im Herbst frisst der Igel besonders viel. Er braucht ein dickes Fettpolster, denn im Winter findet er kein Futter. Dann baut er sich ein Nest aus **Laub**, zum Beispiel unter einer Hecke oder in einem Holzhaufen. Ungefähr von November bis März hält er dort seinen **Winterschlaf**. In dieser Zeit schlägt sein Herz ganz langsam und sein Körper wird kühl. So braucht er nur sehr wenig Energie.

Du kannst Igeln helfen: Lass im Garten einen Laubhaufen liegen! Gib einem Igel aber nie Milch. Davon bekommt er Bauchschmerzen.
`,
      questions: [
        { type: "choice", q: "Wie viele Stacheln hat ein erwachsener Igel ungefähr?",
          options: ["600 bis 800", "6000 bis 8000", "60 000"],
          answer: "6000 bis 8000" },
        { type: "truefalse", q: "Igel suchen am Mittag nach Futter.", answer: false },
        { type: "choice", q: "Was macht ein Igel, wenn er Angst hat?",
          options: ["Er rennt schnell weg.", "Er rollt sich zu einer Kugel zusammen.", "Er klettert auf einen Baum."],
          answer: "Er rollt sich zu einer Kugel zusammen." },
        { type: "choice", q: "Warum frisst der Igel im Herbst so viel?",
          options: ["Weil er im Winter kein Futter findet.", "Weil er im Herbst noch wächst.", "Weil es im Herbst viele Äpfel gibt."],
          answer: "Weil er im Winter kein Futter findet." },
        { type: "short", q: "Woraus baut der Igel sein Nest?",
          accept: ["Laub", "Blätter", "Blättern"] },
        { type: "truefalse", q: "Im Winterschlaf schlägt das Herz des Igels schneller.", answer: false },
        { type: "choice", q: "Wie kannst du einem Igel helfen?",
          options: ["Ihm eine Schale Milch geben.", "Einen Laubhaufen im Garten liegen lassen.", "Ihn im Winter aufwecken."],
          answer: "Einen Laubhaufen im Garten liegen lassen." },
        { type: "short", q: "Was hast du Neues über Igel gelernt? Schreib einen Satz." }
      ]
    },

    {
      id: "pinguine",
      title: "Pinguine – Vögel, die nicht fliegen",
      level: 3,
      body: `
Pinguine sind Vögel. Sie haben Federn und legen Eier – aber fliegen können sie nicht. Dafür sind sie sehr gute Schwimmer. Ihre Flügel sind kurz und fest. Im Wasser benutzen sie die Flügel wie Paddel.

Fast alle Pinguine leben auf der Südhalbkugel der Erde, viele davon in der Antarktis. Am Nordpol gibt es keine Pinguine. Sie fressen Fische, kleine Krebse und Tintenfische.

Der größte Pinguin ist der **Kaiserpinguin**. Er wird über einen Meter groß. Kaiserpinguine leben im Eis der Antarktis. Dort ist es im Winter sehr kalt und stürmisch. Damit sie nicht frieren, stehen sie in großen Gruppen eng zusammen. Die Tiere am Rand wechseln immer wieder in die warme Mitte.

Beim Kaiserpinguin passt der Vater auf das Ei auf. Er trägt es ungefähr zwei Monate lang auf seinen Füßen. Eine Hautfalte am Bauch hält das Ei warm. In dieser Zeit frisst der Vater nichts! Die Mutter ist im Meer und sucht Futter. Ungefähr dann, wenn das Küken schlüpft, kommt sie zurück und füttert es.
`,
      questions: [
        { type: "truefalse", q: "Pinguine sind Vögel.", answer: true },
        { type: "choice", q: "Wofür benutzen Pinguine ihre Flügel?",
          options: ["zum Fliegen", "zum Schwimmen", "zum Graben"],
          answer: "zum Schwimmen" },
        { type: "truefalse", q: "Am Nordpol leben viele Pinguine.", answer: false },
        { type: "choice", q: "Warum stehen Kaiserpinguine eng zusammen?",
          options: ["damit sie nicht frieren", "damit sie besser schlafen", "damit sie Fische fangen"],
          answer: "damit sie nicht frieren" },
        { type: "short", q: "Wer passt beim Kaiserpinguin auf das Ei auf?",
          accept: ["Vater", "Papa", "Männchen"] },
        { type: "choice", q: "Wie lange trägt der Vater das Ei auf seinen Füßen?",
          options: ["ungefähr zwei Tage", "ungefähr zwei Wochen", "ungefähr zwei Monate"],
          answer: "ungefähr zwei Monate" },
        { type: "choice", q: "Welcher Satz passt am besten zum ganzen Text?",
          options: ["Pinguine sind Vögel, die nicht fliegen, aber sehr gut schwimmen.", "Pinguine leben am liebsten am Nordpol.", "Pinguine fressen nur Fische."],
          answer: "Pinguine sind Vögel, die nicht fliegen, aber sehr gut schwimmen." }
      ]
    },

    /* ========================= ★★★★ STUFE 4 ========================= */

    {
      id: "neuer-junge",
      title: "Der neue Junge",
      level: 4,
      body: `
Am Montagmorgen stand ein fremder Junge neben Frau Schmit an der Tür. Er war groß und dünn und hielt seinen Schulranzen mit beiden Händen fest.

„Das ist Matteo“, sagte Frau Schmit. „Er kommt aus Italien und ist ab heute in unserer Klasse.“

Matteo sagte nichts. Er schaute auf den Boden. Frau Schmit zeigte auf den freien Platz neben Lucie, und langsam setzte er sich hin.

Im Unterricht verstand Matteo nur wenige Wörter. Wenn die anderen lachten, lachte er nicht mit. In der Pause stand er allein an der Mauer und schaute den anderen beim Fußballspielen zu.

Lucie beobachtete ihn eine Weile. Dann ging sie zu ihm hinüber. „Willst du mitspielen?“, fragte sie und zeigte auf den Ball. Matteo zuckte mit den Schultern. Da zog Lucie ein Blatt Papier aus ihrer Jackentasche und malte schnell einen Ball und ein Tor. Matteo lächelte zum ersten Mal. Er nahm den Stift und malte einen Torwart dazu – so gut, dass Lucie staunte.

Ab diesem Tag brachte Lucie Matteo jeden Tag neue Wörter bei. Sie zeigte auf etwas und sagte das deutsche Wort. Matteo sagte dann das italienische Wort. So lernte Lucie, dass „Ball“ auf Italienisch „pallone“ heißt und „Danke“ „grazie“.

Zwei Wochen später sollte die Klasse ein Plakat über den Herbst machen. Matteo malte einen riesigen Baum mit roten, gelben und braunen Blättern. Alle Kinder kamen, um das Bild anzuschauen. „Wow!“, riefen sie.

Matteo wurde ein bisschen rot. Dann sagte er laut und deutlich: „Danke.“

Lucie grinste. „Prego“, antwortete sie.
`,
      questions: [
        { type: "choice", q: "Woher kommt Matteo?",
          options: ["aus Portugal", "aus Italien", "aus Frankreich"],
          answer: "aus Italien" },
        { type: "choice", q: "Wie fühlt sich Matteo am ersten Tag wahrscheinlich?",
          options: ["fröhlich und laut", "unsicher und schüchtern", "wütend und frech"],
          answer: "unsicher und schüchtern" },
        { type: "truefalse", q: "In der ersten Pause spielt Matteo mit den anderen Fußball.", answer: false },
        { type: "choice", q: "Warum malt Lucie einen Ball und ein Tor?",
          options: ["Weil ihr in der Pause langweilig ist.", "Weil Matteo die deutschen Wörter noch nicht gut versteht.", "Weil Frau Schmit es ihr gesagt hat."],
          answer: "Weil Matteo die deutschen Wörter noch nicht gut versteht." },
        { type: "short", q: "Was heißt „Danke“ auf Italienisch?",
          accept: ["grazie"] },
        { type: "choice", q: "„Matteo wurde ein bisschen rot.“ Was bedeutet das hier?",
          options: ["Er hatte Fieber.", "Er hat sich gefreut und war ein bisschen verlegen.", "Er war wütend auf die anderen Kinder."],
          answer: "Er hat sich gefreut und war ein bisschen verlegen." },
        { type: "truefalse", q: "Am Ende sagt Matteo ein deutsches Wort.", answer: true },
        { type: "choice", q: "Worum geht es in der Geschichte vor allem?",
          options: ["um ein spannendes Fußballspiel", "darum, wie ein neues Kind in der Klasse eine Freundin findet", "um einen Malwettbewerb"],
          answer: "darum, wie ein neues Kind in der Klasse eine Freundin findet" },
        { type: "short", q: "Was könntest du tun, wenn ein neues Kind in deine Klasse kommt? Schreib einen Satz." }
      ]
    },

    {
      id: "vianden",
      title: "Die Burg Vianden",
      level: 4,
      body: `
Im Norden von Luxemburg, ganz nah an der Grenze zu Deutschland, liegt die kleine Stadt Vianden. Hoch über der Stadt und dem Fluss **Our** steht auf einem Felsen eine mächtige Burg. Sie ist eine der größten Burgen in diesem Teil Europas.

Vor ungefähr 1000 Jahren fing man an, die Burg zu bauen. Immer wieder kamen neue Türme, Säle und Mauern dazu. Über 300 Jahre lang wurde an ihr gebaut. In der Burg wohnten die Grafen von Vianden. Sie waren reich und mächtig.

Später wohnte niemand mehr dort. Im Jahr 1820 verkaufte der König die Burg an einen Mann aus Vianden. Dieser Mann wollte schnell viel Geld verdienen. Deshalb verkaufte er alles, was er abbauen konnte: die Türen, die Fenster, die Holzbalken und sogar die Ziegel vom Dach. Ohne Dach drangen Regen und Schnee in die Burg ein. Langsam fielen die Mauern zusammen, und bald war die Burg nur noch eine **Ruine**.

Fast 160 Jahre lang blieb das so. Erst im Jahr 1977 bekam der luxemburgische Staat die Burg. Danach bauten Handwerker die Mauern, die Dächer und die Säle wieder auf. Dabei halfen ihnen alte Bilder, denn die Burg sollte wieder so aussehen wie früher.

Heute besuchen jedes Jahr sehr viele Menschen die Burg. Sie laufen durch die großen Säle und schauen von oben auf die Stadt. Im Sommer gibt es sogar ein Mittelalterfest mit Rittern, Musik und Essen wie vor vielen hundert Jahren.
`,
      questions: [
        { type: "choice", q: "Wo liegt Vianden?",
          options: ["im Süden von Luxemburg", "im Norden von Luxemburg, nah an Deutschland", "mitten in der Stadt Luxemburg"],
          answer: "im Norden von Luxemburg, nah an Deutschland" },
        { type: "short", q: "An welchem Fluss liegt Vianden?",
          accept: ["Our"] },
        { type: "truefalse", q: "Die Burg wurde in einem einzigen Jahr gebaut.", answer: false },
        { type: "choice", q: "Warum verkaufte der Mann die Türen, Fenster und Dachziegel?",
          options: ["Weil sie schon kaputt waren.", "Weil er schnell viel Geld verdienen wollte.", "Weil der König es ihm befohlen hatte."],
          answer: "Weil er schnell viel Geld verdienen wollte." },
        { type: "choice", q: "Warum wurde die Burg zur Ruine?",
          options: ["Weil es einen Krieg gab.", "Weil ohne Dach Regen und Schnee in die Burg kamen.", "Weil ein Feuer alles verbrannt hat."],
          answer: "Weil ohne Dach Regen und Schnee in die Burg kamen." },
        { type: "choice", q: "Was ist eine „Ruine“?",
          options: ["ein altes, kaputtes Gebäude", "ein neues Schloss", "ein großes Fest"],
          answer: "ein altes, kaputtes Gebäude" },
        { type: "truefalse", q: "Beim Wiederaufbau haben alte Bilder geholfen.", answer: true },
        { type: "choice", q: "Wie ist der Text aufgebaut?",
          options: ["Er erzählt die Geschichte der Burg von früher bis heute.", "Er erklärt Schritt für Schritt, wie man eine Burg baut.", "Er erzählt ein Märchen über einen Ritter."],
          answer: "Er erzählt die Geschichte der Burg von früher bis heute." }
      ]
    },

    /* ======================== ★★★★★ STUFE 5 ======================== */

    {
      id: "kuchen",
      title: "Wer hat den Kuchen genommen?",
      level: 5,
      body: `
Am Sonntagmorgen roch das ganze Haus nach Äpfeln und Zimt. Oma Rosa hatte einen Apfelkuchen gebacken und mit Puderzucker bestreut. Sie stellte ihn zum Abkühlen auf die Fensterbank in der Küche. Die Fensterbank war so hoch, dass Lara nur mit ausgestrecktem Arm hinaufreichen konnte.

„Um drei Uhr gibt es Kuchen“, sagte Oma. „Und bis dahin bleiben alle Finger weg!“

Als Oma um drei Uhr in die Küche kam, stieß sie einen Schrei aus. Ein großes Stück fehlte! „Jetzt brauchen wir eine Detektivin“, sagte sie und schaute Lara an. Lara holte sofort ihr Notizbuch und eine Lupe.

Zuerst untersuchte sie die Küche. Neben der Fensterbank stand ein Stuhl. Lara wunderte sich, denn normalerweise stand dieser Stuhl immer am Tisch. Auf dem Sitz entdeckte sie ein paar Krümel.

Dann befragte sie die **Verdächtigen**. Papa saß im Wohnzimmer und las Zeitung. „Ich war die ganze Zeit hier“, sagte er. „Außerdem mag ich keinen Zimt, das weißt du doch.“ Lara notierte: Papa – mag keinen Zimt.

Danach ging sie zu Fips, dem Hund. Fips lag in seinem Korb und schnarchte leise. Lara untersuchte sein Fell und seine Schnauze ganz genau. Sie fand kein einziges Krümelchen. „Außerdem kann ein Hund keinen Stuhl schieben“, dachte sie.

Zum Schluss fand sie ihren kleinen Bruder Ben im Garten. Er war vier Jahre alt und spielte mit seinem Bagger im Sandkasten. „Warst du in der Küche?“, fragte Lara. Ben schüttelte heftig den Kopf. „Nein! Ich war die ganze Zeit hier draußen!“

Aber Lara sah genau hin. Auf Bens dunkelblauem Pullover waren weiße Flecken. Und an seiner Nasenspitze klebte etwas Weißes, Süßes.

Lara klappte ihr Notizbuch zu. „Der Fall ist gelöst“, sagte sie.

Ben wurde rot. „Der Kuchen hat so gut gerochen“, murmelte er. „Ich wollte nur ein ganz kleines Stück probieren.“

Oma lachte und strich ihm über den Kopf. „Dann bekommst du nachher eben ein kleineres Stück“, sagte sie. „Und unsere Detektivin bekommt das größte.“
`,
      questions: [
        { type: "choice", q: "Was für einen Kuchen hat Oma Rosa gebacken?",
          options: ["einen Schokoladenkuchen", "einen Apfelkuchen", "einen Käsekuchen"],
          answer: "einen Apfelkuchen" },
        { type: "choice", q: "Warum wundert sich Lara über den Stuhl?",
          options: ["Weil der Stuhl kaputt ist.", "Weil er sonst immer am Tisch steht.", "Weil Oma keine Stühle in der Küche mag."],
          answer: "Weil er sonst immer am Tisch steht." },
        { type: "choice", q: "Was ist ein „Verdächtiger“?",
          options: ["jemand, der vielleicht etwas Verbotenes getan hat", "jemand, der bei der Polizei arbeitet", "jemand, der sehr gut backen kann"],
          answer: "jemand, der vielleicht etwas Verbotenes getan hat" },
        { type: "truefalse", q: "Papa sagt, dass er keinen Zimt mag.", answer: true },
        { type: "choice", q: "Welcher Grund im Text zeigt, dass Fips es nicht war?",
          options: ["Fips war nicht zu Hause.", "Ein Hund kann keinen Stuhl schieben.", "Fips mag keine Äpfel."],
          answer: "Ein Hund kann keinen Stuhl schieben." },
        { type: "short", q: "Was klebte an Bens Nasenspitze? Lies genau – der Anfang der Geschichte hilft dir.",
          accept: ["Puderzucker", "Zucker"] },
        { type: "truefalse", q: "Als Lara Ben zum ersten Mal fragt, sagt er die Wahrheit.", answer: false },
        { type: "choice", q: "Warum brauchte der Dieb wahrscheinlich einen Stuhl?",
          options: ["Weil er müde war.", "Weil er klein war und nicht an die hohe Fensterbank kam.", "Weil er auf dem Stuhl essen wollte."],
          answer: "Weil er klein war und nicht an die hohe Fensterbank kam." },
        { type: "choice", q: "Wie reagiert Oma am Ende?",
          options: ["streng und wütend", "freundlich und lustig", "traurig und enttäuscht"],
          answer: "freundlich und lustig" },
        { type: "short", q: "Welcher Hinweis hat Lara am meisten geholfen? Begründe deine Antwort." }
      ]
    },

    {
      id: "plastik",
      title: "Plastik im Meer",
      level: 5,
      body: `
Plastik ist überall: Flaschen, Tüten, Zahnbürsten, Spielzeug und viele Verpackungen sind aus Plastik. Es ist leicht, billig und geht nicht so schnell kaputt. Genau das ist aber auch ein Problem.

Jedes Jahr landen Millionen Tonnen Plastik im Meer. Manches wird am Strand liegen gelassen oder von Schiffen ins Wasser geworfen. Viel Plastikmüll kommt aber auch aus Flüssen. Wind und Regen tragen Müll von den Straßen in Bäche und Flüsse – und die Flüsse fließen ins Meer. Deshalb kann sogar Müll aus einem Land ohne Meer, wie Luxemburg, im Meer landen.

Im Meer verschwindet das Plastik nicht einfach. Eine Plastikflasche braucht viele hundert Jahre, bis sie ganz zerfallen ist. Durch Sonne, Salzwasser und Wellen zerbricht das Plastik langsam in immer kleinere Stücke. Am Ende sind die Teilchen so winzig, dass man sie kaum noch sehen kann. Man nennt sie **Mikroplastik**.

Für die Tiere im Meer ist das gefährlich. Meeresschildkröten verwechseln Plastiktüten manchmal mit Quallen, die sie gerne fressen. Seevögel halten bunte Plastikteile für Futter. Mit einem Magen voller Plastik fühlen sich die Tiere satt, obwohl sie nichts **Nahrhaftes** gegessen haben. Andere Tiere verfangen sich in alten Fischernetzen und können sich nicht mehr befreien. Mikroplastik wird von Muscheln und kleinen Fischen gefressen. So kann es über die Nahrung sogar wieder auf unseren Tellern landen.

Was können wir tun? Jeder kann ein bisschen helfen. Statt Plastikflaschen zu kaufen, kann man eine Trinkflasche benutzen und sie immer wieder auffüllen. Zum Einkaufen kann man einen Stoffbeutel mitnehmen. Müll gehört in den richtigen Mülleimer, damit er recycelt werden kann. Und wenn du draußen Müll siehst, kannst du ihn aufheben – zum Beispiel mit deiner Klasse bei einer Müllsammelaktion.

Wenn viele Menschen kleine Dinge ändern, kann das zusammen einen großen Unterschied machen.
`,
      questions: [
        { type: "choice", q: "Warum benutzen die Menschen so viel Plastik? Welcher Grund steht im Text?",
          options: ["Weil es leicht und billig ist.", "Weil es gesund ist.", "Weil es schnell zerfällt."],
          answer: "Weil es leicht und billig ist." },
        { type: "truefalse", q: "Müll aus Luxemburg kann im Meer landen, obwohl Luxemburg kein Meer hat.", answer: true },
        { type: "choice", q: "Wie kommt Müll aus Luxemburg ins Meer?",
          options: ["mit dem Flugzeug", "über Bäche und Flüsse", "mit dem Zug"],
          answer: "über Bäche und Flüsse" },
        { type: "short", q: "Wie nennt man die winzigen Plastikteilchen?",
          accept: ["Mikroplastik"] },
        { type: "choice", q: "Warum fressen Meeresschildkröten manchmal Plastiktüten?",
          options: ["Weil sie Plastik gerne mögen.", "Weil sie die Tüten mit Quallen verwechseln.", "Weil sie sonst kein Futter finden."],
          answer: "Weil sie die Tüten mit Quallen verwechseln." },
        { type: "truefalse", q: "Ein Tier mit einem Magen voller Plastik ist gut ernährt.", answer: false },
        { type: "choice", q: "Was bedeutet „nahrhaft“?",
          options: ["etwas, das dem Körper Kraft und Energie gibt", "etwas, das sehr nass ist", "etwas, das sehr teuer ist"],
          answer: "etwas, das dem Körper Kraft und Energie gibt" },
        { type: "choice", q: "Wie kann Mikroplastik auf unseren Tellern landen?",
          options: ["Es wird beim Kochen ins Essen gemischt.", "Fische und Muscheln fressen es, und wir essen dann die Fische und Muscheln.", "Es fällt mit dem Regen auf den Teller."],
          answer: "Fische und Muscheln fressen es, und wir essen dann die Fische und Muscheln." },
        { type: "choice", q: "Was will dieser Text vor allem?",
          options: ["Er will informieren und zeigen, wie man helfen kann.", "Er will eine lustige Geschichte erzählen.", "Er will, dass man mehr Plastikspielzeug kauft."],
          answer: "Er will informieren und zeigen, wie man helfen kann." },
        { type: "short", q: "Was kannst du selbst tun, damit weniger Plastik im Meer landet? Nenne zwei Ideen." }
      ]
    }

  ]
};
