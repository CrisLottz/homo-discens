// The branch of Psychology: which skills it has, on which bough each one grows and with which icon. Its texts are in
// psicologia.en.js and psicologia.es.js. The format is explained in leyes.js.
//
// The boughs answer three questions. "base": knowing oneself, which is for everybody, and what any psychologist needs before
// anything else (ethics, history, reading a study). "matter": what is studied, from perception to old age, and what hurts:
// each kind of suffering is a skill because there are people who live with it, people who stand by and people who treat it.
// "craft": what psychologists do for a living: research, see people, and work in schools, companies, courts and streets.
//
// Grief, crisis lines, couples and families are in People skills; psychiatry, sleep and pain, in Health; the mind of an
// athlete, in Body. They are connected, not repeated.
//
// Two rules for whoever adds a skill here. No test asks anyone to diagnose, neither themselves nor others, and the ones that
// treat say so: with training. And a therapy whose evidence is disputed says that it is.
BRANCHES.psicologia = {
  prefix: "psi-",
  kept: ["psicologia"],
  kinds: { base: ["conocerte", "cimientos"], matter: ["mente", "cerebro", "edades", "animo", "heridas", "cuerpoymente", "distintas", "miradas"],
    craft: ["prueba", "consulta", "conducta", "divan", "escuela", "trabajo", "calle"] },
  boughs: {
    conocerte: `
pensamientos enlightenment
sesgos 3d-glasses
postergar sloth
enojo burning-passion
miedos dread
trato self-love
paraque polar-star
tuhistoria hobbit-dwelling
suenos dream-catcher
decidir crossroad
terapia doorway
bienestar sunbeams
solas tarot-09-the-hermit`,
    cimientos: `
pasado backward-time
etica libra
estudio read
numeros tally-mark-5
mitos unicorn
escuelas confrontation
ensenar easel
divulgar radar-dish
psicologia inner-self`,
    mente: `
percepcion eye-target
atencion concentration-orb
recuerdo box-unpacking
condicionar dog-bowl
razonar logic-gate-xor
inteligencia combination-lock
emocion surprised
motivacion carrot
personalidad portrait
conciencia star-pupil
creatividad bulb
palabras telepathy
genes lightning-helix
evolucion caveman
cultura kimono
felicidad flowers`,
    cerebro: `
neurociencia overmind
neuropsicologia brain-leak
imagen sinusoidal-beam
alarma thunder-struck
hormonas gooey-molecule
farmaco health-capsule
comparada monkey
etologia goose
rehabilitar suspension-bridge
modelos cyborg-face`,
    edades: `
bebes bunny-slippers
apego kangaroo
infantil paper-windmill
jugar spinning-top
moral angel-outfit
adolescente hoodie
posparto fetus
adulto tree-growth
vejez tortoise
criar big-egg`,
    animo: `
depresion heavy-rain
bipolar high-tide
ansiedad worried-eyes
panico screaming
fobias hanging-spider
toc soap
timidez hidden
suicidio candle-holder
autolesion sticking-plaster
insomnio bed-lamp
agotamiento battery-0
enfermar thermometer-scale`,
    heridas: `
trauma shattered-glass
maltrato feather-wound
abuso flower-star
guerra poppy
exilio bindle
tortura manacles
resiliencia ground-sprout
prolongado willow-tree
disociacion split-body`,
    cuerpoymente: `
alimentacion apple-core
espejo shinto-shrine-mirror
dolor arcing-bolt
adiccion bottled-shadow
apuestas slot-machine
sexual tarot-06-the-lovers
cronica pill-drop
oncologica heart-bottle
somatizar arm`,
    distintas: `
autismo prism
tdah distraction
dislexia horizontal-flip
intelectual flower-pot
altas comet-spark
tourette lightning-shout
psicosis portal
voces windchimes
limite cliff-crossing
psicopatia cracked-mask
sinestesia musical-keyboard`,
    miradas: `
budista incense
islamica indian-palace
africana huts-village
liberacion freedom-dove
indigena totem
japonesa bonsai-tree
etno tribal-mask
genero triquetra
diversidad rainbow-star`,
    prueba: `
experimento fizzing-flask
observar barn-owl
medir measure-tape
test batwing-emblem
cualitativa papyrus
replicar doubled
metaanalisis stockpiles
seguir orrery
caso locked-box
lugar field
fraude suspicious`,
    consulta: `
entrevista door-handle
evaluacion settings-knobs
diagnosticar ticket
formular pocket-watch
alianza embrassed-energy
grupo meeple
ninos paper-boat
joven kick-scooter
linea tablet
supervision flashlight
todos wooden-chair`,
    conducta: `
tcc triangle-target
exposicion ladder
conducta lever
activacion power-button
aceptacion leaf-swirl
dialectica crossed-air-flows
esquemas gingerbread-man
motivacional steering-wheel
plena bubbles
bio techno-heart
traumaterapia gaze
breve fairy-wand`,
    divan: `
psicoanalisis cigar
jung shadow-follower
lacan moebius-triangle
klein milk-carton
onirica night-sky
adler eagle-head
centrada cherish
gestalt stone-throne
logoterapia lantern
existencial hole
psicodrama domino-mask
narrativa post-stamp
hipnosis divided-spiral
interpersonal transportation-rings
arteterapia paint-brush
juego sand-castle`,
    escuela: `
orientador shoulder-bag
estudiar flexible-lamp
lectura bookmarklet
vocacional multi-directions
temprana sprout-disc
socioemocional cootie-catcher
inclusion ladders-platform
aula apple-seeds`,
    trabajo: `
organizacion gear-hammer
seleccionar select
ergonomia toggles
aviacion airplane
riesgos boiling-bubbles
consumo basket
publicidad temptation
empujon push
trafico traffic-lights-green
dinero shiny-purse`,
    calle: `
forense mug-shot
testigo fog
perfiles digital-trace
victimas heart-armor
prision imprisoned
policial police-officer-head
militar brodie-helmet
custodia divided-square
primeros blanket
comunitaria medieval-village-01
politica vertical-banner
multitudes ants
ambiental greenhouse
sectas cultist`,
  },
  guests: { conocerte: ["psi-emociones", "psi-habitos", "psi-estres"] },
  // What the guide of souls needs, in the order of en.summit and es.summit. The rules are explained in leyes.js. Whoever sees
  // patients, whoever does research and whoever works in a school all get there, each with a trade of their own; but nobody
  // does without looking at themselves first (the mirror), nor on faith alone (the evidence).
  summit: [
    "level psicologia:4 psi-etica:4",
    "level psi-emociones:4 psi-sesgos:4",
    "level psi-estudio:4 psi-pasado:3",
    "master matter",
    "master craft",
    "second matter 5",
    "breadth matter 3 4",
    "level escuchar:4 gen-empatia:4 ensenar:3",
  ],
};
