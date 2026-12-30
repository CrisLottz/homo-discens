// The catalogue: which skills exist, where they grow and with which icon. It holds nothing about any person.
// What a person reads (names, tests, reasons) is in src/lang/, one file per language.
//
// This is the sheet: what anyone can learn in life, whatever their job. Trades and sciences go on outside the frame, in
// the branches of src/fields/. Some trades are still here because their branch isn't written; when it is, they move with
// the id they have (`kept`, in computacion.js). A skill grows out of the part of the body that puts in the most.
//
// Each line of a part of the body is a skill:
//   id  how specialized it is  icon (game-icons.net)  [who it belongs to]
// Specialized: 1 = nearly everyone has done it, 2 = common, 3 = a hobby or a subject, 4 = takes years or a teacher,
// 5 = a profession or a rare pursuit. It is an estimate. layout.mjs puts 1 next to the body and 5 farthest from it.
// An id never changes, because saved maps use it (#10): `derecho` was called Law until 0.3.3 and is now Legal paperwork.
// Who: a skill of one figure says "hombre" or "mujer=twin". Twins share a place on the map, one in each figure.
const REGIONS = "cerebro ojos oidos boca hombros pulmones corazon estomago brazos oficios destreza pelvis piernas pies".split(" ").map((id) => ({ id }));

const CATALOGUE = {
  cerebro: `
memoria 1 brainstorm
historia 1 ancient-columns
geografia 1 globe
digital 1 computing
psicologia 2 inner-self
matematicas 2 abacus
economia 2 chart
filosofia 2 philosopher-bust
biologia 2 dna1
ajedrez 2 chess-knight
derecho 3 gavel
medicina 3 stethoscope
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
dibujo 2 pencil
interiores 2 sofa
video 2 film-strip
pintura 3 palette
arte 3 mona-lisa
caligrafia 3 fountain-pen
diseno 4 pencil-ruler
modelado 5 cube
animacion 5 wireframe-globe`,

  oidos: `
escucha 1 headphones
guitarra 2 guitar
piano 2 piano-keys
bateria 3 drum-kit
bajo 3 guitar-bass-head
dj 3 compact-disc
teoria 3 musical-score
violin 4 violin
composicion 4 musical-notes
produccion 5 sound-waves`,

  boca: `
espanol 1 spain
ingles 1 talk
narrar 1 campfire
humor 1 clown
oratoria 2 public-speaker
debate 2 discussion
frances 3 conversation
portugues 3 brazil-flag
italiano 3 coliseum
aleman 3 castle
actuacion 3 drama-masks
mandarin 4 pagoda
japones 4 shinto-shrine
senas 4 hand
interpretacion 5 caduceus`,

  hombros: `
hogar 1 house-keys
finanzas 1 piggy-bank
crianza 2 baby-bottle
buenpadre 2 family-house hombre
buenamadre 2 nested-hearts mujer=buenpadre
ensenar 2 teacher
vender 2 shop
negociar 2 shaking-hands
liderazgo 3 rally-the-troops
voluntariado 3 hearts
inversion 3 profit
proyectos 4 checklist
emprender 4 rocket`,

  pulmones: `
correr 1 run
natacion 1 pool-dive
canto 2 microphone
yoga 2 lotus-flower
meditacion 2 lotus
viento 4 saxophone
buceo 4 scuba-tanks
apnea 5 snorkel`,

  corazon: `
amistad 1 meeple-group
pareja 1 lovers
escuchar 1 human-ear
gente 2 glass-celebration
limites 2 stop-sign
autocontrol 2 candle-flame
masculinidad 2 male hombre
feminidad 2 female mujer=masculinidad
caballerosidad 2 mounted-knight hombre
sororidad 2 linked-rings mujer=caballerosidad
animales 2 sitting-dog
cuidar 3 hand-bandage
diario 3 quill-ink
poesia 4 feather`,

  estomago: `
cocina 1 cooking-pot
parrilla 2 barbecue
cafe 2 coffee-cup
nutricion 2 fruit-bowl
reposteria 2 cake-slice
panaderia 3 bread
huerto 3 plant-watering
cocteleria 3 martini
fermentacion 4 mason-jar
cata 5 wine-glass`,

  brazos: `
pesas 1 weight-lifting-up
calistenia 2 biceps
tenis 2 tennis-racket
beisbol 3 baseball-bat
boxeo 3 boxing-glove
escalada 4 mountain-climbing
jiujitsu 4 grapple
remo 4 paddles
arco 5 bow-arrow
esgrima 5 crossed-swords`,

  oficios: `
costura 1 sewing-machine
fontaneria 2 pipes
electricidad 2 electrical-socket
mecanica 2 monkey-wrench
carpinteria 3 hand-saw
reparacion 3 auto-repair
escritura 4 scroll-quill
alfareria 4 painted-pottery
soldadura 4 torch
impresion3d 4 cubes
electronica 5 circuitry`,

  destreza: `
videojuegos 1 gamepad
mecanografia 1 keyboard
billar 2 pool-triangle
cubo 3 companion-cube
magia 3 card-ace-spades
malabares 4 juggler
modelismo 4 chess-rook
cerrajeria 5 lock-picking`,

  pelvis: `
seduccion 1 cupidon-arrow
consentimiento 1 conversation
hablarsexo 2 talk
saludsexual 2 healing-shield
placer 2 lotus-flower
fertilidad 3 moon-orbit
suelopelvico 4 pelvis-bone
parto 5 stork-delivery`,

  piernas: `
conducir 1 car-wheel
ciclismo 1 dutch-bike
futbol 2 soccer-ball
salsa 2 maracas
baloncesto 2 basketball-ball
moto 3 scooter
patinaje 3 skateboard
urbano 3 converse-shoe
tango 4 rose
surf 5 wave-surfer`,

  pies: `
viajar 1 light-backpack
senderismo 2 hiking
acampar 2 camping-tent
orientacion 2 compass
pesca 3 fishing-pole
supervivencia 4 flint-spark
montana 5 mountaintop
navegar 5 sailboat`,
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
