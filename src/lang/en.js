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
    computo: "Can you do things with a computer that others can't?", instrumento: "Do you sing or play an instrument?", sociedad: "Do you like to understand why people and countries are the way they are?",
    aire: "Do you like to travel, or to sleep far from the city?", negocio: "Have you sold something or started a business?", dinero: "Do you keep track of your money?", cargo: "Have other people depended on your work?",
    imagen: "Do you draw, paint or design?", camara: "Do you watch films closely, or make photos and videos?", publico: "Do you dare to speak in front of a group?", manos: "Do you fix things instead of calling someone?",
    cuidado: "Do you look after a home, someone ill or an animal?", hijos: "Do you have children, or look after any?", juegos: "Is there a game you take seriously?", aguante: "Do you run, swim or cycle?",
    equipo: "Do you play a ball sport or a target sport?", baile: "Do you dance?", volante: "Can you drive?", escribir: "Do you write, even if nobody reads it?", caracter: "Have you worked on your character on purpose?",
    ser: "Have you worked on the kind of {man/woman} you want to be?", musica: "Is music more than a background to you?", ciencia: "Do you read about nature or the universe for pleasure?", numeros: "Do you get along with numbers?",
    gusto: "Do people notice how you dress, or how you keep your home?", bebida: "Do you make or taste drinks?", taller: "Do you make objects?", riesgo: "Have you tried a board sport, climbing or diving?",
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
    notes: [["We are all born equal;", "what you learn", "is drawn on you."], ["No skill grows", "on its own."]],
  },
  plane: {
    open: "Open plane", where: "Where to look", branches: "Branches", mini: "Small map of the plane", sign: (field) => `Branch: ${field}`, all: "The thirty branches", intro: "Each one leaves the body, grows its skills and ends in an ascension.",
    soon: "Being written", count: (n, all) => `${n} of ${all} skills`, masters: (n) => `${n} ${n === 1 ? "Master" : "Masters"}`, about: (ascension, n, all) => `${ascension}. ${n} of ${all}`,
    master: "Master", rare: "A feat that about one in a hundred people of the trade have. One of the two is enough.", when: "When and where?", wait: (n) => `The feat already counts. The stars come with the five tests: ${n} to go.`,
    leads: "It leads to", steps: (ascension, n, all) => `${ascension}: ${n} of ${all} conditions`, ascension: (field) => `Ascension of ${field}`, lit: (title) => `Lit. Title: ${title}`, off: (n, all) => `${n} of ${all} conditions`,
    rule: (n) => `It lights up when all ${n} are true at the same time. A rusty skill doesn't count until you practice it again.`, has: (name, n, need) => `${name}: ${n} of ${need}`, reached: (n, all) => `${n} of ${all}`,
    whole: "See the whole branch", saveBranch: "Save image of the branch", blank: "This branch is still being written: its places are blank, waiting for their skills.", grows: "It grows from", goesOn: (field) => `It goes on in a branch: ${field}`, inside: "In the branches",
    rises: (ascension) => `${ascension} lights up`, falls: (ascension) => `${ascension} goes out`, mastered: (name) => `${name}: Master`, follow: (field) => `Go on with ${field}`,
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
    else: "What else can you do?", write: "Write it in your own words, separated by commas. If it isn't on the map, I'll make room for it.", example: "play the ukulele, speak Russian, make origami", others: "Other skills", nothing: "Nothing is missing",
    understood: "This is what I understood", fix: "Correct the name or the part of the body if you need to.", same: (name) => `It's “${name}”`, newIn: (region) => `New in ${region}`, called: "Name", where: (name) => `Where ${name} goes`, drop: (name) => `Remove ${name}`, add: "Add to the map",
    begins: "Your map starts here", hits: (n, all) => ` I guessed ${n} of ${all}.`, highest: "The highest on your map", nearest: "What connects most to what you know",
    see: "See my map", keep: (n) => `Keep asking (${n} left)`, another: "Add another",
  },

  // ---- reading what someone types: other ways to say a skill, and the words that say where a new one goes
  also: `
programacion: programmer, coding, code, web development, software development, make apps, build websites, python, javascript, java
datos: sql, databases, data analysis, data, excel | ia: ai, artificial intelligence, prompts, chatgpt | nube: servers, linux, aws, azure, cloud computing | redes: networks
seguridad: hacking, hack, security, infosec | reparacion: computer repair, build pcs, build computers, fix computers | mecanografia: touch typing, type fast | matematicas: math, maths, algebra, calculus
senas: asl, bsl | interpretacion: translation, translate, translating | oratoria: speak in public, speaking in public, presentations, giving talks | narrar: tell stories, telling stories
humor: jokes, telling jokes, comedy, stand up, standup | actuacion: theater, theatre, act | canto: sing, karaoke | viento: saxophone, sax, flute, trumpet, clarinet, trombone | mandarin: chinese
bateria: percussion, drumming | bajo: bass guitar | dj: djing, mix music | produccion: produce music, record music | composicion: compose, write songs, songwriting, writing songs
cocina: cook | parrilla: grill, bbq, barbecue | reposteria: cakes, desserts, bake cakes, baking cakes | panaderia: bread, bake bread, bake, baking | cocteleria: cocktail, mixology, bartending, mix drinks
cafe: barista | cata: wine, wines | huerto: gardening, garden, grow plants, plants | fermentacion: brewing, brew beer, homebrewing, make beer
pesas: gym, lift weights, weightlifting, lifting, powerlifting, crossfit, go to the gym | boxeo: box | jiujitsu: jiu jitsu, bjj, judo, wrestling | arco: shoot a bow | futbol: football
correr: run, jogging, jog | natacion: swim | ciclismo: bike, biking, bicycle, ride a bike, riding a bike | yoga: pilates | meditacion: meditate, mindfulness
salsa: salsa dancing, bachata, merengue | urbano: hip hop, breakdance, breakdancing, breaking | conducir: drive, drive a car | moto: motorcycle, motorcycles, motorbike, ride a motorcycle
patinaje: skate, skateboarding, skateboard, ice skating, roller skating | surf: surf | senderismo: hike, trekking | montana: alpinism | pesca: fish | viajar: travel, traveling, travelling
navegar: sail | dibujo: draw, illustration, sketching | pintura: paint | diseno: graphic design, design, photoshop, figma | video: edit videos, make videos, videos | fotografia: photos, take photos, take pictures
modelado: blender, 3d modelling, 3d | caligrafia: lettering | estilo: fashion, style | interiores: decorating, decoration | arte: museums, art | cine: movies, films, watch movies
costura: sew | carpinteria: woodworking, wood, furniture, make furniture | electricidad: electricity, wiring | electronica: arduino, circuits | mecanica: fix cars, cars, auto repair | fontaneria: fix pipes
soldadura: weld, solder | alfareria: ceramics, clay | cerrajeria: lock picking, lockpicking, pick locks | impresion3d: 3d printer, print in 3d
finanzas: saving, save money, budgeting, budget | inversion: invest, stocks, stock market | vender: sell, sales | emprender: business, my business, entrepreneurship, entrepreneur, startup, startups | liderazgo: lead, lead teams, management | negociar: negotiate
ensenar: teach, tutoring, tutor | proyectos: manage projects, scrum | hogar: cleaning, clean, housekeeping, laundry | crianza: babysitting, babysit, look after children, kids | cuidar: nursing, care for the elderly
animales: dogs, train dogs, dog training, pets, cats | escritura: write, write stories | poesia: poems, write poems | diario: diary, journal, write a diary | voluntariado: volunteer, help others
escuchar: listen, give advice | gente: make friends, socializing, socialize, talk to people | autocontrol: discipline, patience | medicina: first aid, cpr | psicologia: therapy
derecho: contracts, paperwork, legal paperwork | biologia: evolution | paleontologia: dinosaurs | astronomia: stars, telescope, telescopes | videojuegos: gaming, play video games, videogames | ajedrez: play chess
magia: magic tricks, magic, card tricks | cubo: rubik, rubiks cube | modelismo: model kits, miniatures, warhammer | billar: billiards, snooker | seduccion: flirting, flirt, dating | placer: sex
buenpadre: fatherhood, being a father, being a dad, dad | buenamadre: motherhood, being a mother, being a mom, mom`,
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

  // ---- the skills: id | name | role | five tests, from beginner to expert, separated by ";". A test is something you can show you did.
  skills: `
memoria | Memory | Mnemonist | You remember the names of a new group; You use a memory palace for a list of 20; You memorize a whole deck of cards; You compete in memory sports; You break a record
historia | History | Historian | You put ten key events in order; You explain the causes of a war or a revolution; You weigh sources that contradict each other; You do research in archives; You write the reference work on a subject
geografia | Geography | Geographer | You place 50 countries on a map; You place almost all of them, with their capitals; You explain a country by its terrain, climate and neighbors; You make maps or regional analyses; You teach or research geography
psicologia | Psychology | Psychologist | You explain three biases and spot them in yourself; You read its main authors; You interpret a test or a study, limits included; You practice with clinical training, or do research; Your work changes how something is treated
matematicas | Mathematics | Mathematician | You work out percentages and ratios without a calculator; You handle algebra and functions with ease; You apply calculus to a problem of your own; You write correct proofs; You publish a new result
economia | Economics | Economist | You explain inflation, interest and supply; You read economic news critically; You compare countries' models using data; You analyze markets or policies for a living; Your ideas shape a policy
filosofia | Philosophy | Philosopher | You explain the central idea of three philosophers; You read a whole original work; You defend a position and its best objection; You publish essays that others discuss; You create an idea that bears your name
biologia | Biology | Biologist | You explain what cells and DNA are; You explain natural selection with an example; You use a microscope and know what you are looking at; You work in a lab or in the field; You describe something nobody knew
ajedrez | Chess | Chess player | You play a whole game without breaking a rule; You win with basic checkmates and tactics; You reach an Elo of 1500; You reach 2000 or win a local tournament; You earn an international title
derecho | Legal paperwork | Scrivener | You read a contract and understand what it binds you to; You handle a legal procedure yourself; You draft a contract that gets used; You win a claim or an appeal in writing, without a lawyer; You get paid to handle other people's contracts and paperwork
medicina | Medicine | Physician | You can do CPR and first aid; You explain how the body's systems work; You pass the basic sciences of medical school; You practice as a doctor; You are a specialist and teach other doctors
botanica | Botany | Botanist | You recognize ten plants from your area; You keep several species alive for a year; You identify an unknown plant with a key; You make a herbarium, or grafts that take; You describe a species
astronomia | Astronomy | Astronomer | You recognize five constellations; You find planets with a telescope; You photograph the deep sky; You contribute observations to scientific projects; You discover an object
estadistica | Statistics | Statistician | You tell mean, median and correlation apart; You catch a misleading chart; You analyze your own data with the right test; You design experiments or models that guide decisions; You develop new methods
fisica | Physics | Physicist | You explain Newton's laws with examples; You solve problems on energy and electricity; You understand relativity and quantum physics, equations included; You work or do research in physics; You publish a discovery
quimica | Chemistry | Chemist | You read the periodic table; You balance a reaction and predict its products; You do simple syntheses safely; You work in a lab; You create a new compound or process
ia | AI agents | Artificer | You use a model daily and know when it is wrong; You automate a task of yours with an agent; You publish an agent that works outside your computer; You measure it with tests and other people depend on it; You create techniques that others adopt
programacion | Programming | Engineer | You write a script that solves something real for you; You build a small complete app, with its own data; You maintain an app that other people use; You design and run production systems for a company; Other engineers learn from your work, after more than ten years in the trade
datos | Data and SQL | Analyst | You query a table with filters and sums; You design a database with no duplicates; You build reports a company uses every day; You move and clean data from several systems without losing any; You design the data platform of a large organization
paleontologia | Paleontology | Naturalist | You put the eras in order and know what lived in each; You explain the five great extinctions; You read papers on the subject and compare hypotheses; You work on a dig or in a collection; You describe a species
redes | Networking | Network engineer | You explain what an IP address is and fix your Wi-Fi; You design a local network and work out its subnets; You build that network with real equipment, VLANs and a firewall; You run the network of several sites; You design carrier or data center networks
seguridad | Cybersecurity | Sentinel | You use a password manager and two-factor login everywhere; You audit a website and find common flaws; You fix real vulnerabilities in production; You do an authorized penetration test, with a report; You discover new flaws and publish them with their CVE
nube | Cloud | Administrator | You set up a server and log in over SSH; You publish an app with its own domain and HTTPS; You manage a company's access, backups and patches; You design automated infrastructure that survives failures; You answer for platforms with millions of users
sistemas | System design | Architect | You draw the parts of an app and how they talk to each other; You explain why you choose a database or a queue; You design a system that others build; Your design survives failures and heavy traffic; You define the architecture of a large company

cine | Film | Cinephile | You choose films by who directs them; You notice the framing, the editing and the cinematography; You have seen more than 200 and back your ratings with arguments; You publish reviews or direct a short; You make or study films for a living
estilo | Dressing well | Dandy | You know your measurements and buy your size; You match cut and color to your body; You have a style of your own that others recognize; You order made-to-measure clothes and advise others; You design clothes that others wear
fotografia | Photography | Photographer | You frame with intention; You handle aperture, speed and ISO; You make a series with an idea behind it; You get paid for your photos; You exhibit or publish your work
dibujo | Drawing | Illustrator | You draw an object and people recognize it; You handle proportion and perspective; You draw people from memory in several poses; You sell illustrations or publish a work; Your line is recognized without a signature
interiores | Interior design | Interior designer | You arrange your room with an idea; You choose light, color and furniture that go together; You redo a whole room; You design spaces for clients; Your projects get published
video | Video editing | Editor | You cut and join clips so they make sense; You edit with music, titles and rhythm; You publish a video that people watch to the end; You edit for clients; You cut a feature film
pintura | Painting | Painter | You mix the color you are after; You finish a painting from life; You master a technique, oil or watercolor; You sell paintings; You have a solo show
arte | Art history | Curator | You recognize ten works and their period; You tell movements apart by their style; You explain a work by its context; You work in a museum or publish; You organize an exhibition
caligrafia | Calligraphy | Calligrapher | You write in a clear, even hand; You master one alphabet with a pen; You compose a whole sheet; You take commissions; You create your own typeface
diseno | Visual design | Designer | You choose type and color with a purpose; You build a whole interface from a design; You create a coherent identity with your own hands; Clients pay you to design; Your style influences others
modelado | 3D modeling | Digital sculptor | You model a simple object; You give it believable materials and light; You model a whole character; You sell models or use them in a product; Your work appears in films or games
animacion | Animation | Animator | You make a ball bounce with weight; You animate a walk cycle; You finish a one-minute short; You animate for a living; You direct animation

escucha | Music listening | Music lover | You listen to whole albums, from start to finish; You tell genres and eras apart; You have compared more than 100 albums and can explain your ranking; You recognize structure and production by ear; You write reviews or curate, and others follow you
guitarra | Guitar | Guitarist | You switch between three chords without stopping; You accompany a whole song; You play a solo you like at full speed; You play live with a band; Other guitarists study what you play
piano | Piano | Pianist | You play a simple melody with one hand; You play an easy piece with both hands; You play several whole pieces in front of others; You perform classical repertoire or improvise; You give concerts
bateria | Drums | Drummer | You keep a basic beat with hands and feet; You play a whole song in time; You switch styles and play fills; You play live with a band; You get hired to record with others
bajo | Bass | Bassist | You follow the root of each chord; You play a whole song in time; You create your own lines; You play live with a band; You get hired to record with others
dj | Live mixing | DJ | You blend two songs and nobody notices; You mix for an hour straight; You read the crowd and fill the floor; You get booked for parties; You play at festivals
teoria | Music theory | Theorist | You read notes on a staff; You build scales and chords; You analyze the harmony of a song; You arrange for several instruments; You teach at a conservatory
violin | Violin | Violinist | You get a clean sound out of it; You play a melody in tune; You play in an ensemble; You play in an orchestra; You are a soloist
composicion | Composition | Composer | You come up with a melody and record it; You finish a song; You publish several songs; You compose on commission; Others perform your work
produccion | Music production | Producer | You record an idea on your computer; You mix a song that sounds good anywhere; You release an album or EP; You produce other artists; Your productions define a sound

espanol | Spanish | Polyglot | You introduce yourself and ask for what you need; You hold a simple conversation; You work or study in Spanish; You negotiate and write with professional precision; You joke, argue and hint like a native
ingles | English | Polyglot | You introduce yourself and ask for what you need; You hold a simple conversation; You work or study in English; You negotiate and write with professional precision; You joke, argue and hint like a native
narrar | Storytelling | Storyteller | You tell an anecdote and people listen to the end; You build suspense and land the ending; People ask you to tell it again; You publish or perform stories; You tell them for a living
humor | Humor | Comedian | You make your friends laugh; You improvise in conversation; You make strangers laugh; You perform on stage; You sell out theaters
oratoria | Public speaking | Speaker | You present to a group with your notes; You present without reading; You defend a technical subject before a panel and take its questions; You get invited to give talks; You fill a room with your name
debate | Debate | Debater | You defend your idea without getting angry; You state the opposing view fairly; You change your mind when you are beaten; You compete in debates or moderate them; You represent others in public
frances | French | Polyglot | You introduce yourself and ask for what you need; You read simple texts and follow a slow talk; You talk with a native for fifteen minutes; You work or study in French; You joke, argue and hint like a native
portugues | Portuguese | Polyglot | You introduce yourself and ask for what you need; You read simple texts and follow a slow talk; You talk with a native for fifteen minutes; You work or study in Portuguese; You joke, argue and hint like a native
italiano | Italian | Polyglot | You introduce yourself and ask for what you need; You read simple texts and follow a slow talk; You talk with a native for fifteen minutes; You work or study in Italian; You joke, argue and hint like a native
aleman | German | Polyglot | You introduce yourself and ask for what you need; You read simple texts and follow a slow talk; You talk with a native for fifteen minutes; You work or study in German; You joke, argue and hint like a native
actuacion | Acting | {Actor/Actress} | You read a character aloud with intention; You memorize and act a scene; You act in a whole play; You get paid to act; You play the lead
mandarin | Mandarin | Polyglot | You introduce yourself with the right tones; You recognize 500 characters; You talk with a native for fifteen minutes; You work or study in Mandarin; You joke, argue and hint like a native
japones | Japanese | Polyglot | You read hiragana and katakana; You recognize 500 kanji; You talk with a native for fifteen minutes; You work or study in Japanese; You joke, argue and hint like a native
senas | Sign language | Sign interpreter | You spell your name and say hello; You hold a simple conversation; You talk with a deaf person with no other help; You interpret for a living; You teach the language
interpretacion | Interpreting | Interpreter | You translate live for a relative; You interpret a whole call without losing the thread; You work as a professional interpreter; You spend years on critical cases, medical or legal; You interpret conferences simultaneously

hogar | Running a home | Homemaker | You wash, clean and tidy without being asked; You live on your own for a year; You keep up a home with more people in it; You buy or build your own; Your home is where your people gather
finanzas | Personal finance | Administrator | You know where your money goes each month; You stick to a budget for three months; You have savings for six months and no expensive debt; Your net worth grows several years in a row; You live off what you own
crianza | Child care | Caregiver | You look after a child for an afternoon; You look after a child for several days; You are there for a child for years; Several families trust you with their children; You work with children and train others
buenpadre | Good father | Father | You take care of your child on your own for a whole day; You are there for what matters to them: the game, the school play, the fear at night; You say sorry when you were wrong with them; They tell you their problems without being asked; They are grown up and call because they want to
buenamadre | Good mother | Mother | You understand what your child needs before they can say it; You ask for help before you run out of strength; You say sorry when you were wrong with them; They tell you their problems without being asked; They are grown up and call because they want to
ensenar | Teaching | Teacher | You explain something and the other person can repeat it; You prepare someone for an exam and they pass; You teach a whole course; You teach for a living; Your students go further than you
vender | Selling | Seller | You sell something to someone you know; You sell something to a stranger; You meet a sales target several months running; You close big sales; You lead a sales team
negociar | Negotiation | Negotiator | You ask for a discount and get it; You negotiate your salary; You close a deal where both sides win; You negotiate large contracts; You settle conflicts between companies or countries
liderazgo | Leadership | Captain | You organize a group to get something done; You answer for other people's work; Your team delivers when you are away; You lead more than ten people; You train other leaders
inversion | Investing | Investor | You understand compound interest and risk; You put money in a fund every month; You hold your portfolio through a crash; Your investments earn more than your salary; You manage other people's money
proyectos | Project management | Project manager | You finish a project of your own on time; You coordinate several people with deadlines; You deliver a project of several months to a client; You run several at once with a budget; You direct large programs
emprender | Own business | Entrepreneur | You sell something of yours to a stranger; You register a business with a product; The business covers its costs; You pay salaries, yours included; You sell it, or it runs without you

correr | Running | Runner | You run for 20 minutes without stopping; You run 5 km; You run 10 km in under {60/70} minutes; You finish a marathon; You race for the podium
natacion | Swimming | Swimmer | You float and swim across a pool; You swim 400 meters without stopping; You master the four strokes; You swim two kilometers in open water; You compete
canto | Singing | Singer | You sing an easy song in tune; You breathe and project without hurting yourself; You sing a whole song in front of others; You sing live with a band; You sing for a living
yoga | Yoga | Yogi | You finish a class; You practice every week for three months; You hold inverted balances; You teach classes; You train other teachers
meditacion | Meditation | Contemplative | You sit for ten minutes without your phone; You do it daily for a month; You use it to calm down in a hard moment; You complete a retreat of several days; You guide others
viento | Wind instrument | Saxophonist | You get a clean note; You play a whole melody; You play in an ensemble; You improvise live; You are a soloist
buceo | Scuba diving | Diver | You snorkel with ease; You get the basic certification; You log 30 dives; You are a guide, or you dive in caves; You explore where nobody has been
apnea | Freediving | Freediver | You hold your breath for a minute; You hold it for two minutes and go down 5 meters; You go down 15 meters with technique; You go down 30 meters; You compete

amistad | Friendship | Friend | You have someone to call on a bad day; You keep a friend for more than five years; You get through a serious fight with a friend; You were there when someone's life fell apart; Your friends are family, decades later
pareja | Love in a couple | Partner | You say what you feel without being asked; You keep a relationship for more than a year; You argue without wounding and settle it; You build a life project together; You still choose each other, decades later
escuchar | Listening | Confidant | You let people finish without interrupting; You ask questions instead of giving advice; People come to you when something hurts; You support people in crisis, with training; It is your trade
gente | People skills | Host | You start a conversation with someone new; You put a group of strangers at ease; Strangers tell you personal things; People take you for the host at other people's parties; You create a community that lives on without you
limites | Setting limits | Guardian | You say no once without justifying it; You say no to someone you love; You end a relationship that was hurting you; People respect you without your raising your voice; You teach others to do it
autocontrol | Self-control | Stoic | You notice the impulse before you follow it; You keep up something hard for a month; You give up a habit for a year; You stay calm when everyone else loses it; Others learn from your composure
masculinidad | Masculinity | Man of his word | You say in your own words what man you want to be; You keep your word when it no longer suits you; You stand up for someone when it costs you; You hold your people up in a crisis, and know how to ask for help; A younger man looks up to you
feminidad | Femininity | Woman of mettle | You say in your own words what woman you want to be; You show what you feel without apologizing for it; You care for your people without leaving yourself for last; You stay firm and warm in a crisis; A younger woman looks up to you
caballerosidad | Chivalry | Gentleman | You give up your place to someone who needs it more; You arrive on time, and if you can't, you say so beforehand; You treat the waiter and the boss the same; You help and expect nothing back, not even thanks; Others learn manners from you
sororidad | Sisterhood | Ally | You celebrate another woman's success without comparing yourself; You stop a rumor about another woman instead of repeating it; You stand by another woman at her worst moment; You open a door for another woman: a job, a client, an introduction; You create a group of women that lives on without you
animales | Raising animals | Breeder | You look after a pet for a year; You train it with rewards; You rescue and rehabilitate another; You work with animals; You are an authority on a species
cuidar | Caring for the sick | Caregiver | You stay with someone who is ill for a day; You handle their medicines and appointments; You care for someone for months; It is your trade; You run a care center or train others
diario | Journaling | Chronicler | You write for a week straight; You write for a year; You reread it and change something in your life because of it; You keep it for years and see your patterns; You publish your memoirs
voluntariado | Volunteering | Volunteer | You help a cause for a day; You help every month for a year; You organize something that helps many people; You run a social project; Your project changes a community
escritura | Writing | Writer | You finish a text and let someone read it; You rewrite until it is clear; You publish and strangers read you; You get paid to write; You publish a book that lasts
poesia | Poetry | Poet | You learn a poem you like by heart; You write one and share it; You master a form, sonnet or haiku; You publish a collection; Others learn your lines by heart

cocina | Cooking | Cook | You make a dish without looking at the recipe; You cook nearly all your food; You serve guests a full menu; You charge for cooking; You run a kitchen
parrilla | Grilling | Grill master | You light the charcoal on your own; You serve the meat as each guest likes it; You smoke a cut for hours; You cook for fifty people; You compete or own a steakhouse
cafe | Coffee | Barista | You brew filter coffee with measurements; You tell roasts and origins apart; You pull a good espresso and draw in the milk; You work as a barista; You roast your own coffee
nutricion | Nutrition | Nutritionist | You read a food label and understand it; You work out your calories and protein; You follow a plan for months and it shows; You plan other people's diets, with training; You work with athletes or patients
reposteria | Pastry | Pastry cook | You bake a cake without a boxed mix; You make different creams and doughs; You decorate a celebration cake; You sell to order; You are a professional pastry cook
panaderia | Bread baking | Baker | You bake a loaf that rises; You make bread every week; You keep a sourdough starter going; You sell your bread; You own a bakery
huerto | Vegetable garden | Gardener | You keep a kitchen herb alive; You harvest something you planted; You eat from your garden every week; You sell the harvest; You live off the land
cocteleria | Cocktails | Bartender | You make one classic well; You make ten classics from memory; You invent one that people order again; You work behind a bar; Other bars copy your menu
fermentacion | Fermentation | Fermenter | You make pickles or yogurt; You make kombucha or sauerkraut; You make beer or mead worth drinking; You sell what you ferment; You create a product of your own
cata | Wine tasting | Sommelier | You tell three grapes apart; You describe a wine in order; You choose the wine for a menu; You are a certified sommelier; Your score moves the price

pesas | Weight training | Athlete | You do the basic lifts with good technique; You train for six months without quitting; You bench press {your own body weight/half your body weight}; You bench press {1.25 times/three quarters of} your body weight; You compete in strength or bodybuilding
calistenia | Calisthenics | Gymnast | You do {five clean pull-ups/one clean pull-up}; You do {fifteen pull-ups and twenty dips/seven pull-ups and nine dips}; You do a muscle-up; You hold a full planche; You compete
tenis | Tennis | Tennis player | You keep a rally going for ten shots; You serve and play a set; You win matches at a club; You enter tournaments; You play professionally
beisbol | Baseball | Baseball player | You catch and throw with ease; You hit against a real pitcher; You play a season on a team; You play in a regional league; You play professionally
boxeo | Boxing | Boxer | You keep your guard up and throw the basic punches; You string combinations together while moving your feet; You spar under control; You fight in an amateur tournament; You fight professionally
escalada | Climbing | Climber | You climb an easy route on a rope; You belay someone else; You lead climb on rock; You climb grade 7a; You open new routes
jiujitsu | Jiu-jitsu | Grappler | You fall and get up without hurting yourself; You escape the basic positions; You earn the blue belt; You earn the purple belt or compete; You earn the black belt
remo | Rowing | Rower | You row for half an hour with technique; You row 2 km at a good pace; You row in a crew; You race in regattas; You compete internationally
arco | Archery | Archer | You shoot safely; You group your arrows at 18 meters; You compete at your club; You compete nationally; You compete internationally
esgrima | Fencing | Fencer | You master the guard and the lunge; You finish a bout; You compete at your club; You compete nationally; You compete internationally

costura | Sewing | Tailor | You sew on a button and hem trousers; You alter your clothes to fit you; You make a whole garment; You sew to order; You make tailored suits
fontaneria | Plumbing | Plumber | You unclog a sink; You replace a tap or a toilet; You install the pipes of a bathroom; You work with a license; You run job sites
electricidad | Electrical work | Electrician | You replace a socket safely; You install a new circuit; You wire a house; You work with a license; You run industrial installations
mecanica | Car repair | Mechanic | You change a tire and the oil; You change brakes and filters; You diagnose an engine fault; You work in a repair shop; You rebuild engines
carpinteria | Carpentry | Carpenter | You cut and join two pieces square; You build a simple piece of furniture; You make joints without screws; You sell your furniture; You are a master with a workshop
reparacion | PC repair | Technician | You replace memory or a drive on your own; You diagnose someone else's PC and get it running; You do professional tech support; You repair boards with a soldering iron; Other technicians send you the impossible cases
alfareria | Pottery | Potter | You shape a piece and fire it; You center clay on the wheel; You make a set of matching pieces; You sell your ceramics; People collect your work
soldadura | Welding | Welder | You run a straight bead; You join pieces that hold weight; You build a gate or a table; You work with a certification; You weld pressure pipes or underwater
impresion3d | 3D printing | Maker | You print a downloaded model; You design a part that fits; You calibrate and repair your printer; You sell your own parts; You manufacture a product
electronica | Electronics | Electronics engineer | You build a circuit on a breadboard and it works; You program a microcontroller with sensors; You design and solder your own board; Your design goes into mass production; You create a chip or a patent

videojuegos | Video games | Gamer | You finish a hard game; You pass 200 hours in a competitive one; You master games of different genres; You reach the top rank of a competitive game; You win a tournament with prize money
mecanografia | Typing | Typist | You type without looking at the keyboard; You type 60 words per minute; You type 90 words per minute; You type 120 words per minute; You compete
billar | Pool | Pool player | You pot a ball you aimed at; You control where the cue ball stops; You clear the table in one turn; You win local tournaments; You play professionally
cubo | Rubik's Cube | Cuber | You solve it with help; You solve it from memory; You get under a minute; You get under twenty seconds; You compete at world level
magia | Card magic | Magician | You do a trick that surprises people; You master three sleights nobody sees; You perform a whole routine; You perform for a paying audience; You invent tricks that others use
malabares | Juggling | Juggler | You keep three balls up for a minute; You do tricks with three; You keep five balls up; You perform in public; You work in a circus
modelismo | Scale models | Miniaturist | You build a model from a kit; You paint it with light and shadow; You build a diorama; You sell your models or win contests; You design your own models
cerrajeria | Locksmithing | Locksmith | You understand how a lock works; You open your own with picks; You replace and install locks; You work as a locksmith; You open safes

seduccion | Seduction | Charmer | You ask out someone you like; You flirt and can tell whether they are interested; Your first dates lead to a second one; You take a rejection with grace and don't insist; Others ask you for advice before a date
consentimiento | Consent | Trusted partner | You explain what a clear yes is; You ask before going further; You stop at the first doubt, with no reproach; You say no halfway through and stand by it; You teach others to ask for it and respect it
hablarsexo | Talking about sex | Confidant | You say what you like and what you don't; You ask your partner the same; You talk about an intimate problem without blaming anyone; You get through a difficult stage together; You advise others, with training
saludsexual | Sexual health | Educator | You know how to use a condom properly; You know the methods of prevention and what each one is for; You get the checkups recommended for your age; You teach others with reliable information; You work in sexual health
placer | Shared pleasure | Lover | You know what you like; You pay attention to what the other person likes; Their pleasure matters to you as much as yours; It keeps getting better over the years; You teach it for a living, with training in sexology
fertilidad | Cycle and fertility | Counselor | You explain the phases of the cycle; You compare the methods of contraception; You choose one with your doctor and use it properly; You support someone who wants or expects a child; You work in family planning
suelopelvico | Pelvic floor | Physical therapist | You find those muscles and contract them; You train them every week for three months; You use them well when lifting weight; You recover with them from an injury or a birth; You work in pelvic rehabilitation
parto | Birth support | Midwife | You know the stages of a pregnancy; You know when it is time to leave for the hospital; You support someone through their labor; You train as a doula or in nursing; You deliver babies

conducir | Driving | Driver | You get your license; You drive in the city and take a road trip; You drive for a whole year without an incident; You master manual, night, rain and mountain driving; You race
ciclismo | Cycling | Cyclist | You ride a bike on the street; You ride 30 km in a day; You ride 100 km in a day; You travel by bike for several days; You compete
futbol | Soccer | Soccer player | You control and pass the ball; You play a full match; You play on a team with a coach; You play in a regional league; You play professionally
salsa | Salsa | Dancer | You keep the basic step in time; You dance a whole song with someone you don't know; You link figures without thinking; You dance in a show or teach; You compete internationally
baloncesto | Basketball | Basketball player | You dribble and shoot with technique; You play a full game; You play on a team with a coach; You play in a regional league; You play professionally
moto | Motorcycling | Biker | You start, brake and turn safely; You get your license; You take a long trip; You master rain, dirt and mountain roads; You race
patinaje | Skating | Skater | You move and stop without falling; You turn and skate backwards; You land a clean jump; You master ramps; You compete
urbano | Street dance | {B-boy/B-girl} | You follow a short choreography; You master the basic steps of one style; You improvise in a cypher; You dance in a crew; You win battles
tango | Tango | Tango dancer | You walk in the embrace, on the beat; You dance a whole set; You improvise with any partner; You teach or perform; You compete in the world championship
surf | Surfing | Surfer | You stand up in the white water; You catch a green wave; You turn and follow the face; You surf two-meter waves; You compete

viajar | Solo travel | Traveler | You spend a weekend alone in another city; You leave your country; You spend a month away on your own; You live in another country for a year; You know fifty countries
senderismo | Hiking | Explorer | You finish a half-day trail; You climb a volcano or a mountain on foot; You trek for several days with your own gear; You guide a group; You open new trails
acampar | Camping | Camper | You spend a night in a tent; You set everything up and cook outdoors; You camp for several days with no services; You camp in the cold or in heavy rain; You lead expeditions
orientacion | Navigation | Pathfinder | You reach a place without GPS; You use a map and compass; You follow a route with no trail; You navigate at night or in fog; You compete or do rescues
pesca | Fishing | {Fisherman/Fisherwoman} | You catch something and clean it; You choose hook and bait for the fish; You often bring food home; You fish on the open sea; You live off fishing
supervivencia | Survival | Survivor | You light a fire without a lighter; You find safe water and shelter; You spend two days with the bare minimum; You spend a week on what you find; You teach rescue teams
montana | Mountaineering | Mountaineer | You climb an easy summit; You use crampons and an ice axe; You climb a summit above 4,000 meters; You climb one above 6,000 meters; You climb an eight-thousander
navegar | Sailing | Sailor | You help with a maneuver; You take the helm and trim the sails; You earn a skipper's license; You cross open sea; You sail around the world`,

  // ---- skills that feed each other: "a b what carries over from one to the other"
  links: `
programacion datos storing information
programacion ia building agents
programacion sistemas from code to blueprint
programacion seguridad code without holes
programacion matematicas logic
programacion electronica giving orders to metal
programacion mecanografia speed at the keyboard
programacion diseno interfaces
programacion ingles the documentation
programacion videojuegos knowing how they are made
datos estadistica finding the pattern
datos ia what a model learns from
datos finanzas spreadsheets
datos economia measuring a country
ia psicologia how a mind thinks
sistemas nube where the system lives
sistemas proyectos planning before building
nube redes everything is a network
nube seguridad who gets in
redes seguridad closing ports
redes reparacion diagnosis
redes electricidad cabling
seguridad cerrajeria thinking like an intruder
matematicas estadistica probability
matematicas fisica the language of physics
matematicas ajedrez calculating moves
matematicas teoria the proportions of sound
matematicas cubo algorithms
estadistica economia reading figures
estadistica psicologia experiments
estadistica inversion measuring risk
fisica astronomia gravity
fisica electricidad current and charge
fisica mecanica forces
fisica billar angles
quimica cocina reactions with heat
quimica fermentacion microbes at work
quimica medicina drugs
quimica biologia molecules of life
biologia medicina the body from inside
biologia paleontologia evolution
biologia botanica plant life
biologia animales behavior
biologia nutricion metabolism
astronomia orientacion steering by the stars
astronomia navegar steering by the stars
paleontologia geografia reading the rocks
paleontologia dibujo rebuilding the extinct
botanica huerto knowing what it needs
botanica supervivencia edible plants
medicina cuidar what to do and what not to
medicina interpretacion clinical vocabulary
medicina nutricion eating to heal
historia geografia the place explains the event
historia arte each era in pictures
historia filosofia where ideas come from
historia economia why empires fall
geografia viajar understanding where you are
geografia orientacion reading maps
filosofia debate arguments
filosofia escritura thinking on paper
filosofia meditacion watching the mind
filosofia psicologia what a person is
psicologia escuchar understanding the other
psicologia vender why people buy
psicologia autocontrol knowing your impulses
psicologia crianza the stages of childhood
economia inversion cycles
economia finanzas interest and inflation
derecho debate defending a claim
derecho negociar contracts
derecho emprender the paperwork of a business
ajedrez boxeo reading the rival
ajedrez videojuegos strategy
memoria ajedrez patterns
memoria actuacion learning lines
memoria mandarin characters
memoria cubo sequences
memoria magia remembering the deck
dibujo pintura form before color
dibujo animacion pose and movement
dibujo caligrafia control of the stroke
dibujo modelado volume
dibujo interiores perspective
dibujo diseno thinking on paper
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
video animacion rhythm
video produccion sound
modelado impresion3d from file to object
modelado animacion bringing to life
modelado alfareria form
diseno estilo proportion and color
diseno caligrafia lettering
diseno vender selling through the eyes
estilo costura how fabric falls
estilo gente the first impression
interiores carpinteria furniture
interiores hogar living at ease
caligrafia japones strokes in order
escucha teoria naming what you hear
escucha dj repertoire
escucha violin tuning
escucha mandarin tones
escucha produccion a critical ear
teoria piano everything in plain sight
teoria composicion harmony
teoria viento reading music
teoria guitarra chords
piano mecanografia independent fingers
piano composicion trying out ideas
guitarra bajo strings and frets
guitarra canto accompanying yourself
bajo bateria the rhythm section
bateria salsa the beat
bateria malabares independent hands
composicion poesia lyrics
composicion produccion finishing the song
produccion dj mixing
violin viento playing in an ensemble
ingles interpretacion one language on each side
ingles aleman a common root
ingles viajar being understood anywhere
ingles frances shared vocabulary
frances italiano sister languages
frances cocina classic technique
italiano portugues sister languages
italiano canto opera
mandarin japones characters
senas actuacion speaking with the body
senas ensenar including everyone
interpretacion escuchar not losing the thread
interpretacion memoria holding the sentence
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
correr boxeo stamina
correr senderismo legs and lungs
correr ciclismo stamina
correr nutricion fuel
natacion buceo safety in the water
natacion surf getting back to shore
natacion apnea air
natacion navegar losing your fear of the sea
buceo apnea pressure
apnea meditacion slowing your pulse
yoga meditacion breathing
yoga calistenia body control
canto viento a column of air
meditacion autocontrol the pause
meditacion arco breathing before the release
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
cuidar animales constancy
cuidar voluntariado serving
diario escritura writing daily
diario autocontrol seeing yourself from outside
diario psicologia seeing your patterns
escritura poesia weighing each word
autocontrol boxeo not fighting angry
autocontrol pesas constancy
limites negociar knowing how to say no
cocina parrilla fire
cocina panaderia the oven
cocina nutricion eating what you plan
cocina huerto from the soil to the plate
panaderia reposteria doughs
panaderia fermentacion yeast
reposteria quimica exact measures
fermentacion cata the palate
cocteleria cata the palate
cocteleria cafe extraction and mixing
cafe cata aromas
parrilla acampar fire
nutricion pesas protein
pesas calistenia strength
pesas remo back strength
pesas jiujitsu grip strength
boxeo jiujitsu combat
boxeo salsa footwork
boxeo esgrima distance
calistenia escalada pull-ups
calistenia urbano acrobatics
escalada montana rope and height
escalada cerrajeria sensitive fingers
remo navegar reading the water
arco billar aim
tenis beisbol hitting on time
tenis esgrima reflexes
beisbol futbol teamwork
reparacion electronica components
electronica electricidad current
electronica impresion3d building prototypes
carpinteria soldadura structures
carpinteria modelismo cutting to size
mecanica conducir understanding the car
mecanica moto understanding the engine
mecanica soldadura metal
mecanica cerrajeria mechanisms
fontaneria soldadura joining pipes
costura modelismo a steady hand
alfareria reposteria hands in the dough
videojuegos mecanografia reflexes
videojuegos animacion worlds
magia malabares quick hands
magia actuacion presence
cubo malabares coordination
salsa tango dancing with a partner
salsa urbano rhythm
tango bajo feeling the beat
futbol baloncesto reading the game
ciclismo moto balance
patinaje surf balance
patinaje urbano the street
conducir moto reading traffic
conducir viajar the open road
senderismo montana altitude
senderismo acampar the backpack
senderismo orientacion not getting lost
acampar supervivencia living outdoors
orientacion supervivencia finding the way back
pesca supervivencia eating
pesca navegar the sea
viajar frances talking with people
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
saludsexual medicina prevention
saludsexual fertilidad contraception
fertilidad biologia hormones
fertilidad parto from cycle to birth
parto crianza the arrival
parto cuidar being there
parto medicina emergencies
parto suelopelvico recovering
suelopelvico yoga breathing and holding
suelopelvico pesas lifting without injury
viajar acampar sleeping anywhere
espanol ingles thousands of words from Latin
espanol portugues sister languages
espanol italiano sister languages
espanol interpretacion one language on each side
masculinidad caballerosidad strength with manners
masculinidad buenpadre the example they see
masculinidad autocontrol ruling yourself
masculinidad amistad serious talk between men
caballerosidad gente manners open doors
caballerosidad pareja the small gestures
caballerosidad seduccion respect before smooth talk
buenpadre crianza the daily practice
buenpadre parto being there from day one
buenpadre ensenar patience
feminidad sororidad growing together
feminidad buenamadre the example they see
feminidad limites looking after yourself too
feminidad amistad serious talk between women
sororidad gente introducing one to another
sororidad escuchar believing her
sororidad voluntariado helping as a group
buenamadre crianza the daily practice
buenamadre parto the first day
buenamadre ensenar patience`,
};
