// The catalogue: which skills exist, where they grow and with which icon. It holds nothing about any person.
// What a person reads (names, tests, reasons) is in src/lang/, one file per language.
//
// This is the sheet: what any person on Earth has at hand, whatever their job, their country or their money: walking,
// telling a story, saying sorry, keeping accounts. It is easy to begin and still takes years to master. What belongs to
// one place or one taste (Japanese, tennis, scuba diving), the trades and the sciences go on outside the frame, in the
// branches of src/fields/. Each branch grows from one of these skills, so everything comes out of a part of the body (#55).
// A skill that moves keeps its id: `kept` and `guests`, in fields.js, say how. A skill grows out of the part of the body
// that puts in the most.
//
// Each line of a part of the body is a skill:
//   id  how specialized it is  icon (game-icons.net)  [who it belongs to]
// Specialized: 1 = nearly everyone has done it, 2 = common, 3 = a hobby or a subject, 4 = takes years or a teacher,
// 5 = a rare pursuit. It is an estimate. layout.mjs puts 1 next to the body and 5 farthest from it.
// An id never changes, because saved maps use it (#10): `derecho` was called Law until 0.3.3 and is now Legal paperwork.
// Who: a skill of one figure says "hombre" or "mujer=twin". Twins share a place on the map, one in each figure.
const REGIONS = "cerebro ojos oidos boca hombros pulmones corazon estomago brazos oficios destreza pelvis piernas pies".split(" ").map((id) => ({ id }));

// These 48 are more of a country, a taste or a trade than of anyone: they are only here until their branch is written. Then
// they go to it with the id they have, they get their two feats and their people, and a general skill takes their place.
const WAITING = ("historia matematicas ajedrez estadistica cubo economia inversion biologia botanica paleontologia astronomia " +
  "fisica quimica cine video actuacion magia malabares pintura arte caligrafia alfareria modelismo interiores " +
  "guitarra piano bateria bajo teoria violin composicion viento proyectos emprender poesia cafe reposteria " +
  "cocteleria fermentacion fontaneria electricidad carpinteria mecanica impresion3d salsa urbano tango montana ").trim().split(" ");

const CATALOGUE = {
  cerebro: `
memoria 1 brainstorm
historia 1 ancient-columns
geografia 1 globe
digital 1 computing
cuentas 1 pouch-with-beads
gen-preguntar 1 uncertainty
fil-asombro 1 star-struck
psi-habitos 1 recycle
matematicas 2 abacus
economia 2 chart
auxilios 2 first-aid-kit
biologia 2 dna1
ajedrez 2 chess-knight
raices 2 beech
plantas 2 fern
fil-cambiar 2 divert
sal-emergencia 2 distress-signal
derecho 3 gavel
botanica 3 ginkgo-leaf
astronomia 3 ringed-planet
estadistica 3 histogram
fisica 3 atom
quimica 3 round-bottom-flask
paleontologia 4 ammonite-fossil`,

  ojos: `
cine 1 film-projector
estilo 1 bow-tie
fotografia 1 photo-camera
leer 1 open-book
mirar 1 tired-eye
gen-lenguaje 1 hand-ok
dibujo 2 pencil
interiores 2 sofa
video 2 film-strip
estrellas 2 ursa-major
cue-tiempo 2 sun-cloud
pintura 3 palette
arte 3 mona-lisa
caligrafia 3 zigzag-hieroglyph`,

  oidos: `
escucha 1 headphones
ritmo 1 metronome
rel-silencio 1 silence
guitarra 2 guitar
piano 2 piano-keys
instrumento 2 xylophone
bateria 3 drum-kit
bajo 3 guitar-bass-head
teoria 3 musical-score
violin 4 violin
composicion 4 musical-notes`,

  boca: `
narrar 1 campfire
humor 1 clown
otralengua 1 tower-bridge
gen-conversacion 1 chat-bubble
gen-agradecer 1 glowing-hands
gen-disculpa 1 kneeling
gen-pedir 1 life-jacket
oratoria 2 public-speaker
debate 2 discussion
len-propia 2 oak
actuacion 3 drama-masks`,

  hombros: `
hogar 1 house-keys
finanzas 1 piggy-bank
gen-vecinos 1 house
crianza 2 baby-bottle
buenpadre 2 family-house hombre
buenamadre 2 nested-hearts mujer=buenpadre
ensenar 2 teacher
vender 2 shop
negociar 2 shaking-hands
gen-padres 2 old-king
liderazgo 3 rally-the-troops
voluntariado 3 hearts
inversion 3 profit
cuidar 3 hand-bandage
proyectos 4 checklist
emprender 4 rocket`,

  pulmones: `
correr 1 run
natacion 1 pool-dive
cue-respirar 1 wind-slap
cue-descanso 1 sleeping-bag
canto 2 microphone
meditacion 2 lotus
psi-estres 2 tension-snowflake
viento 4 saxophone`,

  corazon: `
amistad 1 meeple-group
pareja 1 lovers
escuchar 1 human-ear
psi-emociones 1 heart-drop
gen-empatia 1 heart-inside
gente 2 glass-celebration
limites 2 stop-sign
autocontrol 2 candle-flame
masculinidad 2 male hombre
feminidad 2 female mujer=masculinidad
caballerosidad 2 mounted-knight hombre
sororidad 2 linked-rings mujer=caballerosidad
animales 2 sitting-dog
gen-perdonar 2 breaking-chain
gen-duelo 2 grave-flowers
diario 3 quill-ink
poesia 4 feather`,

  estomago: `
cocina 1 cooking-pot
gen-mesa 1 table
parrilla 2 barbecue
cafe 2 coffee-cup
nutricion 2 fruit-bowl
reposteria 2 cake-slice
conservar 2 cloth-jar
cue-fuego 2 small-fire
panaderia 3 bread
huerto 3 plant-watering
cocteleria 3 martini
fermentacion 4 mason-jar`,

  brazos: `
lanzar 1 baseball-glove
trepar 1 koala
cue-levantar 1 cardboard-box
calistenia 2 biceps
cue-defensa 3 grab`,

  oficios: `
costura 1 sewing-machine
arreglar 1 tinker
herramientas 1 claw-hammer
fontaneria 2 pipes
electricidad 2 electrical-socket
mecanica 2 monkey-wrench
tejer 2 yarn
cue-nudos 2 bowen-knot
carpinteria 3 hand-saw
escritura 4 scroll-quill
alfareria 4 painted-pottery
impresion3d 4 cubes`,

  destreza: `
letra 1 fountain-pen
jugar 1 backgammon
cubo 3 companion-cube
magia 3 card-ace-spades
malabares 4 juggler
modelismo 4 chess-rook`,

  pelvis: `
seduccion 1 cupidon-arrow
consentimiento 1 conversation
hablarsexo 2 talk
saludsexual 2 healing-shield
placer 2 lotus-flower
fertilidad 3 moon-orbit
suelopelvico 4 pelvis-bone`,

  piernas: `
conducir 1 car-wheel
ciclismo 1 dutch-bike
bailar 1 ballerina-shoes
cue-equilibrio 1 stone-stack
cue-comba 1 jumping-rope
futbol 2 soccer-ball
salsa 2 maracas
cue-movilidad 2 knee-cap
urbano 3 converse-shoe
tango 4 rose`,

  pies: `
viajar 1 light-backpack
cue-caminar 1 walking-boot
acampar 2 camping-tent
orientacion 2 compass
cue-caer 2 banana-peel
pesca 3 fishing-pole
supervivencia 4 flint-spark
montana 5 mountaintop`,
};

const ALL = Object.entries(CATALOGUE).flatMap(([region, block]) => block.trim().split("\n").map((line) => {
  const [id, rank, icon, who = ""] = line.trim().split(" "), [only, twin] = who.split("=");
  return { id, region, rank: Number(rank), icon, only, twin };
}));
const ALL_LINKS = LANG.en.links.trim().split("\n").map((line) => { const [a, b] = line.split(" "); return { a, b }; });
const SEXED = ALL.filter((s) => s.only), SEXED_LINKS = ALL_LINKS.filter((c) => SEXED.some((s) => s.id === c.a || s.id === c.b));
// What is on the map. app.js adds the skills of the figure in use and the ones a person writes.
const SKILLS = ALL.filter((s) => !s.only), CONNECTIONS = ALL_LINKS.filter((c) => !SEXED_LINKS.includes(c));
const LEVELS = [0, 1, 2, 3, 4, 5];
// The level of a skill is how many of its five tests are passed, in any order. A saved map lists them in `tests` (1 to 5)
// only when one was skipped; without that list they are the first `level` ones, as in every map saved until 0.3.3.
const TESTS = [1, 2, 3, 4, 5], passedTests = (v) => TESTS.filter((n) => (Array.isArray(v?.tests) ? v.tests.includes(n) : n <= Math.round(Number(v?.level) || 0)));
const scored = (tests) => (tests.every((n, i) => n === i + 1) ? { level: tests.length } : { level: tests.length, tests });
const toggled = (tests, n) => TESTS.filter((x) => (x === n) !== tests.includes(x));
