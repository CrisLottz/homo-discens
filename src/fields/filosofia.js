// The branch of Philosophy: which skills it has, on which bough each one grows and with which icon. Its texts are in
// filosofia.en.js and filosofia.es.js. The format is explained in leyes.js.
//
// The boughs answer three questions. "base": how to think and how to live, which is for everybody and needs no degree.
// "matter": what philosophers think about (being, knowing, language, good, power, beauty, science) and the schools where they
// thought it, in Greece and in Europe, in Asia, in Africa, in Islam and in the Americas: each tradition is a skill of its own,
// so that whoever has spent years with one finds it. "craft": what philosophers do for others: research, teach, speak in
// public and advise.
//
// The ethics of each trade (law, medicine, psychology, computing) is in its own branch, and so are the philosophy of law and
// the therapies that came out of philosophy. They are connected, not repeated.
//
// Two rules for whoever adds a skill here. No test asks for an opinion: it asks to understand, to give reasons and to state
// the best objection, so that two people who disagree can both reach Master. And a claim that historians dispute says so.
BRANCHES.filosofia = {
  prefix: "fil-",
  kept: ["filosofia"],
  kinds: { base: ["pensar", "vivir"], matter: ["ser", "saber", "logica", "bien", "polis", "belleza", "ciencias", "antiguos", "modernos", "oriente", "mundo"],
    craft: ["oficio", "aula", "plaza", "consejo"] },
  boughs: {
    pensar: `
definir diagram
argumento stone-tower
falacias wolf-trap
objecion duel
dudar crumbling-ball
mentales mad-scientist
leer prank-glasses
dialogo coffee-pot
porescrito paper-tray
filosofia philosopher-bust`,
    vivir: `
examen watch
buenavida cornucopia
sencillez sandal
suerte rolling-dices
morir tombstone
dilemas traffic-lights-ready-to-go
coherencia oak-leaf
contemplar sunset
cosmopolita tarot-21-the-world`,
    ser: `
existir dolmen
nada empty-wood-bucket
tiempo sundial
causa domino-tiles
libertad bird-cage
identidad caravel
mentecuerpo bat-wing
dios hand-of-god
mal earth-crack
posibles magic-portal
universales razor`,
    saber: `
conocer archery-target
razon semi-closed-eye
verdad snowflake-1
testimonio satellite-communication
injusticia silenced
ignorancia fog-light
relativismo chameleon-glyph
creer kitchen-scale
sabiduria beard`,
    logica: `
silogismo triorb
simbolica logic-gate-and
noclasicas logic-gate-nxor
paradojas turtle-shell
limites ouroboros
significado pawn
actos ring-box
metaforas transform
interpretar hieroglyph-y
signos paw-print`,
    bien: `
virtud anvil
deber law-star
consecuencias coins-pile
cuidado bandaged
debemos pie-slice
bueno lemon
dobleefecto rail-road
otro character
culpa broken-pottery
bestias pig-face
tierra forest
ayudar drowning
futuro bud
guerra peace-dove
mentira liar`,
    polis: `
estado sea-serpent
justicia stairs-cake
libertades liberty-wing
marxismo hammer-sickle
anarquismo anarchy
republica caesar
democracia arena
reconocimiento star-medal
conservador stakes-fence
feminismo spinning-wheel
raza door-watcher
utopia elysium-shade
poder imperial-crown`,
    belleza: `
bello flower-emblem
sublime volcano
quearte cardboard-box-closed
gusto wine-bottle
ficcion tear-tracks
musica g-clef
cine popcorn
casa porcelain-vase
copia twin-shell`,
    ciencias: `
metodo corked-tube
revoluciones solar-system
explicar obelisk
induccion swan-breeze
realidad lightning-electron
fisica schrodingers-cat-alive
mates d10
biologia ammonite
maquinas mecha-head
intencion targeted
cerebro ghost
valores radial-balance
tecnica drawbridge
historia ancient-ruins`,
    antiguos: `
presocraticos flame
platon underground-cave
aristotelismo octopus
cinicos barrel
estoicos ship-wreck
epicureos bread-slice
escepticos shrug
neoplatonicos sun-radiations
interior wooden-door
escolastica gothic-cross
renacentista observatory`,
    modernos: `
critica protection-glasses
dialectica swirl-string
pesimismo raining
nietzsche hammer-break
existencialismo sea-cliff
absurdo boulder-dash
fenomenologia jug
cuerpovivido body-height
pragmatismo spanner
analitica chisel
francfort tv-remote
deconstruccion broken-wall
razonvital forest-entrance
actual battery-25`,
    oriente: `
confucianismo chopsticks
taoismo butterfly-flower
cienescuelas knight-banner
neoconfuciano bamboo-fountain
vedanta salt-shaker
debateindia burning-embers
vacuidad chariot
zen stone-pile
kioto japanese-bridge
jainismo broom
indiamoderna chakram
coreana pouring-pot`,
    mundo: `
falsafa crescent-staff
razonyfe eclipse
sufismo fire-bowl
judia unlit-candelabra
africana africa
ubuntu three-leaves
sagacidad smoking-pipe
caribena sea-star
nahuatl aztec-calendar-sun
andina valley
liberacion revolt
decolonial south-america
ensayoamericano winged-emblem
originarios jungle`,
    oficio: `
articulo stabbed-note
tesis laurels
catedra podium-second
historiador road
rescatar unlocking
edicion comb
traducir rialto-bridge
experimental lab-coat
enciclopedia book-storm`,
    aula: `
ninos paper-frog
bachillerato paper-crane
pensarclase boomerang
educar watering-can
paratodos bus-stop`,
    plaza: `
cafe croissant
divulgar secret-door
podcast vibrating-smartphone
pantalla vhs
ensayo paper-clip
aforismo wasp-sting
novela velocipede
humor jester-hat
intelectual bugle-call`,
    consejo: `
asesoria bar-stool
comite medical-pack-alt
eticaia cpu
eticaempresa banknote
politicas valve
ontologias nested-hexagons
escuela temple-door`,
  },
  guests: { pensar: ["fil-asombro", "fil-cambiar"] },
  // What the scholarch needs, in the order of en.summit and es.summit. The rules are explained in leyes.js. No condition asks
  // for a degree or a chair: Diogenes had neither, and whoever runs a cafe or teaches children gets there too. But nobody does
  // without knowing the best objection to their own ideas, nor by only reading: one exercise of living has to be practiced.
  summit: [
    "level filosofia:4 fil-argumento:4",
    "level fil-objecion:4 fil-leer:4",
    "any vivir 4",
    "master matter",
    "master craft",
    "second matter 5",
    "breadth matter 3 5",
    "level fil-dialogo:4 escritura:3 ensenar:3",
  ],
};
