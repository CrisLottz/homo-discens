// English, the language of the map unless the browser asks for another one that exists here.
//
// Everything a person reads is in this folder, one file per language with the same keys; check.mjs compares them.
// {a/b} is a text that changes with the figure: a for the man, b for the woman. The strength and running tests use
// it so that each level is as hard for both: https://strengthlevel.com/strength-standards for the lifts, and for
// 10 km the 16 % between average times: https://marathonhandbook.com/how-long-does-it-take-to-run-10k/
LANG.en = {
  name: "English",
  levels: ["Untouched", "Beginner", "Apprentice", "Practitioner", "Advanced", "Expert"],
  regions: {
    cerebro: ["Brain", "What you understand"], ojos: ["Eyes", "What you see and make others see"], oidos: ["Ears", "What you make sound"], boca: ["Mouth", "What you say"],
    hombros: ["Shoulders", "What you carry"], pulmones: ["Lungs", "What you endure"], corazon: ["Heart", "What you feel"], estomago: ["Stomach", "What you eat and feed others"],
    brazos: ["Arms", "Your strength"], oficios: ["Palm", "Your trades"], destreza: ["Fingers", "Your dexterity"], pelvis: ["Pelvis", "Your intimacy"], piernas: ["Legs", "How you move"], pies: ["Feet", "How far you go"],
  },
  figures: {
    hombre: ["Man", "Engraving: Epitome by Andreas Vesalius, Wellcome Collection, CC BY 4.0"],
    mujer: ["Woman", "Engraving: Gérard de Lairesse for Govert Bidloo, 1690, public domain"],
  },
  views: { todo: ["All"], se: ["What I know"], alcance: ["Within reach", "You don't know them yet, but they connect to two or more that you do."], falta: ["To learn"], oxidadas: ["Rusty"], dudas: ["To confirm"], mias: ["Added by me"] },
  topics: {
    idiomas: "Do you speak another language besides your own?", cocina: "Do you cook?", gente: "Are you good with people?", fuerza: "Do you train strength or a combat sport?",
    computo: "Are you good with computers?", instrumento: "Do you sing or play an instrument?", sociedad: "Do you like to understand why people and countries are the way they are?",
    aire: "Do you like to travel, or to sleep far from the city?", negocio: "Have you sold something or started a business?", dinero: "Do you keep track of your money?", cargo: "Have other people depended on your work?",
    imagen: "Do you draw, paint or design?", camara: "Do you watch films closely, or make photos and videos?", publico: "Do you dare to speak in front of a group?", manos: "Do you fix things instead of calling someone?",
    cuidado: "Do you look after a home, someone ill or an animal?", hijos: "Do you have children, or look after any?", juegos: "Is there a game you take seriously?", aguante: "Do you run, swim or cycle?",
    equipo: "Do you play a ball sport or a target sport?", baile: "Do you dance?", volante: "Can you drive?", escribir: "Do you write, even if nobody reads it?", caracter: "Have you worked on your character on purpose?",
    ser: "Have you worked on the kind of {man/woman} you want to be?", musica: "Is music more than a background to you?", ciencia: "Do you read about nature or the universe for pleasure?", numeros: "Do you get along with numbers?",
    gusto: "Do people notice how you dress, or how you keep your home?", bebida: "Do you make or taste drinks?", taller: "Do you make objects?", riesgo: "Have you tried a board sport, climbing or diving?",
    conversar: "Can you say the hard things, such as \"I'm sorry\" or \"help me\"?", sentir: "Can you put a name to what you feel?", mover: "Do you walk, stretch or look after how your body moves?",
    infancia: "Have you climbed trees, skipped rope or played in the street?", lectura: "Do you read, or stop to look closely at things?", naturaleza: "Can you read the countryside: its plants, its clouds, its stars?",
    ayuda: "Could you help a stranger in an emergency, or do you help a cause?", intimidad: "Do you want to include your intimate life?",
  },

  // ---- small pieces of grammar
  low: (name) => (/^(.[A-Z0-9]|English|Spanish|French|Italian|Portuguese|German|Mandarin|Japanese|Rubik)/.test(name) ? name : name[0].toLowerCase() + name.slice(1)), // "PC repair" and "French" stay, "Piano" -> "piano"
  list: (names, last = "and") => (names.length < 2 ? names.join("") : `${names.slice(0, -1).join(", ")} ${last} ${names.at(-1)}`),
  or: "or",
  role: (role) => role, // the name of a role for each figure is written in the skill itself
  roles: (first, second) => first + (second ? ` and ${second}` : ""),

  // ---- the page
  ui: {
    map: "Map of skills around a human body", owner: "Map of", yourName: "your name", show: "What to show", filters: "Filters", ask: "Ask me questions", options: "Options",
    language: "Language", background: "Background", paper: "Old paper", dark: "Dark", figure: "Figure", cover: "Darken private parts", pelvis: "Include Pelvis in the image",
    load: "Open data", save: "Save data", image: "Save image", code: "Code and download", back: "See the whole body", questions: "Questions", close: "Close",
    title: { "": (n) => `What ${n} knows`, falta: (n) => `What ${n} can learn`, alcance: (n) => `What ${n} has within reach`, oxidadas: (n) => `What ${n} let rust`, dudas: (n) => `What ${n} has to confirm` }, anyone: "What a human being can know",
    seen: (n, all) => `${n} of ${all}`, seenLong: (n, all) => `Showing ${n} of ${all} skills. Remove the filters`,
    skills: (n, all) => `${n} of ${all} skills`, links: (n, all) => `${n} of ${all} connections`, linked: (n) => `${n} connections`,
    icons: "Icons: game-icons.net, CC BY 3.0", yours: "Make your map at", file: "map", badFile: "That file is not a Homo Discens map. Choose the .json you saved with “Save data”.",
    rusty: "Rusty", unsure: "To confirm.", rustyLevel: (level) => `${level}, rusty`, ofFive: (n) => `${n} of 5`, mark: "Mark what you have already done", again: "I practice it again", dropped: "I haven't practiced it for a while", still: "I still practice it",
    linkedTo: "It connects to", linkWith: "Connect to another skill", remove: "Remove from the map", byYou: "you connected it",
    ownTests: ["You did it once, from start to finish", "You do it without help", "You do it often and it shows", "People seek you out or pay you for it", "Others learn from you"],
    guide: "How to read the map", notes: [["We are all born equal;", "what you learn", "is drawn on you."], ["No skill grows", "on its own."]],
  },
  plane: {
    open: "Open plane", where: "Where to look", branches: "Branches", mini: "Small map of the plane", sign: (field) => `Branch: ${field}`, all: "The thirty branches", intro: "Each one leaves a part of the body, grows its skills and ends in an ascension.",
    soon: "Being written", onBody: "On the body", count: (n, all) => `${n} of ${all} skills`, masters: (n) => `${n} ${n === 1 ? "Master" : "Masters"}`, about: (ascension, n, all) => `${ascension}. ${n} of ${all}`,
    master: "Master", rare: "A feat that about one in a hundred people of the trade have. One of the two is enough.", rareHere: "Anyone can try it and few people ever manage it. One of the two is enough.", waits: "It waits on the sheet until its branch is written. Its feats will come with the branch.", when: "When and where?", wait: (n) => `The feat already counts. The stars come with the five tests: ${n} to go.`,
    famous: "People who did it", arrived: "Those who got there", theirStory: "Each name opens their story on Wikipedia.", articleIn: (code) => `Article in ${{ es: "Spanish", it: "Italian", fr: "French", de: "German", pt: "Portuguese", ca: "Catalan" }[code] ?? code}`,
    leads: "It leads to", steps: (ascension, n, all) => `${ascension}: ${n} of ${all} conditions`, ascension: (field) => `Ascension of ${field}`, lit: (title) => `Lit. Title: ${title}`, off: (n, all) => `${n} of ${all} conditions`,
    rule: (n) => `It lights up when all ${n} are true at the same time. A rusty skill doesn't count until you practice it again.`, has: (name, n, need) => `${name}: ${n} of ${need}`, reached: (n, all) => `${n} of ${all}`,
    whole: "See the whole branch", saveBranch: "Save image of the branch", blank: "This branch is still being written: its places are blank, waiting for their skills.", begun: "This branch is still being written. What it already has came out of the sheet; the rest of its places are blank.", later: "What this ascension asks for will be written with the rest of the branch.", grows: "It grows from", goesOn: (field) => `It goes on in a branch: ${field}`, inside: "In the branches",
    rises: (ascension) => `${ascension} lights up`, falls: (ascension) => `${ascension} goes out`, mastered: (name) => `${name}: Master`, follow: (field) => `Go on with ${field}`,
    key: "Near the body, what nearly everyone does; far from it, what takes years or a teacher.",
    ranks: ["Nearly everyone has done it: it grows next to the body.", "It is common: it grows near the body.", "A hobby or a subject: it grows half way out.", "It takes years or a teacher: it grows far from the body.", "A rare pursuit: as far from the body as it gets."],
    guide: [
      ["The body", "Everything starts at the part of the body that puts in the most: what you understand comes out of the brain, what you carry out of the shoulders and what you feed others out of the stomach."],
      ["Near or far", "In each part, what nearly everyone has done grows next to the body, and what takes years or a teacher ends up farther away. The distance doesn't say how much something is worth, but how many people do it."],
      ["Inside the frame", "The sheet holds what any person on Earth has at hand, whatever their job or their country: walking, telling a story, saying sorry, keeping accounts. Anyone can begin, and becoming a Master still takes years."],
      ["Outside the frame", "What belongs to one place, one taste or one trade goes on outside, in thirty branches: each language, each sport, each science. Every branch comes out of something general on the sheet, such as Mathematics out of doing sums. They are written one by one: the ones to come show their places blank, and when one is written it takes its skills from the sheet."],
      ["The sky", "Each branch ends in an ascension: an engraving that only lights up for those who reach mastery."],
      ["Why like this", "The scholars of the Renaissance called the human being a little world, made to the measure of the great one. In their almanacs, the Zodiac Man tied each part of the body to a sign of the sky with a line. Here the line ties it to what it can come to know."],
    ],
  },
  sieve: {
    branches: "Branches", search: "Search for a skill", closeIt: "Close the filters", see: "Show", from: "From level", parts: "Parts of the body", links: "Connections", all: "All", mine: "Between what I know", none: "None",
    found: (n) => (n === 1 ? "1 skill" : `${n} skills`), empty: "None matches all of that. Remove a filter.", clear: "Remove the filters",
  },
  quiz: {
    closeIt: "Close the questions", previous: "Back to the previous one", finish: "Finish here", next: "Continue", none: "None of these",
    hello: "What can you do?", have: (n) => `Your map already has ${n} ${n === 1 ? "skill" : "skills"}. With about twenty questions I'll look for the missing ones.`, intro: "Answer about twenty questions and your map fills in. At the end you add what is missing in your own words.",
    stays: "Your answers stay in this browser.", start: "Start", byHand: "I'd rather fill it in by hand",
    number: (n, found) => `Question ${n}. ${found}`, found: (n) => (n ? `You have ${n} ${n === 1 ? "skill" : "skills"} so far.` : ""),
    intimate: "It covers dating, consent, health and life as a couple. It stays out of the image you save unless you turn it on in Options.",
    already: (have, more) => `Your map already has ${have}.${more ? ` Anything else, like ${more}?` : ""}`, like: (some) => `For example, ${some}.`,
    yes: "Yes", yesMore: "Yes, there's more", before: "I used to", no: "No", noMore: "No, that's all", skip: "I'd rather skip it",
    what: "What, exactly?", whatBefore: "What did you do?", openEach: "Open each one and mark everything you have done.",
    guessing: "Let me guess", guess: (name) => `You also know something about ${name}.`, because: (about) => `I say so because of ${about}.`, right: "You got it", wrong: "No, I don't",
    howFar: "How far did you get?", hardest: "Mark everything you have done.", hardestEach: "Mark everything you have done in each one.",
    else: "What else can you do?", write: "Write it in your own words, separated by commas. If it isn't on the map, I'll make room for it.", example: "play the ukulele, speak Frisian, make origami", others: "Other skills", nothing: "Nothing is missing",
    understood: "This is what I understood", fix: "Correct the name or the part of the body if you need to.", same: (name) => `It's “${name}”`, newIn: (region) => `New in ${region}`, called: "Name", where: (name) => `Where ${name} goes`, drop: (name) => `Remove ${name}`, add: "Add to the map",
    begins: "Your map starts here", hits: (n, all) => ` I guessed ${n} of ${all}.`, highest: "The highest on your map", nearest: "What connects most to what you know",
    see: "See my map", keep: (n) => `Keep asking (${n} left)`, another: "Add another",
  },

  // ---- reading what someone types: other ways to say a skill, and the words that say where a new one goes
  also: `
digital: use a computer, using computers, computers, computer, internet, smartphone, word, email, office software | matematicas: math, maths, algebra, calculus
oratoria: speak in public, speaking in public, presentations, giving talks | narrar: tell stories, telling stories
humor: jokes, telling jokes, comedy, stand up, standup | actuacion: theater, theatre, act | canto: sing, karaoke | viento: saxophone, sax, flute, trumpet, clarinet, trombone
bateria: percussion, drumming | bajo: bass guitar | composicion: compose, write songs, songwriting, writing songs
cocina: cook | parrilla: grill, bbq, barbecue | reposteria: cakes, desserts, bake cakes, baking cakes | panaderia: bread, bake bread, bake, baking | cocteleria: cocktail, mixology, bartending, mix drinks
cafe: barista | huerto: gardening, garden, grow plants | fermentacion: brewing, brew beer, homebrewing, make beer
futbol: football
correr: run, jogging, jog | natacion: swim | ciclismo: bike, biking, bicycle, ride a bike, riding a bike | meditacion: meditate, mindfulness
salsa: salsa dancing, bachata, merengue | urbano: hip hop, breakdance, breakdancing, breaking | conducir: drive, drive a car
montana: alpinism | pesca: fish | viajar: travel, traveling, travelling
dibujo: draw, illustration, sketching | pintura: paint | video: edit videos, make videos, videos | fotografia: photos, take photos, take pictures
caligrafia: lettering | estilo: fashion, style | interiores: decorating, decoration | arte: museums, art | cine: movies, films, watch movies
costura: sew | carpinteria: woodworking, wood, furniture, make furniture | electricidad: electricity, wiring | mecanica: fix cars, cars, auto repair | fontaneria: fix pipes
alfareria: ceramics, clay | impresion3d: 3d printer, print in 3d
finanzas: saving, save money, budgeting, budget | inversion: invest, stocks, stock market | vender: sell, sales | emprender: business, my business, entrepreneurship, entrepreneur, startup, startups | liderazgo: lead, lead teams, management | negociar: negotiate
ensenar: teach, tutoring, tutor | proyectos: manage projects | hogar: cleaning, clean, housekeeping, laundry | crianza: parenting, babysitting, babysit, look after children, kids | cuidar: nursing, care for the elderly
animales: dogs, train dogs, dog training, pets, cats | escritura: write, write stories | poesia: poems, write poems | diario: diary, journal, write a diary | voluntariado: volunteer, help others
escuchar: listen, give advice | gente: make friends, socializing, socialize, talk to people | autocontrol: discipline, patience | auxilios: cpr
derecho: contracts, paperwork, legal paperwork | biologia: evolution | paleontologia: dinosaurs | astronomia: telescope, telescopes | ajedrez: play chess
magia: magic tricks, magic, card tricks | cubo: rubik, rubiks cube | modelismo: model kits, miniatures, warhammer | seduccion: flirting, flirt, dating | placer: sex
buenpadre: fatherhood, being a father, being a dad, dad | buenamadre: motherhood, being a mother, being a mom, mom
gen-preguntar: curiosity, open questions | gen-lenguaje: nonverbal communication, gestures | gen-conversacion: small talk, chatting, talking, people skills, social skills
gen-agradecer: gratitude, thanks | gen-disculpa: saying sorry, sorry, apology | gen-pedir: seeking help, therapy | gen-vecinos: neighbour, neighbours, neighbourhood
gen-padres: caregiving, aging parents | gen-empatia: compassion, emotional intelligence | gen-perdonar: forgiveness, letting go | gen-duelo: grief, mourning, bereavement
gen-mesa: dinner party, family dinner | fil-asombro: asking big questions, wonder, curiosity about everything | fil-cambiar: admitting i was wrong, open mindedness, being open minded
psi-habitos: building habits, breaking bad habits, quitting a bad habit, routines, atomic habits | psi-estres: stress, stress management, coping, managing stress
psi-emociones: emotions, naming emotions, emotional awareness, alexithymia, wheel of emotions | sal-emergencia: heart attack signs, warning signs
cue-tiempo: weather forecasting, reading clouds, meteorology | cue-respirar: breathwork, breathing exercises | cue-descanso: recovery, sleep and recovery
cue-fuego: campfire, bushcraft fire, fire starting | cue-levantar: posture, lifting boxes, carrying loads, ergonomics | cue-defensa: self defence, krav maga
cue-nudos: rope work, tying knots, splicing, knots | cue-equilibrio: balance training, proprioception | cue-comba: skipping rope, double dutch, rope skipping
cue-movilidad: flexibility, stretching, mobility work | cue-caminar: walk, walking every day, hiking in town | cue-caer: how to fall, breakfall
rel-silencio: silent retreat, silence, contemplative prayer | len-propia: mother tongue, correct usage | leer: reading books, read, books, read books, novels
cuentas: mental math, mental arithmetic, arithmetic, adding up, sums | raices: genealogy, family tree, family history | plantas: plants, recognizing plants, wildflowers, herbs
mirar: observing, observation, noticing things | estrellas: stars, stargazing, constellations, the moon | ritmo: rhythm, clapping, beat
instrumento: play an instrument, instrument, musical instrument, play music | otralengua: languages, foreign languages, second language, foreign language, another language
conservar: canning, pickling, pickles, jam, preserves | lanzar: throwing, catching, frisbee, play catch | trepar: climbing trees, climb trees, tree climbing
arreglar: repairs, fix things, repair things, fixing | herramientas: tools, hammer, drill, diy | tejer: knitting, knit, crochet, weaving, braiding, basketry
letra: penmanship, write by hand, writing by hand | jugar: board games, board game, dominoes, checkers, backgammon, card games | bailar: dance`,
  hints: [
    ["oidos", /\b(play the|harp|ukulele|accordion|marimba|cello|banjo|harmonica|music\w*|songs?|sound|podcast\w*)\b/], ["boca", /\b(speak\w*|language|russian|korean|arabic|latin|greek|dutch|hebrew|hindi|polish|voice|impressions|accents)\b/],
    ["estomago", /\b(cook\w*|food|sushi|pasta|pizza|tacos|cheese|chocolate|sauces?|drinks?|tea)\b/], ["piernas", /\b(danc\w*|ballet|skat\w*|volley\w*|jump\w*|driv\w*|truck|tractor|horses?|riding|ski\w*)\b/],
    ["brazos", /\b(karate|taekwondo|muay|mma|wrestl\w*|golf|padel|ping|throw\w*|train\w*|strength|rugby|softball)\b/], ["pulmones", /\b(breath\w*|endurance|whistl\w*|triathlon|marathon)\b/],
    ["ojos", /\b(design\w*|photo\w*|video\w*|makeup|hair\w*|tattoo\w*|watching|birds?|birdwatching|maps|graffiti|engraving)\b/], ["destreza", /\b(games?|playing|domino\w*|poker|origami|knit\w*|crochet\w*|embroider\w*|nails|knots|cards|darts)\b/],
    ["oficios", /\b(fix\w*|repair\w*|build\w*|install\w*|craft\w*|make|making|tools?|masonry|leather|glass|soap|candles?|pruning)\b/], ["pies", /\b(travel\w*|explor\w*|hunt\w*|cav\w*|outdoors|trails?)\b/],
    ["corazon", /\b(car(?:e|ing)|love|forgiv\w*|pray\w*|prayer|empathy|kids|grandparents|gratitude)\b/], ["hombros", /\b(manag\w*|organi\w*|negotiat\w*|accounting|taxes|work)\b/], ["pelvis", /\b(sex|sexual\w*|intima\w*|erotic\w*)\b/],
  ],
  opening: /^(i know how to|know how to|how to|i am good at|i m good at|i m good with|good at|i like to|i like|i love to|i love|i can|i do|i also|i|also|and|can|play the|playing the|play|playing|speak|speaking|do|doing|make|making|practice|study|train|a bit of|some|to|a|an|the|in|with)\s+/,
  small: ["of", "the", "and", "in", "to", "a", "with", "for"],
  joints: ["and"],

  // ---- the skills: id | name | role | five tests, from beginner to expert, separated by ";" | a feat | another feat. A test is something you can show
  // you did, and a feat makes you a Master. The ones of WAITING, in src/skills.js, have no feats until their branch is written.
  skills: `
memoria | Memory | Mnemonist | You remember the names of a new group; You use a memory palace for a list of 20; You memorize a whole deck of cards; You compete in memory sports; You break a record | You hold a national or world memory record | You recite from memory a work of thousands of lines
historia | History | Historian | You put ten key events in order; You explain the causes of a war or a revolution; You weigh sources that contradict each other; You do research in archives; You write the reference work on a subject
geografia | Geography | Geographer | You place 50 countries on a map; You place almost all of them, with their capitals; You explain a country by its terrain, climate and neighbors; You make maps or regional analyses; You teach or research geography | A map or an atlas of yours is used across a whole country | You draw the first good map of a place that had none
digital | Digital life | Netizen | You spot a fake message before you click; You keep copies of your photos and papers, and have already got something back from them; You make a spreadsheet that does the sums for you; You fix the computer problems of your family or your office; You teach others to use it, and they stop calling you | You teach thousands who had never touched a computer to use one | A guide of yours keeps thousands from falling for a scam
matematicas | Mathematics | Mathematician | You work out percentages and ratios without a calculator; You handle algebra and functions with ease; You apply calculus to a problem of your own; You write correct proofs; You publish a new result
economia | Economics | Economist | You explain inflation, interest and supply; You read economic news critically; You compare countries' models using data; You analyze markets or policies for a living; Your ideas shape a policy
biologia | Biology | Biologist | You explain what cells and DNA are; You explain natural selection with an example; You use a microscope and know what you are looking at; You work in a lab or in the field; You describe something nobody knew
ajedrez | Chess | Chess player | You play a whole game without breaking a rule; You win with basic checkmates and tactics; You reach an Elo of 1500; You reach 2000 or win a local tournament; You earn an international title
derecho | Legal paperwork | Scrivener | You read a contract and understand what it binds you to; You handle a legal procedure yourself; You draft a contract that gets used; You win a claim or an appeal in writing, without a lawyer; You get paid to handle other people's contracts and paperwork | You win on your own a case that changes a rule for everyone | With your paperwork, hundreds of people get their papers, a home or a pension
auxilios | First aid | First aider | You know which number to call and what to say; You treat a cut, a burn and a nosebleed; You take a course and practice CPR on a dummy; You help someone in a real emergency until the ambulance comes; You teach first aid, or serve in a rescue squad | Someone you brought back with CPR is alive today | You train thousands of people in first aid
botanica | Botany | Botanist | You recognize ten plants from your area; You keep several species alive for a year; You identify an unknown plant with a key; You make a herbarium, or grafts that take; You describe a species
astronomia | Astronomy | Astronomer | You recognize five constellations; You find planets with a telescope; You photograph the deep sky; You contribute observations to scientific projects; You discover an object
estadistica | Statistics | Statistician | You tell mean, median and correlation apart; You catch a misleading chart; You analyze your own data with the right test; You design experiments or models that guide decisions; You develop new methods
fisica | Physics | Physicist | You explain Newton's laws with examples; You solve problems on energy and electricity; You understand relativity and quantum physics, equations included; You work or do research in physics; You publish a discovery
quimica | Chemistry | Chemist | You read the periodic table; You balance a reaction and predict its products; You do simple syntheses safely; You work in a lab; You create a new compound or process
paleontologia | Paleontology | Naturalist | You put the eras in order and know what lived in each; You explain the five great extinctions; You read papers on the subject and compare hypotheses; You work on a dig or in a collection; You describe a species
cine | Film | Cinephile | You choose films by who directs them; You notice the framing, the editing and the cinematography; You have seen more than 200 and back your ratings with arguments; You publish reviews or direct a short; You make or study films for a living
estilo | Dressing well | Dandy | You know your measurements and buy your size; You match cut and color to your body; You have a style of your own that others recognize; You order made-to-measure clothes and advise others; You design clothes that others wear | The way you dress is copied in several countries | Millions wear something you made fashionable
fotografia | Photography | Photographer | You frame with intention; You handle aperture, speed and ISO; You make a series with an idea behind it; You get paid for your photos; You exhibit or publish your work | A photo of yours goes around the world | A museum buys your photos
dibujo | Drawing | Illustrator | You draw an object and people recognize it; You handle proportion and perspective; You draw people from memory in several poses; You sell illustrations or publish a work; Your line is recognized without a signature | Children in several countries recognize a character you drew | You draw something huge from memory, and nothing is missing
interiores | Interior design | Interior designer | You arrange your room with an idea; You choose light, color and furniture that go together; You redo a whole room; You design spaces for clients; Your projects get published
video | Video editing | Editor | You cut and join clips so they make sense; You edit with music, titles and rhythm; You publish a video that people watch to the end; You edit for clients; You cut a feature film
pintura | Painting | Painter | You mix the color you are after; You finish a painting from life; You master a technique, oil or watercolor; You sell paintings; You have a solo show
arte | Art history | Curator | You recognize ten works and their period; You tell movements apart by their style; You explain a work by its context; You work in a museum or publish; You organize an exhibition
caligrafia | Calligraphy | Calligrapher | You write in a clear, even hand; You master one alphabet with a pen; You compose a whole sheet; You take commissions; You create your own typeface
escucha | Music listening | Music lover | You listen to whole albums, from start to finish; You tell genres and eras apart; You have compared more than 100 albums and can explain your ranking; You recognize structure and production by ear; You write reviews or curate, and others follow you | Your show or your reviews bring new music to a whole country | You record music that was about to be lost
guitarra | Guitar | Guitarist | You switch between three chords without stopping; You accompany a whole song; You play a solo you like at full speed; You play live with a band; Other guitarists study what you play
piano | Piano | Pianist | You play a simple melody with one hand; You play an easy piece with both hands; You play several whole pieces in front of others; You perform classical repertoire or improvise; You give concerts
bateria | Drums | Drummer | You keep a basic beat with hands and feet; You play a whole song in time; You switch styles and play fills; You play live with a band; You get hired to record with others
bajo | Bass | Bassist | You follow the root of each chord; You play a whole song in time; You create your own lines; You play live with a band; You get hired to record with others
teoria | Music theory | Theorist | You read notes on a staff; You build scales and chords; You analyze the harmony of a song; You arrange for several instruments; You teach at a conservatory
violin | Violin | Violinist | You get a clean sound out of it; You play a melody in tune; You play in an ensemble; You play in an orchestra; You are a soloist
composicion | Composition | Composer | You come up with a melody and record it; You finish a song; You publish several songs; You compose on commission; Others perform your work
narrar | Storytelling | Storyteller | You tell an anecdote and people listen to the end; You build suspense and land the ending; People ask you to tell it again; You publish or perform stories; You tell them for a living | A tale of yours is told in many countries | You hold a full hall for an hour, with nothing but your voice
humor | Humor | Comedian | You make your friends laugh; You improvise in conversation; You make strangers laugh; You perform on stage; You sell out theaters | Millions watch a comedy show of yours | A comic character of yours changes how your country speaks
oratoria | Public speaking | Speaker | You present to a group with your notes; You present without reading; You defend a technical subject before a panel and take its questions; You get invited to give talks; You fill a room with your name | A speech of yours is studied in schools | You speak to ten thousand people, and they follow you to the end
debate | Debate | Debater | You defend your idea without getting angry; You state the opposing view fairly; You change your mind when you are beaten; You compete in debates or moderate them; You represent others in public | You win a national or world debating championship | A public debate of yours changes the minds of many
actuacion | Acting | {Actor/Actress} | You read a character aloud with intention; You memorize and act a scene; You act in a whole play; You get paid to act; You play the lead
hogar | Running a home | Homemaker | You wash, clean and tidy without being asked; You live on your own for a year; You keep up a home with more people in it; You buy or build your own; Your home is where your people gather | Your way of running a home reaches thousands of households | Your open home takes in hundreds of people with nowhere to go
finanzas | Personal finance | Administrator | You know where your money goes each month; You stick to a budget for three months; You have savings for six months and no expensive debt; Your net worth grows several years in a row; You live off what you own | You stop depending on a salary before you turn 45 | You teach thousands of families to get out of debt
crianza | Child care | Caregiver | You look after a child for an afternoon; You look after a child for several days; You are there for a child for years; Several families trust you with their children; You work with children and train others | Dozens of children you looked after come back to see you as adults | You change how children are cared for in many homes
buenpadre | Good father | Father | You take care of your child on your own for a whole day; You are there for what matters to them: the game, the school play, the fear at night; You say sorry when you were wrong with them; They tell you their problems without being asked; They are grown up and call because they want to | You raise your child against all odds, and they tell it with pride | You help thousands of fathers get closer to their children
buenamadre | Good mother | Mother | You understand what your child needs before they can say it; You ask for help before you run out of strength; You say sorry when you were wrong with them; They tell you their problems without being asked; They are grown up and call because they want to | You raise your child against all odds, and they tell it with pride | What you do for your child changes the lives of other women's children
ensenar | Teaching | Teacher | You explain something and the other person can repeat it; You prepare someone for an exam and they pass; You teach a whole course; You teach for a living; Your students go further than you | Your students get where nobody expected them | A method of yours is used in schools of many countries
vender | Selling | Seller | You sell something to someone you know; You sell something to a stranger; You meet a sales target several months running; You close big sales; You lead a sales team | You hold a sales record in your trade | You start selling on your own, and your product reaches thousands of homes
negociar | Negotiation | Negotiator | You ask for a discount and get it; You negotiate your salary; You close a deal where both sides win; You negotiate large contracts; You settle conflicts between companies or countries | You get two sides that hadn't spoken for years to agree | A deal you negotiated prevents a war, a strike or a bankruptcy
liderazgo | Leadership | Captain | You organize a group to get something done; You answer for other people's work; Your team delivers when you are away; You lead more than ten people; You train other leaders | You bring your people out safe when everyone had given them up | You lead thousands, and they remember you for how you treated them
inversion | Investing | Investor | You understand compound interest and risk; You put money in a fund every month; You hold your portfolio through a crash; Your investments earn more than your salary; You manage other people's money
proyectos | Project management | Project manager | You finish a project of your own on time; You coordinate several people with deadlines; You deliver a project of several months to a client; You run several at once with a budget; You direct large programs
emprender | Own business | Entrepreneur | You sell something of yours to a stranger; You register a business with a product; The business covers its costs; You pay salaries, yours included; You sell it, or it runs without you
correr | Running | Runner | You run for 20 minutes without stopping; You run 5 km; You run 10 km in under {60/70} minutes; You finish a marathon; You race for the podium | You run a hundred marathons in your life | You win a race with thousands of runners
natacion | Swimming | Swimmer | You float and swim across a pool; You swim 400 meters without stopping; You master the four strokes; You swim two kilometers in open water; You compete | You swim across a channel, a strait or a great lake | You hold a national record
canto | Singing | Singer | You sing an easy song in tune; You breathe and project without hurting yourself; You sing a whole song in front of others; You sing live with a band; You sing for a living | You fill a stadium or a great theatre with your voice | A whole country sings a song you made your own
meditacion | Meditation | Contemplative | You sit for ten minutes without your phone; You do it daily for a month; You use it to calm down in a hard moment; You complete a retreat of several days; You guide others | You complete a retreat of months or years | Thousands learn to sit with you
viento | Wind instrument | Saxophonist | You get a clean note; You play a whole melody; You play in an ensemble; You improvise live; You are a soloist
amistad | Friendship | Friend | You have someone to call on a bad day; You keep a friend for more than five years; You get through a serious fight with a friend; You were there when someone's life fell apart; Your friends are family, decades later | You and a friend do something neither would have done alone, and it is remembered | You risk your name or your job for a friend
pareja | Love in a couple | Partner | You say what you feel without being asked; You keep a relationship for more than a year; You argue without wounding and settle it; You build a life project together; You still choose each other, decades later | Fifty years together, and you still look for each other to talk | Together you make something neither would have made alone
escuchar | Listening | Confidant | You let people finish without interrupting; You ask questions instead of giving advice; People come to you when something hurts; You support people in crisis, with training; It is your trade | You keep the voices of hundreds of people nobody had listened to | You create a place where anyone in trouble always finds someone to listen
gente | Getting along | Host | You start a conversation with someone new; You put a group of strangers at ease; Strangers tell you personal things; People take you for the host at other people's parties; You create a community that lives on without you | A community you created brings thousands together, and runs without you | In every city you reach, someone opens their home to you
limites | Setting limits | Guardian | You say no once without justifying it; You say no to someone you love; You end a relationship that was hurting you; People respect you without your raising your voice; You teach others to do it | You say no to someone with great power, whatever it costs you | A no of yours changes a custom or a law
autocontrol | Self-control | Stoic | You notice the impulse before you follow it; You keep up something hard for a month; You give up a habit for a year; You stay calm when everyone else loses it; Others learn from your composure | You keep calm in a crisis, and others are saved because of it | You bear years of provocation without losing your dignity
masculinidad | Masculinity | Man of his word | You say in your own words what man you want to be; You keep your word when it no longer suits you; You stand up for someone when it costs you; You hold your people up in a crisis, and know how to ask for help; A younger man looks up to you | Thanks to you, hundreds of men dare to say what they feel | You risk your job to defend someone weaker
feminidad | Femininity | Woman of mettle | You say in your own words what woman you want to be; You show what you feel without apologizing for it; You care for your people without leaving yourself for last; You stay firm and warm in a crisis; A younger woman looks up to you | You refuse to be what they ask, and time proves you right | Your way of being a woman opens the road for thousands
caballerosidad | Chivalry | Gentleman | You give up your place to someone who needs it more; You arrive on time, and if you can't, you say so beforehand; You treat the waiter and the boss the same; You help and expect nothing back, not even thanks; Others learn manners from you | You give up a fair advantage, even if it costs you the win | A rival tells in public how you treated them
sororidad | Sisterhood | Ally | You celebrate another woman's success without comparing yourself; You stop a rumor about another woman instead of repeating it; You stand by another woman at her worst moment; You open a door for another woman: a job, a client, an introduction; You create a group of women that lives on without you | A women's group you started lives on in several cities | You open a door that was closed to all women
animales | Raising animals | Breeder | You look after a pet for a year; You train it with rewards; You rescue and rehabilitate another; You work with animals; You are an authority on a species | You save a breed or a species that was being lost | An animal you trained does something nobody thought possible
cuidar | Caring for the sick | Caregiver | You stay with someone who is ill for a day; You handle their medicines and appointments; You care for someone for months; It is your trade; You run a care center or train others | Your way of caring is taught in hospitals or homes | You care for years for someone who depends on you, and telling it helps others
diario | Journaling | Chronicler | You write for a week straight; You write for a year; You reread it and change something in your life because of it; You keep it for years and see your patterns; You publish your memoirs | Your diary is published, and strangers read it | You write almost every day for more than thirty years
voluntariado | Volunteering | Volunteer | You help a cause for a day; You help every month for a year; You organize something that helps many people; You run a social project; Your project changes a community | You give more than ten thousand hours of your life to a cause | What you started alone is carried on by others in several places
escritura | Writing | Writer | You finish a text and let someone read it; You rewrite until it is clear; You publish and strangers read you; You get paid to write; You publish a book that lasts | A book of yours is translated into more than twenty languages | A book of yours is read in your country's schools
poesia | Poetry | Poet | You learn a poem you like by heart; You write one and share it; You master a form, sonnet or haiku; You publish a collection; Others learn your lines by heart
cocina | Cooking | Cook | You make a dish without looking at the recipe; You cook nearly all your food; You serve guests a full menu; You charge for cooking; You run a kitchen | A dish of yours is cooked in homes of many countries | People wait months for a table at your place
parrilla | Grilling | Grill master | You light the charcoal on your own; You serve the meat as each guest likes it; You smoke a cut for hours; You cook for fifty people; You compete or own a steakhouse | You win a national or world barbecue championship | People line up from early morning to eat your meat
cafe | Coffee | Barista | You brew filter coffee with measurements; You tell roasts and origins apart; You pull a good espresso and draw in the milk; You work as a barista; You roast your own coffee
nutricion | Nutrition | Nutritionist | You read a food label and understand it; You work out your calories and protein; You follow a plan for months and it shows; You plan other people's diets, with training; You work with athletes or patients | What you teach changes lunch in hundreds of schools | You find what is missing from a diet, and prevent a disease
reposteria | Pastry | Pastry cook | You bake a cake without a boxed mix; You make different creams and doughs; You decorate a celebration cake; You sell to order; You are a professional pastry cook
panaderia | Bread baking | Baker | You bake a loaf that rises; You make bread every week; You keep a sourdough starter going; You sell your bread; You own a bakery | A bread of yours has your name, and other cities order it | You bring queues to a place that had no bread
huerto | Vegetable garden | Gardener | You keep a kitchen herb alive; You harvest something you planted; You eat from your garden every week; You sell the harvest; You live off the land | You feed a neighborhood from land where nothing grew | Your way of growing food is copied in other countries
cocteleria | Cocktails | Bartender | You make one classic well; You make ten classics from memory; You invent one that people order again; You work behind a bar; Other bars copy your menu
fermentacion | Fermentation | Fermenter | You make pickles or yogurt; You make kombucha or sauerkraut; You make beer or mead worth drinking; You sell what you ferment; You create a product of your own
calistenia | Calisthenics | Gymnast | You do ten push-ups in a row; You do {five clean pull-ups/one clean pull-up}; You do {fifteen pull-ups and twenty dips/seven pull-ups and nine dips} in a row; You do a muscle-up; You hold a full planche | You hold a record in pull-ups, push-ups or planks | Thousands train without a gym because of you
costura | Sewing | Tailor | You sew on a button and hem trousers; You alter your clothes to fit you; You make a whole garment; You sew to order; You make tailored suits | A garment you cut is in a museum | You dress someone for their great day, and the world copies it
fontaneria | Plumbing | Plumber | You unclog a sink; You replace a tap or a toilet; You install the pipes of a bathroom; You work with a license; You run job sites
electricidad | Electrical work | Electrician | You replace a socket safely; You install a new circuit; You wire a house; You work with a license; You run industrial installations
mecanica | Car repair | Mechanic | You change a tire and the oil; You change brakes and filters; You diagnose an engine fault; You work in a repair shop; You rebuild engines
carpinteria | Carpentry | Carpenter | You cut and join two pieces square; You build a simple piece of furniture; You make joints without screws; You sell your furniture; You are a master with a workshop
alfareria | Pottery | Potter | You shape a piece and fire it; You center clay on the wheel; You make a set of matching pieces; You sell your ceramics; People collect your work
impresion3d | 3D printing | Maker | You print a downloaded model; You design a part that fits; You calibrate and repair your printer; You sell your own parts; You manufacture a product
cubo | Rubik's Cube | Cuber | You solve it with help; You solve it from memory; You get under a minute; You get under twenty seconds; You compete at world level
magia | Card magic | Magician | You do a trick that surprises people; You master three sleights nobody sees; You perform a whole routine; You perform for a paying audience; You invent tricks that others use
malabares | Juggling | Juggler | You keep three balls up for a minute; You do tricks with three; You keep five balls up; You perform in public; You work in a circus
modelismo | Scale models | Miniaturist | You build a model from a kit; You paint it with light and shadow; You build a diorama; You sell your models or win contests; You design your own models
seduccion | Seduction | Charmer | You ask out someone you like; You flirt and can tell whether they are interested; Your first dates lead to a second one; You take a rejection with grace and don't insist; Others ask you for advice before a date | You teach how to approach with respect, and thousands of shy people dare | A love story of yours ends up in a book or a film
consentimiento | Consent | Trusted partner | You explain what a clear yes is; You ask before going further; You stop at the first doubt, with no reproach; You say no halfway through and stand by it; You teach others to ask for it and respect it | A law or a rule on consent changes because of your work | Your classes on asking first reach thousands of young people
hablarsexo | Talking about sex | Confidant | You say what you like and what you don't; You ask your partner the same; You talk about an intimate problem without blaming anyone; You get through a difficult stage together; You advise others, with training | A country talks about sex with less shame because of your show or column | Couples and therapists use a book of yours
saludsexual | Sexual health | Educator | You know how to use a condom properly; You know the methods of prevention and what each one is for; You get the checkups recommended for your age; You teach others with reliable information; You work in sexual health | A campaign of yours brings infections down in your city or country | You open a clinic that sees thousands and judges nobody
placer | Shared pleasure | Lover | You know what you like; You pay attention to what the other person likes; Their pleasure matters to you as much as yours; It keeps getting better over the years; You teach it for a living, with training in sexology | A study of yours changes what was known about pleasure | Your books or workshops help thousands of couples
fertilidad | Cycle and fertility | Counselor | You explain the phases of the cycle; You compare the methods of contraception; You choose one with your doctor and use it properly; You support someone who wants or expects a child; You work in family planning | A method or a book of yours helps thousands understand their cycle | You find something about the cycle nobody had seen
suelopelvico | Pelvic floor | Physical therapist | You find those muscles and contract them; You train them every week for three months; You use them well when lifting weight; You recover with them from an injury or a birth; You work in pelvic rehabilitation | An exercise or a device of yours is used in clinics of many countries | You help thousands run, laugh or lift without fear
conducir | Driving | Driver | You get your license; You drive in the city and take a road trip; You drive for a whole year without an incident; You master manual, night, rain and mountain driving; You race | You drive a million kilometers without an accident | You win a major race or rally
ciclismo | Cycling | Cyclist | You ride a bike on the street; You ride 30 km in a day; You ride 100 km in a day; You travel by bike for several days; You compete | You cycle around the world | You win a stage race
futbol | Soccer | Soccer player | You control and pass the ball; You play a full match; You play on a team with a coach; You play in a regional league; You play professionally | You play for your country | A goal of yours wins a title
salsa | Salsa | Dancer | You keep the basic step in time; You dance a whole song with someone you don't know; You link figures without thinking; You dance in a show or teach; You compete internationally
urbano | Street dance | {B-boy/B-girl} | You follow a short choreography; You master the basic steps of one style; You improvise in a cypher; You dance in a crew; You win battles
tango | Tango | Tango dancer | You walk in the embrace, on the beat; You dance a whole set; You improvise with any partner; You teach or perform; You compete in the world championship
viajar | Solo travel | Traveler | You spend a weekend alone in another city; You leave your country; You spend a month away on your own; You live in another country for a year; You know fifty countries | You go around the world on your own | A travel book or diary of yours gets thousands on the road
acampar | Camping | Camper | You spend a night in a tent; You set everything up and cook outdoors; You camp for several days with no services; You camp in the cold or in heavy rain; You lead expeditions | You live outdoors for a whole year | A book or a piece of gear of yours changes how people camp
orientacion | Navigation | Pathfinder | You reach a place without GPS; You use a map and compass; You follow a route with no trail; You navigate at night or in fog; You compete or do rescues | You cross a sea, a desert or the ice without instruments | You guide back people who were given up for lost
pesca | Fishing | {Fisherman/Fisherwoman} | You catch something and clean it; You choose hook and bait for the fish; You often bring food home; You fish on the open sea; You live off fishing | You hold a national rod record | You help bring the fish back to a river or a coast
supervivencia | Survival | Survivor | You light a fire without a lighter; You find safe water and shelter; You spend two days with the bare minimum; You spend a week on what you find; You teach rescue teams | You come out alive after weeks lost | You teach teams from several countries to survive
montana | Mountaineering | Mountaineer | You climb an easy summit; You use crampons and an ice axe; You climb a summit above 4,000 meters; You climb one above 6,000 meters; You climb an eight-thousander
cuentas | Doing sums | Calculator | You add up the shopping in your head, and come close; You work out a discount, a tip or a share without a calculator; You take a recipe, a mixture or a plan to another size; You estimate something huge, such as the water your city uses, and explain how; You multiply three-digit numbers in your head | You win a mental arithmetic or abacus championship | Thousands of children lose their fear of numbers with you
raices | Where you come from | Keeper of the family story | You find out your grandparents' names and where they came from; You ask an elder to tell you their life, and keep it written or recorded; You put in order the photos, letters or papers of your home; You find in an archive or a register something nobody in your family knew; You gather the story of your family, your village or your street, and others consult it | Families that a war or a border split find each other through your work | The story of your people is published, and many recognize themselves in it
plantas | The plants where you live | The one who knows the hills | You name ten plants you see every day; You know which ones near you feed, which ones soothe and which ones poison; You follow one plant for a year: when it sprouts, flowers and gives seed; You recognize more than a hundred by leaf, bark or smell; People bring you a plant to learn what it is, and you almost always know | You find a plant science didn't know | A book or a garden of yours keeps what your people know about their plants
leer | Reading | Reader | You read a book to the end because you want to; You read a little almost every day for three months; You read twenty books in a year, of different kinds; You finish an enormous work that almost everyone gives up on; People choose what to read by what you recommend | You read a book from every country in the world | You take books to a place that had none, and people read there
mirar | Looking closely | Observer | You look at one thing for five minutes, and see something you hadn't seen; You describe a place or a face from memory, with details others confirm; You write down for a month something you see every day; You notice a small change before anyone: in a face, a tree or an engine; Others learn with you to see what was in front of them | You discover something that was in plain sight | You look at a single thing for years, and what you tell changes how others see it
estrellas | The night sky | Watcher of the night | You follow the moon for three nights, and say how it changed; You recognize five figures of the sky, your people's or those on the maps; You tell a planet from a star, and say which one it is; You know the hour or the month by the stars; You take others to a dark place, and tell them the sky from memory | You discover a comet or an exploding star | Because of you, a place turns off its spare lights, and the Milky Way is seen again
ritmo | Keeping the beat | The one who keeps time | You clap in time to a whole song; You hold a steady pulse for two minutes, without music; You beat one thing with your feet and another with your hands; You hold the beat for a group that sings, dances or rows; You carry two crossed rhythms, and others lean on you | Musicians in other countries learn a rhythm of yours | You get thousands of people to play or clap together
instrumento | Playing an instrument | Musician | You get a tune out that someone recognizes; You play a whole song without stopping; You play with others, and you sound like one; You play for strangers, and they stay to the end; Others look for you to play with them, or you live from it | Other musicians study your way of playing | You invent or save an instrument that others play today
otralengua | Other languages | Traveler between languages | You greet and thank in three languages that aren't yours; You make yourself understood by someone you share no language with; You spend a whole day in a language that isn't your home's; You have a friendship that only exists in the other person's language; You argue, comfort and make people laugh in a language you learned | The people of a place take you for one of them, until you say where you come from | You talk with ease in ten languages from several families
conservar | Preserving food | Keeper of the larder | You keep leftovers, and eat them before they go bad; You dry, salt or pickle something, and eat it weeks later; You put up a jar, well sealed and safe; You fill a larder for a whole season; You teach a method from your region, and know why it works | A preserve of yours carries your town's name around the world | You invent or rescue a way of keeping food that thousands of families use
lanzar | Throwing and catching | Good arm | You catch something thrown to you from five meters; You hit a target ten steps away, three times out of five; You throw far without hurting your shoulder; You catch on the run, and throw without stopping; A team counts on your arm, or you teach others to use theirs | You hold a record for distance or aim, with any object at all | Your arm takes you to a top league
trepar | Climbing trees and walls | Climber | You get up a low tree, and come down without help; You hang from a branch or a bar for thirty seconds; You get over a wall taller than you, without a ladder; You go four meters up a rope or a pole; You climb for work or for sport, and know when not to | You reach the top of one of the tallest trees in the world | What you learn up there changes how a forest, a tower or a city is looked after
arreglar | Fixing things | Fixer | You fix something instead of throwing it away; You take a device apart, and no piece is left over when you put it back; You find the fault before changing parts; You fix what the neighbors bring you; You bring back something everyone had given up on | You create a place where people repair instead of throwing away, and others copy it | With what is at hand, you get running something a village depends on
herramientas | Using tools | Steady hand | You drive a nail straight, and tighten a screw without stripping it; You measure twice, cut once, and the piece fits; You use a drill and a saw without getting hurt; You sharpen, clean and store your tools so that they last for years; You make or adapt a tool for a job that none could do | A tool you invented is sold in many countries | You build a house, a boat or a bridge with your own hands
letra | Handwriting | Clear hand | You write half a page, and someone reads it without asking you; You write a page by hand every day for a month; You take notes while someone speaks, and understand them later; You change your hand according to what you are writing; You are asked to write invitations, certificates or signs | Your handwriting becomes a typeface that others use | You teach thousands of people to write by hand
jugar | Table games | Player | You learn a new game, and finish it without getting angry; You explain the rules in two minutes, and everyone understands; You know ten games from several countries; You win more often than luck would give you; You keep for years a table that meets to play | A game you invented is played in many countries | You win a national or world championship
tejer | Weaving and braiding | Weaver | You make an even braid of three; You make a scarf, a bracelet or a simple basket; You follow a pattern, and pick up a dropped stitch without undoing it all; You make something that someone uses every day; You create your own designs, or keep your people's alive | A textile of yours is in a museum | Your workshop gives work to many weavers, and the craft isn't lost
bailar | Dancing | Dancer | You dance a whole song without checking who is watching; You follow the beat of music you didn't know; You learn the steps of a dance from your land; You ask strangers to dance, and the floor fills up; You dance for an audience, or teach others to dance | A dance or a step of yours is danced in other countries | You dance on stages of several continents
gen-preguntar | Asking questions | Questioner | You ask a question that can't be answered with yes or no; You stay silent after asking, and the other person goes on; You ask three questions in a row about what the other said, and none is about you; You ask something awkward, and nobody takes offense; A question of yours makes someone change course | A whole trade uses a questionnaire or a way of asking of yours | A question of yours opens a matter nobody had dared to touch
fil-asombro | Wondering | The one who asks why | You ask the reason for something everyone takes for granted; You bear a question without an answer, and don't make one up; You write ten questions that can't be looked up; You make others stop before something ordinary; A question of yours keeps others busy for years | A one-line question of yours sets philosophers of several countries arguing | A book of yours makes millions ask again like children
psi-habitos | Habits | Gardener of routines | You find what triggers a habit of yours; You tie a new habit to one you already have; You make it so small you can't fail; You keep it for six months, and come back after a slip; You drop one you had wanted to drop for years | Your notebook of virtues or habits is copied by thousands | Thousands change their routines with your method of small steps
fil-cambiar | Changing your mind | The one who can be convinced | You tell of the last time a reason moved you; You say "I was wrong" without a "but"; You tell giving in from weariness from giving in to reasons; You give up something you defended in public; You change the course of your whole work out of honesty | You stop believing in your famous work, and begin another | You lose the faith that fed you, and say so
sal-emergencia | Spotting an emergency | Watchful Eye | You recognize a heart attack and a stroke by their signs, and call for help at once; You tell a faint from a cardiac arrest, and a scare from a severe allergy; You know which signs can't wait until tomorrow in a baby, a pregnancy and an old person; You decide every day who needs help now, at work or as a volunteer; You train others with cases that looked like nothing | Several people are alive because of what you recognized in time | A campaign of yours gets people to the hospital sooner
gen-lenguaje | Body language | Reader of gestures | You notice when someone wants to leave, and you let them; You greet, sit and look in a way that puts the other at ease; You realize what your body says when you are angry, and change it; You know which gestures mean something else in another culture; You explain why one gesture doesn't prove that someone is lying | Actors, negotiators or therapists train with you | Other studies quote yours on gestures
cue-tiempo | Reading the sky | Lookout | You recognize a storm cloud, and find shelter; You read a forecast, and say what it means for your valley; You follow the pressure and the wind for a day, and get it right; You decide whether a group goes out or stays; You write forecasts for the mountains, the sea or flying | A historic departure happens on the day you said | Everyone who goes to sea or to the hills uses a scale or a method of yours
rel-silencio | Silence | The one who turns it all off | You spend an hour without talking, reading or a screen; You keep a whole day of silence; You tell which noise shows up first inside you; You go on a retreat of several days, in any tradition; You look after a place where others can be still | Your life of silence sends thousands looking for theirs | You spend years in a cave, and tell what you learned there
gen-conversacion | Conversation | Conversationalist | You talk with someone for a while without looking at your phone; You go from the weather to something you both care about; You remember what someone told you, and weeks later you ask how it went; You hold a difficult conversation without changing the subject or raising your voice; People leave a talk with you seeing something of theirs differently | Thousands follow your conversations, on a program or on a stage | Your conversations are published, and others learn from them
gen-agradecer | Saying thank you | Grateful soul | You say thank you and exactly what for; You write a letter to someone who left a mark on you; You thank in person a teacher, a doctor or a neighbor from years ago; You write down every week what you are grateful for, for a year; People thank each other in your family or at your work because you started it | You thank a different person every day for a year | You get public recognition for people nobody had ever thanked
gen-disculpa | Apologizing | Penitent | You apologize without saying "but"; You say what you did, whom it hurt and what you will change; You repair the harm, and don't just regret it; You apologize to someone with less power than you, such as a child or an employee; What you did doesn't happen again, and whoever suffered it confirms it years later | You apologize on behalf of an institution, and the victims accept it | A public apology of yours leads others to repair what they did
gen-pedir | Asking for help | Rope mate | You ask something everyone thinks you already know; You ask for a specific favor, and make it easy to say no; You tell someone you are going through a bad time; You look for a professional when you can't do it alone any more; You ask for help for others without shame, and you get it | You tell in public how you asked for help, and many people look for it because of you | You create a place where asking for help is normal, and others copy it
len-propia | Your own language | Owner of your language | You look up a word you have been using for years; You explain to a foreigner a rule you follow without thinking; You speak differently at a funeral, at a party and at an office; You stand up for the words of your region, and know where they aren't understood; They ask you what the right way to say it is, and you can answer "it depends" | A generation writes better because of your columns, classes or books | A grammar or a guide of yours is used in every country that speaks your language
gen-vecinos | Neighbors | Good neighbor | You know the names of those who live next door; You lend something, or look after a house, a plant or a dog; You talk about a noise with whoever makes it before complaining to anyone; You help an old or sick neighbor without being asked; If something happens on your street, they knock at your door | You protect your neighbors when doing so puts you in danger | A custom you started on your street is repeated in other cities
gen-padres | Caring for your parents | Their mainstay | You go to the doctor with one of your parents and understand what they are told; You talk about money, the house and health before there is an emergency; You take on some errand or expense of theirs every month; You look after them when they can't manage alone any more, and share the load; You look after their dignity until the end, and after yourself too | What you learned becomes a book, a guide or a group that holds up thousands of caregivers | You win a new right for those who care for their family
cue-respirar | Breathing well | Good Bellows | You breathe with your belly and not with your shoulders; You bring your pulse down in two minutes just by breathing; You keep the rhythm of your breath while you run, swim or lift; You use your breath to get through pain, nerves or cold; You teach breathing, and know which techniques are dangerous and where | Hospitals, schools or teams use a breathing method of yours | Great athletes or singers learn to breathe with you
cue-descanso | Rest and recovery | Rested One | You sleep seven hours or more almost every night of a week; You leave one or two days of rest a week, and keep them; You notice when you are too tired, and lighten the load; You come out of a hard season neither injured nor fed up; You organize the recovery of other athletes | You compete at the highest level after 40 | Whole teams sleep and train differently because of what you showed
psi-estres | Handling stress | Tamer of loads | You know your first signs, before you blow up; You sort what you can change from what you can't; You say no to something, and rest without guilt; You get through a hard season without neglecting sleep or your people; You change what was weighing on you at the root | You show that stress depends on how you judge what happens | You explain to the world why zebras don't get ulcers
psi-emociones | Naming what you feel | Your own translator | You say something more exact than "fine" or "bad"; You notice where in the body an emotion lands; You tell anger from the sorrow underneath; You tell someone what you feel as it happens, without blaming them; You help a child or a friend put a name to theirs | A map of emotions you drew hangs in classrooms and clinics | Thousands of schools teach how to name emotions with your method
gen-empatia | Empathy | Empath | You name what someone feels, and they tell you that yes, that's it; You explain the reasons of someone you dislike, and that person would sign them; You notice someone is unwell before they say so, and you are right; You change a decision because you understood whom it hurt; You go with other people's pain every day without sinking with them | You teach doctors, police or teachers to put themselves in the other's place, and it can be measured that they treat people better | A work of yours makes thousands understand people they never looked at
gen-perdonar | Forgiving | The one who lets go | You let a slight go without charging for it later; You explain why forgiving isn't the same as trusting again; You forgive someone who never apologized; You forgive yourself something you had carried for years; You speak in peace about whoever did you the greatest harm of your life | You forgive an enormous harm, and telling it helps others | You go with victims and offenders who decide to talk
gen-duelo | Accompanying grief | Companion in grief | You go to the wake or the funeral, even if you don't know what to say; You say the name of the one who died, and let them tell you about that person; You are there on the first important date after the death, such as a birthday; You lead a grief group, or train for it; You recognize when a grief needs a professional, and help them get there | A book or a work of yours keeps thousands company in their grief | Hospitals, schools or laws treat the bereaved better because of something you did
gen-mesa | Gathering at the table | Head of the table | You get five people to eat together without phones; You seat each person next to the right one; You feed someone with another diet or faith without making them feel odd; You keep up for years a meal that is repeated every week or every month; Friendships, jobs or reconciliations are born at your table | The people who change an art or a science gather at your table | A custom of yours of eating in company spreads to other cities
cue-fuego | Making fire | Keeper of the Flame | You light a fire with a single match; You put it out completely, and leave the place as it was; You light it with wet wood; You make it by friction, with wood you found; You teach, and know when no fire should be lit | You bring back an old technique hardly anyone keeps | What you know about fire prevents great wildfires
cue-levantar | Posture and lifting | Healthy Back | You lift a box off the floor with your legs and not with your back; You spend the day in a chair or on your feet, and move before it hurts; You and someone else move a large piece of furniture without a scratch; You carry weight at work for years without an injury; You teach a team to lift, and fewer people miss work with a bad back | For days, you carry on your back what others move with machines | A tool or a rule of yours prevents thousands of back injuries
cue-defensa | Self-defense | Guard Up | You notice danger early, and leave; You set limits with your voice and your distance; You break free from a grip and run; You practice against someone who really resists; You teach others, and also tell them what doesn't work | Thousands of people learn to protect themselves with you | Someone is still alive because of what you taught them
cue-nudos | Knots and ropes | Sailor's Hand | You tie a bowline and a clove hitch; You know which knot slips and which one holds; You tighten a rope for a tarp or a load; You build anchors that hold a person; You teach, or splice ropes | You invent a knot that others use | A book of yours on knots travels in many boats
cue-equilibrio | Balance | Steady Foot | You stand on one foot for a minute; You stand on one foot for twenty seconds with your eyes closed; You walk along a long curb or a log without stepping off; You recover from a stumble without thinking, even when carrying something; You teach balance to someone who has already had a fall | You hold a balance the audience can't believe | With a program of yours, the older people of a city fall less
cue-comba | Jump rope | Light Feet | You jump a hundred times in a row; You cross your arms and go on; You do a double: two turns in one jump; You jump inside two ropes at once, with others; You compete or teach | You hold a speed record | You take the rope to hundreds of schools
cue-movilidad | Mobility | Loose Body | You squat all the way down with your heels on the floor; You touch the floor without bending your knees; You know which joint is stiff, and work on it every week for three months; You get back a movement you had lost to an injury or to the years; You teach others to gain mobility without hurting themselves | At 70 you do what many can't do at 30 | Thousands do a routine of yours every morning
cue-caminar | Walking | Walker | You walk for half an hour without looking at your phone; You walk almost every day for a month; You walk 20 km in a day, and can still move the next one; You walk for several days in a row, from town to town; You take others walking, and the habit stays with them | You cross a country on foot | Thousands walk a path you traced or saved
cue-caer | Falling safely | {Tomcat/Cat} | You fall backward without hitting your head or putting your hands down; You roll forward over both shoulders; You fall unhurt when someone pushes you or you really trip; You fall over and over in a sport, with no injuries; You teach children or older people how to fall | You walk away from a fall that would have killed anyone else | Schools or centers for older people adopt your way of teaching how to fall`,

  // ---- skills that feed each other: "a b what carries over from one to the other"
  links: `
digital finanzas the accounts in a spreadsheet
digital derecho paperwork online
matematicas estadistica probability
matematicas fisica the language of physics
matematicas ajedrez calculating moves
matematicas teoria the proportions of sound
matematicas cubo algorithms
estadistica economia reading figures
estadistica inversion measuring risk
fisica astronomia gravity
fisica electricidad current and charge
fisica mecanica forces
quimica cocina reactions with heat
quimica fermentacion microbes at work
quimica biologia molecules of life
biologia paleontologia evolution
biologia botanica plant life
biologia animales behavior
biologia nutricion metabolism
astronomia orientacion steering by the stars
paleontologia geografia reading the rocks
paleontologia dibujo rebuilding the extinct
botanica huerto knowing what it needs
botanica supervivencia edible plants
historia geografia the place explains the event
historia arte each era in pictures
historia economia why empires fall
geografia viajar understanding where you are
geografia orientacion reading maps
economia inversion cycles
economia finanzas interest and inflation
derecho debate defending a claim
derecho negociar contracts
derecho emprender the paperwork of a business
memoria ajedrez patterns
memoria actuacion learning lines
memoria cubo sequences
memoria magia remembering the deck
dibujo pintura form before color
dibujo caligrafia control of the stroke
dibujo interiores perspective
pintura arte the masters' technique
pintura modelismo a fine brush
pintura fotografia light
fotografia cine framing
fotografia video exposure and color
fotografia viajar looking again
cine video editing
cine escritura screenwriting
cine actuacion directing actors
cine narrar structure
estilo costura how fabric falls
estilo gente the first impression
interiores carpinteria furniture
interiores hogar living at ease
escucha teoria naming what you hear
escucha violin tuning
teoria piano everything in plain sight
teoria composicion harmony
teoria viento reading music
teoria guitarra chords
piano composicion trying out ideas
guitarra bajo strings and frets
guitarra canto accompanying yourself
bajo bateria the rhythm section
bateria salsa the beat
bateria malabares independent hands
composicion poesia lyrics
violin viento playing in an ensemble
oratoria debate thinking on your feet
oratoria ensenar explaining clearly
oratoria liderazgo moving a group
oratoria canto projecting the voice
narrar humor the punch line
narrar escritura structure
narrar crianza bedtime stories
humor gente being likable
humor actuacion comic timing
debate negociar defending what is yours
finanzas inversion making the surplus work
finanzas hogar budget
finanzas emprender cash flow
emprender vender no sales, no business
emprender liderazgo the first team
emprender proyectos delivering
vender gente trust
vender negociar closing
liderazgo proyectos coordinating
liderazgo escuchar knowing what they need
liderazgo futbol playing as a team
crianza ensenar patience
crianza autocontrol not shouting
hogar cocina feeding the household
hogar fontaneria fixing your own place
hogar electricidad fixing your own place
correr futbol stamina
correr ciclismo stamina
correr nutricion fuel
canto viento a column of air
meditacion autocontrol the pause
gente amistad from a hello to a bond
gente salsa asking someone to dance
gente cocteleria hosting
gente magia breaking the ice
gente viajar meeting locals
escuchar amistad being present
escuchar pareja understanding each other
amistad voluntariado shared causes
pareja limites saying what you won't accept
pareja tango leading and being led
pareja crianza teamwork
auxilios cuidar until help arrives
auxilios crianza a child who chokes
auxilios conducir first at the scene of a crash
auxilios natacion getting someone out of the water
auxilios supervivencia far from any hospital
auxilios voluntariado rescue squads
auxilios biologia why CPR works
cuidar animales constancy
cuidar voluntariado serving
diario escritura writing daily
diario autocontrol seeing yourself from outside
escritura poesia weighing each word
limites negociar knowing how to say no
cocina parrilla fire
cocina panaderia the oven
cocina nutricion eating what you plan
cocina huerto from the soil to the plate
panaderia reposteria doughs
panaderia fermentacion yeast
reposteria quimica exact measures
cocteleria cafe extraction and mixing
parrilla acampar fire
calistenia urbano acrobatics
carpinteria modelismo cutting to size
mecanica conducir understanding the car
impresion3d modelismo parts to measure
impresion3d matematicas coordinates in three axes
alfareria historia what a pot tells of its people
fontaneria electricidad water and current don't mix
cafe reposteria one asks for the other
costura modelismo a steady hand
alfareria reposteria hands in the dough
magia malabares quick hands
magia actuacion presence
cubo malabares coordination
salsa tango dancing with a partner
salsa urbano rhythm
tango bajo feeling the beat
conducir viajar the open road
acampar supervivencia living outdoors
orientacion supervivencia finding the way back
pesca supervivencia eating
gente seduccion starting the conversation
humor seduccion making them laugh
estilo seduccion liking yourself first
salsa seduccion getting close while dancing
seduccion consentimiento reading the signs
limites consentimiento a no is a no
consentimiento hablarsexo asking without fear
consentimiento placer trust
hablarsexo placer saying what feels good
hablarsexo pareja talking without blame
escuchar hablarsexo without judging
pareja placer closeness
pareja fertilidad deciding together
saludsexual hablarsexo clear questions
saludsexual fertilidad contraception
fertilidad biologia hormones
viajar acampar sleeping anywhere
masculinidad caballerosidad strength with manners
masculinidad buenpadre the example they see
masculinidad autocontrol ruling yourself
masculinidad amistad serious talk between men
caballerosidad gente manners open doors
caballerosidad pareja the small gestures
caballerosidad seduccion respect before smooth talk
buenpadre crianza the daily practice
buenpadre ensenar patience
feminidad sororidad growing together
feminidad buenamadre the example they see
feminidad limites looking after yourself too
feminidad amistad serious talk between women
sororidad gente introducing one to another
sororidad escuchar believing her
sororidad voluntariado helping as a group
buenamadre crianza the daily practice
buenamadre ensenar patience
cue-caminar viajar a city is learned on foot
cue-respirar meditacion the breath as an anchor
cue-respirar canto the same bellows
cue-equilibrio ciclismo what you never forget
cue-levantar hogar the moving day
cue-levantar cuidar lifting someone out of bed
cue-defensa limites no is a complete sentence
cue-nudos acampar the tarp that survives the night
cue-fuego supervivencia the first night
cue-fuego acampar the circle everyone sits around
cue-fuego parrilla coals, not flames
gen-conversacion gen-empatia hearing what isn't said
gen-conversacion gen-preguntar the question that opens it
gen-conversacion gen-lenguaje half of it has no words
gen-conversacion gente where it all begins
gen-conversacion narrar having something to tell
gen-empatia gen-lenguaje reading a face
gen-empatia escuchar its daily practice
gen-agradecer diario one line a day
gen-disculpa gen-perdonar the two halves
gen-padres cuidar medicines and appointments
rel-silencio meditacion sitting still
len-propia oratoria choosing the right word aloud
fil-asombro gen-preguntar asking well
psi-emociones gen-lenguaje the face gives it away
psi-emociones poesia when no word will do
psi-habitos autocontrol with less willpower
psi-estres meditacion ten minutes of silence
sal-emergencia auxilios seeing it, then acting
leer escritura who reads, writes
leer diario words for your days
leer len-propia every book adds words
leer fil-asombro a book opens a question
leer historia lives of other times
leer poesia reading aloud
leer otralengua the first book in another one
cuentas finanzas your own accounts
cuentas matematicas where numbers begin
cuentas vender giving the right change
cuentas jugar adding up the points
cuentas cocina halving a recipe
raices historia the big one starts at home
raices gen-padres asking them while you can
raices escuchar letting an elder talk
raices narrar tales that run in the family
raices fotografia the album at home
plantas huerto knowing what you sow
plantas botanica from the name to the science
plantas supervivencia what can be eaten
plantas mirar the edge of a leaf
plantas cocina herbs for the pot
mirar dibujo drawing is looking
mirar fotografia seeing the picture before taking it
mirar arte standing before one painting
mirar gen-lenguaje what a face gives away
mirar fil-asombro what was always there
estrellas astronomia from the eye to the telescope
estrellas orientacion finding the north
estrellas acampar nights without a ceiling
estrellas fil-asombro the oldest question
estrellas cue-tiempo looking up
ritmo bailar the body keeps time
ritmo bateria hands and feet apart
ritmo cue-comba jumping on the beat
ritmo instrumento before the notes
ritmo canto coming in on time
instrumento guitarra six strings to begin with
instrumento piano every note in sight
instrumento escucha playing what you hear
instrumento teoria reading what you play
otralengua viajar asking the way
otralengua len-propia you see yours from outside
otralengua gente friends from elsewhere
otralengua gen-conversacion talking with few words
conservar cocina cooking for later
conservar huerto the whole harvest
conservar fermentacion salt, time and patience
conservar hogar nothing goes to waste
lanzar trepar games of the yard
lanzar futbol a ball between friends
lanzar pesca casting far
lanzar malabares always one in the air
trepar cue-equilibrio three points of support
trepar calistenia lifting your own body
trepar cue-caer sooner or later
arreglar herramientas the right one for each job
arreglar fontaneria the tap that drips
arreglar electricidad the lamp that won't light
arreglar costura a button, a hem
arreglar hogar the house always asks
arreglar ciclismo a flat tire
herramientas carpinteria measure, saw, join
herramientas mecanica keys of every size
herramientas huerto the spade and the shears
tejer costura thread and needle
tejer cue-nudos thread against thread
tejer estilo wearing what you made
letra diario a page by hand
letra caligrafia from clear to beautiful
letra escritura thinking at the speed of the hand
letra dibujo letters are drawn first
letra gen-agradecer a handwritten note
jugar ajedrez the one that never ends
jugar amistad an excuse to sit together
jugar crianza learning to lose
jugar autocontrol keeping your face straight
bailar salsa with a partner
bailar urbano with the street
bailar tango with an embrace
bailar gente the party starts
bailar cue-equilibrio turning without falling
bailar seduccion coming closer
cue-caminar correr the step before
cue-caminar orientacion knowing where you are
cue-caminar montana uphill, slowly
montana cue-nudos your life on a rope
montana cue-tiempo the storm that comes
cue-respirar natacion air at the right moment
cue-respirar suelopelvico they work together
cue-respirar cue-descanso slower, slower
cue-levantar suelopelvico lifting without harm
cue-levantar calistenia a straight back
cue-levantar cue-movilidad bending from the hips
cue-descanso autocontrol turning off the screen
cue-descanso psi-estres sleep puts it in its place
cue-movilidad bailar loose hips
cue-nudos pesca the hook holds
cue-caer cue-equilibrio when it fails
cue-tiempo pesca the day to go out
cue-tiempo huerto when to sow
gen-vecinos gente they start as strangers
gen-vecinos voluntariado helping two doors down
gen-vecinos gen-mesa one plate more
gen-mesa cocina cooking for many
gen-mesa parrilla around the coals
gen-empatia psi-emociones yours first
gen-empatia pareja on their side too
gen-perdonar amistad friends of many years
gen-perdonar pareja starting again
gen-disculpa pareja the first to speak
gen-duelo gen-empatia being there is enough
gen-duelo amistad who comes and who stays
gen-pedir amistad who you call at night
gen-pedir limites asking and refusing
gen-padres hogar two homes at once
gen-preguntar escuchar and waiting for the answer
fil-cambiar debate when the other is right
fil-cambiar gen-disculpa I was wrong
psi-habitos correr the shoes by the door
psi-habitos finanzas a little every month
psi-habitos cue-descanso the same hour every night
psi-estres cue-respirar one long breath out
psi-estres cue-caminar going around the block
psi-emociones diario writing it down
psi-emociones limites anger shows the line
rel-silencio escuchar leaving room
rel-silencio cue-caminar without headphones
sal-emergencia cuidar the sign that can't wait
sal-emergencia crianza fever in the night
cue-defensa autocontrol the best one is leaving
cue-comba correr light feet
natacion supervivencia the water forgives nothing
ciclismo viajar slow enough to see
meditacion psi-emociones watching them pass`,

  // ---- real people known for it, two for each skill with feats: id | name [= article] | what they did (see readPeople in fields.js)
  people: `
memoria | Joshua Foer | A journalist who trained for a year, and won the United States memory championship
memoria | Solomon Shereshevsky | Remembered long lists years later, and a psychologist studied him for decades
geografia | Marie Tharp | Drew the map of the ocean floor that showed the rift running down the Atlantic
geografia | Eratosthenes | Measured the size of the Earth with the shadow of a rod
digital | María Amelia López Soliño | Her grandson gave her a blog for her 95th birthday, and more than a million people read her
digital | Sugata Mitra | Put a computer in a wall in Delhi, and watched children teach each other to use it
auxilios | Åsmund Lærdal = Laerdal | A toymaker who made the doll on which the world practices CPR
auxilios | Friedrich von Esmarch | A surgeon who gave first aid classes to people with no medical training
derecho | Fane Lozman | Took his quarrels with his town to the Supreme Court, and won there twice
derecho | Elizabeth Freeman | Enslaved and unable to read, she sued for her freedom in 1781, and won
estilo | Beau Brummell | Changed how men dress, with dark coats, long trousers and a well-tied cravat
estilo | Iris Apfel | Wore huge glasses and piles of costume jewelry, and signed as a model at 97
fotografia | Dorothea Lange | Took Migrant Mother, the face of the Great Depression
fotografia | Graciela Iturbide | Lived among the women of Juchitán, and photographed one with a crown of iguanas
dibujo | Stephen Wiltshire | Flies over a city once, and draws it from memory, building by building
dibujo | Tove Jansson | Drew the Moomins, and children all over the world know them
escucha | John Peel | Played on the BBC, for almost forty years, bands nobody knew yet
escucha | Alan Lomax | Travelled with a recorder, and saved thousands of songs of ordinary people
narrar | Gcina Mhlophe | Tells her stories in four languages, and gave South Africa back the trade of storyteller
narrar | Ray Hicks | Lived all his life on one mountain, and told there the old Jack tales
humor | Cantinflas | His way of talking without saying anything became a verb in the dictionary
humor | Joan Rivers | The first woman with her own late night show on a big American network
oratoria | Demosthenes | Trained his weak voice with pebbles in his mouth, and became the great orator of Athens
oratoria | Severn Cullis-Suzuki | At twelve, she left the delegates of the 1992 Earth Summit in Rio without words
debate | Bo Seo | Arrived in Australia with hardly any English, and became world debating champion twice
debate | James Baldwin | Won the students of Cambridge over in his 1965 debate on race in the United States
hogar | Marie Kondo | Taught the world to keep only the things that spark joy
hogar | Isabella Beeton | At 25 she published the book that ran British homes for decades
finanzas | Ronald Read = Ronald Read (philanthropist) | A janitor who saved all his life, and left millions to his town's library and hospital
finanzas | Oseola McCarty | Washed other people's clothes until she was 86, and gave her savings for scholarships
crianza | Magda Gerber | Taught parents to watch the baby before stepping in, and to treat it with respect
crianza | Barbara Henry | Taught one girl alone for a year, when the other parents had taken their children away
buenpadre | Chris Gardner | Slept in stations with his small son while he trained for a job, and never let him go
buenpadre | Augusto and Michaela Odone = Augusto, Michaela, and Lorenzo Odone | Studied medicine on their own to slow their son Lorenzo's illness
buenamadre | Julie Beckett | Fought to bring her daughter home from the hospital, and hundreds of thousands of children could follow
buenamadre | Ann Jarvis | Organized mothers' clubs against the diseases that killed children, and inspired Mother's Day
ensenar | Jaime Escalante | His students in a poor Los Angeles school passed calculus, and had to prove it twice
ensenar | Savitribai Phule | Opened a school for girls in India, and carried a second sari for the mud thrown at her
vender | Joe Girard | Sold more than thirteen thousand cars, one by one, in fifteen years
vender | Brownie Wise | Took Tupperware out of the shops and into parties at home
negociar | George J. Mitchell | Chaired the talks in Northern Ireland until peace was signed, on Good Friday of 1998
negociar | William Ury | Co-wrote Getting to Yes, and has mediated from the Middle East to Chechnya
liderazgo | Luis Urzúa = 2010 Copiapó mining accident | Organized the food of 33 miners trapped for 69 days, and was the last one out
liderazgo | Wilma Mankiller | The first woman elected chief of the Cherokee Nation: her people built their own water line
voluntariado | Dashrath Manjhi | Cut a road through a hill with hammer and chisel, for 22 years, for his village
voluntariado | Jadav Payeng | Planted trees on a bare sandbar for decades, and today it is a forest with elephants
correr | Bobbi Gibb | Hid in the bushes at the start, and was the first woman to run the whole Boston Marathon
correr | Haruki Murakami | Took up running at 33, runs marathons, and wrote a book about it
natacion | Gertrude Ederle | The first woman to swim the English Channel, and faster than the men before her
natacion | Yusra Mardini | Swam beside a sinking boat of refugees to push it to land, and a year later went to the Olympics
canto | Mercedes Sosa | Sang for those who had no voice, went into exile, and came back to full theatres
canto | Ella Fitzgerald | Homeless at seventeen, she won an amateur night at the Apollo, and sang for sixty years
meditacion | Matthieu Ricard | Left the laboratory for a monastery, and let scientists look at his brain as he meditated
meditacion | Andy Puddicombe | A former monk who put a teacher of meditation in people's pockets, with an app
amistad | Pee Wee Reese | Stood by his teammate Jackie Robinson when whole stadiums insulted him
amistad | C. S. Lewis | A close friend of Tolkien: at the Inklings they read each other what they were writing
pareja | Paul Newman | Married to Joanne Woodward for fifty years, in a trade where that hardly happens
pareja | Ray Eames | Designed chairs, houses and films with her husband Charles for almost forty years
escuchar | Svetlana Alexievich | Listened to hundreds of witnesses for each book, and won the Nobel with their voices
escuchar | Kevin Briggs | A patrol officer who talked more than two hundred people back from the edge of a bridge
gente | Paul Erdős | Lived out of a suitcase, from house to house, and wrote papers with more than 500 people
gente | Will Rogers | Joked with farmers and presidents alike, and said he never met a man he didn't like
limites | Franca Viola | Refused to marry the man who had abused her, as Sicily expected, and a country changed its mind
limites | Vasily Arkhipov | Said no to launching a nuclear torpedo in 1962, when the other two officers said yes
autocontrol | Jackie Robinson | Took the insults for years without striking back, and opened baseball to Black players
autocontrol | Gene Kranz | Kept his team calm in Houston until the crew of Apollo 13 was home
masculinidad | Terry Crews | A former football player who spoke out about being assaulted, so that other men would
masculinidad | Hugh Thompson Jr. | Landed his helicopter between the villagers of My Lai and his own side, to stop the killing
feminidad | Chimamanda Ngozi Adichie | Explained in one talk why we should all be feminists, and Swedish teenagers got it as a book
feminidad | Frida Kahlo | Painted herself as she was, with her eyebrows, her pain and her Tehuana dress
caballerosidad | John Landy | Stopped in the middle of a championship race to help up a fallen rival, and still won
caballerosidad | Luz Long | Was the first to congratulate Jesse Owens in Berlin, arm in arm, in front of Hitler
sororidad | Dorothy Height | Led the National Council of Negro Women for 40 years
sororidad | Sampat Pal Devi | Gathered the women of her village in pink saris, with sticks, against violent husbands
animales | Gerald Durrell | Made a zoo not to show animals but to save those about to disappear
animales | Monty Roberts | Watched wild horses talk with their bodies, and showed that they can be tamed without violence
cuidar | John Bayley = John Bayley (writer) | Cared for his wife, Iris Murdoch, when she lost her memory, and wrote how it was
cuidar | Mary Seacole | Nobody would take her as a nurse, so she paid her own way to Crimea to care for soldiers
diario | Samuel Pepys | Wrote down in shorthand ten years of his life, with a plague and a great fire in them
diario | Anaïs Nin | Began her diary at eleven, and kept it all her life
cocina | Julia Child | Learned to cook at 36, and taught a country French food on television
cocina | Petrona Carrizo de Gandulfo = Doña Petrona | Taught Argentina to cook, with one big book and decades on television
parrilla | Tootsie Tomanetz | Works in a school during the week, and on Saturdays makes some of the best barbecue in Texas
parrilla | Francis Mallmann | Left haute cuisine to cook over open fire, as they do in Patagonia
nutricion | Jamie Oliver | Walked into school kitchens, and made a government spend more on children's lunch
nutricion | Christiaan Eijkman | Noticed that hens fed polished rice fell ill, and came upon what we now call vitamins
panaderia | Lionel Poilâne | Kept his father's round sourdough loaf, and sent it from Paris to the world
panaderia | Nancy Silverton | Made a starter with grapes and flour, and brought good bread back to Los Angeles
huerto | Ron Finley | Planted vegetables on the strip by his sidewalk in Los Angeles, and got the law changed
huerto | Masanobu Fukuoka | Grew rice without plowing or chemicals, and told how in The One-Straw Revolution
calistenia | Charles Atlas | A skinny boy who got strong, and sold the world a course without weights
calistenia | Paddy Doyle = Paddy Doyle (athlete) | Did a million and a half press-ups in one year
costura | Cristóbal Balenciaga | A seamstress's son who could design, cut and sew a whole dress on his own
costura | Ann Lowe | Made Jacqueline Kennedy's wedding dress twice, because a flood ruined the first one
escritura | Gabriel García Márquez | Shut himself in for eighteen months to write One Hundred Years of Solitude, on credit
escritura | Toni Morrison | Wrote with two children and a job as an editor, and won the Nobel
seduccion | Ovid | Wrote in verse how to win someone's love, and the emperor sent him into exile
seduccion | Ninon de l'Enclos | Chose her lovers and never depended on one, and all Paris wanted to be in her salon
consentimiento | Chanel Contos | Gathered thousands of stories from classmates, and Australia put consent in its schools
consentimiento | Gisèle Pelicot | Asked for her trial to be public, so that shame would change sides
hablarsexo | Ruth Westheimer | At 52 she began answering on the radio the questions nobody dared to ask
hablarsexo | Emily Nagoski | Explained with science, in Come as You Are, that there is no one normal way to feel desire
saludsexual | Mechai Viravaidya | Talked about condoms all over Thailand without shame, until people gave them his name
saludsexual | Joycelyn Elders | Defended clear sex education as the top doctor of the United States, and lost the post for it
placer | Shere Hite | Asked thousands of women about their pleasure, and published what they answered
placer | Helen O'Connell = Helen O'Connell (urologist) | A surgeon who mapped an anatomy that the textbooks had left half drawn
fertilidad | Kyusaku Ogino | Worked out how to estimate the fertile days from the length of earlier cycles
fertilidad | Miriam Menkin | The first person to fertilize a human egg outside the body, in 1944
suelopelvico | Arnold Kegel | A doctor whose exercises for the pelvic floor carry his name
suelopelvico | Jean Hay-Smith | A physiotherapist who tested whether pelvic floor exercises really work
conducir | Bertha Benz | Took her husband's car without telling him, and made the first long trip by automobile
conducir | Irv Gordon | Drove the same car for more than three million miles
ciclismo | Annie Londonderry | Had hardly ridden a bicycle when she set out around the world with one, in 1894
ciclismo | Heinz Stücke | Left home by bicycle in 1962, and rode through almost every country for fifty years
futbol | Marta = Marta (footballer) | Learned in the street, playing with the boys, and is the top scorer of the Women's World Cup
futbol | Andrés Iniesta | Scored in extra time the goal that won the 2010 World Cup for Spain
viajar | Ibn Battuta | Left Morocco at 21 for a pilgrimage, and came home almost thirty years later
viajar | Nellie Bly | Went around the world in 72 days, alone and with one small bag
acampar | Thomas Hiram Holding | A tailor who camped with a canoe and a bicycle, and wrote the first campers' handbook
acampar | Ray Jardine | Cut the weight of the backpack by making his own gear, and thousands hike lighter
orientacion | Mau Piailug | Steered a canoe from Hawaii to Tahiti with only the stars and the swell
orientacion | Harriet Tubman | Led dozens of people out of slavery by night, following the North Star
pesca | Izaak Walton | Wrote in 1653 The Compleat Angler, a book on fishing and on living without hurry
pesca | Joan Wulff | Beat the men at fly casting in 1951, and has taught it ever since
supervivencia | Poon Lim | Survived 133 days alone on a raft in the South Atlantic
supervivencia | Ada Blackjack | Learned to hunt and trap on an Arctic island, and was the only one of her expedition to live
cuentas | Shakuntala Devi | Multiplied two thirteen-digit numbers in her head, in 28 seconds
cuentas | Thomas Fuller = Thomas Fuller (mental calculator) | Enslaved in Virginia and unable to write, he worked out in his head the seconds of a whole life
raices | Henry Louis Gates Jr. | Helps people find their ancestors on television, with archives and DNA
raices | Edmund de Waal | Followed his family through two centuries by way of 264 tiny Japanese carvings
plantas | Ynés Mexía = Ynes Mexia | Began at 55, and collected some 145,000 plants from Alaska to Tierra del Fuego
plantas | Robin Wall Kimmerer | A Potawatomi botanist who joins what science knows of plants and what her people know
leer | Luis Soriano = Biblioburro | A teacher who rides his two donkeys to villages of Colombia, loaded with books
leer | Alberto Manguel | As a teenager he read aloud to Borges, who was blind, and wrote a history of reading
mirar | Wilson Bentley | A farmer who photographed more than five thousand snowflakes, and found no two alike
mirar | Jean-Henri Fabre | Spent his life on his knees watching insects, and told it like a novel
estrellas | Robert Evans = Robert Evans (astronomer) | A minister who found 42 exploding stars by eye, more than anyone in history
estrellas | Caroline Herschel | Discovered eight comets, and was the first woman with a salary as a scientist
ritmo | Evelyn Glennie | A profoundly deaf percussionist who plays barefoot, to feel the sound through the floor
ritmo | Babatunde Olatunji | Came to study, and his Drums of Passion took African drumming into millions of homes
instrumento | Toumani Diabaté | Heir to seventy generations of kora players, he took its 21 strings to the world
instrumento | Adolphe Sax | Survived one accident after another as a child, and invented the saxophone
otralengua | Cleopatra | The only ruler of her dynasty known to have learned Egyptian, among several other languages
otralengua | José Rizal | A doctor and novelist of the Philippines who could talk in more than twenty languages
conservar | Nicolas Appert | A confectioner who found out how to keep food for years in sealed jars
conservar | Mohammed Bah Abba | Put one clay pot inside another with wet sand between, and vegetables last weeks without power
lanzar | Satchel Paige | Pitched for decades where he was allowed to, and reached the major leagues at 42
lanzar | Kurt Steiner = Kurt Steiner (stone skipper) | Made a stone skip 88 times across the water, a world record
trepar | Nalini Nadkarni | Climbs to the tops of rainforest trees, to learn how so much life can grow up there
trepar | Steve Sillett = Stephen C. Sillett | Was the first scientist to climb into the crowns of the great redwoods
arreglar | William Kamkwamba | At fourteen, with scrap and a library book, he built the windmill that lit his house
arreglar | Martine Postma = Repair Café | Gathered neighbors with tools in Amsterdam, and there are repair cafés all over the world
herramientas | P. L. Robertson | Cut his hand when a screwdriver slipped, and invented the square-socket screw
herramientas | Ferdinand Cheval | A postman who picked up stones on his round, and built a palace with them in 33 years
letra | Platt Rogers Spencer = Spencerian script | Took his letters from the smooth pebbles of a stream, and a whole country wrote like him
letra | Rosemary Sassoon | Asked children which letters they found easiest to read, and made a typeface out of the answer
jugar | Lizzie Magie | Invented The Landlord's Game to criticize landlords, and Monopoly came out of it
jugar | Marion Tinsley | Lost only a handful of games of checkers in over forty years, and played against a computer
tejer | Nilda Callañaupa Alvarez | Founded a centre in Cusco where the weavers of the Andes teach the old patterns to the young
tejer | Elizabeth Zimmermann | Told knitters to trust their own head instead of the pattern, and changed how a country knits
bailar | Amalia Hernández | Took the dances of Mexico's villages to the great theatres of the world
bailar | Carmen Amaya | Danced flamenco barefoot as a child, and later in trousers, with a footwork nobody had seen
gen-preguntar | Socrates | Taught by asking, and wrote nothing down
gen-preguntar | Larry King | Asked short, simple questions in tens of thousands of interviews
fil-asombro | Jostein Gaarder | Told the history of philosophy as a mystery for a girl in Sophie's World
fil-asombro | Bryan Magee | Brought great philosophers to British television, and made them speak plainly
psi-habitos | Benjamin Franklin | Tracked thirteen virtues in a little book, one week at a time
psi-habitos | B. J. Fogg | Teaches how to change with habits so tiny they need no willpower
fil-cambiar | Antony Flew | After fifty years defending atheism, he said the evidence had changed his mind
fil-cambiar | Frank Cameron Jackson | Invented Mary the color scientist against materialism, and later changed sides
sal-emergencia | James B. Herrick | Described in 1912 how to recognize a heart attack in a living patient
sal-emergencia | Henry Heimlich | His maneuver against choking is taught all over the world
gen-lenguaje | Paul Ekman | Catalogued every movement of the face and what it says
gen-lenguaje | Marcel Marceau | Told whole stories without a word for sixty years
cue-tiempo | Francis Beaufort | Created the wind scale that sailors still use
cue-tiempo | Maureen Flavin Sweeney | Her weather readings from the coast of Ireland helped choose the date of D-Day
rel-silencio | Thomas Merton | A Trappist monk whose books sent many people looking for silence
rel-silencio | Tenzin Palmo | Spent twelve years in a cave in the Himalayas, three of them in strict retreat
gen-conversacion | Samuel Johnson | His friend Boswell wrote down his conversations, and people still read them
gen-conversacion | Terry Gross | Has talked with thousands of guests on the radio since the seventies
gen-agradecer | David Steindl-Rast | A monk who has spent his life teaching gratitude
gen-agradecer | Sarah Josepha Hale | Wrote letters for years until her country had a day to give thanks
gen-disculpa | Willy Brandt | Knelt in Warsaw before the monument to the ghetto
gen-disculpa | Kevin Rudd | Apologized in Parliament to the Aboriginal children taken from their families
gen-pedir | Betty Ford | Told her country about her addiction, and thousands asked for help after her
gen-pedir | Amanda Palmer | Paid for a record by asking her listeners, and wrote about how to ask
len-propia | Andrés Bello | Wrote a grammar of Spanish for the use of Americans
len-propia | Fernando Lázaro Carreter | Wrote for years on how the press uses Spanish, and those columns became a bestseller
gen-vecinos | Corrie ten Boom | Hid neighbors persecuted by the Nazis behind a wall of her bedroom
gen-vecinos | Atanase Périfan = fr:Atanase Périfan | Invented Neighbors' Day, celebrated in many countries
gen-padres | Rosalynn Carter | Founded an institute for those who care for their family
gen-padres | Annie Ernaux | Wrote about her mother's last years with Alzheimer's
cue-respirar | F. Matthias Alexander | An actor who lost his voice, and found out how posture and breath bring it back
cue-respirar | Stig Severinsen | Held his breath for 22 minutes, and teaches others to breathe
cue-descanso | Kelly Slater | Won at Pipeline a few days before turning 50
cue-descanso | Dara Torres | Won three Olympic silver medals in the pool at 41
psi-estres | Richard Lazarus | Said that stress depends on how we judge what happens and what we can do about it
psi-estres | Robert Sapolsky | Studied baboons in Kenya for decades to learn what stress does to a body
psi-emociones | Robert Plutchik | Drew the wheel of emotions, with its colors and its opposites
psi-emociones | Marc Brackett | Took a method for naming emotions to thousands of schools
gen-empatia | Carl Rogers | Made empathy the heart of therapy
gen-empatia | Mary Gordon = Mary Gordon (child advocate) | Takes a baby into the classroom so that children learn empathy
gen-perdonar | Eva Mozes Kor | Survived Auschwitz as a child, and forgave in public
gen-perdonar | Immaculée Ilibagiza | Hid for three months from the genocide in Rwanda, and forgave her family's killers
gen-duelo | Joan Didion | Told the year after her husband's death in a book that keeps millions company
gen-duelo | C. S. Lewis | Wrote down his grief for his wife day by day, at first under another name
gen-mesa | Madame Geoffrin = Marie Thérèse Geoffrin | The Enlightenment dined at her house, artists on Mondays and writers on Wednesdays
gen-mesa | Gertrude Stein | Picasso, Matisse and Hemingway met in her living room
cue-fuego | Ray Mears | Taught television audiences how the first peoples make fire
cue-fuego | Ötzi | Carried embers and tinder fungus over the Alps more than 5,000 years ago
cue-levantar | Lillian Moller Gilbreth | Studied how people move at work, so that it would tire them less
cue-levantar | Wojciech Jastrzębowski | Gave ergonomics its name in 1857: a science of work that wears nobody out
cue-defensa | Edith Garrud | Taught jujutsu to the suffragettes so that they could protect themselves
cue-defensa | Imi Lichtenfeld | Created krav maga from what worked in street fights
cue-nudos | Clifford Warren Ashley | Collected almost four thousand knots in a single book
cue-nudos | Karl Prusik | Invented the knot climbers use to go up a rope
cue-equilibrio | Bill Dan | Balances rough stones on top of each other, with nothing but patience
cue-equilibrio | Mary Tinetti | Showed that many falls in old age can be foreseen and prevented
cue-comba | Zorawar Singh = Zorawar Singh (jump-rope athlete) | Broke records jumping rope on roller skates
cue-comba | Ashrita Furman | Holds hundreds of odd records, several of them with a jump rope
cue-movilidad | Johanna Quaas | Was the oldest gymnast still competing, at 86
cue-movilidad | Moshé Feldenkrais | Hurt his knee, and created a method for relearning how to move
cue-caminar | Grandma Gatewood | Walked the whole Appalachian Trail on her own at 67, in sneakers
cue-caminar | Peace Pilgrim | Walked more than 40,000 km across the United States for peace
cue-caer | Vesna Vulović | Survived the highest fall without a parachute: 10,160 meters
cue-caer | Juliane Koepcke | Fell 3,000 meters strapped to her seat, and walked out of the rainforest`,
};
