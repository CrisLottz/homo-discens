// The branch of People skills: which skills it has, on which bough each one grows and with which icon. Its texts are in
// demas.en.js and demas.es.js. The format is explained in leyes.js.
//
// The boughs answer three questions. "base": how you treat anyone, and the words that are hard to say. "matter": who is in
// front of you, or what moment you share. "craft": what you do with it, whether it is a trade or not. The matters follow
// the chapter on relationships of the International Classification of Functioning of the World Health Organization:
// family, intimate, informal, formal and strangers. The crafts, the trades of care, welcome, organizing and social study.
BRANCHES.demas = {
  prefix: "gen-",
  kinds: { base: ["tronco", "palabra"], matter: ["tuyos", "lado", "extranos", "dolor", "ocasiones"], craft: ["grupo", "paz", "servicio", "cuidado", "estudio", "causa"] },
  boughs: {
    tronco: `
confianza hand-grip
franqueza glass-heart
nombres person
cortesia top-hat`,
    palabra: `
elogiar thumb-up
critica thumb-down
recibir elf-ear
noticias broken-heart
consolar heart-plus
persuadir convince
despedida exit-door`,
    tuyos: `
hijo seedling
hermanos two-shadows
abuelos cuckoo-clock
matrimonio big-diamond-ring
distancia opposite-hearts
ruptura shattered-heart
reconstituida jigsaw-piece
adopcion bird-house
amistades three-friends`,
    lado: `
casa bunk-beds
companeros coffee-mug
jefe meeple-king
cargo captain-hat-profile
mentoria owl
contactos back-forth
clubes meeple-army
barrio treehouse
dificil cactus`,
    extranos: `
hielo ice-cube
culturas earth-asia-oceania
enlinea video-conference
ninos balloons
discapacidad body-balance
distinto yin-yang
recienllegados rolling-suitcase
hospitalidad hobbit-door`,
    dolor: `
final candle-light
crisis phone
adicciones broken-bottle
violencia heart-shield
soledad park-bench
sinhogar cape
desastre flood
presos cage
hambre hot-meal`,
    ocasiones: `
fiesta party-popper
regalo present
boda engagement-ring
ceremonia candles
cartas love-letter
etiqueta teapot
brindis champagne-cork
juegos dice-six-faces-five
verbena carousel`,
    grupo: `
facilitar flag-objective
moderar sands-of-time
entrevistar video-camera
presentar theater
equipo team-upgrade
animar marshmallows
voluntarios high-five
comunidades beehive
eventos calendar`,
    paz: `
calmar big-wave
conflictos knot
rehenes acoustic-megaphone
acoso bully-minion
dialogo rope-bridge
noviolencia dove
pandillas gun-rose
defender attached-shield
policia police-badge`,
    servicio: `
mesero meal
hotel bed
cliente cheerful
guia sunglasses
cabina commercial-airplane
protocolo trumpet-flag
seleccion card-pick
asistente tie
casamentero heart-wings
publicas sonic-shout`,
    cuidado: `
social awareness
mayores old-lantern
infancia nest-eggs
jovenes forest-camp
asistencia gloves
coaching stopwatch
pares bandage-roll
familia tree-branch`,
    estudio: `
sociologia ant
antropologia hut
psicosocial puppet
vinculos andromeda-chain
campo binoculars
encuestas target-poster
demografia ages
comunicacion echo-ripples
criminologia boot-prints`,
    causa: `
donar coins
sangre blood
fondos ribbon
ong lighthouse
activismo flying-flag
cooperacion parachute
mutua honeycomb
empresasocial plant-seed`,
  },
  guests: { tronco: ["gen-conversacion", "gen-empatia", "gen-preguntar", "gen-lenguaje"], palabra: ["gen-agradecer", "gen-disculpa", "gen-perdonar", "gen-pedir"], tuyos: ["gen-padres"], lado: ["gen-vecinos"], dolor: ["gen-duelo"], ocasiones: ["gen-mesa"] },
  // What the paladin needs, in the order of en.summit and es.summit. The rules are explained in leyes.js.
  summit: [
    "level gen-conversacion:5",
    "level gen-empatia:5 gen-confianza:4",
    "any palabra 4",
    "master matter",
    "master craft",
    "second matter 5",
    "breadth matter 3 4",
    "level escuchar:4 limites:3 voluntariado:3",
  ],
};
